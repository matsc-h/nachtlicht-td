(()=>{var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sf=0,ch=1,af=2;var Gs=1,rf=2,Ia=3,Ts=0,yn=1,ft=2,Hs=0,Da=1,Gt=2,hh=3,uh=4,of=5;var Vs=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,dh=204,fh=205,gf=206,vf=207,yf=208,xf=209,_f=210,bf=211,wf=212,Mf=213,Sf=214,Oo=0,zo=1,Go=2,va=3,Ho=4,Vo=5,Wo=6,$o=7,ph=0,Tf=1,Ef=2,Li=0,mh=1,gh=2,vh=3,yh=4,xh=5,_h=6,bh=7;var wh=300,Ws=301,Na=302,vl=303,yl=304,qo=1e3,Ei=1001,Xo=1002,tn=1003,Af=1004;var Ir=1005;var gn=1006,xl=1007;var es=1008;var Sn=1009,Mh=1010,Sh=1011,ka=1012,_l=1013,li=1014,$n=1015,ci=1016,bl=1017,wl=1018,$s=1020,Th=35902,Eh=35899,Ah=1021,Ch=1022,hi=1023,ji=1026,ts=1027,Ml=1028,Sl=1029,Es=1030,Tl=1031;var El=1033,Dr=33776,Nr=33777,kr=33778,Ur=33779,Al=35840,Cl=35841,Rl=35842,Pl=35843,Ll=36196,Il=37492,Dl=37496,Nl=37488,kl=37489,Fr=37490,Ul=37491,Fl=37808,Bl=37809,Ol=37810,zl=37811,Gl=37812,Hl=37813,Vl=37814,Wl=37815,$l=37816,ql=37817,Xl=37818,Yl=37819,jl=37820,Zl=37821,Kl=36492,Jl=36494,Ql=36495,ec=36283,tc=36284,Br=36285,nc=36286;var hr=2300,Yo=2301,Fo=2302,eh=2303,th=2400,nh=2401,ih=2402;var Cf=3200;var ic=0,Rf=1,ns="",$t="srgb",ur="srgb-linear",dr="linear",yt="srgb";var Bo=7680;var Pf=519,Lf=512,If=513,Df=514,Rh=515,Nf=516,kf=517,Ph=518,Lh=519,Uf=35044;var Ih="300 es",Hn=2e3,ya=2001;function kg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ug(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ff(){let n=fr("canvas");return n.style.display="block",n}var Td={},xa=null;function Dh(...n){let e="THREE."+n.shift();xa?xa("log",e,...n):console.log(e,...n)}function Bf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=Bf(n);let e="THREE."+n.shift();if(xa)xa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Bf(n);let e="THREE."+n.shift();if(xa)xa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function or(...n){let e=n.join(" ");e in Td||(Td[e]=!0,Fe(...n))}function Of(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var zf={[Oo]:Oo,[Go]:Wo,[Ho]:Ho,[va]:Vo,[zo]:zo,[Wo]:Go,[$o]:$o,[Vo]:va},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,lr=Math.PI/180,_a=180/Math.PI;function Ua(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Nh(n,e){return(n%e+e)%e}function Fg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bg(n,e,t){return n!==e?(t-n)/(e-n):0}function cr(n,e,t){return(1-t)*n+t*e}function Og(n,e,t,i){return cr(n,e,1-Math.exp(-t*i))}function zg(n,e=1){return e-Math.abs(Nh(n,e*2)-e)}function Gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wg(n,e){return n+Math.random()*(e-n)}function $g(n){return n*(.5-Math.random())}function qg(n){n!==void 0&&(Ed=n);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xg(n){return n*lr}function Yg(n){return n*_a}function jg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kg(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+i)/2),h=r((e+i)/2),f=a((e-i)/2),d=r((e-i)/2),p=a((i-e)/2),u=r((i-e)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*u,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*u,o*l);break;case"ZYZ":n.set(c*u,c*p,o*h,o*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hf(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ui={DEG2RAD:lr,RAD2DEG:_a,generateUUID:Ua,clamp:tt,euclideanModulo:Nh,mapLinear:Fg,inverseLerp:Bg,lerp:cr,damp:Og,pingpong:zg,smoothstep:Gg,smootherstep:Hg,randInt:Vg,randFloat:Wg,randFloatSpread:$g,seededRandom:qg,degToRad:Xg,radToDeg:Yg,isPowerOfTwo:jg,ceilPowerOfTwo:Zg,floorPowerOfTwo:kh,setQuaternionFromProperEuler:Kg,normalize:Hf,denormalize:Gf},Gh=class Gh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gh.prototype.isVector2=!0;var Re=Gh,In=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=a[r+0],p=a[r+1],u=a[r+2],v=a[r+3];if(f!==v||c!==d||l!==p||h!==u){let m=c*d+l*p+h*u+f*v;m<0&&(d=-d,p=-p,u=-u,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,c=c*g+d*o,l=l*g+p*o,h=h*g+u*o,f=f*g+v*o}else{c=c*g+d*o,l=l*g+p*o,h=h*g+u*o,f=f*g+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=a[r],d=a[r+1],p=a[r+2],u=a[r+3];return e[t]=o*u+h*f+c*p-l*d,e[t+1]=c*u+h*d+l*f-o*p,e[t+2]=l*u+h*p+o*d-c*f,e[t+3]=h*u-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(a/2),d=c(i/2),p=c(s/2),u=c(a/2);switch(r){case"XYZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"YZX":this._x=d*h*f+l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f-d*p*u;break;case"XZY":this._x=d*h*f-l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f+d*p*u;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),h=2*(o*t-a*s),f=2*(a*i-r*t);return this.x=t+c*l+r*f-o*h,this.y=i+c*h+o*l-a*f,this.z=s+c*f+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var U=Hh,Dc=new U,Ad=new In,Vh=class Vh{constructor(e,t,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],u=i[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],M=s[7],R=s[2],A=s[5],y=s[8];return a[0]=r*v+o*x+c*R,a[3]=r*m+o*S+c*A,a[6]=r*g+o*M+c*y,a[1]=l*v+h*x+f*R,a[4]=l*m+h*S+f*A,a[7]=l*g+h*M+f*y,a[2]=d*v+p*x+u*R,a[5]=d*m+p*S+u*A,a[8]=d*g+p*M+u*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*r-o*l,d=o*c-h*a,p=l*a-r*c,u=t*f+i*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return e[0]=f*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*r)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var Ve=Vh,Nc=new Ve,Cd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===yt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===yt&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:e,whitePoint:i,transfer:dr,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var ht=Jg();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=fr("canvas")),na.width=e.width,na.height=e.height;let s=na.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Yi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qg=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(kc(s[r].image)):a.push(kc(s[r]))}else a=kc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var e0=0,Uc=new U,vn=class n extends ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,s=Ei,a=gn,r=es,o=hi,c=Sn,l=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ua(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=wh;vn.DEFAULT_ANISOTROPY=1;var Wh=class Wh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],u=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(u+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(p+1)/2,R=(g+1)/2,A=(h+d)/4,y=(f+v)/4,T=(u+m)/4;return S>M&&S>R?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=A/i,a=y/i):M>R?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=A/s,a=T/s):R<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),i=y/a,s=T/a),this.set(i,s,a,t),this}let x=Math.sqrt((m-u)*(m-u)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-u)/x,this.y=(f-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;var Lt=Wh,Zo=class extends ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new vn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pr=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gl=class gl{constructor(e,t,i,s,a,r,o,c,l,h,f,d,p,u,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,h,f,d,p,u,v,m)}set(e,t,i,s,a,r,o,c,l,h,f,d,p,u,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=u,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ia.setFromMatrixColumn(e,0).length(),a=1/ia.setFromMatrixColumn(e,1).length(),r=1/ia.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=r*h,p=r*f,u=o*h,v=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+u*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=u+p*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,u=l*h,v=l*f;t[0]=d+v*o,t[4]=u*o-p,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=p*o-u,t[6]=v+d*o,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,u=l*h,v=l*f;t[0]=d-v*o,t[4]=-r*f,t[8]=u+p*o,t[1]=p+u*o,t[5]=r*h,t[9]=v-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,p=r*f,u=o*h,v=o*f;t[0]=c*h,t[4]=u*l-p,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=p*l-u,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,p=r*l,u=o*c,v=o*l;t[0]=c*h,t[4]=v-d*f,t[8]=u*f+p,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+u,t[10]=d-v*f}else if(e.order==="XZY"){let d=r*c,p=r*l,u=o*c,v=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+v,t[5]=r*h,t[9]=p*f-u,t[2]=u*f-p,t[6]=o*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ds.crossVectors(i,Pn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ds.crossVectors(i,Pn)),ds.normalize(),uo.crossVectors(Pn,ds),s[0]=ds.x,s[4]=uo.x,s[8]=Pn.x,s[1]=ds.y,s[5]=uo.y,s[9]=Pn.y,s[2]=ds.z,s[6]=uo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],u=i[2],v=i[6],m=i[10],g=i[14],x=i[3],S=i[7],M=i[11],R=i[15],A=s[0],y=s[4],T=s[8],z=s[12],N=s[1],B=s[5],V=s[9],O=s[13],P=s[2],q=s[6],Z=s[10],X=s[14],ae=s[3],Y=s[7],ne=s[11],se=s[15];return a[0]=r*A+o*N+c*P+l*ae,a[4]=r*y+o*B+c*q+l*Y,a[8]=r*T+o*V+c*Z+l*ne,a[12]=r*z+o*O+c*X+l*se,a[1]=h*A+f*N+d*P+p*ae,a[5]=h*y+f*B+d*q+p*Y,a[9]=h*T+f*V+d*Z+p*ne,a[13]=h*z+f*O+d*X+p*se,a[2]=u*A+v*N+m*P+g*ae,a[6]=u*y+v*B+m*q+g*Y,a[10]=u*T+v*V+m*Z+g*ne,a[14]=u*z+v*O+m*X+g*se,a[3]=x*A+S*N+M*P+R*ae,a[7]=x*y+S*B+M*q+R*Y,a[11]=x*T+S*V+M*Z+R*ne,a[15]=x*z+S*O+M*X+R*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],u=e[3],v=e[7],m=e[11],g=e[15],x=c*p-l*d,S=o*p-l*f,M=o*d-c*f,R=r*p-l*h,A=r*d-c*h,y=r*f-o*h;return t*(v*x-m*S+g*M)-i*(u*x-m*R+g*A)+s*(u*S-v*R+g*y)-a*(u*M-v*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-i*(a*h-o*c)+s*(a*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],u=e[12],v=e[13],m=e[14],g=e[15],x=t*o-i*r,S=t*c-s*r,M=t*l-a*r,R=i*c-s*o,A=i*l-a*o,y=s*l-a*c,T=h*v-f*u,z=h*m-d*u,N=h*g-p*u,B=f*m-d*v,V=f*g-p*v,O=d*g-p*m,P=x*O-S*V+M*B+R*N-A*z+y*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/P;return e[0]=(o*O-c*V+l*B)*q,e[1]=(s*V-i*O-a*B)*q,e[2]=(v*y-m*A+g*R)*q,e[3]=(d*A-f*y-p*R)*q,e[4]=(c*N-r*O-l*z)*q,e[5]=(t*O-s*N+a*z)*q,e[6]=(m*M-u*y-g*S)*q,e[7]=(h*y-d*M+p*S)*q,e[8]=(r*V-o*N+l*T)*q,e[9]=(i*N-t*V-a*T)*q,e[10]=(u*A-v*M+g*x)*q,e[11]=(f*M-h*A-p*x)*q,e[12]=(o*z-r*B-c*T)*q,e[13]=(t*B-i*z+s*T)*q,e[14]=(v*S-u*R-m*x)*q,e[15]=(h*R-f*S+d*x)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,f=o+o,d=a*l,p=a*h,u=a*f,v=r*h,m=r*f,g=o*f,x=c*l,S=c*h,M=c*f,R=i.x,A=i.y,y=i.z;return s[0]=(1-(v+g))*R,s[1]=(p+M)*R,s[2]=(u-S)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+g))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(u+S)*y,s[9]=(m-x)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=ia.set(s[0],s[1],s[2]).length(),o=ia.set(s[4],s[5],s[6]).length(),c=ia.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ti.copy(this);let l=1/r,h=1/o,f=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,s,a,r,o=Hn,c=!1){let l=this.elements,h=2*a/(t-e),f=2*a/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),u,v;if(c)u=a/(r-a),v=r*a/(r-a);else if(o===Hn)u=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===ya)u=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Hn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),u,v;if(c)u=1/(r-a),v=r/(r-a);else if(o===Hn)u=-2/(r-a),v=-(r+a)/(r-a);else if(o===ya)u=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gl.prototype.isMatrix4=!0;var xt=gl,ia=new U,ti=new xt,t0=new U(0,0,0),n0=new U(1,1,1),ds=new U,uo=new U,Pn=new U,Pd=new xt,Ld=new In,Zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Id=new U,sa=new In,Vi=new xt,fo=new U,er=new U,s0=new U,a0=new In,Dd=new U(1,0,0),Nd=new U(0,1,0),kd=new U(0,0,1),Ud={type:"added"},r0={type:"removed"},aa={type:"childadded",child:null},Fc={type:"childremoved",child:null},It=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Zi,i=new In,s=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fo.copy(e):fo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(er,fo,this.up):Vi.lookAt(fo,er,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(Vi),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),aa.child=e,this.dispatchEvent(aa),aa.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r0),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,a0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),p=r(e.animations),u=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;l.inputState.pinching&&d>p+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},po={h:0,s:0,l:0};function Bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Nh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Bc(r,a,e+1/3),this.g=Bc(r,a,e),this.b=Bc(r,a,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ht.workingToColorSpace(un.copy(this),e),Math.round(tt(un.r*255,0,255))*65536+Math.round(tt(un.g*255,0,255))*256+Math.round(tt(un.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,a=un.b,r=Math.max(i,s,a),o=Math.min(i,s,a),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let f=r-o;switch(l=h<=.5?f/(r+o):f/(2-r-o),r){case i:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-i)/f+2;break;case a:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=$t){ht.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(po);let i=cr(fs.h,po.h,t),s=cr(fs.s,po.s,t),a=cr(fs.l,po.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new qe;qe.NAMES=Vf;var mr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sa=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new U,Wi=new U,Oc=new U,$i=new U,ra=new U,oa=new U,Fd=new U,zc=new U,Gc=new U,Hc=new U,Vc=new Lt,Wc=new Lt,$c=new Lt,vs=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ni.subVectors(s,t),Wi.subVectors(i,t),Oc.subVectors(e,t);let r=ni.dot(ni),o=ni.dot(Wi),c=ni.dot(Oc),l=Wi.dot(Wi),h=Wi.dot(Oc),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,u=(r*h-o*c)*d;return a.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,$i.x),c.addScaledVector(r,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return Vc.setScalar(0),Wc.setScalar(0),$c.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),$c.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Vc,a.x),r.addScaledVector(Wc,a.y),r.addScaledVector($c,a.z),r}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Wi.subVectors(e,t),ni.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ni.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;ra.subVectors(s,i),oa.subVectors(a,i),zc.subVectors(e,i);let c=ra.dot(zc),l=oa.dot(zc);if(c<=0&&l<=0)return t.copy(i);Gc.subVectors(e,s);let h=ra.dot(Gc),f=oa.dot(Gc);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(i).addScaledVector(ra,r);Hc.subVectors(e,a);let p=ra.dot(Hc),u=oa.dot(Hc);if(u>=0&&p<=u)return t.copy(a);let v=p*l-c*u;if(v<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(oa,o);let m=h*u-p*f;if(m<=0&&f-h>=0&&p-u>=0)return Fd.subVectors(a,s),o=(f-h)/(f-h+(p-u)),t.copy(s).addScaledVector(Fd,o);let g=1/(m+v+d);return r=v*g,o=d*g,t.copy(i).addScaledVector(ra,r).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ii):ii.fromBufferAttribute(a,r),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),go.subVectors(this.max,tr),la.subVectors(e.a,tr),ca.subVectors(e.b,tr),ha.subVectors(e.c,tr),ps.subVectors(ca,la),ms.subVectors(ha,ca),Fs.subVectors(la,ha);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Fs.z,Fs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Fs.z,0,-Fs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Fs.y,Fs.x,0];return!qc(t,la,ca,ha,go)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,la,ca,ha,go))?!1:(vo.crossVectors(ps,ms),t=[vo.x,vo.y,vo.z],qc(t,la,ca,ha,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,mo=new Vn,la=new U,ca=new U,ha=new U,ps=new U,ms=new U,Fs=new U,tr=new U,go=new U,vo=new U,Bs=new U;function qc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Bs.fromArray(n,a);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var zt=new U,yo=new Re,l0=0,si=class extends ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uf,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hf(e,this.array)}};var gr=class extends si{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vr=class extends si{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends si{constructor(e,t,i){super(new Float32Array(e),t,i)}},c0=new Vn,nr=new U,Xc=new U,Ai=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c0.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Xc)),this.expandByPoint(nr.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h0=0,Gn=new xt,Yc=new It,ua=new U,Ln=new Vn,ir=new Vn,en=new U,qt=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?vr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ve().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Ln.min,ir.min),Ln.expandByPoint(en),en.addVectors(Ln.max,ir.max),Ln.expandByPoint(en)):(Ln.expandByPoint(ir.min),Ln.expandByPoint(ir.max))}Ln.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)en.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(en));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(ua.fromBufferAttribute(e,l),en.add(ua)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new U,c[z]=new U;let h=new U,f=new U,d=new U,p=new Re,u=new Re,v=new Re,m=new U,g=new U;function x(z,N,B){l[z]=l[N]=l[B]=1,h.fromBufferAttribute(i,z),f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,B),p.fromBufferAttribute(a,z),u.fromBufferAttribute(a,N),v.fromBufferAttribute(a,B),f.sub(h),d.sub(h),u.sub(p),v.sub(p);let V=1/(u.x*v.y-v.x*u.y);isFinite(V)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(V),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-v.x).multiplyScalar(V),o[z].add(m),o[N].add(m),o[B].add(m),c[z].add(g),c[N].add(g),c[B].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,N=S.length;z<N;++z){let B=S[z],V=B.start,O=B.count;for(let P=V,q=V+O;P<q;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new U,R=new U,A=new U,y=new U;function T(z){A.fromBufferAttribute(s,z),y.copy(A);let N=o[z];M.copy(N),M.sub(A.multiplyScalar(A.dot(N))).normalize(),R.crossVectors(y,N);let V=R.dot(c[z])<0?-1:1;r.setXYZW(z,M.x,M.y,M.z,V)}for(let z=0,N=i.count;z<N;++z)l[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,a=new U,r=new U,o=new U,c=new U,l=new U,h=new U,f=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let u=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,u),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(i,u),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,u=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let g=0;g<h;g++)d[u++]=l[p++]}return new si(d,h,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],f=a[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new U,u0=new U,d0=new Ve,mn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=jc.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(jc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||d0.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,Ci=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=Da,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new U,Zc=new U,xo=new U,_o=new U,Ki=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zc.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(Zc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(xo),o=_o.dot(this.direction),c=-_o.dot(xo),l=_o.lengthSq(),h=Math.abs(1-r*r),f,d,p,u;if(h>0)if(f=r*c-o,d=r*o-c,u=a*h,f>=0)if(d>=-u)if(d<=u){let v=1/h;f*=v,d*=v,p=f*(f+r*d+2*o)+d*(r*f+d+2*c)+l}else d=a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-u?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l):d<=u?(f=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zc).addScaledVector(xo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-r.x,d=e.y-r.y,p=e.z-r.z,u=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=i.x-r.x,x=i.y-r.y,S=i.z-r.z,M=Math.abs(c),R=Math.abs(l),A=Math.abs(h),y,T,z,N,B,V,O,P,q,Z,X,ae;if(M>=R&&M>=A?(z=c,V=f,q=u,ae=g,c>=0?(y=l,T=h,N=d,B=p,O=v,P=m,Z=x,X=S):(y=h,T=l,N=p,B=d,O=m,P=v,Z=S,X=x)):R>=A?(z=l,V=d,q=v,ae=x,l>=0?(y=h,T=c,N=p,B=f,O=m,P=u,Z=S,X=g):(y=c,T=h,N=f,B=p,O=u,P=m,Z=g,X=S)):(z=h,V=p,q=m,ae=S,h>=0?(y=c,T=l,N=f,B=d,O=u,P=v,Z=g,X=x):(y=l,T=c,N=d,B=f,O=v,P=u,Z=x,X=g)),z===0)return null;let Y=y/z,ne=T/z,se=1/z,Ee=N-Y*V,He=B-ne*V,K=O-Y*q,ve=P-ne*q,Me=Z-Y*ae,ke=X-ne*ae,_e=Me*ve-ke*K,Ye=Ee*ke-He*Me,Bt=K*He-ve*Ee;if(s){if(_e<0||Ye<0||Bt<0)return null}else if((_e<0||Ye<0||Bt<0)&&(_e>0||Ye>0||Bt>0))return null;let Be=_e+Ye+Bt;if(Be===0)return null;let _t=se*(_e*V+Ye*q+Bt*ae);return(Be>0?_t<0:_t>0)?null:this.at(_t/Be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new xt,Os=new Ki,bo=new Ai,Od=new U,wo=new U,Mo=new U,So=new U,Kc=new U,To=new U,zd=new U,Eo=new U,G=class extends It{constructor(e=new qt,t=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){To.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],f=a[c];h!==0&&(Kc.fromBufferAttribute(f,e),r?To.addScaledVector(Kc,h):To.addScaledVector(Kc.sub(t),h))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(a),Os.copy(e.ray).recast(e.near),!(bo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(bo,Od)===null||Os.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Bd.copy(a).invert(),Os.copy(e.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let u=0,v=d.length;u<v;u++){let m=d[u],g=r[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,R=S;M<R;M+=3){let A=o.getX(M),y=o.getX(M+1),T=o.getX(M+2);s=Ao(this,g,e,i,l,h,f,A,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let u=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=u,g=v;m<g;m+=3){let x=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Ao(this,r,e,i,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let u=0,v=d.length;u<v;u++){let m=d[u],g=r[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,R=S;M<R;M+=3){let A=M,y=M+1,T=M+2;s=Ao(this,g,e,i,l,h,f,A,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let u=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=u,g=v;m<g;m+=3){let x=m,S=m+1,M=m+2;s=Ao(this,r,e,i,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function p0(n,e,t,i,s,a,r,o){let c;if(e.side===yn?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===Ts,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:n}}function Ao(n,e,t,i,s,a,r,o,c,l){n.getVertexPosition(o,wo),n.getVertexPosition(c,Mo),n.getVertexPosition(l,So);let h=p0(n,e,t,i,wo,Mo,So,zd);if(h){let f=new U;vs.getBarycoord(zd,wo,Mo,So,f),s&&(h.uv=vs.getInterpolatedAttribute(s,o,c,l,f,new Re)),a&&(h.uv1=vs.getInterpolatedAttribute(a,o,c,l,f,new Re)),r&&(h.normal=vs.getInterpolatedAttribute(r,o,c,l,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};vs.getNormal(wo,Mo,So,d.normal),h.face=d,h.barycoord=f}return h}var yr=class extends vn{constructor(e=null,t=1,i=1,s,a,r,o,c,l=tn,h=tn,f,d){super(null,r,o,c,l,h,s,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends si{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},da=new xt,Gd=new xt,Co=[],Hd=new Vn,m0=new xt,sr=new G,ar=new Ai,Ri=class extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),Hd.copy(e.boundingBox).applyMatrix4(da),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),ar.copy(e.boundingSphere).applyMatrix4(da),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),e.ray.intersectsSphere(ar)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,da),Gd.multiplyMatrices(i,da),sr.matrixWorld=Gd,sr.raycast(e,Co);for(let r=0,o=Co.length;r<o;r++){let c=Co[r];c.instanceId=a,c.object=this,t.push(c)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,Ml,$n));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new Ai,g0=new Re(.5,.5),Ro=new U,ys=class{constructor(e=new mn,t=new mn,i=new mn,s=new mn,a=new mn,r=new mn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],f=a[5],d=a[6],p=a[7],u=a[8],v=a[9],m=a[10],g=a[11],x=a[12],S=a[13],M=a[14],R=a[15];if(s[0].setComponents(l-r,p-h,g-u,R-x).normalize(),s[1].setComponents(l+r,p+h,g+u,R+x).normalize(),s[2].setComponents(l+o,p+f,g+v,R+S).normalize(),s[3].setComponents(l-o,p-f,g-v,R-S).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,p-d,g-m,R-M).normalize();else if(s[4].setComponents(l-c,p-d,g-m,R-M).normalize(),t===Hn)s[5].setComponents(l+c,p+d,g+m,R+M).normalize();else if(t===ya)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=g0.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new xt,Jo=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Vd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ys),i[s].setFromProjectionMatrix(Vd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ta=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qo=new U,el=new U,Wd=new xt,rr=new Ki,Po=new Ai,Jc=new U,$d=new U,_r=class extends It{constructor(e=new qt,t=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Qo.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Qo.distanceTo(el);e.setAttribute("lineDistance",new dt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=a,e.ray.intersectsSphere(Po)===!1)return;Wd.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Wd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let v=p,m=u-1;v<m;v+=l){let g=h.getX(v),x=h.getX(v+1),S=Lo(this,e,rr,c,g,x,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(u-1),m=h.getX(p),g=Lo(this,e,rr,c,v,m,u-1);g&&t.push(g)}}else{let p=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let v=p,m=u-1;v<m;v+=l){let g=Lo(this,e,rr,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Lo(this,e,rr,c,u-1,p,u-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Lo(n,e,t,i,s,a,r){let o=n.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),el.fromBufferAttribute(o,a),t.distanceSqToSegment(Qo,el,Jc,$d)>i)return;Jc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Jc);if(!(l<e.near||l>e.far))return{distance:l,point:$d.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Ea=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qd=new xt,sh=new Ki,Io=new Ai,Do=new U,br=class extends It{constructor(e=new qt,t=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=a,e.ray.intersectsSphere(Io)===!1)return;qd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(qd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let u=d,v=p;u<v;u++){let m=l.getX(u);Do.fromBufferAttribute(f,m),Xd(Do,m,c,s,e,t,this)}}else{let d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let u=d,v=p;u<v;u++)Do.fromBufferAttribute(f,u),Xd(Do,u,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Xd(n,e,t,i,s,a,r){let o=sh.distanceSqToPoint(n);if(o<t){let c=new U;sh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var wr=class extends vn{constructor(e=[],t=Ws,i,s,a,r,o,c,l,h){super(e,t,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends vn{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends vn{constructor(e,t,i=li,s,a,r,o=tn,c=tn,l,h=ji,f=1){if(h!==ji&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends Ji{constructor(e,t=li,i=Ws,s,a,r=tn,o=tn,c,l=ji){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Je=class n extends qt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],h=[],f=[],d=0,p=0;u("z","y","x",-1,-1,i,t,e,r,a,0),u("z","y","x",1,-1,i,t,-e,r,a,1),u("x","z","y",1,1,e,i,t,s,r,2),u("x","z","y",1,-1,e,i,-t,s,r,3),u("x","y","z",1,-1,e,t,i,s,a,4),u("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function u(v,m,g,x,S,M,R,A,y,T,z){let N=M/y,B=R/T,V=M/2,O=R/2,P=A/2,q=y+1,Z=T+1,X=0,ae=0,Y=new U;for(let ne=0;ne<Z;ne++){let se=ne*B-O;for(let Ee=0;Ee<q;Ee++){let He=Ee*N-V;Y[v]=He*x,Y[m]=se*S,Y[g]=P,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(Ee/y),f.push(1-ne/T),X+=1}}for(let ne=0;ne<T;ne++)for(let se=0;se<y;se++){let Ee=d+se+q*ne,He=d+se+q*(ne+1),K=d+(se+1)+q*(ne+1),ve=d+(se+1)+q*ne;c.push(Ee,He,ve),c.push(He,K,ve),ae+=6}o.addGroup(p,ae,z),p+=ae,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qi=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],c=[],l=new U,h=new Re;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=i+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class n extends qt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let h=[],f=[],d=[],p=[],u=0,v=[],m=i/2,g=0;x(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2));function x(){let M=new U,R=new U,A=0,y=(t-e)/i;for(let T=0;T<=a;T++){let z=[],N=T/a,B=N*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,P=O*c+o,q=Math.sin(P),Z=Math.cos(P);R.x=B*q,R.y=-N*i+m,R.z=B*Z,f.push(R.x,R.y,R.z),M.set(q,y,Z).normalize(),d.push(M.x,M.y,M.z),p.push(O,1-N),z.push(u++)}v.push(z)}for(let T=0;T<s;T++)for(let z=0;z<a;z++){let N=v[z][T],B=v[z+1][T],V=v[z+1][T+1],O=v[z][T+1];(e>0||z!==0)&&(h.push(N,B,O),A+=3),(t>0||z!==a-1)&&(h.push(B,V,O),A+=3)}l.addGroup(g,A,0),g+=A}function S(M){let R=u,A=new Re,y=new U,T=0,z=M===!0?e:t,N=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*N,0),d.push(0,N,0),p.push(.5,.5),u++;let B=u;for(let V=0;V<=s;V++){let P=V/s*c+o,q=Math.cos(P),Z=Math.sin(P);y.x=z*Z,y.y=m*N,y.z=z*q,f.push(y.x,y.y,y.z),d.push(0,N,0),A.x=q*.5+.5,A.y=Z*.5*N+.5,p.push(A.x,A.y),u++}for(let V=0;V<s;V++){let O=R+V,P=B+V;M===!0?h.push(P,P+1,O):h.push(P+1,P,O),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ri=class n extends nt{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tr=class n extends qt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let a=[],r=[],o=[],c=[],l=[],h=1/t,f=new U,d=new Re,p=new U,u=new U,v=new U,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=g*1,p.y=-m,p.z=g*0,u.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(u)}for(let x=0;x<=t;x++){let S=i+x*h*s,M=Math.sin(S),R=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*M,f.y=e[A].y,f.z=e[A].x*R,r.push(f.x,f.y,f.z),d.x=x/t,d.y=A/(e.length-1),o.push(d.x,d.y);let y=c[3*A+0]*M,T=c[3*A+1],z=c[3*A+0]*R;l.push(y,T,z)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let M=S+x*e.length,R=M,A=M+e.length,y=M+e.length+1,T=M+1;a.push(R,A,T),a.push(y,T,A)}this.setIndex(a),this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var oi=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,p=[],u=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-r;for(let S=0;S<l;S++){let M=S*f-a;u.push(M,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let S=x+l*g,M=x+l*(g+1),R=x+1+l*(g+1),A=x+1+l*g;p.push(S,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mn=class n extends qt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,d=(t-e)/s,p=new U,u=new Re;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=a+m/i*r;p.x=f*Math.cos(g),p.y=f*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),u.x=(p.x/t+1)/2,u.y=(p.y/t+1)/2,h.push(u.x,u.y)}f+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,S=x,M=x+i+1,R=x+i+2,A=x+1;o.push(S,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ge=class n extends qt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+o,Math.PI),l=0,h=[],f=new U,d=new U,p=[],u=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],S=g/i,M=r+S*o,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R),y=0;g===0&&r===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let z=T/t,N=s+z*a;f.x=-A*Math.cos(N),f.y=R,f.z=A*Math.sin(N),u.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(z+y,1-S),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let S=h[g][x+1],M=h[g][x],R=h[g+1][x],A=h[g+1][x+1];(g!==0||r>0)&&p.push(S,M,A),(g!==i-1||c<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class n extends qt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new U,p=new U,u=new U;for(let v=0;v<=i;v++){let m=r+v/i*o;for(let g=0;g<=s;g++){let x=g/s*a;p.x=(e+t*Math.cos(m))*Math.cos(x),p.y=(e+t*Math.cos(m))*Math.sin(x),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),u.subVectors(p,d).normalize(),h.push(u.x,u.y,u.z),f.push(g/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(g,x,M),c.push(x,S,M)}this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Yd(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let s in i)e[s]=i[s]}return e}function Yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function v0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Wf={clone:qs,merge:fn},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nl=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case nh:a=e,o=2*t-i;break;case ih:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:r=e,c=2*i-t;break;case ih:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(i-t)/(s-t),v=u*u,m=v*u,g=-d*m+2*d*v-d*u,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*u+1,S=(-1-p)*m+(1.5+p)*v+.5*u,M=p*m-p*v;for(let R=0;R!==o;++R)a[R]=g*r[h+R]+x*r[l+R]+S*r[c+R]+M*r[f+R];return a}},al=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)a[d]=r[l+d]*f+r[c+d]*h;return a}},rl=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends _s{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(i-t)/(s-t),v=1-u;for(let m=0;m!==o;++m)a[m]=r[l+m]*v+r[c+m]*u;return a}let d=o*2,p=e-1;for(let u=0;u!==o;++u){let v=r[l+u],m=r[c+u],g=p*d+u*2,x=f[g],S=f[g+1],M=e*d+u*2,R=h[M],A=h[M+1],y=b0(i,t,x,R,s);a[u]=$f(y,v,S,A,m)}return a}};function $f(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function _0(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function b0(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=$f(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=_0(a,e,t,i,s);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),No(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break;case eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;No(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;No(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){ze("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&Ug(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fo,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,d=f-i,p=f+i;for(let u=0;u!==i;++u){let v=t[f+u];if(v!==t[d+u]||v!==t[p+u]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let f=o*i,d=r*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Zd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Yo;var bs=class extends Nn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=hr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};cl.prototype.ValueTypeName="number";var hl=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)In.slerpFlat(a,0,r,l-o,r,l,c);return a}},Er=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Nn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=hr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],u=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new xt,Kd=new U,Jd=new U,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new U,Uo=new In,Ti=new U,Ar=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Uo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Uo,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ko,Uo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Uo,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new U,Qd=new Re,ef=new Re,dn=class extends Ar{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,ef),t.subVectors(ef,Qd)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cr=class extends Ar{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=class extends pl{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rr=class extends Aa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var pa=-90,ma=1,Pa=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(pa,ma,e,t);s.layers=this.layers,this.add(s);let a=new dn(pa,ma,e,t);a.layers=this.layers,this.add(a);let r=new dn(pa,ma,e,t);r.layers=this.layers,this.add(r);let o=new dn(pa,ma,e,t);o.layers=this.layers,this.add(o);let c=new dn(pa,ma,e,t);c.layers=this.layers,this.add(c);let l=new dn(pa,ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},ml=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",w0=new RegExp("["+Bh+"]","g"),Oh="[^"+Bh+"]",M0="[^"+Bh.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),T0=/(WCOD+)?/.source.replace("WCOD",M0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),C0=new RegExp("^"+S0+T0+E0+A0+"$"),R0=["material","materials","bones","map"],rh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);R0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=rh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var tf=new xt,Pr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ki(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(nf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)oh(e[s],this,i,t);return i.sort(nf),i}};function nf(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)oh(a[r],e,t,!0)}}var La=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $h=class $h{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};$h.prototype.isMatrix2=!0;var lh=$h;var Lr=class extends ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function zh(n,e,t,i){let s=P0(i);switch(t){case Ah:return n*e;case Ml:return n*e/s.components*s.byteLength;case Sl:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case Tl:return n*e*2/s.components*s.byteLength;case Ch:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case El:return n*e*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Il:case Nl:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Fr:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Jl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Br:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(n){switch(n){case Sn:case Mh:return{byteLength:1,components:1};case ka:case Sh:case ci:return{byteLength:2,components:1};case bl:case wl:return{byteLength:2,components:4};case li:case _l:case $n:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function I0(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<f.length;p++){let u=f[d],v=f[p];v.start<=u.start+u.count+1?u.count=Math.max(u.count,v.start+v.count-u.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,u=f.length;p<u;p++){let v=f[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nv=`#define PI 3.141592653589793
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
} // validated`,iv=`vec3 transformedNormal = objectNormal;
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
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lv="gl_FragColor = linearToOutputTexel( gl_FragColor );",cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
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
#endif`,Pv=`uniform sampler2D dfgLUT;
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
}`,Lv=`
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,_y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,My=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,Oy=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`uniform float scale;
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
}`,$y=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,jy=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,ax=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:k0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:B0,aomap_fragment:O0,aomap_pars_fragment:z0,batching_pars_vertex:G0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:$0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:Q0,color_pars_vertex:ev,color_vertex:tv,common:nv,defaultnormal_vertex:iv,displacementmap_pars_vertex:sv,displacementmap_vertex:av,emissivemap_fragment:rv,emissivemap_pars_fragment:ov,colorspace_fragment:lv,colorspace_pars_fragment:cv,envmap_fragment:hv,envmap_common_pars_fragment:uv,envmap_pars_fragment:dv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:Sv,envmap_vertex:pv,fog_vertex:mv,fog_pars_vertex:gv,fog_fragment:vv,fog_pars_fragment:yv,gradientmap_pars_fragment:xv,lightmap_pars_fragment:_v,lights_lambert_fragment:bv,lights_lambert_pars_fragment:wv,lights_pars_begin:Mv,lights_toon_fragment:Tv,lights_toon_pars_fragment:Ev,lights_phong_fragment:Av,lights_phong_pars_fragment:Cv,lights_physical_fragment:Rv,lights_physical_pars_fragment:Pv,lights_fragment_begin:Lv,lights_fragment_maps:Iv,lights_fragment_end:Dv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Bv,map_fragment:Ov,map_pars_fragment:zv,map_particle_fragment:Gv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Wv,morphinstance_vertex:$v,morphcolor_vertex:qv,morphnormal_vertex:Xv,morphtarget_pars_vertex:Yv,morphtarget_vertex:jv,normal_fragment_begin:Zv,normal_fragment_maps:Kv,normal_pars_fragment:Jv,normal_pars_vertex:Qv,normal_vertex:ey,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:sy,iridescence_pars_fragment:ay,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ly,project_vertex:cy,dithering_fragment:hy,dithering_pars_fragment:uy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:py,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:vy,skinbase_vertex:yy,skinning_pars_vertex:xy,skinning_vertex:_y,skinnormal_vertex:by,specularmap_fragment:wy,specularmap_pars_fragment:My,tonemapping_fragment:Sy,tonemapping_pars_fragment:Ty,transmission_fragment:Ey,transmission_pars_fragment:Ay,uv_pars_fragment:Cy,uv_pars_vertex:Ry,uv_vertex:Py,worldpos_vertex:Ly,background_vert:Iy,background_frag:Dy,backgroundCube_vert:Ny,backgroundCube_frag:ky,cube_vert:Uy,cube_frag:Fy,depth_vert:By,depth_frag:Oy,distance_vert:zy,distance_frag:Gy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:Wy,linedashed_frag:$y,meshbasic_vert:qy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:jy,meshmatcap_vert:Zy,meshmatcap_frag:Ky,meshnormal_vert:Jy,meshnormal_frag:Qy,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:ax,points_vert:rx,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},xe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Di={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Di.physical={uniforms:fn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var sc={r:0,b:0,g:0},dx=new xt,mp=new Ve;mp.set(-1,0,0,0,1,0,0,0,1);function fx(n,e,t,i,s,a){let r=new qe(0),o=s===!0?0:1,c,l,h=null,f=0,d=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function u(x){let S=!1,M=p(x);M===null?m(r,o):M&&M.isColor&&(m(M,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,S){let M=p(S);M&&M.isCubeTexture?(l===void 0&&(l=new G(new Je(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:qs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mp),l.material.toneMapped=ht.getTransfer(M.colorSpace)!==yt,(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new G(new oi(2,2),new Pi({name:"BackgroundMaterial",uniforms:qs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ht.getTransfer(M.colorSpace)!==yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(sc,Fh(n)),t.buffers.color.setClear(sc.r,sc.g,sc.b,S,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,S=1){r.set(x),o=S,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(r,o)},render:u,addToRenderList:v,dispose:g}}function px(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(B,V,O,P,q){let Z=!1,X=f(B,P,O,V);a!==X&&(a=X,l(a.object)),Z=p(B,P,O,q),Z&&u(B,P,O,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,M(B,V,O,P),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,V,O,P){let q=P.wireframe===!0,Z=i[V.id];Z===void 0&&(Z={},i[V.id]=Z);let X=B.isInstancedMesh===!0?B.id:0,ae=Z[X];ae===void 0&&(ae={},Z[X]=ae);let Y=ae[O.id];Y===void 0&&(Y={},ae[O.id]=Y);let ne=Y[q];return ne===void 0&&(ne=d(c()),Y[q]=ne),ne}function d(B){let V=[],O=[],P=[];for(let q=0;q<t;q++)V[q]=0,O[q]=0,P[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:P,object:B,attributes:{},index:null}}function p(B,V,O,P){let q=a.attributes,Z=V.attributes,X=0,ae=O.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let se=q[Y],Ee=Z[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Ee=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Ee=B.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;X++}return a.attributesNum!==X||a.index!==P}function u(B,V,O,P){let q={},Z=V.attributes,X=0,ae=O.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let se=Z[Y];se===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(se=B.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),q[Y]=Ee,X++}a.attributes=q,a.attributesNum=X,a.index=P}function v(){let B=a.newAttributes;for(let V=0,O=B.length;V<O;V++)B[V]=0}function m(B){g(B,0)}function g(B,V){let O=a.newAttributes,P=a.enabledAttributes,q=a.attributeDivisors;O[B]=1,P[B]===0&&(n.enableVertexAttribArray(B),P[B]=1),q[B]!==V&&(n.vertexAttribDivisor(B,V),q[B]=V)}function x(){let B=a.newAttributes,V=a.enabledAttributes;for(let O=0,P=V.length;O<P;O++)V[O]!==B[O]&&(n.disableVertexAttribArray(O),V[O]=0)}function S(B,V,O,P,q,Z,X){X===!0?n.vertexAttribIPointer(B,V,O,q,Z):n.vertexAttribPointer(B,V,O,P,q,Z)}function M(B,V,O,P){v();let q=P.attributes,Z=O.getAttributes(),X=V.defaultAttributeValues;for(let ae in Z){let Y=Z[ae];if(Y.location>=0){let ne=q[ae];if(ne===void 0&&(ae==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),ae==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let K=He.buffer,ve=He.type,Me=He.bytesPerElement,ke=ve===n.INT||ve===n.UNSIGNED_INT||ne.gpuType===_l;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Ye=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Bt=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Be=0;Be<Y.locationSize;Be++)g(Y.location+Be,_e.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Be=0;Be<Y.locationSize;Be++)m(Y.location+Be);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Be=0;Be<Y.locationSize;Be++)S(Y.location+Be,Ee/Y.locationSize,ve,se,Ye*Me,(Bt+Ee/Y.locationSize*Be)*Me,ke)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e,ne.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _e=0;_e<Y.locationSize;_e++)S(Y.location+_e,Ee/Y.locationSize,ve,se,Ee*Me,Ee/Y.locationSize*_e*Me,ke)}}else if(X!==void 0){let se=X[ae];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Y.location,se);break;case 3:n.vertexAttrib3fv(Y.location,se);break;case 4:n.vertexAttrib4fv(Y.location,se);break;default:n.vertexAttrib1fv(Y.location,se)}}}}x()}function R(){z();for(let B in i){let V=i[B];for(let O in V){let P=V[O];for(let q in P){let Z=P[q];for(let X in Z)h(Z[X].object),delete Z[X];delete P[q]}}delete i[B]}}function A(B){if(i[B.id]===void 0)return;let V=i[B.id];for(let O in V){let P=V[O];for(let q in P){let Z=P[q];for(let X in Z)h(Z[X].object),delete Z[X];delete P[q]}}delete i[B.id]}function y(B){for(let V in i){let O=i[V];for(let P in O){let q=O[P];if(q[B.id]===void 0)continue;let Z=q[B.id];for(let X in Z)h(Z[X].object),delete Z[X];delete q[B.id]}}}function T(B){for(let V in i){let O=i[V],P=B.isInstancedMesh===!0?B.id:0,q=O[P];if(q!==void 0){for(let Z in q){let X=q[Z];for(let ae in X)h(X[ae].object),delete X[ae];delete q[Z]}delete O[P],Object.keys(O).length===0&&delete i[V]}}}function z(){N(),r=!0,a!==s&&(a=s,l(a.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function mx(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function gx(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==hi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Sn&&y!==$n&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function vx(n){let e=this,t=null,i=0,s=!1,a=!1,r=new mn,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let u=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||u===null||u.length===0||a&&!m)a?h(null):l();else{let x=a?0:i,S=x*4,M=g.clippingState||null;c.value=M,M=h(u,d,S,p);for(let R=0;R!==S;++R)M[R]=t[R];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,u){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,u!==!0||m===null){let g=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=p;S!==v;++S,M+=4)r.copy(f[S]).applyMatrix4(x,o),r.normal.toArray(m,M),m[M+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Gr=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Hs});a.uniforms.tEquirect.value=t;let r=new G(s,a),o=t.minFilter;return t.minFilter===es&&(t.minFilter=gn),new Pa(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Xf=256,yx=3,xx=20,gp=256,vp=16,_x=3,bx=new U,wx=new qe,rc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pa(1,10,null),this._boxMesh=new G(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=bx}=a,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(wx));let m=new Pa(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=u,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xf,kh(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===Na?this._setSize(e.image.length===0?Xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yf(e,!1,!1),i=Math.log2(e)-yx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=Sx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/vp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-_x)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tx());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Yf(n,e,t){return new Gr(n,{minFilter:es,generateMipmaps:e,type:ci,colorSpace:ur,depthBuffer:t})}function Vr(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:yn,blending:Hs,depthTest:!1,depthWrite:!1})}function Mx(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Sx(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function Tx(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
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
	`)}function jf(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ex(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?r(d):a(d)}function a(d){if(d&&d.isTexture){let p=d.mapping;if(p===vl||p===yl)if(e.has(d)){let u=e.get(d).texture;return o(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let v=new Gr(u.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===vl||p===yl,v=p===Ws||p===Na;if(u||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new rc(n)),m=u?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return u&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new rc(n)),m=u?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===vl?d.mapping=Ws:p===yl&&(d.mapping=Na),d}function c(d){let p=0,u=6;for(let v=0;v<u;v++)d[v]!==void 0&&p++;return p===u}function l(d){let p=d.target;p.removeEventListener("dispose",l);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ax(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function Cx(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(u=>delete s[u]);function o(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id],r.unregister(u);let v=a.get(u);v&&(e.remove(v),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(u,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(u){let v=u.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(u){let v=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?vr:gr,M=new S(Math.ceil(x/3)*6,1),R=M.array;if(v!==null){let y=v.array;g=v.version;for(let T=0,z=0;T<x;T+=3){let N=y[T+0],B=y[T+1],V=y[T+2];R[z++]=N,R[z++]=B,R[z++]=B,R[z++]=V,R[z++]=V,R[z++]=N}}else{g=m.version;for(let y=0,T=0;y<x;y+=3){let z=y+0,N=y+1,B=y+2;R[T++]=z,R[T++]=N,R[T++]=N,R[T++]=B,R[T++]=B,R[T++]=z}}M.version=g;let A=a.get(u);A&&e.remove(A),a.set(u,M)}function d(u){let v=a.get(u);if(v){let m=u.index;m!==null&&v.version<m.version&&f(u)}else f(u);return a.get(u)}function p(){for(let u in s){let v=s[u].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function Rx(n,e,t){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){n.drawElements(i,d,a,f*r),t.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,a,f*r,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:ze("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,e,t){let i=new WeakMap,s=new Lt;function a(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;p===!0&&(S=1),u===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*R*4*f),y=new pr(A,M,R,f);y.type=$n,y.needsUpdate=!0;let T=S*4;for(let N=0;N<f;N++){let B=m[N],V=g[N],O=x[N],P=M*R*4*N;for(let q=0;q<B.count;q++){let Z=q*T;p===!0&&(s.fromBufferAttribute(B,q),A[P+Z+0]=s.x,A[P+Z+1]=s.y,A[P+Z+2]=s.z,A[P+Z+3]=0),u===!0&&(s.fromBufferAttribute(V,q),A[P+Z+4]=s.x,A[P+Z+5]=s.y,A[P+Z+6]=s.z,A[P+Z+7]=0),v===!0&&(s.fromBufferAttribute(O,q),A[P+Z+8]=s.x,A[P+Z+9]=s.y,A[P+Z+10]=s.z,A[P+Z+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new Re(M,R)},i.set(o,d),o.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let u=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function Ix(n,e,t,i,s){let a=new WeakMap;function r(l){let h=s.render.frame,f=l.geometry,d=e.get(l,f);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return d}function o(){a=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Dx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Nx(n,e,t,i,s,a){let r=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new qt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(h,f),p=new Cr(-1,1,1,-1,0,1),u=null,v=null,m=!1,g,x=null,S=[],M=!1;this.setSize=function(R,A){r.setSize(R,A),o!==null&&o.setSize(R,A),c!==null&&c.setSize(R,A);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(R,A)}},this.setEffects=function(R){S=R,M=S.length>0&&S[0].isRenderPass===!0;let A=r.width,y=r.height;S.length>0&&o===null&&(o=new Dn(A,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(A,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(z=>z.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ji(A,y),a===!0&&(l.format=ts,l.type=$s)),r.dispose(),r.depthTexture=T?l:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let z=0;z<S.length;z++){let N=S[z];N.setSize&&N.setSize(A,y),T&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(R,A){if(m||R.toneMapping===Li&&S.length===0)return!1;if(x=A,A!==null){let y=A.width,T=A.height;(r.width!==y||r.height!==T)&&this.setSize(y,T)}return M===!1&&R.setRenderTarget(r),g=R.toneMapping,R.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=g,m=!0;let y=r,T=o;for(let z=0;z<S.length;z++){let N=S[z];N.enabled!==!1&&(N.render(R,T,y,A),N.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(u!==R.outputColorSpace||v!==R.toneMapping){u=R.outputColorSpace,v=R.toneMapping,f.defines={},ht.getTransfer(u)===yt&&(f.defines.SRGB_TRANSFER="");let z=Dx[v];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(x),R.render(d,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var yp=new vn,xp=new Ji(1,1),_p=new Mr(1),bp=new pr,wp=new Ko,Mp=new wr,Kf=[],Jf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Kf[s];if(a===void 0&&(a=new Float32Array(s),Kf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oc(n,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),Yt(t,i)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),Yt(t,i)}}function Gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),Yt(t,i)}}function Hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function lc(n){return n.version===0&&(n.compareFunction=Lh,n.needsUpdate=!0),n}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=lc(xp):a=yp,t.setTexture2D(e||a,s)}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wp,s)}function Jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lc(_p):a=Mp,t.setTextureCube(e||a,s)}function Qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bp,s)}function e_(n){switch(n){case 5126:return kx;case 35664:return Ux;case 35665:return Fx;case 35666:return Bx;case 35674:return Ox;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return $x;case 5125:return qx;case 36294:return Xx;case 36295:return Yx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function t_(n,e){n.uniform1fv(this.addr,e)}function n_(n,e){let t=Ba(e,this.size,2);n.uniform2fv(this.addr,t)}function i_(n,e){let t=Ba(e,this.size,3);n.uniform3fv(this.addr,t)}function s_(n,e){let t=Ba(e,this.size,4);n.uniform4fv(this.addr,t)}function a_(n,e){let t=Ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r_(n,e){let t=Ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o_(n,e){let t=Ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function l_(n,e){n.uniform1iv(this.addr,e)}function c_(n,e){n.uniform2iv(this.addr,e)}function h_(n,e){n.uniform3iv(this.addr,e)}function u_(n,e){n.uniform4iv(this.addr,e)}function d_(n,e){n.uniform1uiv(this.addr,e)}function f_(n,e){n.uniform2uiv(this.addr,e)}function p_(n,e){n.uniform3uiv(this.addr,e)}function m_(n,e){n.uniform4uiv(this.addr,e)}function g_(n,e,t){let i=this.cache,s=e.length,a=oc(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=lc(xp):r=yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function v_(n,e,t){let i=this.cache,s=e.length,a=oc(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||wp,a[r])}function y_(n,e,t){let i=this.cache,s=e.length,a=oc(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lc(_p):r=Mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function x_(n,e,t){let i=this.cache,s=e.length,a=oc(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||bp,a[r])}function __(n){switch(n){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return a_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return x_}}var Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function b_(n,e,t){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let a=qh.exec(i),r=qh.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){np(t,l===void 0?new Yh(o,n,e):new jh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Zh(o),np(t,f)),t=f}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);b_(o,c,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w_=37297,M_=0;function S_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var sp=new Ve;function T_(n){ht._getMatrix(sp,ht.workingColorSpace,n);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case dr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ap(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+S_(n.getShaderSource(e),o)}else return a}function E_(n,e){let t=T_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[mh]:"Linear",[gh]:"Reinhard",[vh]:"Cineon",[yh]:"ACESFilmic",[_h]:"AgX",[bh]:"Neutral",[xh]:"Custom"};function C_(n,e){let t=A_[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new U;function R_(){ht.getLuminanceCoefficients(ac);let n=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function L_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function zr(n){return n!==""}function rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(n){return n.replace(D_,N_)}function N_(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kh(t)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(k_,U_)}function U_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function cp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var F_={[Gs]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function B_(n){return F_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O_={[Na]:"ENVMAP_MODE_REFRACTION"};function z_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":O_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function H_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G_[n.combine]||"ENVMAP_BLENDING_NONE"}function V_(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=B_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=z_(t),f=H_(t),d=P_(t),p=L_(a),u=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(v=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Li?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),r=Kh(r),r=rp(r,t),r=op(r,t),o=Kh(o),o=rp(o,t),o=op(o,t),r=lp(r),o=lp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+r,S=g+m+o,M=ip(s,s.VERTEX_SHADER,x),R=ip(s,s.FRAGMENT_SHADER,S);s.attachShader(u,M),s.attachShader(u,R),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function A(N){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(u)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",P=B.trim(),q=V.trim(),Z=O.trim(),X=!0,ae=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,M,R);else{let Y=ap(s,M,"vertex"),ne=ap(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+Y+`
`+ne)}else P!==""?Fe("WebGLProgram: Program Info Log:",P):(q===""||Z==="")&&(ae=!1);ae&&(N.diagnostics={runnable:X,programLog:P,vertexShader:{log:q,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(M),s.deleteShader(R),y=new Fa(s,u),T=I_(s,u)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(u,w_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=R,this}var W_=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qh(e),t.set(e,i)),i}},Qh=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};function $_(n){return n===Es||n===Fr||n===Br}function q_(n,e,t,i,s,a){let r=new wa,o=new Jh,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function u(y,T,z,N,B,V){let O=N.fog,P=B.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||q,Z),ae=d[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let He,K,ve,Me;if(ae){let ye=Di[ae];He=ye.vertexShader,K=ye.fragmentShader}else{He=y.vertexShader,K=y.fragmentShader;let ye=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,ye,bt),ve=ye.id,Me=bt.id}let ke=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ye=B.isInstancedMesh===!0,Bt=B.isBatchedMesh===!0,Be=!!y.map,_t=!!y.matcap,Tt=!!X,ot=Tt&&X.isPMREMTexture===!0,an=!!y.aoMap,Vt=!!y.lightMap,wn=!!y.bumpMap&&y.wireframe===!1,Nt=!!y.normalMap,Si=!!y.displacementMap,Kt=!!y.emissiveMap,Fn=!!y.metalnessMap,Bn=!!y.roughnessMap,On=y.anisotropy>0,F=y.clearcoat>0,zn=y.diffuseRoughness>0,Rt=y.dispersion>0,Pt=y.retroreflectivity>0,ge=y.iridescence>0,Wt=y.sheen>0,Ue=y.transmission>0,$e=On&&!!y.anisotropyMap,C=F&&!!y.clearcoatMap,_=F&&!!y.clearcoatNormalMap,W=F&&!!y.clearcoatRoughnessMap,re=zn&&!!y.diffuseRoughnessMap,ie=ge&&!!y.iridescenceMap,ce=ge&&!!y.iridescenceThicknessMap,pe=Wt&&!!y.sheenColorMap,Q=Wt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ue=!!y.specularColorMap,I=!!y.specularIntensityMap,te=Ue&&!!y.transmissionMap,J=Ue&&!!y.thicknessMap,de=!!y.gradientMap,le=!!y.alphaMap,he=y.alphaTest>0,Pe=!!y.alphaHash,Ke=!!y.extensions,oe=Li;y.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ne=ot?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,je={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:K,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&B._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&B.instanceColor!==null,instancingMorph:Ye&&B.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:_t,envMap:Tt,envMapMode:Tt&&X.mapping,envMapPMREM:ot,envMapMaxLod:ot?Ne.length-1:null,envMapSize:ot?Ne[0].width:null,aoMap:an,lightMap:Vt,bumpMap:wn,normalMap:Nt,displacementMap:Si,emissiveMap:Kt,normalMapObjectSpace:Nt&&y.normalMapType===Rf,normalMapTangentSpace:Nt&&y.normalMapType===ic,packedNormalMap:Nt&&y.normalMapType===ic&&$_(y.normalMap.format),metalnessMap:Fn,roughnessMap:Bn,anisotropy:On,anisotropyMap:$e,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:zn,diffuseRoughnessMap:re,dispersion:Rt,retroreflection:Pt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ue,specularIntensityMap:I,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:y.transparent===!1&&y.blending===Da&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Pe,combine:y.combine,mapUv:Be&&p(y.map.channel),aoMapUv:an&&p(y.aoMap.channel),lightMapUv:Vt&&p(y.lightMap.channel),bumpMapUv:wn&&p(y.bumpMap.channel),normalMapUv:Nt&&p(y.normalMap.channel),displacementMapUv:Si&&p(y.displacementMap.channel),emissiveMapUv:Kt&&p(y.emissiveMap.channel),metalnessMapUv:Fn&&p(y.metalnessMap.channel),roughnessMapUv:Bn&&p(y.roughnessMap.channel),anisotropyMapUv:$e&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(y.sheenRoughnessMap.channel),specularMapUv:ee&&p(y.specularMap.channel),specularColorMapUv:ue&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:te&&p(y.transmissionMap.channel),thicknessMapUv:J&&p(y.thicknessMap.channel),alphaMapUv:le&&p(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Nt||On),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Be||le),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Nt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Kt&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ft,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)T.push(z),T.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(m(T,y),g(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function x(y){let T=d[y.type],z;if(T){let N=Di[T];z=Wf.clone(N.uniforms)}else z=y.uniforms;return z}function S(y,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new V_(n,T,y,s),l.push(z),h.set(T,z)),z}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function A(){o.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:A}}function X_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,u,v,m,g){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:p,material:u,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[e]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=u,x.materialVariant=r(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),e++,x}function c(d,p,u,v,m,g,x){x.reversedDepth===!0&&(m=-m);let S=o(d,p,u,v,m,g);u.transmission>0?i.push(S):u.transparent===!0?s.push(S):t.push(S)}function l(d,p,u,v,m,g){let x=o(d,p,u,v,m,g);u.transmission>0?i.unshift(x):u.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,p){t.length>1&&t.sort(d||Y_),i.length>1&&i.sort(p||hp),s.length>1&&s.sort(p||hp)}function f(){for(let d=e,p=n.length;d<p;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:f,sort:h}}function j_(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new up,n.set(i,[r])):s>=a.length?(r=new up,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function K_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var J_=0;function Q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eb(n){let e=new Z_,t=K_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,a=new xt,r=new xt;function o(l){let h=0,f=0,d=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let p=0,u=0,v=0,m=0,g=0,x=0,S=0,M=0,R=0,A=0,y=0,T=0,z=0,N=0;l.sort(Q_);for(let V=0,O=l.length;V<O;V++){let P=l[V],q=P.color,Z=P.intensity,X=P.distance,ae=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Es?ae=P.shadow.map.texture:ae=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=q.r*Z,f+=q.g*Z,d+=q.b*Z;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],Z);N++}else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[u]=se,i.sunShadowMap[u]=ae;let Ee=ne.getViewportCount();for(let He=0;He<Ee;He++)i.sunShadowMatrix[v+He]=ne.getMatrix(He),i.sunShadowCascade[v+He]=ne._cascadeData[He];v+=Ee,u++}i.sun[p]=Y,p++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=Y,m++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(q).multiplyScalar(Z),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[x]=Y;let ne=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ne.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[x]=ne.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[x]=se,i.spotShadowMap[x]=ae,y++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(q).multiplyScalar(Z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=Y,S++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=P.shadow.matrix,A++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(Z),Y.groundColor.copy(P.groundColor).multiplyScalar(Z),i.hemi[M]=Y,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let B=i.hash;(B.sunLength!==p||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==x||B.rectAreaLength!==S||B.hemiLength!==M||B.numSunShadows!==u||B.numDirectionalShadows!==R||B.numPointShadows!==A||B.numSpotShadows!==y||B.numSpotMaps!==T||B.numLightProbes!==N)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-z,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,B.sunLength=p,B.directionalLength=m,B.pointLength=g,B.spotLength=x,B.rectAreaLength=S,B.hemiLength=M,B.numSunShadows=u,B.numDirectionalShadows=R,B.numPointShadows=A,B.numSpotShadows=y,B.numSpotMaps=T,B.numLightProbes=N,i.version=J_++)}function c(l,h){let f=0,d=0,p=0,u=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(M.isSpotLight){let R=i.spot[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function dp(n){let e=new eb(n),t=[],i=[],s=[];function a(f){h.camera=f,t.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function tb(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new dp(n),e.set(s,[o])):a>=r.length?(o=new dp(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ib=`uniform sampler2D shadow_pass;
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
}`,sb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ab=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],fp=new xt,Or=new U,Xh=new U;function rb(n,e,t){let i=new ys,s=new Re,a=new Re,r=new Lt,o=new nl,c=new il,l={},h=t.maxTextureSize,f={[Ts]:yn,[yn]:Ts,[ft]:ft},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:nb,fragmentShader:ib}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new qt;u.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new G(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let g=this.type;this.render=function(A,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===rf&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Hs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;O&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(q=>q.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,q=A.length;P<q;P++){let Z=A[P],X=Z.shadow;if(X===void 0){Fe("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ae.x),s.x=a.x*ae.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ae.y),s.y=a.y*ae.y,X.mapSize.y=a.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ia){if(Z.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Dn(s.x,s.y,{format:Es,type:ci,minFilter:gn,magFilter:gn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Ji(s.x,s.y,$n),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=ji,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn}else Z.isPointLight?(X.map=new Gr(s.x),X.map.depthTexture=new Mr(s.x,li)):(X.map=new Dn(s.x,s.y),X.map.depthTexture=new Ji(s.x,s.y,li)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=ji,this.type===Gs?(X.map.depthTexture.compareFunction=Y?Ph:Rh,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,T);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ee=0;Ee<ne;Ee++){let He=X.getCamera(Ee);if(Z.isPointLight){let K=X.camera,ve=X.matrix,Me=Z.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),Or.setFromMatrixPosition(Z.matrixWorld),K.position.copy(Or),Xh.copy(K.position),Xh.add(sb[Ee]),K.up.copy(ab[Ee]),K.lookAt(Xh),K.updateMatrixWorld(),ve.makeTranslation(-Or.x,-Or.y,-Or.z),fp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(fp,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let K=X.getViewport(Ee);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),V.viewport(r)}i=X.getFrustum(Ee),M(y,T,He,Z,se,this.type)}X.isPointLightShadow!==!0&&this.type===Ia&&x(X,T),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,N,B)};function x(A,y){let T=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Dn(s.x,s.y,{format:Es,type:ci}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(y,null,T,p,v,null)}function S(A,y,T,z){let N=null,B=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)N=B;else if(N=T.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=N.uuid,O=y.uuid,P=l[V];P===void 0&&(P={},l[V]=P);let q=P[O];q===void 0&&(q=N.clone(),P[O]=q,y.addEventListener("dispose",R)),N=q}if(N.visible=y.visible,N.wireframe=y.wireframe,z===Ia?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:f[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=n.properties.get(N);V.light=T}return N}function M(A,y,T,z,N,B){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===Ia)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let P=e.update(A),q=A.material;if(Array.isArray(q)){let Z=P.groups;for(let X=0,ae=Z.length;X<ae;X++){let Y=Z[X],ne=q[Y.materialIndex];if(ne&&ne.visible){let se=S(A,ne,z,B);A.onBeforeShadow(n,A,y,T,P,se,Y),n.renderBufferDirect(T,null,P,se,A,Y),A.onAfterShadow(n,A,y,T,P,se,Y)}}}else if(q.visible){let Z=S(A,q,z,B);A.onBeforeShadow(n,A,y,T,P,Z,null),n.renderBufferDirect(T,null,P,Z,A,null),A.onAfterShadow(n,A,y,T,P,Z,null)}}let O=A.children;for(let P=0,q=O.length;P<q;P++)M(O[P],y,T,z,N,B)}function R(A){A.target.removeEventListener("dispose",R);for(let T in l){let z=l[T],N=A.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function ob(n,e){function t(){let I=!1,te=new Lt,J=null,de=new Lt(0,0,0,0);return{setMask:function(le){J!==le&&!I&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){I=le},setClear:function(le,he,Pe,Ke,oe){oe===!0&&(le*=Ke,he*=Ke,Pe*=Ke),te.set(le,he,Pe,Ke),de.equals(te)===!1&&(n.clearColor(le,he,Pe,Ke),de.copy(te))},reset:function(){I=!1,J=null,de.set(-1,0,0,0)}}}function i(){let I=!1,te=!1,J=null,de=null,le=null;return{setReversed:function(he){if(te!==he){let Pe=e.get("EXT_clip_control");he?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=he;let Ke=le;le=null,this.setClear(Ke)}},getReversed:function(){return te},setTest:function(he){he?_e(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(he){J!==he&&!I&&(n.depthMask(he),J=he)},setFunc:function(he){if(te&&(he=zf[he]),de!==he){switch(he){case Oo:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Go:n.depthFunc(n.LESS);break;case va:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case $o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){I=he},setClear:function(he){le!==he&&(le=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){I=!1,J=null,de=null,le=null,te=!1}}}function s(){let I=!1,te=null,J=null,de=null,le=null,he=null,Pe=null,Ke=null,oe=null;return{setTest:function(Ne){I||(Ne?_e(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!I&&(n.stencilMask(Ne),te=Ne)},setFunc:function(Ne,je,ye){(J!==Ne||de!==je||le!==ye)&&(n.stencilFunc(Ne,je,ye),J=Ne,de=je,le=ye)},setOp:function(Ne,je,ye){(he!==Ne||Pe!==je||Ke!==ye)&&(n.stencilOp(Ne,je,ye),he=Ne,Pe=je,Ke=ye)},setLocked:function(Ne){I=Ne},setClear:function(Ne){oe!==Ne&&(n.clearStencil(Ne),oe=Ne)},reset:function(){I=!1,te=null,J=null,de=null,le=null,he=null,Pe=null,Ke=null,oe=null}}}let a=new t,r=new i,o=new s,c={},l=new WeakMap,h={},f={},d={},p=new WeakMap,u=[],v=null,m=!1,g=null,x=null,S=null,M=null,R=null,A=null,y=null,T=new qe(0,0,0),z=0,N=!1,B=null,V=null,O=null,P=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ae>=2);let ne=null,se={},Ee=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new Lt().fromArray(Ee),ve=new Lt().fromArray(He);function Me(I,te,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(I,he),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<J;Pe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let ke={};ke[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),r.setFunc(va),wn(!1),Nt(ch),_e(n.CULL_FACE),an(Hs);function _e(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ye(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Bt(I,te){return d[I]!==te?(n.bindFramebuffer(I,te),d[I]=te,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(I,te){let J=u,de=!1;if(I){J=p.get(te),J===void 0&&(J=[],p.set(te,J));let le=I.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Pe=le.length;he<Pe;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function _t(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let Tt={[Vs]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};Tt[hf]=n.MIN,Tt[uf]=n.MAX;let ot={[df]:n.ZERO,[ff]:n.ONE,[pf]:n.SRC_COLOR,[dh]:n.SRC_ALPHA,[_f]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[fh]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Mf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function an(I,te,J,de,le,he,Pe,Ke,oe,Ne){if(I===Hs){m===!0&&(Ye(n.BLEND),m=!1);return}if(m===!1&&(_e(n.BLEND),m=!0),I!==of){if(I!==g||Ne!==N){if((x!==Vs||R!==Vs)&&(n.blendEquation(n.FUNC_ADD),x=Vs,R=Vs),Ne)switch(I){case Da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gt:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case Da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}S=null,M=null,A=null,y=null,T.set(0,0,0),z=0,g=I,N=Ne}return}le=le||te,he=he||J,Pe=Pe||de,(te!==x||le!==R)&&(n.blendEquationSeparate(Tt[te],Tt[le]),x=te,R=le),(J!==S||de!==M||he!==A||Pe!==y)&&(n.blendFuncSeparate(ot[J],ot[de],ot[he],ot[Pe]),S=J,M=de,A=he,y=Pe),(Ke.equals(T)===!1||oe!==z)&&(n.blendColor(Ke.r,Ke.g,Ke.b,oe),T.copy(Ke),z=oe),g=I,N=!1}function Vt(I,te){I.side===ft?Ye(n.CULL_FACE):_e(n.CULL_FACE);let J=I.side===yn;te&&(J=!J),wn(J),I.blending===Da&&I.transparent===!1?an(Hs):an(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let de=I.stencilWrite;o.setTest(de),de&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function wn(I){B!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),B=I)}function Nt(I){I!==sf?(_e(n.CULL_FACE),I!==V&&(I===ch?n.cullFace(n.BACK):I===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),V=I}function Si(I){I!==O&&(X&&n.lineWidth(I),O=I)}function Kt(I,te,J){I?(_e(n.POLYGON_OFFSET_FILL),(P!==te||q!==J)&&(P=te,q=J,r.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):Ye(n.POLYGON_OFFSET_FILL)}function Fn(I){I?_e(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function Bn(I){I===void 0&&(I=n.TEXTURE0+Z-1),ne!==I&&(n.activeTexture(I),ne=I)}function On(I,te,J){J===void 0&&(ne===null?J=n.TEXTURE0+Z-1:J=ne);let de=se[J];de===void 0&&(de={type:void 0,texture:void 0},se[J]=de),(de.type!==I||de.texture!==te)&&(ne!==J&&(n.activeTexture(J),ne=J),n.bindTexture(I,te||ke[I]),de.type=I,de.texture=te)}function F(){let I=se[ne];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function zn(){try{n.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Pt(){try{n.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function ge(){try{n.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function $e(){try{n.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function _(){try{n.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function re(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function ie(I,te){f[I]!==te&&(n.pixelStorei(I,te),f[I]=te)}function ce(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function pe(I){ve.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function Q(I,te){let J=l.get(te);J===void 0&&(J=new WeakMap,l.set(te,J));let de=J.get(I);de===void 0&&(de=n.getUniformBlockIndex(te,I.name),n.uniformBlockBinding(te,de,de),J.set(I,de))}function ee(I,te,J){let le=l.get(te).get(I);c[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),c[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,se={},d={},c={},p=new WeakMap,u=[],v=null,m=!1,g=null,x=null,S=null,M=null,R=null,A=null,y=null,T=new qe(0,0,0),z=0,N=!1,B=null,V=null,O=null,P=null,q=null,K.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_e,disable:Ye,bindFramebuffer:Bt,drawBuffers:Be,useProgram:_t,setBlending:an,setMaterial:Vt,setFlipSided:wn,setCullFace:Nt,setLineWidth:Si,setPolygonOffset:Kt,setScissorTest:Fn,activeTexture:Bn,bindTexture:On,unbindTexture:F,compressedTexImage2D:zn,compressedTexImage3D:Rt,texImage2D:_,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:$e,texStorage3D:C,texSubImage2D:Pt,texSubImage3D:ge,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ue,scissor:ce,viewport:pe,reset:ue}}function lb(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,f=new Set,d,p=new WeakMap,u=new Set,v=new FinalizationRegistry(C=>u.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return m?new OffscreenCanvas(C,_):fr("canvas")}function x(C,_,W){let re=1,ie=$e(C);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(re*ie.width),pe=Math.floor(re*ie.height);d===void 0&&(d=g(ce,pe));let Q=_?g(ce,pe):d;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(C,0,0,ce,pe),Fe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,_,W,re,ie,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),W===n.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),_===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),W===n.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),W===n.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let ee=ce?dr:ht.getTransfer(ie);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=ee===yt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),W===n.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,_){let W;return C?_===null||_===li||_===$s?W=n.DEPTH24_STENCIL8:_===$n?W=n.DEPTH32F_STENCIL8:_===ka&&(W=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===li||_===$s?W=n.DEPTH_COMPONENT24:_===$n?W=n.DEPTH_COMPONENT32F:_===ka&&(W=n.DEPTH_COMPONENT16),W}function T(C,_){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==gn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function z(C){let _=new WeakRef(C);i.get(C).__ref=_,u.add(_),v.register(C,_,_)}function N(C){let _=i.get(C).__ref;_!==void 0&&(u.delete(_),v.unregister(_))}function B(C){O(C.target)}function V(C){P(C.target)}function O(C){C.removeEventListener("dispose",B),N(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",V),N(C),ae(C)}function q(){for(let C of u){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):O(_))}u.clear(),f.clear()}function Z(C){let _=i.get(C);if(_.__webglInit===void 0)return;let W=C.source,re=p.get(W);if(re){let ie=re[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(C),Object.keys(re).length===0&&p.delete(W)}i.remove(C)}function X(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let W=C.source,re=p.get(W);delete re[_.__cacheKey],r.memory.textures--}function ae(C){let _=i.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let ce=0;ce<_.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[ie]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=C.textures;for(let ie=0,ce=re.length;ie<ce;ie++){let pe=i.get(re[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),r.memory.textures--),i.remove(re[ie])}i.remove(C)}let Y=0;function ne(){Y=0}function se(){return Y}function Ee(C){Y=C}function He(){let C=Y;return C>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function K(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function ve(C,_){let W=i.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let re=C.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,C,_);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function Me(C,_){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,_);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function ke(C,_){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function _e(C,_){let W=i.get(C);if(C.version>0&&W.__version!==C.version){wn(W,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}let Ye={[qo]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},Bt={[tn]:n.NEAREST,[Af]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},Be={[Lf]:n.NEVER,[Lh]:n.ALWAYS,[If]:n.LESS,[Rh]:n.LEQUAL,[Df]:n.EQUAL,[Ph]:n.GEQUAL,[Nf]:n.GREATER,[kf]:n.NOTEQUAL};function _t(C,_){if(_.type===$n&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===gn||_.magFilter===xl||_.magFilter===Ir||_.magFilter===es||_.minFilter===gn||_.minFilter===xl||_.minFilter===Ir||_.minFilter===es)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ye[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ye[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ye[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Bt[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Bt[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==Ir&&_.minFilter!==es||_.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Tt(C,_){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",B),z(_));let re=_.source,ie=p.get(re);ie===void 0&&(ie={},p.set(re,ie));let ce=K(_);if(ce!==C.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[ce].usedTimes++;let pe=ie[C.__cacheKey];pe!==void 0&&(ie[C.__cacheKey].usedTimes--,pe.usedTimes===0&&X(_)),C.__cacheKey=ce,C.__webglTexture=ie[ce].texture}return W}function ot(C,_,W){return Math.floor(Math.floor(C/W)/_)}function an(C,_,W,re){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,re,_.data);else{ce.sort((I,te)=>I.start-te.start);let pe=0;for(let I=1;I<ce.length;I++){let te=ce[pe],J=ce[I],de=te.start+te.count,le=ot(J.start,_.width,4),he=ot(te.start,_.width,4);J.start<=de+1&&le===he&&ot(J.start+J.count-1,_.width,4)===le?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let I=0,te=ce.length;I<te;I++){let J=ce[I],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%_.width,Pe=Math.floor(de/_.width),Ke=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,he,Pe,Ke,oe,W,re,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Vt(C,_,W){let re=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=n.TEXTURE_3D);let ie=Tt(C,_),ce=_.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+W);let pe=i.get(ce);if(ce.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=ht.getPrimaries(ht.workingColorSpace),Ne=_.colorSpace===ns?null:ht.getPrimaries(_.colorSpace),je=_.colorSpace===ns||oe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=x(_.image,!1,s.maxTextureSize);ee=Ue(_,ee);let ue=a.convert(_.format,_.colorSpace),I=a.convert(_.type),te=A(_.internalFormat,ue,I,_.normalized,_.colorSpace,_.isVideoTexture);_t(re,_);let J,de=_.mipmaps,le=_.isVideoTexture!==!0,he=pe.__version===void 0||ie===!0,Pe=ce.dataReady,Ke=T(_,ee);if(_.isDepthTexture)te=y(_.format===ts,_.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,I,null));else if(_.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,de[0].width,de[0].height);for(let oe=0,Ne=de.length;oe<Ne;oe++)J=de[oe],le?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,I,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,I,J.data);_.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height),Pe&&an(_,ee,ue,I)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,I,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,de[0].width,de[0].height,ee.depth);for(let oe=0,Ne=de.length;oe<Ne;oe++)if(J=de[oe],_.format!==hi)if(ue!==null)if(le){if(Pe)if(_.layerUpdates.size>0){let je=zh(J.width,J.height,_.format,_.type);for(let ye of _.layerUpdates){let bt=J.data.subarray(ye*je/J.data.BYTES_PER_ELEMENT,(ye+1)*je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,J.width,J.height,1,ue,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,I,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,ue,I,J.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,de[0].width,de[0].height);for(let oe=0,Ne=de.length;oe<Ne;oe++)J=de[oe],_.format!==hi?ue!==null?le?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,I,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,I,J.data)}else if(_.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,ee.width,ee.height,ee.depth),Pe)if(_.layerUpdates.size>0){let oe=zh(ee.width,ee.height,_.format,_.type);for(let Ne of _.layerUpdates){let je=ee.data.subarray(Ne*oe/ee.data.BYTES_PER_ELEMENT,(Ne+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,ue,I,je)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,I,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,I,ee.data);else if(_.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Ke,te,ee.width,ee.height,ee.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,I,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,I,ee.data);else if(_.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height);else{let oe=ee.width,Ne=ee.height;for(let je=0;je<Ke;je++)t.texImage2D(n.TEXTURE_2D,je,te,oe,Ne,0,ue,I,null),oe>>=1,Ne>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),f.add(_),oe.onpaint=Ne=>{let je=Ne.changedElements;for(let ye of f)je.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let je=n.RGBA,ye=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,ye,bt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=$e(de[0]);t.texStorage2D(n.TEXTURE_2D,Ke,te,oe.width,oe.height)}for(let oe=0,Ne=de.length;oe<Ne;oe++)J=de[oe],le?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,I,J):t.texImage2D(n.TEXTURE_2D,oe,te,ue,I,J);_.generateMipmaps=!1}else if(le){if(he){let oe=$e(ee);t.texStorage2D(n.TEXTURE_2D,Ke,te,oe.width,oe.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,I,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,I,ee);S(_)&&_.mipmapsAutoUpdate===!0&&M(re),pe.__version=ce.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function wn(C,_,W){if(_.image.length!==6)return;let re=Tt(C,_),ie=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let ce=i.get(ie);if(ie.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let pe=ht.getPrimaries(ht.workingColorSpace),Q=_.colorSpace===ns?null:ht.getPrimaries(_.colorSpace),ee=_.colorSpace===ns||pe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)!ue&&!I?te[ye]=x(_.image[ye],!0,s.maxCubemapSize):te[ye]=I?_.image[ye].image:_.image[ye],te[ye]=Ue(_,te[ye]);let J=te[0],de=a.convert(_.format,_.colorSpace),le=a.convert(_.type),he=A(_.internalFormat,de,le,_.normalized,_.colorSpace),Pe=_.isVideoTexture!==!0,Ke=ce.__version===void 0||re===!0,oe=ie.dataReady,Ne=T(_,J);_t(n.TEXTURE_CUBE_MAP,_);let je;if(_.isDepthTexture){if(he=y(_.format===ts,_.type),Ke)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,J.width,J.height,0,de,le,null)}else if(ue){Pe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,J.width,J.height);for(let ye=0;ye<6;ye++){je=te[ye].mipmaps;for(let bt=0;bt<je.length;bt++){let Jt=je[bt];_.format!==hi?de!==null?Pe?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,0,0,Jt.width,Jt.height,de,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,he,Jt.width,Jt.height,0,Jt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,0,0,Jt.width,Jt.height,de,le,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,he,Jt.width,Jt.height,0,de,le,Jt.data)}}}else{if(je=_.mipmaps,Pe&&Ke){je.length>0&&Ne++;let ye=$e(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(I){Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,de,le,te[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,te[ye].width,te[ye].height,0,de,le,te[ye].data);for(let bt=0;bt<je.length;bt++){let hs=je[bt].image[ye].image;Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,0,0,hs.width,hs.height,de,le,hs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,he,hs.width,hs.height,0,de,le,hs.data)}}else{Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,le,te[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,de,le,te[ye]);for(let bt=0;bt<je.length;bt++){let Jt=je[bt];Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,0,0,de,le,Jt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,he,de,le,Jt.image[ye])}}}S(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=ie.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Nt(C,_,W,re,ie,ce){let pe=a.convert(W.format,W.colorSpace),Q=a.convert(W.type),ee=A(W.internalFormat,pe,Q,W.normalized,W.colorSpace),ue=i.get(_),I=i.get(W);if(I.__renderTarget=_,!ue.__hasExternalTextures){let te=Math.max(1,_.width>>ce),J=Math.max(1,_.height>>ce);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,ee,te,J,_.depth,0,pe,Q,null):t.texImage2D(ie,ce,ee,te,J,0,pe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,I.__webglTexture,0,Pt(_)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,I.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(C,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let re=_.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ce=y(_.stencilBuffer,ie),pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),ce,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,C)}else{let re=_.textures;for(let ie=0;ie<re.length;ie++){let ce=re[ie],pe=a.convert(ce.format,ce.colorSpace),Q=a.convert(ce.type),ee=A(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),ee,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(C,_,W){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(_.depthTexture);ie.__renderTarget=_;let ce=re?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||ce.width!==_.width||ce.height!==_.height)&&(ce.width=_.width,ce.height=_.height,_.depthTexture.needsUpdate=!0),re?_e(_.depthTexture,0):ve(_.depthTexture,0);let pe=ie.__webglTexture,Q=Pt(_),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=_.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===ji)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else if(_.depthTexture.format===ts)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(C){let _=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=re}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Kt(_.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Kt(_.__webglFramebuffer[0],C,0):Kt(_.__webglFramebuffer,C,0);else if(W){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=n.createRenderbuffer(),Si(_.__webglDepthbuffer[re],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Si(_.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bn(C,_,W){let re=i.get(C);_!==void 0&&Nt(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Fn(C)}function On(C){let _=C.texture,W=i.get(C),re=i.get(_);C.addEventListener("dispose",V),z(C);let ie=C.textures,ce=C.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=_.version,r.memory.textures++),ce){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<_.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=i.get(ie[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&ge(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let ue=a.convert(ee.format,ee.colorSpace),I=a.convert(ee.type),te=A(ee.internalFormat,ue,I,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),J=Pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Si(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),_t(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Nt(W.__webglFramebuffer[Q][ee],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Nt(W.__webglFramebuffer[Q],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=ie[Q],I=i.get(ue),te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),_t(te,ue),Nt(W.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+Q,te,0),S(ue)&&M(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),_t(Q,_),_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Nt(W.__webglFramebuffer[ee],C,_,n.COLOR_ATTACHMENT0,Q,ee);else Nt(W.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,Q,0);S(_)?M(Q):_.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Fn(C)}function F(C){let _=C.textures;for(let W=0,re=_.length;W<re;W++){let ie=_[W];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ce=R(C),pe=i.get(ie).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let zn=[];function Rt(C){if(C.samples>0){if(ge(C)===!1){let _=C.textures,W=C.width,re=C.height,ie=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),Q=_.length>1;if(Q)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let I=i.get(_[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ie,n.NEAREST),c===!0&&(zn.length=0,zn.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let I=i.get(_[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Pt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Wt(C){let _=r.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Ue(C,_){let W=C.colorSpace,re=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ur&&W!==ns&&(ht.getTransfer(W)===yt?(re!==hi||ie!==Sn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),_}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=Me,this.setTexture3D=ke,this.setTextureCube=_e,this.rebindTextures=Bn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=ge,this.dispose=q}function cb(n,e){function t(i,s=ns){let a,r=ht.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return n.BYTE;if(i===Sh)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Ch)return n.RGB;if(i===hi)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===Dr||i===Nr||i===kr||i===Ur)if(r===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Dr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Dr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Pl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Il||i===Dl||i===Nl||i===kl||i===Fr||i===Ul)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ll||i===Il)return r===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Dl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nl)return a.COMPRESSED_R11_EAC;if(i===kl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Fr)return a.COMPRESSED_RG11_EAC;if(i===Ul)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fl||i===Bl||i===Ol||i===zl||i===Gl||i===Hl||i===Vl||i===Wl||i===$l||i===ql||i===Xl||i===Yl||i===jl||i===Zl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Fl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===Jl||i===Ql)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Kl)return r===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===tc||i===Br||i===nc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ec)return a.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Br)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:hb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends ai{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,u=null,v=typeof XRWebGLBinding<"u",m=new eu,g={},x=t.getContextAttributes(),S=null,M=null,R=[],A=[],y=new Re,T=null,z=null,N=new dn;N.viewport=new Lt;let B=new dn;B.viewport=new Lt;let V=[N,B],O=new ml,P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=R[K];return ve===void 0&&(ve=new Ma,R[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=R[K];return ve===void 0&&(ve=new Ma,R[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=R[K];return ve===void 0&&(ve=new Ma,R[K]=ve),ve.getHandSpace()};function Z(K){let ve=A.indexOf(K.inputSource);if(ve===-1)return;let Me=R[ve];Me!==void 0&&(Me.update(K.inputSource,K.frame,l||r),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let K=0;K<R.length;K++){let ve=A[K];ve!==null&&(A[K]=null,R[K].disconnect(ve))}P=null,q=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(S),p=null,d=null,f=null,s=null,M=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),z!==null){let K=z.camera;K.fov=z.fov,K.zoom=z.zoom,K.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ke=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?ts:ji,ke=x.stencil?$s:li);let Ye={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:hi,type:Sn,depthTexture:new Ji(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Dn(p.framebufferWidth,p.framebufferHeight,{format:hi,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(K){for(let ve=0;ve<K.removed.length;ve++){let Me=K.removed[ve],ke=A.indexOf(Me);ke>=0&&(A[ke]=null,R[ke].disconnect(Me))}for(let ve=0;ve<K.added.length;ve++){let Me=K.added[ve],ke=A.indexOf(Me);if(ke===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=A.length){A.push(Me),ke=Ye;break}else if(A[Ye]===null){A[Ye]=Me,ke=Ye;break}if(ke===-1)break}let _e=R[ke];_e&&_e.connect(Me)}}function Y(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ve=K.near,Me=K.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),O.near=B.near=N.near=ve,O.far=B.far=N.far=Me,(P!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,q=O.far),O.layers.mask=K.layers.mask|6,N.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let ke=K.parent,_e=O.cameras;Y(O,ke);for(let Ye=0;Ye<_e.length;Ye++)Y(_e[Ye],ke);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&K.isPerspectiveCamera&&(z={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,O,ke)};function ne(K,ve,Me){Me===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_a*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let se=null;function Ee(K,ve){if(h=ve.getViewerPose(l||r),u=ve,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ke=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let Be=0;Be<Me.length;Be++){let _t=Me[Be],Tt=null;if(p!==null)Tt=p.getViewport(_t);else{let an=f.getViewSubImage(d,_t);Tt=an.viewport,Be===0&&(e.setRenderTargetTextures(M,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(M))}let ot=V[Be];ot===void 0&&(ot=new dn,ot.layers.enable(Be),ot.viewport=new Lt,V[Be]=ot),ot.matrix.fromArray(_t.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(_t.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Be===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(ot)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Be=f.getDepthInformation(Me[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Be=0;Be<Me.length;Be++){let _t=Me[Be].camera;if(_t){let Tt=g[_t];Tt||(Tt=new Sr,g[_t]=Tt);let ot=f.getCameraImage(_t);Tt.sourceTexture=ot}}}}for(let Me=0;Me<R.length;Me++){let ke=A[Me],_e=R[Me];ke!==null&&_e!==void 0&&_e.update(ke,ve,l||r)}se&&se(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),u=null}let He=new pp;He.setAnimationLoop(Ee),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},db=new xt,Sp=new Ve;Sp.set(-1,0,0,0,1,0,0,0,1);function fb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Fh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),f(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),u(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,M=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(db.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pb(n,e,t,i){let s={},a={};function r(x,S){let M=S.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(u(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(x,R);let A=e.render.frame;a[x.id]!==A&&(l(x),a[x.id]=A)}function c(x){let S=n.createBuffer(),M=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],M=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,y=M.length;A<y;A++){let T=M[A];if(Array.isArray(T))for(let z=0,N=T.length;z<N;z++)h(T[z],A,z,R);else h(T,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,M,R){if(d(x,S,M,R)===!0){let A=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let z=0;z<y.length;z++){let N=y[z],B=v(N,!0);f(N,x.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,x.__data)}}function f(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,R){let A=x.value,y=S+"_"+M;if(Array.isArray(A)){R[y]===void 0&&(R[y]=[]);let T=R[y],z=!1;for(let N=0;N<A.length;N++)p(A[N],T,N)===!0&&(z=!0);return z}return p(A,R,y)}function p(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let R=S[M];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function u(x){let S=x.uniforms,M=0,R=16;for(let y=0,T=S.length;y<T;y++){let z=Array.isArray(S[y])?S[y]:[S[y]];for(let N=0,B=z.length;N<B;N++){let V=z[N],O=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(S[y])||Array.isArray(V.value),q=M;for(let X=0,ae=O.length;X<ae;X++){let Y=O[X],ne=v(Y,P),se=M%R,Ee=se%ne.boundary,He=se+Ee;M+=Ee,He!==0&&R-He<ne.storage&&(M+=R-He),X===0&&(q=M),M+=ne.storage}let Z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Z((M-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let A=M%R;return A>0&&(M+=R-A),x.__size=M,x.__cache={},this}function v(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:g}}var mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function gb(){return Ii===null&&(Ii=new yr(mb,16,16,Es,ci),Ii.name="DFG_LUT",Ii.minFilter=gn,Ii.magFilter=gn,Ii.wrapS=Ei,Ii.wrapT=Ei,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Hr=class{constructor(e={}){let{canvas:t=Ff(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Sn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;let v=p,m=new Set([El,Tl,Sl]),g=new Set([Sn,li,ka,$s,bl,wl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,A=null,y=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,V=null,O=null,P=null,q=null;this._outputColorSpace=$t;let Z=0,X=0,ae=null,Y=-1,ne=null,se=new Lt,Ee=new Lt,He=null,K=new qe(0),ve=0,Me=t.width,ke=t.height,_e=1,Ye=null,Bt=null,Be=new Lt(0,0,Me,ke),_t=new Lt(0,0,Me,ke),Tt=!1,ot=new ys,an=new Jo,Vt=!1,wn=!1,Nt=new xt,Si=new U,Kt=new Lt,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function On(){return ae===null?_e:1}let F=i;function zn(w,k){return t.getContext(w,k)}let Rt,Pt,ge,Wt,Ue,$e,C,_,W,re,ie,ce,pe,Q,ee,ue,I,te,J,de,le,he,Pe;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){let k="webgl2";if(F=zn(k,w),F===null)throw zn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+w.message),w}function Ke(){Rt=new Ax(F),Rt.init(),le=new cb(F,Rt),Pt=new gx(F,Rt,e,le),ge=new ob(F,Rt),Pt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),O=F.createFramebuffer(),P=F.createFramebuffer(),q=F.createFramebuffer(),Wt=new Px(F),Ue=new X_,$e=new lb(F,Rt,ge,Ue,Pt,le,Wt),C=new Ex(N),_=new I0(F),he=new px(F,_),W=new Cx(F,_,Wt,he),re=new Ix(F,W,_,he,Wt),te=new Lx(F,Pt,$e),ee=new vx(Ue),ie=new q_(N,C,Rt,Pt,he,ee),ce=new fb(N,Ue),pe=new j_,Q=new tb(Rt),I=new fx(N,C,ge,re,u,c),ue=new rb(N,re,Pt),Pe=new pb(F,Wt,Pt,ge),J=new mx(F,Rt,Wt),de=new Rx(F,Rt,Wt),Wt.programs=ie.programs,N.capabilities=Pt,N.extensions=Rt,N.properties=Ue,N.renderLists=pe,N.shadowMap=ue,N.state=ge,N.info=Wt}v!==Sn&&(z=new Nx(v,t.width,t.height,o,s,a));let oe=new tu(N,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w!==void 0&&(_e=w,this.setSize(Me,ke,!1))},this.getSize=function(w){return w.set(Me,ke)},this.setSize=function(w,k,j=!0){if(oe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,ke=k,t.width=Math.floor(w*_e),t.height=Math.floor(k*_e),j===!0&&(t.style.width=w+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Me*_e,ke*_e).floor()},this.setDrawingBufferSize=function(w,k,j){Me=w,ke=k,_e=j,t.width=Math.floor(w*j),t.height=Math.floor(k*j),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===Sn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(Be)},this.setViewport=function(w,k,j,H){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,k,j,H),ge.viewport(se.copy(Be).multiplyScalar(On()).round())},this.getScissor=function(w){return w.copy(_t)},this.setScissor=function(w,k,j,H){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,k,j,H),ge.scissor(Ee.copy(_t).multiplyScalar(On()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(w){ge.setScissorTest(Tt=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){Bt=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,j=!0){let H=0;if(w){let $=!1;if(ae!==null){let me=ae.texture.format;$=m.has(me)}if($){let me=ae.texture.type,we=g.has(me),fe=I.getClearColor(),be=I.getClearAlpha(),Ae=fe.r,Xe=fe.g,lt=fe.b;we?(x[0]=Ae,x[1]=Xe,x[2]=lt,x[3]=be,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=Ae,S[1]=Xe,S[2]=lt,S[3]=be,F.clearBufferiv(F.COLOR,0,S))}else H|=F.COLOR_BUFFER_BIT}k&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),I.dispose(),pe.dispose(),Q.dispose(),$e.dispose(),Ue.dispose(),C.dispose(),re.dispose(),W.dispose(),he.dispose(),Pe.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",md),oe.removeEventListener("sessionend",gd),Ns.stop()};function Ne(w){w.preventDefault(),Dh("WebGLRenderer: Context Lost."),B=!0}function je(){Dh("WebGLRenderer: Context Restored."),B=!1;let w=Wt.autoReset,k=ue.enabled,j=ue.autoUpdate,H=ue.needsUpdate,$=ue.type;Ke(),Wt.autoReset=w,ue.enabled=k,ue.autoUpdate=j,ue.needsUpdate=H,ue.type=$}function ye(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function bt(w){let k=w.target;k.removeEventListener("dispose",bt),Jt(k)}function Jt(w){hs(w),Ue.remove(w)}function hs(w){let k=Ue.get(w).programs;k!==void 0&&(k.forEach(function(j){ie.releaseProgram(j)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,j,H,$,me){k===null&&(k=Fn);let we=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=Ig(w,k,j,H,$);ge.setMaterial(H,we);let be=j.index,Ae=1;if(H.wireframe===!0){if(be=W.getWireframeAttribute(j),be===void 0)return;Ae=2}let Xe=j.drawRange,lt=j.attributes.position,Se=Xe.start*Ae,ct=(Xe.start+Xe.count)*Ae;me!==null&&(Se=Math.max(Se,me.start*Ae),ct=Math.min(ct,(me.start+me.count)*Ae)),be!==null?(Se=Math.max(Se,0),ct=Math.min(ct,be.count)):lt!=null&&(Se=Math.max(Se,0),ct=Math.min(ct,lt.count));let Ot=ct-Se;if(Ot<0||Ot===1/0)return;he.setup($,H,fe,j,be);let At,Et=J;if(be!==null&&(At=_.get(be),Et=de,Et.setIndex(At)),$.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*On()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if($.isLine){let ln=H.linewidth;ln===void 0&&(ln=1),ge.setLineWidth(ln*On()),$.isLineSegments?Et.setMode(F.LINES):$.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else $.isPoints?Et.setMode(F.POINTS):$.isSprite&&Et.setMode(F.TRIANGLES);if($.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ln=$._multiDrawStarts,Te=$._multiDrawCounts,pn=$._multiDrawCount,gt=be?_.get(be).bytesPerElement:1,ks=Ue.get(H).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)ks.setValue(F,"_gl_DrawID",cn),Et.render(ln[cn]/gt,Te[cn])}else if($.isInstancedMesh)Et.renderInstances(Se,Ot,$.count);else if(j.isInstancedBufferGeometry){let ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,ln);Et.renderInstances(Se,Ot,Te)}else Et.render(Se,Ot)};function pd(w,k,j,H){V!==null&&w.isNodeMaterial&&V.setObject(H,w),Vt===!0&&ee.setState(w,j,!1),w.transparent===!0&&w.side===ft&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Qa(w,k,H),w.side=Ts,w.needsUpdate=!0,Qa(w,k,H),w.side=ft):Qa(w,k,H)}this.compile=function(w,k,j=null){j===null&&(j=w),V!==null&&V.renderStart(w,k,j),A=Q.get(j),A.init(k),T.push(A),j.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),w!==j&&w.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),wn=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,wn),Vt===!0&&ee.setGlobalState(this.clippingPlanes,k),V!==null&&ue.render(A.state.shadowsArray,j,k);let H=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let fe=me[we];pd(fe,j,k,$),H.add(fe)}else pd(me,j,k,$),H.add(me)}),A=T.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(w,k,j=null){let H=this.compile(w,k,j);return new Promise($=>{function me(){if(H.forEach(function(we){let be=Ue.get(we).currentProgram;(be===void 0||be.isReady())&&H.delete(we)}),H.size===0){$(w);return}setTimeout(me,10)}Rt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Lc=null;function Pg(w){Lc&&Lc(w)}function md(){Ns.stop()}function gd(){Ns.start()}let Ns=new pp;Ns.setAnimationLoop(Pg),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(w){Lc=w,oe.setAnimationLoop(w),w===null?Ns.stop():Ns.start()},oe.addEventListener("sessionstart",md),oe.addEventListener("sessionend",gd),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(w,k);let j=oe.enabled===!0&&oe.isPresenting===!0,H=z!==null&&(ae===null||j)&&z.begin(N,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,k,ae),A=Q.get(w,T.length),A.init(k),A.state.textureUnits=$e.getTextureUnits(),T.push(A),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?an.setFromArrayCamera(k):ot.setFromProjectionMatrix(Nt,Hn,k.reversedDepth),wn=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,wn),R=pe.get(w,y.length),R.init(),y.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let we=N.xr.getDepthSensingMesh();we!==null&&Ic(we,k,-1/0,N.sortObjects)}Ic(w,k,0,N.sortObjects),R.finish(),V!==null&&V.updateLights(A.state.lightsArray),N.sortObjects===!0&&R.sort(Ye,Bt),Bn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Bn&&I.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ee.beginShadows();let $=A.state.shadowsArray;if(ue.render($,w,k),Vt===!0&&ee.endShadows(),(H&&z.hasRenderPass())===!1){let we=R.opaque,fe=R.transmissive;if(A.setupLights(),k.isArrayCamera){let be=k.cameras;if(fe.length>0)for(let Ae=0,Xe=be.length;Ae<Xe;Ae++){let lt=be[Ae];yd(we,fe,w,lt)}Bn&&I.render(w);for(let Ae=0,Xe=be.length;Ae<Xe;Ae++){let lt=be[Ae];vd(R,w,lt,lt.viewport)}}else fe.length>0&&yd(we,fe,w,k),Bn&&I.render(w),vd(R,w,k)}ae!==null&&X===0&&($e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae)),H&&z.end(N),w.isScene===!0&&w.onAfterRender(N,w,k),he.resetDefaultState(),Y=-1,ne=null,T.pop(),T.length>0?(A=T[T.length-1],$e.setTextureUnits(A.state.textureUnits),Vt===!0&&ee.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,V!==null&&V.renderEnd()};function Ic(w,k,j,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let we=k.isArrayCamera?an:ot;if(!w.frustumCulled||w.intersectsFrustum(we)){H&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let fe=re.update(w),be=w.material;be.visible&&R.push(w,fe,be,j,Kt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let we=k.isArrayCamera?an:ot;if(!w.frustumCulled||w.intersectsFrustum(we)){let fe=re.update(w),be=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Kt.copy(fe.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(be)){let Ae=fe.groups;for(let Xe=0,lt=Ae.length;Xe<lt;Xe++){let Se=Ae[Xe],ct=be[Se.materialIndex];ct&&ct.visible&&R.push(w,fe,ct,j,Kt.z,Se,k)}}else be.visible&&R.push(w,fe,be,j,Kt.z,null,k)}}}let me=w.children;for(let we=0,fe=me.length;we<fe;we++)Ic(me[we],k,j,H)}function vd(w,k,j,H){let{opaque:$,transmissive:me,transparent:we}=w;A.setupLightsView(j),Vt===!0&&ee.setGlobalState(N.clippingPlanes,j),H&&ge.viewport(se.copy(H)),$.length>0&&co($,k,j),me.length>0&&co(me,k,j),we.length>0&&co(we,k,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function yd(w,k,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Se=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Se?ci:Sn,minFilter:es,samples:Math.max(4,Pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let me=A.state.transmissionRenderTarget[H.id],we=H.viewport||se;me.setSize(we.z*N.transmissionResolutionScale,we.w*N.transmissionResolutionScale);let fe=N.getRenderTarget(),be=N.getActiveCubeFace(),Ae=N.getActiveMipmapLevel();N.setRenderTarget(me),N.getClearColor(K),ve=N.getClearAlpha(),ve<1&&N.setClearColor(16777215,.5),N.clear(),Bn&&I.render(j);let Xe=N.toneMapping;N.toneMapping=Li;let lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Vt===!0&&ee.setGlobalState(N.clippingPlanes,H),co(w,j,H),$e.updateMultisampleRenderTarget(me),$e.updateRenderTargetMipmap(me),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let ct=0,Ot=k.length;ct<Ot;ct++){let At=k[ct],{object:Et,geometry:ln,material:Te,group:pn}=At;if(Te.side===ft&&Et.layers.test(H.layers)){let gt=Te.side;Te.side=yn,Te.needsUpdate=!0,xd(Et,j,H,ln,Te,pn),Te.side=gt,Te.needsUpdate=!0,Se=!0}}Se===!0&&($e.updateMultisampleRenderTarget(me),$e.updateRenderTargetMipmap(me))}N.setRenderTarget(fe,be,Ae),N.setClearColor(K,ve),lt!==void 0&&(H.viewport=lt),N.toneMapping=Xe}function co(w,k,j){let H=k.isScene===!0?k.overrideMaterial:null;for(let $=0,me=w.length;$<me;$++){let we=w[$],{object:fe,geometry:be,group:Ae}=we,Xe=we.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),fe.layers.test(j.layers)&&xd(fe,k,j,be,Xe,Ae)}}function xd(w,k,j,H,$,me){V!==null&&$.isNodeMaterial&&V.setObject(w,$),w.onBeforeRender(N,k,j,H,$,me),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(N,k,j,H,w,me),$.transparent===!0&&$.side===ft&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,N.renderBufferDirect(j,k,H,$,w,me),$.side=Ts,$.needsUpdate=!0,N.renderBufferDirect(j,k,H,$,w,me),$.side=ft):N.renderBufferDirect(j,k,H,$,w,me),w.onAfterRender(N,k,j,H,$,me)}function _d(w){let k=0;for(let j of w)j.texture!==null&&k++;return k}function Qa(w,k,j){k.isScene!==!0&&(k=Fn);let H=Ue.get(w),$=A.state.lights,me=A.state.shadowsArray,we=$.state.version,fe=ie.getParameters(w,$.state,me,k,j,A.state.lightProbeGridArray),be=ie.getProgramCacheKey(fe),Ae=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let Xe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",bt),Ae=new Map,H.programs=Ae,H.programVariants=new Map);let lt=Ae.get(be);if(lt!==void 0){if(H.currentProgram===lt&&H.lightsStateVersion===we)return wd(w,fe),lt}else fe.uniforms=ie.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,j,fe),w.onBeforeCompile(fe,N),lt=ie.acquireProgram(fe,be),Ae.set(be,lt),H.uniforms=fe.uniforms;let Se=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Se.clippingPlanes=ee.uniform),wd(w,fe),H.needsLights=Ng(w),H.lightsStateVersion=we,H.needsLights&&(Se.ambientLightColor.value=$.state.ambient,Se.lightProbe.value=$.state.probe,Se.sunLights.value=$.state.sun,Se.sunLightShadows.value=$.state.sunShadow,Se.directionalLights.value=$.state.directional,Se.directionalLightShadows.value=$.state.directionalShadow,Se.spotLights.value=$.state.spot,Se.spotLightShadows.value=$.state.spotShadow,Se.rectAreaLights.value=$.state.rectArea,Se.ltc_1.value=$.state.rectAreaLTC1,Se.ltc_2.value=$.state.rectAreaLTC2,Se.pointLights.value=$.state.point,Se.pointLightShadows.value=$.state.pointShadow,Se.hemisphereLights.value=$.state.hemi,Se.sunShadowMatrix.value=$.state.sunShadowMatrix,Se.sunShadowCascade.value=$.state.sunShadowCascade,Se.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Se.spotLightMatrix.value=$.state.spotLightMatrix,Se.spotLightMap.value=$.state.spotLightMap,Se.pointShadowMatrix.value=$.state.pointShadowMatrix),H.numLightProbeGrids=_d(A.state.lightProbeGridArray),H.currentProgram=lt,H.uniformsList=null,lt}function Lg(w,k,j,H,$){let me=Ue.get(w),we=me.currentProgram.id+","+H+","+$,fe=me.programVariants.get(we);return fe===void 0?(fe=Qa(w,k,j),me.programVariants.set(we,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=$),fe}function bd(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Fa.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function wd(w,k){let j=Ue.get(w);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ig(w,k,j,H,$){k.isScene!==!0&&(k=Fn),$e.resetTextureUnits();let me=k.fog,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,fe=ae===null?N.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ht.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=C.get(H.envMap||we,be),Xe=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,At=Li;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(At=N.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=Et!==void 0?Et.length:0,Te=Ue.get(H),pn=A.state.lights;if(Vt===!0&&(wn===!0||w!==ne)){let kt=w===ne&&H.id===Y;ee.setState(H,w,kt)}let gt=!1,ks=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&Te.batching===!1||!$.isBatchedMesh&&Te.batching===!0||$.isBatchedMesh&&Te.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Te.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Te.instancing===!1||!$.isInstancedMesh&&Te.instancing===!0||$.isSkinnedMesh&&Te.skinning===!1||!$.isSkinnedMesh&&Te.skinning===!0||$.isInstancedMesh&&Te.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Te.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Te.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Te.instancingMorph===!1&&$.morphTexture!==null||Te.envMap!==Ae||H.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==Xe||Te.vertexTangents!==lt||Te.morphTargets!==Se||Te.morphNormals!==ct||Te.morphColors!==Ot||Te.morphTargetsCount!==ln||Te.numLightProbeGrids!==_d(A.state.lightProbeGridArray)?gt=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==At)&&(ks=!0):(gt=!0,Te.__version=H.version);let cn=Te.currentProgram;(gt===!0||ks===!0)&&(cn=ks===!0?Lg(H,k,$,fe,At):Qa(H,k,$),V&&H.isNodeMaterial&&V.onUpdateProgram(H,cn,Te));let ho=!1,us=!1,Us=!1,pt=cn.getUniforms(),rn=Te.uniforms;if(ge.useProgram(cn.program)&&(ho=!0,us=!0,Us=!0),H.id!==Y&&(Y=H.id,us=!0),ho||ne!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",w.projectionMatrix),pt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Qt=pt.map.cameraPosition;Qt!==void 0&&Qt.setValue(F,Si.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,us=!0,Us=!0)}if(Te.needsLights&&(pn.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",pn.state.sunShadowMap,$e),pn.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",pn.state.directionalShadowMap,$e),pn.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",pn.state.spotShadowMap,$e),pn.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",pn.state.pointShadowMap,$e)),$.isSkinnedMesh){pt.setOptional(F,$,"bindMatrix"),pt.setOptional(F,$,"bindMatrixInverse");let kt=$.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),pt.setValue(F,"boneTexture",kt.boneTexture,$e))}$.isBatchedMesh&&(pt.setOptional(F,$,"batchingTexture"),pt.setValue(F,"batchingTexture",$._matricesTexture,$e),pt.setOptional(F,$,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",$._indirectTexture,$e),pt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",$._colorsTexture,$e));let ei=j.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&te.update($,j,cn),(us||Te.receiveShadow!==$.receiveShadow)&&(Te.receiveShadow=$.receiveShadow,pt.setValue(F,"receiveShadow",$.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=gb()),us){if(pt.setValue(F,"toneMappingExposure",N.toneMappingExposure),Te.needsLights&&Dg(rn,Us),me&&H.fog===!0&&ce.refreshFogUniforms(rn,me),ce.refreshMaterialUniforms(rn,H,_e,ke,A.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let kt=M,Qt=0;for(let Hi of A.state.lightProbeGridArray)Hi.texture!==null&&(kt.textures[Qt]=Hi.texture,kt.min[Qt]=Hi.boundingBox.min,kt.max[Qt]=Hi.boundingBox.max,kt.resolution[Qt]=Hi.resolution,Qt++);for(let Hi in kt)kt[Hi].length=Qt;rn.probesSH.value=kt.textures,rn.probesMin.value=kt.min,rn.probesMax.value=kt.max,rn.probesResolution.value=kt.resolution}Fa.upload(F,bd(Te),rn,$e)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fa.upload(F,bd(Te),rn,$e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pt.setValue(F,"center",$.center),pt.setValue(F,"modelViewMatrix",$.modelViewMatrix),pt.setValue(F,"normalMatrix",$.normalMatrix),pt.setValue(F,"modelMatrix",$.matrixWorld),H.uniformsGroups!==void 0){let kt=H.uniformsGroups;for(let Qt=0,Hi=kt.length;Qt<Hi;Qt++){let Sd=kt[Qt];Pe.update(Sd,cn),Pe.bind(Sd,cn)}}return cn}function Dg(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ng(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,k,j){let H=Ue.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=k,Ue.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let j=Ue.get(w);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,j=0){ae=w,Z=k,X=j;let H=null,$=!1,me=!1;if(w){let fe=Ue.get(w);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(w.viewport),Ee.copy(w.scissor),He=w.scissorTest,ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(He),Y=-1;return}else if(fe.__webglFramebuffer===void 0)$e.setupRenderTarget(w);else if(fe.__hasExternalTextures)$e.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xe=w.depthTexture;if(fe.__boundDepthTexture!==Xe){if(Xe!==null&&Ue.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(w)}}let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ae[k])?H=Ae[k][j]:H=Ae[k],$=!0):w.samples>0&&$e.useMultisampledRTT(w)===!1?H=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[j]:H=Ae,se.copy(w.viewport),Ee.copy(w.scissor),He=w.scissorTest}else se.copy(Be).multiplyScalar(_e).floor(),Ee.copy(_t).multiplyScalar(_e).floor(),He=Tt;if(j!==0&&(H=O),ge.bindFramebuffer(F.FRAMEBUFFER,H)&&ge.drawBuffers(w,H),ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(He),$){let fe=Ue.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,j)}else if(me){let fe=k;for(let be=0;be<w.textures.length;be++){let Ae=Ue.get(w.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Ae.__webglTexture,j,fe)}}else if(w!==null&&j!==0){let fe=Ue.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,j)}Y=-1};function Md(w){let k=Ue.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Pt.textureFormatReadable(w.format),k.__typeReadable=Pt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,j,H,$,me,we,fe=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(F.FRAMEBUFFER,be);try{let Ae=w.textures[fe],Xe=Ae.format,lt=Ae.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Se=Md(Ae);if(Se.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&j>=0&&j<=w.height-$&&F.readPixels(k,j,H,$,le.convert(Xe),le.convert(lt),me)}finally{let Ae=ae!==null?Ue.get(ae).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,k,j,H,$,me,we,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we],Array.isArray(be)&&(be=be[0])),be)if(k>=0&&k<=w.width-H&&j>=0&&j<=w.height-$){ge.bindFramebuffer(F.FRAMEBUFFER,be);let Ae=w.textures[fe],Xe=Ae.format,lt=Ae.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Se=Md(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(k,j,H,$,le.convert(Xe),le.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ot=ae!==null?Ue.get(ae).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Ot);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Of(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,j=0){let H=Math.pow(2,-j),$=Math.floor(w.image.width*H),me=Math.floor(w.image.height*H),we=k!==null?k.x:0,fe=k!==null?k.y:0;$e.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,we,fe,$,me),ge.unbindTexture()},this.copyTextureToTexture=function(w,k,j=null,H=null,$=0,me=0){let we,fe,be,Ae,Xe,lt,Se,ct,Ot,At=w.isCompressedTexture?w.mipmaps[me]:w.image;if(j!==null)we=j.max.x-j.min.x,fe=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Ae=j.min.x,Xe=j.min.y,lt=j.isBox3?j.min.z:0;else{let pt=Math.pow(2,-$);we=Math.floor(At.width*pt),fe=Math.floor(At.height*pt),w.isDataArrayTexture?be=At.depth:w.isData3DTexture?be=Math.floor(At.depth*pt):be=1,Ae=0,Xe=0,lt=0}H!==null?(Se=H.x,ct=H.y,Ot=H.z):(Se=0,ct=0,Ot=0);let Et=le.convert(k.format),ln=le.convert(k.type),Te;k.isData3DTexture?($e.setTexture3D(k,0),Te=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($e.setTexture2DArray(k,0),Te=F.TEXTURE_2D_ARRAY):($e.setTexture2D(k,0),Te=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=ge.getParameter(F.UNPACK_ROW_LENGTH),gt=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),ks=ge.getParameter(F.UNPACK_SKIP_PIXELS),cn=ge.getParameter(F.UNPACK_SKIP_ROWS),ho=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let us=w.isDataArrayTexture||w.isData3DTexture,Us=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let pt=Ue.get(w),rn=Ue.get(k),ei=Ue.get(pt.__renderTarget),kt=Ue.get(rn.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,ei.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<be;Qt++)us&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,$,lt+Qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,me,Ot+Qt)),F.blitFramebuffer(Ae,Xe,Ae+we,Xe+fe,Se,ct,Se+we,ct+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Ue.has(w)){let pt=Ue.get(w),rn=Ue.get(k);ge.bindFramebuffer(F.READ_FRAMEBUFFER,P),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let ei=0;ei<be;ei++)us?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,$,lt+ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,$),Us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,me,Ot+ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,me),$!==0?F.blitFramebuffer(Ae,Xe,Ae+we,Xe+fe,Se,ct,Se+we,ct+fe,F.COLOR_BUFFER_BIT,F.NEAREST):Us?F.copyTexSubImage3D(Te,me,Se,ct,Ot+ei,Ae,Xe,we,fe):F.copyTexSubImage2D(Te,me,Se,ct,Ae,Xe,we,fe);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Us?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Te,me,Se,ct,Ot,we,fe,be,Et,ln,At.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,me,Se,ct,Ot,we,fe,be,Et,At.data):F.texSubImage3D(Te,me,Se,ct,Ot,we,fe,be,Et,ln,At):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,Se,ct,we,fe,Et,ln,At.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,Se,ct,At.width,At.height,Et,At.data):F.texSubImage2D(F.TEXTURE_2D,me,Se,ct,we,fe,Et,ln,At);ge.pixelStorei(F.UNPACK_ROW_LENGTH,pn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,ks),ge.pixelStorei(F.UNPACK_SKIP_ROWS,cn),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,ho),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&$e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$e.setTextureCube(w,0):w.isData3DTexture?$e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$e.setTexture2DArray(w,0):$e.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){Z=0,X=0,ae=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Tp={type:"change"},iu={type:"start"},Ap={type:"end"},cc=new Ki,Ep=new mn,vb=Math.cos(70*ui.DEG2RAD),jt=new U,Tn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nu=1e-6,hc=class extends Lr{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new In,this._lastTargetPosition=new U,this._quat=new In().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new La,this._sphericalDelta=new La,this._scale=1,this._panOffset=new U,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new U,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xb.bind(this),this._onPointerDown=yb.bind(this),this._onPointerUp=_b.bind(this),this._onContextMenu=Ab.bind(this),this._onMouseWheel=Mb.bind(this),this._onKeyDown=Sb.bind(this),this._onTouchStart=Tb.bind(this),this._onTouchMove=Eb.bind(this),this._onMouseDown=bb.bind(this),this._onMouseMove=wb.bind(this),this._interceptControlDown=Cb.bind(this),this._interceptControlUp=Rb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tp),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=jt.length();r=this._clampDistance(o*this._scale);let c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(cc.origin.copy(this.object.position),cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cc.direction))<vb?this.object.lookAt(this.target):(Ep.setFromNormalAndCoplanarPoint(this.object.up,this.target),cc.intersectPlane(Ep,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nu||this._lastTargetPosition.distanceToSquared(this.target)>nu?(this.dispatchEvent(Tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let a=jt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function yb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _b(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ap),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(iu)}function wb(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Mb(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(iu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ap))}function Sb(n){this.enabled!==!1&&this._handleKeyDown(n)}function Tb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(iu)}function Eb(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function Ab(n){this.enabled!==!1&&n.preventDefault()}function Cb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qn(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var is=0,kp=1,Pb=2,Lb=3,fi=4,Cp=["socken","waesche","decke","korb","buecher","schuhe"];function su(n,e,t,i,s,a){let r=n*e,o=new Float64Array(r).fill(1/0),c=new Int32Array(r).fill(-1),l=[];for(let f of t)o[f]=0,l.push(f);let h=new Uint8Array(r);for(;l.length;){let f=0;for(let v=1;v<l.length;v++)o[l[v]]<o[l[f]]&&(f=v);let d=l.splice(f,1)[0];if(h[d])continue;if(h[d]=1,i(d)){let v=[];for(let m=d;m!==-1;m=c[m])v.push(m);return v.reverse()}let p=d%n,u=d/n|0;for(let[v,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=p+v,x=u+m;if(g<0||x<0||g>=n||x>=e)continue;let S=x*n+g;if(h[S]||s(S)&&!i(S))continue;let M=o[d]+a(d,S);M<o[S]&&(o[S]=M,c[S]=d,l.push(S))}}return null}function Ib(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function Db(n,e){for(let t=0;t<60;t++){let i=Nb(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function Nb(n,e){let t=qn(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),a=2*i+1,r=2*s+1,o=Ib(n,t),c=(O,P)=>P*i+O,l=new Set,h=new Map,f=(O,P)=>{let q=O<P?O*9999+P:P*9999+O;return h.has(q)||h.set(q,1+t()*5),h.get(q)},d=Math.floor(t()*s),p=Math.floor(t()*s),u=[c(0,d)],v=2+Math.floor(t()*2)+(i>=9?1:0);for(let O=0;O<v;O++){let P=(O+1)/(v+1),q=Math.max(1,Math.min(i-2,Math.round(P*(i-1)+(t()-.5)*2))),Z=O%2===0==d<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);u.push(c(q,Z))}u.push(c(i-1,p));let m=[u[0]];for(let O=1;O<u.length;O++){let P=new Set(m),q=u[O];if(P.has(q))return null;let Z=su(i,s,[m[m.length-1]],X=>X===q,X=>P.has(X),f);if(!Z)return null;m=m.concat(Z.slice(1))}if(m.indexOf(c(i-1,p))!==m.length-1||m.length<i+3)return null;m.forEach(O=>l.add(O));let g=[[0,2*d+1]],x=[a-1,2*p+1],S=[{spawn:0,nodes:m}],M=0;for(let O=0;O<30&&M<o.alts;O++){let P=Math.floor(t()*(m.length-4)),q=P+3+Math.floor(t()*Math.min(8,m.length-P-3));if(q>=m.length)continue;let Z=m[P],X=m[q],ae=su(i,s,[Z],Y=>Y===X,Y=>l.has(Y)&&Y!==Z,f);if(!(!ae||ae.length<4||ae.length>(q-P+1)*2.2+2)){ae.slice(1,-1).forEach(Y=>l.add(Y));for(let Y of S.slice()){let ne=Y.nodes.indexOf(Z),se=Y.nodes.indexOf(X);ne>=0&&se>ne&&S.push({spawn:Y.spawn,nodes:[...Y.nodes.slice(0,ne),...ae,...Y.nodes.slice(se+1)]})}M++}}let R=1;for(let O=0;O<30&&R<o.spawns;O++){let P=t()<.5,q=1+Math.floor(t()*(i-3)),Z=P?0:s-1,X=c(q,Z);if(l.has(X))continue;let ae=[2*q+1,P?0:r-1];if(g.some(K=>K[0]===ae[0]&&K[1]===ae[1]))continue;let Y=new Set(m),ne=new Set(m.slice(1,Math.floor(m.length*.75))),se=su(i,s,[X],K=>ne.has(K),K=>l.has(K),f);if(!se||se.length<3)continue;se.slice(0,-1).forEach(K=>l.add(K));let Ee=se[se.length-1],He=g.length;g.push(ae);for(let K of S.slice()){if(K.spawn!==0)continue;let ve=K.nodes.indexOf(Ee);ve>=0&&S.push({spawn:He,nodes:[...se.slice(0,-1),...K.nodes.slice(ve)]})}R++}let A=new Uint8Array(a*r),y=(O,P)=>P*a+O,T=O=>{let P=[g[O.spawn]],q=O.nodes[0],Z=2*(q%i)+1,X=2*Math.floor(q/i)+1;P.push([Z,X]);for(let ae=1;ae<O.nodes.length;ae++){let Y=O.nodes[ae],ne=2*(Y%i)+1,se=2*Math.floor(Y/i)+1;P.push([(Z+ne)/2,(X+se)/2],[ne,se]),Z=ne,X=se}return P.push(x),P},z=S.map(T);for(let O of z)for(let[P,q]of O)A[y(P,q)]=kp;g.forEach(([O,P])=>A[y(O,P)]=Pb),A[y(x[0],x[1])]=Lb;let N=[],B=.1+t()*.05;for(let O=0;O<a*r;O++)A[O]!==is||t()>=B||(A[O]=fi,N.push({x:O%a,y:Math.floor(O/a),kind:Cp[Math.floor(t()*Cp.length)],rot:t()*Math.PI*2,v:t()}));let V=new Set(z.map(O=>O.map(P=>P.join(",")).join(";"))).size;return{night:n,seed:e,W:a,H:r,grid:A,clutter:N,spawns:g,goal:x,routes:S.map((O,P)=>({spawn:O.spawn,tiles:z[P],len:z[P].length})),branches:V}}var Ft={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},it={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3. Daf\xFCr 30 % weniger Schaden pro Treffer.",price:1.1},b:{name:"Nachgl\xFChen",desc:"Treffer brennen 3 s lang stark nach. Daf\xFCr schie\xDFt es 25 % langsamer.",price:.9}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Schaden \xD72,5, gegen Albtr\xE4ume noch einmal \xD71,5. Daf\xFCr 30 % langsamer und 15 % weniger Reichweite.",price:1.2},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie, 20 % mehr Reichweite. Daf\xFCr 30 % weniger Schaden.",price:1}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:12,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr, und macht 30 % mehr Schaden. Daf\xFCr 15 % weniger Reichweite.",price:1},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz. Daf\xFCr springt sie einmal weniger.",price:.9}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"40 % mehr Reichweite. Daf\xFCr bremst er 5 Prozentpunkte weniger.",price:1},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an. Daf\xFCr 20 % weniger Reichweite.",price:1.1}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:11,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"35 % gr\xF6\xDFerer Bereich. Daf\xFCr 15 % weniger Schaden.",price:1},b:{name:"Frisch aufgebr\xFCht",desc:"60 % mehr Schaden. Daf\xFCr 15 % kleinerer Bereich.",price:1.1}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"50 % mehr Reichweite. Daf\xFCr w\xE4chst der Zusatzschaden nicht mehr mit.",price:.9},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 Punkte). Daf\xFCr 20 % weniger Reichweite.",price:1.1}}},leuchtturm:{name:"Leuchtturm",cost:140,dtype:"licht",dmg:90,rate:.28,range:99,minRange:2,kind:"snipe",color:12577023,desc:"Sieht das ganze Zimmer au\xDFer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.",paths:{a:{name:"Nebelhorn",desc:"Der Treffer bet\xE4ubt kurz und trifft Geister daneben mit 40 % Schaden. Daf\xFCr 25 % weniger Schaden.",price:1},b:{name:"Fresnel-Linse",desc:"Geister unter 35 % Leben l\xF6sen sich nach dem Treffer sofort auf (au\xDFer Bosse). Daf\xFCr 20 % langsamer.",price:1.1}}},spieluhr:{name:"Spieluhr",cost:80,dtype:null,dmg:0,rate:.2,range:2.2,kind:"sleep",color:12110079,desc:"Spielt alle 5 s eine Melodie: Geister in Reichweite schlafen kurz ein und bleiben stehen. Bosse schlafen nicht.",paths:{a:{name:"Schlaflied",desc:"Geister schlafen 60 % l\xE4nger, 15 % mehr Reichweite. Daf\xFCr spielt sie 25 % seltener.",price:1},b:{name:"Karussell",desc:"Spielt doppelt so oft. Daf\xFCr 30 % k\xFCrzerer Schlaf und 10 % weniger Reichweite.",price:1}}},kerze:{name:"Kerze",cost:60,dtype:"waerme",dmg:5,rate:.8,range:2.3,kind:"ignite",color:16757594,desc:"Billig. Z\xFCndet Geister an: jeder Treffer legt eine Glut dazu, die 4 s lang brennt. Gluten stapeln sich.",paths:{a:{name:"Duftkerze",desc:"Jeder Treffer legt auch bei 2 Geistern daneben eine Glut, auf Stufe IV bei 3. Daf\xFCr brennt jede Glut 20 % schw\xE4cher.",price:1},b:{name:"Kerzenreihe",desc:"4 Gluten mehr pro Geist, jede brennt 30 % st\xE4rker. Daf\xFCr 20 % weniger Reichweite.",price:.9}}},lavalampe:{name:"Lavalampe",cost:100,dtype:"waerme",dmg:40,rate:.3,range:2.5,kind:"mine",color:16734842,desc:"Schie\xDFt nicht. Legt Wachsblasen auf den Weg, die platzen, wenn ein Geist dr\xFCberl\xE4uft. Fliegende Geister l\xF6sen sie nicht aus.",paths:{a:{name:"Klebewachs",desc:"Blasen kleben: 3 s lang 50 % langsamer und 20 % mehr Schaden nehmen. Daf\xFCr 25 % weniger Schaden.",price:.9},b:{name:"Gro\xDFer Blubb",desc:"80 % mehr Schaden und gr\xF6\xDFere Explosion. Daf\xFCr 2 Blasen weniger und legt 25 % langsamer.",price:1.1}}},projektor:{name:"Sternenprojektor",cost:110,dtype:"licht",dmg:5,rate:1,range:2,kind:"zone",slow:.12,mark:.1,color:10467583,desc:"Wirft Sterne auf den Boden: Geister darin werden langsamer, nehmen mehr Schaden und leichte Licht-Sch\xE4den. Fliegende Geister st\xFCrzen kurz ab.",paths:{a:{name:"Milchstra\xDFe",desc:"40 % gr\xF6\xDFerer Sternenhimmel. Daf\xFCr bremst und markiert er 30 % schw\xE4cher.",price:1},b:{name:"Sternschnuppe",desc:"Alle 3 s trifft eine Sternschnuppe den st\xE4rksten Geist im Himmel hart. Daf\xFCr 20 % kleinerer Himmel.",price:1.2}}},kuscheltier:{name:"Kuscheltier",cost:80,dtype:null,dmg:0,rate:0,range:1.5,kind:"buff",color:14262906,desc:"Macht selbst nichts, aber Lichter auf den 8 Feldern rundherum machen 15 % mehr Schaden.",paths:{a:{name:"Kuschelbande",desc:"Lichter daneben machen noch einmal 15 Punkte mehr Schaden. Schneller werden sie nicht.",price:1},b:{name:"Gute-Nacht-Kuss",desc:"Lichter daneben feuern 20 % schneller, auf Stufe IV 30 %. Daf\xFCr 10 Punkte weniger Schaden-Bonus.",price:1.1}}},wecker:{name:"Wecker",cost:130,dtype:"funken",dmg:38,rate:.2,range:3,kind:"charge",color:16769126,desc:"L\xE4dt sich 5 s auf und klingelt dann: Blitze treffen bis zu 5 Geister in Reichweite und bet\xE4uben kurz.",paths:{a:{name:"Schlummertaste",desc:"Klingelt doppelt so oft. Daf\xFCr 40 % weniger Schaden und halb so lange bet\xE4ubt.",price:1},b:{name:"Doppelglocke",desc:"Mehr als doppelt so stark und trifft 4 Geister mehr. Daf\xFCr klingelt er 40 % seltener.",price:1.2}}},traumfaenger:{name:"Traumf\xE4nger",cost:120,dtype:null,dmg:0,rate:0,range:1.8,kind:"catch",color:14725375,desc:"F\xE4ngt pro Welle den st\xE4rksten Geist in Reichweite ganz weg, ohne dass er zerf\xE4llt. Ab Stufe III zwei. Bosse nicht.",paths:{a:{name:"Gro\xDFes Netz",desc:"F\xE4ngt einen Geist mehr pro Welle (Stufe IV: zwei), 20 % mehr Reichweite. Gibt keine Ruhe zur\xFCck.",price:1.1},b:{name:"Gute Tr\xE4ume",desc:"Jeder gefangene Geist gibt 1 Ruhe zur\xFCck. Daf\xFCr nur 1 Fang pro Welle.",price:1}}},plasma:{name:"Plasmakugel",cost:115,dtype:"funken",dmg:7,rate:0,range:2.4,kind:"plasma",color:13662975,desc:"H\xE4lt Dauerblitze auf bis zu 3 Geister. Je l\xE4nger ein Blitz auf demselben Geist bleibt, desto st\xE4rker wird er (bis doppelt so stark).",paths:{a:{name:"Hand auf der Kugel",desc:"Alle Blitze auf einen Geist: 60 % mehr Schaden, l\xE4dt schneller und bis 3,5-fach auf. Daf\xFCr nur noch ein Ziel.",price:1.1},b:{name:"Gewitterkugel",desc:"Blitze auf 5 Geister, auf Stufe IV auf 6. Daf\xFCr laden sie sich nicht mehr auf.",price:.9}}},wunderkerze:{name:"Wunderkerze",cost:60,dtype:"funken",dmg:5,rate:2.2,range:1.9,kind:"cone",cone:.8,color:16743136,desc:"Billig, kurze Reichweite. Spr\xFCht schnell Funken in einen F\xE4cher und trifft alle Geister darin.",paths:{a:{name:"Feuerwerk",desc:"Von jedem getroffenen Geist springt ein Funke auf einen Geist daneben (halber Schaden). Daf\xFCr 15 % weniger Reichweite.",price:1},b:{name:"Bengalisches Feuer",desc:"Getroffene Geister spr\xFChen 2 s lang weiter Funken (Funken-Schaden \xFCber Zeit). Daf\xFCr spr\xFCht sie 30 % langsamer.",price:.9}}},drohne:{name:"W\xE4rme-Drohne",cost:105,dtype:"waerme",dmg:16,rate:2,range:2.1,kind:"drone",color:16751194,desc:"Eine kleine Drohne kreist um das Licht und w\xE4rmt alles, was sie streift. Fliegende Geister trifft sie doppelt.",paths:{a:{name:"Schwarm",desc:"Eine zweite Drohne kreist gegen\xFCber, beide machen 20 % weniger Schaden. Ein Geist wird pro Treffer nur einmal getroffen. Stark gegen Fliegende, gegen normale Geister schw\xE4cher als Turbo.",price:1.1},b:{name:"Turbo",desc:"Kreist schneller, 35 % mehr Schaden, gr\xF6\xDFerer W\xE4rmebereich. St\xE4rker gegen normale Geister, trifft Fliegende aber nicht mehr doppelt.",price:1}}}},$r=["nachtlicht","atem","kette","waerme","lampe","tagebuch","leuchtturm","kerze","spieluhr","lavalampe","projektor","kuscheltier","wecker","plasma","wunderkerze","traumfaenger","drohne"],ki=4;function za(n,e,t=null){let i=it[n],s=e-1,a={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0,minRange:i.minRange||0,splash:0,execute:0,ramp:0,rampT:0,cone:0,jump:0,spark:0,sleep:0,heat:0,stacks:0,spread:0,mines:0,blast:0,glue:0,ground:0,star:0,buffDmg:0,buffRate:0,charges:0,heal:0,drones:0,hitR:0,spin:1,stunAll:0};i.range>=50&&(a.range=i.range);let r=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&r==="a"&&(a.targets=o?3:2,a.dmg*=.7),n==="nachtlicht"&&r==="b"&&(a.burn=a.dmg*(o?.9:.7),a.rate*=.75),n==="lampe"&&r==="a"&&(a.dmg*=2.5,a.bossMul=1.5,a.rate*=.7,a.range*=.85),n==="lampe"&&r==="b"&&(a.pierce=!0,a.range*=1.2,a.dmg*=.7),n==="kette"&&r==="a"&&(a.chain+=o?4:2,a.dmg*=1.3,a.range*=.85),n==="kette"&&r==="b"&&(a.shieldMul=4,a.stun=o?.5:.3,a.chain-=1),n==="atem"&&r==="a"&&(a.range*=1.4,a.slow-=.05),n==="atem"&&r==="b"&&(a.pause=o?1.5:1,a.range*=.8),n==="waerme"&&r==="a"&&(a.range*=1.35,a.dmg*=.85),n==="waerme"&&r==="b"&&(a.dmg*=1.6,a.range*=.85),n==="tagebuch"&&r==="a"&&(a.range*=1.5,a.mark=i.mark+.05),n==="tagebuch"&&r==="b"&&(a.mark+=.2,a.range*=.8),n==="leuchtturm"&&r==="a"&&(a.stun=o?1.5:1,a.splash=.4,a.dmg*=.75),n==="leuchtturm"&&r==="b"&&(a.execute=o?.45:.35,a.rate*=.8),n==="spieluhr"&&(a.sleep=1.5+.15*s,r==="a"&&(a.sleep*=1.6,a.range*=1.15,a.rate*=.75),r==="b"&&(a.rate*=2,a.sleep*=.7,a.range*=.9)),n==="kerze"&&(a.heat=4*Math.pow(1.5,s),a.stacks=4+s,r==="a"&&(a.spread=o?3:2,a.heat*=.8),r==="b"&&(a.stacks+=4,a.heat*=1.3,a.range*=.8)),n==="lavalampe"&&(a.mines=3+s,a.blast=.9,r==="a"&&(a.dmg*=.75,a.glue=o?4:3,a.blast=1.1),r==="b"&&(a.dmg*=1.8,a.blast=o?1.5:1.3,a.mines-=2,a.rate*=.75)),n==="projektor"&&(a.ground=1.2,r==="a"&&(a.range*=1.4,a.slow*=.7,a.mark*=.7),r==="b"&&(a.star=a.dmg*(o?19.2:14.4),a.range*=.8)),n==="kuscheltier"&&(a.buffDmg=.15+.05*s,r==="a"&&(a.buffDmg+=.15),r==="b"&&(a.buffRate=o?.3:.2,a.buffDmg-=.1)),n==="wecker"&&(a.targets=5,a.stunAll=.3,r==="a"&&(a.rate*=2,a.dmg*=.6,a.stunAll=.15),r==="b"&&(a.rate*=.6,a.dmg*=2.2,a.targets+=4)),n==="traumfaenger"&&(a.charges=s>=2?2:1,r==="a"&&(a.charges+=o?2:1,a.range*=1.2),r==="b"&&(a.heal=1,a.charges=1)),n==="plasma"&&(a.targets=3,a.ramp=1,a.rampT=3,r==="a"&&(a.targets=1,a.dmg*=1.6,a.ramp=2.5,a.rampT=2),r==="b"&&(a.targets=o?6:5,a.ramp=0)),n==="wunderkerze"&&(a.cone=i.cone,r==="a"&&(a.jump=.5,a.range*=.85),r==="b"&&(a.spark=a.dmg*(o?1.2:1),a.rate*=.7)),n==="drohne"&&(a.drones=1,a.hitR=1,a.orbit=1,a.flyMul=2,r==="a"&&(a.drones=2,a.dmg*=.8),r==="b"&&(a.dmg*=1.35,a.hitR=1.2,a.spin=1.6,a.flyMul=1)),a}var kb=[.8,1.3,1.9],Ub=(n,e,t=null)=>Math.round(it[n].cost*kb[e-1]*(e>=2&&t&&it[n].paths[t].price||1)),ru=n=>Math.round(n*.7),Ce={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{licht:1.6,funken:.7},info:"Klein und schnell."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.6,waerme:.4},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{waerme:1.7,licht:.35},slowRes:.5,info:"Z\xE4h und schwer zu bremsen. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{licht:1.6,funken:.4},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{funken:1.5,waerme:.45},shield:.8,info:"Tr\xE4gt einen Schild, den Funken schneller brechen."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{funken:1.6,waerme:.4},heal:.06,info:"Heilt Geister in ihrer N\xE4he."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{waerme:1.6,licht:.4},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},flug:{name:"Gedankensprung",hp:30,speed:.85,reward:5,harm:1,size:.38,color:16757726,res:{licht:1.6,funken:.4},flies:!0,info:"Fliegt in Luftlinie vom Schrank zum Bett, \xFCber alles hinweg."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Va=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?","Hast du die Rechnung bezahlt?","Was, wenn du verschl\xE4fst?","Die haben bestimmt ohne dich geplant.","Du h\xE4ttest anrufen sollen.","Was denken eigentlich die Nachbarn?","Ist das Fenster wirklich zu?","Hast du den Termin vergessen?","Du bist zu sp\xE4t dran. Mit allem.","Warum schreibt keiner zur\xFCck?","Morgen musst du fr\xFCh raus.","War der Fleck am Arm gestern schon da?","Was, wenn das Geld nicht reicht?","Du hast heute schon wieder nichts geschafft.","Wei\xDFt du noch, die f\xFCnfte Klasse?","Gleich klingelt der Wecker.","L\xE4dt das Handy \xFCberhaupt?","Die anderen sind alle schon weiter.","Psst. Bist du noch wach?"],Wa={gruebel:["Warum eigentlich \u2026?","Lass uns das nochmal durchgehen.","Was h\xE4ttest du anders machen k\xF6nnen?","Moment, da war doch noch was."],fluester:["Psst \u2026","Nur ganz kurz \u2026","Hast du das geh\xF6rt?","Ich sag ja nur \u2026"],zweifel:["Bist du dir sicher?","Das kannst du doch gar nicht.","Vielleicht war es doch falsch.","Und wenn du dich irrst?"],schatten:["Ich war schon immer hier.","Was ist da unterm Bett?","Mach blo\xDF kein Licht an \u2026","Im Dunkeln sieht alles gr\xF6\xDFer aus."],wolke:["Was, wenn \u2026 und dann \u2026 und dann?","Das wird alles zu viel.","Da braut sich was zusammen.","Die Sorgen werden mehr, nicht weniger."],abwehr:["Mir geht\u2019s gut. Wirklich.","Dar\xFCber reden wir nicht.","Ist doch alles halb so wild.","Lass mich einfach in Ruhe."],schleife:["Und nochmal von vorne.","Herd aus? Herd aus? Herd aus?","Immer dasselbe, immer dasselbe.","Nur noch eine Runde."],verdraengt:["Daran denkst du jetzt nicht.","Das hast du doch vergessen, oder?","Ich bin gar nicht da.","Sp\xE4ter. Irgendwann."],flug:["Ach, und \xFCbrigens \u2026","Ganz anderes Thema!","Wei\xDFt du noch, damals?","Zack, schon bin ich da."],albtraum:["Was, wenn es nie aufh\xF6rt?","Du kannst nicht weglaufen.","Ich komme jede Nacht wieder.","Hier endet jeder Gedanke."],grossalb:["Du warst nie gut genug. Du wirst es nie sein.","Alles, wovor du Angst hast, bin ich.","Diese Nacht geh\xF6rt mir.","Jetzt sind nur noch wir zwei da."],gold:["Heute war eigentlich gar nicht so schlecht.","Du hast heute jemandem geholfen.","Morgen ist ein neuer Tag.","Du hast es bis hierhin geschafft."]},kn={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Lichter mit Licht-Schaden reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle Lichter reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},Ht={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"+30 % Schild",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Leben, +30 % Panzer",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"+25 % Tempo (alle)",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},Ga=2.5;function Fb(n,e){if(n<=1)return"klar";let t=qn(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var Ni={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle Lichter machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},Rp=["klopf","tee","fenster","fotos","gruebeln"],Bb=(n,e)=>({mut:Ni[n].mut?Ni[n].mut(e):0,cost:Ni[n].cost?Ni[n].cost(e):0}),pi={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Sch\xE4fchen z\xE4hlen",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function Up(n,e,t=[]){let i=qn(e^31249^n*131),s=[],a={};for(let r of t)a[r]=(a[r]||0)+1;for(;s.length<3;){let r=Object.keys(pi).filter(h=>!s.includes(h)),o=r.map(h=>Math.pow(1/3,a[h]||0)),c=i()*o.reduce((h,f)=>h+f,0),l=r[r.length-1];for(let h=0;h<r.length;h++)if(c-=o[h],c<=0){l=r[h];break}s.push(l)}return s}function Ob(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var ou=6;function Fp(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var Xn=15;function Bp(n){return 5+Math.min(5,Math.floor(n/2))}var zb=n=>110+20*Math.min(n-1,12),Op=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var lu=n=>10+4*n,zp=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1],["flug",5,1,1]],Pp={hpNight:1.12,hpWave:.2},Ha={dunkel:{name:"Dunkle Ecken",good:"waerme",bad:"licht",ghosts:["schatten","verdraengt"]},karussell:{name:"Gedankenkarussell",good:"funken",bad:"waerme",ghosts:["zweifel","schleife","abwehr"]},sturm:{name:"Sorgensturm",good:"licht",bad:"funken",ghosts:["fluester","wolke","flug"]}},au=["dunkel","karussell","sturm"],Lp={easy:[11,99],normal:[8,13],hard:[6,11],nightmare:[4,8]};function Gb(n,e,t="normal",i=[],s=!1){if(n===1)return["sturm"];if(n===2&&!s)return["karussell"];if(n>=Xn)return au.slice();let a=qn(e^32314^n*7919),r=u=>{u=u.slice();for(let v=u.length-1;v>0;v--){let m=Math.floor(a()*(v+1));[u[v],u[m]]=[u[m],u[v]]}return u},[o,c]=Lp[t]||Lp.normal,l=s?1:n>=c?3:n>=o?2:1;if(l===3)return au.slice();let h=i.length?i[i.length-1]:[],f=new Set(i.slice(1).flat()),d=r(au);if(l===1){let u=d.filter(m=>!f.has(m)&&!h.includes(m));return n<=4&&u.length?[u[0]]:[d.filter(m=>!(h.length===1&&h[0]===m))[0]||d[0]]}let p=d.slice(0,2);return h.length===2&&p.every(u=>h.includes(u))&&(p=[d[2],d[0]]),p}function Hb(n,e=2){let t=new Set(n.map(h=>Ha[h].good)),i=new Set(n.map(h=>Ha[h].bad)),s=!1;for(let h of[...t])i.has(h)&&(t.delete(h),i.delete(h),s=!0);if(!s)return{good:[...t],bad:[...i]};let a=qr(e,n),r={},o=0;a.forEach((h,f)=>{let d=a.length-f;o+=d;for(let p in Ft)r[p]=(r[p]||0)+d*(((Ce[h].res||{})[p]||1)-1)});let c={good:[],bad:[],weighted:!0},l=Object.keys(Ft).map(h=>[h,r[h]/Math.max(1,o)]).sort((h,f)=>f[1]-h[1]);return l[0][1]>.04&&c.good.push(l[0][0]),l[l.length-1][1]<-.04&&c.bad.push(l[l.length-1][0]),c}function qr(n,e){if(n===1)return["fluester"];let t=e.map(s=>Ha[s].ghosts),i=[];for(let s=0;s<3;s++)for(let a of t)a[s]&&i.push(a[s]);return i}function Vb(n,e,t,i=1,s=1,a=[],r=null){let o=Bp(n),c=Math.pow(Pp.hpNight,n-1)*(1+Pp.hpWave*(e-1)),l=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),h=Math.max(3,Math.round(l*i)),f;if(r){let m=qr(n,r),g=n===1?e>=2?1:0:Math.min(m.length,e+Math.max(0,r.length-1)),x=m.slice(0,g).filter(S=>!a.includes(S));f=[["gruebel",x.length?Math.max(1,4-x.length):5],...x.map((S,M)=>[S,M===x.length-1?3:2])]}else f=zp.filter(([m,g,x])=>(n>g||n===g&&e>=x)&&!a.includes(m)).map(([m,,,g])=>[m,g]);let d=f.reduce((m,g)=>m+g[1],0),p=[],u=0,v=t()<.35;for(let m=0;m<h;m++){let g=t()*d,x=f[0][0];for(let[M,R]of f)if((g-=R)<0){x=M;break}p.push(m<l?[u,x,c]:[u,x,c,1]);let S=Ce[x].hp>100?1.2:0;u+=S+(v?m%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===o&&n===Xn?(p.push([u+2,"albtraum",c*(.7+n*.08)]),p.push([u+14,"grossalb",c*(.7+n*.08)*2.6])):e===o&&p.push([u+2,"albtraum",c*(n===1?.45:.7+n*.08)]),p}var xn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25,mut:1.2,tileGood:.75,tileBuff:1.15,tileBad:.7,gUp:1,gDown:2,gUpMul:.6,gDownMul:1.3},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20,mut:1,tileGood:.6,tileBuff:1,tileBad:1,gUp:1,gDown:1,gUpMul:1,gDownMul:1},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Licht teurer und eines billiger, selten eines gesperrt, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20,mut:.9,tileGood:.45,tileBuff:.85,tileBad:1.25,towerUp:1.3,towerDown:.85,lock:.25,gUp:2,gDown:1,gUpMul:1.3,gDownMul:.8},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, Lichter teurer und manchmal eines gesperrt, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15,mut:.8,tileGood:.3,tileBuff:.7,tileBad:1.5,towerUp:1.5,towerDown:.85,lock:.5,gUp:2,gDown:1,gUpMul:1.6,gDownMul:.6}},Xr=["easy","normal","hard","nightmare"],Ip=5,di=[{id:"common",name:"Gew\xF6hnlich",w:60,color:14212328},{id:"rare",name:"Selten",w:25,color:5941503},{id:"epic",name:"Episch",w:11,color:11563263},{id:"legendary",name:"Legend\xE4r",w:4,color:16761402}],As={power:{name:"St\xE4rke",vals:[.15,.3,.5,.8]},range:{name:"Reichweite",vals:[.1,.2,.3,.45]},speed:{name:"Tempo",vals:[.12,.25,.4,.6]}};function Wb(n,e,t,i){if(e<Ip)return[];let s=qn(t^463333^e*977),a=n.W,r=n.H,o=[];for(let p of n.routes)for(let[u,v]of p.tiles)o.push([u,v]);let c=[];for(let p=0;p<r;p++)for(let u=0;u<a;u++){if(n.grid[p*a+u]!==is)continue;let v=0;for(let[m,g]of o)(m-u)**2+(g-p)**2<=6.25&&v++;v&&c.push({x:u,y:p,v})}c.sort((p,u)=>u.v-p.v);let l=c.slice(0,Math.max(8,Math.round(c.length*.25))),h=Math.min(6,2+Math.floor((e-Ip)/3)),f=[],d=di.reduce((p,u)=>p+u.w,0);for(let p=0;p<h&&l.length;p++){let u=l.splice(Math.floor(s()*l.length),1)[0],v=s()<i.tileGood,m=s()*d,g=0;for(let A=0;A<di.length;A++)if(m-=di[A].w,m<=0){g=A;break}let x=Object.keys(As),S=x[Math.floor(s()*x.length)],M=As[S].vals[g],R=v?M*i.tileBuff:-Math.min(.7,M*.8*i.tileBad);f.push({x:u.x,y:u.y,good:v,rar:g,stat:S,v:Math.round(R*100)/100})}return f}var Dp={hp:.25,speed:.15,dmg:.2};function $b(n,e,t,i=null){if(n<2)return[];let s=qn(e^24663^n*6151),a=i?["gruebel",...qr(n,i)]:zp.filter(([,l])=>n>=l).map(([l])=>l),r=[],o=new Set,c=l=>{let h=s()<.25?"*":a[Math.floor(s()*a.length)],f=Object.keys(Dp),d=f[Math.floor(s()*f.length)];o.has(h+d)&&(h="*"),o.add(h+d);let p=Dp[d]*(l?t.gUpMul:t.gDownMul)*(h==="*"?.5:1),u=(l?1:-1)*(d==="dmg"?-1:1);r.push({type:h,stat:d,v:Math.round(u*Math.min(.6,p)*100)/100,up:l})};for(let l=0;l<(t.gUp||0);l++)c(!0);for(let l=0;l<(t.gDown||0);l++)c(!1);return r}function qb(n,e,t){let i={cost:{},locked:null};if(!t.towerUp||n<2)return i;let s=qn(e^28899^n*4099),a=$r.filter(o=>o!=="nachtlicht"),r=()=>a.splice(Math.floor(s()*a.length),1)[0];return i.cost[r()]=t.towerUp,i.cost[r()]=t.towerDown,t.lock&&s()<t.lock&&(i.locked=r()),i}function Np(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],a=n[0][2];for(let r=0;r<i;r++)n.push([s*(r+1)/(i+1)+.2,"schatten",a,1]);n.sort((r,o)=>r[0]-o[0])}var Oa={target:.5,gain:2,step:.5,min:.7,max:2.5},Wr=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!xn[s.diff]?"normal":s.diff,this.diff=xn[this.diffId],this.towerMods=qb(e,t,this.diff),this.themes=Gb(e,t,this.diffId,s.themeHist||[],this.daily),this.advice=Hb(this.themes,e),this.ghostMods=$b(e,t,this.diff,this.themes),this.charms=s.charms||[],this.cc=Ob(this.charms),this.weather=Fb(e,t),this.level=Db(e,t),this.r=qn(t^2654435769),this.mut=zb(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),s.ruhe!=null?this.ruhe=Math.min(this.maxRuhe,s.ruhe):s.prevRuhe!=null?this.ruhe=Math.min(this.maxRuhe,s.prevRuhe+Math.ceil((this.maxRuhe-s.prevRuhe)/2)):this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=Bp(e),this.towers=[],this.mines=[],this.mineR=qn(t^14970),this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((a,r)=>this.level.routes.filter(o=>o.spawn===r)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(Oa.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1),this.tileMods=Wb(this.level,e,t,this.diff)}tileModAt(e,t){return this.tileMods.find(i=>i.x===e&&i.y===t)}costOf(e){return Math.round(it[e].cost*(this.towerMods.cost[e]||1))}isLocked(e){return this.towerMods.locked===e}gmod(e,t){let i=0;for(let s of this.ghostMods)s.stat===t&&(s.type==="*"||s.type===e)&&!Ce[e].gold&&(i+=s.v);return i}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===is&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path,e.x,e.y)}statsFor(e,t,i,s,a){let r=za(e,t,i),o=this.cc,c=this.weather,l=s!==void 0&&this.tileModAt(s,a);if(l){let h=1+l.v;l.stat==="power"?(r.dmg*=h,r.burn*=h,r.spark*=h,r.slow&&(r.slow=Math.min(.5,r.slow*h)),r.mark&&(r.mark*=h)):l.stat==="range"?r.range<50&&(r.range*=h):r.rate*=h}if(c==="vollmond"&&r.dtype==="licht"&&(r.range*=1.15),c==="nebel"&&(r.range*=.92),c==="gewitter"&&r.chain&&(r.chain+=1),e==="nachtlicht"&&o.kissen&&(r.range*=Math.pow(1.12,o.kissen)),r.dtype==="licht"&&o.sterne&&(r.dmg*=Math.pow(1.1,o.sterne),r.burn*=Math.pow(1.1,o.sterne)),r.dtype==="waerme"&&o.socken&&(r.dmg*=Math.pow(1.15,o.socken)),r.slow&&o.spieluhr&&(r.slow=Math.min(.45,r.slow+.05*o.spieluhr)),r.chain&&o.kerze&&(r.chain+=Math.round(o.kerze)),e==="tagebuch"&&o.lesezeichen&&(r.range*=Math.pow(1.15,o.lesezeichen)),s!==void 0&&e!=="kuscheltier"){let h=this.buffAt(s,a);h.dmg&&(r.dmg*=1+h.dmg,r.burn*=1+h.dmg,r.heat*=1+h.dmg,r.star*=1+h.dmg,r.spark*=1+h.dmg),h.rate&&(r.rate*=1+h.rate)}return this.state==="wave"&&this.waveMods.dmg&&(r.dmg*=1+this.waveMods.dmg,r.burn*=1+this.waveMods.dmg,r.heat*=1+this.waveMods.dmg,r.star*=1+this.waveMods.dmg,r.spark*=1+this.waveMods.dmg),r}buffAt(e,t){let i={dmg:0,rate:0};for(let s of this.towers){if(s.type!=="kuscheltier"||s.x===e&&s.y===t)continue;let a=za(s.type,s.level,s.path);(s.x-e)**2+(s.y-t)**2>a.range*a.range||(i.dmg=Math.max(i.dmg,a.buffDmg),i.rate=Math.max(i.rate,a.buffRate))}return i}upCost(e,t=null){let i=t||e.path;return!i&&e.level===2?Math.min(this.upCost(e,"a"),this.upCost(e,"b")):Math.round(Ub(e.type,e.level,i)*(this.towerMods.cost[e.type]||1)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==fi||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=is,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return qn((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=Rp[Math.floor(e()*Rp.length)];this.offer={id:t,...Bb(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,Np(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=this.costOf(e);if(this.isLocked(e)||!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let a={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(a),this.occupied.add(t+","+i),this.stats.built++,a}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=ki||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e,t);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=ru(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y),this.mines=this.mines.filter(t=>t.owner!==e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0;for(let i of this.towers)i.type==="traumfaenger"&&(i.charges=za(i.type,i.level,i.path).charges);return this.state="wave",!0}spawnGhost(e,t,i,s){let a=Ce[e],r,o=0;if(i)r=i.route,o=i.d;else{let f=Math.floor(this.r()*this.level.spawns.length),d=this.routesBySpawn[f];r=a.flies?this.flyRoute(f):d[Math.floor(this.r()*d.length)]}let c=Math.round(a.hp*t*(1+this.gmod(e,"hp"))),l={id:this.nextId++,type:e,hp:c,max:c,route:r,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!a.invisible,shield:a.shield?Math.round(c*a.shield):0,shieldMax:a.shield?Math.round(c*a.shield):0,speed:a.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1)))*(1+this.gmod(e,"speed")),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(l),this.ghosts.push(l);let h=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:l,isNew:h}),l}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),a=t[i],r=t[i+1];e.x=a[0]+(r[0]-a[0])*s,e.y=a[1]+(r[1]-a[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let a=Ce[e.type],r=t*(i?a.res[i]??1:1)*(1+e.mark+(e.glueT>0?e.glueMark:0))*(1+this.gmod(e.type,"dmg"));if(s.dot||(e.lastHit=this.waveTime),a.boss&&s.bossMul&&(r*=s.bossMul),e.bf&&e.bf.news>0&&(r*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,r);e.tsh-=o,r-=o}if(e.shield>0){let o=s.shieldMul||1,c=Math.min(e.shield,r*o);e.shield-=c,r-=c/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=r,e.hp<=0&&this.kill(e),r}kill(e,t=!1){e.alive=!1;let i=Ce[e.type],s=(i.gold?40+8*this.night:i.reward*this.diff.mut)*(e.extra?0:1);i.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(s*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),i.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let a=t?0:i.splits||i.burst||0;for(let r=0;r<a;r++)this.spawnGhost("fluester",e.hpMul*(i.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*r)},e.extra)}inRange(e,t,i=!0){let s=[];for(let a of this.ghosts)a.alive&&(!i||a.visible)&&(a.x-e.x)**2+(a.y-e.y)**2<=t*t&&s.push(a);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?a=>-(a.hp+a.shield):i==="last"?a=>-a.left:a=>a.left;return t.slice().sort((a,r)=>s(a)-s(r))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!Ce[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=it[t.type].kind;if(s==="aura"){for(let a of this.inRange(t,i.range,!1))a.slow=Math.max(a.slow,i.slow*(1-(Ce[a.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let a=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(r=>!Ce[r.type].boss))[0];a&&(a.stun=Math.max(a.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:a}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let a of this.inRange(t,i.range,!1))a.visible=!0,a.mark=Math.max(a.mark,i.mark);else if(s==="zone"){let a=this.inRange(t,i.range,!1);for(let r of a)r.slow=Math.max(r.slow,i.slow*(1-(Ce[r.type].slowRes||0))),r.mark=Math.max(r.mark,i.mark),this.hurt(r,i.dmg*e,i.dtype,{dot:!0}),r.alive&&Ce[r.type].flies&&!r.grounded&&(r.grounded=!0,r.stun=Math.max(r.stun,i.ground),this.events.push({t:"ground",tower:t,g:r}));if(i.star&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},a.filter(o=>o.alive))[0];r&&(t.cd2=3,t.aim=r,this.hurt(r,i.star,i.dtype,{}),this.events.push({t:"star",tower:t,to:{x:r.x,y:r.y},g:r}))}}else if(s==="catch"&&t.charges>0){let a=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range,!1).filter(r=>!Ce[r.type].boss&&!Ce[r.type].gold))[0];a&&(t.charges--,this.events.push({t:"catch",tower:t,g:a,to:{x:a.x,y:a.y}}),this.kill(a,!0),i.heal&&(this.ruhe=Math.min(this.maxRuhe,this.ruhe+i.heal)))}}for(let t of this.towers){let i=this.stats_(t),s=it[t.type];if(s.kind==="aura"||s.kind==="support"||s.kind==="zone"||s.kind==="catch"||s.kind==="buff")continue;if(s.kind==="plasma"){let o=this.inRange(t,i.range),c=t.beams||[],l=c.filter(f=>f.g.alive&&o.includes(f.g)).slice(0,i.targets);for(let f of this.sortFor(t,o)){if(l.length>=i.targets)break;l.some(d=>d.g===f)||l.push({g:f,time:0})}t.beams=l,t.aim=l[0]?l[0].g:null;let h={bossMul:i.bossMul,shieldMul:i.shieldMul,dot:!0};for(let f of l){f.time+=e;let d=1+(i.ramp&&i.rampT?i.ramp*Math.min(1,f.time/i.rampT):0);f.k=d,f.g.lastHit=this.waveTime,this.hurt(f.g,i.dmg*d*e,i.dtype,h)}continue}if(t.cd-=e,t.cd>0)continue;if(s.kind==="mine"){let o=t.x+","+t.y;if(this.mines.filter(l=>l.owner===o).length<i.mines){let l=this.pathTilesNear(t,i.range).filter(([h,f])=>!this.mines.some(d=>d.x===h&&d.y===f));if(l.length){let[h,f]=l[Math.floor(this.mineR()*l.length)],d={x:h,y:f,owner:o};this.mines.push(d),this.events.push({t:"mine",tower:t,m:d}),t.cd=1/i.rate;continue}}t.cd=.3;continue}if(s.kind==="sleep"){let o=this.inRange(t,i.range,!1).filter(c=>Ce[c.type].slowRes!==1&&!(c.sleepImm>0));if(!o.length){t.cd=.2;continue}t.cd=1/i.rate;for(let c of o)c.stun=Math.max(c.stun,i.sleep),c.sleepImm=i.sleep+2.5;this.events.push({t:"sleep",tower:t,range:i.range,n:o.length});continue}if(s.kind==="drone"){let o=this.dronePos(t,i),c=new Set;for(let l of o)for(let h of this.ghosts)h.alive&&h.visible&&!c.has(h)&&(h.x-l.x)**2+(h.y-l.y)**2<=i.hitR*i.hitR&&c.add(h);if(!c.size){t.cd=.08,t.aim=null;continue}t.cd=1/i.rate;for(let l of c)this.hurt(l,i.dmg*(Ce[l.type].flies?i.flyMul:1),i.dtype,{});t.aim=[...c][0],this.events.push({t:"drone",tower:t,pos:o});continue}let a=this.inRange(t,i.range);if(!a.length){t.aim=null;continue}t.cd=1/i.rate;let r={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of a)this.hurt(o,i.dmg,i.dtype,r);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,a)[0],c=[],l={x:t.x,y:t.y};for(let h=0;h<i.chain&&o;h++){c.push(o),this.events.push({t:"chain",tower:t,from:{...l},to:{x:o.x,y:o.y},first:h===0}),this.hurt(o,i.dmg*Math.pow(.88,h),i.dtype,r),i.stun&&Ce[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),l={x:o.x,y:o.y};let f=o;o=this.ghosts.filter(d=>d.alive&&d.visible&&!c.includes(d)&&(d.x-f.x)**2+(d.y-f.y)**2<2.6).sort((d,p)=>(d.x-f.x)**2+(d.y-f.y)**2-((p.x-f.x)**2+(p.y-f.y)**2))[0]}t.aim=c[0]}else if(s.kind==="snipe"){let o=a.filter(l=>(l.x-t.x)**2+(l.y-t.y)**2>=i.minRange*i.minRange&&this.clearSight(t,l));if(!o.length){t.aim=null,t.cd=.2;continue}let c=this.sortFor(t,o)[0];if(t.aim=c,this.hurt(c,i.dmg,i.dtype,r),i.stun&&c.alive&&Ce[c.type].slowRes!==1&&(c.stun=Math.max(c.stun,i.stun)),i.splash)for(let l of this.ghosts)l!==c&&l.alive&&(l.x-c.x)**2+(l.y-c.y)**2<1.44&&this.hurt(l,i.dmg*i.splash,i.dtype,r);i.execute&&c.alive&&!Ce[c.type].boss&&c.hp/c.max<i.execute&&(c.hp=0,this.kill(c)),this.events.push({t:"snipe",tower:t,to:{x:c.x,y:c.y},g:c})}else if(s.kind==="beam"){let o=this.sortFor(t,a)[0];if(t.aim=o,i.pierce){let c=o.x-t.x,l=o.y-t.y,h=Math.hypot(c,l)||1,f=c/h,d=l/h;for(let p of this.ghosts){if(!p.alive||!p.visible)continue;let u=p.x-t.x,v=p.y-t.y,m=u*f+v*d;m<0||m>i.range||Math.abs(u*d-v*f)<.45&&this.hurt(p,i.dmg,i.dtype,r)}this.events.push({t:"beam",tower:t,to:{x:t.x+f*i.range,y:t.y+d*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,r),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="ignite"){let o=this.sortFor(t,a)[0];t.aim=o,this.hurt(o,i.dmg,i.dtype,r);let c=l=>{l.alive&&(l.heatMax=Math.max(l.heatMax||0,i.stacks),l.heat=Math.min(l.heatMax,(l.heat||0)+1),l.heatT=4,l.heatDps=Math.max(l.heatDps||0,i.heat))};c(o),i.spread&&this.ghosts.filter(l=>l!==o&&l.alive&&(l.x-o.x)**2+(l.y-o.y)**2<1.44).slice(0,i.spread).forEach(c),this.events.push({t:"shot",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="cone"){let o=this.sortFor(t,a)[0],c=o.x-t.x,l=o.y-t.y,h=Math.hypot(c,l)||1,f=c/h,d=l/h,p=a.filter(u=>{let v=u.x-t.x,m=u.y-t.y,g=Math.hypot(v,m);return g<.35||(v*f+m*d)/g>=i.cone});t.aim=o;for(let u of p)if(this.hurt(u,i.dmg,i.dtype,r),i.spark&&u.alive&&(u.sparkT=2,u.sparkDps=Math.max(u.sparkDps||0,i.spark)),i.jump){let v=this.ghosts.filter(m=>m!==u&&m.alive&&m.visible&&!p.includes(m)&&(m.x-u.x)**2+(m.y-u.y)**2<1.7).sort((m,g)=>(m.x-u.x)**2+(m.y-u.y)**2-((g.x-u.x)**2+(g.y-u.y)**2))[0];v&&(this.hurt(v,i.dmg*i.jump,i.dtype,r),this.events.push({t:"chain",tower:t,from:{x:u.x,y:u.y},to:{x:v.x,y:v.y},first:!1}))}this.events.push({t:"cone",tower:t,dir:Math.atan2(d,f),range:i.range,cone:i.cone})}else if(s.kind==="charge"){let o=this.sortFor(t,a).slice(0,i.targets);t.aim=o[0];for(let c of o)this.hurt(c,i.dmg,i.dtype,r),c.alive&&Ce[c.type].slowRes!==1&&(c.stun=Math.max(c.stun,i.stunAll)),this.events.push({t:"chain",tower:t,from:{x:t.x,y:t.y},to:{x:c.x,y:c.y},first:c===o[0]});this.events.push({t:"ring",tower:t,range:i.range})}else{let o=this.sortFor(t,a).slice(0,i.targets);t.aim=o[0];for(let c of o)this.hurt(c,i.dmg,i.dtype,r),i.burn&&c.alive&&(c.burn=3,c.burnDps=Math.max(c.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:c.x,y:c.y},g:c})}}for(let t of this.ghosts){if(!t.alive)continue;let i=Ce[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(t.heatT>0){if(t.heatT-=e,this.hurt(t,t.heat*t.heatDps*e,"waerme",{dot:!0}),!t.alive)continue;t.heatT<=0&&(t.heat=0,t.heatDps=0)}if(t.sparkT>0){if(t.sparkT-=e,this.hurt(t,t.sparkDps*e,"funken",{dot:!0}),!t.alive)continue;t.sparkT<=0&&(t.sparkDps=0)}if(t.glueT>0&&(t.glueT-=e),t.sleepImm>0&&(t.sleepImm-=e),i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!Ce[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,a=i.summonAt||[.5,.25];if(t.summoned<a.length&&s<a[t.summoned]){t.summoned++;let r=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let c=0;c<o;c++)this.spawnGhost(c<3?"gruebel":"fluester",r,{route:t.route,d:Math.max(0,t.d-.5-c*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t),this.mines.length&&!i.flies&&this.checkMines(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=lu(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&Np(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(e.glueT>0&&(t*=.5),this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}pathTilesNear(e,t){let i=[],s=this.level,a=Math.ceil(t);for(let r=e.y-a;r<=e.y+a;r++)for(let o=e.x-a;o<=e.x+a;o++){if((o-e.x)**2+(r-e.y)**2>t*t)continue;this.tileAt(o,r)===kp&&i.push([o,r])}return i}checkMines(e){for(let t=0;t<this.mines.length;t++){let i=this.mines[t];if((e.x-i.x)**2+(e.y-i.y)**2>.2)continue;let[s,a]=i.owner.split(",").map(Number),r=this.towerAt(s,a);if(this.mines.splice(t,1),!r)return;let o=this.stats_(r);for(let c of this.ghosts)!c.alive||Ce[c.type].flies||(c.x-i.x)**2+(c.y-i.y)**2>o.blast*o.blast||(this.hurt(c,o.dmg,o.dtype,{}),o.glue&&c.alive&&(c.glueT=o.glue,c.glueMark=.2));this.events.push({t:"boom",tower:r,m:i,blast:o.blast,glue:!!o.glue});return}}dronePos(e,t){let i=[],s=(this.waveTime||0)*1.6*t.spin+e.id;for(let a=0;a<t.drones;a++){let r=s+a*Math.PI*2/t.drones;i.push({x:e.x+Math.cos(r)*t.orbit,y:e.y+Math.sin(r)*t.orbit})}return i}clearSight(e,t){let i=t.x-e.x,s=t.y-e.y,a=Math.ceil(Math.hypot(i,s)*4);for(let r=1;r<a;r++){let o=Math.round(e.x+i*r/a),c=Math.round(e.y+s*r/a);if((o!==e.x||c!==e.y)&&this.tileAt(o,c)===fi)return!1}return!0}sightShare(e,t,i=0){let s=0,a=0;for(let r of this.level.routes)for(let[o,c]of r.tiles)(o-e)**2+(c-t)**2<i*i||(s++,this.clearSight({x:e,y:t},{x:o,y:c})&&a++);return s?a/s:0}flyRoute(e){var t;return(t=this.flyRoutes||(this.flyRoutes=[]))[e]||(t[e]=(()=>{let[i,s]=this.level.spawns[e],[a,r]=this.level.goal,o=Math.max(2,Math.ceil(Math.hypot(a-i,r-s)*2)),c=[];for(let l=0;l<=o;l++)c.push([i+(a-i)*l/o,s+(r-s)*l/o]);return{spawn:e,tiles:c,len:c.length,fly:!0}})()),this.flyRoutes[e]}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-Oa.step,Math.min(Oa.step,(Oa.target-e)*Oa.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(Oa.min,this.scale+t))}makeWave(e){return Vb(this.night,e,this.r,this.scale,this.diff.count,this.isLocked("tagebuch")?["verdraengt"]:[],this.themes)}pickPhone(e){let t=Object.entries(Ht).filter(([r,o])=>this.night>=o.from&&!(r==="feed"&&this.isLocked("tagebuch"))),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([r,o],c)=>o.w*(1+i*c*.5)),a=e()*s.reduce((r,o)=>r+o,0);for(let r=0;r<t.length;r++)if(a-=s[r],a<=0)return t[r][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=Ht[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(a=>a.alive&&(i.global||(t.x-a.x)**2+(t.y-a.y)**2<Ga*Ga));for(let a of s)this.buff(a,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=Ht[t],s=e.bf||(e.bf={}),a=this.diff;s[t]=a.perm?1/0:Math.max(s[t]||0,i.dur*a.dur*(Ce[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*a.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*a.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[c,l]of o.tiles.slice(2,-2))for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=c+h,p=l+f;this.tileAt(d,p)===is&&!this.occupied.has(d+","+p)&&!this.phoneAt(d,p)&&s.push([d,p])}if(!s.length)return null;let[a,r]=s[Math.floor(i()*s.length)];return{x:a,y:r,id:this.nextId++,kind:e,cd:1.5}}};var mi=null,$a=null,uc=!1;try{uc=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var Gp={};function Xb(){if(!mi){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;mi=new n,$a=mi.createGain(),$a.gain.value=.25,$a.connect(mi.destination)}return mi.state==="suspended"&&mi.resume(),mi}function et(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:a=0}={}){let r=Xb();if(!r)return;let o=r.currentTime+a,c=r.createOscillator(),l=r.createGain();c.type=t,c.frequency.setValueAtTime(n,o),s&&c.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect($a),c.start(o),c.stop(o+e+.02)}var Yb={shot:()=>et(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>et(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>et(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>et(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{et(110,.5,{type:"sawtooth",vol:.12,slide:.6}),et(70,.35,{vol:.2,delay:.05})},build:()=>{et(440,.08,{type:"triangle",vol:.1}),et(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>et(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>et(160,.12,{type:"square",vol:.05}),start:()=>{et(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>et(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{et(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),et(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>et(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{et(1320,.07,{type:"square",vol:.04}),et(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{et(1760,.05,{type:"sine",vol:.035}),et(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)et(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>et(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{et(1800,.03,{type:"square",vol:.06}),et(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>et(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{et(60,.12,{vol:.25,slide:.7}),et(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{et(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),et(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>et(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>et(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>et(300,.2,{type:"triangle",vol:.08,slide:1.8}),lullaby:()=>[784,659,587,523].forEach((n,e)=>et(n,.22,{type:"sine",vol:.05,delay:e*.13})),ring:()=>{for(let n=0;n<6;n++)et(n%2?2093:2349,.05,{type:"square",vol:.025,delay:n*.05})},boom:()=>{et(90+Math.random()*30,.25,{type:"sawtooth",vol:.07,slide:.4}),et(400,.08,{vol:.05,slide:.3})},blub:()=>et(240+Math.random()*60,.12,{vol:.05,slide:1.8}),catch:()=>[523,698,880].forEach((n,e)=>et(n,.2,{type:"sine",vol:.06,delay:e*.06})),star:()=>et(2600,.3,{type:"sine",vol:.04,slide:.3}),buzz:()=>et(180+Math.random()*40,.08,{type:"sawtooth",vol:.02}),lose:()=>[300,240,190,150].forEach((n,e)=>et(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function Oe(n){if(uc)return;let e=performance.now();if(!(e-(Gp[n]||0)<45)){Gp[n]=e;try{Yb[n]?.()}catch{}}}function Vp(n){uc=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var cu=()=>uc,Xs=null,Hp=!1;function hu(n){n===Hp||!mi||(Hp=n,Xs||(Xs=mi.createBiquadFilter(),Xs.type="lowpass",Xs.frequency.value=2e4,$a.disconnect(),$a.connect(Xs),Xs.connect(mi.destination)),Xs.frequency.setTargetAtTime(n?900:2e4,mi.currentTime,.4))}var Yr={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},jb={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function $p(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(Yr[t])return t}return"de"}var Wp={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",locked:"gesperrt",nightMods:"Preise der Lichter heute Nacht:",ghostMods:"Geister heute Nacht:",fSight:"Sieht vom Weg",allGhosts:"Alle",gHp:"Leben",gSpeed:"Tempo",gArmor:"Panzer",gPrice:"Preis",gDmgLess:"nehmen {p} % weniger Schaden",gDmgMore:"nehmen {p} % mehr Schaden",ghostModsBanner:"Die Geister haben heute eigene St\xE4rken und Schw\xE4chen, siehe oben links.",lockedTip:"{name} ist heute Nacht gesperrt.",tileGood:"Buff",tileBad:"Debuff",tileTip:"Besonderes Feld \xB7 {k} ({r}): {v} {s} f\xFCr das Licht hier.",tileHere:"{v} {s} auf diesem Feld.",tilesBanner:"{n} besondere Felder leuchten heute Nacht.",towerUpBanner:"{name} kostet heute {p} % mehr.",towerDownBanner:"{name} kostet heute {p} % weniger.",towerLockBanner:"{name} ist heute gesperrt.",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"Auto",tAuto:"Automatisch: Die n\xE4chste Welle startet nach 4 s von selbst. Der Ring zeigt, wann.",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",gfxFull:"Grafik: voll",gfxLow:"Grafik: einfach",tGfx:"Einfache Grafik: ohne Schatten, weniger Effekte, l\xE4uft fl\xFCssiger auf schwachen Ger\xE4ten",gfxHint:"Ruckelt es? Im \u2699-Men\xFC gibt es eine einfache Grafik, die fl\xFCssiger l\xE4uft.",soundOn:"Ton an",soundOff:"Ton aus",tPlay:"Spielen",tMore:"Mehr",tHow:"So geht\u2019s",newRunT:"Neuer Durchlauf",subCont:({d:n,c:e})=>`Dein Durchlauf \xB7 ${n}${e?` \xB7 ${e} Talisman${e>1?"e":""}`:""}`,subNew:"Ab Nacht 1, Schwierigkeit w\xE4hlen",subNewWarn:"Ab Nacht 1, ersetzt deinen jetzigen Durchlauf",subDaily:"{d} \xB7 ein Zimmer f\xFCr alle, eigene Bestenliste",themeLbl:"Thema",theme_dunkel:"Dunkle Ecken",theme_karussell:"Gedankenkarussell",theme_sturm:"Sorgensturm",goodVs:"gut dagegen",badVs:"wirkt kaum",badVsMild:"wirkt etwas schw\xE4cher",newGhosts:"Neu in dieser Nacht",newGhostsGo:"Verstanden",tRecGood:"Heute Nacht empfohlen",tRecBad:"Heute Nacht schwach",weakTonight:"schwach heute Nacht",introOn:"Geister-\xDCbersicht zum Nachtstart: an",introOff:"Geister-\xDCbersicht zum Nachtstart: aus",ovNote:"Neue Geister kommen Welle f\xFCr Welle dazu. Fahr sp\xE4ter \xFCber einen Geist in der Wellenliste, um diese Karte wiederzusehen.",phoneTap:"Antippen schaltet es stumm.",invisT:"Ein unsichtbarer Geist war am Bett",invisText:"Manche Geister sind unsichtbar, deine Lichter k\xF6nnen sie dann nicht treffen. Stell ein {t} an den Weg: Es deckt Geister in seiner N\xE4he auf, dann k\xF6nnen alle Lichter sie treffen. Der Lichtschalter macht sie kurz f\xFCr alle sichtbar.",badShort:"schwach",overall:"Unterm Strich",tut_shield:"Dieser Geist tr\xE4gt ein Schild. Funken (z. B. die Lichterkette) brechen Schilde besonders schnell.",tut_fly:"Ein fliegender Geist! Er ignoriert den Weg und fliegt direkt zu deinem Bett. Stell ein paar Lichter nahe ans Bett.",tut_lowruhe:"Deine Ruhe wird knapp. Der Lichtschalter oben (L) macht 5 s lang alle Geister sichtbar und halb so schnell, einmal pro Nacht ab Welle 3.",tut_tile:"In dieser Nacht gibt es besondere Felder. Ein gr\xFCnes Feld macht das Licht darauf st\xE4rker, ein rotes schw\xE4cher. Fahr mit der Maus dr\xFCber, um zu sehen, was es tut.",tut_weather:"Wetter heute Nacht: {w}. {i}",tut_upbuy:"Du hast genug Mut f\xFCr ein Upgrade. Ein Licht zu verbessern lohnt sich oft mehr, als ein neues zu kaufen. Klick ein Licht an.",tut_sell:"Tipp nach einer verlorenen Nacht: Du kannst Lichter f\xFCr 70 % zur\xFCckverkaufen und anders aufstellen (Licht anklicken, \u201EVerkaufen\u201C oder V).",tut_keys:"Tastenk\xFCrzel: 1 bis 9 w\xE4hlen Lichter, Leertaste pausiert, Enter startet die Welle, U verbessert, V verkauft, F \xE4ndert das Tempo, L ist der Lichtschalter.",tipsOnLbl:"Hilfe-Tipps: an",tipsOffLbl:"Hilfe-Tipps: aus",news:"Neuigkeiten",tipsReset:"Tipps nochmal zeigen",tipsDone:"Tipps kommen wieder",tut_build:"Benutze deinen Mut, um Lichter zu kaufen, und stell sie an den Weg, damit die Geister nicht bis zu deinem Bett kommen.",tut_start:"Gut! Stell noch mehr Lichter, wenn du magst. Bist du bereit, starte die erste Welle.",tut_upgrade:"Geschafft! Klick ein Licht an, um es mit Mut aufzuwerten. Ab Stufe III w\xE4hlst du einen von zwei Wegen. Mit \u201EAuto\u201C starten die Wellen von selbst.",tut_leak:"Ein Geist hat dein Bett erreicht und dich Ruhe gekostet. Ist deine Ruhe aufgebraucht, kommt die Panikattacke.",tutOk:"Verstanden",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fRamp:"Aufladen bis",fJump:"Funke springt",fSpark:"Spr\xFChen/s",fStun:"Bet\xE4ubt",fSplash:"Schaden daneben",fExecute:"L\xF6st auf unter",fShield:"Gegen Schilde",fBoss:"Gegen Bosse",fPierce:"Trifft alle in Linie",yes:"ja",no:"nein",fSleep:"Schlaf",fEvery:"Alle",fHeat:"Glut/s",fStacks:"Max. Gluten",fSpread:"Gluten daneben",fMines:"Blasen",fBlast:"Explosion",fGlue:"Kleben",fStar:"Sternschnuppe",fBuffDmg:"Schaden daneben",fBuffRate:"Tempo daneben",fCharges:"F\xE4nge/Welle",fHeal:"Ruhe je Fang",fDrones:"Drohnen",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Licht unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Licht anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Licht unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Men\xFC",shop:"Lichter",tShop:"Kaufmen\xFC auf- und zuklappen",catHelp:"Hilfe",descShort:"Texte",bpBtn:"\u23F8 beim Bauen",tBp:"Spiel pausiert, solange du baust",bpNote:"Solange das Fach offen ist oder du ein Licht setzt, pausiert das Spiel. Mit \u201E\u23F8 beim Bauen\u201C schaltest du das jederzeit ab.",bpKeep:"Passt so",bpOff:"Nicht pausieren",infoList:"Welle & Nacht",tInfoList:"Was noch kommt, Buffs und Preise dieser Nacht ein- und ausblenden",tInfoPin:"Anheften: Liste bleibt immer sichtbar",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener. Du kannst bis zum Start der n\xE4chsten Nacht umw\xE4hlen.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",lbAllLvl:"Alle",liveTag:"live",liveTip:"Dieser Run l\xE4uft gerade, der Stand wird nach jeder Welle aktualisiert.",liveName:"Name f\xFCr die Bestenliste (optional): Dein Run steht dann live drin und wird nach jeder Welle aktualisiert.",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",locked:"locked",nightMods:"Light prices tonight:",ghostMods:"Ghosts tonight:",fSight:"Path in sight",allGhosts:"All",gHp:"life",gSpeed:"speed",gArmor:"armor",gPrice:"price",gDmgLess:"take {p} % less damage",gDmgMore:"take {p} % more damage",ghostModsBanner:"Tonight the ghosts have their own strengths and weaknesses, see top left.",lockedTip:"{name} is locked tonight.",tileGood:"buff",tileBad:"debuff",tileTip:"Special tile \xB7 {k} ({r}): {v} {s} for the light here.",tileHere:"{v} {s} on this tile.",tilesBanner:"{n} special tiles glow tonight.",towerUpBanner:"{name} costs {p} % more tonight.",towerDownBanner:"{name} costs {p} % less tonight.",towerLockBanner:"{name} is locked tonight.",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"Auto",tAuto:"Automatic: the next wave starts by itself after 4 s. The ring shows when.",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",gfxFull:"Graphics: full",gfxLow:"Graphics: simple",tGfx:"Simple graphics: no shadows, fewer effects, runs smoother on weak devices",gfxHint:"Choppy? The \u2699 menu has simple graphics that run smoother.",soundOn:"Sound on",soundOff:"Sound off",tPlay:"Play",tMore:"More",tHow:"How to play",newRunT:"New run",subCont:({d:n,c:e})=>`Your run \xB7 ${n}${e?` \xB7 ${e} charm${e>1?"s":""}`:""}`,subNew:"From night 1, pick a difficulty",subNewWarn:"From night 1, replaces your current run",subDaily:"{d} \xB7 one room for everyone, own leaderboard",themeLbl:"Theme",theme_dunkel:"Dark Corners",theme_karussell:"Thought Carousel",theme_sturm:"Worry Storm",goodVs:"good against it",badVs:"barely works",badVsMild:"works a bit less",newGhosts:"New tonight",newGhostsGo:"Got it",tRecGood:"Recommended tonight",tRecBad:"Weak tonight",weakTonight:"weak tonight",introOn:"Ghost overview at night start: on",introOff:"Ghost overview at night start: off",ovNote:"New ghosts join wave by wave. Later, hover a ghost in the wave list to see this card again.",phoneTap:"Tap it to silence it.",invisT:"An invisible ghost reached your bed",invisText:"Some ghosts are invisible, and your lights can\u2019t hit them. Place a {t} by the path: it reveals ghosts nearby so all lights can hit them. The light switch briefly makes them visible to everyone.",badShort:"weak",overall:"Overall",tut_shield:"This ghost carries a shield. Sparks (e.g. the Fairy Lights) break shields especially fast.",tut_fly:"A flying ghost! It ignores the path and flies straight to your bed. Put a few lights close to the bed.",tut_lowruhe:"Your calm is running low. The light switch at the top (L) makes all ghosts visible and half as fast for 5 s, once per night from wave 3.",tut_tile:"There are special tiles tonight. A green tile makes the light on it stronger, a red one weaker. Hover a tile to see what it does.",tut_weather:"Weather tonight: {w}. {i}",tut_upbuy:"You have enough courage for an upgrade. Improving a light is often worth more than buying a new one. Click a light.",tut_sell:"Tip after a lost night: you can sell lights back for 70 % and place them differently (click a light, \u201CSell\u201D or V).",tut_keys:"Shortcuts: 1 to 9 pick lights, Space pauses, Enter starts the wave, U upgrades, V sells, F changes speed, L is the light switch.",tipsOnLbl:"Help tips: on",tipsOffLbl:"Help tips: off",news:"What\u2019s new",tipsReset:"Show tips again",tipsDone:"Tips will show again",tut_build:"Use your courage to buy lights and place them along the path so the ghosts never reach your bed.",tut_start:"Nice! Place more lights if you like. When you are ready, start the first wave.",tut_upgrade:"Made it! Click a light to upgrade it with courage. From level III you pick one of two paths. With \u201CAuto\u201D waves start by themselves.",tut_leak:"A ghost reached your bed and cost you calm. When your calm runs out, the panic attack comes.",tutOk:"Got it",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fRamp:"Charges up to",fJump:"Spark jumps",fSpark:"Sparkle/s",fStun:"Stun",fSplash:"Splash damage",fExecute:"Dissolves below",fShield:"Vs. shields",fBoss:"Vs. bosses",fPierce:"Hits whole line",yes:"yes",no:"no",fSleep:"Sleep",fEvery:"Every",fHeat:"Ember/s",fStacks:"Max embers",fSpread:"Embers nearby",fMines:"Bubbles",fBlast:"Blast",fGlue:"Sticky",fStar:"Shooting star",fBuffDmg:"Damage nearby",fBuffRate:"Speed nearby",fCharges:"Catches/wave",fHeal:"Calm per catch",fDrones:"Drones",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a light below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a light:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a light below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Menu",shop:"Lights",tShop:"Expand or collapse the shop",catHelp:"Support",descShort:"Texts",bpBtn:"\u23F8 while building",tBp:"The game pauses while you build",bpNote:"While this drawer is open or you are placing a light, the game pauses. Turn it off any time with \u201C\u23F8 while building\u201D.",bpKeep:"Fine",bpOff:"Don\u2019t pause",infoList:"Wave & night",tInfoList:"Show or hide what is coming, buffs and prices of this night",tInfoPin:"Pin: list always stays visible",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often. You can change your pick until the next night starts.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",lbAllLvl:"All",liveTag:"live",liveTip:"This run is in progress; it updates after every wave.",liveName:"Name for the leaderboard (optional): your run shows up live and updates after every wave.",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",locked:"bloqueada",nightMods:"Precios de las luces esta noche:",ghostMods:"Fantasmas esta noche:",fSight:"Camino a la vista",allGhosts:"Todos",gHp:"vida",gSpeed:"velocidad",gArmor:"armadura",gPrice:"precio",gDmgLess:"reciben un {p} % menos de da\xF1o",gDmgMore:"reciben un {p} % m\xE1s de da\xF1o",ghostModsBanner:"Esta noche los fantasmas tienen sus propias fuerzas y debilidades, mira arriba a la izquierda.",lockedTip:"{name} est\xE1 bloqueada esta noche.",tileGood:"mejora",tileBad:"penalizaci\xF3n",tileTip:"Casilla especial \xB7 {k} ({r}): {v} {s} para la luz de aqu\xED.",tileHere:"{v} {s} en esta casilla.",tilesBanner:"{n} casillas especiales brillan esta noche.",towerUpBanner:"{name} cuesta un {p} % m\xE1s esta noche.",towerDownBanner:"{name} cuesta un {p} % menos esta noche.",towerLockBanner:"{name} est\xE1 bloqueada esta noche.",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"Auto",tAuto:"Autom\xE1tico: la siguiente oleada empieza sola tras 4 s. El anillo muestra cu\xE1ndo.",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",gfxFull:"Gr\xE1ficos: completos",gfxLow:"Gr\xE1ficos: simples",tGfx:"Gr\xE1ficos simples: sin sombras, menos efectos, va m\xE1s fluido en equipos lentos",gfxHint:"\xBFVa a tirones? En el men\xFA \u2699 hay gr\xE1ficos simples m\xE1s fluidos.",soundOn:"Sonido s\xED",soundOff:"Sonido no",tPlay:"Jugar",tMore:"M\xE1s",tHow:"C\xF3mo se juega",newRunT:"Nueva partida",subCont:({d:n,c:e})=>`Tu partida \xB7 ${n}${e?` \xB7 ${e} amuleto${e>1?"s":""}`:""}`,subNew:"Desde la noche 1, elige la dificultad",subNewWarn:"Desde la noche 1, sustituye tu partida actual",subDaily:"{d} \xB7 un cuarto para todos, clasificaci\xF3n propia",themeLbl:"Tema",theme_dunkel:"Rincones oscuros",theme_karussell:"Carrusel de ideas",theme_sturm:"Tormenta de preocupaciones",goodVs:"eficaz contra \xE9l",badVs:"apenas funciona",badVsMild:"funciona algo peor",newGhosts:"Nuevo esta noche",newGhostsGo:"Entendido",tRecGood:"Recomendado esta noche",tRecBad:"D\xE9bil esta noche",weakTonight:"d\xE9bil esta noche",introOn:"Resumen de fantasmas al empezar la noche: s\xED",introOff:"Resumen de fantasmas al empezar la noche: no",ovNote:"Los fantasmas nuevos llegan oleada a oleada. Luego pasa el rat\xF3n sobre un fantasma en la lista para volver a ver esta tarjeta.",phoneTap:"T\xF3calo para silenciarlo.",invisT:"Un fantasma invisible lleg\xF3 a tu cama",invisText:"Algunos fantasmas son invisibles y tus luces no pueden darles. Coloca un {t} junto al camino: descubre a los fantasmas cercanos para que todas las luces puedan darles. El interruptor los hace visibles un momento.",badShort:"d\xE9bil",overall:"En total",tut_shield:"Este fantasma lleva un escudo. Las chispas (p. ej. la guirnalda) rompen escudos especialmente r\xE1pido.",tut_fly:"\xA1Un fantasma volador! Ignora el camino y vuela directo a tu cama. Pon algunas luces cerca de la cama.",tut_lowruhe:"Te queda poca calma. El interruptor de arriba (L) hace que todos los fantasmas sean visibles y vayan a la mitad de velocidad durante 5 s, una vez por noche desde la oleada 3.",tut_tile:"Esta noche hay casillas especiales. Una casilla verde hace m\xE1s fuerte la luz que est\xE1 encima, una roja m\xE1s d\xE9bil. Pasa el rat\xF3n por encima para ver qu\xE9 hace.",tut_weather:"Tiempo esta noche: {w}. {i}",tut_upbuy:"Tienes valor suficiente para una mejora. Mejorar una luz suele compensar m\xE1s que comprar una nueva. Haz clic en una luz.",tut_sell:"Consejo tras perder una noche: puedes vender luces por el 70 % y colocarlas de otra forma (clic en una luz, \xABVender\xBB o V).",tut_keys:"Atajos: 1 a 9 eligen luces, Espacio pausa, Intro empieza la oleada, U mejora, V vende, F cambia la velocidad, L es el interruptor.",tipsOnLbl:"Consejos: s\xED",tipsOffLbl:"Consejos: no",news:"Novedades",tipsReset:"Mostrar consejos otra vez",tipsDone:"Los consejos volver\xE1n",tut_build:"Usa tu valor para comprar luces y col\xF3calas junto al camino para que los fantasmas no lleguen a tu cama.",tut_start:"\xA1Bien! Coloca m\xE1s luces si quieres. Cuando est\xE9s listo, empieza la primera oleada.",tut_upgrade:"\xA1Lo lograste! Haz clic en una luz para mejorarla con valor. Desde el nivel III eliges uno de dos caminos. Con \xABAuto\xBB las oleadas empiezan solas.",tut_leak:"Un fantasma lleg\xF3 a tu cama y te cost\xF3 calma. Si se acaba la calma, llega el ataque de p\xE1nico.",tutOk:"Entendido",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fRamp:"Carga hasta",fJump:"Chispa salta",fSpark:"Chispas/s",fStun:"Aturde",fSplash:"Da\xF1o alrededor",fExecute:"Disuelve bajo",fShield:"Contra escudos",fBoss:"Contra jefes",fPierce:"Atraviesa la l\xEDnea",yes:"s\xED",no:"no",fSleep:"Sue\xF1o",fEvery:"Cada",fHeat:"Brasa/s",fStacks:"Brasas m\xE1x.",fSpread:"Brasas al lado",fMines:"Burbujas",fBlast:"Explosi\xF3n",fGlue:"Pegajoso",fStar:"Estrella fugaz",fBuffDmg:"Da\xF1o al lado",fBuffRate:"Ritmo al lado",fCharges:"Capturas/oleada",fHeal:"Calma por captura",fDrones:"Drones",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una luz abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una luz:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una luz abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Men\xFA",shop:"Luces",tShop:"Abrir o cerrar la tienda",catHelp:"Apoyo",descShort:"Textos",bpBtn:"\u23F8 al construir",tBp:"El juego se pausa mientras construyes",bpNote:"Mientras este caj\xF3n est\xE1 abierto o colocas una luz, el juego se pausa. Desact\xEDvalo cuando quieras con \xAB\u23F8 al construir\xBB.",bpKeep:"Vale",bpOff:"No pausar",infoList:"Oleada y noche",tInfoList:"Mostrar u ocultar lo que viene, mejoras y precios de esta noche",tInfoPin:"Fijar: la lista siempre visible",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos. Puedes cambiar tu elecci\xF3n hasta que empiece la pr\xF3xima noche.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",lbAllLvl:"Todas",liveTag:"en vivo",liveTip:"Esta partida est\xE1 en curso; se actualiza tras cada oleada.",liveName:"Nombre para la clasificaci\xF3n (opcional): tu partida aparece en vivo y se actualiza tras cada oleada.",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",locked:"bloqu\xE9e",nightMods:"Prix des lumi\xE8res cette nuit :",ghostMods:"Fant\xF4mes cette nuit :",fSight:"Chemin en vue",allGhosts:"Tous",gHp:"vie",gSpeed:"vitesse",gArmor:"armure",gPrice:"prix",gDmgLess:"subissent {p} % de d\xE9g\xE2ts en moins",gDmgMore:"subissent {p} % de d\xE9g\xE2ts en plus",ghostModsBanner:"Cette nuit, les fant\xF4mes ont leurs propres forces et faiblesses, voir en haut \xE0 gauche.",lockedTip:"{name} est bloqu\xE9e cette nuit.",tileGood:"bonus",tileBad:"malus",tileTip:"Case sp\xE9ciale \xB7 {k} ({r}) : {v} {s} pour la lumi\xE8re ici.",tileHere:"{v} {s} sur cette case.",tilesBanner:"{n} cases sp\xE9ciales brillent cette nuit.",towerUpBanner:"{name} co\xFBte {p} % de plus cette nuit.",towerDownBanner:"{name} co\xFBte {p} % de moins cette nuit.",towerLockBanner:"{name} est bloqu\xE9e cette nuit.",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"Auto",tAuto:"Automatique : la vague suivante d\xE9marre seule apr\xE8s 4 s. L\u2019anneau indique quand.",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",gfxFull:"Graphismes : complets",gfxLow:"Graphismes : simples",tGfx:"Graphismes simples : sans ombres, moins d\u2019effets, plus fluide sur les appareils lents",gfxHint:"\xC7a saccade ? Le menu \u2699 propose des graphismes simples plus fluides.",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",tPlay:"Jouer",tMore:"Plus",tHow:"Comment jouer",newRunT:"Nouvelle partie",subCont:({d:n,c:e})=>`Ta partie \xB7 ${n}${e?` \xB7 ${e} porte-bonheur`:""}`,subNew:"D\xE8s la nuit 1, choisis la difficult\xE9",subNewWarn:"D\xE8s la nuit 1, remplace ta partie en cours",subDaily:"{d} \xB7 une chambre pour tous, classement \xE0 part",themeLbl:"Th\xE8me",theme_dunkel:"Coins sombres",theme_karussell:"Man\xE8ge des pens\xE9es",theme_sturm:"Temp\xEAte de soucis",goodVs:"efficace contre lui",badVs:"peu efficace",badVsMild:"un peu moins efficace",newGhosts:"Nouveau cette nuit",newGhostsGo:"Compris",tRecGood:"Recommand\xE9 cette nuit",tRecBad:"Faible cette nuit",weakTonight:"faible cette nuit",introOn:"Aper\xE7u des fant\xF4mes en d\xE9but de nuit : oui",introOff:"Aper\xE7u des fant\xF4mes en d\xE9but de nuit : non",ovNote:"Les nouveaux fant\xF4mes arrivent vague apr\xE8s vague. Plus tard, survole un fant\xF4me dans la liste pour revoir cette carte.",phoneTap:"Touche-le pour le faire taire.",invisT:"Un fant\xF4me invisible a atteint ton lit",invisText:"Certains fant\xF4mes sont invisibles et tes lumi\xE8res ne peuvent pas les toucher. Place un {t} pr\xE8s du chemin : il r\xE9v\xE8le les fant\xF4mes proches pour que toutes les lumi\xE8res puissent les toucher. L\u2019interrupteur les rend visibles un court instant.",badShort:"faible",overall:"Au total",tut_shield:"Ce fant\xF4me porte un bouclier. Les \xE9tincelles (p. ex. la guirlande) brisent les boucliers particuli\xE8rement vite.",tut_fly:"Un fant\xF4me volant ! Il ignore le chemin et vole droit vers ton lit. Place quelques lumi\xE8res pr\xE8s du lit.",tut_lowruhe:"Ton calme s\u2019\xE9puise. L\u2019interrupteur en haut (L) rend tous les fant\xF4mes visibles et deux fois plus lents pendant 5 s, une fois par nuit d\xE8s la vague 3.",tut_tile:"Il y a des cases sp\xE9ciales cette nuit. Une case verte rend la lumi\xE8re pos\xE9e dessus plus forte, une rouge plus faible. Survole une case pour voir son effet.",tut_weather:"M\xE9t\xE9o cette nuit : {w}. {i}",tut_upbuy:"Tu as assez de courage pour une am\xE9lioration. Am\xE9liorer une lumi\xE8re vaut souvent plus qu\u2019en acheter une nouvelle. Clique sur une lumi\xE8re.",tut_sell:"Conseil apr\xE8s une nuit perdue : tu peux revendre des lumi\xE8res \xE0 70 % et les placer autrement (clic sur une lumi\xE8re, \xAB Vendre \xBB ou V).",tut_keys:"Raccourcis : 1 \xE0 9 choisissent les lumi\xE8res, Espace met en pause, Entr\xE9e lance la vague, U am\xE9liore, V vend, F change la vitesse, L est l\u2019interrupteur.",tipsOnLbl:"Conseils : oui",tipsOffLbl:"Conseils : non",news:"Nouveaut\xE9s",tipsReset:"Revoir les conseils",tipsDone:"Les conseils reviendront",tut_build:"Utilise ton courage pour acheter des lumi\xE8res et place-les le long du chemin pour que les fant\xF4mes n\u2019atteignent pas ton lit.",tut_start:"Bien ! Place d\u2019autres lumi\xE8res si tu veux. Quand tu es pr\xEAt, lance la premi\xE8re vague.",tut_upgrade:"R\xE9ussi ! Clique sur une lumi\xE8re pour l\u2019am\xE9liorer avec du courage. D\xE8s le niveau III, tu choisis l\u2019une de deux voies. Avec \xAB Auto \xBB, les vagues d\xE9marrent toutes seules.",tut_leak:"Un fant\xF4me a atteint ton lit et t\u2019a co\xFBt\xE9 du calme. Quand ton calme est \xE9puis\xE9, c\u2019est la crise de panique.",tutOk:"Compris",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fRamp:"Charge jusqu\u2019\xE0",fJump:"L\u2019\xE9tincelle saute",fSpark:"\xC9tincelles/s",fStun:"\xC9tourdit",fSplash:"D\xE9g\xE2ts autour",fExecute:"Dissout sous",fShield:"Contre boucliers",fBoss:"Contre boss",fPierce:"Traverse la ligne",yes:"oui",no:"non",fSleep:"Sommeil",fEvery:"Toutes les",fHeat:"Braise/s",fStacks:"Braises max",fSpread:"Braises \xE0 c\xF4t\xE9",fMines:"Bulles",fBlast:"Explosion",fGlue:"Collant",fStar:"\xC9toile filante",fBuffDmg:"D\xE9g\xE2ts \xE0 c\xF4t\xE9",fBuffRate:"Cadence \xE0 c\xF4t\xE9",fCharges:"Captures/vague",fHeal:"Calme par capture",fDrones:"Drones",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une lumi\xE8re en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une lumi\xE8re :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une lumi\xE8re en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"Menu",shop:"Lumi\xE8res",tShop:"Ouvrir ou fermer la boutique",catHelp:"Soutien",descShort:"Textes",bpBtn:"\u23F8 en construisant",tBp:"Le jeu se met en pause pendant que tu construis",bpNote:"Tant que ce tiroir est ouvert ou que tu poses une lumi\xE8re, le jeu est en pause. D\xE9sactive-le quand tu veux avec \xAB \u23F8 en construisant \xBB.",bpKeep:"\xC7a me va",bpOff:"Pas de pause",infoList:"Vague et nuit",tInfoList:"Afficher ou masquer ce qui arrive, les bonus et les prix de cette nuit",tInfoPin:"\xC9pingler : la liste reste toujours visible",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent. Tu peux changer ton choix jusqu\u2019au d\xE9but de la nuit suivante.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",lbAllLvl:"Tous",liveTag:"en direct",liveTip:"Cette partie est en cours ; elle se met \xE0 jour apr\xE8s chaque vague.",liveName:"Nom pour le classement (facultatif) : ta partie appara\xEEt en direct et se met \xE0 jour apr\xE8s chaque vague.",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},dc={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV. But 30 % less damage per hit."],["Afterglow","Hits keep burning hard for 3 s. But fires 25 % slower."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Damage \xD72.5, another \xD71.5 against nightmares. But 30 % slower and 15 % less range."],["X-Ray Vision","The beam goes through and hits everything in its line, 20 % more range. But 30 % less damage."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV, and deals 30 % more damage. But 15 % less range."],["Blown Fuse","Four times the damage to shields, stuns briefly. But jumps once less."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","40 % more range. But slows 5 percentage points less."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range. But 20 % less range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","35 % larger area. But 15 % less damage."],["Freshly Boiled","60 % more damage. But 15 % smaller area."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","50 % more range. But the extra damage stops growing."],["In Black and White","Ghosts take even more damage (+20 points). But 20 % less range."]],leuchtturm:["Lighthouse","Sees the whole room except 2 tiles right in front, but not through clutter. Slow, hits very hard.",["Foghorn","The hit stuns briefly and deals 40 % damage to ghosts next to it. But 25 % less damage."],["Fresnel Lens","Ghosts below 35 % health dissolve right after the hit (not bosses). But 20 % slower."]],spieluhr:["Music Box","Plays a tune every 5 s: ghosts in range fall asleep briefly and stand still. Bosses stay awake.",["Lullaby","Ghosts sleep 60 % longer, 15 % more range. But plays 25 % less often."],["Carousel","Plays twice as often. But 30 % shorter sleep and 10 % less range."]],kerze:["Candle","Cheap. Sets ghosts alight: each hit adds an ember that burns for 4 s. Embers stack.",["Scented Candle","Each hit also adds an ember to 2 ghosts nearby, 3 at level IV. But each ember burns 20 % weaker."],["Row of Candles","4 more embers per ghost, each burns 30 % hotter. But 20 % less range."]],lavalampe:["Lava Lamp","Does not shoot. Lays wax bubbles on the path that burst when a ghost walks over them. Flying ghosts don\u2019t trigger them.",["Sticky Wax","Bubbles stick: 50 % slower and 20 % more damage taken for 3 s. But 25 % less damage."],["Big Blob","80 % more damage and a bigger blast. But 2 fewer bubbles, laid 25 % slower."]],projektor:["Star Projector","Casts stars on the floor: ghosts inside are slowed, take more damage and light damage. Flying ghosts crash briefly.",["Milky Way","40 % larger starry sky. But slows and marks 30 % less."],["Shooting Star","Every 3 s a shooting star hits the strongest ghost in the sky hard. But 20 % smaller sky."]],kuscheltier:["Teddy Bear","Does nothing itself, but lights on the 8 tiles around it deal 15 % more damage.",["Cuddle Gang","Lights nearby deal another 15 points more damage. They don\u2019t get faster."],["Goodnight Kiss","Lights nearby fire 20 % faster, 30 % at level IV. But 10 points less damage bonus."]],wecker:["Alarm Clock","Charges for 5 s, then rings: lightning hits up to 5 ghosts in range and stuns briefly.",["Snooze Button","Rings twice as often. But 40 % less damage and half as long stun."],["Twin Bells","More than twice as strong and hits 4 more ghosts. But rings 40 % less often."]],traumfaenger:["Dreamcatcher","Catches the strongest ghost in range each wave, completely, without it splitting. Two from level III. Not bosses.",["Big Net","Catches one more ghost per wave (two at level IV), 20 % more range. Gives no calm back."],["Sweet Dreams","Each caught ghost gives 1 calm back. But only 1 catch per wave."]],plasma:["Plasma Ball","Holds lasting bolts on up to 3 ghosts. The longer a bolt stays on the same ghost, the stronger it gets (up to twice as strong).",["Hand on the Ball","All bolts on one ghost: 60 % more damage, charges faster and up to 3.5 times. But only one target."],["Storm Ball","Bolts on 5 ghosts, 6 at level IV. But they no longer charge up."]],wunderkerze:["Sparkler","Cheap, short range. Quickly sprays sparks in a fan and hits every ghost in it.",["Fireworks","From every ghost hit, a spark jumps to a ghost next to it (half damage). But 15 % less range."],["Bengal Fire","Ghosts hit keep sparkling for 2 s (spark damage over time). But sprays 30 % slower."]],drohne:["Warm Drone","A little drone circles the light and warms everything it brushes. Hits flying ghosts twice as hard.",["Swarm","A second drone circles opposite, both deal 20 % less damage. A ghost is only hit once per strike. Strong against flyers, weaker than Turbo against normal ghosts."],["Turbo","Circles faster, 35 % more damage, larger warm area. Stronger against normal ghosts, but no longer hits flyers twice."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough and hard to slow. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],flug:["Leap of Thought","Flies in a straight line from the wardrobe to the bed, over everything."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?","Did you pay that bill?","What if you oversleep?","They probably made plans without you.","You should have called.","What do the neighbours think?","Is the window really closed?","Did you forget the appointment?","You\u2019re late. With everything.","Why is nobody texting back?","You have to get up early tomorrow.","Was that spot on your arm there yesterday?","What if the money isn\u2019t enough?","You got nothing done again today.","Remember fifth grade?","The alarm goes off soon.","Is your phone even charging?","Everyone else is further along.","Psst. Are you still awake?"],gwhispers:{gruebel:["Why, though \u2026?","Let\u2019s go over it one more time.","What could you have done differently?","Wait, there was something else."],fluester:["Psst \u2026","Just a quick one \u2026","Did you hear that?","I\u2019m just saying \u2026"],zweifel:["Are you sure?","You can\u2019t do that anyway.","Maybe it was wrong after all.","And what if you\u2019re wrong?"],schatten:["I\u2019ve always been here.","What\u2019s under the bed?","Don\u2019t you dare turn on the light \u2026","Everything looks bigger in the dark."],wolke:["What if \u2026 and then \u2026 and then?","It\u2019s all getting too much.","Something\u2019s brewing.","The worries grow, they never shrink."],abwehr:["I\u2019m fine. Really.","We don\u2019t talk about that.","It\u2019s not that bad.","Just leave me alone."],schleife:["And once more from the top.","Stove off? Stove off? Stove off?","Same thing, same thing, same thing.","Just one more lap."],verdraengt:["You\u2019re not thinking about that now.","You forgot about that, right?","I\u2019m not even here.","Later. Some day."],flug:["Oh, and by the way \u2026","Completely different topic!","Remember back then?","Whoosh, here I am."],albtraum:["What if it never stops?","You can\u2019t run away.","I come back every night.","Every thought ends here."],grossalb:["You were never good enough. You never will be.","Everything you fear is me.","This night belongs to me.","Now it\u2019s just the two of us."],gold:["Today wasn\u2019t actually that bad.","You helped someone today.","Tomorrow is a new day.","You made it this far."]},weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Lights with light damage reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All lights reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","+30 % shield"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % life, +30 % armor"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","+25 % speed (all)"]},rarity:{0:["Common"],1:["Rare"],2:["Epic"],3:["Legendary"]},tstats:{power:["power"],range:["range"],speed:["speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 20 % more courage, special tiles mostly good, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 10 % less courage, more bad tiles, each night one light costs more and one less, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 20 % less courage, mostly bad tiles, lights cost more and sometimes one is locked, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all lights deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Counting sheep","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a light to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV. Pero 30 % menos da\xF1o por impacto."],["Resplandor","Los impactos queman fuerte durante 3 s. Pero dispara un 25 % m\xE1s lento."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o \xD72,5, y otra vez \xD71,5 contra pesadillas. Pero un 30 % m\xE1s lenta y 15 % menos alcance."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo en su l\xEDnea, 20 % m\xE1s alcance. Pero 30 % menos da\xF1o."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV, y hace un 30 % m\xE1s de da\xF1o. Pero 15 % menos alcance."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento. Pero salta una vez menos."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","40 % m\xE1s alcance. Pero frena 5 puntos menos."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance. Pero 20 % menos alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","Zona un 35 % mayor. Pero 15 % menos da\xF1o."],["Reci\xE9n hervida","60 % m\xE1s da\xF1o. Pero zona un 15 % menor."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","50 % m\xE1s alcance. Pero el da\xF1o extra deja de crecer."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 puntos). Pero 20 % menos alcance."]],leuchtturm:["Faro","Ve todo el cuarto salvo 2 casillas justo delante, pero no a trav\xE9s de los trastos. Lento, golpea muy fuerte.",["Sirena de niebla","El impacto aturde un momento y hace un 40 % de da\xF1o a los fantasmas de al lado. Pero 25 % menos da\xF1o."],["Lente de Fresnel","Los fantasmas con menos del 35 % de vida se disuelven al instante (no los jefes). Pero un 20 % m\xE1s lento."]],spieluhr:["Caja de m\xFAsica","Toca una melod\xEDa cada 5 s: los fantasmas en alcance se duermen un rato y se quedan quietos. Los jefes no.",["Nana","Los fantasmas duermen un 60 % m\xE1s, 15 % m\xE1s alcance. Pero toca un 25 % menos a menudo."],["Carrusel","Toca el doble de veces. Pero sue\xF1o un 30 % m\xE1s corto y 10 % menos alcance."]],kerze:["Vela","Barata. Prende a los fantasmas: cada golpe a\xF1ade una brasa que arde 4 s. Las brasas se acumulan.",["Vela arom\xE1tica","Cada impacto pone tambi\xE9n una brasa a 2 fantasmas cercanos, 3 en el nivel IV. Pero cada brasa quema un 20 % menos."],["Fila de velas","4 brasas m\xE1s por fantasma, cada una quema un 30 % m\xE1s. Pero 20 % menos alcance."]],lavalampe:["L\xE1mpara de lava","No dispara. Pone burbujas de cera en el camino que estallan cuando un fantasma pasa por encima. Los voladores no las activan.",["Cera pegajosa","Las burbujas pegan: 3 s un 50 % m\xE1s lentos y reciben un 20 % m\xE1s de da\xF1o. Pero 25 % menos da\xF1o."],["Gran blub","80 % m\xE1s da\xF1o y una explosi\xF3n mayor. Pero 2 burbujas menos y las pone un 25 % m\xE1s lento."]],projektor:["Proyector de estrellas","Proyecta estrellas en el suelo: los fantasmas dentro van m\xE1s lentos, reciben m\xE1s da\xF1o y algo de luz. Los voladores caen un momento.",["V\xEDa L\xE1ctea","Cielo estrellado un 40 % mayor. Pero frena y marca un 30 % menos."],["Estrella fugaz","Cada 3 s una estrella fugaz golpea fuerte al fantasma m\xE1s fuerte del cielo. Pero cielo un 20 % menor."]],kuscheltier:["Peluche","No hace nada, pero las luces en las 8 casillas de alrededor hacen un 15 % m\xE1s de da\xF1o.",["Pandilla de peluches","Las luces de al lado hacen otros 15 puntos m\xE1s de da\xF1o. No se vuelven m\xE1s r\xE1pidas."],["Beso de buenas noches","Las luces de al lado disparan un 20 % m\xE1s r\xE1pido, un 30 % en el nivel IV. Pero 10 puntos menos de bonus de da\xF1o."]],wecker:["Despertador","Se carga 5 s y suena: rayos golpean hasta 5 fantasmas en alcance y los aturden un momento.",["Bot\xF3n de repetici\xF3n","Suena el doble de veces. Pero 40 % menos da\xF1o y aturde la mitad."],["Doble campana","M\xE1s del doble de fuerte y alcanza a 4 fantasmas m\xE1s. Pero suena un 40 % menos."]],traumfaenger:["Atrapasue\xF1os","Atrapa cada oleada al fantasma m\xE1s fuerte en alcance, entero y sin que se divida. Dos desde el nivel III. Jefes no.",["Red grande","Atrapa un fantasma m\xE1s por oleada (dos en el nivel IV), 20 % m\xE1s alcance. No devuelve calma."],["Dulces sue\xF1os","Cada fantasma atrapado devuelve 1 de calma. Pero solo 1 captura por oleada."]],plasma:["Bola de plasma","Mantiene rayos continuos en hasta 3 fantasmas. Cuanto m\xE1s tiempo sigue un rayo en el mismo fantasma, m\xE1s fuerte se vuelve (hasta el doble).",["Mano en la bola","Todos los rayos a un fantasma: 60 % m\xE1s da\xF1o, carga m\xE1s r\xE1pido y hasta 3,5 veces. Pero solo un objetivo."],["Bola de tormenta","Rayos a 5 fantasmas, 6 en el nivel IV. Pero ya no se cargan."]],wunderkerze:["Bengala","Barata, poco alcance. Lanza chispas r\xE1pido en abanico y alcanza a todos los fantasmas en \xE9l.",["Fuegos artificiales","De cada fantasma alcanzado salta una chispa a uno de al lado (mitad de da\xF1o). Pero 15 % menos alcance."],["Fuego de bengala","Los fantasmas alcanzados siguen chispeando 2 s (da\xF1o de chispas con el tiempo). Pero lanza un 30 % m\xE1s lento."]],drohne:["Dron c\xE1lido","Un peque\xF1o dron gira alrededor de la luz y calienta todo lo que roza. A los voladores les hace el doble.",["Enjambre","Un segundo dron gira enfrente, ambos hacen un 20 % menos de da\xF1o. Cada fantasma recibe solo un golpe por ataque. Fuerte contra voladores, m\xE1s d\xE9bil que Turbo contra fantasmas normales."],["Turbo","Gira m\xE1s r\xE1pido, 35 % m\xE1s da\xF1o, zona de calor mayor. M\xE1s fuerte contra fantasmas normales, pero ya no golpea doble a los voladores."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente y dif\xEDcil de frenar. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],flug:["Salto de idea","Vuela en l\xEDnea recta del armario a la cama, por encima de todo."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?","\xBFPagaste esa factura?","\xBFY si te quedas dormido?","Seguro que hicieron planes sin ti.","Deber\xEDas haber llamado.","\xBFQu\xE9 pensar\xE1n los vecinos?","\xBFSeguro que la ventana est\xE1 cerrada?","\xBFSe te olvid\xF3 la cita?","Llegas tarde. A todo.","\xBFPor qu\xE9 nadie contesta?","Ma\xF1ana tienes que madrugar.","\xBFEsa mancha del brazo estaba ayer?","\xBFY si no llega el dinero?","Hoy tampoco has hecho nada.","\xBFTe acuerdas de quinto de primaria?","El despertador suena enseguida.","\xBFSe est\xE1 cargando el m\xF3vil?","Todos los dem\xE1s van m\xE1s adelantados.","Psst. \xBFSigues despierto?"],gwhispers:{gruebel:["Pero \xBFpor qu\xE9 \u2026?","Repas\xE9moslo otra vez.","\xBFQu\xE9 podr\xEDas haber hecho distinto?","Espera, hab\xEDa algo m\xE1s."],fluester:["Psst \u2026","Solo un momento \u2026","\xBFHas o\xEDdo eso?","Yo solo digo \u2026"],zweifel:["\xBFEst\xE1s seguro?","Si t\xFA no sabes hacer eso.","Quiz\xE1s s\xED estuvo mal.","\xBFY si te equivocas?"],schatten:["Siempre he estado aqu\xED.","\xBFQu\xE9 hay debajo de la cama?","Ni se te ocurra encender la luz \u2026","En la oscuridad todo parece m\xE1s grande."],wolke:["\xBFY si \u2026 y luego \u2026 y luego?","Todo esto es demasiado.","Algo se est\xE1 gestando.","Las preocupaciones crecen, nunca menguan."],abwehr:["Estoy bien. De verdad.","De eso no se habla.","No es para tanto.","D\xE9jame en paz."],schleife:["Y otra vez desde el principio.","\xBFCocina apagada? \xBFCocina apagada? \xBFCocina apagada?","Siempre lo mismo, siempre lo mismo.","Solo una vuelta m\xE1s."],verdraengt:["Ahora no piensas en eso.","Eso ya lo olvidaste, \xBFno?","Ni siquiera estoy aqu\xED.","Luego. Alg\xFAn d\xEDa."],flug:["Ah, y por cierto \u2026","\xA1Cambio total de tema!","\xBFTe acuerdas de aquella vez?","Zas, ya estoy aqu\xED."],albtraum:["\xBFY si nunca termina?","No puedes huir.","Vuelvo cada noche.","Aqu\xED termina todo pensamiento."],grossalb:["Nunca fuiste suficiente. Nunca lo ser\xE1s.","Todo lo que temes soy yo.","Esta noche es m\xEDa.","Ahora solo quedamos t\xFA y yo."],gold:["Hoy no ha estado tan mal.","Hoy has ayudado a alguien.","Ma\xF1ana es otro d\xEDa.","Has llegado hasta aqu\xED."]},weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las luces con da\xF1o de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las luces llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","+30 % escudo"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % vida, +30 % armadura"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","+25 % velocidad (todos)"]},rarity:{0:["Com\xFAn"],1:["Rara"],2:["\xC9pica"],3:["Legendaria"]},tstats:{power:["de fuerza"],range:["de alcance"],speed:["de velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 20 % m\xE1s valor, casillas especiales casi siempre buenas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 10 % menos valor, m\xE1s casillas malas, cada noche una luz cuesta m\xE1s y otra menos, rara vez una bloqueada, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 20 % menos valor, casillas casi siempre malas, luces m\xE1s caras y a veces una bloqueada, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las luces hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Contar ovejas","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una luz al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV. Mais 30 % de d\xE9g\xE2ts en moins par tir."],["R\xE9manence","Les tirs br\xFBlent fort pendant 3 s. Mais tire 25 % plus lentement."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts \xD72,5, et encore \xD71,5 contre les cauchemars. Mais 30 % plus lente et 15 % de port\xE9e en moins."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne, 20 % de port\xE9e en plus. Mais 30 % de d\xE9g\xE2ts en moins."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV, et fait 30 % de d\xE9g\xE2ts en plus. Mais 15 % de port\xE9e en moins."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement. Mais saute une fois de moins."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","40 % de port\xE9e en plus. Mais ralentit de 5 points de moins."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e. Mais 20 % de port\xE9e en moins."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone 35 % plus grande. Mais 15 % de d\xE9g\xE2ts en moins."],["Tout juste bouillie","60 % de d\xE9g\xE2ts en plus. Mais zone 15 % plus petite."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","50 % de port\xE9e en plus. Mais les d\xE9g\xE2ts en plus ne grandissent plus."],["Noir sur blanc","Les fant\xF4mes prennent encore plus de d\xE9g\xE2ts (+20 points). Mais 20 % de port\xE9e en moins."]],leuchtturm:["Phare","Voit toute la chambre sauf 2 cases juste devant, mais pas \xE0 travers le bazar. Lent, frappe tr\xE8s fort.",["Corne de brume","Le tir \xE9tourdit bri\xE8vement et inflige 40 % des d\xE9g\xE2ts aux fant\xF4mes voisins. Mais 25 % de d\xE9g\xE2ts en moins."],["Lentille de Fresnel","Les fant\xF4mes sous 35 % de vie se dissolvent aussit\xF4t (sauf les boss). Mais 20 % plus lent."]],spieluhr:["Bo\xEEte \xE0 musique","Joue une m\xE9lodie toutes les 5 s : les fant\xF4mes \xE0 port\xE9e s\u2019endorment un instant et s\u2019arr\xEAtent. Pas les boss.",["Berceuse","Les fant\xF4mes dorment 60 % plus longtemps, 15 % de port\xE9e en plus. Mais joue 25 % moins souvent."],["Carrousel","Joue deux fois plus souvent. Mais sommeil 30 % plus court et 10 % de port\xE9e en moins."]],kerze:["Bougie","Pas ch\xE8re. Enflamme les fant\xF4mes : chaque coup ajoute une braise qui br\xFBle 4 s. Les braises s\u2019additionnent.",["Bougie parfum\xE9e","Chaque coup ajoute aussi une braise \xE0 2 fant\xF4mes voisins, 3 au niveau IV. Mais chaque braise br\xFBle 20 % moins fort."],["Rang\xE9e de bougies","4 braises de plus par fant\xF4me, chacune br\xFBle 30 % plus fort. Mais 20 % de port\xE9e en moins."]],lavalampe:["Lampe \xE0 lave","Ne tire pas. Pose des bulles de cire sur le chemin qui \xE9clatent quand un fant\xF4me marche dessus. Les fant\xF4mes volants ne les d\xE9clenchent pas.",["Cire collante","Les bulles collent : 50 % plus lents et 20 % de d\xE9g\xE2ts subis en plus pendant 3 s. Mais 25 % de d\xE9g\xE2ts en moins."],["Gros blob","80 % de d\xE9g\xE2ts en plus et une plus grosse explosion. Mais 2 bulles de moins, pos\xE9es 25 % plus lentement."]],projektor:["Projecteur d\u2019\xE9toiles","Projette des \xE9toiles au sol : les fant\xF4mes dedans ralentissent, subissent plus de d\xE9g\xE2ts et un peu de lumi\xE8re. Les volants tombent un instant.",["Voie lact\xE9e","Ciel \xE9toil\xE9 40 % plus grand. Mais ralentit et marque 30 % moins."],["\xC9toile filante","Toutes les 3 s, une \xE9toile filante frappe fort le fant\xF4me le plus fort du ciel. Mais ciel 20 % plus petit."]],kuscheltier:["Doudou","Ne fait rien lui-m\xEAme, mais les lumi\xE8res sur les 8 cases autour font 15 % de d\xE9g\xE2ts en plus.",["Bande de doudous","Les lumi\xE8res voisines font encore 15 points de d\xE9g\xE2ts en plus. Elles ne deviennent pas plus rapides."],["Bisou du soir","Les lumi\xE8res voisines tirent 20 % plus vite, 30 % au niveau IV. Mais 10 points de bonus de d\xE9g\xE2ts en moins."]],wecker:["R\xE9veil","Se charge 5 s puis sonne : des \xE9clairs frappent jusqu\u2019\xE0 5 fant\xF4mes \xE0 port\xE9e et les \xE9tourdissent un instant.",["Bouton snooze","Sonne deux fois plus souvent. Mais 40 % de d\xE9g\xE2ts en moins et \xE9tourdit moiti\xE9 moins longtemps."],["Double cloche","Plus de deux fois plus fort et touche 4 fant\xF4mes de plus. Mais sonne 40 % moins souvent."]],traumfaenger:["Attrape-r\xEAves","Attrape \xE0 chaque vague le fant\xF4me le plus fort \xE0 port\xE9e, enti\xE8rement, sans qu\u2019il se divise. Deux d\xE8s le niveau III. Pas les boss.",["Grand filet","Attrape un fant\xF4me de plus par vague (deux au niveau IV), 20 % de port\xE9e en plus. Ne rend pas de calme."],["Beaux r\xEAves","Chaque fant\xF4me attrap\xE9 rend 1 de calme. Mais seulement 1 capture par vague."]],plasma:["Boule plasma","Maintient des \xE9clairs continus sur jusqu\u2019\xE0 3 fant\xF4mes. Plus un \xE9clair reste sur le m\xEAme fant\xF4me, plus il devient fort (jusqu\u2019au double).",["Main sur la boule","Tous les \xE9clairs sur un fant\xF4me : 60 % de d\xE9g\xE2ts en plus, se charge plus vite et jusqu\u2019\xE0 3,5 fois. Mais une seule cible."],["Boule d\u2019orage","\xC9clairs sur 5 fant\xF4mes, 6 au niveau IV. Mais ils ne se chargent plus."]],wunderkerze:["Cierge magique","Pas cher, courte port\xE9e. Projette vite des \xE9tincelles en \xE9ventail et touche tous les fant\xF4mes dedans.",["Feu d\u2019artifice","De chaque fant\xF4me touch\xE9, une \xE9tincelle saute sur un voisin (moiti\xE9 des d\xE9g\xE2ts). Mais 15 % de port\xE9e en moins."],["Feu de Bengale","Les fant\xF4mes touch\xE9s continuent d\u2019\xE9tinceler 2 s (d\xE9g\xE2ts d\u2019\xE9tincelles dans le temps). Mais projette 30 % plus lentement."]],drohne:["Drone chaud","Un petit drone tourne autour de la lumi\xE8re et r\xE9chauffe tout ce qu\u2019il fr\xF4le. Touche les volants deux fois plus fort.",["Essaim","Un second drone tourne en face, les deux font 20 % de d\xE9g\xE2ts en moins. Un fant\xF4me n\u2019est touch\xE9 qu\u2019une fois par frappe. Fort contre les volants, plus faible que Turbo contre les fant\xF4mes normaux."],["Turbo","Tourne plus vite, 35 % de d\xE9g\xE2ts en plus, zone chaude plus grande. Plus fort contre les fant\xF4mes normaux, mais ne touche plus les volants deux fois."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace et difficile \xE0 ralentir. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],flug:["Coq-\xE0-l\u2019\xE2ne","Vole en ligne droite de l\u2019armoire au lit, par-dessus tout."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?","Tu as pay\xE9 cette facture ?","Et si tu ne te r\xE9veilles pas ?","Ils ont s\xFBrement fait des plans sans toi.","Tu aurais d\xFB appeler.","Qu\u2019est-ce que pensent les voisins ?","La fen\xEAtre est vraiment ferm\xE9e ?","Tu as oubli\xE9 le rendez-vous ?","Tu es en retard. Pour tout.","Pourquoi personne ne r\xE9pond ?","Demain tu dois te lever t\xF4t.","Cette tache sur le bras, elle \xE9tait l\xE0 hier ?","Et si l\u2019argent ne suffit pas ?","Tu n\u2019as encore rien fait aujourd\u2019hui.","Tu te souviens du CM2 ?","Le r\xE9veil va bient\xF4t sonner.","Ton t\xE9l\xE9phone charge, au moins ?","Les autres sont tous plus avanc\xE9s.","Psst. Tu ne dors pas encore ?"],gwhispers:{gruebel:["Mais pourquoi \u2026?","On repasse tout une fois de plus.","Qu\u2019aurais-tu pu faire autrement ?","Attends, il y avait autre chose."],fluester:["Psst \u2026","Juste une seconde \u2026","Tu as entendu ?","Je dis \xE7a, je dis rien \u2026"],zweifel:["Tu es s\xFBr ?","Tu n\u2019y arriveras pas de toute fa\xE7on.","C\u2019\xE9tait peut-\xEAtre une erreur.","Et si tu te trompes ?"],schatten:["J\u2019ai toujours \xE9t\xE9 l\xE0.","Qu\u2019y a-t-il sous le lit ?","N\u2019allume surtout pas \u2026","Dans le noir, tout para\xEEt plus grand."],wolke:["Et si \u2026 et puis \u2026 et puis ?","Tout \xE7a devient trop.","Quelque chose se pr\xE9pare.","Les soucis grandissent, jamais l\u2019inverse."],abwehr:["Je vais bien. Vraiment.","On n\u2019en parle pas.","Ce n\u2019est pas si grave.","Laisse-moi tranquille."],schleife:["Et on recommence.","Plaque \xE9teinte ? Plaque \xE9teinte ? Plaque \xE9teinte ?","Toujours pareil, toujours pareil.","Encore un tour."],verdraengt:["Tu n\u2019y penses pas maintenant.","Tu avais oubli\xE9 \xE7a, non ?","Je ne suis m\xEAme pas l\xE0.","Plus tard. Un jour."],flug:["Ah, et au fait \u2026","Rien \xE0 voir !","Tu te souviens, \xE0 l\u2019\xE9poque ?","Hop, me voil\xE0."],albtraum:["Et si \xE7a ne s\u2019arr\xEAtait jamais ?","Tu ne peux pas fuir.","Je reviens chaque nuit.","Toute pens\xE9e finit ici."],grossalb:["Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.","Tout ce qui te fait peur, c\u2019est moi.","Cette nuit m\u2019appartient.","Maintenant, il n\u2019y a plus que nous deux."],gold:["Aujourd\u2019hui n\u2019\xE9tait pas si mal.","Tu as aid\xE9 quelqu\u2019un aujourd\u2019hui.","Demain est un autre jour.","Tu es arriv\xE9 jusqu\u2019ici."]},weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les lumi\xE8res \xE0 d\xE9g\xE2ts de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les lumi\xE8res portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","+30 % bouclier"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % vie, +30 % armure"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","+25 % vitesse (tous)"]},rarity:{0:["Commune"],1:["Rare"],2:["\xC9pique"],3:["L\xE9gendaire"]},tstats:{power:["de puissance"],range:["de port\xE9e"],speed:["de cadence"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 20 % de courage en plus, cases sp\xE9ciales surtout bonnes, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 10 % de courage en moins, plus de mauvaises cases, chaque nuit une lumi\xE8re co\xFBte plus et une autre moins, rarement une bloqu\xE9e, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 20 % de courage en moins, cases surtout mauvaises, lumi\xE8res plus ch\xE8res et parfois une bloqu\xE9e, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les lumi\xE8res font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Compter les moutons","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une lumi\xE8re au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},qp={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring ein Licht auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},js=Object.keys(qp),fc=n=>{let e=(dc[Ys].ach||{})[n]||qp[n];return{name:e[0],desc:e[1]}};dc.de={weather:Object.fromEntries(Object.entries(kn).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(Ht).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(xn).map(([n,e])=>[n,[e.name,e.info]])),rarity:Object.fromEntries(Object.entries(di).map(([n,e])=>[n,[e.name]])),tstats:Object.fromEntries(Object.entries(As).map(([n,e])=>[n,[e.name]])),events:Object.fromEntries(Object.entries(Ni).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(pi).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(Ft).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(it).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(Ce).map(([n,e])=>[n,[e.name,e.info]])),whispers:Va.slice(),gwhispers:Object.fromEntries(Object.entries(Wa).map(([n,e])=>[n,e.slice()]))};var Ys="de",qa=()=>Ys,uu=()=>jb[Ys];function du(n){Ys=Yr[n]?n:"de";let e=dc[Ys],t=dc.de;for(let i in Ft)Ft[i].name=e.dtypes[i]||t.dtypes[i];for(let i in it){let[s,a,r,o]=e.towers[i]||t.towers[i],c=it[i];c.name=s,c.desc=a,c.paths.a.name=r[0],c.paths.a.desc=r[1],c.paths.b.name=o[0],c.paths.b.desc=o[1]}for(let i in Ce){let[s,a]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];Ce[i].name=s,Ce[i].info=a}for(let[i,s]of[[kn,"weather"],[Ht,"phones"],[xn,"diffs"],[di,"rarity"],[As,"tstats"],[Ni,"events"],[pi,"charms"]])for(let a in i){let[r,o,c]=(e[s]||{})[a]||t[s][a];i[a].name=r,o!==void 0&&(i[a].info=o),c&&(i[a].fx=c)}Va.splice(0,Va.length,...e.whispers);for(let i in Wa)Wa[i]=(e.gwhispers||t.gwhispers)[i]||t.gwhispers[i];typeof document<"u"&&(document.documentElement.lang=Ys)}function E(n,e={}){let t=Wp[Ys][n]??Wp.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function fu(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=E(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=E(e.dataset.i18nTitle))}var on={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},gi=()=>!!(on.url&&on.key);function Ui(){let n={apikey:on.key,"Content-Type":"application/json"};return on.key.startsWith("eyJ")&&(n.Authorization="Bearer "+on.key),n}async function Xp(n=20,e=null){let t=e!=null?`&lvl=eq.${e|0}`:"",i=(a,r)=>`select=name,nights,wave,leaked,finished,created_at${a?",lvl":""}${r?",run_id,live,updated_at":""}&order=${a?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}${a?t:""}`,s=await fetch(`${on.url}/rest/v1/scores?${i(!0,!0)}`,{headers:Ui()});if(s.ok||(s=await fetch(`${on.url}/rest/v1/scores?${i(!0,!1)}`,{headers:Ui()})),s.ok||(s=await fetch(`${on.url}/rest/v1/scores?${i(!1,!1)}`,{headers:Ui()})),!s.ok)throw new Error(E("lbUnreachable"));return s.json()}async function Yp({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:a=1}){let r={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=l=>fetch(`${on.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:Ui(),body:JSON.stringify(l)}),c=await o({...r,p_lvl:a});if(c.status===404&&(c=await o(r)),!c.ok){let l=await c.text();throw new Error(/zu schnell/.test(l)?E("lbWait"):E("lbFailed"))}}var pu=!1,jp=()=>!pu;async function Zp({run:n,token:e,name:t,nights:i,wave:s,killed:a,leaked:r,lvl:o=1,live:c=!0}){if(pu)return!1;let l=await fetch(`${on.url}/rest/v1/rpc/live_score`,{method:"POST",headers:Ui(),body:JSON.stringify({p_run:n,p_token:e,p_name:t,p_nights:i,p_wave:s,p_killed:a,p_leaked:r,p_lvl:o,p_live:c})});if(l.status===404)return pu=!0,!1;if(!l.ok){let h=await l.text();throw new Error(/zu schnell/.test(h)?E("lbWait"):E("lbFailed"))}return!0}async function Kp(n){let e=await fetch(`${on.url}/rest/v1/scores?select=name,nights,wave,leaked,finished,lvl,run_id,live,updated_at&run_id=eq.${encodeURIComponent(n)}`,{headers:Ui()});return e.ok&&(await e.json())[0]||null}async function Jp(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${on.url}/rest/v1/daily_scores?${t}`,{headers:Ui()});if(!i.ok)throw new Error(E("lbUnreachable"));return i.json()}async function Qp({day:n,name:e,won:t,wave:i,ruhe:s,killed:a}){let r=await fetch(`${on.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:Ui(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:a})});if(!r.ok){let o=await r.text();throw new Error(/zu schnell/.test(o)?E("lbWait"):E("lbFailed"))}}var Zb="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function em(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>Zb[e%32]).join("")}var tm=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),mu=n=>n.slice(0,4)+"-"+n.slice(4);async function nm(n,e){if(!(await fetch(`${on.url}/rest/v1/rpc/save_game`,{method:"POST",headers:Ui(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(E("lbFailed"))}async function im(n){let e=await fetch(`${on.url}/rest/v1/rpc/load_game`,{method:"POST",headers:Ui(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(E("lbUnreachable"));return e.json()}var gu=[{v:"0.28.3",d:"2026-12-17",de:["Klickst du ein Licht an (oder platzierst eins), sind die Wegfelder in seiner Reichweite leicht hervorgehoben. Dort richtet es Schaden an."],en:["When you select a light (or place one), the path tiles in its range are lightly highlighted. That is where it deals damage."]},{v:"0.28.2",d:"2026-12-17",de:["Das Ende einer Nacht kommt nicht mehr schlagartig: Der Boss zittert, schrumpft und l\xF6st sich auf, danach blendet \u201EDie Nacht ist vorbei\u201C langsam ein.","Kuscheltier: Statt eines Kreises leuchten jetzt die 8 Felder rundherum, auf denen Lichter den Bonus bekommen.","L\xE4dt ein gespeicherter Durchlauf nach einem Update nicht, startet die Nacht neu, statt h\xE4ngen zu bleiben."],en:["The end of a night no longer comes abruptly: the boss trembles, shrinks and dissolves, then \u201CThe night is over\u201D fades in.","Teddy Bear: instead of a circle, the 8 tiles around it light up, where lights get the bonus.","If a saved run does not load after an update, the night restarts instead of getting stuck."]},{v:"0.28.1",d:"2026-12-17",de:["Mit der Maus \xFCber \u201EVerbessern\u201C oder einem Pfad zeigt ein pulsierender Ring auf dem Feld die neue Reichweite. Gr\xFCn hei\xDFt weiter, rot hei\xDFt k\xFCrzer."],en:["Hovering \u201CUpgrade\u201D or a path shows the new range as a pulsing ring on the map. Green means farther, red means shorter."]},{v:"0.28.0",d:"2026-12-17",de:["Ruhe wird jetzt \xFCber die N\xE4chte mitgenommen. Zu Beginn jeder Nacht kommt die H\xE4lfte der verlorenen Ruhe zur\xFCck, nicht mehr alles. Startest du eine Nacht neu, beginnt sie mit der Ruhe von damals.","N\xE4chte mit gemischten Themen zeigen f\xFCr jedes Thema eine eigene Zeile, was gut und was schwach ist, und darunter, was unterm Strich am meisten bringt. Danach richten sich auch die gr\xFCnen und roten R\xE4nder im Kaufmen\xFC.","8 neue Hilfe-Tipps, jeweils einmal und genau im passenden Moment: Schilde, fliegende Geister, knappe Ruhe, besondere Felder, Wetter, Verbessern statt Kaufen, Verkaufen nach einer verlorenen Nacht und Tastenk\xFCrzel. Im Men\xFC abschaltbar."],en:["Calm now carries over between nights. At the start of each night you get back half of the calm you lost, not all of it. Restarting a night begins with the calm you had back then.","Nights with mixed themes show one line per theme with what works well and poorly, plus what helps most overall. The green and red edges in the shop follow that.","8 new help tips, each shown once at the right moment: shields, flying ghosts, low calm, special tiles, weather, upgrading instead of buying, selling after a lost night, and shortcuts. Can be turned off in the menu."]},{v:"0.27.4",d:"2026-12-17",de:["W\xE4rme-Drohne: Die Pfade erkl\xE4ren jetzt klar, wann welcher besser ist. Schwarm ist stark gegen Fliegende, Turbo gegen normale Geister."],en:["Warm Drone: the paths now clearly say when each one is better. Swarm is strong against flyers, Turbo against normal ghosts."]},{v:"0.27.3",d:"2026-12-17",de:["Klicks auf Pause und Tempo kommen jetzt zuverl\xE4ssig an.","Beim Platzieren eines Lichts lassen die Infos oben links Klicks durch, du kannst also auch dahinter bauen.","Der Leuchtturm hellt nicht mehr das ganze Zimmer auf, er hat nur noch einen kleinen Schein.","Auf Einfach und Normal: Kommt ein unsichtbarer Geist ans Bett und es steht kein Tagebuch, h\xE4lt das Spiel an und erkl\xE4rt, was hilft."],en:["Clicks on Pause and Speed now register reliably.","While placing a light, the info at the top left lets clicks through, so you can build behind it.","The lighthouse no longer lights up the whole room, it only has a small glow.","On Easy and Normal: if an invisible ghost reaches your bed and there is no Diary, the game pauses and explains what helps."]},{v:"0.27.2",d:"2026-12-16",de:["Die Geister haben viel mehr zu sagen: 18 neue allgemeine Spr\xFCche und eigene Spr\xFCche f\xFCr jede Geisterart, auch f\xFCr die Bosse und den guten Gedanken.","Neue Sprechblasen: halbdurchsichtige Gedankenblasen mit einem Schein in der Farbe des Geistes."],en:["Ghosts have a lot more to say: 18 new general lines plus their own lines for every ghost type, including bosses and the good thought.","New speech bubbles: translucent thought bubbles with a glow in the ghost\u2019s colour."]},{v:"0.27.1",d:"2026-12-16",de:["Mit der Maus \xFCber einem Handy siehst du, was es gerade bei den Geistern bewirkt und dass Antippen es stumm schaltet."],en:["Hovering a phone shows what it does to ghosts right now, and that tapping it silences it."]},{v:"0.27.0",d:"2026-12-16",de:["Zwei neue Funken-Lichter: Die Plasmakugel h\xE4lt Dauerblitze auf bis zu 3 Geister, die immer st\xE4rker werden, je l\xE4nger sie am selben Geist bleiben. Die Wunderkerze ist billig und spr\xFCht schnell Funken in einen F\xE4cher.","Beide haben zwei Pfade mit Vor- und Nachteilen wie die anderen Lichter."],en:["Two new spark lights: the Plasma Ball holds lasting bolts on up to 3 ghosts that grow stronger the longer they stay on the same ghost. The Sparkler is cheap and quickly sprays sparks in a fan.","Both have two paths with upsides and downsides like the other lights."]},{v:"0.26.5",d:"2026-12-16",de:["Echte Spezialisierungen ab Stufe III: Jeder Pfad macht ein, zwei Werte deutlich besser und daf\xFCr einen anderen schlechter, zum Beispiel mehr Schaden, aber langsamer. Beim Dr\xFCberfahren siehst du Besseres in Gr\xFCn und Schlechteres in Rot.","Die beiden Pfade kosten jetzt unterschiedlich viel."],en:["Real specializations from level III: each path makes one or two stats much better and another one worse, for example more damage but slower. Hovering shows better values in green and worse in red.","The two paths now cost different amounts."]},{v:"0.26.4",d:"2026-12-16",de:["Kommt mitten im Spiel eine neue Version, zeigt der Hinweis gleich an, was neu ist."],en:["When a new version arrives mid-game, the notice shows right away what is new."]},{v:"0.26.3",d:"2026-12-16",de:["Bei der Pfadwahl auf Stufe III zeigt das Licht beim Dr\xFCberfahren schon, welche Werte sich \xE4ndern. Besser in Gr\xFCn, schlechter in Rot.","Im Licht-Fenster stehen jetzt auch Bet\xE4ubung, Schaden daneben, Aufl\xF6sen, Schild- und Boss-Schaden und Durchschlag."],en:["When choosing a path at level III, hovering a path already shows which stats change. Better in green, worse in red.","The light panel now also lists stun, splash damage, dissolving, shield and boss damage and piercing."]},{v:"0.26.2",d:"2026-12-16",de:["Die Bilder der Lichter im Tooltip sind jetzt gro\xDF und nah statt winzig und weit weg."],en:["Light pictures in the tooltip are now big and close instead of tiny and far away."]},{v:"0.26.1",d:"2026-12-16",de:["\xDCber Lichter im Nacht-Info-Block erscheint jetzt eine Karte mit Bild, wie bei den Geistern.","Die Nacht-Infos sind ordentlicher: \xDCberschrift in eigener Zeile, darunter die Lichter und Geister sauber nebeneinander aufgelistet."],en:["Hovering lights in the night info now shows a card with a picture, like the ghosts.","The night info is tidier: heading on its own line, lights and ghosts neatly listed below it."]},{v:"0.26.0",d:"2026-12-16",de:["Zum Start jeder Nacht zeigt eine \xDCbersicht das Thema und alle Geister der Nacht mit Bild, und was gut und schwach gegen sie ist.","Geister werden in jedem neuen Durchlauf wieder vorgestellt, nicht nur einmal f\xFCr immer.","Im Men\xFC l\xE4sst sich die Geister-\xDCbersicht abschalten.","Die Nacht-Infos oben links (Thema, Preise der Lichter, Geister heute Nacht) sind eigene Bl\xF6cke im Stil der Wellenliste. \xDCber Geister und Lichter darin erscheint ihr Tooltip."],en:["At the start of every night an overview shows the theme and all ghosts of the night with pictures, and what works well or poorly against them.","Ghosts are introduced again in every new run, not just once forever.","The ghost overview can be turned off in the menu.","The night info at the top left (theme, light prices, ghosts tonight) are separate blocks in the style of the wave list. Hovering ghosts and lights there shows their tooltip."]},{v:"0.25.3",d:"2026-12-16",de:["Neue Upgrade-Preise: Stufe II ist g\xFCnstiger, jede weitere Stufe deutlich teurer als die davor, Stufe IV ist der teuerste Schritt. Insgesamt etwas billiger als vorher.","Wird ein Licht in einer Nacht teurer oder billiger (Hart, Nightmare), gilt das jetzt auch f\xFCr seine Upgrades."],en:["New upgrade prices: level II is cheaper, each further level costs clearly more than the one before, level IV is the most expensive step. A bit cheaper overall.","When a light costs more or less in a night (Hard, Nightmare), that now applies to its upgrades too."]},{v:"0.25.2",d:"2026-12-16",de:["Lichter neu abgestimmt: Sternenprojektor (Dauerschaden), W\xE4rme-Drohne und W\xE4rmflasche etwas schw\xE4cher. Lichterkette st\xE4rker, Weihnachtsbaum-Pfad mit 30 % mehr Schaden. Lavalampe st\xE4rker, Klebewachs weniger geschw\xE4cht. Spieluhr billiger (80 Mut) und Geister schlafen l\xE4nger."],en:["Lights rebalanced: Star Projector (lasting damage), Warmth Drone and Hot-Water Bottle a bit weaker. Fairy Lights stronger, Christmas Tree path with 30 % more damage. Lava Lamp stronger, Sticky Wax weakened less. Music Box cheaper (80 courage) and ghosts sleep longer."]},{v:"0.25.1",d:"2026-12-16",de:["Klarere Worte bei den Geistern: statt \u201Eh\xE4lt aus\u201C steht jetzt \u201Ewirkt kaum\u201C oder \u201Ewirkt etwas schw\xE4cher\u201C."],en:["Clearer words on ghosts: instead of \u201Cshrugs off\u201D it now says \u201Cbarely works\u201D or \u201Cworks a bit less\u201D."]},{v:"0.25.0",d:"2026-12-16",de:["Themen-N\xE4chte: Jede Nacht hat ein Thema (Dunkle Ecken, Gedankenkarussell, Sorgensturm), jede Welle bringt einen weiteren Geist des Themas. Sp\xE4ter kommen zwei oder alle Themen gemischt, auf Hart und Nightmare fr\xFCher.","Resistenzen sind deutlich sp\xFCrbarer: Jeder Geist hat eine klare Schw\xE4che und eine Schadensart, die er gut aush\xE4lt.","Neue Geister werden vor der Welle mit Bild vorgestellt, samt was gut und was schwach gegen sie ist.","Im Kaufmen\xFC zeigt ein gr\xFCner Rand, welche Lichter heute Nacht empfohlen sind, ein roter, welche schwach sind. Das Thema steht oben links.","Eigene Tooltips im Spiel-Look direkt an der Maus, auch f\xFCr besondere Felder. \xDCber einem Geist in der Wellenliste erscheint seine Karte mit Bild."],en:["Theme nights: every night has a theme (Dark Corners, Thought Carousel, Worry Storm), and each wave brings one more ghost of the theme. Later two or all themes mix, earlier on Hard and Nightmare.","Resistances matter much more: every ghost has a clear weakness and a damage type it shrugs off.","New ghosts are introduced with a picture before the wave, including what works well and what is weak against them.","In the shop a green edge shows which lights are recommended tonight, a red one which are weak. The theme is shown at the top left.","Own tooltips in the game\u2019s look, right at the mouse, also for special tiles. Hovering a ghost in the wave list shows its card with a picture."]},{v:"0.24.1",d:"2026-12-16",de:["Leuchtturm: Die Felder, die er wegen Kram nicht sieht, werden schon beim Platzieren rot angezeigt, nicht erst wenn er steht."],en:["Lighthouse: the tiles it cannot see because of clutter are shown in red while you place it, not only once it stands."]},{v:"0.24.0",d:"2026-12-16",de:["Neues Startfenster: oben \u201ESpielen\u201C (Weiter, Neuer Durchlauf, T\xE4gliches Zimmer) mit kurzer Erkl\xE4rung je Knopf, darunter \u201EMehr\u201C, die Anleitung zum Aufklappen.","Die Liste oben links ist in kleine Bl\xF6cke geteilt (Welle, Handy-Buffs, Nacht). Am Handy l\xE4uft immer einer durch, Antippen springt weiter.","\xDCberall hei\xDFt es jetzt \u201ELichter\u201C statt \u201ET\xFCrme\u201C.","Das Kaufmen\xFC leuchtet am Anfang deutlich kr\xE4ftiger."],en:["New start window: \u201CPlay\u201D at the top (Continue, New run, Daily room) with a short note on each button, \u201CMore\u201D below, and the how-to as a fold-out.","The list at the top left is split into small blocks (wave, phone buffs, night). On phones one at a time rotates through, tap to skip.","Everything now says \u201Clights\u201D instead of \u201Ctowers\u201D.","The shop glows much more strongly at the start."]},{v:"0.23.0",d:"2026-12-16",de:["Erste Schritte: Beim Start eines Durchlaufs wartet die erste Welle, bis du auf den gro\xDFen Knopf in der Mitte dr\xFCckst, auch mit \u201EAuto\u201C.","Kurze Hinweise beim allerersten Spiel: wie man Lichter aufstellt, die Welle startet und Lichter aufwertet. Das Kaufmen\xFC leuchtet, bis dein erstes Licht steht.","Neu im Men\xFC: diese Neuigkeiten."],en:["First steps: at the start of a run the first wave waits until you press the big button in the middle, even with \u201CAuto\u201D.","Short tips in your very first game: how to place lights, start the wave and upgrade lights. The shop glows until your first light stands.","New in the menu: these news."]},{v:"0.22.1",d:"2026-12-16",de:["Behoben: Das Spiel hing sich beim Aufwerten mancher neuer Lichter (z. B. Lavalampe) auf Stufe II auf.","Talismane: Du kannst nach einer Nacht frei umw\xE4hlen. Es z\xE4hlt der, der beim Start der n\xE4chsten Nacht ausgew\xE4hlt ist."],en:["Fixed: the game froze when upgrading some new lights (e.g. Lava Lamp) to level II.","Charms: after a night you can switch freely. The one selected when the next night starts counts."]},{v:"0.22.0",d:"2026-12-16",de:["Live-Bestenliste: Gib beim Start einen Namen ein und dein Run steht sofort in der Liste, nach jeder Welle aktualisiert. Laufende Runs tragen \u201E\u25CF live\u201C.","Die Bestenliste l\xE4sst sich nach Schwierigkeit filtern, \u201EAlle\u201C bleibt die Standardansicht."],en:["Live leaderboard: enter a name at the start and your run shows up right away, updated after every wave. Running runs carry \u201C\u25CF live\u201D.","The leaderboard can be filtered by difficulty, \u201CAll\u201D stays the default view."]},{v:"0.21.0",d:"2026-12-16",de:["Am Handy ist das Kaufmen\xFC ein Fach zum Ausklappen.","Am Handy pausiert das Spiel, w\xE4hrend du baust. Das l\xE4sst sich im Fach mit \u201E\u23F8 beim Bauen\u201C abschalten."],en:["On phones the shop is a drawer you can pull open.","On phones the game pauses while you build. Turn it off in the drawer with \u201C\u23F8 while building\u201D."]},{v:"0.20.1 \u2013 0.20.4",d:"2026-12-16",de:["Kaufmen\xFC immer offen, mit Kategorien und einem Schalter f\xFCr die Beschreibungen.","Der Auto-Knopf ist dunkel, sein Ring zeigt gut sichtbar, wann die n\xE4chste Welle kommt.","Behoben: Liste der Lichter am iPhone wieder wischbar, Kamera springt nicht mehr beim Umschalten der Texte."],en:["The shop is always open, with categories and a switch for descriptions.","The Auto button is dark, and its ring clearly shows when the next wave comes.","Fixed: the list of lights scrolls again on iPhone, and the camera no longer jumps when toggling texts."]},{v:"0.20.0",d:"2026-12-16",de:["Acht neue Lichter: Kerze, Spieluhr, Lavalampe (legt Wachsblasen als Minen auf den Weg), Sternenprojektor, Kuscheltier, Wecker, Traumf\xE4nger und W\xE4rme-Drohne.","Der Talisman \u201ESpieluhr\u201C hei\xDFt jetzt \u201ESch\xE4fchen z\xE4hlen\u201C."],en:["Eight new lights: Candle, Music Box, Lava Lamp (lays wax bubbles as mines on the path), Star Projector, Teddy Bear, Alarm Clock, Dreamcatcher and Warm Drone.","The charm \u201CMusic Box\u201D is now called \u201CCounting Sheep\u201D."]},{v:"0.19.0",d:"2026-12-16",de:["Einfache Grafik im Men\xFC f\xFCr schw\xE4chere Ger\xE4te, und das Spiel l\xE4uft insgesamt fl\xFCssiger.","Das Kaufmen\xFC sitzt rechts, sortiert nach Kategorien.","Die Liste oben links (Welle, Buffs, Preise) erscheint kurz zum Start und l\xE4sst sich ein- und anheften.","Der Auto-Knopf zeigt mit einem Ring, wann die n\xE4chste Welle startet."],en:["Simple graphics in the menu for weaker devices, and the game runs smoother overall.","The shop sits on the right, sorted by category.","The list at the top left (wave, buffs, prices) shows briefly at the start and can be toggled and pinned.","The Auto button shows with a ring when the next wave starts."]},{v:"0.18.0 \u2013 0.18.2",d:"2026-12-16",de:["Jede Nacht k\xF6nnen Geister st\xE4rker, schneller oder gef\xE4hrlicher sein. Das steht unter der Wellenliste.","Kram auf dem Boden versperrt dem Leuchtturm die Sicht, verdeckte Felder werden rot.","Auf Hart und Nightmare ist manchmal ein Licht f\xFCr die Nacht gesperrt. Es bleibt aber immer schaffbar."],en:["Each night ghosts may be stronger, faster or more dangerous. It is shown under the wave list.","Clutter on the floor blocks the Lighthouse\u2019s view, hidden tiles turn red.","On Hard and Nightmare a light is sometimes locked for the night. It always stays beatable."]},{v:"0.17.0 \u2013 0.17.2",d:"2026-12-16",de:["Besondere Felder ab Nacht 5 machen Lichter darauf st\xE4rker oder schw\xE4cher.","Neues Licht Leuchtturm, der fast das ganze Zimmer sieht, und neuer Geist Gedankensprung, der direkt zum Bett fliegt.","Einstellungen \xF6ffnen sich als Fenster, Preise der Lichter bleiben sichtbar."],en:["Special tiles from night 5 make lights on them stronger or weaker.","New light Lighthouse, which sees almost the whole room, and new ghost Leap of Thought, which flies straight to the bed.","Settings open as a window, light prices of the night stay visible."]},{v:"0.16.0 \u2013 0.16.1",d:"2026-12-15",de:["Schwierigkeitsstufen Einfach, Normal, Hart und Nightmare. Die Stufe steht auch in der Bestenliste.","Das Men\xFC pausiert das Spiel."],en:["Difficulty levels Easy, Normal, Hard and Nightmare. The level is also shown on the leaderboard.","The menu pauses the game."]},{v:"0.15.0 \u2013 0.15.4",d:"2026-12-15",de:["Die Wellen passen sich an: L\xE4uft es gut, kommen mehr Geister. Zus\xE4tzliche Geister geben keinen Mut.","Talismane, die du schon hast, kommen seltener und wirken gestapelt schw\xE4cher.","Upgrade-Wege haben jetzt Namen statt A und B.","Nach einem Update meldet das Spiel, dass es eine neue Version gibt."],en:["Waves adapt: if things go well, more ghosts come. Extra ghosts give no courage.","Charms you already have show up less often and stack weaker.","Upgrade paths now have names instead of A and B.","After an update the game tells you a new version is available."]},{v:"0.14.0",d:"2026-12-15",de:["F\xFCnf Arten von Handys mit Effekten auf Zeit. Was ein Handy tut, siehst du erst, wenn es klingelt."],en:["Five kinds of phones with timed effects. You only see what a phone does once it rings."]},{v:"0.13.0",d:"2026-12-15",de:["Neuer Look f\xFCrs Zimmer: Dielen, Teppiche und W\xE4nde, die zur Kamera hin niedriger werden."],en:["New room look: floorboards, rugs and walls that get lower toward the camera."]},{v:"\u2264 0.12",d:"2026-12-15",de:["Spielstand-Code, um im anderen Browser weiterzuspielen.","Lichtschalter, Kram wegr\xE4umen, Handys, Wetter, Angebote zwischen den Wellen, guter Gedanke, Talismane, Herzschlag bei wenig Ruhe, t\xE4gliches Zimmer und Errungenschaften.","Deutsch, Englisch, Spanisch und Franz\xF6sisch.","Bestenliste, Handy-Oberfl\xE4che, Nacht 15 als gro\xDFes Finale mit optionalem Endlosmodus.","Sechs Lichter mit drei Schadensarten und Upgrade-Wegen, Geister mit Spezialf\xE4higkeiten und Resistenzen.","Die erste spielbare Version von Nachtlicht."],en:["Save code to keep playing in another browser.","Light switch, clearing clutter, phones, weather, offers between waves, good thought, charms, heartbeat at low calm, daily room and achievements.","German, English, Spanish and French.","Leaderboard, phone layout, night 15 as the big finale with optional endless mode.","Six lights with three damage types and upgrade paths, ghosts with special abilities and resistances.","The first playable version of Nachtlicht."]}],jr=gu[0].v;var D=n=>document.getElementById(n),$u="nachtlicht-v1",Pm={};try{Pm=JSON.parse(localStorage.getItem($u)||"{}")}catch{}var L=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},Pm);du(L.lang||$p());var rt=()=>{try{localStorage.setItem($u,JSON.stringify(L))}catch{}Lm()},sm=0,ja="",Kb=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function Lm(n){!L.cloud||!gi()||(clearTimeout(sm),sm=setTimeout(async()=>{try{await nm(L.cloud,L),ja=Kb()}catch{ja=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=ja?E("codeSynced",{t:ja}):E("lbUnreachable"))},n?50:3e3))}var qu=matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=new Hr({antialias:!L.low,powerPreference:"high-performance"});Mt.setPixelRatio(L.low?1:Math.min(2,devicePixelRatio));Mt.outputColorSpace=$t;Mt.shadowMap.enabled=!L.low;Mt.shadowMap.type=Gs;Mt.shadowMap.autoUpdate=!1;var Qr=!0,vu=0,am="";Mt.domElement.id="view";document.body.prepend(Mt.domElement);var Mi=new Sa;Mi.background=new qe(527126);Mi.fog=new mr(527126,18,42);var bn=new dn(45,1,.1,200),Kn=new hc(bn,Mt.domElement);Kn.enableDamping=!0;Kn.maxPolarAngle=1.25;Kn.minDistance=6;Kn.maxDistance=40;Kn.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var Pu=new Ca(6978761,1182748,.9),Lu=new Rr(2236996,.6);Mi.add(Pu,Lu);var Ls=new Ra(11188479,1.6);Ls.castShadow=!0;Ls.shadow.mapSize.set(2048,2048);Ls.shadow.bias=-8e-4;Mi.add(Ls,Ls.target);var Oi=matchMedia("(pointer: coarse)").matches,Xu=()=>innerWidth<=760||innerHeight<=500;function Yu(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Mt.setSize(n,e),bn.aspect=n/e,bn.updateProjectionMatrix(),jm(),typeof b<"u"&&b&&Im()}function Im(){let n=b.level,e=bn.aspect*(1-Ym()/innerWidth),t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,a=ui.degToRad(bn.fov/2),r=Math.atan(Math.tan(a)*e),o=Math.max(i/2/Math.tan(r),s/2*.9/Math.tan(a))+s*(t?.1:.25);Xu()&&(o*=t?1:innerHeight<=500?1.25:1.12);let c=t?new U(.62,.78,0):new U(0,.8,.6);Kn.target.set(t?.4:0,0,t?0:.5),bn.position.copy(Kn.target).addScaledVector(c.normalize(),o),Kn.maxDistance=Math.max(40,o*1.6);let l=b.weather==="nebel"?.62:1;Mi.fog.near=o*.7*l,Mi.fog.far=o*1.9*l,Kn.update()}addEventListener("resize",Yu);Yu();var Dm=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new xs(n);return i.colorSpace=$t,i})(),bi=(n,e=.5)=>new Ie({map:Dm,color:n,transparent:!0,opacity:e,blending:Gt,depthWrite:!1}),Dt=new oi(1,1),Le=(n,e={})=>new nn({color:n,roughness:.85,metalness:.05,...e}),b=null,Ze=null,ju=0,Zu=0,Is=1,De=!1,wt=null,We=null,zi=new Map,wi=new Map,ea=[],wc=new Map,no=new Map,Rs=null,yc=6,Ks=0,jn=null,Yn=null,Js=null,Ps=null,Bi=null,Iu="",_i=null,as=null,Fi=null,mt=0,at=(n,e,t=0)=>new U(n-ju,t,e-Zu);function Jb(){Ze&&(Mi.remove(Ze),Ze.traverse(p=>{p.geometry&&p.geometry!==Dt&&p.geometry.dispose()})),zi.clear(),wi.clear(),wc.clear(),no.clear(),ea.length=0,Ze=new ut,Mi.add(Ze);let n=b.level;ju=(n.W-1)/2,Zu=(n.H-1)/2;let e=qn(n.seed),t=new G(new Je(n.W+3,.2,n.H+3),Le(1317420));t.position.y=-.42,t.receiveShadow=!0,Ze.add(t);let i=[],s=[];for(let p=0;p<n.H;p++)for(let u=0;u<n.W;u++){let v=n.grid[p*n.W+u];(v===is||v===fi?i:s).push([u,p,v])}let a=new It,r=new Ri(new Je(1,.32,1),Le(3811874),i.length);i.forEach(([p,u],v)=>{a.position.copy(at(p,u,-.165)),a.updateMatrix(),r.setMatrixAt(v,a.matrix)}),r.receiveShadow=!0,Ze.add(r);let o=new G(new oi(n.W,n.H),new nn({map:Qb(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,Ze.add(o),tw(n,e);let c=new Ri(new Je(1,.12,1),Le(8023966,{emissive:2760517}),s.length);s.forEach(([p,u],v)=>{a.position.copy(at(p,u,-.3)),a.updateMatrix(),c.setMatrixAt(v,a.matrix),c.setColorAt(v,new qe(8023966).multiplyScalar(.9+e()*.15))}),c.receiveShadow=!0,Ze.add(c);let l=[8014684,4156794,9075274,4935546,6963007];for(let p=0;p<26;p++){let u=Math.floor(e()*4),v=u<2?-1.4+e()*(n.W+1.8):u===2?-1.5:n.W+.5,m=u>=2?-1.4+e()*(n.H+1.8):u===0?-1.5:n.H+.5,g=.12+e()*.3,x=new G(new Je(.3+e()*.5,g,.3+e()*.4),Le(l[p%5]));x.position.copy(at(v,m,-.32+g/2)),x.rotation.y=e()*3,x.castShadow=!0,Ze.add(x)}for(let p of n.clutter){let u=iw(p);u.position.copy(at(p.x,p.y,0)),u.rotation.y=p.rot,u.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),Ze.add(u),wc.set(p.x+","+p.y,u)}if(Rs=null,b.weather==="regen"&&!qu){let u=new Float32Array(2100);for(let m=0;m<700;m++)u[m*3]=(e()-.5)*(n.W+4),u[m*3+1]=e()*9,u[m*3+2]=(e()-.5)*(n.H+4);let v=new qt;v.setAttribute("position",new dt(u,3)),Rs=new br(v,new Ea({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),Rs.visible=!L.low,Ze.add(Rs)}Ls.intensity=b.weather==="vollmond"?2.6:b.weather==="nebel"?1.1:1.6,n.spawns.forEach(([p,u])=>{let v=new ut,m=new G(new Je(.9,1.5,.55),Le(2760752));m.position.y=.45,m.castShadow=!0,v.add(m);let g=new G(new Je(.06,1.2,.58),new Ie({color:11832575}));g.position.y=.45,v.add(g);let x=new G(Dt,bi(10185727,.9));x.rotation.x=-Math.PI/2,x.scale.setScalar(2.2),x.position.y=-.22,v.add(x),v.position.copy(at(p,u,0)),p===0?v.rotation.y=Math.PI/2:u===0?v.rotation.y=0:v.rotation.y=Math.PI,p===0?v.position.x-=.2:u===0?v.position.z-=.2:v.position.z+=.2,Ze.add(v)});{let[p,u]=n.goal,v=new ut,m=new G(new Je(1.5,.3,1.1),Le(7231041));m.position.y=-.05;let g=new G(new Je(1.4,.2,1),Le(14673130));g.position.y=.2;let x=new G(new Je(.95,.24,1.04),Le(4026024));x.position.set(-.25,.24,0);let S=new G(new Je(.32,.14,.75),Le(16184042));S.position.set(.5,.36,0);let M=new G(new Je(.12,.8,1.1),Le(7231041));M.position.set(.74,.25,0);let R=new G(new Ge(.13,16,12),Le(11565642));R.position.set(.2,.42,.25);for(let y of[m,g,x,S,M,R])y.castShadow=!0,y.receiveShadow=!0,v.add(y);let A=new G(Dt,bi(16765578,.55));A.rotation.x=-Math.PI/2,A.scale.setScalar(3.2),A.position.y=-.22,v.add(A),v.position.copy(at(p,u,0)),v.position.x+=.35,Ze.add(v),Fi={g:v,glow:A,shake:0}}let h=n.routes.length*6;jn=new Ri(new Ge(.06,8,6),new Ie({color:13150463,transparent:!0,opacity:.8}),h),jn.userData.items=[],n.routes.forEach(p=>{for(let u=0;u<6;u++)jn.userData.items.push({ro:p,d:u/6*p.len})}),jn.visible=!L.low,Ze.add(jn),Yn=new G(Dt,new Ie({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),Yn.rotation.x=-Math.PI/2,Yn.scale.setScalar(.96),Yn.visible=!1,Ze.add(Yn),Js=new G(new Mn(.96,1,64),new Ie({color:16777215,transparent:!0,opacity:.45,side:ft,depthWrite:!1})),Js.rotation.x=-Math.PI/2,Js.visible=!1,Ze.add(Js),Ps=new Ri(new oi(.92,.92),new Ie({color:16759178,transparent:!0,opacity:.3,depthWrite:!1,side:ft}),8),Ps.visible=!1,Ps.renderOrder=2,Ze.add(Ps),Bi=new Ri(new oi(.98,.98),new Ie({color:16765562,transparent:!0,opacity:.18,depthWrite:!1,side:ft}),400),Bi.count=0,Bi.visible=!1,Bi.renderOrder=1,Ze.add(Bi),Iu="",_i=new G(new Mn(.94,1,64),new Ie({color:8188064,transparent:!0,opacity:.7,side:ft,depthWrite:!1})),_i.rotation.x=-Math.PI/2,_i.visible=!1,Ze.add(_i),as=new G(new Qi(1,64),new Ie({color:8188064,transparent:!0,opacity:.08,side:ft,depthWrite:!1})),as.rotation.x=-Math.PI/2,as.visible=!1,Ze.add(as);let f=Math.max(n.W,n.H*1.4);Im(),Ls.position.set(-n.W*.4,14,-n.H*.6);let d=Ls.shadow.camera;d.left=-f,d.right=f,d.top=f,d.bottom=-f,d.near=1,d.far=50,d.updateProjectionMatrix()}var rm=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function Qb(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),a=64/3;for(let c=0;c<i.height;c+=a){let l=-e()*64*3;for(;l<i.width;){let h=64*(2+e()*3),f=30+e()*10,d=22+e()*8;s.fillStyle=`hsl(${d},${32+e()*10}%,${f}%)`,s.fillRect(l,c,h,a),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let p=0;p<3;p++){let u=c+3+e()*(a-6);s.beginPath(),s.moveTo(l,u),s.bezierCurveTo(l+h*.3,u+2,l+h*.6,u-2,l+h,u+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(l,c,2,a),l+=h}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,c,i.width,1.5)}let r=2+Math.floor(e()*3);for(let c=0;c<r;c++){let l=(3+Math.floor(e()*4))*64,h=(2+Math.floor(e()*3))*64,f=Math.floor(e()*(n.W*64-l)),d=Math.floor(e()*(n.H*64-h)),[p,u]=rm[Math.floor(e()*rm.length)],v=Math.floor(e()*3),m=e()<.35;if(s.save(),s.beginPath(),m?s.ellipse(f+l/2,d+h/2,l/2,h/2,0,0,Math.PI*2):s.rect(f,d,l,h),s.clip(),s.fillStyle=p,s.fillRect(f,d,l,h),s.fillStyle=u,v===0)for(let g=0;g<l;g+=18)s.fillRect(f+g,d,6,h);else if(v===1)for(let g=d+14;g<d+h;g+=28)for(let x=f+14+g/28%2*14;x<f+l;x+=28)s.beginPath(),s.moveTo(x,g-8),s.lineTo(x+8,g),s.lineTo(x,g+8),s.lineTo(x-8,g),s.fill();else{s.globalAlpha=.5;for(let g=0;g<40;g++)s.beginPath(),s.arc(f+e()*l,d+e()*h,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=u,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),m?s.ellipse(f+l/2,d+h/2,l/2-10,h/2-10,0,0,Math.PI*2):s.rect(f+10,d+10,l-20,h-20),s.stroke(),s.globalAlpha=1;for(let g=0;g<l*h/60;g++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(f+e()*l,d+e()*h,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let c=0;c<=n.W;c++)s.beginPath(),s.moveTo(c*64,0),s.lineTo(c*64,i.height),s.stroke();for(let c=0;c<=n.H;c++)s.beginPath(),s.moveTo(0,c*64),s.lineTo(i.width,c*64),s.stroke();for(let c=0;c<n.H;c++)for(let l=0;l<n.W;l++){let h=n.grid[c*n.W+l];h!==is&&h!==fi&&s.clearRect(l*64,c*64,64,64)}let o=new xs(i);return o.colorSpace=$t,o.anisotropy=Math.min(8,Mt.capabilities.getMaxAnisotropy()),o}var Du=[],xc=2.8;function ew(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let a=0;a<256;a+=32)t.fillRect(a,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let a=16;a<256;a+=48)for(let r=21;r<256;r+=32)t.beginPath(),t.arc(r,a+r/32%2*24,4,0,Math.PI*2),t.fill();let s=new xs(e);return s.colorSpace=$t,s.wrapS=s.wrapT=1e3,s}function tw(n,e){Du=[];let t=ew(e),i=n.W+3,s=n.H+3,a=.18,r=[{n:new U(0,0,-1),len:i,pos:new U(0,0,-s/2),rot:0},{n:new U(0,0,1),len:i,pos:new U(0,0,s/2),rot:Math.PI},{n:new U(-1,0,0),len:s,pos:new U(-i/2,0,0),rot:Math.PI/2},{n:new U(1,0,0),len:s,pos:new U(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);r.forEach((c,l)=>{let h=new ut;h.position.copy(c.pos),h.position.y=-.32,h.rotation.y=c.rot;let f=t.clone();f.needsUpdate=!0,f.repeat.set(c.len/1.6,xc/1.6);let d=new nn({map:f,roughness:.95}),p=new G(new Je(c.len+a,xc,a),d);p.position.y=xc/2,p.receiveShadow=!0,h.add(p);let u=new G(new Je(c.len+a+.02,.22,a+.06),Le(14209216));u.position.y=.11,h.add(u);let v=new ut;if(h.add(v),l===o){let m=Math.min(2.6,c.len*.3),g=(e()-.5)*(c.len-m-2),x=new G(Dt,new Ie({color:b.weather==="gewitter"||b.weather==="regen"?2766160:3426170}));x.scale.set(m,1.3,1),x.position.set(g,1.6,a/2+.01),v.add(x);let S=new G(new Ge(.16,16,10),new Ie({color:16052440}));S.position.set(g+m*.25,1.85,a/2+.02),S.scale.z=.2,v.add(S);let M=new G(Dt,bi(11188479,.35));M.scale.set(m*1.8,2.4,1),M.position.set(g,1.6,a/2+.03),v.add(M);let R=Le(15262420);for(let[y,T,z,N]of[[m+.16,.08,0,.69],[m+.16,.12,0,-.69],[.08,1.4,-m/2-.04,0],[.08,1.4,m/2+.04,0],[.05,1.3,0,0]]){let B=new G(new Je(y,T,.08),R);B.position.set(g+z,1.6+N,a/2+.04),v.add(B)}let A=new G(new Je(m+.4,.06,.22),R);A.position.set(g,.9,a/2+.1),v.add(A)}else{let m=1+Math.floor(e()*2);for(let g=0;g<m;g++){let x=.5+e()*.6,S=.4+e()*.5,M=(e()-.5)*(c.len-3),R=new G(new Je(x+.1,S+.1,.05),Le(e()<.5?2759956:12560250));R.position.set(M,1.5+e()*.5,a/2+.025),v.add(R);let A=new G(Dt,Le(new qe().setHSL(e(),.35,.35)));A.scale.set(x,S,1),A.position.copy(R.position).setZ(a/2+.052),v.add(A)}}v.traverse(m=>{m.isMesh&&(m.castShadow=!1)}),Ze.add(h),Du.push({g:h,body:p,decor:v,n:c.n,h:1})})}function nw(n){let e=bn.position.clone().sub(Kn.target).setY(0).normalize();for(let t of Du){let s=t.n.dot(e)>.25?.12:1;Math.abs(s-t.h)<.002||(t.h+=(s-t.h)*Math.min(1,n*6),Qr=!0,t.body.scale.y=t.h,t.body.position.y=xc*t.h/2,t.decor.visible=t.h>.8)}}var om=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],ss=new Ge(.5,14,10);function iw(n){let e=new ut,t=s=>om[Math.floor(n.v*97+s*3)%om.length],i=(s,a,r,o,c,l,h,f,d=0,p=0)=>{let u=new G(s,Le(a));return u.scale.set(r,o,c),u.position.set(l,h,f),u.rotation.set(0,d,p),e.add(u),u};if(n.kind==="socken"){for(let[a,r,o,c]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let l=new ut;l.position.set(r,0,o),l.rotation.y=c,e.add(l);let h=new G(new nt(.07,.07,.34,10),Le(t(a)));h.rotation.z=Math.PI/2,h.position.y=.07,l.add(h);let f=new G(new nt(.075,.075,.18,10),Le(t(a)));f.position.set(.2,.07,.07),f.rotation.x=Math.PI/2,l.add(f);let d=new G(new Ge(.078,10,8),Le(5917242));d.position.set(.2,.07,.16),l.add(d)}let s=new G(ss,new Ie({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(ss,t(0),.85,.32,.7,0,.12,0),i(ss,t(1),.55,.26,.5,.12,.26,-.08,.6),i(ss,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new Je(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(ss,14673130,.95,.28,.85,0,.1,0),i(ss,4026024,.7,.3,.6,-.08,.2,.05,.8),i(ss,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new G(new nt(.36,.3,.42,16,1,!0),Le(11569754,{side:ft}));s.position.y=.21,e.add(s),i(new nt(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(ss,t(0),.62,.35,.62,0,.42,0),i(ss,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new Je(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,a,r,o,c]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let l=new ut;l.position.set(a,0,r),l.rotation.set(0,o,0),e.add(l);let h=new ut;h.rotation.x=c*.9,l.add(h);let f=new G(new Je(.16,.04,.4),Le(15658734));f.position.y=.04,h.add(f);let d=new G(new Je(.15,.12,.3),Le(t(s+1)));d.position.set(0,.11,-.04),h.add(d)}return e}var lm=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Re(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Re(.52,.2),new Re(.56,0));let e=new Tr(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let a=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(a*7)*.08)}}return e.computeVertexNormals(),e})(),cm=new Ge(.075,10,8),sw=new Ge(.06,10,8);function Nm(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,a=Le(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),r=(u,v=0,m=0,g=0,x=t)=>{let S=new G(u,a);return S.position.set(v,m,g),x.add(S),S},o=new Ie({color:1118488}),c=(u,v,m,g,x=1118488,S=t)=>{let M=x===1118488?o:new Ie({color:x});for(let R of[-1,1]){let A=new G(cm,M);A.position.set(u,v,R*m),A.scale.set(.6*g,1.3*g,g),S.add(A)}},l=(u,v=0,m=.45)=>{let g=new G(Dt,new Ie({map:Dm,color:v,transparent:!0,opacity:m,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.scale.setScalar(u),g.position.y=.02,g},h,f=null,d=null,p=.12;if(n==="fluester"){h=r(new Ge(.34,18,14),.1,.55,0);let u=new G(new ri(.3,.95,16),a);u.rotation.z=Math.PI/2,u.position.set(-.45,.55,0),t.add(u),c(.38,.6,.1,.7),p=.25,f=(v,m)=>{v.g.position.z=Math.sin(v.phase*3)*.14,u.scale.set(1+Math.sin(v.phase*6)*.15,1,1),u.rotation.y=Math.sin(v.phase*3)*.4}}else if(n==="zweifel"){let u=new ut,v=new ut;t.add(u,v),h=r(new Ge(.34,18,14),0,.5,0,u),r(new Ge(.34,18,14),0,.5,0,v);for(let[m,g]of[[u,-1],[v,1]]){let x=new G(cm,o);x.position.set(.3,.6,g*.05),x.scale.set(.8,1.6,1.2),m.add(x);let S=new G(new Je(.03,.03,.16),o);S.position.set(.32,.76,g*.04),S.rotation.x=g*.5,m.add(S)}f=m=>{let g=.17+Math.sin(m.phase*1.3)*.07;u.position.set(0,Math.sin(m.phase)*.06,-g),v.position.set(0,-Math.sin(m.phase)*.06,g),u.rotation.x=-.15,v.rotation.x=.15}}else if(n==="schatten"){let u=new ut;u.rotation.z=-.18,t.add(u),h=r(new nt(.16,.34,1.25,14),0,.62,0,u),r(new Ge(.2,14,12),.05,1.38,0,u);let v=[];for(let m of[-1,1]){let g=new ut;g.position.set(.02,1.15,m*.22),u.add(g);let x=new G(new nt(.035,.05,.95,8),a);x.position.y=-.47,g.add(x),v.push(g)}c(.2,1.42,.08,.6,13081599,u),t.add(l(1.6,0,.6)),p=0,f=m=>{m.g.position.y=0,v.forEach((g,x)=>{g.rotation.z=Math.sin(m.phase*1.2+x*Math.PI)*.35+.2}),u.rotation.x=Math.sin(m.phase*.6)*.06}}else if(n==="wolke"){h=r(new Ge(.42,16,12),0,.95,0);for(let[x,S,M,R]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])r(new Ge(R,14,10),x,S,M);c(.4,1,.13,.9);let u=new G(new Je(.03,.03,.18),o);u.position.set(.42,1.16,.12),u.rotation.x=.4,t.add(u);let v=u.clone();v.position.z=-.12,v.rotation.x=-.4,t.add(v);let m=new Ie({color:10471679,transparent:!0,opacity:.8}),g=[];for(let x=0;x<9;x++){let S=new G(new nt(.015,.015,.14,4),m);S.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(S),g.push(S)}p=.35,f=(x,S)=>{for(let M of g)M.position.y-=S*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let u=new ut;u.position.y=.45,t.add(u),h=r(new Ge(.36,18,14),0,0,0,u);let v=new ri(.08,.36,6);for(let m=0;m<26;m++){let g=1-m/25*2,x=Math.sqrt(1-g*g),S=m*2.39996,M=new U(Math.cos(S)*x,g,Math.sin(S)*x),R=new G(v,a);R.position.copy(M.clone().multiplyScalar(.42)),R.quaternion.setFromUnitVectors(new U(0,1,0),M),u.add(R)}c(.34,.5,.11,.7),p=.02,f=(m,g,x)=>{u.rotation.z-=g*x.speed*(1-x.slow)*2.6*(x.stun>0?0:1),m.g.position.y=Math.abs(Math.sin(m.phase*2))*.05}}else if(n==="schleife"){let u=new ut;u.position.y=.55,t.add(u),h=r(new Wn(.36,.13,12,32),0,0,0,u);for(let g=0;g<4;g++){let x=new G(new Ge(.07,8,6),a),S=g/4*Math.PI*2;x.position.set(Math.cos(S)*.36,Math.sin(S)*.36,.13),u.add(x)}let v=new G(new Ge(.17,14,12),new Ie({color:16056312}));v.position.y=.55,t.add(v);let m=new G(new Ge(.08,10,8),o);m.position.set(.13,.55,0),t.add(m),d=new G(new Wn(.42,.03,8,32),new Ie({color:8380592,transparent:!0,opacity:.8})),d.rotation.x=Math.PI/2,d.position.y=1.15,t.add(d),p=.05,f=(g,x,S)=>{u.rotation.z-=x*3*(S.stun>0?0:1),m.position.z=Math.sin(g.phase*.7)*.06}}else if(n==="verdraengt"){let u=new nt(.22,.42,1,20,6,!0),v=u.attributes.position;for(let m=0;m<v.count;m++){let g=v.getY(m);if(g<-.3){let x=Math.atan2(v.getZ(m),v.getX(m));v.setY(m,g+Math.sin(x*5)*.08)}}u.computeVertexNormals(),a.side=ft,h=r(u,0,.6,0),r(new Ge(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),c(.2,.95,.08,.8),f=m=>{h.scale.set(1+Math.sin(m.phase*2)*.06,1,1+Math.cos(m.phase*2)*.06),m.g.rotation.x=Math.sin(m.phase*.8)*.1}}else if(e.boss){h=r(lm),c(.42,.68,.17,1.2,16724804);let u=new G(new Je(.05,.08,.36),new Ie({color:16724804}));u.position.set(.47,.42,0),t.add(u);for(let m of[-1,1]){let g=new G(new ri(.08,.34,8),Le(2228232));g.position.set(0,1.1,m*.24),g.rotation.x=m*.5,t.add(g)}let v=[];for(let m=0;m<6;m++){let g=m/6*Math.PI*2,x=new ut;x.position.set(Math.cos(g)*.4,.05,Math.sin(g)*.4),t.add(x);let S=new G(new ri(.07,.9,8),a);S.rotation.x=Math.PI,S.position.y=-.2,x.add(S),v.push([x,g])}t.add(l(2.6,16719936,.5)),p=.3,f=m=>{v.forEach(([g,x],S)=>{g.rotation.set(Math.sin(m.phase+S)*.4*Math.cos(x),0,Math.sin(m.phase+S)*.4*Math.sin(x))})}}else if(n==="flug"){h=r(new Ge(.32,16,12),0,.5,0),c(.3,.56,.1,.7);let u=new Ie({color:e.color,transparent:!0,opacity:.55,side:ft,depthWrite:!1}),v=[];for(let m of[-1,1]){let g=new G(new Qi(.42,3),u);g.position.set(-.05,.6,m*.22),g.rotation.x=Math.PI/2,g.userData.s=m,t.add(g),v.push(g)}t.add(l(1.2,0,.3)),p=.9,f=m=>{for(let g of v)g.rotation.x=Math.PI/2+g.userData.s*Math.sin(m.phase*9)*.7}}else if(n==="gold"){h=r(new Ge(.42,18,14),0,.5,0),c(.36,.58,.12,.8),d=new ut,d.position.y=.5,t.add(d);for(let u=0;u<4;u++){let v=new G(Dt,bi(16773792,.9)),m=u/4*Math.PI*2;v.position.set(Math.cos(m)*.62,Math.sin(m)*.62,0),v.scale.setScalar(.35),d.add(v)}t.add(l(2.2,16767050,.6)),f=u=>{u.g.rotation.y+=.02}}else{h=r(lm),c(.42,.68,.15,1);let u=new G(sw,o);u.position.set(.44,.46,0),u.scale.set(.5,1.4,.9),t.add(u),f=v=>{v.g.rotation.x=Math.sin(v.phase*.5)*.14}}return h.userData.glow=i,{body:h,anim:f,extra:d,opacity:s,hover:p}}function aw(n){let e=Ce[n.type],t=new ut,i=Nm(n.type,e,t),s=i.body,a=i.extra||null;t.scale.setScalar(e.size*2);let r=new ut,o=new G(Dt,new Ie({color:0,transparent:!0,opacity:.6,depthTest:!1})),c=new G(Dt,new Ie({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),c.scale.set(.68,.06,1),c.position.z=.001,o.renderOrder=10,c.renderOrder=11,r.add(o,c);let l=null,h=null;n.shieldMax&&(l=new G(Dt,new Ie({color:0,transparent:!0,opacity:.6,depthTest:!1})),h=new G(Dt,new Ie({color:7325951,transparent:!0,depthTest:!1})),l.scale.set(.7,.06,1),l.position.y=.075,h.scale.set(.68,.04,1),h.position.set(0,.075,.001),l.renderOrder=10,h.renderOrder=11,r.add(l,h));let f=new ut;f.add(t,r);let d=null;n.shieldMax&&(d=new G(new Ge(.75,20,14),new Ie({color:10475775,transparent:!0,opacity:.25,blending:Gt,depthWrite:!1})),d.position.y=.55,t.add(d));let p=new G(new Mn(.32,.4,24),new Ie({color:13215999,transparent:!0,opacity:.8,side:ft,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.03,p.visible=!1,f.add(p);let u=new G(new Mn(.42,.56,28),new Ie({color:16777215,transparent:!0,opacity:.8,side:ft,depthWrite:!1,blending:Gt}));u.rotation.x=-Math.PI/2,u.position.y=.04,u.visible=!1,f.add(u);let v=new G(Dt,new Ie({color:Ht.call.color,transparent:!0,depthTest:!1}));v.scale.set(.68,.04,1),v.position.set(0,-.07,.002),v.renderOrder=12,v.visible=!1,r.add(v),Ze.add(f);let m={root:f,g:t,body:s,bar:r,bg:o,fg:c,sbg:l,sfg:h,shield:d,mark:p,aura:u,tfg:v,extra:a,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:at(n.x,n.y)};return f.position.copy(at(n.x,n.y)),zi.set(n.id,m),m}var rw=new Mn(.4,.5,40);function Ku(n){let e=it[n.type],t=new ut,i=new G(new nt(.36,.42,.22,20),Le(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new nn({color:e.color,emissive:e.color,emissiveIntensity:1.4}),a=new ut;if(t.add(a),n.type==="nachtlicht"){let f=new G(new nt(.05,.07,.5,10),Le(12169894));f.position.y=.45,t.add(f);let d=new G(new Ge(.18,18,14),s);d.position.y=.78,a.add(d);let p=new G(new nt(.12,.24,.18,16,1,!0),Le(15852488,{side:ft}));p.position.y=.92,a.add(p)}else if(n.type==="atem"){let f=new G(new Ge(.22,20,16),new nn({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));f.position.y=.6,a.add(f);let d=new G(new Wn(.32,.03,8,32),s);d.position.y=.6,d.rotation.x=Math.PI/2,a.add(d),a.userData.orb=f}else if(n.type==="kette"){let f=new G(new nt(.04,.05,.9,8),Le(7231041));f.position.y=.6,t.add(f);let d=[16751317,16765562,9430015,10944410,13215999];for(let p=0;p<10;p++){let u=p/10*Math.PI*2,v=.35+p/10*.65,m=new G(new Ge(.06,8,6),new nn({color:d[p%5],emissive:d[p%5],emissiveIntensity:1.5}));m.position.set(Math.cos(u)*.2,v,Math.sin(u)*.2),a.add(m)}}else if(n.type==="lampe"){let f=new G(new nt(.06,.06,.35,8),Le(5593710));f.position.y=.38,t.add(f),a.position.y=.6;let d=new G(new nt(.09,.09,.5,14),Le(2830143,{metalness:.5,roughness:.4}));d.rotation.z=Math.PI/2,a.add(d);let p=new G(new nt(.16,.1,.14,16),Le(2830143,{metalness:.5}));p.rotation.z=-Math.PI/2,p.position.x=.3,a.add(p);let u=new G(new nt(.14,.14,.02,16),s);u.rotation.z=Math.PI/2,u.position.x=.38,a.add(u)}else if(n.type==="waerme"){let f=new G(new Je(.42,.5,.2),Le(13784378,{roughness:.6}));f.position.y=.5,a.add(f);let d=new G(new nt(.07,.09,.12,12),Le(13784378));d.position.y=.8,a.add(d);let p=new G(new nt(.08,.08,.08,12),Le(3355443));p.position.y=.89,a.add(p);let u=new G(new Ge(.08,12,10),s);u.position.set(0,.5,.11),u.scale.z=.4,a.add(u)}else if(n.type==="leuchtturm"){for(let u=0;u<4;u++){let v=new G(new nt(.2-u*.025,.23-u*.025,.24,16),Le(u%2?15920351:13125706));v.position.y=.32+u*.24,v.castShadow=!0,t.add(v)}a.position.y=1.32;let f=new G(new Ge(.12,14,10),s);a.add(f);let d=new G(new ri(.16,.18,14),Le(2830143));d.position.y=.16,a.add(d);let p=new G(Dt,bi(e.color,.5));p.rotation.x=-Math.PI/2,p.scale.set(1.6,.35,1),p.position.x=.8,a.add(p)}else if(n.type==="tagebuch"){a.position.y=.55;let f=new G(new Je(.46,.08,.36),Le(5914490));a.add(f);let d=new G(new Je(.42,.09,.32),Le(15920351));d.position.y=.02,a.add(d);let p=new G(new Je(.06,.06,.06),s);p.position.set(.24,.02,0),a.add(p);let u=new G(new Wn(.14,.02,8,24),s);u.position.y=.3,a.add(u),a.rotation.z=.2}else if(n.type==="spieluhr"){let f=new G(new Je(.42,.26,.32),Le(9067066));f.position.y=.35,t.add(f);let d=new G(new Je(.44,.04,.34),Le(11565642));d.position.y=.5,t.add(d);let p=new G(new Wn(.06,.015,6,14),Le(14205056,{metalness:.6}));p.position.set(.24,.35,0),p.rotation.y=Math.PI/2,t.add(p),a.position.y=.68;let u=new G(new nt(.015,.015,.2,6),Le(14205056));a.add(u);let v=new G(new Wn(.11,.045,8,20,Math.PI*1.3),s);v.position.set(.12,.1,0),v.rotation.z=.6,a.add(v);let m=new G(new Ge(.04,8,6),s);m.position.set(-.13,.12,0),a.add(m)}else if(n.type==="kerze"){let f=new G(new nt(.2,.22,.04,18),Le(13222580,{metalness:.4}));f.position.y=.24,t.add(f);let d=new G(new nt(.1,.1,.42,16),Le(15918799));d.position.y=.47,t.add(d),a.position.y=.74;let p=new G(new Ge(.07,12,10),s);p.scale.set(.8,1.6,.8),a.add(p);let u=new G(Dt,bi(e.color,.8));u.scale.setScalar(.6),a.add(u),a.userData.halo=u,a.userData.flame=p}else if(n.type==="lavalampe"){let f=new G(new nt(.12,.2,.2,16),Le(6975366,{metalness:.5}));f.position.y=.32,t.add(f);let d=new G(new nt(.09,.14,.5,16),new nn({color:6950960,emissive:5900836,emissiveIntensity:.6,transparent:!0,opacity:.75}));d.position.y=.67,t.add(d);let p=new G(new nt(.06,.09,.1,14),Le(6975366,{metalness:.5}));p.position.y=.97,t.add(p),a.position.y=.6;for(let u=0;u<3;u++){let v=new G(new Ge(.05+u*.012,10,8),s);v.position.y=u*.12,a.add(v)}}else if(n.type==="projektor"){a.position.y=.55;let f=new G(new Ge(.22,16,12),new nn({color:1712192,emissive:e.color,emissiveIntensity:.25,roughness:.4}));a.add(f);for(let d=0;d<12;d++){let p=d/12*Math.PI*2,u=(d%3-1)*.5,v=new G(new Ge(.025,6,5),s);v.position.set(Math.cos(p)*Math.cos(u)*.22,Math.sin(u)*.22,Math.sin(p)*Math.cos(u)*.22),a.add(v)}}else if(n.type==="kuscheltier"){let f=Le(11565650),d=Le(14727312),p=new G(new Ge(.2,16,12),f);p.position.y=.38,p.scale.y=1.1,t.add(p);let u=new G(new Ge(.13,12,10),d);u.position.set(0,.36,.1),u.scale.z=.5,t.add(u),a.position.y=.66;let v=new G(new Ge(.15,16,12),f);a.add(v);for(let x of[-.11,.11]){let S=new G(new Ge(.06,10,8),f);S.position.set(x,.12,0),a.add(S)}let m=new G(new Ge(.06,10,8),d);m.position.set(0,-.03,.13),a.add(m);let g=new G(new Ge(.04,8,6),new nn({color:16743066,emissive:16743066,emissiveIntensity:1}));g.position.set(0,.42,.19),t.add(g)}else if(n.type==="wecker"){a.position.y=.55;let f=new G(new nt(.22,.22,.12,20),Le(14173756));f.rotation.x=Math.PI/2,a.add(f);let d=new G(new Qi(.18,20),new Ie({color:16774360}));d.position.z=.062,a.add(d);for(let u of[-.13,.13]){let v=new G(new Ge(.09,12,8,0,Math.PI*2,0,Math.PI/2),s);v.position.set(u,.2,0),v.rotation.z=-u*2.5,a.add(v)}let p=new G(new Je(.02,.13,.01),new Ie({color:2236962}));p.position.set(0,.05,.07),a.add(p);for(let u of[-.14,.14]){let v=new G(new nt(.02,.02,.2,6),Le(3355443));v.position.set(u,.33,0),t.add(v)}a.userData.hand=p}else if(n.type==="traumfaenger"){let f=new G(new nt(.03,.04,.7,8),Le(9071178));f.position.y=.55,t.add(f),a.position.y=.95;let d=new G(new Wn(.22,.025,8,28),Le(13213808));a.add(d);let p=new G(new Qi(.2,8),new Ie({color:e.color,transparent:!0,opacity:.35,side:ft,wireframe:!0}));a.add(p);for(let u of[-.12,0,.12]){let v=new G(new ri(.035,.16,6),s);v.position.set(u,-.32-Math.abs(u)*.3,0),v.rotation.z=Math.PI,a.add(v)}}else if(n.type==="plasma"){let f=new G(new nt(.14,.22,.22,16),Le(2830143,{metalness:.5}));f.position.y=.33,t.add(f),a.position.y=.66;let d=new G(new Ge(.26,22,16),new nn({color:3809360,emissive:e.color,emissiveIntensity:.25,transparent:!0,opacity:.45,roughness:.1}));a.add(d);let p=new G(new Ge(.07,12,10),s);a.add(p),a.userData.core=p}else if(n.type==="wunderkerze"){let f=new G(new nt(.12,.1,.24,14),new nn({color:10467528,transparent:!0,opacity:.55,roughness:.15}));f.position.y=.34,t.add(f);let d=new G(new nt(.012,.012,.6,6),Le(5591130,{metalness:.6}));d.position.set(0,.6,0),d.rotation.z=.15,t.add(d),a.position.set(-.04,.88,0);let p=new G(new Ge(.06,10,8),s);a.add(p);let u=new G(Dt,bi(e.color,.9));u.scale.setScalar(.5),a.add(u);for(let v=0;v<6;v++){let m=new G(new Je(.012,.012,.16),s);m.rotation.set(Math.random()*3,Math.random()*3,0),a.add(m)}a.userData.halo=u}else if(n.type==="drohne"){let f=new G(new nt(.22,.22,.04,18),Le(2830143));f.position.y=.24,t.add(f);let d=new G(new Mn(.1,.14,20),s);d.rotation.x=-Math.PI/2,d.position.y=.27,t.add(d)}a.traverse(f=>{f.isMesh&&(f.castShadow=!0)});let r=[];if(n.type==="drohne")for(let f=0;f<2;f++)r.push(cw(e.color));let o=new ut;t.add(o);let c=new G(Dt,bi(e.color,.35));c.rotation.x=-Math.PI/2,c.position.y=.01,t.add(c);let l=new G(rw,new Ie({color:8188064,transparent:!0,opacity:0,blending:Gt,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,l.visible=!1,t.add(l),t.position.copy(at(n.x,n.y)),Ze.add(t);let h={g:t,head:a,pips:o,glow:c,up:l,pulse:0,level:0,pop:1,drones:r};return wi.set(n.id,h),km(n),h}var ow=new Je(.18,.05,.18),lw=new nt(.07,.07,.01,12);function cw(n){let e=new ut;e.add(new G(ow,Le(3817301,{metalness:.4})));for(let[s,a]of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]]){let r=new G(lw,new Ie({color:13620991,transparent:!0,opacity:.5}));r.position.set(s,.04,a),e.add(r)}let t=new G(new Ge(.05,10,8),new nn({color:n,emissive:n,emissiveIntensity:1.6}));t.position.y=-.04,e.add(t);let i=new G(Dt,bi(n,.5));return i.rotation.x=-Math.PI/2,i.position.y=-.5,i.scale.setScalar(1.6),e.add(i),e.visible=!1,Ze.add(e),e}function km(n){let e=wi.get(n.id),t=n.level+(n.path||"");if(!e||e.level===t)return;e.level=t,e.pips.clear();for(let s=1;s<n.level;s++){let a=s>=2&&n.path==="b"?8382719:16765562,r=new G(new Wn(.39,.025,6,28),new nn({color:a,emissive:a,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+s*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12);let i=za(n.type,n.level,n.path).range;e.glow.scale.setScalar(i>=20?2.4:i*1.1),e.pop=1.35}var hw=()=>L.low?50:160;function Um(n){let e=ea[n];Ze.remove(e.o),Bm.has(e.o.geometry)||e.o.geometry.dispose(),e.o.material.dispose(),ea.splice(n,1)}function En(n,e,t){for(;ea.length>=hw();)Um(0);Ze.add(n),ea.push({o:n,life:e,max:e,update:t})}var Fm=new nt(1,1,1,8,1,!0),Cs=new Mn(.88,1,40),Bm=new Set([Fm,Cs]),Ju=new Ge(.09,10,8);Bm.add(Ju);function pc(n,e,t,i,s){let a=n.distanceTo(e),r=new G(Fm,new Ie({color:t,transparent:!0,opacity:.9,blending:Gt,depthWrite:!1}));r.scale.set(i,a,i),r.position.copy(n).add(e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new U(0,1,0),e.clone().sub(n).normalize()),En(r,s,(o,c)=>{r.material.opacity=.9*c})}function Om(n,e,t){let i=[];for(let o=0;o<=6;o++){let c=n.clone().lerp(e,o/6);o>0&&o<6&&c.add(new U((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(c.x,c.y,c.z)}let a=new qt;a.setAttribute("position",new dt(i,3));let r=new _r(a,new Ta({color:t,transparent:!0,blending:Gt}));En(r,.18,(o,c)=>{r.material.opacity=c})}function xi(n,e,t=8){L.low&&(t=Math.ceil(t/3));for(let i=0;i<t;i++){let s=new G(Ju,new Ie({color:e,transparent:!0,blending:Gt,depthWrite:!1}));s.position.copy(n);let a=new U((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);En(s,.6,(r,o,c)=>{s.position.addScaledVector(a,c),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var yu=n=>at(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:n.type==="leuchtturm"?1.32:.65),_n=n=>at(n.x,n.y,.45),uw=new Je(.24,.04,.42),mc=new Map,dw=new Ge(.14,14,10);function fw(){for(let n of b.mines){if(mc.has(n))continue;let e=new G(dw,new nn({color:16734842,emissive:16726634,emissiveIntensity:.9,transparent:!0,opacity:.85}));e.position.copy(at(n.x,n.y,.12)),e.scale.setScalar(.01),Ze.add(e),mc.set(n,e)}for(let[n,e]of mc){if(!b.mines.includes(n)||e.parent!==Ze){e.parent&&e.parent.remove(e),e.material.dispose(),mc.delete(n);continue}let t=Math.min(1,e.scale.x+.05);e.scale.set(t*(1+Math.sin(mt*3+n.x)*.08),t*(1-Math.sin(mt*3+n.x)*.08),t)}}function pw(n){let e=new ut,t=new G(uw,Le(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=Ht[n.kind].color,s=new G(Dt,new Ie({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let a=new G(Dt,bi(i,.7));a.rotation.x=-Math.PI/2,a.scale.setScalar(1.6),a.position.y=.07,e.add(a);let r=new G(new Mn(Ga-.1,Ga,48),new Ie({color:i,transparent:!0,opacity:.35,side:ft,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.04,r.visible=!Ht[n.kind].global,e.add(r),e.position.copy(at(n.x,n.y,0)),e.rotation.y=n.id%7*.6,Ze.add(e),no.set(n.id,{g:e,screen:s,glow:a,ring:r,p:n})}function zm(n){let e=no.get(n);e&&(Ze.remove(e.g),no.delete(n))}function Nu(n){let e=zi.get(n);e&&(Ze.remove(e.root),zi.delete(n),e.root.traverse(t=>{t.material&&t.material.dispose()}))}function hm(n,e,t,i){let s=new G(Cs,new Ie({color:e,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));s.rotation.x=-Math.PI/2,s.position.copy(at(n.x,n.y,.06)),En(s,i,(a,r)=>{s.scale.setScalar(.3+(1-r)*t),s.material.opacity=r*.7})}var xu=null;function mw(n){if(!xu){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");s.fillStyle="#dfe6ff",s.font="bold 48px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("z",32,34),xu=new xs(i)}let e=new G(Dt,new Ie({map:xu,transparent:!0,depthWrite:!1})),t=_n(n).add(new U(.2,.5,0));e.position.copy(t),e.scale.setScalar(.35),e.quaternion.copy(bn.quaternion),En(e,1.2,(i,s)=>{e.position.y=t.y+(1-s)*.6,e.material.opacity=s})}function Mc(){for(let n of b.events)if(n.t==="spawn"&&(Ce[n.g.type].flies?Jn("fly",14):n.g.shieldMax>0&&Jn("shield",14)),n.t==="spawn"||n.t==="split"){let e=aw(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&(Ce[n.g.type].boss||Math.random()<(Ce[n.g.type].gold?.5:b.ruhe<=6?.35:.12))&&gw(n.g),n.g.type==="grossalb"?(Un(E("bossBig"),4e3),Oe("boss")):Ce[n.g.type].boss?(Un(E("boss"),2600),Oe("boss")):n.isNew&&!L.seenTypes.includes(n.g.type)&&(L.seenTypes.push(n.g.type),rt(),Un(E("newGhost",{name:Ce[n.g.type].name,info:Ce[n.g.type].info}),4200))}else if(n.t==="shot"){let e=yu(n.tower),t=_n(n.to),i=new G(Ju,new Ie({color:it[n.tower.type].color}));En(i,.14,(s,a)=>{i.position.copy(e).lerp(t,1-a)}),Oe("shot")}else if(n.t==="snipe"){pc(yu(n.tower),_n(n.to),12577023,.05,.35);let e=new G(new Mn(.5,.62,28),new Ie({color:12577023,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));e.rotation.x=-Math.PI/2,e.position.copy(at(n.to.x,n.to.y,.08)),En(e,.5,(t,i)=>{e.scale.setScalar(.6+(1-i)*1.4),e.material.opacity=i}),Oe("beam")}else if(n.t==="beam")pc(yu(n.tower),_n(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),Oe("beam");else if(n.t==="chain")Om(n.first||n.tower.type==="wecker"?at(n.tower.x,n.tower.y,.9):_n(n.from),_n(n.to),n.tower.type==="wecker"?16769126:16751317),Oe("chain");else if(n.t==="cone"){let e=Math.acos(n.cone),t=new G(new Qi(n.range,16,-e,e*2),new Ie({color:16743136,transparent:!0,opacity:.6,side:ft,depthWrite:!1,blending:Gt}));t.rotation.x=-Math.PI/2,t.rotation.z=-n.dir,t.position.copy(at(n.tower.x,n.tower.y,.12)),En(t,.22,(i,s)=>{t.material.opacity=.6*s}),L.low||xi(at(n.tower.x+Math.cos(n.dir)*n.range*.6,n.tower.y+Math.sin(n.dir)*n.range*.6,.3),16751336,3),Math.random()<.5&&Oe("chain")}else if(n.t==="ring"){hm(n.tower,16769126,n.range,.5);let e=wi.get(n.tower.id);e&&(e.pulse=1),Oe("ring")}else if(n.t==="sleep"){hm(n.tower,12110079,n.range,1.1);let e=wi.get(n.tower.id);e&&(e.pulse=1),Oe("lullaby");for(let t of b.ghosts)t.stun>0&&(t.x-n.tower.x)**2+(t.y-n.tower.y)**2<=n.range*n.range&&mw(t)}else if(n.t==="mine")Oe("blub");else if(n.t==="boom"){let e=new G(Cs,new Ie({color:n.glue?16743072:16734778,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));e.rotation.x=-Math.PI/2,e.position.copy(at(n.m.x,n.m.y,.08)),En(e,.45,(t,i)=>{e.scale.setScalar(.2+(1-i)*n.blast),e.material.opacity=i}),xi(at(n.m.x,n.m.y,.2),n.glue?16743072:16738890,6),Oe("boom")}else if(n.t==="star")pc(_n(n.to).add(new U(-1.2,3.5,-.6)),_n(n.to),14674175,.05,.3),xi(_n(n.to),14674175,5),Oe("star");else if(n.t==="ground")xi(_n(n.g),10467583,5);else if(n.t==="catch")pc(at(n.tower.x,n.tower.y,.95),_n(n.to),14725375,.04,.4),xi(_n(n.to),14725375,10),Oe("catch");else if(n.t==="drone"){for(let e of n.pos){let t=new G(Cs,new Ie({color:16751194,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));t.rotation.x=-Math.PI/2,t.position.copy(at(e.x,e.y,.1));let i=b.stats_(n.tower).hitR;En(t,.3,(s,a)=>{t.scale.setScalar(i*(.5+(1-a)*.5)),t.material.opacity=a*.6})}Oe("buzz")}else if(n.t==="ping"){let e=Ht[n.p.kind],t=e.global?Math.max(b.level.W,b.level.H)*.75:Ga,i=new G(Cs,new Ie({color:e.color,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));i.rotation.x=-Math.PI/2,i.position.copy(at(n.p.x,n.p.y,.06)),En(i,e.global?1.4:.8,(s,a)=>{i.scale.setScalar(.2+(1-a)*t),i.material.opacity=a*.8}),Oe(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new G(Cs,new Ie({color:8378568,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));e.rotation.x=-Math.PI/2,e.position.copy(at(n.tower.x,n.tower.y,.05)),En(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=wi.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new G(Cs,new Ie({color:16747084,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));e.rotation.x=-Math.PI/2,e.position.copy(at(n.tower.x,n.tower.y,.08)),En(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=wi.get(n.tower.id);t&&(t.pop=1.12),Oe("chain")}else if(n.t==="heal"){let e=new G(Cs,new Ie({color:8380592,transparent:!0,side:ft,depthWrite:!1,blending:Gt}));e.rotation.x=-Math.PI/2,e.position.copy(at(n.g.x,n.g.y,.06)),En(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")xi(_n(n.g),10475775,10);else if(n.t==="pause")xi(_n(n.g),16777215,5);else if(n.t==="summon")Un(E("summon"),2e3),Oe("boss");else if(n.t==="die"){let e=zi.get(n.g.id);e&&(e.dying=Ce[n.g.type].boss?1.8:.5,e.dyingMax=e.dying,e.dyCol=Ce[n.g.type].color,b.lastKill=n.g.type,xi(e.root.position.clone().setY(.5),Ce[n.g.type].color,Ce[n.g.type].boss||Ce[n.g.type].gold?24:8)),Ce[n.g.type].gold?(Oe("gold"),L.life.gold++,rt(),Zt("gold"),L.life.gold>=10&&Zt("gold10")):Oe("pop")}else n.t==="leak"?(zi.get(n.g.id)&&Nu(n.g.id),Fi.shake=.5,yw(),Oe("leak"),Zn("leak")||Jn("leak",9),!n.g.visible&&(b.diffId==="easy"||b.diffId==="normal")&&!b.invisHint&&!b.towers.some(t=>t.type==="tagebuch")&&(b.invisHint=!0,setTimeout(Dw,250))):n.t==="goldGone"?zi.get(n.g.id)&&Nu(n.g.id):n.t==="light"?(Oe("light"),Un(E("lightOn"),1200),Zt("light")):n.t==="phone"?(pw(n.p),Oe("phone"),L.phoneSeen||(L.phoneSeen=!0,rt(),Un(E("phoneMsg"),4200))):n.t==="phoneOff"?(zm(n.p.id),Oe("phoneOff"),L.life.phones++,rt(),L.life.phones>=10&&Zt("phone10")):n.t==="waveEnd"&&(Oe("wave"),Ka(),b.state==="build"&&(Un(E("waveDone",{w:n.wave,b:lu(n.wave)}),1800),cM(),oo(Wu(b.night-1,b.wave)),setTimeout(Uu,900)));b.events.length=0}var _c=[];function gw(n){let e=document.createElement("div");e.className="whisper",e.style.setProperty("--c","#"+Ce[n.type].color.toString(16).padStart(6,"0"));let t=Ce[n.type],i=Wa[n.type],s=a=>a[Math.floor(Math.random()*a.length)];e.textContent=i&&(t.boss||t.gold||n.type==="grossalb"||Math.random()<.55)?s(i):s(Va),D("ui").appendChild(e),_c.push({el:e,g:n,life:3.2})}function vw(n){for(let e=_c.length-1;e>=0;e--){let t=_c[e];t.life-=n;let i=zi.get(t.g.id);if(t.life<=0||!i){t.el.remove(),_c.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(bn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, calc(-100% - 14px))`,t.el.style.opacity=Math.min(1,t.life*2)}}var um=0;function Un(n,e=2200){let t=D("banner");t.textContent=n,t.classList.add("on"),clearTimeout(um),um=setTimeout(()=>t.classList.remove("on"),e)}function yw(){let n=D("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var dm=new Pr,fm=new Re,xw=new mn(new U(0,1,0),0),Xa=null,st=null;function Gm(n){let e=Mt.domElement.getBoundingClientRect();fm.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),dm.setFromCamera(fm,bn);let t=new U;if(!dm.ray.intersectPlane(xw,t))return null;let i=Math.round(t.x+ju),s=Math.round(t.z+Zu);return i<0||s<0||i>=b.level.W||s>=b.level.H?null:{x:i,y:s}}Mt.domElement.addEventListener("pointerdown",n=>{Xa={x:n.clientX,y:n.clientY,b:n.button},Qu(!1),sn===Mt.domElement&&(Ut.hidden=!0,sn=null,io="")});var Ya=null,io="";Mt.domElement.addEventListener("pointermove",n=>{if(!b||n.pointerType==="touch")return;st=Gm(n);let e=st&&b.phoneAt(st.x,st.y),t=!e&&st&&b.tileModAt(st.x,st.y),i=e?"ph"+e.id:t?t.x+","+t.y:"";i!==io&&(io=i,e||t?(sn=Mt.domElement,Ut.className="",e?Ut.innerHTML=Ww(e):Ut.textContent=Hu(t),Ut.hidden=!1):sn===Mt.domElement&&(Ut.hidden=!0,sn=null)),(e||t)&&!Ut.hidden&&nd(n)});Mt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(st=null,io="",sn===Mt.domElement&&(Ut.hidden=!0,sn=null))});Mt.domElement.addEventListener("pointerup",n=>{if(!Xa||!b)return;let e=Math.hypot(n.clientX-Xa.x,n.clientY-Xa.y),t=Xa.b;if(Xa=null,e>6)return;if(t===2){Ds(null),An(null);return}if(t!==0)return;let i=Gm(n);if(st=i,!i){An(null);return}let s=b.phoneAt(i.x,i.y);if(s){De?(Oe("no"),os(E("phonePaused"))):(b.dismissPhone(s),Mc());return}let a=b.towerAt(i.x,i.y);if(a){Ds(null),An(a);return}if(!wt&&b.tileAt(i.x,i.y)===fi){An({clutter:!0,x:i.x,y:i.y});return}if(!wt&&b.tileModAt(i.x,i.y)){An(null),os(Hu(b.tileModAt(i.x,i.y)));return}if(wt&&n.pointerType==="touch"&&!(Ya&&Ya.x===i.x&&Ya.y===i.y)){Ya=i,st=i,os((b.canBuild(i.x,i.y)?E("tapAgain"):E("cantBuild"))+(b.tileModAt(i.x,i.y)?" "+Hu(b.tileModAt(i.x,i.y)):""));return}if(wt){if(Ya=null,b.canBuild(i.x,i.y)){let r=b.build(wt,i.x,i.y);r?(Ku(r),Oe("build"),id("build"),eo||!n.shiftKey&&b.mut<b.costOf(wt)?Ds(null):Oi&&os(E("tapNext",{name:it[wt].name}))):(Oe("no"),Un(E("noMut"),1200))}else Oe("no");return}An(null)});Mt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function Ds(n){if(n&&b&&b.isLocked(n)){Oe("no"),os(E("lockedTip",{name:it[n].name}));return}wt=n&&wt!==n?n:null,Ya=null,Oi&&(st=null),n&&An(null),os(wt?`${it[wt].name}: ${L.info?it[wt].desc+" ":""}${Oi?E("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),document.body.classList.toggle("placing",!!wt),n&&Qu(!1),Hm(),Ka()}var eo=!1,_w=()=>{let n=document.getElementById("towers");return!!(n&&n.classList.contains("sheet"))};function Ka(){let n=!!(b&&Xu()&&L.sheetPause!==!1&&(_w()||wt)&&b.state==="wave");n&&!De?(De=!0,eo=!0):!n&&eo&&(De=!1,eo=!1)}function _u(){let n=document.getElementById("bpBtn");n&&(n.setAttribute("aria-pressed",String(L.sheetPause!==!1)),n.textContent=E("bpBtn"))}function Qu(n){let e=D("towers");if(!e)return;e.classList.toggle("sheet",!!n);let t=document.getElementById("sheetBtn");t&&t.setAttribute("aria-expanded",String(!!n));let i=document.getElementById("bpNote");i&&(i.hidden=!(n&&!L.sheetPauseSeen)),Ka()}function Hm(){let n=document.getElementById("sheetBtn");if(!n)return;let e=wt&&it[wt];n.innerHTML=`<span class="chev" aria-hidden="true">\u25B4</span> ${E("shop")} <small>(${$r.length})</small>${e?`<span class="cur" style="--c:#${e.color.toString(16).padStart(6,"0")}"><span class="dot"></span>${e.name} \xB7 ${b?b.costOf(wt):e.cost}</span>`:""}`}var pm=0;function os(n){let e=D("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(pm),n&&!wt&&(pm=setTimeout(()=>e.hidden=!0,2500)))}function An(n){We=n,Qs(),Wm()}var vi=null,mm="";function Vm(){if(!b)return null;if(wt&&it[wt].kind==="snipe"&&st&&b.canBuild(st.x,st.y))return{type:wt,x:st.x,y:st.y,minRange:b.statsFor(wt,1,null,st.x,st.y).minRange,key:`p${st.x},${st.y}`};let n=We;return n&&!n.clutter&&it[n.type].kind==="snipe"?{type:n.type,x:n.x,y:n.y,minRange:b.stats_(n).minRange,key:`s${n.id}:${n.level}${n.path||""}`}:null}function bw(){let n=Vm(),e=n?n.key+"|"+b.cleared.length:"";e!==mm&&(mm=e,Wm(n))}function Wm(n=Vm()){if(vi&&(vi.parent&&vi.parent.remove(vi),vi.geometry.dispose(),vi=null),!n||!b)return;let e=b.level,t=n.minRange,i=[];for(let r=0;r<e.H;r++)for(let o=0;o<e.W;o++){if(o===n.x&&r===n.y||b.tileAt(o,r)===fi)continue;(o-n.x)**2+(r-n.y)**2<t*t?i.push([o,r,0]):b.clearSight(n,{x:o,y:r})||i.push([o,r,1])}if(!i.length)return;vi=new Ri(new oi(.96,.96),new Ie({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),i.length);let s=new It,a=new qe;i.forEach(([r,o,c],l)=>{s.position.copy(at(r,o,.03)),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),vi.setMatrixAt(l,s.matrix),vi.setColorAt(l,a.setHex(c?16727381:9081e3))}),vi.renderOrder=2,Ze.add(vi)}addEventListener("keydown",n=>{if(!b||n.target.closest("input,textarea"))return;let e=qm();if(/^[0-9]$/.test(n.key)&&e[(+n.key||10)-1])Ds(e[(+n.key||10)-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),zu();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),ao()}else n.key==="Escape"?D("ctl").classList.contains("open")?Qn(!1):(Ds(null),An(null)):n.key==="u"&&We&&!We.clutter?ku():n.key==="v"&&We?Zm():n.key==="p"?zu():n.key==="f"?hg():n.key==="i"?D("infoBtn").click():n.key==="l"&&ig()});var ww=n=>Math.floor(n).toLocaleString(uu()),$m=["licht","funken","waerme","hilfe"],bc=n=>it[n].dtype||"hilfe",gm=n=>n==="hilfe"?E("catHelp"):Ft[n].name,vm=n=>n==="hilfe"?"#9fd8c8":Ft[n].color,qm=()=>$m.flatMap(n=>$r.filter(e=>bc(e)===n));function Xm(){setTimeout(Km,0);let n=D("towers");n.innerHTML=`<button id="sheetBtn" class="small" aria-expanded="false" aria-controls="tlist"></button>
    <div id="bpNote" hidden><p>${E("bpNote")}</p><div><button class="small" id="bpKeep">${E("bpKeep")}</button><button class="small" id="bpOff">${E("bpOff")}</button></div></div><div class="thead"><div class="tcats">${$m.filter(s=>$r.some(a=>bc(a)===s)).map(s=>`<button class="small" data-cat="${s}" style="--c:${vm(s)}">${gm(s)}</button>`).join("")}<button class="small" id="descBtn" aria-pressed="${!!L.info}" title="${E("tInfo")}">${E("descShort")}</button><button class="small" id="bpBtn" title="${E("tBp")}"></button></div></div><div class="tlist" id="tlist"></div>`;let e=D("tlist");D("descBtn").onclick=()=>D("infoBtn").click(),D("sheetBtn").onclick=()=>Qu(!n.classList.contains("sheet"));let t=s=>{L.sheetPause=s,L.sheetPauseSeen=!0,rt(),D("bpNote").hidden=!0,_u(),Ka()};D("bpKeep").onclick=()=>t(!0),D("bpOff").onclick=()=>t(!1),D("bpBtn").onclick=()=>{L.sheetPause=L.sheetPause===!1,L.sheetPauseSeen=!0,rt(),D("bpNote").hidden=!0,_u(),Ka()},Hm(),_u(),n.querySelectorAll("[data-cat]").forEach(s=>s.onclick=()=>{let a=e.querySelector(`[data-cath="${s.dataset.cat}"]`);a&&e.scrollTo({top:a.offsetTop-e.offsetTop,behavior:qu?"auto":"smooth"})});let i=null;qm().map(s=>[s,it[s]]).forEach(([s,a],r)=>{if(bc(s)!==i){i=bc(s);let f=document.createElement("div");f.className="tcat",f.dataset.cath=i,f.style.setProperty("--c",vm(i)),f.textContent=gm(i),e.appendChild(f)}let o=document.createElement("button");o.className="tbtn",o.dataset.type=s,o.setAttribute("aria-pressed","false"),o.style.setProperty("--c","#"+a.color.toString(16).padStart(6,"0"));let c=b?b.costOf(s):a.cost,l=b&&b.isLocked(s),h=c>a.cost?"up":c<a.cost?"down":"";o.classList.toggle("locked",!!l),o.disabled=!!l,o.innerHTML=`<span class="dot"></span><b>${a.name}</b><span class="cost">${l?`<em class="lock">${E("locked")}</em>`:`<span class="${h}">${c}</span>`} ${E("sMut")}${a.dtype?` \xB7 <i style="color:${Ft[a.dtype].color}">${Ft[a.dtype].name}</i>`:""}</span><kbd>${r<9?r+1:r===9?0:""}</kbd><small class="tdesc">${a.desc}</small>`,o.title=a.desc,o.onclick=()=>Ds(s),e.appendChild(o)}),jm()}function Ym(){let n=document.getElementById("towers");return n&&!Xu()?n.offsetWidth+12:0}function jm(){let n=innerWidth,e=innerHeight,t=Ym();t?bn.setViewOffset(n,e,t/2,0,n,e):bn.clearViewOffset()}var Mw=()=>({first:E("tFirst"),last:E("tLast"),strong:E("tStrong")}),Sw=["I","II","III","IV"];function ed(){let n=We;return!n||!b?"":n.clutter?`c${n.x},${n.y},${b.mut>=b.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<ki&&b.mut>=b.upCost(n),b.state==="wave"].join("|")}function Tw(n){let e=D("panel"),t=(b.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=b.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${E("close")}">\u2715</button>
    <h3>${E("k_"+t)}</h3>
    <p class="desc">${E("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${b.mut<i?"disabled":""}>${E("clearBtn")} <b>${i} ${E("sMut")}</b></button></div>`,D("clearBtn").onclick=()=>{if(!b.clearClutter(n.x,n.y)){Oe("no");return}let s=wc.get(n.x+","+n.y);s&&(xi(s.position.clone().setY(.3),1322e4,12),Ze.remove(s),wc.delete(n.x+","+n.y)),b.level.clutter=b.level.clutter.filter(a=>!(a.x===n.x&&a.y===n.y)),Oe("clear"),An(null),b.stats.cleared>=5&&Zt("tidy")},D("panelClose").onclick=()=>An(null),e.dataset.key=ed()}var yi=null;function Qs(){let n=D("panel");if(We&&We.clutter){if(b.tileAt(We.x,We.y)===fi)return Tw(We);We=null}if(!We||!b.towers.includes(We)){n.hidden=!0,We=null;return}let e=We,t=it[e.type],i=b.stats_(e),s=b.needsPath(e),a=e.level<ki?b.upCost(e):0,r=s&&yi&&yi.id===e.id?yi.p:null,o=e.level<ki&&!s?b.statsFor(e.type,e.level+1,e.path,e.x,e.y):r?b.statsFor(e.type,e.level+1,r,e.x,e.y):null,c=(u,v,m,g=S=>S.toFixed(1),x=!1)=>`<div><span>${u}</span> ${g(v)}${m!=null&&g(m)!==g(v)?` <i class="${m<v!==x?"worse":""}">\u2192 ${g(m)}</i>`:""}</div>`,l=u=>Math.round(u*100)+" %",h=e.type==="lampe"&&!e.userSet?"strong":e.target,f=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain"||t.kind==="snipe"||t.kind==="ignite"||t.kind==="charge",d=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",p=s?`
    <p class="note">${E("pathHint")}</p>
    <div class="paths">${["a","b"].map(u=>`
      <button class="pathbtn${r===u?" hov":""}" data-p="${u}" ${b.mut<b.upCost(e,u)?"disabled":""}>
        <b>${t.paths[u].name}</b><small>${t.paths[u].desc}</small><em>${b.upCost(e,u)} ${E("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${E("close")}">\u2715</button>
    <h3>${t.name} <small>${E("level")} ${Sw[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${d}
    ${b.tileModAt(e.x,e.y)?`<p class="tilemod">${$w(b.tileModAt(e.x,e.y))}</p>`:""}
    <div class="facts">
      ${t.dtype?`<div><span>${E("fDtype")}</span> <i style="color:${Ft[t.dtype].color}">${Ft[t.dtype].name}</i></div>`:""}
      ${i.dmg||o?.dmg?c(E("fDmg"),i.dmg,o?.dmg):""}
      ${i.rate&&(i.dmg||o?.dmg)?c(E("fRate"),i.rate,o?.rate,u=>u.toFixed(2)):""}
      ${c(E("fRange"),i.range,o?.range,u=>u>=50?"\u221E":u.toFixed(1))}
      ${t.kind==="snipe"?`<div><span>${E("fSight")}</span> ${Math.round(b.sightShare(e.x,e.y,i.minRange)*100)} %</div>`:""}
      ${i.slow||o?.slow?c(E("fSlow"),i.slow,o?.slow,l):""}
      ${i.chain||o?.chain?c(E("fChain"),i.chain,o?.chain,u=>String(u)):""}
      ${i.targets>1||o?.targets>1?c(E("fTargets"),i.targets,o?.targets,u=>String(u)):""}
      ${i.stun||o?.stun?c(E("fStun"),i.stun,o?.stun,u=>u.toFixed(1)+" s"):""}
      ${i.splash||o?.splash?c(E("fSplash"),i.splash,o?.splash,l):""}
      ${i.execute||o?.execute?c(E("fExecute"),i.execute,o?.execute,l):""}
      ${i.shieldMul>1||o?.shieldMul>1?c(E("fShield"),i.shieldMul,o?.shieldMul,u=>"\xD7"+u):""}
      ${i.bossMul>1||o?.bossMul>1?c(E("fBoss"),i.bossMul,o?.bossMul,u=>"\xD7"+u):""}
      ${i.pierce||o?.pierce?c(E("fPierce"),+i.pierce,o&&+o.pierce,u=>u?E("yes"):E("no")):""}
      ${i.ramp||o?.ramp?c(E("fRamp"),1+i.ramp,o&&1+o.ramp,u=>"\xD7"+u.toFixed(1)):""}
      ${i.jump||o?.jump?c(E("fJump"),i.jump,o?.jump,l):""}
      ${i.spark||o?.spark?c(E("fSpark"),i.spark,o?.spark):""}
      ${i.burn||o?.burn?c(E("fBurn"),i.burn,o?.burn):""}
      ${i.mark||o?.mark?c(E("fMark"),i.mark,o?.mark,l):""}
      ${i.pause||o?.pause?c(E("fPause"),i.pause,o?.pause,u=>u.toFixed(1)+" s"):""}
      ${i.sleep||o?.sleep?c(E("fSleep"),i.sleep,o?.sleep,u=>u.toFixed(1)+" s"):""}
      ${i.sleep||t.kind==="mine"||t.kind==="charge"?c(E("fEvery"),1/i.rate,o&&1/o.rate,u=>u.toFixed(1)+" s",!0):""}
      ${i.heat||o?.heat?c(E("fHeat"),i.heat,o?.heat):""}
      ${i.stacks||o?.stacks?c(E("fStacks"),i.stacks,o?.stacks,u=>String(u)):""}
      ${i.spread||o?.spread?c(E("fSpread"),i.spread,o?.spread,u=>String(u)):""}
      ${i.mines||o?.mines?c(E("fMines"),i.mines,o?.mines,u=>String(u)):""}
      ${i.blast||o?.blast?c(E("fBlast"),i.blast,o?.blast):""}
      ${i.glue||o?.glue?c(E("fGlue"),i.glue,o?.glue,u=>u.toFixed(0)+" s"):""}
      ${i.star||o?.star?c(E("fStar"),i.star,o?.star):""}
      ${i.buffDmg||o?.buffDmg?c(E("fBuffDmg"),i.buffDmg,o?.buffDmg,l):""}
      ${i.buffRate||o?.buffRate?c(E("fBuffRate"),i.buffRate,o?.buffRate,l):""}
      ${i.charges||o?.charges?c(E("fCharges"),i.charges,o?.charges,u=>String(u)):""}
      ${i.heal||o?.heal?c(E("fHeal"),i.heal,o?.heal,u=>"+"+u):""}
      ${i.drones||o?.drones?c(E("fDrones"),i.drones,o?.drones,u=>String(u)):""}
    </div>
    ${f?`<div class="target"><span>${E("aim")}</span>${Object.entries(Mw()).map(([u,v])=>`<button class="small" data-t="${u}" aria-pressed="${h===u}">${v}</button>`).join("")}</div>`:""}
    ${p}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=ki||b.mut<a?"disabled":""}>${e.level<ki?`${E("upgrade")} <b>${a} ${E("sMut")}</b>`:E("maxLevel")}</button>`}
      <button id="sellBtn">${E("sell")} <b>+${ru(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(u=>u.onclick=()=>{e.target=u.dataset.t,e.userSet=!0,Qs()}),n.querySelectorAll("[data-p]").forEach(u=>{u.onclick=()=>{yi=null,ku(u.dataset.p)};let v=()=>{(!yi||yi.p!==u.dataset.p||yi.id!==e.id)&&(yi={id:e.id,p:u.dataset.p},Qs())},m=()=>{yi&&yi.p===u.dataset.p&&(yi=null,Qs())};u.onmouseenter=v,u.onfocus=v,u.onmouseleave=m,u.onblur=m}),D("upBtn")&&(D("upBtn").onclick=()=>ku()),D("sellBtn").onclick=Zm,D("panelClose").onclick=()=>An(null),n.dataset.key=ed()}function ku(n){We&&b.upgrade(We,n)&&(km(We),Oe("build"),We.level>=ki&&Zt("maxed"),Qs())}function Zm(){if(!We||We.clutter)return;let n=wi.get(We.id);n&&(xi(n.g.position.clone().setY(.4),16765562,10),Ze.remove(n.g),n.drones.forEach(e=>Ze.remove(e)),wi.delete(We.id)),b.sell(We),Oe("sell"),An(null)}function Ew(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+E("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${E("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}var Sc=(n,e)=>`<span class="dchip ${e}" style="--c:${Ft[n].color}">${Ft[n].name}</span>`;function Aw(n){if(!n.themes)return"";let e=(s,a,r)=>`<span class="gh dt" style="--c:${Ft[s].color}">${Ft[s].name}</span><span class="tmod ${a}">${E(r)}</span>`,t=[...n.advice.good.map(s=>e(s,"down","goodVs")),...n.advice.bad.map(s=>e(s,"up","weakTonight"))],i=s=>`<div class="ilist">${s.map(a=>`<span class="ient">${a}</span>`).join("")}</div>`;if(n.advice.weighted){let s=n.themes.map(a=>`<div class="ilist"><span class="ient"><i>${E("theme_"+a)}:</i></span><span class="ient">${e(Ha[a].good,"down","goodVs")}</span><span class="ient">${e(Ha[a].bad,"up","badShort")}</span></div>`).join("");return`<b>${E("themeLbl")}:</b> ${n.themes.map(a=>E("theme_"+a)).join(" + ")}${s}${t.length?`<div class="ilist"><span class="ient"><b>${E("overall")}:</b></span>${t.map(a=>`<span class="ient">${a}</span>`).join("")}</div>`:""}`}return`<b>${E("themeLbl")}:</b> ${n.themes.map(s=>E("theme_"+s)).join(" + ")}${t.length?i(t):""}`}function Km(){if(!b)return;let n=e=>b.advice.good.includes(e)?"good":b.advice.bad.includes(e)?"bad":"";document.querySelectorAll(".tbtn").forEach(e=>{let t=n(it[e.dataset.type].dtype);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad"),e.title=t?E(t==="good"?"tRecGood":"tRecBad"):""}),document.querySelectorAll("[data-cat]").forEach(e=>{let t=n(e.dataset.cat);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad")})}var Zs=null,Zr={};function Cw(n){return Jm("g:"+n,e=>Nm(n,Ce[n],e))}function Rw(n){return Jm("t:"+n,e=>{let t={id:"__thumb_"+n,type:n,x:0,y:0,level:1,path:null},i=Ku(t);Ze.remove(i.g),wi.delete(t.id);for(let s of i.drones)Ze.remove(s),s.visible=!0,s.position.set(.35,.75,.2),e.add(s);i.glow.visible=!1,i.up.visible=!1,i.g.position.set(0,0,0),e.add(i.g)})}function Jm(n,e){let t=n;if(Zr[t]!==void 0)return Zr[t];try{Zs||(Zs=new Hr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Zs.setPixelRatio(1),Zs.setSize(180,180),Zs.outputColorSpace=$t);let i=new Sa;i.add(new Ca(14673663,3156026,1.6));let s=new Ra(16777215,1.4);s.position.set(3,4,2),i.add(s);let a=new ut;e(a),i.add(a);let r=new Vn;a.updateMatrixWorld(!0),a.traverse(h=>{if(!(!h.isMesh||h.geometry===Dt)){for(let f=h;f;f=f.parent)if(!f.visible)return;r.expandByObject(h)}}),r.isEmpty()&&r.setFromObject(a);let o=r.getCenter(new U),c=r.getSize(new U).length(),l=new dn(32,1,.01,100);l.position.set(o.x+c*1.3,o.y+c*.5,o.z+c*.68),l.lookAt(o),Zs.render(i,l),Zr[t]=Zs.domElement.toDataURL()}catch{Zr[t]=""}return Zr[t]}function Pw(n){let e=it[n],t=Rw(n),i=Ft[e.dtype];return`<div class="gcard">${t?`<img src="${t}" alt="" width="120" height="120">`:""}<div><b>${e.name}</b>${i?`<p class="gvs"><span class="dchip" style="--c:${i.color}">${i.name}</span></p>`:""}<p>${e.desc}</p></div></div>`}function td(n){let e=Ce[n],t=e.res||{},i=Object.keys(t).filter(r=>t[r]>1),s=Object.keys(t).filter(r=>t[r]<1),a=Cw(n);return`<div class="gcard">${a?`<img src="${a}" alt="" width="120" height="120">`:""}<div><b>${e.name}</b><p>${e.info}</p>
    ${i.length?`<p class="gvs">${i.map(r=>Sc(r,"good")).join(" ")} ${E("goodVs")}</p>`:""}${[[s.filter(r=>t[r]<=.6),"badVs"],[s.filter(r=>t[r]>.6),"badVsMild"]].filter(([r])=>r.length).map(([r,o])=>`<p class="gvs">${r.map(c=>Sc(c,"bad")).join(" ")} ${E(o)}</p>`).join("")}</div></div>`}var Ut=document.createElement("div");Ut.id="gtip";Ut.hidden=!0;document.body.appendChild(Ut);var sn=null;function nd(n){let e=Ut.offsetWidth,t=Ut.offsetHeight,i=n.clientX+14,s=n.clientY+18;i+e>innerWidth-8&&(i=Math.max(8,n.clientX-e-14)),s+t>innerHeight-8&&(s=Math.max(8,n.clientY-t-14)),Ut.style.left=i+"px",Ut.style.top=s+"px"}document.addEventListener("pointerover",n=>{if(n.pointerType==="touch")return;let e=n.target.closest&&n.target.closest("[title],[data-tip],[data-ghost],[data-tower]");if(!e){sn!==Mt.domElement&&(sn=null,Ut.hidden=!0);return}if(e.hasAttribute("title")){let i=e.getAttribute("title");e.removeAttribute("title"),i&&(e.dataset.tip=i,!e.hasAttribute("aria-label")&&e.textContent.trim().length<3&&e.setAttribute("aria-label",i))}let t=e.dataset.ghost&&Ce[e.dataset.ghost]?td(e.dataset.ghost):e.dataset.tower&&it[e.dataset.tower]?Pw(e.dataset.tower):e.dataset.tip?Gi(e.dataset.tip):"";if(!t){Ut.hidden=!0;return}sn=e,Ut.className=e.dataset.ghost||e.dataset.tower?"card":"",Ut.innerHTML=t,Ut.hidden=!1,nd(n)});document.addEventListener("pointermove",n=>{if(!(!sn||Ut.hidden)){if(!document.body.contains(sn)){let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-ghost],[data-tip],[data-tower]");if(e&&(e.dataset.ghost||"")===(sn.dataset.ghost||"")&&(e.dataset.tower||"")===(sn.dataset.tower||"")&&(e.dataset.tip||"")===(sn.dataset.tip||""))sn=e;else{Ut.hidden=!0,sn=null;return}}nd(n)}});document.addEventListener("pointerdown",()=>{Ut.hidden=!0,sn=null,io=""});function Lw(){if(!b||L.introOff||b.state!=="build"||b.wave>0||D("overlay").classList.contains("on"))return Uu();let n=b.night+":"+b.seed;if(L.ovShown===n)return Uu();L.ovShown=n;let e=["gruebel",...qr(b.night,b.themes).filter(s=>!(s==="verdraengt"&&b.isLocked("tagebuch")))];e.push("albtraum"),b.night===Xn&&e.push("grossalb");let t=L.introRun||(L.introRun=[]);e.forEach(s=>{t.includes(s)||t.push(s),L.seenTypes.includes(s)||L.seenTypes.push(s)}),rt();let i=De;De=!0,St(`<h2>${E("sNight")} ${b.night} \xB7 ${b.themes.map(s=>E("theme_"+s)).join(" + ")}</h2>
    <p class="gvs">${b.advice.good.length?`${b.advice.good.map(s=>Sc(s,"good")).join(" ")} ${E("goodVs")}`:""}${b.advice.good.length&&b.advice.bad.length?" \xB7 ":""}${b.advice.bad.length?`${b.advice.bad.map(s=>Sc(s,"bad")).join(" ")} ${E("weakTonight")}`:""}</p>
    <div class="ggrid">${e.map(td).join("")}</div>
    <p class="note">${E("ovNote")}</p>
    <div class="acts"><button class="primary" id="introOk">${E("newGhostsGo")}</button></div>`),D("introOk").onclick=()=>{St(null),De=i}}function Uu(){if(!b||L.introOff||b.state!=="build"||!b.preview||D("overlay").classList.contains("on"))return;let n=L.introRun||(L.introRun=[]),e=[...new Set(b.preview.map(([,i])=>i))].filter(i=>!n.includes(i)&&!Ce[i].gold);if(!e.length)return;e.forEach(i=>{n.push(i),L.seenTypes.includes(i)||L.seenTypes.push(i)}),rt();let t=De;De=!0,St(`<h2>${E("newGhosts")}</h2>${e.map(td).join("")}<div class="acts"><button class="primary" id="introOk">${E("newGhostsGo")}</button></div>`),D("introOk").onclick=()=>{St(null),De=t}}function Iw(n){let e=n.towerMods,t=Object.keys(e.cost).map(a=>{let r=Math.round((e.cost[a]-1)*100);return`<span class="gh lt" style="--c:${Ft[it[a].dtype]?Ft[it[a].dtype].color:"#aab"}" data-tower="${a}">${it[a].name}</span><span class="tmod ${r>0?"up":"down"}">${r>0?"+":"\u2212"}${Math.abs(r)} % ${E("gPrice")}</span>`});e.locked&&t.push(`<span class="gh lt" style="--c:${Ft[it[e.locked].dtype]?Ft[it[e.locked].dtype].color:"#aab"}" data-tower="${e.locked}">${it[e.locked].name}</span><span class="tmod lock">${E("locked")}</span>`);let i=n.ghostMods.map(a=>{let r=Math.round(Math.abs(a.v)*100),o=a.type==="*"?`<span class="gh all">${E("allGhosts")}</span>`:`<span class="gh" style="--c:#${Ce[a.type].color.toString(16).padStart(6,"0")}" data-ghost="${a.type}">${Ce[a.type].name}</span>`,l=`${(a.stat==="dmg"?-a.v:a.v)>0?"+":"\u2212"}${r} % ${E(a.stat==="hp"?"gHp":a.stat==="speed"?"gSpeed":"gArmor")}`;return`${o}<span class="tmod ${a.up?"up":"down"}">${l}</span>`}),s=(a,r)=>`<b>${a}</b><div class="ilist">${r.map(o=>`<span class="ient">${o}</span>`).join("")}</div>`;return[Aw(n),t.length?s(E("nightMods"),t):"",i.length?s(E("ghostMods"),i):""].filter(Boolean)}function ym(n){let e=n.activeBuffs(),t=Object.keys(Ht).filter(i=>e[i]);return t.length?`<b>${E("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${Ht[i].color.toString(16).padStart(6,"0")}" title="${Ht[i].info}">\u{1F4F1} ${Ht[i].name} <i>${Ht[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function xm(n){if(!n)return E("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(Ce);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>`<span class="gh" style="--c:#${Ce[i].color.toString(16).padStart(6,"0")}" data-ghost="${i}">${s}\xD7 ${Ce[i].name}${Ce[i].invisible?` <i>${E("invisible")}</i>`:""}</span>`).join(" ")}var ta="",Za=0,Fu=0,Bu=0,Qm=matchMedia("(max-width:760px),(max-height:500px)");function eg(n=1){if(Fu<2)return;Za=(Za+n)%Fu;let e=D("next").querySelectorAll(".iblk"),t=D("next").querySelectorAll(".idots i");e.forEach((i,s)=>i.classList.toggle("cur",s===Za)),t.forEach((i,s)=>i.classList.toggle("on",s===Za))}D("next").addEventListener("click",()=>{Qm.matches&&(eg(),Bu=performance.now())});function tg(){let n=b,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,Is,De,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+ym(n):""].join("|");if(e===ta)return;ta=e,jw(n),requestAnimationFrame(()=>{let r=document.documentElement.style;r.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>r.setProperty("--tl",Math.round(D("topleft").getBoundingClientRect().bottom)+"px"))}),D("hNight").textContent=n.night>Xn?`${n.night} \u221E`:`${n.night}/${Xn}`,D("hDiff").textContent=["\u25BE","","\u25B4","\u25B4\u25B4"][n.diff.lvl],D("hDiff").className="diff d"+n.diff.lvl,D("hDiff").title=n.diff.name+": "+n.diff.info,D("hWave").textContent=`${n.wave}/${n.waves}`,D("hRuhe").textContent=n.ruhe,D("hMut").textContent=ww(n.mut),D("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",D("hWeather").textContent=sg[n.weather],D("hWeatherBox").title=`${kn[n.weather].name}: ${kn[n.weather].info}`,D("hCharms").textContent=n.charms.length,D("hCharmBox").title=n.charms.length?Bw(n.charms):E("charmNone"),D("hCharmBox").hidden=n.daily;let t=D("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),Ow(),D("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=D("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?E("waveRunning"):E("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,r])=>r!=="gold").concat(n.ghosts.map(r=>[0,r.type])):null,a=[n.state==="build"?`<b>${E("nextWave")}</b>${Ew(n)} ${xm(n.preview)}`:s&&s.length?`<b>${E("waveLeft")}</b> ${xm(s)}`:"",n.state==="wave"?ym(n):"",...Iw(n)].filter(Boolean);Fu=a.length,D("next").innerHTML=a.map((r,o)=>`<div class="iblk${o===Za%a.length?" cur":""}">${r}</div>`).join("")+(a.length>1?`<div class="idots" aria-hidden="true">${a.map((r,o)=>`<i class="${o===Za%a.length?"on":""}"></i>`).join("")}</div>`:""),gg(),mg(),document.querySelectorAll(".tbtn").forEach(r=>r.classList.toggle("poor",n.mut<n.costOf(r.dataset.type))),We&&D("panel").dataset.key!==ed()&&Qs()}var Zn=n=>!!(L.tut&&L.tut[n]);function id(n){Zn(n)||(L.tut={...L.tut||{},[n]:!0},rt())}var Cn=null,_m=0,bm=["shield","fly","lowruhe","tile","weather","upbuy","sell","keys"];function Jn(n,e=0,t={}){if(Zn(n)||Cn===n||bm.includes(n)&&(L.tipsOff||Cn||D("overlay").classList.contains("on")))return;Cn=n;let i=D("tutHint"),s=n==="upgrade"||n==="leak"||bm.includes(n);i.innerHTML=`<p>${E("tut_"+n,t)}</p>${s?`<button class="small" id="tutOk">${E("tutOk")}</button>`:""}`,i.hidden=!1,s&&(D("tutOk").onclick=()=>Ja(!0)),clearTimeout(_m),e&&(_m=setTimeout(()=>{Cn===n&&Ja(!0)},e*1e3))}function Dw(){if(!b||D("overlay").classList.contains("on"))return;let n=De;De=!0,St(`<h2>${E("invisT")}</h2><p>${E("invisText",{t:it.tagebuch.name})}</p><div class="acts"><button class="primary" id="invisOk">${E("tutOk")}</button></div>`),D("invisOk").onclick=()=>{St(null),De=n}}function Ja(n){Cn&&n&&id(Cn),Cn=null,D("tutHint").hidden=!0}var sd=()=>!!(b&&b.state==="build"&&b.night===1&&b.wave===0);function Nw(){let n=D("overlay").classList.contains("on")||D("setModal").classList.contains("on"),e=sd()&&!n;if(D("tutBox").hidden=!!(Oi&&D("towers").classList.contains("sheet")),D("startMid").hidden===e&&(D("startMid").hidden=!e,D("startMid").textContent=E("startWave",{n:1})),D("towers").classList.toggle("tutGlow",e&&!Zn("build")),n){Cn&&(D("tutHint").hidden=!0);return}Cn&&(D("tutHint").hidden=!1),e?Zn("build")?Zn("start")||(Cn==="build"&&Ja(!1),Jn("start")):Jn("build"):(Cn==="build"||Cn==="start")&&Ja(!1),b&&b.state==="build"&&b.wave>=1&&Zn("start")&&!Zn("upgrade")&&!Cn&&Jn("upgrade")}D("startMid").onclick=()=>ao();function ao(){!b||!b.startWave()||(id("start"),Cn==="start"&&Ja(!1),Oe("start"),ng(),Ka())}var to=0,ad=!1,Ou=null,kw=6;function ng(){to=kw}function Uw(n){!De&&!D("overlay").classList.contains("on")&&(to=Math.max(0,to-n));let e=!!(L.infoPin||ad||to>0);e!==Ou&&(Ou=e,D("next").classList.toggle("off",!e),D("infoToggle").setAttribute("aria-expanded",String(e)),ta="")}D("infoToggle").onclick=()=>{let n=Ou;ad=!n,to=0,n&&L.infoPin&&(L.infoPin=!1,rt(),rd())};var rd=()=>{D("infoPin").setAttribute("aria-pressed",String(!!L.infoPin))};D("infoPin").onclick=()=>{L.infoPin=!L.infoPin,L.infoPin||(ad=!1),rt(),rd()};rd();function ig(){if(b){if(!b.useLight()){b.state==="wave"&&!b.light.used&&os(E("lightLater"));return}Mc()}}var Fw=15,sg={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},Bw=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${pi[t].name}${i>1?" \xD7"+i:""}: ${pi[t].info}`).join(`
`)};function Ow(){let n=D("offer"),e=b.offer;if(!e||b.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${E("offerTitle")}: ${Ni[e.id].name}</b><p>${Ni[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${b.canTakeOffer()?"":"disabled"}>${E("take")}</button><button id="offerNo">${E("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,D("offerYes").onclick=()=>{b.answerOffer(!0)&&(Oe("charm"),ta="",rs=0)},D("offerNo").onclick=()=>{b.answerOffer(!1),ta="",rs=0}}D("lightBtn").onclick=ig;var ls="",Jr=!1,Qn=n=>{n&&!Jr&&!De&&b&&(De=!0,Jr=!0),!n&&Jr&&(De=!1,Jr=!1),D("ctl").classList.toggle("open",n),D("setModal").classList.toggle("on",n),D("setBtn").setAttribute("aria-expanded",String(n)),ls="",od()};function od(){let n=b&&b.daily;D("menuMode").textContent=ls==="mode"?E("sure"):n?E("toRun"):E("daily"),D("menuRestart").textContent=ls==="restart"?E("sure"):n?E("restartDaily"):E("restartNight"),D("menuMode").classList.toggle("sure",ls==="mode"),D("menuRestart").classList.toggle("sure",ls==="restart"),D("menuBoard").hidden=!gi(),D("menuCode").hidden=!gi(),D("menuCharms").hidden=!b||b.daily,D("menuDiff").textContent=E("menuDiff",{d:xn[L.diff||"normal"].name}),D("menuDiff").hidden=!!(b&&b.daily)}function ag(n){let e=De;De=!0;let t=L.diff||"normal",i=L.night>1||!!L.run;St(`<h2>${E("diffTitle")}</h2>
    ${i?`<p class="note">${E("diffNote")}</p>`:""}
    ${gi()?`<div class="lbform"><label for="runName">${E("liveName")}</label><div class="row"><input id="runName" maxlength="20" autocomplete="nickname" placeholder="${E("lbPh")}" value="${Gi(L.name||"")}"></div></div>`:""}
    <div class="diffs">${Xr.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${xn[s].name}</b><small>${xn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${E("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{let a=document.getElementById("runName");a&&a.value.trim()&&(L.name=a.value.trim().slice(0,20)),De=!1,Oe("start"),lo(s.dataset.diff)}),D("diffBack").onclick=()=>{De=e,n()}}D("menuDiff").onclick=()=>{Qn(!1),ag(()=>St(null))};function rg(){if(!b)return;let n=De;De=!0;let e={};for(let t of b.charms)e[t]=(e[t]||0)+1;St(`<h2>${E("sCharms")}</h2>
    ${b.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${pi[t].name}${i>1?` \xD7${i} <small>(${E("charmEff",{e:(2*(1-.5**i)).toLocaleString(uu())})})</small>`:""}</b><span>${pi[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${E("charmNone")}</p>`}
    <p class="note">${E("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${E("back")}</button></div>`),D("charmBack").onclick=()=>{St(null),De=n}}D("hCharmBox").onclick=rg;function zw(){if(!b)return;let n=De;De=!0,St(`<h2>${E("sWeather")}</h2>
    <ul class="achs">${Object.keys(kn).map(e=>`<li class="${e===b.weather?"got":""}"><b>${sg[e]} ${kn[e].name}${e===b.weather?` \xB7 ${E("tonight")}`:""}</b><span>${kn[e].info}</span></li>`).join("")}</ul>
    <p class="note">${E("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${E("back")}</button></div>`),D("weatherBack").onclick=()=>{St(null),De=n}}D("hWeatherBox").onclick=zw;D("menuCharms").onclick=()=>{Qn(!1),rg()};var og=()=>D("menuNews").classList.toggle("new",L.newsSeen!==jr);function lg(){let n=De,e=Cc||!b;De=!0,L.newsSeen=jr,rt(),og();let t=qa()==="de"?"de":"en";St(`<h2>${E("news")}</h2><div class="news">${gu.map(i=>`<h3>v${i.v}<small>${i.d}</small></h3><ul>${i[t].map(s=>`<li>${Gi(s)}</li>`).join("")}</ul>`).join("")}</div>
    <div class="acts"><button class="primary" id="newsBack">${E("back")}</button></div>`),D("newsBack").onclick=()=>{e?(De=n,Rn()):(St(null),De=n)}}D("menuNews").onclick=()=>{Qn(!1),lg()};var ld=()=>{D("menuIntro").textContent=E(L.introOff?"introOff":"introOn"),D("menuIntro").setAttribute("aria-pressed",String(!L.introOff))};D("menuIntro").onclick=()=>{L.introOff=!L.introOff,rt(),ld()};ld();var cd=()=>{D("menuTipsOff").textContent=E(L.tipsOff?"tipsOffLbl":"tipsOnLbl"),D("menuTipsOff").setAttribute("aria-pressed",String(!L.tipsOff))};D("menuTipsOff").onclick=()=>{L.tipsOff=!L.tipsOff,rt(),cd()};cd();D("menuTips").onclick=()=>{L.tut={},rt(),Ja(!1),D("menuTips").textContent=E("tipsDone"),setTimeout(()=>D("menuTips").textContent=E("tipsReset"),2500)};og();D("menuCode").onclick=()=>{Qn(!1);let n=De;De=!0,cg(()=>{St(null),De=n})};D("menuBoard").onclick=()=>{Qn(!1);let n=De;De=!0,so=()=>{St(null),De=n,so=Rn},Pc("all")};D("menuMode").onclick=()=>{if(b&&ls!=="mode"){ls="mode",od();return}Qn(!1),b&&b.daily?Gw():(Rc(),Oe("start"),ro())};D("menuRestart").onclick=()=>{if(b){if(ls!=="restart"){ls="restart",od();return}Qn(!1),Oe("start"),b.daily?ro():(L.run=null,cs(b.night,L.bonus,b.seed))}};D("menuQuit").onclick=()=>{Qn(!1),b&&!b.daily&&Rc(),b=null,De=!1,document.body.classList.remove("anxious","panic"),hu(!1),Rn()};function cg(n){L.cloud||(L.cloud=em(),rt(),Lm(!0)),St(`<h2>${E("saveCode")}</h2>
    <p class="note">${E("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${mu(L.cloud)}</b><button class="small" id="codeCopy">${E("copy")}</button></div>
    <p class="note" id="cloudStatus">${ja?E("codeSynced",{t:ja}):E("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${E("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${E("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${E("back")}</button></div>`),D("codeBack").onclick=n,D("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(mu(L.cloud)),D("codeCopy").textContent=E("copied")}catch{}};let e="";D("codeLoad").onclick=async()=>{let t=tm(D("codeIn").value);if(t.length!==8){D("codeStatus").textContent=E("codeBad");return}if(e!==t){e=t,D("codeLoad").textContent=E("sure"),D("codeStatus").textContent=E("codeWarn");return}D("codeLoad").disabled=!0,D("codeStatus").textContent=E("lbLoading");try{let i=await im(t);if(!i||typeof i!="object"){D("codeStatus").textContent=E("codeNone"),D("codeLoad").disabled=!1;return}localStorage.setItem($u,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){D("codeStatus").textContent=i.message,D("codeLoad").disabled=!1}}}function Gw(){Oe("start"),L.night>1||L.run?cs(L.night,L.bonus,L.seed,L.run):lo()}D("setBtn").onclick=n=>{n.stopPropagation(),Qn(!D("ctl").classList.contains("open"))};D("setClose").onclick=()=>Qn(!1);addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||Qn(!1)});function hg(){Is=Is===1?2:Is===2?3:1}function zu(){De=!De,Jr=!1,eo=!1}D("waveBtn").onclick=ao;D("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&Oi&&Ce[e.dataset.ghost]&&os(`${Ce[e.dataset.ghost].name}: ${Ce[e.dataset.ghost].info}`)});D("speedBtn").onclick=hg;D("pauseBtn").onclick=zu;var ug=()=>{document.body.classList.toggle("noinfo",!L.info),D("infoBtn").setAttribute("aria-pressed",String(L.info));let n=document.getElementById("descBtn");n&&n.setAttribute("aria-pressed",String(L.info))};D("infoBtn").onclick=()=>{L.info=!L.info,rt(),ug()};ug();var dg=()=>{D("autoBtn").setAttribute("aria-pressed",String(!!L.auto))};D("autoBtn").onclick=()=>{L.auto=!L.auto,rs=0,rt(),dg()};dg();var bu=-1,wm=null;function Hw(n){let e=!!(L.auto&&b&&b.state==="wave"),t=L.auto&&b&&b.state==="build"&&!sd()?Math.min(1,rs/n):0;e!==wm&&(wm=e,D("autoBtn").classList.toggle("run",e)),(Math.abs(t-bu)>.004||t===0!=(bu===0))&&(bu=t,D("autoBtn").querySelector(".ring").style.setProperty("--p",t.toFixed(3)))}var hd=()=>{let n=cu(),e=n?E("soundOff"):E("soundOn");D("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,D("soundBtn").title=e};function fg(n,e){n.dataset.html!==e&&(n.dataset.html=e,n.innerHTML=e)}function pg(n,e){n.dataset.tip!==e&&n.title!==e&&(n.title=e)}function mg(){let n=De?E("resume"):E("pause");fg(D("pauseBtn"),`<span class="ico ${De?"play":"pause"}"></span><span class="long"> ${n}</span>`),pg(D("pauseBtn"),n+" (P)"),D("pauseBtn").setAttribute("aria-pressed",String(De))}function gg(){let n=E("speed",{s:Is});fg(D("speedBtn"),`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${Is}`),pg(D("speedBtn"),n)}D("soundBtn").onclick=()=>{Vp(!cu()),hd()};hd();var ud=()=>{let n=L.low?E("gfxLow"):E("gfxFull");D("gfxBtn").textContent=n,D("gfxBtn").title=E("tGfx"),D("gfxBtn").setAttribute("aria-pressed",String(!!L.low))};function vg(n){L.low=!!n,rt(),document.body.classList.toggle("low",L.low),Mt.setPixelRatio(L.low?1:Math.min(2,devicePixelRatio)),Mt.shadowMap.enabled=!L.low,Qr=!0,Mi.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.needsUpdate=!0)}),Rs&&(Rs.visible=!L.low),jn&&(jn.visible=!L.low),Yu(),ud()}D("gfxBtn").onclick=()=>vg(!L.low);document.body.classList.toggle("low",!!L.low);ud();var gc=0,wu=0;function Vw(n){L.low||L.gfxHint||De||!b||b.state!=="wave"||(gc+=n,wu++,!(gc<8)&&(wu/gc<30&&(L.gfxHint=!0,rt(),os(E("gfxHint"))),gc=0,wu=0))}function St(n){let e=D("overlay");if(Cc=!1,!n){e.classList.remove("on","fade");return}D("ovBox").innerHTML=n,e.classList.add("on")}function cs(n,e,t=null,i=null){St(null),t==null&&(t=Math.random()*2**31|0),L.charmPending&&(L.charms=(L.charms||[]).concat(L.charmPending),L.charmPending=null,rt(),L.charms.length>=5&&Zt("charms5"));let s=L.themeHist||{},a=Object.keys(s).map(Number).filter(d=>d<n).sort((d,p)=>d-p).map(d=>s[d]),r=L.ruheAt||{},o=L.ruheEnd,c=r[n]!=null?{ruhe:r[n]}:o&&o.night===n-1?{prevRuhe:o.ruhe}:{};b=new Wr(n,t,e,{charms:L.charms||[],scale:L.scale||1,diff:L.diff||"normal",themeHist:a,...c}),L.ruheAt={...r,[n]:b.ruhe},L.themeHist={...s,[n]:b.themes},ng(),i&&i.night===n&&i.seed===t&&Kw(i),L.night=n,L.bonus=e,L.seed=t,i||(L.run=null),rt(),bg();let l=b.level.branches,h=b.level.spawns.length,f=E("wege",{n:l,sp:h});n===Xn?Un(E("lastNight",{wege:f}),5200):Un(E("nightBanner",{n,endless:n>Xn,wege:f}),4200),yg(4400),_g(b.weather==="klar"?4400:8200)}var Tc=()=>new Date().toISOString().slice(0,10);function ro(){St(null);let n=Tc();b=new Wr(ou,Fp(n),0,{daily:!0}),b.day=n,bg(),Un(E("dailyBanner",{day:n,wege:E("wege",{n:b.level.branches,sp:b.level.spawns.length})}),4200),yg(4400),_g(b.weather==="klar"?4400:8200)}function yg(n){if(b.weather==="klar")return;let e=b;setTimeout(()=>{b===e&&Un(E("weatherBanner",{name:kn[e.weather].name,info:kn[e.weather].info}),3600)},n)}var Gu=[],xg=n=>`${n>0?"+":"\u2212"}${Math.round(Math.abs(n)*100)} %`;function Ww(n){let e=Ht[n.kind];return`<b style="color:${"#"+e.color.toString(16).padStart(6,"0")}">\u{1F4F1} ${e.name}</b> <i>${e.fx}</i><br>${e.info}<br><span style="opacity:.75">${E("phoneTap")}</span>`}function Hu(n){return E("tileTip",{r:di[n.rar].name,k:n.good?E("tileGood"):E("tileBad"),v:xg(n.v),s:As[n.stat].name})}function $w(n){return`<b style="color:${"#"+di[n.rar].color.toString(16).padStart(6,"0")}">${di[n.rar].name} ${n.good?"\u25B2":"\u25BC"}</b> ${E("tileHere",{v:xg(n.v),s:As[n.stat].name})}`}function qw(){Gu.length=0;for(let n of b.tileMods){let e=new ut;e.position.copy(at(n.x,n.y,0));let t=di[n.rar].color,i=new G(new Mn(.4,.48,32),new Ie({color:t,transparent:!0,opacity:.85,side:ft,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,e.add(i);let s=new G(Dt,bi(t,.35));s.rotation.x=-Math.PI/2,s.scale.setScalar(1.1),s.position.y=.02,e.add(s);let a=new G(new ri(.11,.24,12),new Ie({color:n.good?7332e3:16738906}));n.good||(a.rotation.x=Math.PI),a.position.y=.4,e.add(a),Ze.add(e),Gu.push({m:n,g:e,ring:i,arrow:a,glow:s,born:mt})}}function Xw(){for(let n of Gu){let e=!!b.towerAt(n.m.x,n.m.y),t=mt-n.born;n.arrow.visible=!e,n.arrow.position.y=.4+Math.sin(mt*2.4+n.m.x)*.06,n.arrow.rotation.y+=.03;let i=Math.max(0,1-t/6);n.ring.scale.setScalar(1+i*.35*(.5+.5*Math.sin(mt*6))),n.glow.material.opacity=.25+i*.4+(n.m.rar>=2?.1*Math.sin(mt*3):0)}}function _g(n){let e=b,t=e.tileMods.length,i=e.towerMods,s=Object.keys(i.cost).find(o=>i.cost[o]>1),a=Object.keys(i.cost).find(o=>i.cost[o]<1),r=[];t&&r.push(E("tilesBanner",{n:t})),s&&r.push(E("towerUpBanner",{name:it[s].name,p:Math.round((i.cost[s]-1)*100)})),a&&r.push(E("towerDownBanner",{name:it[a].name,p:Math.round((1-i.cost[a])*100)})),i.locked&&r.push(E("towerLockBanner",{name:it[i.locked].name})),e.ghostMods.length&&r.push(E("ghostModsBanner")),r.length&&setTimeout(()=>{b===e&&Un(r.join(" "),4600)},n)}function bg(){Ec="",Jb(),qw(),Xm(),An(null),Ds(null),ta="",yc=5,Ks=0,D("hWege").textContent=b.level.branches,D("hSeed").textContent=b.daily?b.day:Jw(b.seed),Km(),setTimeout(Lw,300),setTimeout(Yw,2500)}function Yw(){if(!(!b||b.daily||b.night===1&&b.wave===0&&!Zn("upgrade"))){if(L.sellTip)return L.sellTip=!1,rt(),Jn("sell",16);if(b.tileMods.length&&!Zn("tile"))return Jn("tile",14);if(b.weather!=="klar"&&!Zn("weather"))return Jn("weather",14,{w:kn[b.weather].name,i:kn[b.weather].info});!Oi&&b.night>=2&&Jn("keys",14)}}function jw(n){n.daily||(n.state==="wave"&&n.ruhe<=6&&!n.light.used&&Jn("lowruhe",14),n.state==="build"&&n.night>=2&&n.towers.length&&n.towers.every(e=>e.level===1)&&n.towers.some(e=>n.mut>=n.upCost(e))&&Jn("upbuy",14))}var Zw=()=>`<div class="langs" role="group" aria-label="${E("lang")}">${Object.entries(Yr).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===qa()}">${e}</button>`).join("")}</div>`,Cc=!1;function wg(n){Yr[n]&&(L.lang=n,rt(),du(n),fu(),hd(),ud(),Rg(),ld(),cd(),D("langSel").value=qa(),b?(Xm(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),ta="",tg(),Qs()):Mg(),Cc&&Rn())}function Mg(){gg(),mg(),D("waveBtn").textContent=E("startWave",{n:1})}Mg();D("langSel").value=qa();D("langSel").onchange=n=>wg(n.target.value);D("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&wg(e.dataset.lang)});fu();function Rn(){let n=L.night>1||!!L.run,e=L.charms?L.charms.length:0,t=(i,s,a,r)=>`<button class="tcard ${s}" id="${i}"><b>${a}</b><small>${r}</small></button>`;St(`
    <h1>Nachtlicht</h1>
    ${Zw()}
    <p>${E("intro")}</p>
    <h3 class="tsec">${E("tPlay")}</h3>
    <div class="tplay">
      ${n?t("contBtn","primary",E("cont",{n:L.night,w:L.run&&L.run.wave?L.run.wave+1:0}),E("subCont",{d:xn[L.diff||"normal"].name,c:e})):""}
      ${t("newBtn",n?"":"primary",E("newRunT"),n?E("subNewWarn"):E("subNew"))}
      ${t("dailyBtn","",E("daily"),E("subDaily",{d:Tc()}))}
    </div>
    <h3 class="tsec">${E("tMore")}</h3>
    <div class="tmore">
      ${gi()?`<button id="boardBtn" class="small">${E("board")}</button>`:""}
      <button id="achBtn" class="small">${E("achTitle")} ${js.filter(i=>L.ach[i]).length}/${js.length}</button>
      <button id="newsBtn" class="small${L.newsSeen!==jr?" new":""}">${E("news")}</button>
      ${gi()?`<button id="codeBtn" class="small">${E("saveCode")}</button>`:""}
    </div>
    <details class="howto"${n||L.best?"":" open"}><summary>${E("tHow")}</summary>
    <p class="note">${E("introNote")}</p>
    <ul class="help">
      ${Oi?"":`<li>${E("hBuild")}</li>`}
      <li>${E("hTower")}</li>
      <li>${E("hNew")}</li>
      <li>${E("hDtypes")} ${Oi?E("hDtypesTouch"):E("hDtypesMouse")}</li>
      <li>${Oi?E("hMobile"):E("hCamera")}</li>
      ${Oi?"":`<li>${E("hKeys")}</li>`}
    </ul></details>
    ${L.best?`<p class="note">${E("best",{n:L.best})}${L.finished?E("bestDone"):""}</p>`:""}`),D("newsBtn").onclick=()=>lg(),Cc=!0,D("newBtn").onclick=()=>ag(Rn),D("boardBtn")&&(D("boardBtn").onclick=()=>Pc("all")),D("dailyBtn").onclick=()=>{Oe("start"),ro()},D("achBtn").onclick=Tg,D("codeBtn")&&(D("codeBtn").onclick=()=>cg(Rn)),n&&(D("contBtn").onclick=()=>{Oe("start");try{cs(L.night,L.bonus,L.seed,L.run)}catch(i){console.error(i),L.run=null,rt();try{cs(L.night,L.bonus,L.seed)}catch(s){console.error(s),lo(L.diff)}}}),so=Rn}var Ec="";function Rc(){if(!b||b.state!=="build"||b.daily)return;let n=[b.wave,Math.floor(b.mut),b.ruhe,b.cleared.length,b.offer&&b.offer.id,b.preview&&b.preview.length,b.nextMods.slow,b.nextMods.dmg,b.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==Ec&&(Ec=n,L.run={night:b.night,seed:b.seed,wave:b.wave,mut:b.mut,ruhe:b.ruhe,stats:b.stats,towers:b.towers.map(({type:e,x:t,y:i,level:s,path:a,spent:r,target:o,userSet:c})=>({type:e,x:t,y:i,level:s,path:a,spent:r,target:o,userSet:c})),cleared:b.cleared,mines:b.mines,lightUsed:b.light.used,offer:b.offer,nextMods:b.nextMods,preview:b.preview,scale:b.scale,shadows:b.extraShadows},rt())}function Kw(n){b.wave=n.wave,b.mut=n.mut,b.ruhe=n.ruhe,Object.assign(b.stats,n.stats);for(let[e,t]of n.cleared||[])b.tileAt(e,t)===fi&&(b.level.grid[t*b.level.W+e]=is,b.cleared.push([e,t]),b.level.clutter=b.level.clutter.filter(i=>!(i.x===e&&i.y===t)));b.light.used=!!n.lightUsed,b.mines=(n.mines||[]).filter(e=>e&&typeof e.owner=="string"),b.offer=n.offer||null,n.nextMods&&(b.nextMods=n.nextMods);for(let e of n.towers)!b.canBuild(e.x,e.y)||!it[e.type]||(b.towers.push({id:b.nextId++,cd:0,aim:null,...e}),b.occupied.add(e.x+","+e.y));n.scale&&(b.scale=n.scale),b.extraShadows=n.shadows||0,b.preview=n.preview!==void 0?n.preview:b.wave<b.waves?b.makeWave(b.wave+1):null}var Jw=n=>(n>>>0).toString(36).toUpperCase(),Gi=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function dd(){return gi()?`<div class="lbform"><label for="lbName">${E("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${E("lbPh")}" value="${Gi(L.name||"")}">
    <button id="lbSend">${E("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function Sg(n){!gi()||!D("lbSend")||(D("lbSend").onclick=async()=>{let e=D("lbName").value.trim();if(!e){D("lbStatus").textContent=E("lbNeedName");return}L.name=e,rt(),D("lbSend").disabled=!0,D("lbStatus").textContent=E("lbSending");try{await oo(n,b?.state!=="lost",!0)||await Yp({name:e,lvl:xn[L.diff||"normal"].lvl,...n}),D("lbStatus").textContent=E("lbDone"),Ac()}catch(t){D("lbStatus").textContent=t.message,D("lbSend").disabled=!1}})}var Mu=null,Mm=0;async function Ac(n,e=Mu){Mu=e;let t=D("lbBoard")||(()=>{let o=document.createElement("div");return o.id="lbBoard",D("ovBox").appendChild(o),o})();!t.querySelector("table")&&(t.innerHTML=`<p class="note">${E("lbLoading")}</p>`);let s=`<div class="langs lbtabs"><button class="small" data-lvl="" aria-pressed="${e==null}">${E("lbAllLvl")}</button>${Xr.map((o,c)=>`<button class="small" data-lvl="${c}" aria-pressed="${e===c}">${xn[o].name}</button>`).join("")}</div>`,a=o=>o.live&&o.updated_at&&Date.now()-new Date(o.updated_at).getTime()<1200*1e3,r=(o,c)=>`<tr class="${o.run_id&&o.run_id===L.runId?"me":""}"><td>${c}</td><td>${Gi(o.name)}${o.finished?` <span title="${E("morning")}">\u2600</span>`:""}${a(o)?` <span class="livetag" title="${E("liveTip")}">\u25CF ${E("liveTag")}</span>`:""}</td><td>${xn[Xr[o.lvl??1]]?xn[Xr[o.lvl??1]].name:""}</td><td>${o.nights|0}</td><td>${o.wave|0}</td><td>${o.leaked|0}</td></tr>`;try{let o=await Xp(20,e),c="";if(L.runId&&!o.some(l=>l.run_id===L.runId)){let l=await Kp(L.runId).catch(()=>null);l&&(e==null||l.lvl===e)&&(c=r(l,"\u2026"))}t.innerHTML=s+(o.length?`<table class="lb"><thead><tr><th>#</th><th>${E("cName")}</th><th>${E("cDiff")}</th><th>${E("cNights")}</th><th>${E("cWave")}</th><th>${E("cLeaked")}</th></tr></thead><tbody>${o.map((l,h)=>r(l,h+1)).join("")+c}</tbody></table>`:`<p class="note">${E("lbEmpty")}</p>`)}catch(o){t.innerHTML=s+`<p class="note">${Gi(o.message)}</p>`}if(t.querySelectorAll("[data-lvl]").forEach(o=>o.onclick=()=>Ac(n,o.dataset.lvl===""?null:+o.dataset.lvl)),n){let o=document.createElement("div");o.className="acts",o.innerHTML=`<button id="lbBack">${E("back")}</button>`,t.appendChild(o),D("lbBack").onclick=()=>so()}clearTimeout(Mm),Mm=setTimeout(()=>{document.body.contains(t)&&D("overlay").classList.contains("on")&&Ac(n,Mu)},15e3)}function Qw(){if(L.runId&&L.runToken)return;let n=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join("");L.runId=crypto.randomUUID?crypto.randomUUID():`${n(4)}-${n(2)}-4${n(2).slice(1)}-a${n(2).slice(1)}-${n(6)}`,L.runToken=n(24),rt()}var Su=!1;async function oo(n,e=!0,t=!1){if(!gi()||!L.name||!jp()||b&&b.daily||Su&&!t)return!1;Qw(),Su=!0;let i={run:L.runId,token:L.runToken,name:L.name,lvl:xn[L.diff||"normal"].lvl,live:e,...n};L.liveLast={nights:i.nights,wave:i.wave,killed:i.killed,leaked:i.leaked};try{return await Zp(i)}catch(s){if(t)throw s;return!1}finally{Su=!1}}var Sm=null;function Tm(){return Sm=Up(b.night,b.seed,L.charms||[]),`<div class="charmpick"><b>${E("charmTitle")}</b><span class="note">${E("charmNote")}</span>
    <div class="charms">${Sm.map(n=>`<button class="charm" data-charm="${n}"><b>${pi[n].name}</b><small>${pi[n].info}</small></button>`).join("")}</div></div>`}function Em(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{L.charmPending=n.dataset.charm,rt(),Oe("charm"),document.querySelectorAll("[data-charm]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))),D("nextBtn").disabled=!1})}function Zt(n){!L.ach||L.ach[n]||!js.includes(n)||(L.ach[n]=new Date().toISOString().slice(0,10),rt(),Oe("ach"),eM(`\u{1F3C6} ${E("achUnlocked",{name:fc(n).name})}`))}var Am=0;function eM(n){let e=D("toast");e.textContent=n,e.classList.add("on"),clearTimeout(Am),Am=setTimeout(()=>e.classList.remove("on"),3600)}function tM(){let n=b,e=n.night;Zt("night1"),e>=5&&Zt("night5"),e>=10&&Zt("night10"),e>=Xn&&Zt("morning"),e>=20&&Zt("night20"),e>=3&&n.stats.leaked===0&&Zt("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Zt("purist"),n.ruhe===1&&Zt("closecall"),L.life.killed+=n.stats.killed,rt(),L.life.killed>=2e3&&Zt("hunter")}function Tg(){let n=js.filter(e=>L.ach[e]).length;St(`<h2>${E("achTitle")} <small class="note">${n}/${js.length}</small></h2>
    <ul class="achs">${js.map(e=>`<li class="${L.ach[e]?"got":""}"><b>${L.ach[e]?"\u{1F3C6}":"\u25CB"} ${fc(e).name}</b><span>${fc(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${E("back")}</button></div>`),D("achBack").onclick=Rn}function nM(){if(b.state!=="won"&&b.state!=="lost"||b.ended)return;b.ended=!0;let n=b.state==="won";Oe(n?"win":"lose"),n&&Zt("daily"),L.life.killed+=b.stats.killed,rt();let e={day:b.day,won:n,wave:n?b.waves:Math.max(0,b.wave-1),ruhe:b.ruhe,killed:b.stats.killed};St(`
    <h2 class="${n?"":"bad"}">${n?E("dailyWon"):E("dailyLost")}</h2>
    <p>${E("dailyText",{w:b.wave,n:b.waves,r:b.ruhe,k:b.stats.killed})}</p>
    <p class="note">${E("dailyTomorrow")}</p>
    ${dd()}
    <div class="acts"><button class="primary" id="againBtn">${E("dailyAgain")}</button><button id="menuBtn">${E("menu")}</button></div>`),gi()&&D("lbSend")&&(D("lbSend").onclick=async()=>{let t=D("lbName").value.trim();if(!t){D("lbStatus").textContent=E("lbNeedName");return}L.name=t,rt(),D("lbSend").disabled=!0,D("lbStatus").textContent=E("lbSending");try{await Qp({name:t,...e}),D("lbStatus").textContent=E("lbDone"),Vu(e.day)}catch(i){D("lbStatus").textContent=i.message,D("lbSend").disabled=!1}},Vu(e.day)),D("againBtn").onclick=ro,D("menuBtn").onclick=Rn}async function Vu(n,e){let t=D("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",D("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${E("lbLoading")}</p>`;try{let i=await Jp(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${E("cName")}</th><th>${E("cWave")}</th><th>${E("cRuhe")}</th></tr></thead><tbody>${i.map((s,a)=>`<tr><td>${a+1}</td><td>${Gi(s.name)}${s.won?` <span title="${E("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${E("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Gi(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${E("back")}</button>`,t.appendChild(i),D("lbBack").onclick=()=>so()}}var so=()=>Rn();function Pc(n){St(`<h2>${E("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${E("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${E("boardToday")} \xB7 ${Tc()}</button></div>
    <p class="note">${n==="all"?E("boardNote"):E("dailyNote",{n:ou})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>Pc(e.dataset.board)),n==="all"?Ac(!0):Vu(Tc(),!0)}var Wu=(n,e)=>({nights:n,wave:e,killed:L.total.killed+(b?.stats.killed||0),leaked:L.total.leaked+(b?.stats.leaked||0)});function lo(n){L.runId&&L.liveLast&&oo(L.liveLast,!1,!0).catch(()=>{}),L.runId=null,L.runToken=null,L.liveLast=null,n&&(L.diff=n),L.total={killed:0,leaked:0},L.run=null,L.seed=null,L.charms=[],L.charmPending=null,L.themeHist={},L.ruheAt={},L.ruheEnd=null,L.introRun=[],L.ovShown=null,L.scale=1,rt(),cs(1,0)}function iM(){if(b.daily)return nM();if(b.state==="won"&&!b.ended){tM(),b.ended=!0;let n=Op(b);L.best=Math.max(L.best,b.night),L.night=b.night+1,L.bonus=n,L.seed=null,L.run=null,L.scale=b.scale,L.ruheEnd={night:b.night,ruhe:b.ruhe},L.total.killed+=b.stats.killed,L.total.leaked+=b.stats.leaked,rt(),b.daily||oo({nights:b.night,wave:0,killed:L.total.killed,leaked:L.total.leaked});let e=b,t=!!(e.lastKill&&Ce[e.lastKill].boss);setTimeout(()=>{b===e&&sM(n)},t?2400:1300)}else b.state==="lost"&&!b.ended&&aM()}function sM(n){if(Oe("win"),D("overlay").classList.add("fade"),b.night===Xn){L.finished=!0,rt(),St(`
      <h1>${E("mTitle")}</h1>
      <p>${E("mText1")}</p>
      <p>${E("mText2",{k:L.total.killed,l:L.total.leaked})}</p>
      <p class="note">${E("mNote")}</p>
      ${Tm()}
      ${dd()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${E("endless")}</button><button id="restartBtn">${E("restart")}</button><button id="menuBtn">${E("menu")}</button></div>`),Sg({nights:Xn,wave:0,killed:L.total.killed,leaked:L.total.leaked}),Em(),D("nextBtn").onclick=()=>cs(b.night+1,n),D("restartBtn").onclick=lo,D("menuBtn").onclick=Rn;return}St(`
      <h2>${E("wTitle")}</h2>
      <p>${E("wText",{k:b.stats.killed,l:b.stats.leaked})}</p>
      <p>${E("wCarry",{b:n})}</p>
      ${b.night+1===Xn?`<p><b>${E("wLast")}</b></p>`:""}
      ${Tm()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${E("nightBtn",{n:b.night+1})}</button><button id="menuBtn">${E("menu")}</button></div>`),D("nextBtn").onclick=()=>cs(b.night+1,n),D("menuBtn").onclick=Rn,Em()}function aM(){b.ended=!0,Oe("lose"),L.run=null,L.life.killed+=b.stats.killed,Zn("sell")||(L.sellTip=!0),rt(),oo(Wu(b.night-1,b.wave),!1,!0).catch(()=>{}),L.life.killed>=2e3&&Zt("hunter"),St(`
      <h2 class="bad">${E("lTitle")}</h2>
      <p>${E("lText",{n:b.night,w:b.wave,k:b.stats.killed})}</p>
      <p class="note">${E("lNote")}</p>
      ${dd()}
      <div class="acts"><button class="primary" id="retryBtn">${E("retry",{n:b.night})}</button><button id="restartBtn">${E("restart")}</button></div>`),Sg(Wu(b.night-1,b.wave)),D("retryBtn").onclick=()=>cs(b.night,L.bonus,b.seed),D("restartBtn").onclick=lo}var Tu=new It,Eu=new Set,Kr=[],rM=Object.keys(Ht),Cm=performance.now(),rs=0,Au=0;function fd(n){let e=Math.max(0,Math.min(.05,(n-Cm)/1e3));if(Cm=n,mt+=e,b){if(!De&&b.state==="wave"){let s=Is*2;for(let a=0;a<s;a++)b.step(e/2),Mc()}else Mc();let t=b.offer?Fw:4;b.state==="build"&&L.auto&&!De&&!sd()?(rs+=e,rs>t&&(rs=0,ao())):rs=0;let i=D("offerCount");Hw(t),Uw(e),Qm.matches&&!De&&n-Bu>4e3&&(Bu=n,eg()),Nw(),i&&(i.textContent=b.offer&&L.auto&&b.state==="build"?E("offerAuto",{s:Math.max(0,Math.ceil(t-rs))}):""),lM(e),oM(e),Vw(e),Au-=e,(b.state!=="wave"||De||Au<=0)&&(Au=.12,tg()),iM(),Rc()}if(vw(e),Kn.update(),Mt.shadowMap.enabled){let t=b?b.towers.length+":"+b.towers.reduce((i,s)=>i+s.level,0)+":"+b.cleared.length+":"+(Ze&&Ze.id):"";t!==am&&(am=t,Qr=!0),vu-=e,(Qr||vu<=0)&&(Mt.shadowMap.needsUpdate=!0,Qr=!1,vu=.25)}Mt.render(Mi,bn),requestAnimationFrame(fd)}var vc=0;function oM(n){let e=b.state==="wave"&&b.ruhe<=6,t=e&&b.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),hu(e),!e||De){vc=0;return}vc-=n,vc<=0&&(vc=t?.7:1.05,Oe("heart"))}function lM(n){nw(n);let e=De?0:n*(b.state==="wave"?Is:1);Eu.clear();for(let l of b.towers)l.aim&&Eu.add(l.aim);for(let l of b.ghosts){let h=zi.get(l.id);if(!h)continue;let f=at(l.x,l.y),d=f.x-h.root.position.x,p=f.z-h.root.position.z;d*d+p*p>1e-6&&(h.g.rotation.y=ui.lerp(h.g.rotation.y,Math.atan2(-p,d),.2)),h.root.position.copy(f),h.phase+=e*3,h.g.position.set(0,h.hover+Math.sin(h.phase)*.07,0),h.anim&&h.anim(h,e,l);let u=Ce[l.type].size*2;h.g.scale.x<u&&h.g.scale.setScalar(Math.min(u,h.g.scale.x+n*3));let v=Ce[l.type].color,m=l.stun>0?16777215:l.burn>0||l.heatT>0?16752736:l.glueT>0?16743072:l.slow>0?10481888:v;if(h.body.material.emissiveIntensity=m!==v?.9:h.body.userData.glow,h.body.material.color.setHex(m),h.body.material.opacity=l.visible?h.baseOpacity:.1+.05*Math.sin(mt*5+l.id),h.mark.visible=l.mark>0&&l.visible,Kr.length=0,l.bf)for(let g of rM)l.bf[g]>0&&Kr.push(g);if(h.aura.visible=Kr.length>0&&l.visible,h.aura.visible){let g=Kr[Math.floor(mt*1.5)%Kr.length];h.aura.material.color.setHex(Ht[g].color),h.aura.material.opacity=.55+.3*Math.sin(mt*6+l.id),h.aura.rotation.z+=e*2}if(h.tfg.visible=l.visible&&l.tsh>0,h.tfg.visible){let g=Math.min(1,l.tsh/l.tshMax);h.tfg.scale.x=.68*g,h.tfg.position.x=-.34*(1-g)}if(h.shield&&(h.shield.visible=l.shield>0,h.shield.scale.setScalar(.7+.3*l.shield/l.shieldMax),h.shield.material.opacity=.15+.1*Math.sin(mt*4)),h.extra&&(h.extra.rotation.z+=e*2),h.bar.visible=l.visible,l.visible){let g=Eu.has(l)||l.lastHit!==void 0&&b.waveTime-l.lastHit<.6;h.bar.position.y=u*1.15+.25,h.bar.quaternion.copy(bn.quaternion),h.bar.scale.setScalar(g?1.55:1.2);let x=Math.max(0,l.hp/l.max);if(h.fg.scale.x=.68*x,h.fg.position.x=-.34*(1-x),h.fg.material.color.setHex(g?16727406:10133677),h.fg.material.opacity=g?1:.6,h.bg.material.opacity=g?.8:.35,h.sfg){let S=Math.max(0,l.shield/l.shieldMax);h.sbg.visible=h.sfg.visible=S>0,h.sfg.scale.x=.68*S,h.sfg.position.x=-.34*(1-S),h.sfg.material.color.setHex(g?4176127:8362668),h.sfg.material.opacity=g?1:.6,h.sbg.material.opacity=g?.8:.35}}}for(let[l,h]of zi)if(h.dying>0){if(h.dying-=n,h.dyingMax>1){let f=h.dying/h.dyingMax;h.g.position.y+=n*.8,h.g.rotation.z=Math.sin(mt*40)*.08*f,h.g.scale.multiplyScalar(1-n*.6),h.body.material.opacity=Math.max(0,Math.min(1,f*1.4)),Math.random()<n*14&&xi(h.root.position.clone().setY(.6+Math.random()),h.dyCol,3)}else h.g.position.y+=n*2,h.body.material.opacity=Math.max(0,h.dying*1.6);h.bar.visible=!1,h.dying<=0&&Nu(l)}for(let l of b.towers){let h=wi.get(l.id)||Ku(l);h.pop>1&&(h.pop=Math.max(1,h.pop-n*2),h.g.scale.setScalar(h.pop));let f=l.level<ki&&b.mut>=b.upCost(l);if(h.up.visible=f,f){let d=.5+.5*Math.sin(mt*3.2+l.id);h.up.material.opacity=.35+.5*d,h.up.scale.setScalar(1+.12*d)}if(l.type==="lampe"&&l.aim&&l.aim.alive){let d=Math.atan2(-(l.aim.y-l.y),l.aim.x-l.x);h.head.rotation.y=ui.lerp(h.head.rotation.y,d,.25)}else if(l.type==="kette")h.head.rotation.y+=n*.8;else if(l.type==="leuchtturm")l.aim&&l.aim.alive?h.head.rotation.y=ui.lerp(h.head.rotation.y,Math.atan2(-(l.aim.y-l.y),l.aim.x-l.x),.2):h.head.rotation.y+=n*.9;else if(l.type==="atem"){h.pulse=Math.max(0,h.pulse-n*1.5);let d=1+Math.sin(mt*1.4)*.08+h.pulse*.25;h.head.userData.orb.scale.setScalar(d),h.head.position.y=Math.sin(mt*1.4)*.04}else if(l.type==="nachtlicht")h.glow.material.opacity=.3+Math.sin(mt*2+l.id)*.05;else if(l.type==="tagebuch")h.head.rotation.y+=n*.6,h.head.position.y=.55+Math.sin(mt*1.6+l.id)*.05;else if(l.type==="spieluhr")h.head.rotation.y+=n*(h.pulse>0?4:.7);else if(l.type==="kerze"){let d=1+Math.sin(mt*13+l.id)*.08+Math.sin(mt*7.3)*.05;h.head.userData.flame.scale.set(.8*d,1.6*d,.8*d)}else if(l.type==="lavalampe")h.head.children.forEach((d,p)=>{d.position.y=(mt*.12+p*.33)%1*.42-.12+.05});else if(l.type==="projektor")h.head.rotation.y+=n*.35;else if(l.type==="wecker")h.head.userData.hand.rotation.z=-mt*1.2,h.head.rotation.z=h.pulse>0?Math.sin(mt*50)*.12*h.pulse:0;else if(l.type==="traumfaenger")h.head.rotation.y=Math.sin(mt*.8+l.id)*.4;else if(l.type==="plasma"){let d=(l.beams||[]).filter(p=>p.g.alive).length;if(h.head.userData.core.scale.setScalar(1+d*.25+Math.sin(mt*20)*.1*Math.min(1,d)),h.zap=(h.zap||0)-n,d&&h.zap<=0&&b.state==="wave"){h.zap=.07;let p=at(l.x,l.y,.66);for(let u of l.beams)u.g.alive&&Om(p,_n(u.g),(u.k||1)>1.8?16777215:13662975)}}else l.type==="wunderkerze"&&(h.head.rotation.y+=n*6,h.head.userData.halo.scale.setScalar(.45+Math.random()*.15));if(h.pulse>0&&l.type!=="atem"&&(h.pulse=Math.max(0,h.pulse-n*2)),h.drones.length){let d=b.stats_(l),p=b.dronePos(l,d);h.drones.forEach((u,v)=>{u.visible=v<p.length,u.visible&&(u.position.copy(at(p[v].x,p[v].y,.75+Math.sin(mt*3+v)*.05)),u.rotation.y+=n*9)})}}fw();for(let l=ea.length-1;l>=0;l--){let h=ea[l];if(h.life-=n,h.life<=0){Um(l);continue}h.update(h,h.life/h.max,n)}let t=L.low?[]:jn.userData.items,i=b.state==="build"?1:.25;jn.material.opacity=ui.lerp(jn.material.opacity,.8*i,.05),t.forEach((l,h)=>{l.d=(l.d+n*1.6)%(l.ro.len-1);let f=l.ro.tiles,d=Math.floor(l.d),p=l.d-d,u=f[d],v=f[d+1];Tu.position.copy(at(u[0]+(v[0]-u[0])*p,u[1]+(v[1]-u[1])*p,.05+Math.sin(mt*4+h)*.04)),Tu.updateMatrix(),jn.setMatrixAt(h,Tu.matrix)}),t.length&&(jn.instanceMatrix.needsUpdate=!0),Fi.shake>0?(Fi.shake-=n,Fi.g.rotation.z=Math.sin(mt*60)*.04*Fi.shake,Fi.glow.material.color.setHex(16733542)):(Fi.g.rotation.z=0,Fi.glow.material.color.setHex(16765578)),Fi.glow.material.opacity=.35+Math.min(1,b.ruhe/20)*.35,bw();let s=null;if(st&&wt){let l=b.canBuild(st.x,st.y)&&b.mut>=it[wt].cost;if(Yn.visible=!0,Yn.position.copy(at(st.x,st.y,.02)),Yn.material.color.setHex(l?8188064:16737911),b.canBuild(st.x,st.y)){let h=b.statsFor(wt,1,null,st.x,st.y).range;s=h<50?{x:st.x,y:st.y,r:h,type:wt}:null}}else We&&We.clutter?(Yn.visible=!0,Yn.position.copy(at(We.x,We.y,.02)),Yn.material.color.setHex(16765562)):Yn.visible=!1;if(We&&!We.clutter){let l=b.stats_(We).range;s=l<50?{x:We.x,y:We.y,r:l,type:We.type}:null}let a=s&&s.type!=="kuscheltier"?s.x+","+s.y+","+s.r.toFixed(2)+","+b.level.routes.length:"";if(a!==Iu){Iu=a;let l=0;if(a){let h=za(s.type,1,null).minRange||0,f=new Set,d=new It;for(let p of b.level.routes)for(let[u,v]of p.tiles){let m=u+","+v,g=(u-s.x)**2+(v-s.y)**2;f.has(m)||g>s.r*s.r||g<h*h||l>=400||(f.add(m),d.position.copy(at(u,v,.025)),d.rotation.set(-Math.PI/2,0,0),d.updateMatrix(),Bi.setMatrixAt(l++,d.matrix))}}Bi.count=l,Bi.instanceMatrix.needsUpdate=!0}Bi.visible=!!a&&Bi.count>0;let r=s&&s.type==="kuscheltier";if(Js.visible=!!s&&!r,s&&(Js.position.copy(at(s.x,s.y,.03)),Js.scale.setScalar(s.r)),Ps.visible=!!r,r){let l=new It,h=0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++)!d&&!f||(l.position.copy(at(s.x+d,s.y+f,.03)),l.rotation.set(-Math.PI/2,0,0),l.updateMatrix(),Ps.setMatrixAt(h++,l.matrix));Ps.instanceMatrix.needsUpdate=!0,Ps.material.opacity=.4+.12*Math.sin(mt*4)}let o=null;if(We&&!We.clutter&&We.level<ki&&s){let l=D("panel").querySelector(".pathbtn:hover,#upBtn:hover");if(l){let h=l.dataset.p||We.path,f=b.statsFor(We.type,We.level+1,h,We.x,We.y).range;f<50&&Math.abs(f-s.r)>.01&&(o=f)}}_i.visible=o!=null,o!=null?(_i.position.copy(at(We.x,We.y,.035)),_i.scale.setScalar(o),_i.material.color.setHex(o>s.r?8188064:16747130),_i.material.opacity=.55+.3*Math.sin(mt*5),as.visible=!0,as.position.copy(_i.position),as.scale.setScalar(o),as.material.color.copy(_i.material.color)):as.visible=!1,Mt.domElement.style.cursor=wt?"crosshair":st&&(b.towerAt(st.x,st.y)||b.phoneAt(st.x,st.y)||b.tileAt(st.x,st.y)===fi)?"pointer":"grab",Xw();for(let[l,h]of no){if(!b.phones.includes(h.p)){zm(l);continue}let f=.5+.5*Math.sin(mt*9);h.screen.material.color.setHex(Ht[h.p.kind].color).offsetHSL(0,0,.15*f),h.glow.material.opacity=.4+.5*f,h.ring.material.opacity=.2+.2*f,h.g.position.y=Math.abs(Math.sin(mt*18))*.03*f}let c=b.light.t>0?Math.min(1,b.light.t*2):0;if(b.weather==="gewitter"&&b.state==="wave"&&!De&&!qu&&(yc-=n,yc<=0&&(yc=7+Math.random()*9,Ks=.35,setTimeout(()=>Oe("thunder"),250))),Ks>0&&(Ks-=n,c=Math.max(c,Ks>.2||Ks>.05&&Ks<.12?1.3:0)),Pu.intensity=ui.lerp(Pu.intensity,.9+c*1.6,.25),Lu.intensity=ui.lerp(Lu.intensity,.6+c*1,.25),Rs&&!L.low){let l=Rs.geometry.attributes.position;for(let h=0;h<l.count;h++){let f=l.getY(h)-n*9;f<0&&(f+=9),l.setY(h,f)}l.needsUpdate=!0}}window.NL={updatePrompt:(n,e)=>Cg(n,e),setLow:vg,get game(){return b},startDaily:ro,unlock:Zt,achScreen:Tg,boardScreen:Pc,get save(){return L},lb:on,titleScreen:()=>Rn(),startNight:cs,startWave:ao,setBuild:Ds,select:An,renderer:Mt,scene:Mi,camera:bn,controls:Kn,frame:()=>fd(performance.now())};var Eg=D("build").textContent.includes("__BUILD"),Cu=D("ver").dataset.sha||"",Ag=null,Ru=!1;async function cM(){if(!(Eg||Ru||!Cu||Cu.includes("__"))){Ru=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==Cu&&e.sha!==Ag&&Cg(e.sha,e.notes)}}catch{}finally{Ru=!1}}}var Rm=n=>String(n).split(".").reduce((e,t)=>e*1e3+(+t||0),0);function hM(n){if(!Array.isArray(n))return"";let e=qa()==="de"?"de":"en",t=n.filter(i=>i&&Rm(i.v)>Rm(jr)&&Array.isArray(i[e])).slice(0,4);return t.length?`<div class="news upd">${t.map(i=>`<h3>v${Gi(i.v)}</h3><ul>${i[e].map(s=>`<li>${Gi(s)}</li>`).join("")}</ul>`).join("")}</div>`:""}function Cg(n,e){if(!b||b.state!=="build"||D("overlay").classList.contains("on"))return;let t=De;De=!0,St(`<h2>${E("updTitle")}</h2>${hM(e)}<p>${E("updText")}</p>
    <div class="acts"><button id="updLater">${E("updLater")}</button><button class="primary" id="updNow">${E("updNow")}</button></div>`),D("updNow").onclick=()=>{Ec="",Rc(),rt(),location.reload()},D("updLater").onclick=()=>{Ag=n,St(null),De=t}}function Rg(){Eg&&(D("build").textContent=E("local"))}Rg();Rn();requestAnimationFrame(fd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

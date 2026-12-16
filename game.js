(()=>{var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$u=0,Rc=1,qu=2;var Ms=1,Yu=2,ur=3,rs=0,pn=1,Mt=2,Ss=0,dr=1,an=2,Pc=3,Ic=4,Zu=5;var ws=100,Ju=101,ju=102,Ku=103,Qu=104,ed=200,td=201,nd=202,id=203,Lc=204,Dc=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,ro=0,ao=1,oo=2,Qs=3,lo=4,co=5,ho=6,uo=7,Nc=0,fd=1,pd=2,ui=0,Uc=1,Fc=2,Oc=3,Bc=4,kc=5,zc=6,Gc=7;var Vc=300,Ts=301,fr=302,Bo=303,ko=304,fo=1e3,ri=1001,po=1002,jt=1003,md=1004;var la=1005;var un=1006,zo=1007;var Di=1008;var gn=1009,Hc=1010,Wc=1011,pr=1012,Go=1013,$n=1014,Dn=1015,qn=1016,Vo=1017,Ho=1018,Es=1020,Xc=35902,$c=35899,qc=1021,Yc=1022,Yn=1023,Ai=1026,Ni=1027,Wo=1028,Xo=1029,as=1030,$o=1031;var qo=1033,ca=33776,ha=33777,ua=33778,da=33779,Yo=35840,Zo=35841,Jo=35842,jo=35843,Ko=36196,Qo=37492,el=37496,tl=37488,nl=37489,fa=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,_l=37821,xl=36492,yl=36494,vl=36495,bl=36283,Ml=36284,pa=36285,Sl=36286;var Fr=2300,mo=2301,io=2302,vc=2303,bc=2400,Mc=2401,Sc=2402;var gd=3200;var wl=0,_d=1,Ui="",Jt="srgb",Or="srgb-linear",Br="linear",ut="srgb";var so=7680;var xd=519,yd=512,vd=513,bd=514,Zc=515,Md=516,Sd=517,Jc=518,jc=519,wd=35044;var Kc="300 es",Ln=2e3,er=2001;function Xp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=kr("canvas");return n.style.display="block",n}var pu={},tr=null;function Qc(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function Ed(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=Ed(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=Ed(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Dr(...n){let e=n.join(" ");e in pu||(pu[e]=!0,De(...n))}function Ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cd={[ro]:ro,[oo]:ho,[lo]:lo,[Qs]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:Qs},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Nr=Math.PI/180,nr=180/Math.PI;function mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function eh(n,e){return(n%e+e)%e}function qp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Yp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function Zp(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function Jp(n,e=1){return e-Math.abs(eh(n,e*2)-e)}function jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function em(n,e){return n+Math.random()*(e-n)}function tm(n){return n*(.5-Math.random())}function nm(n){n!==void 0&&(mu=n);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(n){return n*Nr}function sm(n){return n*nr}function rm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function th(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function om(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),m=r((e-i)/2),p=a((e-i)/2),u=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*m,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*m,o*c);break;case"ZXZ":n.set(l*m,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*u,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(n,e){if(e.constructor===Float32Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pd(n,e){if(e.constructor===Float32Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Zn={DEG2RAD:Nr,RAD2DEG:nr,generateUUID:mr,clamp:Ye,euclideanModulo:eh,mapLinear:qp,inverseLerp:Yp,lerp:Ur,damp:Zp,pingpong:Jp,smoothstep:jp,smootherstep:Kp,randInt:Qp,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:am,floorPowerOfTwo:th,setQuaternionFromProperEuler:om,normalize:Pd,denormalize:Rd},oh=class oh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Ce=oh,Mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],p=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(m!==_||l!==p||c!==u||h!==g){let d=l*p+c*u+h*g+m*_;d<0&&(p=-p,u=-u,g=-g,_=-_,d=-d);let f=1-o;if(d<.9995){let y=Math.acos(d),S=Math.sin(y);f=Math.sin(f*y)/S,o=Math.sin(o*y)/S,l=l*f+p*o,c=c*f+u*o,h=h*f+g*o,m=m*f+_*o}else{l=l*f+p*o,c=c*f+u*o,h=h*f+g*o,m=m*f+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=y,c*=y,h*=y,m*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*u-c*p,e[t+1]=l*g+h*p+c*m-o*u,e[t+2]=c*g+h*u+o*p-l*m,e[t+3]=h*g-o*m-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*m+c*u*g,this._y=c*u*m-p*h*g,this._z=c*h*g+p*u*m,this._w=c*h*m-p*u*g;break;case"YXZ":this._x=p*h*m+c*u*g,this._y=c*u*m-p*h*g,this._z=c*h*g-p*u*m,this._w=c*h*m+p*u*g;break;case"ZXY":this._x=p*h*m-c*u*g,this._y=c*u*m+p*h*g,this._z=c*h*g+p*u*m,this._w=c*h*m-p*u*g;break;case"ZYX":this._x=p*h*m-c*u*g,this._y=c*u*m+p*h*g,this._z=c*h*g-p*u*m,this._w=c*h*m+p*u*g;break;case"YZX":this._x=p*h*m+c*u*g,this._y=c*u*m+p*h*g,this._z=c*h*g-p*u*m,this._w=c*h*m-p*u*g;break;case"XZY":this._x=p*h*m-c*u*g,this._y=c*u*m-p*h*g,this._z=c*h*g+p*u*m,this._w=c*h*m+p*u*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],p=i+o+m;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>m){let u=2*Math.sqrt(1+i-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>m){let u=2*Math.sqrt(1+o-i-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+m-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var N=lh,Ql=new N,gu=new Mn,ch=class ch{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],p=i[2],u=i[5],g=i[8],_=s[0],d=s[3],f=s[6],y=s[1],S=s[4],M=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*d+o*S+l*T,r[6]=a*f+o*M+l*x,r[1]=c*_+h*y+m*A,r[4]=c*d+h*S+m*T,r[7]=c*f+h*M+m*x,r[2]=p*_+u*y+g*A,r[5]=p*d+u*S+g*T,r[8]=p*f+u*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=t*m+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=m*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var Oe=ch,ec=new Oe,_u=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:e,whitePoint:i,transfer:Br,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var Qe=lm();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=kr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var hm=0,nc=new N,dn=class n extends Wn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=un,a=Di,o=Yn,l=gn,c=n.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=mr(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Vc;dn.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],p=l[1],u=l[5],g=l[9],_=l[2],d=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(u+1)/2,A=(f+1)/2,T=(h+p)/4,x=(m+_)/4,w=(g+d)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,t),this}let y=Math.sqrt((d-g)*(d-g)+(m-_)*(m-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(m-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var Et=hh,_o=class extends Wn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends _o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oo=class Oo{constructor(e,t,i,s,r,a,o,l,c,h,m,p,u,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,m,p,u,g,_,d)}set(e,t,i,s,r,a,o,l,c,h,m,p,u,g,_,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,u=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=u+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,u=l*m,g=c*h,_=c*m;t[0]=p+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,u=l*m,g=c*h,_=c*m;t[0]=p-_*o,t[4]=-a*m,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,u=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+_,t[1]=l*m,t[5]=_*c+p,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-p*m,t[8]=g*m+u,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*m+g,t[10]=p-_*m}else if(e.order==="XZY"){let p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=p*m+_,t[5]=a*h,t[9]=u*m-g,t[2]=g*m-u,t[6]=o*h,t[10]=_*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,dm)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),$i.crossVectors(i,vn),$i.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),$i.crossVectors(i,vn)),$i.normalize(),La.crossVectors(vn,$i),s[0]=$i.x,s[4]=La.x,s[8]=vn.x,s[1]=$i.y,s[5]=La.y,s[9]=vn.y,s[2]=$i.z,s[6]=La.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],p=i[9],u=i[13],g=i[2],_=i[6],d=i[10],f=i[14],y=i[3],S=i[7],M=i[11],A=i[15],T=s[0],x=s[4],w=s[8],B=s[12],L=s[1],F=s[5],z=s[9],O=s[13],R=s[2],H=s[6],Y=s[10],X=s[14],re=s[3],$=s[7],ee=s[11],ie=s[15];return r[0]=a*T+o*L+l*R+c*re,r[4]=a*x+o*F+l*H+c*$,r[8]=a*w+o*z+l*Y+c*ee,r[12]=a*B+o*O+l*X+c*ie,r[1]=h*T+m*L+p*R+u*re,r[5]=h*x+m*F+p*H+u*$,r[9]=h*w+m*z+p*Y+u*ee,r[13]=h*B+m*O+p*X+u*ie,r[2]=g*T+_*L+d*R+f*re,r[6]=g*x+_*F+d*H+f*$,r[10]=g*w+_*z+d*Y+f*ee,r[14]=g*B+_*O+d*X+f*ie,r[3]=y*T+S*L+M*R+A*re,r[7]=y*x+S*F+M*H+A*$,r[11]=y*w+S*z+M*Y+A*ee,r[15]=y*B+S*O+M*X+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],p=e[10],u=e[14],g=e[3],_=e[7],d=e[11],f=e[15],y=l*u-c*p,S=o*u-c*m,M=o*p-l*m,A=a*u-c*h,T=a*p-l*h,x=a*m-o*h;return t*(_*y-d*S+f*M)-i*(g*y-d*A+f*T)+s*(g*S-_*A+f*x)-r*(g*M-_*T+d*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],p=e[10],u=e[11],g=e[12],_=e[13],d=e[14],f=e[15],y=t*o-i*a,S=t*l-s*a,M=t*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,w=h*_-m*g,B=h*d-p*g,L=h*f-u*g,F=m*d-p*_,z=m*f-u*_,O=p*f-u*d,R=y*O-S*z+M*F+A*L-T*B+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*O-l*z+c*F)*H,e[1]=(s*z-i*O-r*F)*H,e[2]=(_*x-d*T+f*A)*H,e[3]=(p*T-m*x-u*A)*H,e[4]=(l*L-a*O-c*B)*H,e[5]=(t*O-s*L+r*B)*H,e[6]=(d*M-g*x-f*S)*H,e[7]=(h*x-p*M+u*S)*H,e[8]=(a*z-o*L+c*w)*H,e[9]=(i*L-t*z-r*w)*H,e[10]=(g*T-_*M+f*y)*H,e[11]=(m*M-h*T-u*y)*H,e[12]=(o*B-a*F-l*w)*H,e[13]=(t*F-i*B+s*w)*H,e[14]=(_*S-g*A-d*y)*H,e[15]=(h*A-m*S+p*y)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,p=r*c,u=r*h,g=r*m,_=a*h,d=a*m,f=o*m,y=l*c,S=l*h,M=l*m,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+f))*A,s[1]=(u+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(p+f))*T,s[6]=(d+y)*T,s[7]=0,s[8]=(g+S)*x,s[9]=(d-y)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,m=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=m,zn.elements[9]*=m,zn.elements[10]*=m,t.setFromRotationMatrix(zn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(i-s),p=(t+e)/(t-e),u=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(t-e),m=2/(i-s),p=-(t+e)/(t-e),u=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ln)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Oo.prototype.isMatrix4=!0;var dt=Oo,ks=new N,zn=new dt,um=new N(0,0,0),dm=new N(1,1,1),$i=new N,La=new N,vn=new N,yu=new dt,vu=new Mn,Ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,bu=new N,zs=new Mn,bi=new dt,Da=new N,Er=new N,pm=new N,mm=new Mn,Mu=new N(1,0,0),Su=new N(0,1,0),wu=new N(0,0,1),Tu={type:"added"},gm={type:"removed"},Gs={type:"childadded",child:null},ic={type:"childremoved",child:null},Rt=class n extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Ci,i=new Mn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Oe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Er,Da,this.up):bi.lookAt(Da,Er,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(bi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gm),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new N(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,i),f=this._getHandJoint(c,_);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function sc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=eh(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sc(a,r,e+1/3),this.g=sc(a,r,e),this.b=sc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Id[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Qe.workingToColorSpace(rn.copy(this),e),Math.round(Ye(rn.r*255,0,255))*65536+Math.round(Ye(rn.g*255,0,255))*256+Math.round(Ye(rn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Jt){Qe.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Na);let i=Ur(qi.h,Na.h,t),s=Ur(qi.s,Na.s,t),r=Ur(qi.l,Na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ke;ke.NAMES=Id;var Gr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new N,Mi=new N,rc=new N,Si=new N,Vs=new N,Hs=new N,Eu=new N,ac=new N,oc=new N,lc=new N,cc=new Et,hc=new Et,uc=new Et,ji=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),Mi.subVectors(i,t),rc.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(Mi),l=Gn.dot(rc),c=Mi.dot(Mi),h=Mi.dot(rc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,i),uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),Mi.subVectors(e,t),Gn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Gn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Hs.subVectors(r,i),ac.subVectors(e,i);let l=Vs.dot(ac),c=Hs.dot(ac);if(l<=0&&c<=0)return t.copy(i);oc.subVectors(e,s);let h=Vs.dot(oc),m=Hs.dot(oc);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Vs,a);lc.subVectors(e,r);let u=Vs.dot(lc),g=Hs.dot(lc);if(g>=0&&u<=g)return t.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Hs,o);let d=h*g-u*m;if(d<=0&&m-h>=0&&u-g>=0)return Eu.subVectors(r,s),o=(m-h)/(m-h+(u-g)),t.copy(s).addScaledVector(Eu,o);let f=1/(d+_+p);return a=_*f,o=p*f,t.copy(i).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Fa.subVectors(this.max,Ar),Ws.subVectors(e.a,Ar),Xs.subVectors(e.b,Ar),$s.subVectors(e.c,Ar),Yi.subVectors(Xs,Ws),Zi.subVectors($s,Xs),_s.subVectors(Ws,$s);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-_s.z,_s.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,_s.z,0,-_s.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-_s.y,_s.x,0];return!dc(t,Ws,Xs,$s,Fa)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,Ws,Xs,$s,Fa))?!1:(Oa.crossVectors(Yi,Zi),t=[Oa.x,Oa.y,Oa.z],dc(t,Ws,Xs,$s,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new N,new N,new N,new N,new N,new N,new N,new N],Vn=new N,Ua=new ai,Ws=new N,Xs=new N,$s=new N,Yi=new N,Zi=new N,_s=new N,Ar=new N,Fa=new N,Oa=new N,xs=new N;function dc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new N,Ba=new Ce,xm=0,Hn=class extends Wn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wd,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.array)}};var Hr=class extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ym=new ai,Cr=new N,fc=new N,oi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ym.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(fc)),this.expandByPoint(Cr.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vm=0,In=new dt,pc=new Rt,qs=new N,bn=new ai,Rr=new ai,Zt=new N,Ot=class n extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xp(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(bn.min,Rr.min),bn.expandByPoint(Zt),Zt.addVectors(bn.max,Rr.max),bn.expandByPoint(Zt)):(bn.expandByPoint(Rr.min),bn.expandByPoint(Rr.max))}bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),Zt.add(qs)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new N,l[B]=new N;let h=new N,m=new N,p=new N,u=new Ce,g=new Ce,_=new Ce,d=new N,f=new N;function y(B,L,F){c[B]=c[L]=c[F]=1,h.fromBufferAttribute(i,B),m.fromBufferAttribute(i,L),p.fromBufferAttribute(i,F),u.fromBufferAttribute(r,B),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,F),m.sub(h),p.sub(h),g.sub(u),_.sub(u);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(d.copy(m).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(z),f.copy(p).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(z),o[B].add(d),o[L].add(d),o[F].add(d),l[B].add(f),l[L].add(f),l[F].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,L=S.length;B<L;++B){let F=S[B],z=F.start,O=F.count;for(let R=z,H=z+O;R<H;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new N,A=new N,T=new N,x=new N;function w(B){T.fromBufferAttribute(s,B),x.copy(T);let L=o[B];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),A.crossVectors(x,L);let z=A.dot(l[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,z)}for(let B=0,L=i.count;B<L;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,m=new N;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),_=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[u++]}return new Hn(p,h,m)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],u=e(p,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let u=c[m];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let p=0,u=m.length;p<u;p++)h.push(m[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new N,bm=new N,Mm=new Oe,cn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mc.subVectors(i,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sm=0,li=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=dr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new N,gc=new N,ka=new N,za=new N,Ri=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gc.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),za.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=za.dot(this.direction),l=-za.dot(ka),c=za.lengthSq(),h=Math.abs(1-a*a),m,p,u,g;if(h>0)if(m=a*l-o,p=a*o-l,g=r*h,m>=0)if(p>=-g)if(p<=g){let _=1/h;m*=_,p*=_,u=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(gc).addScaledVector(ka,p),u}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,p=e.y-a.y,u=e.z-a.z,g=t.x-a.x,_=t.y-a.y,d=t.z-a.z,f=i.x-a.x,y=i.y-a.y,S=i.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,w,B,L,F,z,O,R,H,Y,X,re;if(M>=A&&M>=T?(B=l,z=m,H=g,re=f,l>=0?(x=c,w=h,L=p,F=u,O=_,R=d,Y=y,X=S):(x=h,w=c,L=u,F=p,O=d,R=_,Y=S,X=y)):A>=T?(B=c,z=p,H=_,re=y,c>=0?(x=h,w=l,L=u,F=m,O=d,R=g,Y=S,X=f):(x=l,w=h,L=m,F=u,O=g,R=d,Y=f,X=S)):(B=h,z=u,H=d,re=S,h>=0?(x=l,w=c,L=m,F=p,O=g,R=_,Y=f,X=y):(x=c,w=l,L=p,F=m,O=_,R=g,Y=y,X=f)),B===0)return null;let $=x/B,ee=w/B,ie=1/B,Ee=L-$*z,Fe=F-ee*z,Z=O-$*H,_e=R-ee*H,Se=Y-$*re,Ie=X-ee*re,ve=Se*_e-Ie*Z,Ge=Ee*Ie-Fe*Se,It=Z*Fe-_e*Ee;if(s){if(ve<0||Ge<0||It<0)return null}else if((ve<0||Ge<0||It<0)&&(ve>0||Ge>0||It>0))return null;let Ne=ve+Ge+It;if(Ne===0)return null;let ft=ie*(ve*z+Ge*H+It*re);return(Ne>0?ft<0:ft>0)?null:this.at(ft/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Au=new dt,ys=new Ri,Ga=new oi,Cu=new N,Va=new N,Ha=new N,Wa=new N,_c=new N,Xa=new N,Ru=new N,$a=new N,ne=class extends Rt{constructor(e=new Ot,t=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(_c.fromBufferAttribute(m,e),a?Xa.addScaledVector(_c,h):Xa.addScaledVector(_c.sub(t),h))}t.add(Xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Ga.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ga,Cu)===null||ys.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Au.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Au),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],f=a[d.materialIndex],y=Math.max(d.start,u.start),S=Math.min(o.count,Math.min(d.start+d.count,u.start+u.count));for(let M=y,A=S;M<A;M+=3){let T=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=qa(this,f,e,i,c,h,m,T,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let d=g,f=_;d<f;d+=3){let y=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=qa(this,a,e,i,c,h,m,y,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],f=a[d.materialIndex],y=Math.max(d.start,u.start),S=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let M=y,A=S;M<A;M+=3){let T=M,x=M+1,w=M+2;s=qa(this,f,e,i,c,h,m,T,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let d=g,f=_;d<f;d+=3){let y=d,S=d+1,M=d+2;s=qa(this,a,e,i,c,h,m,y,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function wm(n,e,t,i,s,r,a,o){let l;if(e.side===pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===rs,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function qa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Va),n.getVertexPosition(l,Ha),n.getVertexPosition(c,Wa);let h=wm(n,e,t,i,Va,Ha,Wa,Ru);if(h){let m=new N;ji.getBarycoord(Ru,Va,Ha,Wa,m),s&&(h.uv=ji.getInterpolatedAttribute(s,o,l,c,m,new Ce)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,m,new Ce)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,m,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new N,materialIndex:0};ji.getNormal(Va,Ha,Wa,p.normal),h.face=p,h.barycoord=m}return h}var Xr=class extends dn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,h=jt,m,p){super(null,a,o,l,c,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new dt,Pu=new dt,Ya=[],Iu=new ai,Tm=new dt,Pr=new ne,Ir=new oi,Ki=class extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Iu.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Ir.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Pu.multiplyMatrices(i,Ys),Pr.matrixWorld=Pu,Pr.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Wo,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new oi,Em=new Ce(.5,.5),Za=new N,Qi=class{constructor(e=new cn,t=new cn,i=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],p=r[6],u=r[7],g=r[8],_=r[9],d=r[10],f=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,f-g,A-y).normalize(),s[1].setComponents(c+a,u+h,f+g,A+y).normalize(),s[2].setComponents(c+o,u+m,f+_,A+S).normalize(),s[3].setComponents(c-o,u-m,f-_,A-S).normalize(),i)s[4].setComponents(l,p,d,M).normalize(),s[5].setComponents(c-l,u-p,f-d,A-M).normalize();else if(s[4].setComponents(c-l,u-p,f-d,A-M).normalize(),t===Ln)s[5].setComponents(c+l,u+p,f+d,A+M).normalize();else if(t===er)s[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=Em.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new dt,yo=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ar=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vo=new N,bo=new N,Du=new dt,Lr=new Ri,Ja=new oi,xc=new N,Nu=new N,qr=class extends Rt{constructor(e=new Ot,t=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vo.fromBufferAttribute(t,s-1),bo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vo.distanceTo(bo);e.setAttribute("lineDistance",new it(i,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;Du.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(Du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=u,d=g-1;_<d;_+=c){let f=h.getX(_),y=h.getX(_+1),S=ja(this,e,Lr,l,f,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(u),f=ja(this,e,Lr,l,_,d,g-1);f&&t.push(f)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=u,d=g-1;_<d;_+=c){let f=ja(this,e,Lr,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=ja(this,e,Lr,l,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ja(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),bo.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,bo,xc,Nu)>i)return;xc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xc);if(!(c<e.near||c>e.far))return{distance:c,point:Nu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var or=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new dt,wc=new Ri,Ka=new oi,Qa=new N,Yr=class extends Rt{constructor(e=new Ot,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Uu.copy(s).invert(),wc.copy(e.ray).applyMatrix4(Uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,_=u;g<_;g++){let d=c.getX(g);Qa.fromBufferAttribute(m,d),Fu(Qa,d,l,s,e,t,this)}}else{let p=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let g=p,_=u;g<_;g++)Qa.fromBufferAttribute(m,g),Fu(Qa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(n,e,t,i,s,r,a){let o=wc.distanceSqToPoint(n);if(o<t){let l=new N;wc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends dn{constructor(e=[],t=Ts,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends dn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends dn{constructor(e,t,i=$n,s,r,a,o=jt,l=jt,c,h=Ai,m=1){if(h!==Ai&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends Pi{constructor(e,t=$n,i=Ts,s,r,a=jt,o=jt,l,c=Ai){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jr=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},et=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(m,2));function g(_,d,f,y,S,M,A,T,x,w,B){let L=M/x,F=A/w,z=M/2,O=A/2,R=T/2,H=x+1,Y=w+1,X=0,re=0,$=new N;for(let ee=0;ee<Y;ee++){let ie=ee*F-O;for(let Ee=0;Ee<H;Ee++){let Fe=Ee*L-z;$[_]=Fe*y,$[d]=ie*S,$[f]=R,c.push($.x,$.y,$.z),$[_]=0,$[d]=0,$[f]=T>0?1:-1,h.push($.x,$.y,$.z),m.push(Ee/x),m.push(1-ee/w),X+=1}}for(let ee=0;ee<w;ee++)for(let ie=0;ie<x;ie++){let Ee=p+ie+H*ee,Fe=p+ie+H*(ee+1),Z=p+(ie+1)+H*(ee+1),_e=p+(ie+1)+H*ee;l.push(Ee,Fe,_e),l.push(Fe,Z,_e),re+=6}o.addGroup(u,re,B),u+=re,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Kr=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=t;m++,p+=3){let u=i+m/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],p=[],u=[],g=0,_=[],d=i/2,f=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(p,3)),this.setAttribute("uv",new it(u,2));function y(){let M=new N,A=new N,T=0,x=(t-e)/i;for(let w=0;w<=r;w++){let B=[],L=w/r,F=L*(t-e)+e;for(let z=0;z<=s;z++){let O=z/s,R=O*l+o,H=Math.sin(R),Y=Math.cos(R);A.x=F*H,A.y=-L*i+d,A.z=F*Y,m.push(A.x,A.y,A.z),M.set(H,x,Y).normalize(),p.push(M.x,M.y,M.z),u.push(O,1-L),B.push(g++)}_.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let L=_[B][w],F=_[B+1][w],z=_[B+1][w+1],O=_[B][w+1];(e>0||B!==0)&&(h.push(L,F,O),T+=3),(t>0||B!==r-1)&&(h.push(F,z,O),T+=3)}c.addGroup(f,T,0),f+=T}function S(M){let A=g,T=new Ce,x=new N,w=0,B=M===!0?e:t,L=M===!0?1:-1;for(let z=1;z<=s;z++)m.push(0,d*L,0),p.push(0,L,0),u.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let R=z/s*l+o,H=Math.cos(R),Y=Math.sin(R);x.x=B*Y,x.y=d*L,x.z=B*H,m.push(x.x,x.y,x.z),p.push(0,L,0),T.x=H*.5+.5,T.y=Y*.5*L+.5,u.push(T.x,T.y),g++}for(let z=0;z<s;z++){let O=A+z,R=F+z;M===!0?h.push(R,R+1,O):h.push(R+1,R,O),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ci=class n extends bt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qr=class n extends Ot{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,m=new N,p=new Ce,u=new N,g=new N,_=new N,d=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:d=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,u.x=f*1,u.y=-d,u.z=f*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,u.x=f*1,u.y=-d,u.z=f*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let y=0;y<=t;y++){let S=i+y*h*s,M=Math.sin(S),A=Math.cos(S);for(let T=0;T<=e.length-1;T++){m.x=e[T].x*M,m.y=e[T].y,m.z=e[T].x*A,a.push(m.x,m.y,m.z),p.x=y/t,p.y=T/(e.length-1),o.push(p.x,p.y);let x=l[3*T+0]*M,w=l[3*T+1],B=l[3*T+0]*A;c.push(x,w,B)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,A=M,T=M+e.length,x=M+e.length+1,w=M+1;r.push(A,T,w),r.push(x,w,T)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ii=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=e/o,p=t/l,u=[],g=[],_=[],d=[];for(let f=0;f<h;f++){let y=f*p-a;for(let S=0;S<c;S++){let M=S*m-r;g.push(M,-y,0),_.push(0,0,1),d.push(S/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let S=y+c*f,M=y+c*(f+1),A=y+1+c*(f+1),T=y+1+c*f;u.push(S,M,T),u.push(M,A,T)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fn=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],m=e,p=(t-e)/s,u=new N,g=new Ce;for(let _=0;_<=s;_++){for(let d=0;d<=i;d++){let f=r+d/i*a;u.x=m*Math.cos(f),u.y=m*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}m+=p}for(let _=0;_<s;_++){let d=_*(i+1);for(let f=0;f<i;f++){let y=f+d,S=y,M=y+i+1,A=y+i+2,T=y+1;o.push(S,M,T),o.push(M,A,T)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var lt=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new N,p=new N,u=[],g=[],_=[],d=[];for(let f=0;f<=i;f++){let y=[],S=f/i,M=a+S*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),x=0;f===0&&a===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let B=w/t,L=s+B*r;m.x=-T*Math.cos(L),m.y=A,m.z=T*Math.sin(L),g.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),d.push(B+x,1-S),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let S=h[f][y+1],M=h[f][y],A=h[f+1][y],T=h[f+1][y+1];(f!==0||a>0)&&u.push(S,M,T),(f!==i-1||l<Math.PI)&&u.push(M,A,T)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Li=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],m=[],p=new N,u=new N,g=new N;for(let _=0;_<=i;_++){let d=a+_/i*o;for(let f=0;f<=s;f++){let y=f/s*r;u.x=(e+t*Math.cos(d))*Math.cos(y),u.y=(e+t*Math.cos(d))*Math.sin(y),u.z=t*Math.sin(d),c.push(u.x,u.y,u.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),g.subVectors(u,p).normalize(),h.push(g.x,g.y,g.z),m.push(f/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){let f=(s+1)*_+d-1,y=(s+1)*(_-1)+d-1,S=(s+1)*(_-1)+d,M=(s+1)*_+d;l.push(f,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function As(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ou(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=As(n[t]);for(let s in i)e[s]=i[s]}return e}function Ou(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Am(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ld={clone:As,merge:on},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var So=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-i;break;case Sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,l=2*i-t;break;case Sc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),_=g*g,d=_*g,f=-p*d+2*p*_-p*g,y=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,S=(-1-u)*d+(1.5+u)*_+.5*g,M=u*d-u*_;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+y*a[c+A]+S*a[l+A]+M*a[m+A];return r}},Eo=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*h;return r}},Ao=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends es{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(i-t)/(s-t),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let p=o*2,u=e-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],f=u*p+g*2,y=m[f],S=m[f+1],M=e*p+g*2,A=h[M],T=h[M+1],x=Im(i,t,y,A,s);r[g]=Dd(x,_,S,T,d)}return r}};function Dd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Pm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Im(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Dd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Pm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),eo(e.settings)&&(i.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return De("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;eo(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;eo(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,p=m-i,u=m+i;for(let g=0;g!==i;++g){let _=t[m+g];if(_!==t[p+g]||_!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,p=a*i;for(let u=0;u!==i;++u)t[p+u]=t[m+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=mo;var ts=class extends wn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="color";var Po=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Po.prototype.ValueTypeName="number";var Io=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends wn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Lo.prototype.ValueTypeName="vector";var Do=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let u=c[m],g=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new Do,No=class{constructor(e){this.manager=e!==void 0?e:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yc=new dt,zu=new N,Gu=new N,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new N,no=new Mn,si=new N,na=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(to,no,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new N,Vu=new Ce,Hu=new Ce,hn=class extends na{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Hu),t.subVectors(Hu,Vu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ia=class extends na{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends Uo{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ra=class extends lr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Js=-90,js=1,cr=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Js,js,e,t);s.layers=this.layers,this.add(s);let r=new hn(Js,js,e,t);r.layers=this.layers,this.add(r);let a=new hn(Js,js,e,t);a.layers=this.layers,this.add(a);let o=new hn(Js,js,e,t);o.layers=this.layers,this.add(o);let l=new hn(Js,js,e,t);l.layers=this.layers,this.add(l);let c=new hn(Js,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fo=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",Lm=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Dm="[^"+sh.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",rh),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),km=["material","materials","bones","map"],Ec=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Bm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ec;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var Wu=new dt,aa=class{constructor(e,t,i=0,s=1/0){this.ray=new Ri(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(e,t=!0,i=[]){return Ac(e,this,i,t),i.sort(Xu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ac(e[s],this,i,t);return i.sort(Xu),i}};function Xu(n,e){return n.distance-e.distance}function Ac(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ac(r[a],e,t,!0)}}var hr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uh=class uh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};uh.prototype.isMatrix2=!0;var Cc=uh;var oa=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ah(n,e,t,i){let s=zm(i);switch(t){case qc:return n*e;case Wo:return n*e/s.components*s.byteLength;case Xo:return n*e/s.components*s.byteLength;case as:return n*e*2/s.components*s.byteLength;case $o:return n*e*2/s.components*s.byteLength;case Yc:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case qo:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case Qo:case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case fa:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xl:case yl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pa:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(n){switch(n){case gn:case Hc:return{byteLength:1,components:1};case pr:case Wc:case qn:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case $n:case Go:case Dn:return{byteLength:4,components:1};case Xc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,m=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,l,c){let h=l.array,m=l.updateRanges;if(n.bindBuffer(c,o),m.length===0)n.bufferSubData(c,0,h);else{m.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<m.length;u++){let g=m[p],_=m[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,m[p]=_)}m.length=p+1;for(let u=0,g=m.length;u<g;u++){let _=m[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dg=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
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
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,a_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Hm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:$m,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:jm,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:dg,defaultnormal_vertex:fg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:_g,colorspace_fragment:xg,colorspace_pars_fragment:yg,envmap_fragment:vg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:wg,fog_vertex:Tg,fog_pars_vertex:Eg,fog_fragment:Ag,fog_pars_fragment:Cg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Fg,lights_phong_fragment:Og,lights_phong_pars_fragment:Bg,lights_physical_fragment:kg,lights_physical_pars_fragment:zg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Hg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:e0,morphinstance_vertex:t0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:_0,premultiplied_alpha_fragment:x0,project_vertex:y0,dithering_fragment:v0,dithering_pars_fragment:b0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:T0,shadowmap_vertex:E0,shadowmask_pars_fragment:A0,skinbase_vertex:C0,skinning_pars_vertex:R0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:k0,uv_vertex:z0,worldpos_vertex:G0,background_vert:V0,background_frag:H0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:$0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:j0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:e_,linedashed_frag:t_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:a_,meshmatcap_frag:o_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:h_,meshphong_frag:u_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:__,shadow_vert:x_,shadow_frag:y_,sprite_vert:v_,sprite_frag:b_},ye={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},fi={basic:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:on([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:on([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:on([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:on([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:on([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:on([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:on([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:on([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:on([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:on([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:on([ye.lights,ye.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};fi.physical={uniforms:on([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Tl={r:0,b:0,g:0},M_=new dt,sf=new Oe;sf.set(-1,0,0,0,1,0,0,0,1);function S_(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,m=0,p=null;function u(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(y){let S=!1,M=u(y);M===null?d(a,o):M&&M.isColor&&(d(M,1),S=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,S){let M=u(S);M&&M.isCubeTexture?(c===void 0&&(c=new ne(new et(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:As(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ut,(h!==M||m!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ne(new Ii(2,2),new hi({name:"BackgroundMaterial",uniforms:As(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,m=M.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,S){y.getRGB(Tl,ih(n)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,S,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,d(a,o)},render:g,addToRenderList:_,dispose:f}}function w_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(F,z,O,R,H){let Y=!1,X=m(F,R,O,z);r!==X&&(r=X,c(r.object)),Y=u(F,R,O,H),Y&&g(F,R,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(F,z,O,R),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function m(F,z,O,R){let H=R.wireframe===!0,Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);let X=F.isInstancedMesh===!0?F.id:0,re=Y[X];re===void 0&&(re={},Y[X]=re);let $=re[O.id];$===void 0&&($={},re[O.id]=$);let ee=$[H];return ee===void 0&&(ee=p(l()),$[H]=ee),ee}function p(F){let z=[],O=[],R=[];for(let H=0;H<t;H++)z[H]=0,O[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:R,object:F,attributes:{},index:null}}function u(F,z,O,R){let H=r.attributes,Y=z.attributes,X=0,re=O.getAttributes();for(let $ in re)if(re[$].location>=0){let ie=H[$],Ee=Y[$];if(Ee===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor)),ie===void 0||ie.attribute!==Ee||Ee&&ie.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function g(F,z,O,R){let H={},Y=z.attributes,X=0,re=O.getAttributes();for(let $ in re)if(re[$].location>=0){let ie=Y[$];ie===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let Ee={};Ee.attribute=ie,ie&&ie.data&&(Ee.data=ie.data),H[$]=Ee,X++}r.attributes=H,r.attributesNum=X,r.index=R}function _(){let F=r.newAttributes;for(let z=0,O=F.length;z<O;z++)F[z]=0}function d(F){f(F,0)}function f(F,z){let O=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;O[F]=1,R[F]===0&&(n.enableVertexAttribArray(F),R[F]=1),H[F]!==z&&(n.vertexAttribDivisor(F,z),H[F]=z)}function y(){let F=r.newAttributes,z=r.enabledAttributes;for(let O=0,R=z.length;O<R;O++)z[O]!==F[O]&&(n.disableVertexAttribArray(O),z[O]=0)}function S(F,z,O,R,H,Y,X){X===!0?n.vertexAttribIPointer(F,z,O,H,Y):n.vertexAttribPointer(F,z,O,R,H,Y)}function M(F,z,O,R){_();let H=R.attributes,Y=O.getAttributes(),X=z.defaultAttributeValues;for(let re in Y){let $=Y[re];if($.location>=0){let ee=H[re];if(ee===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let ie=ee.normalized,Ee=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let Z=Fe.buffer,_e=Fe.type,Se=Fe.bytesPerElement,Ie=_e===n.INT||_e===n.UNSIGNED_INT||ee.gpuType===Go;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ge=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,It=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ne=0;Ne<$.locationSize;Ne++)f($.location+Ne,ve.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ne=0;Ne<$.locationSize;Ne++)d($.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ne=0;Ne<$.locationSize;Ne++)S($.location+Ne,Ee/$.locationSize,_e,ie,Ge*Se,(It+Ee/$.locationSize*Ne)*Se,Ie)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)f($.location+ve,ee.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<$.locationSize;ve++)d($.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<$.locationSize;ve++)S($.location+ve,Ee/$.locationSize,_e,ie,Ee*Se,Ee/$.locationSize*ve*Se,Ie)}}else if(X!==void 0){let ie=X[re];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv($.location,ie);break;case 3:n.vertexAttrib3fv($.location,ie);break;case 4:n.vertexAttrib4fv($.location,ie);break;default:n.vertexAttrib1fv($.location,ie)}}}}y()}function A(){B();for(let F in i){let z=i[F];for(let O in z){let R=z[O];for(let H in R){let Y=R[H];for(let X in Y)h(Y[X].object),delete Y[X];delete R[H]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let z=i[F.id];for(let O in z){let R=z[O];for(let H in R){let Y=R[H];for(let X in Y)h(Y[X].object),delete Y[X];delete R[H]}}delete i[F.id]}function x(F){for(let z in i){let O=i[z];for(let R in O){let H=O[R];if(H[F.id]===void 0)continue;let Y=H[F.id];for(let X in Y)h(Y[X].object),delete Y[X];delete H[F.id]}}}function w(F){for(let z in i){let O=i[z],R=F.isInstancedMesh===!0?F.id:0,H=O[R];if(H!==void 0){for(let Y in H){let X=H[Y];for(let re in X)h(X[re].object),delete X[re];delete H[Y]}delete O[R],Object.keys(O).length===0&&delete i[z]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function T_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Yn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Dn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:T}}function A_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new cn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let u=m.length!==0||p||i!==0||s;return s=p,i=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,u){let g=m.clippingPlanes,_=m.clipIntersection,d=m.clipShadows,f=n.get(m);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let y=r?0:i,S=y*4,M=f.clippingState||null;l.value=M,M=h(g,p,S,u);for(let A=0;A!==S;++A)M[A]=t[A];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,p,u,g){let _=m!==null?m.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let f=u+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<f)&&(d=new Float32Array(f));for(let S=0,M=u;S!==_;++S,M+=4)a.copy(m[S]).applyMatrix4(y,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var _a=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new ne(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=un),new cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ud=256,C_=3,R_=20,rf=256,af=16,P_=3,I_=new N,L_=new ke,Al=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ne(new et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=I_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(L_));let d=new cr(i,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,th(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===fr?this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fd(e,!1,!1),i=Math.log2(e)-C_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D_(),this._integrationMaterial=N_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/af);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-P_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Fd(n,e,t){return new _a(n,{minFilter:Di,generateMipmaps:e,type:qn,colorSpace:Or,depthBuffer:t})}function xa(n,e,t){return new hi({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:pn,blending:Ss,depthTest:!1,depthWrite:!1})}function D_(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function N_(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function U_(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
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
	`)}function Od(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function F_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Bo||u===ko)if(e.has(p)){let g=e.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new _a(g.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===Bo||u===ko,_=u===Ts||u===fr;if(g||_){let d=t.get(p),f=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new Al(n)),d=g?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let y=p.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Al(n)),d=g?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,u){return u===Bo?p.mapping=Ts:u===ko&&(p.mapping=fr),p}function l(p){let u=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function O_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Dr("WebGLRenderer: "+i+" extension not supported."),s}}}function B_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)e.update(_[d],n.ARRAY_BUFFER)}function m(g){let _=g.index,d=g.attributes.position,f=0;if(d===void 0)return;let y=_!==null?_.array.length:d.array.length/3-1,S=d.count>=65535?Wr:Hr,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;f=_.version;for(let w=0,B=0;w<y;w+=3){let L=x[w+0],F=x[w+1],z=x[w+2];A[B++]=L,A[B++]=F,A[B++]=F,A[B++]=z,A[B++]=z,A[B++]=L}}else{f=d.version;for(let x=0,w=0;x<y;x+=3){let B=x+0,L=x+1,F=x+2;A[w++]=B,A[w++]=L,A[w++]=L,A[w++]=F,A[w++]=F,A[w++]=B}}M.version=f;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function p(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&m(g)}else m(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function k_(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*a),t.update(p,i,1)}function c(m,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,m*a,u),t.update(p,i,u))}function h(m,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,u);let _=0;for(let d=0;d<u;d++)_+=p[d];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G_(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==m){let B=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",B)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*m),x=new zr(T,M,A,m);x.type=Dn,x.needsUpdate=!0;let w=S*4;for(let L=0;L<m;L++){let F=d[L],z=f[L],O=y[L],R=M*A*4*L;for(let H=0;H<F.count;H++){let Y=H*w;u===!0&&(s.fromBufferAttribute(F,H),T[R+Y+0]=s.x,T[R+Y+1]=s.y,T[R+Y+2]=s.z,T[R+Y+3]=0),g===!0&&(s.fromBufferAttribute(z,H),T[R+Y+4]=s.x,T[R+Y+5]=s.y,T[R+Y+6]=s.z,T[R+Y+7]=0),_===!0&&(s.fromBufferAttribute(O,H),T[R+Y+8]=s.x,T[R+Y+9]=s.y,T[R+Y+10]=s.z,T[R+Y+11]=O.itemSize===4?s.w:1)}}p={count:m,texture:x,size:new Ce(M,A)},i.set(o,p),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function V_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,p=e.get(c,m);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var H_={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function W_(n,e,t,i,s,r){let a=new Sn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let m=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(h,m),u=new ia(-1,1,1,-1,0,1),g=null,_=null,d=!1,f,y=null,S=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(A,T)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let T=a.width,x=a.height;S.length>0&&o===null&&(o=new Sn(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(B=>B.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Pi(T,x),r===!0&&(c.format=Ni,c.type=Es)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let B=0;B<S.length;B++){let L=S[B];L.setSize&&L.setSize(T,x),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,T){if(d||A.toneMapping===ui&&S.length===0)return!1;if(y=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=f,d=!0;let x=a,w=o;for(let B=0;B<S.length;B++){let L=S[B];L.enabled!==!1&&(L.render(A,w,x,T),L.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,m.defines={},Qe.getTransfer(g)===ut&&(m.defines.SRGB_TRANSFER="");let B=H_[_];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(p,u),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var of=new dn,lf=new Pi(1,1),cf=new Jr(1),hf=new zr,uf=new xo,df=new Zr,kd=[],zd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function _r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Hd.set(i),n.uniformMatrix2fv(this.addr,!1,Hd),kt(t,i)}}function J_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Vd.set(i),n.uniformMatrix3fv(this.addr,!1,Vd),kt(t,i)}}function j_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),kt(t,i)}}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Pl(n){return n.version===0&&(n.compareFunction=jc,n.needsUpdate=!0),n}function ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pl(lf):r=of,t.setTexture2D(e||r,s)}function ox(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uf,s)}function lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pl(cf):r=df,t.setTextureCube(e||r,s)}function cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hf,s)}function hx(n){switch(n){case 5126:return X_;case 35664:return $_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(n,e){n.uniform1fv(this.addr,e)}function dx(n,e){let t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function fx(n,e){let t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function px(n,e){let t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function mx(n,e){let t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gx(n,e){let t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _x(n,e){let t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xx(n,e){n.uniform1iv(this.addr,e)}function yx(n,e){n.uniform2iv(this.addr,e)}function vx(n,e){n.uniform3iv(this.addr,e)}function bx(n,e){n.uniform4iv(this.addr,e)}function Mx(n,e){n.uniform1uiv(this.addr,e)}function Sx(n,e){n.uniform2uiv(this.addr,e)}function wx(n,e){n.uniform3uiv(this.addr,e)}function Tx(n,e){n.uniform4uiv(this.addr,e)}function Ex(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pl(lf):a=of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ax(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uf,r[a])}function Cx(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Pl(cf):a=df;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rx(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function Px(n){switch(n){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return bx;case 5125:return Mx;case 36294:return Sx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}var ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function Ix(n,e,t){let i=n.name,s=i.length;for(dh.lastIndex=0;;){let r=dh.exec(i),a=dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(t,c===void 0?new ph(o,n,e):new mh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new gh(o),Wd(t,m)),t=m}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ix(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Xd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lx=37297,Dx=0;function Nx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $d=new Oe;function Ux(n){Qe._getMatrix($d,Qe.workingColorSpace,n);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Br:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nx(n.getShaderSource(e),o)}else return r}function Fx(n,e){let t=Ux(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[Bc]:"ACESFilmic",[zc]:"AgX",[Gc]:"Neutral",[kc]:"Custom"};function Bx(n,e){let t=Ox[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new N;function kx(){Qe.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Gx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ga(n){return n!==""}function Yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(Hx,Wx)}function Wx(n,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _h(t)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(n){return n.replace(Xx,$x)}function $x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var qx={[Ms]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Yx(n){return qx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[fr]:"ENVMAP_MODE_REFRACTION"};function Jx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Kx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jx[n.combine]||"ENVMAP_BLENDING_NONE"}function Qx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jx(t),m=Kx(t),p=zx(t),u=Gx(r),g=s.createProgram(),_,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ga).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(_=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?$e.tonemapping_pars_fragment:"",t.toneMapping!==ui?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Fx("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=_h(a),a=Yd(a,t),a=Zd(a,t),o=_h(o),o=Yd(o,t),o=Zd(o,t),a=Jd(a),o=Jd(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=f+_+a,S=f+d+o,M=Xd(s,s.VERTEX_SHADER,y),A=Xd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",R=F.trim(),H=z.trim(),Y=O.trim(),X=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let $=qd(s,M,"vertex"),ee=qd(s,A,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+R+`
`+$+`
`+ee)}else R!==""?De("WebGLProgram: Program Info Log:",R):(H===""||Y==="")&&(re=!1);re&&(L.diagnostics={runnable:X,programLog:R,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(M),s.deleteShader(A),x=new gr(s,g),w=Vx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,Lx)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var ey=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(n){return n===as||n===fa||n===pa}function ny(n,e,t,i,s,r){let a=new sr,o=new xh,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,B,L,F,z){let O=L.fog,R=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||H,Y),re=p[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ee=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=ee!==void 0?ee.length:0,Ee=0;R.morphAttributes.position!==void 0&&(Ee=1),R.morphAttributes.normal!==void 0&&(Ee=2),R.morphAttributes.color!==void 0&&(Ee=3);let Fe,Z,_e,Se;if(re){let xe=fi[re];Fe=xe.vertexShader,Z=xe.fragmentShader}else{Fe=x.vertexShader,Z=x.fragmentShader;let xe=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,xe,pt),_e=xe.id,Se=pt.id}let Ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ge=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,Ne=!!x.map,ft=!!x.matcap,mt=!!X,Je=mt&&X.isPMREMTexture===!0,Qt=!!x.aoMap,Ut=!!x.lightMap,mn=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,ii=!!x.displacementMap,$t=!!x.emissiveMap,An=!!x.metalnessMap,Cn=!!x.roughnessMap,Rn=x.anisotropy>0,U=x.clearcoat>0,Pn=x.diffuseRoughness>0,wt=x.dispersion>0,Tt=x.retroreflectivity>0,ge=x.iridescence>0,Ft=x.sheen>0,Le=x.transmission>0,Be=Rn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,ae=Pn&&!!x.diffuseRoughnessMap,te=ge&&!!x.iridescenceMap,ce=ge&&!!x.iridescenceThicknessMap,pe=Ft&&!!x.sheenColorMap,j=Ft&&!!x.sheenRoughnessMap,K=!!x.specularMap,ue=!!x.specularColorMap,P=!!x.specularIntensityMap,Q=Le&&!!x.transmissionMap,J=Le&&!!x.thicknessMap,de=!!x.gradientMap,le=!!x.alphaMap,he=x.alphaTest>0,Re=!!x.alphaHash,Xe=!!x.extensions,oe=ui;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Pe=Je?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,He={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:Z,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&F.instanceColor!==null,instancingMorph:Ge&&F.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:ft,envMap:mt,envMapMode:mt&&X.mapping,envMapPMREM:Je,envMapMaxLod:Je?Pe.length-1:null,envMapSize:Je?Pe[0].width:null,aoMap:Qt,lightMap:Ut,bumpMap:mn,normalMap:At,displacementMap:ii,emissiveMap:$t,normalMapObjectSpace:At&&x.normalMapType===_d,normalMapTangentSpace:At&&x.normalMapType===wl,packedNormalMap:At&&x.normalMapType===wl&&ty(x.normalMap.format),metalnessMap:An,roughnessMap:Cn,anisotropy:Rn,anisotropyMap:Be,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Pn,diffuseRoughnessMap:ae,dispersion:wt,retroreflection:Tt,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ft,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:K,specularColorMap:ue,specularIntensityMap:P,transmission:Le,transmissionMap:Q,thicknessMap:J,gradientMap:de,opaque:x.transparent===!1&&x.blending===dr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Re,combine:x.combine,mapUv:Ne&&u(x.map.channel),aoMapUv:Qt&&u(x.aoMap.channel),lightMapUv:Ut&&u(x.lightMap.channel),bumpMapUv:mn&&u(x.bumpMap.channel),normalMapUv:At&&u(x.normalMap.channel),displacementMapUv:ii&&u(x.displacementMap.channel),emissiveMapUv:$t&&u(x.emissiveMap.channel),metalnessMapUv:An&&u(x.metalnessMap.channel),roughnessMapUv:Cn&&u(x.roughnessMap.channel),anisotropyMapUv:Be&&u(x.anisotropyMap.channel),clearcoatMapUv:E&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(x.sheenRoughnessMap.channel),specularMapUv:K&&u(x.specularMap.channel),specularColorMapUv:ue&&u(x.specularColorMap.channel),specularIntensityMapUv:P&&u(x.specularIntensityMap.channel),transmissionMapUv:Q&&u(x.transmissionMap.channel),thicknessMapUv:J&&u(x.thicknessMap.channel),alphaMapUv:le&&u(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(At||Rn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Ne||le),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:z.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mt,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)w.push(B),w.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(d(w,x),f(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function d(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=p[x.type],B;if(w){let L=fi[w];B=Ld.clone(L.uniforms)}else B=x.uniforms;return B}function S(x,w){let B=h.get(w);return B!==void 0?++B.usedTimes:(B=new Qx(n,w,x,s),c.push(B),h.set(w,B)),B}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function iy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,g,_,d,f){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:u,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:d,group:f},n[e]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=g,y.materialVariant=a(p),y.groupOrder=_,y.renderOrder=p.renderOrder,y.z=d,y.group=f),e++,y}function l(p,u,g,_,d,f,y){y.reversedDepth===!0&&(d=-d);let S=o(p,u,g,_,d,f);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(p,u,g,_,d,f){let y=o(p,u,g,_,d,f);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,u){t.length>1&&t.sort(p||sy),i.length>1&&i.sort(u||Kd),s.length>1&&s.sort(u||Kd)}function m(){for(let p=e,u=n.length;p<u;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function ry(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qd,n.set(i,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ly=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hy(n){let e=new ay,t=oy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new dt,a=new dt;function o(c){let h=0,m=0,p=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let u=0,g=0,_=0,d=0,f=0,y=0,S=0,M=0,A=0,T=0,x=0,w=0,B=0,L=0;c.sort(cy);for(let z=0,O=c.length;z<O;z++){let R=c[z],H=R.color,Y=R.intensity,X=R.distance,re=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===as?re=R.shadow.map.texture:re=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=H.r*Y,m+=H.g*Y,p+=H.b*Y;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],Y);L++}else if(R.isSunLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,ie=t.get(R);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=re;let Ee=ee.getViewportCount();for(let Fe=0;Fe<Ee;Fe++)i.sunShadowMatrix[_+Fe]=ee.getMatrix(Fe),i.sunShadowCascade[_+Fe]=ee._cascadeData[Fe];_+=Ee,g++}i.sun[u]=$,u++}else if(R.isDirectionalLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,ie=t.get(R);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[d]=ie,i.directionalShadowMap[d]=re,i.directionalShadowMatrix[d]=R.shadow.matrix,A++}i.directional[d]=$,d++}else if(R.isSpotLight){let $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(H).multiplyScalar(Y),$.distance=X,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[y]=$;let ee=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,ee.updateMatrices(R),R.castShadow&&B++),i.spotLightMatrix[y]=ee.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=re,x++}y++}else if(R.isRectAreaLight){let $=e.get(R);$.color.copy(H).multiplyScalar(Y),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[S]=$,S++}else if(R.isPointLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){let ee=R.shadow,ie=t.get(R);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=re,i.pointShadowMatrix[f]=R.shadow.matrix,T++}i.point[f]=$,f++}else if(R.isHemisphereLight){let $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(Y),$.groundColor.copy(R.groundColor).multiplyScalar(Y),i.hemi[M]=$,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=p;let F=i.hash;(F.sunLength!==u||F.directionalLength!==d||F.pointLength!==f||F.spotLength!==y||F.rectAreaLength!==S||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==x||F.numSpotMaps!==w||F.numLightProbes!==L)&&(i.sun.length=u,i.directional.length=d,i.spot.length=y,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-B,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,F.sunLength=u,F.directionalLength=d,F.pointLength=f,F.spotLength=y,F.rectAreaLength=S,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=x,F.numSpotMaps=w,F.numLightProbes=L,i.version=ly++)}function l(c,h){let m=0,p=0,u=0,g=0,_=0,d=0,f=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),m++}else if(M.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),p++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),u++}else if(M.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),d++}}}return{setup:o,setupView:l,state:i}}function ef(n){let e=new hy(n),t=[],i=[],s=[];function r(m){h.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function uy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ef(n),e.set(s,[o])):r>=a.length?(o=new ef(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`,py=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],my=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],tf=new dt,ma=new N,fh=new N;function gy(n,e,t){let i=new Qi,s=new Ce,r=new Ce,a=new Et,o=new So,l=new wo,c={},h=t.maxTextureSize,m={[rs]:pn,[pn]:rs,[Mt]:Mt},p=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let f=this.type;this.render=function(T,x,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Yu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let B=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ss),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=f!==this.type;O&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let Y=T[R],X=Y.shadow;if(X===void 0){De("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ur){if(Y.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Sn(s.x,s.y,{format:as,type:qn,minFilter:un,magFilter:un,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Pi(s.x,s.y,Dn),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Ai,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else Y.isPointLight?(X.map=new _a(s.x),X.map.depthTexture=new Jr(s.x,$n)):(X.map=new Sn(s.x,s.y),X.map.depthTexture=new Pi(s.x,s.y,$n)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Ai,this.type===Ms?(X.map.depthTexture.compareFunction=$?Jc:Zc,X.map.depthTexture.minFilter=un,X.map.depthTexture.magFilter=un):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ee=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,w);let ie=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Ee=0;Ee<ee;Ee++){let Fe=X.getCamera(Ee);if(Y.isPointLight){let Z=X.camera,_e=X.matrix,Se=Y.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),ma.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(ma),fh.copy(Z.position),fh.add(py[Ee]),Z.up.copy(my[Ee]),Z.lookAt(fh),Z.updateMatrixWorld(),_e.makeTranslation(-ma.x,-ma.y,-ma.z),tf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X._frustum.setFromProjectionMatrix(tf,Z.coordinateSystem,Z.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let Z=X.getViewport(Ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}i=X.getFrustum(Ee),M(x,w,Fe,Y,ie,this.type)}X.isPointLightShadow!==!0&&this.type===ur&&y(X,w),X.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(B,L,F)};function y(T,x){let w=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Sn(s.x,s.y,{format:as,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,w,p,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,w,u,_,null)}function S(T,x,w,B){let L=null,F=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)L=F;else if(L=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=L.uuid,O=x.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let H=R[O];H===void 0&&(H=L.clone(),R[O]=H,x.addEventListener("dispose",A)),L=H}if(L.visible=x.visible,L.wireframe=x.wireframe,B===ur?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:m[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=n.properties.get(L);z.light=w}return L}function M(T,x,w,B,L,F){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===ur)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let R=e.update(T),H=T.material;if(Array.isArray(H)){let Y=R.groups;for(let X=0,re=Y.length;X<re;X++){let $=Y[X],ee=H[$.materialIndex];if(ee&&ee.visible){let ie=S(T,ee,B,F);T.onBeforeShadow(n,T,x,w,R,ie,$),n.renderBufferDirect(w,null,R,ie,T,$),T.onAfterShadow(n,T,x,w,R,ie,$)}}}else if(H.visible){let Y=S(T,H,B,F);T.onBeforeShadow(n,T,x,w,R,Y,null),n.renderBufferDirect(w,null,R,Y,T,null),T.onAfterShadow(n,T,x,w,R,Y,null)}}let O=T.children;for(let R=0,H=O.length;R<H;R++)M(O[R],x,w,B,L,F)}function A(T){T.target.removeEventListener("dispose",A);for(let w in c){let B=c[w],L=T.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function _y(n,e){function t(){let P=!1,Q=new Et,J=null,de=new Et(0,0,0,0);return{setMask:function(le){J!==le&&!P&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){P=le},setClear:function(le,he,Re,Xe,oe){oe===!0&&(le*=Xe,he*=Xe,Re*=Xe),Q.set(le,he,Re,Xe),de.equals(Q)===!1&&(n.clearColor(le,he,Re,Xe),de.copy(Q))},reset:function(){P=!1,J=null,de.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,J=null,de=null,le=null;return{setReversed:function(he){if(Q!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Q=he;let Xe=le;le=null,this.setClear(Xe)}},getReversed:function(){return Q},setTest:function(he){he?ve(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){J!==he&&!P&&(n.depthMask(he),J=he)},setFunc:function(he){if(Q&&(he=Cd[he]),de!==he){switch(he){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){P=he},setClear:function(he){le!==he&&(le=he,Q&&(he=1-he),n.clearDepth(he))},reset:function(){P=!1,J=null,de=null,le=null,Q=!1}}}function s(){let P=!1,Q=null,J=null,de=null,le=null,he=null,Re=null,Xe=null,oe=null;return{setTest:function(Pe){P||(Pe?ve(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!P&&(n.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,He,xe){(J!==Pe||de!==He||le!==xe)&&(n.stencilFunc(Pe,He,xe),J=Pe,de=He,le=xe)},setOp:function(Pe,He,xe){(he!==Pe||Re!==He||Xe!==xe)&&(n.stencilOp(Pe,He,xe),he=Pe,Re=He,Xe=xe)},setLocked:function(Pe){P=Pe},setClear:function(Pe){oe!==Pe&&(n.clearStencil(Pe),oe=Pe)},reset:function(){P=!1,Q=null,J=null,de=null,le=null,he=null,Re=null,Xe=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},m={},p={},u=new WeakMap,g=[],_=null,d=!1,f=null,y=null,S=null,M=null,A=null,T=null,x=null,w=new ke(0,0,0),B=0,L=!1,F=null,z=null,O=null,R=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),X=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=re>=2);let ee=null,ie={},Ee=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Z=new Et().fromArray(Ee),_e=new Et().fromArray(Fe);function Se(P,Q,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(P,he),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(Q+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let Ie={};Ie[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Qs),mn(!1),At(Rc),ve(n.CULL_FACE),Qt(Ss);function ve(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function It(P,Q){return p[P]!==Q?(n.bindFramebuffer(P,Q),p[P]=Q,P===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Q),P===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(P,Q){let J=g,de=!1;if(P){J=u.get(Q),J===void 0&&(J=[],u.set(Q,J));let le=P.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Re=le.length;he<Re;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function ft(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let mt={[ws]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};mt[Ku]=n.MIN,mt[Qu]=n.MAX;let Je={[ed]:n.ZERO,[td]:n.ONE,[nd]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[ad]:n.DST_COLOR,[sd]:n.DST_ALPHA,[id]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[rd]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[hd]:n.ONE_MINUS_CONSTANT_COLOR,[ud]:n.CONSTANT_ALPHA,[dd]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(P,Q,J,de,le,he,Re,Xe,oe,Pe){if(P===Ss){d===!0&&(Ge(n.BLEND),d=!1);return}if(d===!1&&(ve(n.BLEND),d=!0),P!==Zu){if(P!==f||Pe!==L){if((y!==ws||A!==ws)&&(n.blendEquation(n.FUNC_ADD),y=ws,A=ws),Pe)switch(P){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFunc(n.ONE,n.ONE);break;case Pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pc:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}S=null,M=null,T=null,x=null,w.set(0,0,0),B=0,f=P,L=Pe}return}le=le||Q,he=he||J,Re=Re||de,(Q!==y||le!==A)&&(n.blendEquationSeparate(mt[Q],mt[le]),y=Q,A=le),(J!==S||de!==M||he!==T||Re!==x)&&(n.blendFuncSeparate(Je[J],Je[de],Je[he],Je[Re]),S=J,M=de,T=he,x=Re),(Xe.equals(w)===!1||oe!==B)&&(n.blendColor(Xe.r,Xe.g,Xe.b,oe),w.copy(Xe),B=oe),f=P,L=!1}function Ut(P,Q){P.side===Mt?Ge(n.CULL_FACE):ve(n.CULL_FACE);let J=P.side===pn;Q&&(J=!J),mn(J),P.blending===dr&&P.transparent===!1?Qt(Ss):Qt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function mn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function At(P){P!==$u?(ve(n.CULL_FACE),P!==z&&(P===Rc?n.cullFace(n.BACK):P===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),z=P}function ii(P){P!==O&&(X&&n.lineWidth(P),O=P)}function $t(P,Q,J){P?(ve(n.POLYGON_OFFSET_FILL),(R!==Q||H!==J)&&(R=Q,H=J,a.getReversed()&&(Q=-Q,J=-J),n.polygonOffset(Q,J))):Ge(n.POLYGON_OFFSET_FILL)}function An(P){P?ve(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function Cn(P){P===void 0&&(P=n.TEXTURE0+Y-1),ee!==P&&(n.activeTexture(P),ee=P)}function Rn(P,Q,J){J===void 0&&(ee===null?J=n.TEXTURE0+Y-1:J=ee);let de=ie[J];de===void 0&&(de={type:void 0,texture:void 0},ie[J]=de),(de.type!==P||de.texture!==Q)&&(ee!==J&&(n.activeTexture(J),ee=J),n.bindTexture(P,Q||Ie[P]),de.type=P,de.texture=Q)}function U(){let P=ie[ee];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Pn(){try{n.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Tt(){try{n.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ge(){try{n.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Be(){try{n.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ae(P){return m[P]!==void 0?m[P]:n.getParameter(P)}function te(P,Q){m[P]!==Q&&(n.pixelStorei(P,Q),m[P]=Q)}function ce(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function pe(P){_e.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),_e.copy(P))}function j(P,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let de=J.get(P);de===void 0&&(de=n.getUniformBlockIndex(Q,P.name),n.uniformBlockBinding(Q,de,de),J.set(P,de))}function K(P,Q,J){let le=c.get(Q).get(P);l[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),l[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},ee=null,ie={},p={},l={},u=new WeakMap,g=[],_=null,d=!1,f=null,y=null,S=null,M=null,A=null,T=null,x=null,w=new ke(0,0,0),B=0,L=!1,F=null,z=null,O=null,R=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ge,bindFramebuffer:It,drawBuffers:Ne,useProgram:ft,setBlending:Qt,setMaterial:Ut,setFlipSided:mn,setCullFace:At,setLineWidth:ii,setPolygonOffset:$t,setScissorTest:An,activeTexture:Cn,bindTexture:Rn,unbindTexture:U,compressedTexImage2D:Pn,compressedTexImage3D:wt,texImage2D:v,texImage3D:G,pixelStorei:te,getParameter:ae,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:Be,texStorage3D:E,texSubImage2D:Tt,texSubImage3D:ge,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Le,scissor:ce,viewport:pe,reset:ue}}function xy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,m=new Set,p,u=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,v){return d?new OffscreenCanvas(E,v):kr("canvas")}function y(E,v,G){let ae=1,te=Be(E);if((te.width>G||te.height>G)&&(ae=G/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ce=Math.floor(ae*te.width),pe=Math.floor(ae*te.height);p===void 0&&(p=f(ce,pe));let j=v?f(ce,pe):p;return j.width=ce,j.height=pe,j.getContext("2d").drawImage(E,0,0,ce,pe),De("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),j}else return"data"in E&&De("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function S(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,v,G,ae,te,ce=!1){if(E!==null){if(n[E]!==void 0)return n[E];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),G===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),v===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),G===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),G===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let K=ce?Br:Qe.getTransfer(te);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=K===ut?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),G===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,v){let G;return E?v===null||v===$n||v===Es?G=n.DEPTH24_STENCIL8:v===Dn?G=n.DEPTH32F_STENCIL8:v===pr&&(G=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===Es?G=n.DEPTH_COMPONENT24:v===Dn?G=n.DEPTH_COMPONENT32F:v===pr&&(G=n.DEPTH_COMPONENT16),G}function w(E,v){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function B(E){let v=new WeakRef(E);i.get(E).__ref=v,g.add(v),_.register(E,v,v)}function L(E){let v=i.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(E){O(E.target)}function z(E){R(E.target)}function O(E){E.removeEventListener("dispose",F),L(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function R(E){E.removeEventListener("dispose",z),L(E),re(E)}function H(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):O(v))}g.clear(),m.clear()}function Y(E){let v=i.get(E);if(v.__webglInit===void 0)return;let G=E.source,ae=u.get(G);if(ae){let te=ae[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(E),Object.keys(ae).length===0&&u.delete(G)}i.remove(E)}function X(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let G=E.source,ae=u.get(G);delete ae[v.__cacheKey],a.memory.textures--}function re(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&O(G),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let ce=0;ce<v.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=E.textures;for(let te=0,ce=ae.length;te<ce;te++){let pe=i.get(ae[te]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(E)}let $=0;function ee(){$=0}function ie(){return $}function Ee(E){$=E}function Fe(){let E=$;return E>=s.maxTextures&&De("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function Z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function _e(E,v){let G=i.get(E);if(E.isVideoTexture&&Ft(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let ae=E.image;if(ae===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(G,E,v);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function Se(E,v){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ut(G,E,v);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function Ie(E,v){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ut(G,E,v);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function ve(E,v){let G=i.get(E);if(E.version>0&&G.__version!==E.version){mn(G,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let Ge={[fo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},It={[jt]:n.NEAREST,[md]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[zo]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},Ne={[yd]:n.NEVER,[jc]:n.ALWAYS,[vd]:n.LESS,[Zc]:n.LEQUAL,[bd]:n.EQUAL,[Jc]:n.GEQUAL,[Md]:n.GREATER,[Sd]:n.NOTEQUAL};function ft(E,v){if(v.type===Dn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===un||v.magFilter===zo||v.magFilter===la||v.magFilter===Di||v.minFilter===un||v.minFilter===zo||v.minFilter===la||v.minFilter===Di)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Ge[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ge[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ge[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,It[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,It[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==la&&v.minFilter!==Di||v.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function mt(E,v){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),B(v));let ae=v.source,te=u.get(ae);te===void 0&&(te={},u.set(ae,te));let ce=Z(v);if(ce!==E.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[ce].usedTimes++;let pe=te[E.__cacheKey];pe!==void 0&&(te[E.__cacheKey].usedTimes--,pe.usedTimes===0&&X(v)),E.__cacheKey=ce,E.__webglTexture=te[ce].texture}return G}function Je(E,v,G){return Math.floor(Math.floor(E/G)/v)}function Qt(E,v,G,ae){let ce=E.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,ae,v.data);else{ce.sort((P,Q)=>P.start-Q.start);let pe=0;for(let P=1;P<ce.length;P++){let Q=ce[pe],J=ce[P],de=Q.start+Q.count,le=Je(J.start,v.width,4),he=Je(Q.start,v.width,4);J.start<=de+1&&le===he&&Je(J.start+J.count-1,v.width,4)===le?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++pe,ce[pe]=J)}ce.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,Q=ce.length;P<Q;P++){let J=ce[P],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%v.width,Re=Math.floor(de/v.width),Xe=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,he,Re,Xe,oe,G,ae,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Ut(E,v,G){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let te=mt(E,v),ce=v.source;t.bindTexture(ae,E.__webglTexture,n.TEXTURE0+G);let pe=i.get(ce);if(ce.version!==pe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=Qe.getPrimaries(Qe.workingColorSpace),Pe=v.colorSpace===Ui?null:Qe.getPrimaries(v.colorSpace),He=v.colorSpace===Ui||oe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=y(v.image,!1,s.maxTextureSize);K=Le(v,K);let ue=r.convert(v.format,v.colorSpace),P=r.convert(v.type),Q=T(v.internalFormat,ue,P,v.normalized,v.colorSpace,v.isVideoTexture);ft(ae,v);let J,de=v.mipmaps,le=v.isVideoTexture!==!0,he=pe.__version===void 0||te===!0,Re=ce.dataReady,Xe=w(v,K);if(v.isDepthTexture)Q=x(v.format===Ni,v.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,Q,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,ue,P,null));else if(v.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,P,J.data):t.texImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,ue,P,J.data);v.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,K.width,K.height),Re&&Qt(v,K,ue,P)):t.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,ue,P,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Q,de[0].width,de[0].height,K.depth);for(let oe=0,Pe=de.length;oe<Pe;oe++)if(J=de[oe],v.format!==Yn)if(ue!==null)if(le){if(Re)if(v.layerUpdates.size>0){let He=ah(J.width,J.height,v.format,v.type);for(let xe of v.layerUpdates){let pt=J.data.subarray(xe*He/J.data.BYTES_PER_ELEMENT,(xe+1)*He/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,xe,J.width,J.height,1,ue,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,K.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Q,J.width,J.height,K.depth,0,J.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,K.depth,ue,P,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Q,J.width,J.height,K.depth,0,ue,P,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],v.format!==Yn?ue!==null?le?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,J.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,P,J.data):t.texImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,ue,P,J.data)}else if(v.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Q,K.width,K.height,K.depth),Re)if(v.layerUpdates.size>0){let oe=ah(K.width,K.height,v.format,v.type);for(let Pe of v.layerUpdates){let He=K.data.subarray(Pe*oe/K.data.BYTES_PER_ELEMENT,(Pe+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,K.width,K.height,1,ue,P,He)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,P,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ue,P,K.data);else if(v.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Xe,Q,K.width,K.height,K.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,P,K.data)):t.texImage3D(n.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ue,P,K.data);else if(v.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Xe,Q,K.width,K.height);else{let oe=K.width,Pe=K.height;for(let He=0;He<Xe;He++)t.texImage2D(n.TEXTURE_2D,He,Q,oe,Pe,0,ue,P,null),oe>>=1,Pe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),K.parentNode!==oe){oe.appendChild(K),m.add(v),oe.onpaint=Pe=>{let He=Pe.changedElements;for(let xe of m)He.includes(xe.image)&&(xe.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let He=n.RGBA,xe=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,xe,pt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=Be(de[0]);t.texStorage2D(n.TEXTURE_2D,Xe,Q,oe.width,oe.height)}for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,P,J):t.texImage2D(n.TEXTURE_2D,oe,Q,ue,P,J);v.generateMipmaps=!1}else if(le){if(he){let oe=Be(K);t.texStorage2D(n.TEXTURE_2D,Xe,Q,oe.width,oe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,P,K)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,P,K);S(v)&&v.mipmapsAutoUpdate===!0&&M(ae),pe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function mn(E,v,G){if(v.image.length!==6)return;let ae=mt(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);let ce=i.get(te);if(te.version!==ce.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);let pe=Qe.getPrimaries(Qe.workingColorSpace),j=v.colorSpace===Ui?null:Qe.getPrimaries(v.colorSpace),K=v.colorSpace===Ui||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!ue&&!P?Q[xe]=y(v.image[xe],!0,s.maxCubemapSize):Q[xe]=P?v.image[xe].image:v.image[xe],Q[xe]=Le(v,Q[xe]);let J=Q[0],de=r.convert(v.format,v.colorSpace),le=r.convert(v.type),he=T(v.internalFormat,de,le,v.normalized,v.colorSpace),Re=v.isVideoTexture!==!0,Xe=ce.__version===void 0||ae===!0,oe=te.dataReady,Pe=w(v,J);ft(n.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(he=x(v.format===Ni,v.type),Xe)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,J.width,J.height,0,de,le,null)}else if(ue){Re&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,he,J.width,J.height);for(let xe=0;xe<6;xe++){He=Q[xe].mipmaps;for(let pt=0;pt<He.length;pt++){let qt=He[pt];v.format!==Yn?de!==null?Re?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt,0,0,qt.width,qt.height,de,qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt,he,qt.width,qt.height,0,qt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt,0,0,qt.width,qt.height,de,le,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt,he,qt.width,qt.height,0,de,le,qt.data)}}}else{if(He=v.mipmaps,Re&&Xe){He.length>0&&Pe++;let xe=Be(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,he,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(P){Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,de,le,Q[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,Q[xe].width,Q[xe].height,0,de,le,Q[xe].data);for(let pt=0;pt<He.length;pt++){let Wi=He[pt].image[xe].image;Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt+1,0,0,Wi.width,Wi.height,de,le,Wi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt+1,he,Wi.width,Wi.height,0,de,le,Wi.data)}}else{Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,de,le,Q[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,de,le,Q[xe]);for(let pt=0;pt<He.length;pt++){let qt=He[pt];Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt+1,0,0,de,le,qt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,pt+1,he,de,le,qt.image[xe])}}}S(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function At(E,v,G,ae,te,ce){let pe=r.convert(G.format,G.colorSpace),j=r.convert(G.type),K=T(G.internalFormat,pe,j,G.normalized,G.colorSpace),ue=i.get(v),P=i.get(G);if(P.__renderTarget=v,!ue.__hasExternalTextures){let Q=Math.max(1,v.width>>ce),J=Math.max(1,v.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,K,Q,J,v.depth,0,pe,j,null):t.texImage2D(te,ce,K,Q,J,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,P.__webglTexture,0,Tt(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,P.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(E,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let ae=v.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,ce=x(v.stencilBuffer,te),pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(v),ce,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(v),ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,E)}else{let ae=v.textures;for(let te=0;te<ae.length;te++){let ce=ae[te],pe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),K=T(ce.internalFormat,pe,j,ce.normalized,ce.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(v),K,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(E,v,G){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let ce=ae?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),ae?ve(v.depthTexture,0):_e(v.depthTexture,0);let pe=te.__webglTexture,j=Tt(v),K=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=v.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ai)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,pe,0);else if(v.depthTexture.format===Ni)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(E){let v=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ae=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=ae}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)$t(v.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?$t(v.__webglFramebuffer[0],E,0):$t(v.__webglFramebuffer,E,0);else if(G){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),ii(v.__webglDepthbuffer[ae],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ii(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Cn(E,v,G){let ae=i.get(E);v!==void 0&&At(ae.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&An(E)}function Rn(E){let v=E.texture,G=i.get(E),ae=i.get(v);E.addEventListener("dispose",z),B(E);let te=E.textures,ce=E.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),ce){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let K=0;K<v.mipmaps.length;K++)G.__webglFramebuffer[j][K]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,K=te.length;j<K;j++){let ue=i.get(te[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let K=te[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ue=r.convert(K.format,K.colorSpace),P=r.convert(K.type),Q=T(K.internalFormat,ue,P,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),J=Tt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ii(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ft(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)At(G.__webglFramebuffer[j][K],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else At(G.__webglFramebuffer[j],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,K=te.length;j<K;j++){let ue=te[j],P=i.get(ue),Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),ft(Q,ue),At(G.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+j,Q,0),S(ue)&&M(Q)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),ft(j,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)At(G.__webglFramebuffer[K],E,v,n.COLOR_ATTACHMENT0,j,K);else At(G.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,j,0);S(v)?M(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&An(E)}function U(E){let v=E.textures;for(let G=0,ae=v.length;G<ae;G++){let te=v[G];if(S(te)&&te.mipmapsAutoUpdate===!0){let ce=A(E),pe=i.get(te).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let Pn=[];function wt(E){if(E.samples>0){if(ge(E)===!1){let v=E.textures,G=E.width,ae=E.height,te=n.COLOR_BUFFER_BIT,ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),j=v.length>1;if(j)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let P=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,ae,0,0,G,ae,te,n.NEAREST),l===!0&&(Pn.length=0,Pn.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Pn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let P=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Tt(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ft(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Le(E,v){let G=E.colorSpace,ae=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Or&&G!==Ui&&(Qe.getTransfer(G)===ut?(ae!==Yn||te!==gn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",G)),v}function Be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=ve,this.rebindTextures=Cn,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ge,this.dispose=H}function yy(n,e){function t(i,s=Ui){let r,a=Qe.getTransfer(s);if(i===gn)return n.UNSIGNED_BYTE;if(i===Vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===pr)return n.UNSIGNED_SHORT;if(i===Go)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===qc)return n.ALPHA;if(i===Yc)return n.RGB;if(i===Yn)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===Xo)return n.RED_INTEGER;if(i===as)return n.RG;if(i===$o)return n.RG_INTEGER;if(i===qo)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===da)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===Zo||i===Jo||i===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Qo||i===el||i===tl||i===nl||i===fa||i===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Qo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tl)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===yl||i===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Ml||i===pa||i===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:vy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Wn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,u=null,g=null,_=typeof XRWebGLBinding<"u",d=new vh,f={},y=t.getContextAttributes(),S=null,M=null,A=[],T=[],x=new Ce,w=null,B=null,L=new hn;L.viewport=new Et;let F=new hn;F.viewport=new Et;let z=[L,F],O=new Fo,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _e=A[Z];return _e===void 0&&(_e=new rr,A[Z]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Z){let _e=A[Z];return _e===void 0&&(_e=new rr,A[Z]=_e),_e.getGripSpace()},this.getHand=function(Z){let _e=A[Z];return _e===void 0&&(_e=new rr,A[Z]=_e),_e.getHandSpace()};function Y(Z){let _e=T.indexOf(Z.inputSource);if(_e===-1)return;let Se=A[_e];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||a),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let Z=0;Z<A.length;Z++){let _e=T[Z];_e!==null&&(T[Z]=null,A[Z].disconnect(_e))}R=null,H=null,d.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(S),u=null,p=null,m=null,s=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),B!==null){let Z=B.camera;Z.fov=B.fov,Z.zoom=B.zoom,Z.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Ni:Ai,Ie=y.stencil?Es:$n);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Ge),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Sn(p.textureWidth,p.textureHeight,{format:Yn,type:gn,depthTexture:new Pi(p.textureWidth,p.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Sn(u.framebufferWidth,u.framebufferHeight,{format:Yn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function re(Z){for(let _e=0;_e<Z.removed.length;_e++){let Se=Z.removed[_e],Ie=T.indexOf(Se);Ie>=0&&(T[Ie]=null,A[Ie].disconnect(Se))}for(let _e=0;_e<Z.added.length;_e++){let Se=Z.added[_e],Ie=T.indexOf(Se);if(Ie===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=T.length){T.push(Se),Ie=Ge;break}else if(T[Ge]===null){T[Ge]=Se,Ie=Ge;break}if(Ie===-1)break}let ve=A[Ie];ve&&ve.connect(Se)}}function $(Z,_e){_e===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_e.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _e=Z.near,Se=Z.far;d.texture!==null&&(d.depthNear>0&&(_e=d.depthNear),d.depthFar>0&&(Se=d.depthFar)),O.near=F.near=L.near=_e,O.far=F.far=L.far=Se,(R!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,H=O.far),O.layers.mask=Z.layers.mask|6,L.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Ie=Z.parent,ve=O.cameras;$(O,Ie);for(let Ge=0;Ge<ve.length;Ge++)$(ve[Ge],Ie);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&Z.isPerspectiveCamera&&(B={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,O,Ie)};function ee(Z,_e,Se){Se===null?Z.matrix.copy(_e.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_e.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_e.projectionMatrix),Z.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function(Z){return f[Z]};let ie=null;function Ee(Z,_e){if(h=_e.getViewerPose(c||a),g=_e,h!==null){let Se=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ie=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Ne=0;Ne<Se.length;Ne++){let ft=Se[Ne],mt=null;if(u!==null)mt=u.getViewport(ft);else{let Qt=m.getViewSubImage(p,ft);mt=Qt.viewport,Ne===0&&(e.setRenderTargetTextures(M,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(M))}let Je=z[Ne];Je===void 0&&(Je=new hn,Je.layers.enable(Ne),Je.viewport=new Et,z[Ne]=Je),Je.matrix.fromArray(ft.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ft.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(mt.x,mt.y,mt.width,mt.height),Ne===0&&(O.matrix.copy(Je.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(Je)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let Ne=m.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&d.init(Ne,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Ne=0;Ne<Se.length;Ne++){let ft=Se[Ne].camera;if(ft){let mt=f[ft];mt||(mt=new jr,f[ft]=mt);let Je=m.getCameraImage(ft);mt.sourceTexture=Je}}}}for(let Se=0;Se<A.length;Se++){let Ie=T[Se],ve=A[Se];Ie!==null&&ve!==void 0&&ve.update(Ie,_e,c||a)}ie&&ie(Z,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Fe=new nf;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},My=new dt,ff=new Oe;ff.set(-1,0,0,0,1,0,0,0,1);function Sy(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,ih(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,y,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),m(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&u(d,f,M)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),_(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,y,S):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===pn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===pn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let y=e.get(f),S=y.envMap,M=y.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ff),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,y,S){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*y,d.scale.value=S*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function m(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function u(d,f,y){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function _(d,f){let y=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wy(n,e,t,i){let s={},r={};function a(y,S){let M=S.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",d));let A=S.program;i.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let S=n.createBuffer(),M=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=M.length;T<x;T++){let w=M[T];if(Array.isArray(w))for(let B=0,L=w.length;B<L;B++)h(w[B],T,B,A);else h(w,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,M,A){if(p(y,S,M,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let B=0;B<x.length;B++){let L=x[B],F=_(L,!0);m(L,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function m(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function p(y,S,M,A){let T=y.value,x=S+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let w=A[x],B=!1;for(let L=0;L<T.length;L++)u(T[L],w,L)===!0&&(B=!0);return B}return u(T,A,x)}function u(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let S=y.uniforms,M=0,A=16;for(let x=0,w=S.length;x<w;x++){let B=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,F=B.length;L<F;L++){let z=B[L],O=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(S[x])||Array.isArray(z.value),H=M;for(let X=0,re=O.length;X<re;X++){let $=O[X],ee=_($,R),ie=M%A,Ee=ie%ee.boundary,Fe=ie+Ee;M+=Ee,Fe!==0&&A-Fe<ee.storage&&(M+=A-Fe),X===0&&(H=M),M+=ee.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let T=M%A;return T>0&&(M+=A-T),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):De("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(y){let S=y.target;S.removeEventListener("dispose",d),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Ey(){return di===null&&(di=new Xr(Ty,16,16,as,qn),di.name="DFG_LUT",di.minFilter=un,di.magFilter=un,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Cl=class{constructor(e={}){let{canvas:t=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:u=gn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=u,d=new Set([qo,$o,Xo]),f=new Set([gn,$n,pr,Es,Vo,Ho]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],w=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,z=null,O=null,R=null,H=null;this._outputColorSpace=Jt;let Y=0,X=0,re=null,$=-1,ee=null,ie=new Et,Ee=new Et,Fe=null,Z=new ke(0),_e=0,Se=t.width,Ie=t.height,ve=1,Ge=null,It=null,Ne=new Et(0,0,Se,Ie),ft=new Et(0,0,Se,Ie),mt=!1,Je=new Qi,Qt=new yo,Ut=!1,mn=!1,At=new dt,ii=new N,$t=new Et,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function Rn(){return re===null?ve:1}let U=i;function Pn(b,D){return t.getContext(b,D)}let wt,Tt,ge,Ft,Le,Be,E,v,G,ae,te,ce,pe,j,K,ue,P,Q,J,de,le,he,Re;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let D="webgl2";if(U=Pn(D,b),U===null)throw Pn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(b){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue("WebGLRenderer: "+b.message),b}function Xe(){wt=new O_(U),wt.init(),le=new yy(U,wt),Tt=new E_(U,wt,e,le),ge=new _y(U,wt),Tt.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),O=U.createFramebuffer(),R=U.createFramebuffer(),H=U.createFramebuffer(),Ft=new z_(U),Le=new iy,Be=new xy(U,wt,ge,Le,Tt,le,Ft),E=new F_(L),v=new Vm(U),he=new w_(U,v),G=new B_(U,v,Ft,he),ae=new V_(U,G,v,he,Ft),Q=new G_(U,Tt,Be),K=new A_(Le),te=new ny(L,E,wt,Tt,he,K),ce=new Sy(L,Le),pe=new ry,j=new uy(wt),P=new S_(L,E,ge,ae,g,l),ue=new gy(L,ae,Tt),Re=new wy(U,Ft,Tt,ge),J=new T_(U,wt,Ft),de=new k_(U,wt,Ft),Ft.programs=te.programs,L.capabilities=Tt,L.extensions=wt,L.properties=Le,L.renderLists=pe,L.shadowMap=ue,L.state=ge,L.info=Ft}_!==gn&&(B=new W_(_,t.width,t.height,o,s,r));let oe=new bh(L,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(Se,Ie,!1))},this.getSize=function(b){return b.set(Se,Ie)},this.setSize=function(b,D,q=!0){if(oe.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,Ie=D,t.width=Math.floor(b*ve),t.height=Math.floor(D*ve),q===!0&&(t.style.width=b+"px",t.style.height=D+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Se*ve,Ie*ve).floor()},this.setDrawingBufferSize=function(b,D,q){Se=b,Ie=D,ve=q,t.width=Math.floor(b*q),t.height=Math.floor(D*q),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(_===gn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ie)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,D,q,k){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,D,q,k),ge.viewport(ie.copy(Ne).multiplyScalar(Rn()).round())},this.getScissor=function(b){return b.copy(ft)},this.setScissor=function(b,D,q,k){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,D,q,k),ge.scissor(Ee.copy(ft).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){ge.setScissorTest(mt=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){It=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,q=!0){let k=0;if(b){let V=!1;if(re!==null){let me=re.texture.format;V=d.has(me)}if(V){let me=re.texture.type,Me=f.has(me),fe=P.getClearColor(),be=P.getClearAlpha(),Ae=fe.r,ze=fe.g,je=fe.b;Me?(y[0]=Ae,y[1]=ze,y[2]=je,y[3]=be,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=Ae,S[1]=ze,S[2]=je,S[3]=be,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P.dispose(),pe.dispose(),j.dispose(),Be.dispose(),Le.dispose(),E.dispose(),ae.dispose(),G.dispose(),he.dispose(),Re.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",su),oe.removeEventListener("sessionend",ru),ps.stop()};function Pe(b){b.preventDefault(),Qc("WebGLRenderer: Context Lost."),F=!0}function He(){Qc("WebGLRenderer: Context Restored."),F=!1;let b=Ft.autoReset,D=ue.enabled,q=ue.autoUpdate,k=ue.needsUpdate,V=ue.type;Xe(),Ft.autoReset=b,ue.enabled=D,ue.autoUpdate=q,ue.needsUpdate=k,ue.type=V}function xe(b){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){let D=b.target;D.removeEventListener("dispose",pt),qt(D)}function qt(b){Wi(b),Le.remove(b)}function Wi(b){let D=Le.get(b).programs;D!==void 0&&(D.forEach(function(q){te.releaseProgram(q)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,q,k,V,me){D===null&&(D=An);let Me=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=Vp(b,D,q,k,V);ge.setMaterial(k,Me);let be=q.index,Ae=1;if(k.wireframe===!0){if(be=G.getWireframeAttribute(q),be===void 0)return;Ae=2}let ze=q.drawRange,je=q.attributes.position,we=ze.start*Ae,Ke=(ze.start+ze.count)*Ae;me!==null&&(we=Math.max(we,me.start*Ae),Ke=Math.min(Ke,(me.start+me.count)*Ae)),be!==null?(we=Math.max(we,0),Ke=Math.min(Ke,be.count)):je!=null&&(we=Math.max(we,0),Ke=Math.min(Ke,je.count));let Lt=Ke-we;if(Lt<0||Lt===1/0)return;he.setup(V,k,fe,q,be);let _t,gt=J;if(be!==null&&(_t=v.get(be),gt=de,gt.setIndex(_t)),V.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*Rn()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(V.isLine){let tn=k.linewidth;tn===void 0&&(tn=1),ge.setLineWidth(tn*Rn()),V.isLineSegments?gt.setMode(U.LINES):V.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else V.isPoints?gt.setMode(U.POINTS):V.isSprite&&gt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let tn=V._multiDrawStarts,Te=V._multiDrawCounts,ln=V._multiDrawCount,ot=be?v.get(be).bytesPerElement:1,ms=Le.get(k).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)ms.setValue(U,"_gl_DrawID",nn),gt.render(tn[nn]/ot,Te[nn])}else if(V.isInstancedMesh)gt.renderInstances(we,Lt,V.count);else if(q.isInstancedBufferGeometry){let tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,tn);gt.renderInstances(we,Lt,Te)}else gt.render(we,Lt)};function iu(b,D,q,k){z!==null&&b.isNodeMaterial&&z.setObject(k,b),Ut===!0&&K.setState(b,q,!1),b.transparent===!0&&b.side===Mt&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,Tr(b,D,k),b.side=rs,b.needsUpdate=!0,Tr(b,D,k),b.side=Mt):Tr(b,D,k)}this.compile=function(b,D,q=null){q===null&&(q=b),z!==null&&z.renderStart(b,D,q),T=j.get(q),T.init(D),w.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),mn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,mn),Ut===!0&&K.setGlobalState(this.clippingPlanes,D),z!==null&&ue.render(T.state.shadowsArray,q,D);let k=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let me=V.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let fe=me[Me];iu(fe,q,D,V),k.add(fe)}else iu(me,q,D,V),k.add(me)}),T=w.pop(),z!==null&&z.renderEnd(),k},this.compileAsync=function(b,D,q=null){let k=this.compile(b,D,q);return new Promise(V=>{function me(){if(k.forEach(function(Me){let be=Le.get(Me).currentProgram;(be===void 0||be.isReady())&&k.delete(Me)}),k.size===0){V(b);return}setTimeout(me,10)}wt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let jl=null;function zp(b){jl&&jl(b)}function su(){ps.stop()}function ru(){ps.start()}let ps=new nf;ps.setAnimationLoop(zp),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(b){jl=b,oe.setAnimationLoop(b),b===null?ps.stop():ps.start()},oe.addEventListener("sessionstart",su),oe.addEventListener("sessionend",ru),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(b,D);let q=oe.enabled===!0&&oe.isPresenting===!0,k=B!==null&&(re===null||q)&&B.begin(L,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,D,re),T=j.get(b,w.length),T.init(D),T.state.textureUnits=Be.getTextureUnits(),w.push(T),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Qt.setFromArrayCamera(D):Je.setFromProjectionMatrix(At,Ln,D.reversedDepth),mn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,mn),A=pe.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Me=L.xr.getDepthSensingMesh();Me!==null&&Kl(Me,D,-1/0,L.sortObjects)}Kl(b,D,0,L.sortObjects),A.finish(),z!==null&&z.updateLights(T.state.lightsArray),L.sortObjects===!0&&A.sort(Ge,It),Cn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Cn&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&K.beginShadows();let V=T.state.shadowsArray;if(ue.render(V,b,D),Ut===!0&&K.endShadows(),(k&&B.hasRenderPass())===!1){let Me=A.opaque,fe=A.transmissive;if(T.setupLights(),D.isArrayCamera){let be=D.cameras;if(fe.length>0)for(let Ae=0,ze=be.length;Ae<ze;Ae++){let je=be[Ae];ou(Me,fe,b,je)}Cn&&P.render(b);for(let Ae=0,ze=be.length;Ae<ze;Ae++){let je=be[Ae];au(A,b,je,je.viewport)}}else fe.length>0&&ou(Me,fe,b,D),Cn&&P.render(b),au(A,b,D)}re!==null&&X===0&&(Be.updateMultisampleRenderTarget(re),Be.updateRenderTargetMipmap(re)),k&&B.end(L),b.isScene===!0&&b.onAfterRender(L,b,D),he.resetDefaultState(),$=-1,ee=null,w.pop(),w.length>0?(T=w[w.length-1],Be.setTextureUnits(T.state.textureUnits),Ut===!0&&K.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,z!==null&&z.renderEnd()};function Kl(b,D,q,k){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Me=D.isArrayCamera?Qt:Je;if(!b.frustumCulled||b.intersectsFrustum(Me)){k&&$t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);let fe=ae.update(b),be=b.material;be.visible&&A.push(b,fe,be,q,$t.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Me=D.isArrayCamera?Qt:Je;if(!b.frustumCulled||b.intersectsFrustum(Me)){let fe=ae.update(b),be=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$t.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(be)){let Ae=fe.groups;for(let ze=0,je=Ae.length;ze<je;ze++){let we=Ae[ze],Ke=be[we.materialIndex];Ke&&Ke.visible&&A.push(b,fe,Ke,q,$t.z,we,D)}}else be.visible&&A.push(b,fe,be,q,$t.z,null,D)}}}let me=b.children;for(let Me=0,fe=me.length;Me<fe;Me++)Kl(me[Me],D,q,k)}function au(b,D,q,k){let{opaque:V,transmissive:me,transparent:Me}=b;T.setupLightsView(q),Ut===!0&&K.setGlobalState(L.clippingPlanes,q),k&&ge.viewport(ie.copy(k)),V.length>0&&Pa(V,D,q),me.length>0&&Pa(me,D,q),Me.length>0&&Pa(Me,D,q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ou(b,D,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let we=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Sn(1,1,{generateMipmaps:!0,type:we?qn:gn,minFilter:Di,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let me=T.state.transmissionRenderTarget[k.id],Me=k.viewport||ie;me.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);let fe=L.getRenderTarget(),be=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(me),L.getClearColor(Z),_e=L.getClearAlpha(),_e<1&&L.setClearColor(16777215,.5),L.clear(),Cn&&P.render(q);let ze=L.toneMapping;L.toneMapping=ui;let je=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ut===!0&&K.setGlobalState(L.clippingPlanes,k),Pa(b,q,k),Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me),wt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ke=0,Lt=D.length;Ke<Lt;Ke++){let _t=D[Ke],{object:gt,geometry:tn,material:Te,group:ln}=_t;if(Te.side===Mt&&gt.layers.test(k.layers)){let ot=Te.side;Te.side=pn,Te.needsUpdate=!0,lu(gt,q,k,tn,Te,ln),Te.side=ot,Te.needsUpdate=!0,we=!0}}we===!0&&(Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me))}L.setRenderTarget(fe,be,Ae),L.setClearColor(Z,_e),je!==void 0&&(k.viewport=je),L.toneMapping=ze}function Pa(b,D,q){let k=D.isScene===!0?D.overrideMaterial:null;for(let V=0,me=b.length;V<me;V++){let Me=b[V],{object:fe,geometry:be,group:Ae}=Me,ze=Me.material;ze.allowOverride===!0&&k!==null&&(ze=k),fe.layers.test(q.layers)&&lu(fe,D,q,be,ze,Ae)}}function lu(b,D,q,k,V,me){z!==null&&V.isNodeMaterial&&z.setObject(b,V),b.onBeforeRender(L,D,q,k,V,me),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(L,D,q,k,b,me),V.transparent===!0&&V.side===Mt&&V.forceSinglePass===!1?(V.side=pn,V.needsUpdate=!0,L.renderBufferDirect(q,D,k,V,b,me),V.side=rs,V.needsUpdate=!0,L.renderBufferDirect(q,D,k,V,b,me),V.side=Mt):L.renderBufferDirect(q,D,k,V,b,me),b.onAfterRender(L,D,q,k,V,me)}function cu(b){let D=0;for(let q of b)q.texture!==null&&D++;return D}function Tr(b,D,q){D.isScene!==!0&&(D=An);let k=Le.get(b),V=T.state.lights,me=T.state.shadowsArray,Me=V.state.version,fe=te.getParameters(b,V.state,me,D,q,T.state.lightProbeGridArray),be=te.getProgramCacheKey(fe),Ae=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=E.get(b.envMap||k.environment,ze),k.envMapRotation=k.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",pt),Ae=new Map,k.programs=Ae,k.programVariants=new Map);let je=Ae.get(be);if(je!==void 0){if(k.currentProgram===je&&k.lightsStateVersion===Me)return uu(b,fe),je}else fe.uniforms=te.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,q,fe),b.onBeforeCompile(fe,L),je=te.acquireProgram(fe,be),Ae.set(be,je),k.uniforms=fe.uniforms;let we=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=K.uniform),uu(b,fe),k.needsLights=Wp(b),k.lightsStateVersion=Me,k.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=cu(T.state.lightProbeGridArray),k.currentProgram=je,k.uniformsList=null,je}function Gp(b,D,q,k,V){let me=Le.get(b),Me=me.currentProgram.id+","+k+","+V,fe=me.programVariants.get(Me);return fe===void 0?(fe=Tr(b,D,q),me.programVariants.set(Me,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=k,me.toneMapping=V),fe}function hu(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=gr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function uu(b,D){let q=Le.get(b);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Vp(b,D,q,k,V){D.isScene!==!0&&(D=An),Be.resetTextureUnits();let me=D.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,fe=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Qe.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ae=E.get(k.envMap||Me,be),ze=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,je=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color,_t=ui;k.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(_t=L.toneMapping);let gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=gt!==void 0?gt.length:0,Te=Le.get(k),ln=T.state.lights;if(Ut===!0&&(mn===!0||b!==ee)){let Ct=b===ee&&k.id===$;K.setState(k,b,Ct)}let ot=!1,ms=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ln.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ae||k.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==je||Te.morphTargets!==we||Te.morphNormals!==Ke||Te.morphColors!==Lt||Te.morphTargetsCount!==tn||Te.numLightProbeGrids!==cu(T.state.lightProbeGridArray)?ot=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==_t)&&(ms=!0):(ot=!0,Te.__version=k.version);let nn=Te.currentProgram;(ot===!0||ms===!0)&&(nn=ms===!0?Gp(k,D,V,fe,_t):Tr(k,D,V),z&&k.isNodeMaterial&&z.onUpdateProgram(k,nn,Te));let Ia=!1,Xi=!1,gs=!1,st=nn.getUniforms(),en=Te.uniforms;if(ge.useProgram(nn.program)&&(Ia=!0,Xi=!0,gs=!0),k.id!==$&&($=k.id,Xi=!0),Ia||ee!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",b.projectionMatrix),st.setValue(U,"viewMatrix",b.matrixWorldInverse);let Yt=st.map.cameraPosition;Yt!==void 0&&Yt.setValue(U,ii.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&st.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),ee!==b&&(ee=b,Xi=!0,gs=!0)}if(Te.needsLights&&(ln.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",ln.state.sunShadowMap,Be),ln.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,Be),ln.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",ln.state.spotShadowMap,Be),ln.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",ln.state.pointShadowMap,Be)),V.isSkinnedMesh){st.setOptional(U,V,"bindMatrix"),st.setOptional(U,V,"bindMatrixInverse");let Ct=V.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),st.setValue(U,"boneTexture",Ct.boneTexture,Be))}V.isBatchedMesh&&(st.setOptional(U,V,"batchingTexture"),st.setValue(U,"batchingTexture",V._matricesTexture,Be),st.setOptional(U,V,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",V._indirectTexture,Be),st.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",V._colorsTexture,Be));let kn=q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Q.update(V,q,nn),(Xi||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,st.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(en.envMapIntensity.value=D.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Ey()),Xi){if(st.setValue(U,"toneMappingExposure",L.toneMappingExposure),Te.needsLights&&Hp(en,gs),me&&k.fog===!0&&ce.refreshFogUniforms(en,me),ce.refreshMaterialUniforms(en,k,ve,Ie,T.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Ct=M,Yt=0;for(let vi of T.state.lightProbeGridArray)vi.texture!==null&&(Ct.textures[Yt]=vi.texture,Ct.min[Yt]=vi.boundingBox.min,Ct.max[Yt]=vi.boundingBox.max,Ct.resolution[Yt]=vi.resolution,Yt++);for(let vi in Ct)Ct[vi].length=Yt;en.probesSH.value=Ct.textures,en.probesMin.value=Ct.min,en.probesMax.value=Ct.max,en.probesResolution.value=Ct.resolution}gr.upload(U,hu(Te),en,Be)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(gr.upload(U,hu(Te),en,Be),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&st.setValue(U,"center",V.center),st.setValue(U,"modelViewMatrix",V.modelViewMatrix),st.setValue(U,"normalMatrix",V.normalMatrix),st.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Ct=k.uniformsGroups;for(let Yt=0,vi=Ct.length;Yt<vi;Yt++){let fu=Ct[Yt];Re.update(fu,nn),Re.bind(fu,nn)}}return nn}function Hp(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Wp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,D,q){let k=Le.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Le.get(b.texture).__webglTexture=D,Le.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let q=Le.get(b);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,q=0){re=b,Y=D,X=q;let k=null,V=!1,me=!1;if(b){let fe=Le.get(b);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ie.copy(b.viewport),Ee.copy(b.scissor),Fe=b.scissorTest,ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(Fe),$=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(fe.__hasExternalTextures)Be.rebindTextures(b,Le.get(b.texture).__webglTexture,Le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=Le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?k=Ae[D][q]:k=Ae[D],V=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?k=Le.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?k=Ae[q]:k=Ae,ie.copy(b.viewport),Ee.copy(b.scissor),Fe=b.scissorTest}else ie.copy(Ne).multiplyScalar(ve).floor(),Ee.copy(ft).multiplyScalar(ve).floor(),Fe=mt;if(q!==0&&(k=O),ge.bindFramebuffer(U.FRAMEBUFFER,k)&&ge.drawBuffers(b,k),ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(Fe),V){let fe=Le.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,q)}else if(me){let fe=D;for(let be=0;be<b.textures.length;be++){let Ae=Le.get(b.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ae.__webglTexture,q,fe)}}else if(b!==null&&q!==0){let fe=Le.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,q)}$=-1};function du(b){let D=Le.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Tt.textureFormatReadable(b.format),D.__typeReadable=Tt.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,q,k,V,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(U.FRAMEBUFFER,be);try{let Ae=b.textures[fe],ze=Ae.format,je=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=du(Ae);if(we.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-k&&q>=0&&q<=b.height-V&&U.readPixels(D,q,k,V,le.convert(ze),le.convert(je),me)}finally{let Ae=re!==null?Le.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,D,q,k,V,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be)if(D>=0&&D<=b.width-k&&q>=0&&q<=b.height-V){ge.bindFramebuffer(U.FRAMEBUFFER,be);let Ae=b.textures[fe],ze=Ae.format,je=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=du(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(D,q,k,V,le.convert(ze),le.convert(je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Lt=re!==null?Le.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Lt);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ad(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ke),U.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,q=0){let k=Math.pow(2,-q),V=Math.floor(b.image.width*k),me=Math.floor(b.image.height*k),Me=D!==null?D.x:0,fe=D!==null?D.y:0;Be.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Me,fe,V,me),ge.unbindTexture()},this.copyTextureToTexture=function(b,D,q=null,k=null,V=0,me=0){let Me,fe,be,Ae,ze,je,we,Ke,Lt,_t=b.isCompressedTexture?b.mipmaps[me]:b.image;if(q!==null)Me=q.max.x-q.min.x,fe=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,ze=q.min.y,je=q.isBox3?q.min.z:0;else{let st=Math.pow(2,-V);Me=Math.floor(_t.width*st),fe=Math.floor(_t.height*st),b.isDataArrayTexture?be=_t.depth:b.isData3DTexture?be=Math.floor(_t.depth*st):be=1,Ae=0,ze=0,je=0}k!==null?(we=k.x,Ke=k.y,Lt=k.z):(we=0,Ke=0,Lt=0);let gt=le.convert(D.format),tn=le.convert(D.type),Te;D.isData3DTexture?(Be.setTexture3D(D,0),Te=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Be.setTexture2DArray(D,0),Te=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(D,0),Te=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ln=ge.getParameter(U.UNPACK_ROW_LENGTH),ot=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),ms=ge.getParameter(U.UNPACK_SKIP_PIXELS),nn=ge.getParameter(U.UNPACK_SKIP_ROWS),Ia=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(U.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let Xi=b.isDataArrayTexture||b.isData3DTexture,gs=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let st=Le.get(b),en=Le.get(D),kn=Le.get(st.__renderTarget),Ct=Le.get(en.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Yt=0;Yt<be;Yt++)Xi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(b).__webglTexture,V,je+Yt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,me,Lt+Yt)),U.blitFramebuffer(Ae,ze,Ae+Me,ze+fe,we,Ke,we+Me,Ke+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Le.has(b)){let st=Le.get(b),en=Le.get(D);ge.bindFramebuffer(U.READ_FRAMEBUFFER,R),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let kn=0;kn<be;kn++)Xi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,V,je+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,V),gs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,me,Lt+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,me),V!==0?U.blitFramebuffer(Ae,ze,Ae+Me,ze+fe,we,Ke,we+Me,Ke+fe,U.COLOR_BUFFER_BIT,U.NEAREST):gs?U.copyTexSubImage3D(Te,me,we,Ke,Lt+kn,Ae,ze,Me,fe):U.copyTexSubImage2D(Te,me,we,Ke,Ae,ze,Me,fe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gs?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,tn,_t.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,_t.data):U.texSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,tn,_t):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,we,Ke,Me,fe,gt,tn,_t.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,we,Ke,_t.width,_t.height,gt,_t.data):U.texSubImage2D(U.TEXTURE_2D,me,we,Ke,Me,fe,gt,tn,_t);ge.pixelStorei(U.UNPACK_ROW_LENGTH,ln),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ms),ge.pixelStorei(U.UNPACK_SKIP_ROWS,nn),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Ia),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(b){Le.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){Y=0,X=0,re=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var pf={type:"change"},Sh={type:"start"},gf={type:"end"},Il=new Ri,mf=new cn,Ay=Math.cos(70*Zn.DEG2RAD),zt=new N,_n=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,Ll=class extends oa{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Mn,this._lastTargetPosition=new N,this._quat=new Mn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hr,this._sphericalDelta=new hr,this._scale=1,this._panOffset=new N,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new N,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ry.bind(this),this._onPointerDown=Cy.bind(this),this._onPointerUp=Py.bind(this),this._onContextMenu=Oy.bind(this),this._onMouseWheel=Dy.bind(this),this._onKeyDown=Ny.bind(this),this._onTouchStart=Uy.bind(this),this._onTouchMove=Fy.bind(this),this._onMouseDown=Iy.bind(this),this._onMouseMove=Ly.bind(this),this._interceptControlDown=By.bind(this),this._interceptControlUp=ky.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pf),this.update(),this.state=ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=_n:i>Math.PI&&(i-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<Ay?this.object.lookAt(this.target):(mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(mf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(pf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Cy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ry(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Py(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gf),this.state=ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Iy(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ct.DOLLY;break;case is.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}break;case is.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Sh)}function Ly(n){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Dy(n){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(n.preventDefault(),this.dispatchEvent(Sh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gf))}function Ny(n){this.enabled!==!1&&this._handleKeyDown(n)}function Uy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1){this.state=ct.NONE;break}this._handleTouchStartRotate(n),this.state=ct.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1){this.state=ct.NONE;break}this._handleTouchStartPan(n),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ct.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Sh)}function Fy(n){switch(this._trackPointer(n),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ct.NONE}}function Oy(n){this.enabled!==!1&&n.preventDefault()}function By(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ky(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Fi=0,zy=1,Gy=2,Vy=3,jn=4,_f=["socken","waesche","decke","korb","buecher","schuhe"];function wh(n,e,t,i,s,r){let a=n*e,o=new Float64Array(a).fill(1/0),l=new Int32Array(a).fill(-1),c=[];for(let m of t)o[m]=0,c.push(m);let h=new Uint8Array(a);for(;c.length;){let m=0;for(let _=1;_<c.length;_++)o[c[_]]<o[c[m]]&&(m=_);let p=c.splice(m,1)[0];if(h[p])continue;if(h[p]=1,i(p)){let _=[];for(let d=p;d!==-1;d=l[d])_.push(d);return _.reverse()}let u=p%n,g=p/n|0;for(let[_,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=u+_,y=g+d;if(f<0||y<0||f>=n||y>=e)continue;let S=y*n+f;if(h[S]||s(S)&&!i(S))continue;let M=o[p]+r(p,S);M<o[S]&&(o[S]=M,l[S]=p,c.push(S))}}return null}function Hy(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function Wy(n,e){for(let t=0;t<60;t++){let i=Xy(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function Xy(n,e){let t=mi(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),r=2*i+1,a=2*s+1,o=Hy(n,t),l=(O,R)=>R*i+O,c=new Set,h=new Map,m=(O,R)=>{let H=O<R?O*9999+R:R*9999+O;return h.has(H)||h.set(H,1+t()*5),h.get(H)},p=Math.floor(t()*s),u=Math.floor(t()*s),g=[l(0,p)],_=2+Math.floor(t()*2)+(i>=9?1:0);for(let O=0;O<_;O++){let R=(O+1)/(_+1),H=Math.max(1,Math.min(i-2,Math.round(R*(i-1)+(t()-.5)*2))),Y=O%2===0==p<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);g.push(l(H,Y))}g.push(l(i-1,u));let d=[g[0]];for(let O=1;O<g.length;O++){let R=new Set(d),H=g[O];if(R.has(H))return null;let Y=wh(i,s,[d[d.length-1]],X=>X===H,X=>R.has(X),m);if(!Y)return null;d=d.concat(Y.slice(1))}if(d.indexOf(l(i-1,u))!==d.length-1||d.length<i+3)return null;d.forEach(O=>c.add(O));let f=[[0,2*p+1]],y=[r-1,2*u+1],S=[{spawn:0,nodes:d}],M=0;for(let O=0;O<30&&M<o.alts;O++){let R=Math.floor(t()*(d.length-4)),H=R+3+Math.floor(t()*Math.min(8,d.length-R-3));if(H>=d.length)continue;let Y=d[R],X=d[H],re=wh(i,s,[Y],$=>$===X,$=>c.has($)&&$!==Y,m);if(!(!re||re.length<4||re.length>(H-R+1)*2.2+2)){re.slice(1,-1).forEach($=>c.add($));for(let $ of S.slice()){let ee=$.nodes.indexOf(Y),ie=$.nodes.indexOf(X);ee>=0&&ie>ee&&S.push({spawn:$.spawn,nodes:[...$.nodes.slice(0,ee),...re,...$.nodes.slice(ie+1)]})}M++}}let A=1;for(let O=0;O<30&&A<o.spawns;O++){let R=t()<.5,H=1+Math.floor(t()*(i-3)),Y=R?0:s-1,X=l(H,Y);if(c.has(X))continue;let re=[2*H+1,R?0:a-1];if(f.some(Z=>Z[0]===re[0]&&Z[1]===re[1]))continue;let $=new Set(d),ee=new Set(d.slice(1,Math.floor(d.length*.75))),ie=wh(i,s,[X],Z=>ee.has(Z),Z=>c.has(Z),m);if(!ie||ie.length<3)continue;ie.slice(0,-1).forEach(Z=>c.add(Z));let Ee=ie[ie.length-1],Fe=f.length;f.push(re);for(let Z of S.slice()){if(Z.spawn!==0)continue;let _e=Z.nodes.indexOf(Ee);_e>=0&&S.push({spawn:Fe,nodes:[...ie.slice(0,-1),...Z.nodes.slice(_e)]})}A++}let T=new Uint8Array(r*a),x=(O,R)=>R*r+O,w=O=>{let R=[f[O.spawn]],H=O.nodes[0],Y=2*(H%i)+1,X=2*Math.floor(H/i)+1;R.push([Y,X]);for(let re=1;re<O.nodes.length;re++){let $=O.nodes[re],ee=2*($%i)+1,ie=2*Math.floor($/i)+1;R.push([(Y+ee)/2,(X+ie)/2],[ee,ie]),Y=ee,X=ie}return R.push(y),R},B=S.map(w);for(let O of B)for(let[R,H]of O)T[x(R,H)]=zy;f.forEach(([O,R])=>T[x(O,R)]=Gy),T[x(y[0],y[1])]=Vy;let L=[],F=.1+t()*.05;for(let O=0;O<r*a;O++)T[O]!==Fi||t()>=F||(T[O]=jn,L.push({x:O%r,y:Math.floor(O/r),kind:_f[Math.floor(t()*_f.length)],rot:t()*Math.PI*2,v:t()}));let z=new Set(B.map(O=>O.map(R=>R.join(",")).join(";"))).size;return{night:n,seed:e,W:r,H:a,grid:T,clutter:L,spawns:f,goal:y,routes:S.map((O,R)=>({spawn:O.spawn,tiles:B[R],len:B[R].length})),branches:z}}var gi={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},xt={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3."},b:{name:"Nachgl\xFChen",desc:"Treffer brennen nach: 3 s lang zus\xE4tzlicher Licht-Schaden."}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Doppelter Schaden, gegen Albtr\xE4ume dreifach."},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie."}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:9,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr."},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz."}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"Deutlich gr\xF6\xDFere Reichweite."},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an."}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:13,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"Gr\xF6\xDFerer Bereich."},b:{name:"Frisch aufgebr\xFCht",desc:"Halb so viel mehr Schaden."}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"Gr\xF6\xDFere Reichweite."},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 %)."}}},leuchtturm:{name:"Leuchtturm",cost:140,dtype:"licht",dmg:90,rate:.28,range:99,minRange:2,kind:"snipe",color:12577023,desc:"Sieht das ganze Zimmer au\xDFer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.",paths:{a:{name:"Nebelhorn",desc:"Der Treffer bet\xE4ubt kurz und trifft Geister daneben mit 40 % Schaden."},b:{name:"Fresnel-Linse",desc:"Geister unter 35 % Leben l\xF6sen sich nach dem Treffer sofort auf (au\xDFer Bosse)."}}}},Dl=["nachtlicht","atem","kette","waerme","lampe","tagebuch","leuchtturm"],Oi=4;function Th(n,e,t=null){let i=xt[n],s=e-1,r={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0,minRange:i.minRange||0,splash:0,execute:0};i.range>=50&&(r.range=i.range);let a=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&a==="a"&&(r.targets=o?3:2,r.dmg*=.85),n==="nachtlicht"&&a==="b"&&(r.burn=r.dmg*(o?.5:.4)),n==="lampe"&&a==="a"&&(r.dmg*=2,r.bossMul=1.5),n==="lampe"&&a==="b"&&(r.pierce=!0,r.range*=1.1),n==="kette"&&a==="a"&&(r.chain+=o?4:2),n==="kette"&&a==="b"&&(r.shieldMul=4,r.stun=o?.5:.3),n==="atem"&&a==="a"&&(r.range*=1.4),n==="atem"&&a==="b"&&(r.pause=o?1.5:1),n==="waerme"&&a==="a"&&(r.range*=1.35),n==="waerme"&&a==="b"&&(r.dmg*=1.5),n==="tagebuch"&&a==="a"&&(r.range*=1.4),n==="tagebuch"&&a==="b"&&(r.mark+=.2),n==="leuchtturm"&&a==="a"&&(r.stun=o?1.5:1,r.splash=.4),n==="leuchtturm"&&a==="b"&&(r.execute=o?.45:.35),r}var $y=(n,e)=>Math.round(xt[n].cost*(.75+.35*e)),Eh=n=>Math.round(n*.7),qe={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{waerme:.6},info:"Klein und schnell. W\xE4rme erwischt es schlecht."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.3},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{licht:.5,waerme:1.5},slowRes:.5,info:"Z\xE4h. Halbiert Licht, anf\xE4llig f\xFCr W\xE4rme. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{funken:.6,licht:1.25},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{waerme:.8},shield:.8,info:"Tr\xE4gt einen Schild. Funken brechen ihn schneller."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{licht:.75,funken:1.3},heal:.06,info:"Heilt Geister in ihrer N\xE4he. Anf\xE4llig f\xFCr Funken."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},flug:{name:"Gedankensprung",hp:30,speed:.85,reward:5,harm:1,size:.38,color:16757726,res:{waerme:.7},flies:!0,info:"Fliegt in Luftlinie vom Schrank zum Bett, \xFCber alles hinweg. W\xE4rme erwischt ihn schlecht."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Cs=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?"],Kn={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Licht-T\xFCrme reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle T\xFCrme reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},Gt={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"+30 % Schild",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Leben, +30 % Panzer",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"+25 % Tempo (alle)",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},yr=2.5;function qy(n,e){if(n<=1)return"klar";let t=mi(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var pi={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle T\xFCrme machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},xf=["klopf","tee","fenster","fotos","gruebeln"],Yy=(n,e)=>({mut:pi[n].mut?pi[n].mut(e):0,cost:pi[n].cost?pi[n].cost(e):0}),Un={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Spieluhr",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function Sf(n,e,t=[]){let i=mi(e^31249^n*131),s=[],r={};for(let a of t)r[a]=(r[a]||0)+1;for(;s.length<3;){let a=Object.keys(Un).filter(h=>!s.includes(h)),o=a.map(h=>Math.pow(1/3,r[h]||0)),l=i()*o.reduce((h,m)=>h+m,0),c=a[a.length-1];for(let h=0;h<a.length;h++)if(l-=o[h],l<=0){c=a[h];break}s.push(c)}return s}function Zy(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var Ah=6;function wf(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var _i=15;function Tf(n){return 5+Math.min(5,Math.floor(n/2))}var Jy=n=>110+20*Math.min(n-1,12),Ef=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var Ch=n=>10+4*n,Af=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1],["flug",5,1,1]],yf={hpNight:1.12,hpWave:.2};function jy(n,e,t,i=1,s=1,r=[]){let a=Tf(n),o=Math.pow(yf.hpNight,n-1)*(1+yf.hpWave*(e-1)),l=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),c=Math.max(3,Math.round(l*i)),h=Af.filter(([_,d,f])=>(n>d||n===d&&e>=f)&&!r.includes(_)).map(([_,,,d])=>[_,d]),m=h.reduce((_,d)=>_+d[1],0),p=[],u=0,g=t()<.35;for(let _=0;_<c;_++){let d=t()*m,f=h[0][0];for(let[S,M]of h)if((d-=M)<0){f=S;break}p.push(_<l?[u,f,o]:[u,f,o,1]);let y=qe[f].hp>100?1.2:0;u+=y+(g?_%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===a&&n===_i?(p.push([u+2,"albtraum",o*(.7+n*.08)]),p.push([u+14,"grossalb",o*(.7+n*.08)*2.6])):e===a&&p.push([u+2,"albtraum",o*(n===1?.45:.7+n*.08)]),p}var Nn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25,mut:1.2,tileGood:.75,tileBuff:1.15,tileBad:.7,gUp:1,gDown:2,gUpMul:.6,gDownMul:1.3},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20,mut:1,tileGood:.6,tileBuff:1,tileBad:1,gUp:1,gDown:1,gUpMul:1,gDownMul:1},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Turm teurer und einer billiger, selten einer gesperrt, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20,mut:.9,tileGood:.45,tileBuff:.85,tileBad:1.25,towerUp:1.3,towerDown:.85,lock:.25,gUp:2,gDown:1,gUpMul:1.3,gDownMul:.8},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, T\xFCrme teurer und manchmal einer gesperrt, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15,mut:.8,tileGood:.3,tileBuff:.7,tileBad:1.5,towerUp:1.5,towerDown:.85,lock:.5,gUp:2,gDown:1,gUpMul:1.6,gDownMul:.6}},Nl=["easy","normal","hard","nightmare"],vf=5,Jn=[{id:"common",name:"Gew\xF6hnlich",w:60,color:14212328},{id:"rare",name:"Selten",w:25,color:5941503},{id:"epic",name:"Episch",w:11,color:11563263},{id:"legendary",name:"Legend\xE4r",w:4,color:16761402}],os={power:{name:"St\xE4rke",vals:[.15,.3,.5,.8]},range:{name:"Reichweite",vals:[.1,.2,.3,.45]},speed:{name:"Tempo",vals:[.12,.25,.4,.6]}};function Ky(n,e,t,i){if(e<vf)return[];let s=mi(t^463333^e*977),r=n.W,a=n.H,o=[];for(let u of n.routes)for(let[g,_]of u.tiles)o.push([g,_]);let l=[];for(let u=0;u<a;u++)for(let g=0;g<r;g++){if(n.grid[u*r+g]!==Fi)continue;let _=0;for(let[d,f]of o)(d-g)**2+(f-u)**2<=6.25&&_++;_&&l.push({x:g,y:u,v:_})}l.sort((u,g)=>g.v-u.v);let c=l.slice(0,Math.max(8,Math.round(l.length*.25))),h=Math.min(6,2+Math.floor((e-vf)/3)),m=[],p=Jn.reduce((u,g)=>u+g.w,0);for(let u=0;u<h&&c.length;u++){let g=c.splice(Math.floor(s()*c.length),1)[0],_=s()<i.tileGood,d=s()*p,f=0;for(let T=0;T<Jn.length;T++)if(d-=Jn[T].w,d<=0){f=T;break}let y=Object.keys(os),S=y[Math.floor(s()*y.length)],M=os[S].vals[f],A=_?M*i.tileBuff:-Math.min(.7,M*.8*i.tileBad);m.push({x:g.x,y:g.y,good:_,rar:f,stat:S,v:Math.round(A*100)/100})}return m}var bf={hp:.25,speed:.15,dmg:.2};function Qy(n,e,t){if(n<2)return[];let i=mi(e^24663^n*6151),s=Af.filter(([,l])=>n>=l).map(([l])=>l),r=[],a=new Set,o=l=>{let c=i()<.25?"*":s[Math.floor(i()*s.length)],h=Object.keys(bf),m=h[Math.floor(i()*h.length)];a.has(c+m)&&(c="*"),a.add(c+m);let p=bf[m]*(l?t.gUpMul:t.gDownMul)*(c==="*"?.5:1),u=(l?1:-1)*(m==="dmg"?-1:1);r.push({type:c,stat:m,v:Math.round(u*Math.min(.6,p)*100)/100,up:l})};for(let l=0;l<(t.gUp||0);l++)o(!0);for(let l=0;l<(t.gDown||0);l++)o(!1);return r}function ev(n,e,t){let i={cost:{},locked:null};if(!t.towerUp||n<2)return i;let s=mi(e^28899^n*4099),r=Dl.filter(o=>o!=="nachtlicht"),a=()=>r.splice(Math.floor(s()*r.length),1)[0];return i.cost[a()]=t.towerUp,i.cost[a()]=t.towerDown,t.lock&&s()<t.lock&&(i.locked=a()),i}function Mf(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],r=n[0][2];for(let a=0;a<i;a++)n.push([s*(a+1)/(i+1)+.2,"schatten",r,1]);n.sort((a,o)=>a[0]-o[0])}var xr={target:.5,gain:2,step:.5,min:.7,max:2.5},ya=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!Nn[s.diff]?"normal":s.diff,this.diff=Nn[this.diffId],this.towerMods=ev(e,t,this.diff),this.ghostMods=Qy(e,t,this.diff),this.charms=s.charms||[],this.cc=Zy(this.charms),this.weather=qy(e,t),this.level=Wy(e,t),this.r=mi(t^2654435769),this.mut=Jy(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=Tf(e),this.towers=[],this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((r,a)=>this.level.routes.filter(o=>o.spawn===a)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(xr.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1),this.tileMods=Ky(this.level,e,t,this.diff)}tileModAt(e,t){return this.tileMods.find(i=>i.x===e&&i.y===t)}costOf(e){return Math.round(xt[e].cost*(this.towerMods.cost[e]||1))}isLocked(e){return this.towerMods.locked===e}gmod(e,t){let i=0;for(let s of this.ghostMods)s.stat===t&&(s.type==="*"||s.type===e)&&!qe[e].gold&&(i+=s.v);return i}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===Fi&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path,e.x,e.y)}statsFor(e,t,i,s,r){let a=Th(e,t,i),o=this.cc,l=this.weather,c=s!==void 0&&this.tileModAt(s,r);if(c){let h=1+c.v;c.stat==="power"?(a.dmg*=h,a.burn*=h,a.slow&&(a.slow=Math.min(.5,a.slow*h)),a.mark&&(a.mark*=h)):c.stat==="range"?a.range<50&&(a.range*=h):a.rate*=h}return l==="vollmond"&&a.dtype==="licht"&&(a.range*=1.15),l==="nebel"&&(a.range*=.92),l==="gewitter"&&a.chain&&(a.chain+=1),e==="nachtlicht"&&o.kissen&&(a.range*=Math.pow(1.12,o.kissen)),a.dtype==="licht"&&o.sterne&&(a.dmg*=Math.pow(1.1,o.sterne),a.burn*=Math.pow(1.1,o.sterne)),a.dtype==="waerme"&&o.socken&&(a.dmg*=Math.pow(1.15,o.socken)),a.slow&&o.spieluhr&&(a.slow=Math.min(.45,a.slow+.05*o.spieluhr)),a.chain&&o.kerze&&(a.chain+=Math.round(o.kerze)),e==="tagebuch"&&o.lesezeichen&&(a.range*=Math.pow(1.15,o.lesezeichen)),this.state==="wave"&&this.waveMods.dmg&&(a.dmg*=1+this.waveMods.dmg,a.burn*=1+this.waveMods.dmg),a}upCost(e){return Math.round($y(e.type,e.level)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==jn||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=Fi,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return mi((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=xf[Math.floor(e()*xf.length)];this.offer={id:t,...Yy(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,Mf(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=this.costOf(e);if(this.isLocked(e)||!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let r={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(r),this.occupied.add(t+","+i),this.stats.built++,r}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=Oi||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=Eh(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;return this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0,this.state="wave",!0}spawnGhost(e,t,i,s){let r=qe[e],a,o=0;if(i)a=i.route,o=i.d;else{let m=Math.floor(this.r()*this.level.spawns.length),p=this.routesBySpawn[m];a=r.flies?this.flyRoute(m):p[Math.floor(this.r()*p.length)]}let l=Math.round(r.hp*t*(1+this.gmod(e,"hp"))),c={id:this.nextId++,type:e,hp:l,max:l,route:a,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!r.invisible,shield:r.shield?Math.round(l*r.shield):0,shieldMax:r.shield?Math.round(l*r.shield):0,speed:r.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1)))*(1+this.gmod(e,"speed")),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(c),this.ghosts.push(c);let h=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:c,isNew:h}),c}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),r=t[i],a=t[i+1];e.x=r[0]+(a[0]-r[0])*s,e.y=r[1]+(a[1]-r[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let r=qe[e.type],a=t*(i?r.res[i]??1:1)*(1+e.mark)*(1+this.gmod(e.type,"dmg"));if(s.dot||(e.lastHit=this.waveTime),r.boss&&s.bossMul&&(a*=s.bossMul),e.bf&&e.bf.news>0&&(a*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,a);e.tsh-=o,a-=o}if(e.shield>0){let o=s.shieldMul||1,l=Math.min(e.shield,a*o);e.shield-=l,a-=l/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=a,e.hp<=0&&this.kill(e),a}kill(e){e.alive=!1;let t=qe[e.type],i=(t.gold?40+8*this.night:t.reward*this.diff.mut)*(e.extra?0:1);t.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(i*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),t.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let s=t.splits||t.burst||0;for(let r=0;r<s;r++)this.spawnGhost("fluester",e.hpMul*(t.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*r)},e.extra)}inRange(e,t,i=!0){let s=[];for(let r of this.ghosts)r.alive&&(!i||r.visible)&&(r.x-e.x)**2+(r.y-e.y)**2<=t*t&&s.push(r);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?r=>-(r.hp+r.shield):i==="last"?r=>-r.left:r=>r.left;return t.slice().sort((r,a)=>s(r)-s(a))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!qe[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=xt[t.type].kind;if(s==="aura"){for(let r of this.inRange(t,i.range,!1))r.slow=Math.max(r.slow,i.slow*(1-(qe[r.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(a=>!qe[a.type].boss))[0];r&&(r.stun=Math.max(r.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:r}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let r of this.inRange(t,i.range,!1))r.visible=!0,r.mark=Math.max(r.mark,i.mark)}for(let t of this.towers){let i=this.stats_(t),s=xt[t.type];if(s.kind==="aura"||s.kind==="support"||(t.cd-=e,t.cd>0))continue;let r=this.inRange(t,i.range);if(!r.length){t.aim=null;continue}t.cd=1/i.rate;let a={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of r)this.hurt(o,i.dmg,i.dtype,a);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,r)[0],l=[],c={x:t.x,y:t.y};for(let h=0;h<i.chain&&o;h++){l.push(o),this.events.push({t:"chain",tower:t,from:{...c},to:{x:o.x,y:o.y},first:h===0}),this.hurt(o,i.dmg*Math.pow(.88,h),i.dtype,a),i.stun&&qe[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),c={x:o.x,y:o.y};let m=o;o=this.ghosts.filter(p=>p.alive&&p.visible&&!l.includes(p)&&(p.x-m.x)**2+(p.y-m.y)**2<2.6).sort((p,u)=>(p.x-m.x)**2+(p.y-m.y)**2-((u.x-m.x)**2+(u.y-m.y)**2))[0]}t.aim=l[0]}else if(s.kind==="snipe"){let o=r.filter(c=>(c.x-t.x)**2+(c.y-t.y)**2>=i.minRange*i.minRange&&this.clearSight(t,c));if(!o.length){t.aim=null,t.cd=.2;continue}let l=this.sortFor(t,o)[0];if(t.aim=l,this.hurt(l,i.dmg,i.dtype,a),i.stun&&l.alive&&qe[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stun)),i.splash)for(let c of this.ghosts)c!==l&&c.alive&&(c.x-l.x)**2+(c.y-l.y)**2<1.44&&this.hurt(c,i.dmg*i.splash,i.dtype,a);i.execute&&l.alive&&!qe[l.type].boss&&l.hp/l.max<i.execute&&(l.hp=0,this.kill(l)),this.events.push({t:"snipe",tower:t,to:{x:l.x,y:l.y},g:l})}else if(s.kind==="beam"){let o=this.sortFor(t,r)[0];if(t.aim=o,i.pierce){let l=o.x-t.x,c=o.y-t.y,h=Math.hypot(l,c)||1,m=l/h,p=c/h;for(let u of this.ghosts){if(!u.alive||!u.visible)continue;let g=u.x-t.x,_=u.y-t.y,d=g*m+_*p;d<0||d>i.range||Math.abs(g*p-_*m)<.45&&this.hurt(u,i.dmg,i.dtype,a)}this.events.push({t:"beam",tower:t,to:{x:t.x+m*i.range,y:t.y+p*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,a),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else{let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),i.burn&&l.alive&&(l.burn=3,l.burnDps=Math.max(l.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:l.x,y:l.y},g:l})}}for(let t of this.ghosts){if(!t.alive)continue;let i=qe[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!qe[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,r=i.summonAt||[.5,.25];if(t.summoned<r.length&&s<r[t.summoned]){t.summoned++;let a=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let l=0;l<o;l++)this.spawnGhost(l<3?"gruebel":"fluester",a,{route:t.route,d:Math.max(0,t.d-.5-l*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=Ch(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&Mf(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}clearSight(e,t){let i=t.x-e.x,s=t.y-e.y,r=Math.ceil(Math.hypot(i,s)*4);for(let a=1;a<r;a++){let o=Math.round(e.x+i*a/r),l=Math.round(e.y+s*a/r);if((o!==e.x||l!==e.y)&&this.tileAt(o,l)===jn)return!1}return!0}sightShare(e,t,i=0){let s=0,r=0;for(let a of this.level.routes)for(let[o,l]of a.tiles)(o-e)**2+(l-t)**2<i*i||(s++,this.clearSight({x:e,y:t},{x:o,y:l})&&r++);return s?r/s:0}flyRoute(e){var t;return(t=this.flyRoutes||(this.flyRoutes=[]))[e]||(t[e]=(()=>{let[i,s]=this.level.spawns[e],[r,a]=this.level.goal,o=Math.max(2,Math.ceil(Math.hypot(r-i,a-s)*2)),l=[];for(let c=0;c<=o;c++)l.push([i+(r-i)*c/o,s+(a-s)*c/o]);return{spawn:e,tiles:l,len:l.length,fly:!0}})()),this.flyRoutes[e]}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-xr.step,Math.min(xr.step,(xr.target-e)*xr.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(xr.min,this.scale+t))}makeWave(e){return jy(this.night,e,this.r,this.scale,this.diff.count,this.isLocked("tagebuch")?["verdraengt"]:[])}pickPhone(e){let t=Object.entries(Gt).filter(([a,o])=>this.night>=o.from&&!(a==="feed"&&this.isLocked("tagebuch"))),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([a,o],l)=>o.w*(1+i*l*.5)),r=e()*s.reduce((a,o)=>a+o,0);for(let a=0;a<t.length;a++)if(r-=s[a],r<=0)return t[a][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=Gt[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(r=>r.alive&&(i.global||(t.x-r.x)**2+(t.y-r.y)**2<yr*yr));for(let r of s)this.buff(r,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=Gt[t],s=e.bf||(e.bf={}),r=this.diff;s[t]=r.perm?1/0:Math.max(s[t]||0,i.dur*r.dur*(qe[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*r.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*r.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[l,c]of o.tiles.slice(2,-2))for(let[h,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=l+h,u=c+m;this.tileAt(p,u)===Fi&&!this.occupied.has(p+","+u)&&!this.phoneAt(p,u)&&s.push([p,u])}if(!s.length)return null;let[r,a]=s[Math.floor(i()*s.length)];return{x:r,y:a,id:this.nextId++,kind:e,cd:1.5}}};var Qn=null,vr=null,Ul=!1;try{Ul=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var Cf={};function tv(){if(!Qn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Qn=new n,vr=Qn.createGain(),vr.gain.value=.25,vr.connect(Qn.destination)}return Qn.state==="suspended"&&Qn.resume(),Qn}function at(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:r=0}={}){let a=tv();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(vr),l.start(o),l.stop(o+e+.02)}var nv={shot:()=>at(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>at(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>at(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>at(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{at(110,.5,{type:"sawtooth",vol:.12,slide:.6}),at(70,.35,{vol:.2,delay:.05})},build:()=>{at(440,.08,{type:"triangle",vol:.1}),at(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>at(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>at(160,.12,{type:"square",vol:.05}),start:()=>{at(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>at(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{at(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),at(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>at(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{at(1320,.07,{type:"square",vol:.04}),at(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{at(1760,.05,{type:"sine",vol:.035}),at(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)at(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>at(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{at(1800,.03,{type:"square",vol:.06}),at(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>at(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{at(60,.12,{vol:.25,slide:.7}),at(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{at(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),at(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>at(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>at(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>at(300,.2,{type:"triangle",vol:.08,slide:1.8}),lose:()=>[300,240,190,150].forEach((n,e)=>at(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function We(n){if(Ul)return;let e=performance.now();if(!(e-(Cf[n]||0)<45)){Cf[n]=e;try{nv[n]?.()}catch{}}}function Pf(n){Ul=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var Rh=()=>Ul,Rs=null,Rf=!1;function Ph(n){n===Rf||!Qn||(Rf=n,Rs||(Rs=Qn.createBiquadFilter(),Rs.type="lowpass",Rs.frequency.value=2e4,vr.disconnect(),vr.connect(Rs),Rs.connect(Qn.destination)),Rs.frequency.setTargetAtTime(n?900:2e4,Qn.currentTime,.4))}var va={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},iv={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function Lf(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(va[t])return t}return"de"}var If={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",locked:"gesperrt",nightMods:"Turmpreise heute Nacht:",ghostMods:"Geister heute Nacht:",fSight:"Sieht vom Weg",allGhosts:"Alle",gHp:"Leben",gSpeed:"Tempo",gArmor:"Panzer",gPrice:"Preis",gDmgLess:"nehmen {p} % weniger Schaden",gDmgMore:"nehmen {p} % mehr Schaden",ghostModsBanner:"Die Geister haben heute eigene St\xE4rken und Schw\xE4chen, siehe oben links.",lockedTip:"{name} ist heute Nacht gesperrt.",tileGood:"Buff",tileBad:"Debuff",tileTip:"Besonderes Feld \xB7 {k} ({r}): {v} {s} f\xFCr den Turm hier.",tileHere:"{v} {s} auf diesem Feld.",tilesBanner:"{n} besondere Felder leuchten heute Nacht.",towerUpBanner:"{name} kostet heute {p} % mehr.",towerDownBanner:"{name} kostet heute {p} % weniger.",towerLockBanner:"{name} ist heute gesperrt.",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"auto",tAuto:"N\xE4chste Welle startet nach 4 s von selbst",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",soundOn:"Ton an",soundOff:"Ton aus",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Turm unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Turm unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Einstellungen",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",locked:"locked",nightMods:"Tower prices tonight:",ghostMods:"Ghosts tonight:",fSight:"Path in sight",allGhosts:"All",gHp:"life",gSpeed:"speed",gArmor:"armor",gPrice:"price",gDmgLess:"take {p} % less damage",gDmgMore:"take {p} % more damage",ghostModsBanner:"Tonight the ghosts have their own strengths and weaknesses, see top left.",lockedTip:"{name} is locked tonight.",tileGood:"buff",tileBad:"debuff",tileTip:"Special tile \xB7 {k} ({r}): {v} {s} for the tower here.",tileHere:"{v} {s} on this tile.",tilesBanner:"{n} special tiles glow tonight.",towerUpBanner:"{name} costs {p} % more tonight.",towerDownBanner:"{name} costs {p} % less tonight.",towerLockBanner:"{name} is locked tonight.",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"auto",tAuto:"Next wave starts by itself after 4 s",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",soundOn:"Sound on",soundOff:"Sound off",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a tower below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a tower:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a tower below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Settings",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",locked:"bloqueada",nightMods:"Precios de torres esta noche:",ghostMods:"Fantasmas esta noche:",fSight:"Camino a la vista",allGhosts:"Todos",gHp:"vida",gSpeed:"velocidad",gArmor:"armadura",gPrice:"precio",gDmgLess:"reciben un {p} % menos de da\xF1o",gDmgMore:"reciben un {p} % m\xE1s de da\xF1o",ghostModsBanner:"Esta noche los fantasmas tienen sus propias fuerzas y debilidades, mira arriba a la izquierda.",lockedTip:"{name} est\xE1 bloqueada esta noche.",tileGood:"mejora",tileBad:"penalizaci\xF3n",tileTip:"Casilla especial \xB7 {k} ({r}): {v} {s} para la torre de aqu\xED.",tileHere:"{v} {s} en esta casilla.",tilesBanner:"{n} casillas especiales brillan esta noche.",towerUpBanner:"{name} cuesta un {p} % m\xE1s esta noche.",towerDownBanner:"{name} cuesta un {p} % menos esta noche.",towerLockBanner:"{name} est\xE1 bloqueada esta noche.",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"auto",tAuto:"La siguiente oleada empieza sola tras 4 s",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",soundOn:"Sonido s\xED",soundOff:"Sonido no",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una torre abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una torre:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una torre abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Ajustes",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",locked:"bloqu\xE9e",nightMods:"Prix des tours cette nuit :",ghostMods:"Fant\xF4mes cette nuit :",fSight:"Chemin en vue",allGhosts:"Tous",gHp:"vie",gSpeed:"vitesse",gArmor:"armure",gPrice:"prix",gDmgLess:"subissent {p} % de d\xE9g\xE2ts en moins",gDmgMore:"subissent {p} % de d\xE9g\xE2ts en plus",ghostModsBanner:"Cette nuit, les fant\xF4mes ont leurs propres forces et faiblesses, voir en haut \xE0 gauche.",lockedTip:"{name} est bloqu\xE9e cette nuit.",tileGood:"bonus",tileBad:"malus",tileTip:"Case sp\xE9ciale \xB7 {k} ({r}) : {v} {s} pour la tour ici.",tileHere:"{v} {s} sur cette case.",tilesBanner:"{n} cases sp\xE9ciales brillent cette nuit.",towerUpBanner:"{name} co\xFBte {p} % de plus cette nuit.",towerDownBanner:"{name} co\xFBte {p} % de moins cette nuit.",towerLockBanner:"{name} est bloqu\xE9e cette nuit.",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"auto",tAuto:"La vague suivante d\xE9marre seule apr\xE8s 4 s",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une tour en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une tour :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une tour en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"R\xE9glages",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},Fl={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV."],["Afterglow","Hits keep burning: 3 s of extra light damage."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Double damage, triple against nightmares."],["X-Ray Vision","The beam goes through and hits everything in its line."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV."],["Blown Fuse","Four times the damage to shields, stuns briefly."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","Much larger range."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","Larger area."],["Freshly Boiled","50 % more damage."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","Larger range."],["In Black and White","Ghosts take even more damage (+20 %)."]],leuchtturm:["Lighthouse","Sees the whole room except 2 tiles right in front, but not through clutter. Slow, hits very hard.",["Foghorn","The hit stuns briefly and deals 40 % damage to ghosts next to it."],["Fresnel Lens","Ghosts below 35 % life dissolve right after the hit (except bosses)."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast. Warmth barely catches it."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough. Halves light, weak to warmth. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby. Weak to sparks."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],flug:["Leap of Thought","Flies in a straight line from the wardrobe to the bed, over everything. Warmth barely catches it."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?"],weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Light towers reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All towers reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","+30 % shield"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % life, +30 % armor"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","+25 % speed (all)"]},rarity:{0:["Common"],1:["Rare"],2:["Epic"],3:["Legendary"]},tstats:{power:["power"],range:["range"],speed:["speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 20 % more courage, special tiles mostly good, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 10 % less courage, more bad tiles, each night one tower costs more and one less, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 20 % less courage, mostly bad tiles, towers cost more and sometimes one is locked, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all towers deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Music box","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a tower to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV."],["Resplandor","Los impactos siguen quemando: 3 s de da\xF1o de luz extra."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o doble, triple contra pesadillas."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo lo que hay en su l\xEDnea."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","Alcance mucho mayor."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","\xC1rea m\xE1s grande."],["Reci\xE9n hervida","Un 50 % m\xE1s de da\xF1o."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","Mayor alcance."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 %)."]],leuchtturm:["Faro","Ve todo el cuarto salvo 2 casillas justo delante, pero no a trav\xE9s de los trastos. Lento, golpea muy fuerte.",["Sirena de niebla","El impacto aturde un momento y hace un 40 % de da\xF1o a los fantasmas de al lado."],["Lente de Fresnel","Los fantasmas con menos del 35 % de vida se disuelven tras el impacto (salvo jefes)."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido. El calor apenas le afecta."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente. Reduce la luz a la mitad, d\xE9bil al calor. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos. D\xE9bil a las chispas."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],flug:["Salto de idea","Vuela en l\xEDnea recta del armario a la cama, por encima de todo. El calor apenas lo alcanza."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?"],weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las torres de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las torres llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","+30 % escudo"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % vida, +30 % armadura"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","+25 % velocidad (todos)"]},rarity:{0:["Com\xFAn"],1:["Rara"],2:["\xC9pica"],3:["Legendaria"]},tstats:{power:["de fuerza"],range:["de alcance"],speed:["de velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 20 % m\xE1s valor, casillas especiales casi siempre buenas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 10 % menos valor, m\xE1s casillas malas, cada noche una torre cuesta m\xE1s y otra menos, rara vez una bloqueada, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 20 % menos valor, casillas casi siempre malas, torres m\xE1s caras y a veces una bloqueada, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las torres hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Caja de m\xFAsica","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una torre al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV."],["R\xE9manence","Les coups continuent de br\xFBler : 3 s de d\xE9g\xE2ts de lumi\xE8re en plus."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts doubl\xE9s, tripl\xE9s contre les cauchemars."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","Port\xE9e bien plus grande."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone plus grande."],["Tout juste bouillie","50 % de d\xE9g\xE2ts en plus."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","Port\xE9e plus grande."],["Noir sur blanc","Les fant\xF4mes subissent encore plus de d\xE9g\xE2ts (+20 %)."]],leuchtturm:["Phare","Voit toute la chambre sauf 2 cases juste devant, mais pas \xE0 travers le bazar. Lent, frappe tr\xE8s fort.",["Corne de brume","Le coup \xE9tourdit bri\xE8vement et inflige 40 % de d\xE9g\xE2ts aux fant\xF4mes \xE0 c\xF4t\xE9."],["Lentille de Fresnel","Les fant\xF4mes sous 35 % de vie se dissipent juste apr\xE8s le coup (sauf les boss)."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide. La chaleur l\u2019atteint mal."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace. Divise la lumi\xE8re par deux, sensible \xE0 la chaleur. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches. Sensible aux \xE9tincelles."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],flug:["Coq-\xE0-l\u2019\xE2ne","Vole en ligne droite de l\u2019armoire au lit, par-dessus tout. La chaleur l\u2019atteint mal."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?"],weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les tours de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les tours portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","+30 % bouclier"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % vie, +30 % armure"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","+25 % vitesse (tous)"]},rarity:{0:["Commune"],1:["Rare"],2:["\xC9pique"],3:["L\xE9gendaire"]},tstats:{power:["de puissance"],range:["de port\xE9e"],speed:["de cadence"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 20 % de courage en plus, cases sp\xE9ciales surtout bonnes, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 10 % de courage en moins, plus de mauvaises cases, chaque nuit une tour co\xFBte plus et une autre moins, rarement une bloqu\xE9e, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 20 % de courage en moins, cases surtout mauvaises, tours plus ch\xE8res et parfois une bloqu\xE9e, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les tours font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Bo\xEEte \xE0 musique","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une tour au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},Df={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring einen Turm auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},Is=Object.keys(Df),Ol=n=>{let e=(Fl[Ps].ach||{})[n]||Df[n];return{name:e[0],desc:e[1]}};Fl.de={weather:Object.fromEntries(Object.entries(Kn).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(Gt).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(Nn).map(([n,e])=>[n,[e.name,e.info]])),rarity:Object.fromEntries(Object.entries(Jn).map(([n,e])=>[n,[e.name]])),tstats:Object.fromEntries(Object.entries(os).map(([n,e])=>[n,[e.name]])),events:Object.fromEntries(Object.entries(pi).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(Un).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(gi).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(xt).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(qe).map(([n,e])=>[n,[e.name,e.info]])),whispers:Cs.slice()};var Ps="de",Bl=()=>Ps,Ih=()=>iv[Ps];function Lh(n){Ps=va[n]?n:"de";let e=Fl[Ps],t=Fl.de;for(let i in gi)gi[i].name=e.dtypes[i]||t.dtypes[i];for(let i in xt){let[s,r,a,o]=e.towers[i]||t.towers[i],l=xt[i];l.name=s,l.desc=r,l.paths.a.name=a[0],l.paths.a.desc=a[1],l.paths.b.name=o[0],l.paths.b.desc=o[1]}for(let i in qe){let[s,r]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];qe[i].name=s,qe[i].info=r}for(let[i,s]of[[Kn,"weather"],[Gt,"phones"],[Nn,"diffs"],[Jn,"rarity"],[os,"tstats"],[pi,"events"],[Un,"charms"]])for(let r in i){let[a,o,l]=(e[s]||{})[r]||t[s][r];i[r].name=a,o!==void 0&&(i[r].info=o),l&&(i[r].fx=l)}Cs.splice(0,Cs.length,...e.whispers),typeof document<"u"&&(document.documentElement.lang=Ps)}function I(n,e={}){let t=If[Ps][n]??If.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function Dh(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=I(e.dataset.i18nTitle))}var xn={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},Bi=()=>!!(xn.url&&xn.key);function Ls(){let n={apikey:xn.key,"Content-Type":"application/json"};return xn.key.startsWith("eyJ")&&(n.Authorization="Bearer "+xn.key),n}async function Nf(n=20){let e=i=>`select=name,nights,wave,leaked,finished,created_at${i?",lvl":""}&order=${i?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}`,t=await fetch(`${xn.url}/rest/v1/scores?${e(!0)}`,{headers:Ls()});if(t.ok||(t=await fetch(`${xn.url}/rest/v1/scores?${e(!1)}`,{headers:Ls()})),!t.ok)throw new Error(I("lbUnreachable"));return t.json()}async function Uf({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:r=1}){let a={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=c=>fetch(`${xn.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:Ls(),body:JSON.stringify(c)}),l=await o({...a,p_lvl:r});if(l.status===404&&(l=await o(a)),!l.ok){let c=await l.text();throw new Error(/zu schnell/.test(c)?I("lbWait"):I("lbFailed"))}}async function Ff(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${xn.url}/rest/v1/daily_scores?${t}`,{headers:Ls()});if(!i.ok)throw new Error(I("lbUnreachable"));return i.json()}async function Of({day:n,name:e,won:t,wave:i,ruhe:s,killed:r}){let a=await fetch(`${xn.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:Ls(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:r})});if(!a.ok){let o=await a.text();throw new Error(/zu schnell/.test(o)?I("lbWait"):I("lbFailed"))}}var sv="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Bf(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>sv[e%32]).join("")}var kf=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),Nh=n=>n.slice(0,4)+"-"+n.slice(4);async function zf(n,e){if(!(await fetch(`${xn.url}/rest/v1/rpc/save_game`,{method:"POST",headers:Ls(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(I("lbFailed"))}async function Gf(n){let e=await fetch(`${xn.url}/rest/v1/rpc/load_game`,{method:"POST",headers:Ls(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(I("lbUnreachable"));return e.json()}var W=n=>document.getElementById(n),Yh="nachtlicht-v1",op={};try{op=JSON.parse(localStorage.getItem(Yh)||"{}")}catch{}var se=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},op);Lh(se.lang||Lf());var Pt=()=>{try{localStorage.setItem(Yh,JSON.stringify(se))}catch{}lp()},Vf=0,Sr="",rv=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function lp(n){!se.cloud||!Bi()||(clearTimeout(Vf),Vf=setTimeout(async()=>{try{await zf(se.cloud,se),Sr=rv()}catch{Sr=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=Sr?I("codeSynced",{t:Sr}):I("lbUnreachable"))},n?50:3e3))}var cp=matchMedia("(prefers-reduced-motion: reduce)").matches,Kt=new Cl({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});Kt.setPixelRatio(Math.min(2,devicePixelRatio));Kt.outputColorSpace=Jt;Kt.shadowMap.enabled=!0;Kt.shadowMap.type=Ms;Kt.domElement.id="view";document.body.prepend(Kt.domElement);var yi=new Vr;yi.background=new ke(527126);yi.fog=new Gr(527126,18,42);var Bn=new hn(45,1,.1,200),On=new Ll(Bn,Kt.domElement);On.enableDamping=!0;On.maxPolarAngle=1.25;On.minDistance=6;On.maxDistance=40;On.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var kh=new ta(6978761,1182748,.9),zh=new ra(2236996,.6);yi.add(kh,zh);var ls=new sa(11188479,1.6);ls.castShadow=!0;ls.shadow.mapSize.set(2048,2048);ls.shadow.bias=-8e-4;yi.add(ls,ls.target);var Fs=matchMedia("(pointer: coarse)").matches,av=()=>innerWidth<=760||innerHeight<=500;function hp(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Kt.setSize(n,e),Bn.aspect=n/e,Bn.updateProjectionMatrix(),typeof C<"u"&&C&&up()}function up(){let n=C.level,e=Bn.aspect,t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,r=Zn.degToRad(Bn.fov/2),a=Math.atan(Math.tan(r)*e),o=Math.max(i/2/Math.tan(a),s/2*.9/Math.tan(r))+s*(t?.1:.25);av()&&(o*=t?1:innerHeight<=500?1.25:1.12);let l=t?new N(.62,.78,0):new N(0,.8,.6);On.target.set(t?.4:0,0,t?0:.5),Bn.position.copy(On.target).addScaledVector(l.normalize(),o),On.maxDistance=Math.max(40,o*1.6);let c=C.weather==="nebel"?.62:1;yi.fog.near=o*.7*c,yi.fog.far=o*1.9*c,On.update()}addEventListener("resize",hp);hp();var dp=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new bs(n);return i.colorSpace=Jt,i})(),ds=(n,e=.5)=>new Ve({map:dp,color:n,transparent:!0,opacity:e,blending:an,depthWrite:!1}),Xt=new Ii(1,1),Ze=(n,e={})=>new Xn({color:n,roughness:.85,metalness:.05,...e}),C=null,ht=null,Zh=0,Jh=0,cs=1,nt=!1,Wt=null,tt=null,ti=new Map,fs=new Map,Ma=[],Hl=new Map,Ta=new Map,Sa=null,zl=6,Ns=0,Gi=null,Fn=null,Os=null,xi=null,Vt=0,St=(n,e,t=0)=>new N(n-Zh,t,e-Jh);function ov(){ht&&(yi.remove(ht),ht.traverse(u=>{u.geometry&&u.geometry!==Xt&&u.geometry.dispose()})),ti.clear(),fs.clear(),Hl.clear(),Ta.clear(),Ma.length=0,ht=new rt,yi.add(ht);let n=C.level;Zh=(n.W-1)/2,Jh=(n.H-1)/2;let e=mi(n.seed),t=new ne(new et(n.W+3,.2,n.H+3),Ze(1317420));t.position.y=-.42,t.receiveShadow=!0,ht.add(t);let i=[],s=[];for(let u=0;u<n.H;u++)for(let g=0;g<n.W;g++){let _=n.grid[u*n.W+g];(_===Fi||_===jn?i:s).push([g,u,_])}let r=new Rt,a=new Ki(new et(1,.32,1),Ze(3811874),i.length);i.forEach(([u,g],_)=>{r.position.copy(St(u,g,-.165)),r.updateMatrix(),a.setMatrixAt(_,r.matrix)}),a.receiveShadow=!0,ht.add(a);let o=new ne(new Ii(n.W,n.H),new Xn({map:lv(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,ht.add(o),hv(n,e);let l=new Ki(new et(1,.12,1),Ze(8023966,{emissive:2760517}),s.length);s.forEach(([u,g],_)=>{r.position.copy(St(u,g,-.3)),r.updateMatrix(),l.setMatrixAt(_,r.matrix),l.setColorAt(_,new ke(8023966).multiplyScalar(.9+e()*.15))}),l.receiveShadow=!0,ht.add(l);let c=[8014684,4156794,9075274,4935546,6963007];for(let u=0;u<26;u++){let g=Math.floor(e()*4),_=g<2?-1.4+e()*(n.W+1.8):g===2?-1.5:n.W+.5,d=g>=2?-1.4+e()*(n.H+1.8):g===0?-1.5:n.H+.5,f=.12+e()*.3,y=new ne(new et(.3+e()*.5,f,.3+e()*.4),Ze(c[u%5]));y.position.copy(St(_,d,-.32+f/2)),y.rotation.y=e()*3,y.castShadow=!0,ht.add(y)}for(let u of n.clutter){let g=dv(u);g.position.copy(St(u.x,u.y,0)),g.rotation.y=u.rot,g.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),ht.add(g),Hl.set(u.x+","+u.y,g)}if(Sa=null,C.weather==="regen"&&!cp){let g=new Float32Array(2100);for(let d=0;d<700;d++)g[d*3]=(e()-.5)*(n.W+4),g[d*3+1]=e()*9,g[d*3+2]=(e()-.5)*(n.H+4);let _=new Ot;_.setAttribute("position",new it(g,3)),Sa=new Yr(_,new or({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),ht.add(Sa)}ls.intensity=C.weather==="vollmond"?2.6:C.weather==="nebel"?1.1:1.6,n.spawns.forEach(([u,g])=>{let _=new rt,d=new ne(new et(.9,1.5,.55),Ze(2760752));d.position.y=.45,d.castShadow=!0,_.add(d);let f=new ne(new et(.06,1.2,.58),new Ve({color:11832575}));f.position.y=.45,_.add(f);let y=new ne(Xt,ds(10185727,.9));y.rotation.x=-Math.PI/2,y.scale.setScalar(2.2),y.position.y=-.22,_.add(y),_.position.copy(St(u,g,0)),u===0?_.rotation.y=Math.PI/2:g===0?_.rotation.y=0:_.rotation.y=Math.PI,u===0?_.position.x-=.2:g===0?_.position.z-=.2:_.position.z+=.2,ht.add(_)});{let[u,g]=n.goal,_=new rt,d=new ne(new et(1.5,.3,1.1),Ze(7231041));d.position.y=-.05;let f=new ne(new et(1.4,.2,1),Ze(14673130));f.position.y=.2;let y=new ne(new et(.95,.24,1.04),Ze(4026024));y.position.set(-.25,.24,0);let S=new ne(new et(.32,.14,.75),Ze(16184042));S.position.set(.5,.36,0);let M=new ne(new et(.12,.8,1.1),Ze(7231041));M.position.set(.74,.25,0);let A=new ne(new lt(.13,16,12),Ze(11565642));A.position.set(.2,.42,.25);for(let x of[d,f,y,S,M,A])x.castShadow=!0,x.receiveShadow=!0,_.add(x);let T=new ne(Xt,ds(16765578,.55));T.rotation.x=-Math.PI/2,T.scale.setScalar(3.2),T.position.y=-.22,_.add(T),_.position.copy(St(u,g,0)),_.position.x+=.35,ht.add(_),xi={g:_,glow:T,shake:0}}let h=n.routes.length*6;Gi=new Ki(new lt(.06,8,6),new Ve({color:13150463,transparent:!0,opacity:.8}),h),Gi.userData.items=[],n.routes.forEach(u=>{for(let g=0;g<6;g++)Gi.userData.items.push({ro:u,d:g/6*u.len})}),ht.add(Gi),Fn=new ne(Xt,new Ve({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),Fn.rotation.x=-Math.PI/2,Fn.scale.setScalar(.96),Fn.visible=!1,ht.add(Fn),Os=new ne(new fn(.96,1,64),new Ve({color:16777215,transparent:!0,opacity:.45,side:Mt,depthWrite:!1})),Os.rotation.x=-Math.PI/2,Os.visible=!1,ht.add(Os);let m=Math.max(n.W,n.H*1.4);up(),ls.position.set(-n.W*.4,14,-n.H*.6);let p=ls.shadow.camera;p.left=-m,p.right=m,p.top=m,p.bottom=-m,p.near=1,p.far=50,p.updateProjectionMatrix()}var Hf=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function lv(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),r=64/3;for(let l=0;l<i.height;l+=r){let c=-e()*64*3;for(;c<i.width;){let h=64*(2+e()*3),m=30+e()*10,p=22+e()*8;s.fillStyle=`hsl(${p},${32+e()*10}%,${m}%)`,s.fillRect(c,l,h,r),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let u=0;u<3;u++){let g=l+3+e()*(r-6);s.beginPath(),s.moveTo(c,g),s.bezierCurveTo(c+h*.3,g+2,c+h*.6,g-2,c+h,g+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(c,l,2,r),c+=h}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,l,i.width,1.5)}let a=2+Math.floor(e()*3);for(let l=0;l<a;l++){let c=(3+Math.floor(e()*4))*64,h=(2+Math.floor(e()*3))*64,m=Math.floor(e()*(n.W*64-c)),p=Math.floor(e()*(n.H*64-h)),[u,g]=Hf[Math.floor(e()*Hf.length)],_=Math.floor(e()*3),d=e()<.35;if(s.save(),s.beginPath(),d?s.ellipse(m+c/2,p+h/2,c/2,h/2,0,0,Math.PI*2):s.rect(m,p,c,h),s.clip(),s.fillStyle=u,s.fillRect(m,p,c,h),s.fillStyle=g,_===0)for(let f=0;f<c;f+=18)s.fillRect(m+f,p,6,h);else if(_===1)for(let f=p+14;f<p+h;f+=28)for(let y=m+14+f/28%2*14;y<m+c;y+=28)s.beginPath(),s.moveTo(y,f-8),s.lineTo(y+8,f),s.lineTo(y,f+8),s.lineTo(y-8,f),s.fill();else{s.globalAlpha=.5;for(let f=0;f<40;f++)s.beginPath(),s.arc(m+e()*c,p+e()*h,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=g,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),d?s.ellipse(m+c/2,p+h/2,c/2-10,h/2-10,0,0,Math.PI*2):s.rect(m+10,p+10,c-20,h-20),s.stroke(),s.globalAlpha=1;for(let f=0;f<c*h/60;f++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(m+e()*c,p+e()*h,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let l=0;l<=n.W;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,i.height),s.stroke();for(let l=0;l<=n.H;l++)s.beginPath(),s.moveTo(0,l*64),s.lineTo(i.width,l*64),s.stroke();for(let l=0;l<n.H;l++)for(let c=0;c<n.W;c++){let h=n.grid[l*n.W+c];h!==Fi&&h!==jn&&s.clearRect(c*64,l*64,64,64)}let o=new bs(i);return o.colorSpace=Jt,o.anisotropy=Math.min(8,Kt.capabilities.getMaxAnisotropy()),o}var Gh=[],Gl=2.8;function cv(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let r=0;r<256;r+=32)t.fillRect(r,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let r=16;r<256;r+=48)for(let a=21;a<256;a+=32)t.beginPath(),t.arc(a,r+a/32%2*24,4,0,Math.PI*2),t.fill();let s=new bs(e);return s.colorSpace=Jt,s.wrapS=s.wrapT=1e3,s}function hv(n,e){Gh=[];let t=cv(e),i=n.W+3,s=n.H+3,r=.18,a=[{n:new N(0,0,-1),len:i,pos:new N(0,0,-s/2),rot:0},{n:new N(0,0,1),len:i,pos:new N(0,0,s/2),rot:Math.PI},{n:new N(-1,0,0),len:s,pos:new N(-i/2,0,0),rot:Math.PI/2},{n:new N(1,0,0),len:s,pos:new N(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);a.forEach((l,c)=>{let h=new rt;h.position.copy(l.pos),h.position.y=-.32,h.rotation.y=l.rot;let m=t.clone();m.needsUpdate=!0,m.repeat.set(l.len/1.6,Gl/1.6);let p=new Xn({map:m,roughness:.95}),u=new ne(new et(l.len+r,Gl,r),p);u.position.y=Gl/2,u.receiveShadow=!0,h.add(u);let g=new ne(new et(l.len+r+.02,.22,r+.06),Ze(14209216));g.position.y=.11,h.add(g);let _=new rt;if(h.add(_),c===o){let d=Math.min(2.6,l.len*.3),f=(e()-.5)*(l.len-d-2),y=new ne(Xt,new Ve({color:C.weather==="gewitter"||C.weather==="regen"?2766160:3426170}));y.scale.set(d,1.3,1),y.position.set(f,1.6,r/2+.01),_.add(y);let S=new ne(new lt(.16,16,10),new Ve({color:16052440}));S.position.set(f+d*.25,1.85,r/2+.02),S.scale.z=.2,_.add(S);let M=new ne(Xt,ds(11188479,.35));M.scale.set(d*1.8,2.4,1),M.position.set(f,1.6,r/2+.03),_.add(M);let A=Ze(15262420);for(let[x,w,B,L]of[[d+.16,.08,0,.69],[d+.16,.12,0,-.69],[.08,1.4,-d/2-.04,0],[.08,1.4,d/2+.04,0],[.05,1.3,0,0]]){let F=new ne(new et(x,w,.08),A);F.position.set(f+B,1.6+L,r/2+.04),_.add(F)}let T=new ne(new et(d+.4,.06,.22),A);T.position.set(f,.9,r/2+.1),_.add(T)}else{let d=1+Math.floor(e()*2);for(let f=0;f<d;f++){let y=.5+e()*.6,S=.4+e()*.5,M=(e()-.5)*(l.len-3),A=new ne(new et(y+.1,S+.1,.05),Ze(e()<.5?2759956:12560250));A.position.set(M,1.5+e()*.5,r/2+.025),_.add(A);let T=new ne(Xt,Ze(new ke().setHSL(e(),.35,.35)));T.scale.set(y,S,1),T.position.copy(A.position).setZ(r/2+.052),_.add(T)}}_.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),ht.add(h),Gh.push({g:h,body:u,decor:_,n:l.n,h:1})})}function uv(n){let e=Bn.position.clone().sub(On.target).setY(0).normalize();for(let t of Gh){let s=t.n.dot(e)>.25?.12:1;t.h+=(s-t.h)*Math.min(1,n*6),t.body.scale.y=t.h,t.body.position.y=Gl*t.h/2,t.decor.visible=t.h>.8}}var Wf=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],ki=new lt(.5,14,10);function dv(n){let e=new rt,t=s=>Wf[Math.floor(n.v*97+s*3)%Wf.length],i=(s,r,a,o,l,c,h,m,p=0,u=0)=>{let g=new ne(s,Ze(r));return g.scale.set(a,o,l),g.position.set(c,h,m),g.rotation.set(0,p,u),e.add(g),g};if(n.kind==="socken"){for(let[r,a,o,l]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let c=new rt;c.position.set(a,0,o),c.rotation.y=l,e.add(c);let h=new ne(new bt(.07,.07,.34,10),Ze(t(r)));h.rotation.z=Math.PI/2,h.position.y=.07,c.add(h);let m=new ne(new bt(.075,.075,.18,10),Ze(t(r)));m.position.set(.2,.07,.07),m.rotation.x=Math.PI/2,c.add(m);let p=new ne(new lt(.078,10,8),Ze(5917242));p.position.set(.2,.07,.16),c.add(p)}let s=new ne(ki,new Ve({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(ki,t(0),.85,.32,.7,0,.12,0),i(ki,t(1),.55,.26,.5,.12,.26,-.08,.6),i(ki,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new et(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(ki,14673130,.95,.28,.85,0,.1,0),i(ki,4026024,.7,.3,.6,-.08,.2,.05,.8),i(ki,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new ne(new bt(.36,.3,.42,16,1,!0),Ze(11569754,{side:Mt}));s.position.y=.21,e.add(s),i(new bt(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(ki,t(0),.62,.35,.62,0,.42,0),i(ki,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new et(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,r,a,o,l]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let c=new rt;c.position.set(r,0,a),c.rotation.set(0,o,0),e.add(c);let h=new rt;h.rotation.x=l*.9,c.add(h);let m=new ne(new et(.16,.04,.4),Ze(15658734));m.position.y=.04,h.add(m);let p=new ne(new et(.15,.12,.3),Ze(t(s+1)));p.position.set(0,.11,-.04),h.add(p)}return e}var Xf=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Ce(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Ce(.52,.2),new Ce(.56,0));let e=new Qr(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let r=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(r*7)*.08)}}return e.computeVertexNormals(),e})(),$f=new lt(.075,10,8),fv=new lt(.06,10,8);function pv(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,r=Ze(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),a=(g,_=0,d=0,f=0,y=t)=>{let S=new ne(g,r);return S.position.set(_,d,f),S.castShadow=!0,y.add(S),S},o=new Ve({color:1118488}),l=(g,_,d,f,y=1118488,S=t)=>{let M=y===1118488?o:new Ve({color:y});for(let A of[-1,1]){let T=new ne($f,M);T.position.set(g,_,A*d),T.scale.set(.6*f,1.3*f,f),S.add(T)}},c=(g,_=0,d=.45)=>{let f=new ne(Xt,new Ve({map:dp,color:_,transparent:!0,opacity:d,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.scale.setScalar(g),f.position.y=.02,f},h,m=null,p=null,u=.12;if(n==="fluester"){h=a(new lt(.34,18,14),.1,.55,0);let g=new ne(new ci(.3,.95,16),r);g.rotation.z=Math.PI/2,g.position.set(-.45,.55,0),t.add(g),l(.38,.6,.1,.7),u=.25,m=(_,d)=>{_.g.position.z=Math.sin(_.phase*3)*.14,g.scale.set(1+Math.sin(_.phase*6)*.15,1,1),g.rotation.y=Math.sin(_.phase*3)*.4}}else if(n==="zweifel"){let g=new rt,_=new rt;t.add(g,_),h=a(new lt(.34,18,14),0,.5,0,g),a(new lt(.34,18,14),0,.5,0,_);for(let[d,f]of[[g,-1],[_,1]]){let y=new ne($f,o);y.position.set(.3,.6,f*.05),y.scale.set(.8,1.6,1.2),d.add(y);let S=new ne(new et(.03,.03,.16),o);S.position.set(.32,.76,f*.04),S.rotation.x=f*.5,d.add(S)}m=d=>{let f=.17+Math.sin(d.phase*1.3)*.07;g.position.set(0,Math.sin(d.phase)*.06,-f),_.position.set(0,-Math.sin(d.phase)*.06,f),g.rotation.x=-.15,_.rotation.x=.15}}else if(n==="schatten"){let g=new rt;g.rotation.z=-.18,t.add(g),h=a(new bt(.16,.34,1.25,14),0,.62,0,g),a(new lt(.2,14,12),.05,1.38,0,g);let _=[];for(let d of[-1,1]){let f=new rt;f.position.set(.02,1.15,d*.22),g.add(f);let y=new ne(new bt(.035,.05,.95,8),r);y.position.y=-.47,f.add(y),_.push(f)}l(.2,1.42,.08,.6,13081599,g),t.add(c(1.6,0,.6)),u=0,m=d=>{d.g.position.y=0,_.forEach((f,y)=>{f.rotation.z=Math.sin(d.phase*1.2+y*Math.PI)*.35+.2}),g.rotation.x=Math.sin(d.phase*.6)*.06}}else if(n==="wolke"){h=a(new lt(.42,16,12),0,.95,0);for(let[y,S,M,A]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])a(new lt(A,14,10),y,S,M);l(.4,1,.13,.9);let g=new ne(new et(.03,.03,.18),o);g.position.set(.42,1.16,.12),g.rotation.x=.4,t.add(g);let _=g.clone();_.position.z=-.12,_.rotation.x=-.4,t.add(_);let d=new Ve({color:10471679,transparent:!0,opacity:.8}),f=[];for(let y=0;y<9;y++){let S=new ne(new bt(.015,.015,.14,4),d);S.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(S),f.push(S)}u=.35,m=(y,S)=>{for(let M of f)M.position.y-=S*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let g=new rt;g.position.y=.45,t.add(g),h=a(new lt(.36,18,14),0,0,0,g);let _=new ci(.08,.36,6);for(let d=0;d<26;d++){let f=1-d/25*2,y=Math.sqrt(1-f*f),S=d*2.39996,M=new N(Math.cos(S)*y,f,Math.sin(S)*y),A=new ne(_,r);A.position.copy(M.clone().multiplyScalar(.42)),A.quaternion.setFromUnitVectors(new N(0,1,0),M),g.add(A)}l(.34,.5,.11,.7),u=.02,m=(d,f,y)=>{g.rotation.z-=f*y.speed*(1-y.slow)*2.6*(y.stun>0?0:1),d.g.position.y=Math.abs(Math.sin(d.phase*2))*.05}}else if(n==="schleife"){let g=new rt;g.position.y=.55,t.add(g),h=a(new Li(.36,.13,12,32),0,0,0,g);for(let f=0;f<4;f++){let y=new ne(new lt(.07,8,6),r),S=f/4*Math.PI*2;y.position.set(Math.cos(S)*.36,Math.sin(S)*.36,.13),g.add(y)}let _=new ne(new lt(.17,14,12),new Ve({color:16056312}));_.position.y=.55,t.add(_);let d=new ne(new lt(.08,10,8),o);d.position.set(.13,.55,0),t.add(d),p=new ne(new Li(.42,.03,8,32),new Ve({color:8380592,transparent:!0,opacity:.8})),p.rotation.x=Math.PI/2,p.position.y=1.15,t.add(p),u=.05,m=(f,y,S)=>{g.rotation.z-=y*3*(S.stun>0?0:1),d.position.z=Math.sin(f.phase*.7)*.06}}else if(n==="verdraengt"){let g=new bt(.22,.42,1,20,6,!0),_=g.attributes.position;for(let d=0;d<_.count;d++){let f=_.getY(d);if(f<-.3){let y=Math.atan2(_.getZ(d),_.getX(d));_.setY(d,f+Math.sin(y*5)*.08)}}g.computeVertexNormals(),r.side=Mt,h=a(g,0,.6,0),a(new lt(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),l(.2,.95,.08,.8),m=d=>{h.scale.set(1+Math.sin(d.phase*2)*.06,1,1+Math.cos(d.phase*2)*.06),d.g.rotation.x=Math.sin(d.phase*.8)*.1}}else if(e.boss){h=a(Xf),l(.42,.68,.17,1.2,16724804);let g=new ne(new et(.05,.08,.36),new Ve({color:16724804}));g.position.set(.47,.42,0),t.add(g);for(let d of[-1,1]){let f=new ne(new ci(.08,.34,8),Ze(2228232));f.position.set(0,1.1,d*.24),f.rotation.x=d*.5,t.add(f)}let _=[];for(let d=0;d<6;d++){let f=d/6*Math.PI*2,y=new rt;y.position.set(Math.cos(f)*.4,.05,Math.sin(f)*.4),t.add(y);let S=new ne(new ci(.07,.9,8),r);S.rotation.x=Math.PI,S.position.y=-.2,y.add(S),_.push([y,f])}t.add(c(2.6,16719936,.5)),u=.3,m=d=>{_.forEach(([f,y],S)=>{f.rotation.set(Math.sin(d.phase+S)*.4*Math.cos(y),0,Math.sin(d.phase+S)*.4*Math.sin(y))})}}else if(n==="flug"){h=a(new lt(.32,16,12),0,.5,0),l(.3,.56,.1,.7);let g=new Ve({color:e.color,transparent:!0,opacity:.55,side:Mt,depthWrite:!1}),_=[];for(let d of[-1,1]){let f=new ne(new Kr(.42,3),g);f.position.set(-.05,.6,d*.22),f.rotation.x=Math.PI/2,f.userData.s=d,t.add(f),_.push(f)}t.add(c(1.2,0,.3)),u=.9,m=d=>{for(let f of _)f.rotation.x=Math.PI/2+f.userData.s*Math.sin(d.phase*9)*.7}}else if(n==="gold"){h=a(new lt(.42,18,14),0,.5,0),l(.36,.58,.12,.8),p=new rt,p.position.y=.5,t.add(p);for(let g=0;g<4;g++){let _=new ne(Xt,ds(16773792,.9)),d=g/4*Math.PI*2;_.position.set(Math.cos(d)*.62,Math.sin(d)*.62,0),_.scale.setScalar(.35),p.add(_)}t.add(c(2.2,16767050,.6)),m=g=>{g.g.rotation.y+=.02}}else{h=a(Xf),l(.42,.68,.15,1);let g=new ne(fv,o);g.position.set(.44,.46,0),g.scale.set(.5,1.4,.9),t.add(g),m=_=>{_.g.rotation.x=Math.sin(_.phase*.5)*.14}}return h.userData.glow=i,{body:h,anim:m,extra:p,opacity:s,hover:u}}function mv(n){let e=qe[n.type],t=new rt,i=pv(n.type,e,t),s=i.body,r=i.extra||null;t.scale.setScalar(e.size*2);let a=new rt,o=new ne(Xt,new Ve({color:0,transparent:!0,opacity:.6,depthTest:!1})),l=new ne(Xt,new Ve({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),l.scale.set(.68,.06,1),l.position.z=.001,o.renderOrder=10,l.renderOrder=11,a.add(o,l);let c=null,h=null;n.shieldMax&&(c=new ne(Xt,new Ve({color:0,transparent:!0,opacity:.6,depthTest:!1})),h=new ne(Xt,new Ve({color:7325951,transparent:!0,depthTest:!1})),c.scale.set(.7,.06,1),c.position.y=.075,h.scale.set(.68,.04,1),h.position.set(0,.075,.001),c.renderOrder=10,h.renderOrder=11,a.add(c,h));let m=new rt;m.add(t,a);let p=null;n.shieldMax&&(p=new ne(new lt(.75,20,14),new Ve({color:10475775,transparent:!0,opacity:.25,blending:an,depthWrite:!1})),p.position.y=.55,t.add(p));let u=new ne(new fn(.32,.4,24),new Ve({color:13215999,transparent:!0,opacity:.8,side:Mt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.03,u.visible=!1,m.add(u);let g=new ne(new fn(.42,.56,28),new Ve({color:16777215,transparent:!0,opacity:.8,side:Mt,depthWrite:!1,blending:an}));g.rotation.x=-Math.PI/2,g.position.y=.04,g.visible=!1,m.add(g);let _=new ne(Xt,new Ve({color:Gt.call.color,transparent:!0,depthTest:!1}));_.scale.set(.68,.04,1),_.position.set(0,-.07,.002),_.renderOrder=12,_.visible=!1,a.add(_),ht.add(m);let d={root:m,g:t,body:s,bar:a,bg:o,fg:l,sbg:c,sfg:h,shield:p,mark:u,aura:g,tfg:_,extra:r,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:St(n.x,n.y)};return m.position.copy(St(n.x,n.y)),ti.set(n.id,d),d}var gv=new fn(.4,.5,40);function fp(n){let e=xt[n.type],t=new rt,i=new ne(new bt(.36,.42,.22,20),Ze(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new Xn({color:e.color,emissive:e.color,emissiveIntensity:1.4}),r=new rt;if(t.add(r),n.type==="nachtlicht"){let h=new ne(new bt(.05,.07,.5,10),Ze(12169894));h.position.y=.45,t.add(h);let m=new ne(new lt(.18,18,14),s);m.position.y=.78,r.add(m);let p=new ne(new bt(.12,.24,.18,16,1,!0),Ze(15852488,{side:Mt}));p.position.y=.92,r.add(p)}else if(n.type==="atem"){let h=new ne(new lt(.22,20,16),new Xn({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));h.position.y=.6,r.add(h);let m=new ne(new Li(.32,.03,8,32),s);m.position.y=.6,m.rotation.x=Math.PI/2,r.add(m),r.userData.orb=h}else if(n.type==="kette"){let h=new ne(new bt(.04,.05,.9,8),Ze(7231041));h.position.y=.6,t.add(h);let m=[16751317,16765562,9430015,10944410,13215999];for(let p=0;p<10;p++){let u=p/10*Math.PI*2,g=.35+p/10*.65,_=new ne(new lt(.06,8,6),new Xn({color:m[p%5],emissive:m[p%5],emissiveIntensity:1.5}));_.position.set(Math.cos(u)*.2,g,Math.sin(u)*.2),r.add(_)}}else if(n.type==="lampe"){let h=new ne(new bt(.06,.06,.35,8),Ze(5593710));h.position.y=.38,t.add(h),r.position.y=.6;let m=new ne(new bt(.09,.09,.5,14),Ze(2830143,{metalness:.5,roughness:.4}));m.rotation.z=Math.PI/2,r.add(m);let p=new ne(new bt(.16,.1,.14,16),Ze(2830143,{metalness:.5}));p.rotation.z=-Math.PI/2,p.position.x=.3,r.add(p);let u=new ne(new bt(.14,.14,.02,16),s);u.rotation.z=Math.PI/2,u.position.x=.38,r.add(u)}else if(n.type==="waerme"){let h=new ne(new et(.42,.5,.2),Ze(13784378,{roughness:.6}));h.position.y=.5,r.add(h);let m=new ne(new bt(.07,.09,.12,12),Ze(13784378));m.position.y=.8,r.add(m);let p=new ne(new bt(.08,.08,.08,12),Ze(3355443));p.position.y=.89,r.add(p);let u=new ne(new lt(.08,12,10),s);u.position.set(0,.5,.11),u.scale.z=.4,r.add(u)}else if(n.type==="leuchtturm"){for(let u=0;u<4;u++){let g=new ne(new bt(.2-u*.025,.23-u*.025,.24,16),Ze(u%2?15920351:13125706));g.position.y=.32+u*.24,g.castShadow=!0,t.add(g)}r.position.y=1.32;let h=new ne(new lt(.12,14,10),s);r.add(h);let m=new ne(new ci(.16,.18,14),Ze(2830143));m.position.y=.16,r.add(m);let p=new ne(Xt,ds(e.color,.5));p.rotation.x=-Math.PI/2,p.scale.set(1.6,.35,1),p.position.x=.8,r.add(p)}else if(n.type==="tagebuch"){r.position.y=.55;let h=new ne(new et(.46,.08,.36),Ze(5914490));r.add(h);let m=new ne(new et(.42,.09,.32),Ze(15920351));m.position.y=.02,r.add(m);let p=new ne(new et(.06,.06,.06),s);p.position.set(.24,.02,0),r.add(p);let u=new ne(new Li(.14,.02,8,24),s);u.position.y=.3,r.add(u),r.rotation.z=.2}r.traverse(h=>{h.isMesh&&(h.castShadow=!0)});let a=new rt;t.add(a);let o=new ne(Xt,ds(e.color,.35));o.rotation.x=-Math.PI/2,o.position.y=.01,t.add(o);let l=new ne(gv,new Ve({color:8188064,transparent:!0,opacity:0,blending:an,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,l.visible=!1,t.add(l),t.position.copy(St(n.x,n.y)),ht.add(t);let c={g:t,head:r,pips:a,glow:o,up:l,pulse:0,level:0,pop:1};return fs.set(n.id,c),pp(n),c}function pp(n){let e=fs.get(n.id),t=n.level+(n.path||"");if(!(!e||e.level===t)){e.level=t,e.pips.clear();for(let i=1;i<n.level;i++){let s=i>=2&&n.path==="b"?8382719:16765562,r=new ne(new Li(.39,.025,6,28),new Xn({color:s,emissive:s,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+i*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12),e.glow.scale.setScalar(Th(n.type,n.level,n.path).range*1.1),e.pop=1.35}}function zi(n,e,t){ht.add(n),Ma.push({o:n,life:e,max:e,update:t})}var jh=new lt(.09,10,8);function qf(n,e,t,i,s){let r=n.distanceTo(e),a=new ne(new bt(i,i,r,8,1,!0),new Ve({color:t,transparent:!0,opacity:.9,blending:an,depthWrite:!1}));a.position.copy(n).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new N(0,1,0),e.clone().sub(n).normalize()),zi(a,s,(o,l)=>{a.material.opacity=.9*l})}function _v(n,e,t){let i=[];for(let o=0;o<=6;o++){let l=n.clone().lerp(e,o/6);o>0&&o<6&&l.add(new N((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(l.x,l.y,l.z)}let r=new Ot;r.setAttribute("position",new it(i,3));let a=new qr(r,new ar({color:t,transparent:!0,blending:an}));zi(a,.18,(o,l)=>{a.material.opacity=l})}function wa(n,e,t=8){for(let i=0;i<t;i++){let s=new ne(jh,new Ve({color:e,transparent:!0,blending:an,depthWrite:!1}));s.position.copy(n);let r=new N((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);zi(s,.6,(a,o,l)=>{s.position.addScaledVector(r,l),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var Uh=n=>St(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:n.type==="leuchtturm"?1.32:.65),Ds=n=>St(n.x,n.y,.45),xv=new et(.24,.04,.42);function yv(n){let e=new rt,t=new ne(xv,Ze(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=Gt[n.kind].color,s=new ne(Xt,new Ve({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let r=new ne(Xt,ds(i,.7));r.rotation.x=-Math.PI/2,r.scale.setScalar(1.6),r.position.y=.07,e.add(r);let a=new ne(new fn(yr-.1,yr,48),new Ve({color:i,transparent:!0,opacity:.35,side:Mt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.04,a.visible=!Gt[n.kind].global,e.add(a),e.position.copy(St(n.x,n.y,0)),e.rotation.y=n.id%7*.6,ht.add(e),Ta.set(n.id,{g:e,screen:s,glow:r,ring:a,p:n})}function mp(n){let e=Ta.get(n);e&&(ht.remove(e.g),Ta.delete(n))}function Wl(){for(let n of C.events)if(n.t==="spawn"||n.t==="split"){let e=mv(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&!qe[n.g.type].gold&&(qe[n.g.type].boss||Math.random()<(C.ruhe<=6?.35:.12))&&vv(n.g),n.g.type==="grossalb"?(Tn(I("bossBig"),4e3),We("boss")):qe[n.g.type].boss?(Tn(I("boss"),2600),We("boss")):n.isNew&&!se.seenTypes.includes(n.g.type)&&(se.seenTypes.push(n.g.type),Pt(),Tn(I("newGhost",{name:qe[n.g.type].name,info:qe[n.g.type].info}),4200))}else if(n.t==="shot"){let e=Uh(n.tower),t=Ds(n.to),i=new ne(jh,new Ve({color:xt.nachtlicht.color}));zi(i,.14,(s,r)=>{i.position.copy(e).lerp(t,1-r)}),We("shot")}else if(n.t==="snipe"){qf(Uh(n.tower),Ds(n.to),12577023,.05,.35);let e=new ne(new fn(.5,.62,28),new Ve({color:12577023,transparent:!0,side:Mt,depthWrite:!1,blending:an}));e.rotation.x=-Math.PI/2,e.position.copy(St(n.to.x,n.to.y,.08)),zi(e,.5,(t,i)=>{e.scale.setScalar(.6+(1-i)*1.4),e.material.opacity=i}),We("beam")}else if(n.t==="beam")qf(Uh(n.tower),Ds(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),We("beam");else if(n.t==="chain")_v(n.first?St(n.tower.x,n.tower.y,.9):Ds(n.from),Ds(n.to),16751317),We("chain");else if(n.t==="ping"){let e=Gt[n.p.kind],t=e.global?Math.max(C.level.W,C.level.H)*.75:yr,i=new ne(new fn(.88,1,48),new Ve({color:e.color,transparent:!0,side:Mt,depthWrite:!1,blending:an}));i.rotation.x=-Math.PI/2,i.position.copy(St(n.p.x,n.p.y,.06)),zi(i,e.global?1.4:.8,(s,r)=>{i.scale.setScalar(.2+(1-r)*t),i.material.opacity=r*.8}),We(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new ne(new fn(.9,1,48),new Ve({color:8378568,transparent:!0,side:Mt,depthWrite:!1,blending:an}));e.rotation.x=-Math.PI/2,e.position.copy(St(n.tower.x,n.tower.y,.05)),zi(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=fs.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new ne(new fn(.85,1,40),new Ve({color:16747084,transparent:!0,side:Mt,depthWrite:!1,blending:an}));e.rotation.x=-Math.PI/2,e.position.copy(St(n.tower.x,n.tower.y,.08)),zi(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=fs.get(n.tower.id);t&&(t.pop=1.12),We("chain")}else if(n.t==="heal"){let e=new ne(new fn(.9,1,32),new Ve({color:8380592,transparent:!0,side:Mt,depthWrite:!1,blending:an}));e.rotation.x=-Math.PI/2,e.position.copy(St(n.g.x,n.g.y,.06)),zi(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")wa(Ds(n.g),10475775,10);else if(n.t==="pause")wa(Ds(n.g),16777215,5);else if(n.t==="summon")Tn(I("summon"),2e3),We("boss");else if(n.t==="die"){let e=ti.get(n.g.id);e&&(e.dying=.5,wa(e.root.position.clone().setY(.5),qe[n.g.type].color,qe[n.g.type].boss||qe[n.g.type].gold?24:8)),qe[n.g.type].gold?(We("gold"),se.life.gold++,Pt(),Ht("gold"),se.life.gold>=10&&Ht("gold10")):We("pop")}else if(n.t==="leak"){let e=ti.get(n.g.id);e&&(ht.remove(e.root),ti.delete(n.g.id)),xi.shake=.5,Mv(),We("leak")}else if(n.t==="goldGone"){let e=ti.get(n.g.id);e&&(ht.remove(e.root),ti.delete(n.g.id))}else n.t==="light"?(We("light"),Tn(I("lightOn"),1200),Ht("light")):n.t==="phone"?(yv(n.p),We("phone"),se.phoneSeen||(se.phoneSeen=!0,Pt(),Tn(I("phoneMsg"),4200))):n.t==="phoneOff"?(mp(n.p.id),We("phoneOff"),se.life.phones++,Pt(),se.life.phones>=10&&Ht("phone10")):n.t==="waveEnd"&&(We("wave"),C.state==="build"&&(Tn(I("waveDone",{w:n.wave,b:Ch(n.wave)}),1800),Jv()));C.events.length=0}var Vl=[];function vv(n){let e=document.createElement("div");e.className="whisper",e.textContent=n.type==="grossalb"?I("whisperBig"):qe[n.type].boss?I("whisperBoss"):Cs[Math.floor(Math.random()*Cs.length)],W("ui").appendChild(e),Vl.push({el:e,g:n,life:3.2})}function bv(n){for(let e=Vl.length-1;e>=0;e--){let t=Vl[e];t.life-=n;let i=ti.get(t.g.id);if(t.life<=0||!i){t.el.remove(),Vl.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(Bn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, -100%)`,t.el.style.opacity=Math.min(1,t.life*2)}}var Yf=0;function Tn(n,e=2200){let t=W("banner");t.textContent=n,t.classList.add("on"),clearTimeout(Yf),Yf=setTimeout(()=>t.classList.remove("on"),e)}function Mv(){let n=W("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var Zf=new aa,Jf=new Ce,Sv=new cn(new N(0,1,0),0),br=null,yt=null;function gp(n){let e=Kt.domElement.getBoundingClientRect();Jf.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Zf.setFromCamera(Jf,Bn);let t=new N;if(!Zf.ray.intersectPlane(Sv,t))return null;let i=Math.round(t.x+Zh),s=Math.round(t.z+Jh);return i<0||s<0||i>=C.level.W||s>=C.level.H?null:{x:i,y:s}}Kt.domElement.addEventListener("pointerdown",n=>{br={x:n.clientX,y:n.clientY,b:n.button}});var Mr=null,jf="";Kt.domElement.addEventListener("pointermove",n=>{if(!C||n.pointerType==="touch")return;yt=gp(n);let e=yt&&C.tileModAt(yt.x,yt.y),t=e?e.x+","+e.y:"";t!==jf&&(jf=t,e&&Vi(Xh(e)))});Kt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(yt=null)});Kt.domElement.addEventListener("pointerup",n=>{if(!br||!C)return;let e=Math.hypot(n.clientX-br.x,n.clientY-br.y),t=br.b;if(br=null,e>6)return;if(t===2){hs(null),yn(null);return}if(t!==0)return;let i=gp(n);if(yt=i,!i){yn(null);return}let s=C.phoneAt(i.x,i.y);if(s){nt?(We("no"),Vi(I("phonePaused"))):(C.dismissPhone(s),Wl());return}let r=C.towerAt(i.x,i.y);if(r){hs(null),yn(r);return}if(!Wt&&C.tileAt(i.x,i.y)===jn){yn({clutter:!0,x:i.x,y:i.y});return}if(!Wt&&C.tileModAt(i.x,i.y)){yn(null),Vi(Xh(C.tileModAt(i.x,i.y)));return}if(Wt&&n.pointerType==="touch"&&!(Mr&&Mr.x===i.x&&Mr.y===i.y)){Mr=i,yt=i,Vi((C.canBuild(i.x,i.y)?I("tapAgain"):I("cantBuild"))+(C.tileModAt(i.x,i.y)?" "+Xh(C.tileModAt(i.x,i.y)):""));return}if(Wt){if(Mr=null,C.canBuild(i.x,i.y)){let a=C.build(Wt,i.x,i.y);a?(fp(a),We("build"),!n.shiftKey&&C.mut<C.costOf(Wt)?hs(null):Fs&&Vi(I("tapNext",{name:xt[Wt].name}))):(We("no"),Tn(I("noMut"),1200))}else We("no");return}yn(null)});Kt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function hs(n){if(n&&C&&C.isLocked(n)){We("no"),Vi(I("lockedTip",{name:xt[n].name}));return}Wt=n&&Wt!==n?n:null,Mr=null,Fs&&(yt=null),n&&yn(null),Vi(Wt?`${xt[Wt].name}: ${se.info?xt[Wt].desc+" ":""}${Fs?I("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===Wt)))}var Kf=0;function Vi(n){let e=W("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(Kf),n&&!Wt&&(Kf=setTimeout(()=>e.hidden=!0,2500)))}function yn(n){tt=n,Ca(),wv()}var ei=null;function wv(){ei&&(ei.parent&&ei.parent.remove(ei),ei.geometry.dispose(),ei=null);let n=tt;if(!n||n.clutter||!C||xt[n.type].kind!=="snipe")return;let e=C.level,t=C.stats_(n).minRange,i=[];for(let a=0;a<e.H;a++)for(let o=0;o<e.W;o++){if(o===n.x&&a===n.y||C.tileAt(o,a)===jn)continue;(o-n.x)**2+(a-n.y)**2<t*t?i.push([o,a,0]):C.clearSight(n,{x:o,y:a})||i.push([o,a,1])}if(!i.length)return;ei=new Ki(new Ii(.96,.96),new Ve({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),i.length);let s=new Rt,r=new ke;i.forEach(([a,o,l],c)=>{s.position.copy(St(a,o,.03)),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),ei.setMatrixAt(c,s.matrix),ei.setColorAt(c,r.setHex(l?16727381:9081e3))}),ei.renderOrder=2,ht.add(ei)}addEventListener("keydown",n=>{if(!C||n.target.closest("input,textarea"))return;let e=Dl;if(n.key>="1"&&n.key<=String(e.length))hs(e[+n.key-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),Hh();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),Yl()}else n.key==="Escape"?W("ctl").classList.contains("open")?ni(!1):(hs(null),yn(null)):n.key==="u"&&tt&&!tt.clutter?Vh():n.key==="v"&&tt?xp():n.key==="p"?Hh():n.key==="f"?Tp():n.key==="i"?W("infoBtn").click():n.key==="l"&&vp()});var Tv=n=>Math.floor(n).toLocaleString(Ih());function _p(){let n=W("towers");n.innerHTML="",Dl.map(e=>[e,xt[e]]).forEach(([e,t],i)=>{let s=document.createElement("button");s.className="tbtn",s.dataset.type=e,s.setAttribute("aria-pressed","false"),s.style.setProperty("--c","#"+t.color.toString(16).padStart(6,"0"));let r=C?C.costOf(e):t.cost,a=C&&C.isLocked(e),o=r>t.cost?"up":r<t.cost?"down":"";s.classList.toggle("locked",!!a),s.disabled=!!a,s.innerHTML=`<span class="dot"></span><b>${t.name}</b><span class="cost">${a?`<em class="lock">${I("locked")}</em>`:`<span class="${o}">${r}</span>`} ${I("sMut")}${t.dtype?` \xB7 <i style="color:${gi[t.dtype].color}">${gi[t.dtype].name}</i>`:""}</span><kbd>${i+1}</kbd><small class="tdesc">${t.desc}</small>`,s.title=t.desc,s.onclick=()=>hs(e),n.appendChild(s)})}var Ev=()=>({first:I("tFirst"),last:I("tLast"),strong:I("tStrong")}),Av=["I","II","III","IV"];function Cv(n){let e=qe[n].res;return Object.entries(e).map(([t,i])=>`${gi[t].name} ${i<1?"\u2212":"+"}${Math.round(Math.abs(1-i)*100)} %`).join(", ")}function Kh(){let n=tt;return!n||!C?"":n.clutter?`c${n.x},${n.y},${C.mut>=C.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<Oi&&C.mut>=C.upCost(n),C.state==="wave"].join("|")}function Rv(n){let e=W("panel"),t=(C.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=C.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${I("close")}">\u2715</button>
    <h3>${I("k_"+t)}</h3>
    <p class="desc">${I("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${C.mut<i?"disabled":""}>${I("clearBtn")} <b>${i} ${I("sMut")}</b></button></div>`,W("clearBtn").onclick=()=>{if(!C.clearClutter(n.x,n.y)){We("no");return}let s=Hl.get(n.x+","+n.y);s&&(wa(s.position.clone().setY(.3),1322e4,12),ht.remove(s),Hl.delete(n.x+","+n.y)),C.level.clutter=C.level.clutter.filter(r=>!(r.x===n.x&&r.y===n.y)),We("clear"),yn(null),C.stats.cleared>=5&&Ht("tidy")},W("panelClose").onclick=()=>yn(null),e.dataset.key=Kh()}function Ca(){let n=W("panel");if(tt&&tt.clutter){if(C.tileAt(tt.x,tt.y)===jn)return Rv(tt);tt=null}if(!tt||!C.towers.includes(tt)){n.hidden=!0,tt=null;return}let e=tt,t=xt[e.type],i=C.stats_(e),s=C.needsPath(e),r=e.level<Oi?C.upCost(e):0,a=e.level<Oi&&!s?C.statsFor(e.type,e.level+1,e.path,e.x,e.y):null,o=(u,g,_,d=f=>f.toFixed(1))=>`<div><span>${u}</span> ${d(g)}${_!==void 0&&d(_)!==d(g)?` <i>\u2192 ${d(_)}</i>`:""}</div>`,l=u=>Math.round(u*100)+" %",c=e.type==="lampe"&&!e.userSet?"strong":e.target,h=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain"||t.kind==="snipe",m=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",p=s?`
    <p class="note">${I("pathHint")}</p>
    <div class="paths">${["a","b"].map(u=>`
      <button class="pathbtn" data-p="${u}" ${C.mut<r?"disabled":""}>
        <b>${t.paths[u].name}</b><small>${t.paths[u].desc}</small><em>${r} ${I("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${I("close")}">\u2715</button>
    <h3>${t.name} <small>${I("level")} ${Av[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${m}
    ${C.tileModAt(e.x,e.y)?`<p class="tilemod">${Ov(C.tileModAt(e.x,e.y))}</p>`:""}
    <div class="facts">
      ${t.dtype?`<div><span>${I("fDtype")}</span> <i style="color:${gi[t.dtype].color}">${gi[t.dtype].name}</i></div>`:""}
      ${i.dmg?o(I("fDmg"),i.dmg,a?.dmg):""}
      ${i.rate&&i.dmg?o(I("fRate"),i.rate,a?.rate,u=>u.toFixed(2)):""}
      ${o(I("fRange"),i.range,a?.range,u=>u>=50?"\u221E":u.toFixed(1))}
      ${t.kind==="snipe"?`<div><span>${I("fSight")}</span> ${Math.round(C.sightShare(e.x,e.y,i.minRange)*100)} %</div>`:""}
      ${i.slow?o(I("fSlow"),i.slow,a?.slow,l):""}
      ${i.chain?o(I("fChain"),i.chain,a?.chain,u=>String(u)):""}
      ${i.targets>1?o(I("fTargets"),i.targets,a?.targets,u=>String(u)):""}
      ${i.burn?o(I("fBurn"),i.burn,a?.burn):""}
      ${i.mark?o(I("fMark"),i.mark,a?.mark,l):""}
      ${i.pause?o(I("fPause"),i.pause,a?.pause,u=>u.toFixed(1)+" s"):""}
    </div>
    ${h?`<div class="target"><span>${I("aim")}</span>${Object.entries(Ev()).map(([u,g])=>`<button class="small" data-t="${u}" aria-pressed="${c===u}">${g}</button>`).join("")}</div>`:""}
    ${p}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=Oi||C.mut<r?"disabled":""}>${e.level<Oi?`${I("upgrade")} <b>${r} ${I("sMut")}</b>`:I("maxLevel")}</button>`}
      <button id="sellBtn">${I("sell")} <b>+${Eh(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(u=>u.onclick=()=>{e.target=u.dataset.t,e.userSet=!0,Ca()}),n.querySelectorAll("[data-p]").forEach(u=>u.onclick=()=>Vh(u.dataset.p)),W("upBtn")&&(W("upBtn").onclick=()=>Vh()),W("sellBtn").onclick=xp,W("panelClose").onclick=()=>yn(null),n.dataset.key=Kh()}function Vh(n){tt&&C.upgrade(tt,n)&&(pp(tt),We("build"),tt.level>=Oi&&Ht("maxed"),Ca())}function xp(){if(!tt||tt.clutter)return;let n=fs.get(tt.id);n&&(wa(n.g.position.clone().setY(.4),16765562,10),ht.remove(n.g),fs.delete(tt.id)),C.sell(tt),We("sell"),yn(null)}function Pv(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+I("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${I("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}function Iv(n){let e=n.towerMods,t=Object.keys(e.cost).map(s=>{let r=Math.round((e.cost[s]-1)*100);return`<span class="tmod ${r>0?"up":"down"}">${xt[s].name} ${r>0?"+":"\u2212"}${Math.abs(r)} % ${I("gPrice")}</span>`});e.locked&&t.push(`<span class="tmod lock">${xt[e.locked].name} ${I("locked")}</span>`);let i=n.ghostMods.map(s=>{let r=Math.round(Math.abs(s.v)*100),a=s.type==="*"?I("allGhosts"):qe[s.type].name,l=`${(s.stat==="dmg"?-s.v:s.v)>0?"+":"\u2212"}${r} % ${I(s.stat==="hp"?"gHp":s.stat==="speed"?"gSpeed":"gArmor")}`;return`<span class="tmod ${s.up?"up":"down"}">${a} ${l}</span>`});return(t.length?`<br><b>${I("nightMods")}</b> ${t.join(" ")}`:"")+(i.length?`<br><b>${I("ghostMods")}</b> ${i.join(" ")}`:"")}function Qf(n){let e=n.activeBuffs(),t=Object.keys(Gt).filter(i=>e[i]);return t.length?`<br><b>${I("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${Gt[i].color.toString(16).padStart(6,"0")}" title="${Gt[i].info}">\u{1F4F1} ${Gt[i].name} <i>${Gt[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function ep(n){if(!n)return I("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(qe);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>{let r=Cv(i),a=qe[i].info+(r?` ${I("resLbl")}: ${r}.`:"");return`<span class="gh" style="--c:#${qe[i].color.toString(16).padStart(6,"0")}" title="${a}">${s}\xD7 ${qe[i].name}${qe[i].invisible?` <i>${I("invisible")}</i>`:""}</span>`}).join(" ")}var wr="";function yp(){let n=C,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,cs,nt,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+Qf(n):""].join("|");if(e===wr)return;wr=e,requestAnimationFrame(()=>{let r=document.documentElement.style;r.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>r.setProperty("--tl",Math.round(W("topleft").getBoundingClientRect().bottom)+"px"))}),W("hNight").textContent=n.night>_i?`${n.night} \u221E`:`${n.night}/${_i}`,W("hDiff").textContent=["\u25BE","","\u25B4","\u25B4\u25B4"][n.diff.lvl],W("hDiff").className="diff d"+n.diff.lvl,W("hDiff").title=n.diff.name+": "+n.diff.info,W("hWave").textContent=`${n.wave}/${n.waves}`,W("hRuhe").textContent=n.ruhe,W("hMut").textContent=Tv(n.mut),W("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",W("hWeather").textContent=bp[n.weather],W("hWeatherBox").title=`${Kn[n.weather].name}: ${Kn[n.weather].info}`,W("hCharms").textContent=n.charms.length,W("hCharmBox").title=n.charms.length?Dv(n.charms):I("charmNone"),W("hCharmBox").hidden=n.daily;let t=W("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),Nv(),W("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=W("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?I("waveRunning"):I("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,r])=>r!=="gold").concat(n.ghosts.map(r=>[0,r.type])):null;W("next").innerHTML=(n.state==="build"?`<b>${I("nextWave")}</b>${Pv(n)} ${ep(n.preview)}`:s&&s.length?`<b>${I("waveLeft")}</b> ${ep(s)}${Qf(n)}`:"")+Iv(n),Cp(),Ap(),document.querySelectorAll(".tbtn").forEach(r=>r.classList.toggle("poor",n.mut<n.costOf(r.dataset.type))),tt&&W("panel").dataset.key!==Kh()&&Ca()}function Yl(){!C||!C.startWave()||We("start")}function vp(){if(C){if(!C.useLight()){C.state==="wave"&&!C.light.used&&Vi(I("lightLater"));return}Wl()}}var Lv=15,bp={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},Dv=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${Un[t].name}${i>1?" \xD7"+i:""}: ${Un[t].info}`).join(`
`)};function Nv(){let n=W("offer"),e=C.offer;if(!e||C.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${I("offerTitle")}: ${pi[e.id].name}</b><p>${pi[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${C.canTakeOffer()?"":"disabled"}>${I("take")}</button><button id="offerNo">${I("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,W("offerYes").onclick=()=>{C.answerOffer(!0)&&(We("charm"),wr="",Us=0)},W("offerNo").onclick=()=>{C.answerOffer(!1),wr="",Us=0}}W("lightBtn").onclick=vp;var Hi="",ba=!1,ni=n=>{n&&!ba&&!nt&&C&&(nt=!0,ba=!0),!n&&ba&&(nt=!1,ba=!1),W("ctl").classList.toggle("open",n),W("setModal").classList.toggle("on",n),W("setBtn").setAttribute("aria-expanded",String(n)),Hi="",Qh()};function Qh(){let n=C&&C.daily;W("menuMode").textContent=Hi==="mode"?I("sure"):n?I("toRun"):I("daily"),W("menuRestart").textContent=Hi==="restart"?I("sure"):n?I("restartDaily"):I("restartNight"),W("menuMode").classList.toggle("sure",Hi==="mode"),W("menuRestart").classList.toggle("sure",Hi==="restart"),W("menuBoard").hidden=!Bi(),W("menuCode").hidden=!Bi(),W("menuCharms").hidden=!C||C.daily,W("menuDiff").textContent=I("menuDiff",{d:Nn[se.diff||"normal"].name}),W("menuDiff").hidden=!!(C&&C.daily)}function Mp(n){let e=nt;nt=!0;let t=se.diff||"normal",i=se.night>1||!!se.run;Nt(`<h2>${I("diffTitle")}</h2>
    ${i?`<p class="note">${I("diffNote")}</p>`:""}
    <div class="diffs">${Nl.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${Nn[s].name}</b><small>${Nn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${I("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{nt=!1,We("start"),ql(s.dataset.diff)}),W("diffBack").onclick=()=>{nt=e,n()}}W("menuDiff").onclick=()=>{ni(!1),Mp(()=>Nt(null))};function Sp(){if(!C)return;let n=nt;nt=!0;let e={};for(let t of C.charms)e[t]=(e[t]||0)+1;Nt(`<h2>${I("sCharms")}</h2>
    ${C.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${Un[t].name}${i>1?` \xD7${i} <small>(${I("charmEff",{e:(2*(1-.5**i)).toLocaleString(Ih())})})</small>`:""}</b><span>${Un[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${I("charmNone")}</p>`}
    <p class="note">${I("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${I("back")}</button></div>`),W("charmBack").onclick=()=>{Nt(null),nt=n}}W("hCharmBox").onclick=Sp;function Uv(){if(!C)return;let n=nt;nt=!0,Nt(`<h2>${I("sWeather")}</h2>
    <ul class="achs">${Object.keys(Kn).map(e=>`<li class="${e===C.weather?"got":""}"><b>${bp[e]} ${Kn[e].name}${e===C.weather?` \xB7 ${I("tonight")}`:""}</b><span>${Kn[e].info}</span></li>`).join("")}</ul>
    <p class="note">${I("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${I("back")}</button></div>`),W("weatherBack").onclick=()=>{Nt(null),nt=n}}W("hWeatherBox").onclick=Uv;W("menuCharms").onclick=()=>{ni(!1),Sp()};W("menuCode").onclick=()=>{ni(!1);let n=nt;nt=!0,wp(()=>{Nt(null),nt=n})};W("menuBoard").onclick=()=>{ni(!1);let n=nt;nt=!0,Aa=()=>{Nt(null),nt=n,Aa=En},Jl("all")};W("menuMode").onclick=()=>{if(C&&Hi!=="mode"){Hi="mode",Qh();return}ni(!1),C&&C.daily?Fv():(Zl(),We("start"),Ra())};W("menuRestart").onclick=()=>{if(C){if(Hi!=="restart"){Hi="restart",Qh();return}ni(!1),We("start"),C.daily?Ra():(se.run=null,us(C.night,se.bonus,C.seed))}};W("menuQuit").onclick=()=>{ni(!1),C&&!C.daily&&Zl(),C=null,nt=!1,document.body.classList.remove("anxious","panic"),Ph(!1),En()};function wp(n){se.cloud||(se.cloud=Bf(),Pt(),lp(!0)),Nt(`<h2>${I("saveCode")}</h2>
    <p class="note">${I("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${Nh(se.cloud)}</b><button class="small" id="codeCopy">${I("copy")}</button></div>
    <p class="note" id="cloudStatus">${Sr?I("codeSynced",{t:Sr}):I("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${I("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${I("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${I("back")}</button></div>`),W("codeBack").onclick=n,W("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(Nh(se.cloud)),W("codeCopy").textContent=I("copied")}catch{}};let e="";W("codeLoad").onclick=async()=>{let t=kf(W("codeIn").value);if(t.length!==8){W("codeStatus").textContent=I("codeBad");return}if(e!==t){e=t,W("codeLoad").textContent=I("sure"),W("codeStatus").textContent=I("codeWarn");return}W("codeLoad").disabled=!0,W("codeStatus").textContent=I("lbLoading");try{let i=await Gf(t);if(!i||typeof i!="object"){W("codeStatus").textContent=I("codeNone"),W("codeLoad").disabled=!1;return}localStorage.setItem(Yh,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){W("codeStatus").textContent=i.message,W("codeLoad").disabled=!1}}}function Fv(){We("start"),se.night>1||se.run?us(se.night,se.bonus,se.seed,se.run):ql()}W("setBtn").onclick=n=>{n.stopPropagation(),ni(!W("ctl").classList.contains("open"))};W("setClose").onclick=()=>ni(!1);addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||ni(!1)});function Tp(){cs=cs===1?2:cs===2?3:1}function Hh(){nt=!nt,ba=!1}W("waveBtn").onclick=Yl;W("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&Vi(e.title)});W("speedBtn").onclick=Tp;W("pauseBtn").onclick=Hh;var Ep=()=>{document.body.classList.toggle("noinfo",!se.info),W("infoBtn").setAttribute("aria-pressed",String(se.info))};W("infoBtn").onclick=()=>{se.info=!se.info,Pt(),Ep()};Ep();W("autoChk").checked=se.auto;W("autoChk").onchange=n=>{se.auto=n.target.checked,Pt()};var eu=()=>{let n=Rh(),e=n?I("soundOff"):I("soundOn");W("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,W("soundBtn").title=e};function Ap(){let n=nt?I("resume"):I("pause");W("pauseBtn").innerHTML=`<span class="ico ${nt?"play":"pause"}"></span><span class="long"> ${n}</span>`,W("pauseBtn").title=n+" (P)",W("pauseBtn").setAttribute("aria-pressed",String(nt))}function Cp(){let n=I("speed",{s:cs});W("speedBtn").innerHTML=`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${cs}`,W("speedBtn").title=n}W("soundBtn").onclick=()=>{Pf(!Rh()),eu()};eu();function Nt(n){let e=W("overlay");if(tu=!1,!n){e.classList.remove("on");return}W("ovBox").innerHTML=n,e.classList.add("on")}function us(n,e,t=null,i=null){Nt(null),t==null&&(t=Math.random()*2**31|0),C=new ya(n,t,e,{charms:se.charms||[],scale:se.scale||1,diff:se.diff||"normal"}),i&&i.night===n&&i.seed===t&&Gv(i),se.night=n,se.bonus=e,se.seed=t,i||(se.run=null),Pt(),Lp();let s=C.level.branches,r=C.level.spawns.length,a=I("wege",{n:s,sp:r});n===_i?Tn(I("lastNight",{wege:a}),5200):Tn(I("nightBanner",{n,endless:n>_i,wege:a}),4200),Rp(4400),Ip(C.weather==="klar"?4400:8200)}var Xl=()=>new Date().toISOString().slice(0,10);function Ra(){Nt(null);let n=Xl();C=new ya(Ah,wf(n),0,{daily:!0}),C.day=n,Lp(),Tn(I("dailyBanner",{day:n,wege:I("wege",{n:C.level.branches,sp:C.level.spawns.length})}),4200),Rp(4400),Ip(C.weather==="klar"?4400:8200)}function Rp(n){if(C.weather==="klar")return;let e=C;setTimeout(()=>{C===e&&Tn(I("weatherBanner",{name:Kn[e.weather].name,info:Kn[e.weather].info}),3600)},n)}var Wh=[],Pp=n=>`${n>0?"+":"\u2212"}${Math.round(Math.abs(n)*100)} %`;function Xh(n){return I("tileTip",{r:Jn[n.rar].name,k:n.good?I("tileGood"):I("tileBad"),v:Pp(n.v),s:os[n.stat].name})}function Ov(n){return`<b style="color:${"#"+Jn[n.rar].color.toString(16).padStart(6,"0")}">${Jn[n.rar].name} ${n.good?"\u25B2":"\u25BC"}</b> ${I("tileHere",{v:Pp(n.v),s:os[n.stat].name})}`}function Bv(){Wh.length=0;for(let n of C.tileMods){let e=new rt;e.position.copy(St(n.x,n.y,0));let t=Jn[n.rar].color,i=new ne(new fn(.4,.48,32),new Ve({color:t,transparent:!0,opacity:.85,side:Mt,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,e.add(i);let s=new ne(Xt,ds(t,.35));s.rotation.x=-Math.PI/2,s.scale.setScalar(1.1),s.position.y=.02,e.add(s);let r=new ne(new ci(.11,.24,12),new Ve({color:n.good?7332e3:16738906}));n.good||(r.rotation.x=Math.PI),r.position.y=.4,e.add(r),ht.add(e),Wh.push({m:n,g:e,ring:i,arrow:r,glow:s,born:Vt})}}function kv(){for(let n of Wh){let e=!!C.towerAt(n.m.x,n.m.y),t=Vt-n.born;n.arrow.visible=!e,n.arrow.position.y=.4+Math.sin(Vt*2.4+n.m.x)*.06,n.arrow.rotation.y+=.03;let i=Math.max(0,1-t/6);n.ring.scale.setScalar(1+i*.35*(.5+.5*Math.sin(Vt*6))),n.glow.material.opacity=.25+i*.4+(n.m.rar>=2?.1*Math.sin(Vt*3):0)}}function Ip(n){let e=C,t=e.tileMods.length,i=e.towerMods,s=Object.keys(i.cost).find(o=>i.cost[o]>1),r=Object.keys(i.cost).find(o=>i.cost[o]<1),a=[];t&&a.push(I("tilesBanner",{n:t})),s&&a.push(I("towerUpBanner",{name:xt[s].name,p:Math.round((i.cost[s]-1)*100)})),r&&a.push(I("towerDownBanner",{name:xt[r].name,p:Math.round((1-i.cost[r])*100)})),i.locked&&a.push(I("towerLockBanner",{name:xt[i.locked].name})),e.ghostMods.length&&a.push(I("ghostModsBanner")),a.length&&setTimeout(()=>{C===e&&Tn(a.join(" "),4600)},n)}function Lp(){$l="",ov(),Bv(),_p(),yn(null),hs(null),wr="",zl=5,Ns=0,W("hWege").textContent=C.level.branches,W("hSeed").textContent=C.daily?C.day:Vv(C.seed)}var zv=()=>`<div class="langs" role="group" aria-label="${I("lang")}">${Object.entries(va).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===Bl()}">${e}</button>`).join("")}</div>`,tu=!1;function Dp(n){va[n]&&(se.lang=n,Pt(),Lh(n),Dh(),eu(),kp(),W("langSel").value=Bl(),C?(_p(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===Wt))),wr="",yp(),Ca()):Np(),tu&&En())}function Np(){Cp(),Ap(),W("waveBtn").textContent=I("startWave",{n:1})}Np();W("langSel").value=Bl();W("langSel").onchange=n=>Dp(n.target.value);W("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&Dp(e.dataset.lang)});Dh();function En(){let n=se.night>1||!!se.run;Nt(`
    <h1>Nachtlicht</h1>
    ${zv()}
    <p>${I("intro")}</p>
    <p class="note">${I("introNote")}</p>
    <ul class="help">
      ${Fs?"":`<li>${I("hBuild")}</li>`}
      <li>${I("hTower")}</li>
      <li>${I("hNew")}</li>
      <li>${I("hDtypes")} ${Fs?I("hDtypesTouch"):I("hDtypesMouse")}</li>
      <li>${Fs?I("hMobile"):I("hCamera")}</li>
      ${Fs?"":`<li>${I("hKeys")}</li>`}
    </ul>
    <div class="acts">
      ${n?`<button class="primary" id="contBtn">${I("cont",{n:se.night,w:se.run&&se.run.wave?se.run.wave+1:0})}</button>`:""}
      <button class="${n?"":"primary"}" id="newBtn">${I("newRun")}</button>
      <button id="dailyBtn">${I("daily")} \xB7 ${Xl()}</button>
      ${Bi()?`<button id="boardBtn">${I("board")}</button>`:""}
      ${Bi()?`<button id="codeBtn">${I("saveCode")}</button>`:""}
      <button id="achBtn">${I("achTitle")} ${Is.filter(e=>se.ach[e]).length}/${Is.length}</button>
    </div>
    ${se.charms&&se.charms.length&&n?`<p class="note">${I("sCharms")}: ${se.charms.map(e=>Un[e].name).join(", ")}</p>`:""}
    ${se.best?`<p class="note">${I("best",{n:se.best})}${se.finished?I("bestDone"):""}</p>`:""}`),tu=!0,W("newBtn").onclick=()=>Mp(En),W("boardBtn")&&(W("boardBtn").onclick=()=>Jl("all")),W("dailyBtn").onclick=()=>{We("start"),Ra()},W("achBtn").onclick=Fp,W("codeBtn")&&(W("codeBtn").onclick=()=>wp(En)),n&&(W("contBtn").onclick=()=>{We("start"),us(se.night,se.bonus,se.seed,se.run)}),Aa=En}var $l="";function Zl(){if(!C||C.state!=="build"||C.daily)return;let n=[C.wave,Math.floor(C.mut),C.ruhe,C.cleared.length,C.offer&&C.offer.id,C.preview&&C.preview.length,C.nextMods.slow,C.nextMods.dmg,C.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==$l&&($l=n,se.run={night:C.night,seed:C.seed,wave:C.wave,mut:C.mut,ruhe:C.ruhe,stats:C.stats,towers:C.towers.map(({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})=>({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})),cleared:C.cleared,lightUsed:C.light.used,offer:C.offer,nextMods:C.nextMods,preview:C.preview,scale:C.scale,shadows:C.extraShadows},Pt())}function Gv(n){C.wave=n.wave,C.mut=n.mut,C.ruhe=n.ruhe,Object.assign(C.stats,n.stats);for(let[e,t]of n.cleared||[])C.tileAt(e,t)===jn&&(C.level.grid[t*C.level.W+e]=Fi,C.cleared.push([e,t]),C.level.clutter=C.level.clutter.filter(i=>!(i.x===e&&i.y===t)));C.light.used=!!n.lightUsed,C.offer=n.offer||null,n.nextMods&&(C.nextMods=n.nextMods);for(let e of n.towers)!C.canBuild(e.x,e.y)||!xt[e.type]||(C.towers.push({id:C.nextId++,cd:0,aim:null,...e}),C.occupied.add(e.x+","+e.y));n.scale&&(C.scale=n.scale),C.extraShadows=n.shadows||0,C.preview=n.preview!==void 0?n.preview:C.wave<C.waves?C.makeWave(C.wave+1):null}var Vv=n=>(n>>>0).toString(36).toUpperCase(),Ea=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function $h(){return Bi()?`<div class="lbform"><label for="lbName">${I("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${I("lbPh")}" value="${Ea(se.name||"")}">
    <button id="lbSend">${I("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function tp(n){!Bi()||!W("lbSend")||(W("lbSend").onclick=async()=>{let e=W("lbName").value.trim();if(!e){W("lbStatus").textContent=I("lbNeedName");return}se.name=e,Pt(),W("lbSend").disabled=!0,W("lbStatus").textContent=I("lbSending");try{await Uf({name:e,lvl:Nn[se.diff||"normal"].lvl,...n}),W("lbStatus").textContent=I("lbDone"),Up()}catch(t){W("lbStatus").textContent=t.message,W("lbSend").disabled=!1}})}async function Up(n){let e=W("lbBoard")||(()=>{let t=document.createElement("div");return t.id="lbBoard",W("ovBox").appendChild(t),t})();e.innerHTML=`<p class="note">${I("lbLoading")}</p>`;try{let t=await Nf(20);e.innerHTML=t.length?`<table class="lb"><thead><tr><th>#</th><th>${I("cName")}</th><th>${I("cDiff")}</th><th>${I("cNights")}</th><th>${I("cWave")}</th><th>${I("cLeaked")}</th></tr></thead><tbody>${t.map((i,s)=>`<tr><td>${s+1}</td><td>${Ea(i.name)}${i.finished?` <span title="${I("morning")}">\u2600</span>`:""}</td><td>${Nn[Nl[i.lvl??1]]?Nn[Nl[i.lvl??1]].name:""}</td><td>${i.nights|0}</td><td>${i.wave|0}</td><td>${i.leaked|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${I("lbEmpty")}</p>`}catch(t){e.innerHTML=`<p class="note">${Ea(t.message)}</p>`}if(n){let t=document.createElement("div");t.className="acts",t.innerHTML=`<button id="lbBack">${I("back")}</button>`,e.appendChild(t),W("lbBack").onclick=()=>Aa()}}var np=null;function ip(){return np=Sf(C.night,C.seed,se.charms||[]),`<div class="charmpick"><b>${I("charmTitle")}</b><span class="note">${I("charmNote")}</span>
    <div class="charms">${np.map(n=>`<button class="charm" data-charm="${n}"><b>${Un[n].name}</b><small>${Un[n].info}</small></button>`).join("")}</div></div>`}function sp(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{n.disabled||(se.charms=(se.charms||[]).concat(n.dataset.charm),Pt(),We("charm"),document.querySelectorAll("[data-charm]").forEach(e=>{e.disabled=e!==n,e.setAttribute("aria-pressed",String(e===n))}),W("nextBtn").disabled=!1,se.charms.length>=5&&Ht("charms5"))})}function Ht(n){!se.ach||se.ach[n]||!Is.includes(n)||(se.ach[n]=new Date().toISOString().slice(0,10),Pt(),We("ach"),Hv(`\u{1F3C6} ${I("achUnlocked",{name:Ol(n).name})}`))}var rp=0;function Hv(n){let e=W("toast");e.textContent=n,e.classList.add("on"),clearTimeout(rp),rp=setTimeout(()=>e.classList.remove("on"),3600)}function Wv(){let n=C,e=n.night;Ht("night1"),e>=5&&Ht("night5"),e>=10&&Ht("night10"),e>=_i&&Ht("morning"),e>=20&&Ht("night20"),e>=3&&n.stats.leaked===0&&Ht("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Ht("purist"),n.ruhe===1&&Ht("closecall"),se.life.killed+=n.stats.killed,Pt(),se.life.killed>=2e3&&Ht("hunter")}function Fp(){let n=Is.filter(e=>se.ach[e]).length;Nt(`<h2>${I("achTitle")} <small class="note">${n}/${Is.length}</small></h2>
    <ul class="achs">${Is.map(e=>`<li class="${se.ach[e]?"got":""}"><b>${se.ach[e]?"\u{1F3C6}":"\u25CB"} ${Ol(e).name}</b><span>${Ol(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${I("back")}</button></div>`),W("achBack").onclick=En}function Xv(){if(C.state!=="won"&&C.state!=="lost"||C.ended)return;C.ended=!0;let n=C.state==="won";We(n?"win":"lose"),n&&Ht("daily"),se.life.killed+=C.stats.killed,Pt();let e={day:C.day,won:n,wave:n?C.waves:Math.max(0,C.wave-1),ruhe:C.ruhe,killed:C.stats.killed};Nt(`
    <h2 class="${n?"":"bad"}">${n?I("dailyWon"):I("dailyLost")}</h2>
    <p>${I("dailyText",{w:C.wave,n:C.waves,r:C.ruhe,k:C.stats.killed})}</p>
    <p class="note">${I("dailyTomorrow")}</p>
    ${$h()}
    <div class="acts"><button class="primary" id="againBtn">${I("dailyAgain")}</button><button id="menuBtn">${I("menu")}</button></div>`),Bi()&&W("lbSend")&&(W("lbSend").onclick=async()=>{let t=W("lbName").value.trim();if(!t){W("lbStatus").textContent=I("lbNeedName");return}se.name=t,Pt(),W("lbSend").disabled=!0,W("lbStatus").textContent=I("lbSending");try{await Of({name:t,...e}),W("lbStatus").textContent=I("lbDone"),qh(e.day)}catch(i){W("lbStatus").textContent=i.message,W("lbSend").disabled=!1}},qh(e.day)),W("againBtn").onclick=Ra,W("menuBtn").onclick=En}async function qh(n,e){let t=W("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",W("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${I("lbLoading")}</p>`;try{let i=await Ff(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${I("cName")}</th><th>${I("cWave")}</th><th>${I("cRuhe")}</th></tr></thead><tbody>${i.map((s,r)=>`<tr><td>${r+1}</td><td>${Ea(s.name)}${s.won?` <span title="${I("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${I("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Ea(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${I("back")}</button>`,t.appendChild(i),W("lbBack").onclick=()=>Aa()}}var Aa=()=>En();function Jl(n){Nt(`<h2>${I("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${I("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${I("boardToday")} \xB7 ${Xl()}</button></div>
    <p class="note">${n==="all"?I("boardNote"):I("dailyNote",{n:Ah})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>Jl(e.dataset.board)),n==="all"?Up(!0):qh(Xl(),!0)}var $v=(n,e)=>({nights:n,wave:e,killed:se.total.killed+(C?.stats.killed||0),leaked:se.total.leaked+(C?.stats.leaked||0)});function ql(n){n&&(se.diff=n),se.total={killed:0,leaked:0},se.run=null,se.seed=null,se.charms=[],se.scale=1,Pt(),us(1,0)}function qv(){if(C.daily)return Xv();if(C.state==="won"&&!C.ended){Wv(),C.ended=!0;let n=Ef(C);if(se.best=Math.max(se.best,C.night),se.night=C.night+1,se.bonus=n,se.seed=null,se.run=null,se.scale=C.scale,se.total.killed+=C.stats.killed,se.total.leaked+=C.stats.leaked,Pt(),We("win"),C.night===_i){se.finished=!0,Pt(),Nt(`
      <h1>${I("mTitle")}</h1>
      <p>${I("mText1")}</p>
      <p>${I("mText2",{k:se.total.killed,l:se.total.leaked})}</p>
      <p class="note">${I("mNote")}</p>
      ${ip()}
      ${$h()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${I("endless")}</button><button id="restartBtn">${I("restart")}</button><button id="menuBtn">${I("menu")}</button></div>`),tp({nights:_i,wave:0,killed:se.total.killed,leaked:se.total.leaked}),sp(),W("nextBtn").onclick=()=>us(C.night+1,n),W("restartBtn").onclick=ql,W("menuBtn").onclick=En;return}Nt(`
      <h2>${I("wTitle")}</h2>
      <p>${I("wText",{k:C.stats.killed,l:C.stats.leaked})}</p>
      <p>${I("wCarry",{b:n})}</p>
      ${C.night+1===_i?`<p><b>${I("wLast")}</b></p>`:""}
      ${ip()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${I("nightBtn",{n:C.night+1})}</button><button id="menuBtn">${I("menu")}</button></div>`),W("nextBtn").onclick=()=>us(C.night+1,n),W("menuBtn").onclick=En,sp()}else C.state==="lost"&&!C.ended&&(C.ended=!0,We("lose"),se.run=null,se.life.killed+=C.stats.killed,Pt(),se.life.killed>=2e3&&Ht("hunter"),Nt(`
      <h2 class="bad">${I("lTitle")}</h2>
      <p>${I("lText",{n:C.night,w:C.wave,k:C.stats.killed})}</p>
      <p class="note">${I("lNote")}</p>
      ${$h()}
      <div class="acts"><button class="primary" id="retryBtn">${I("retry",{n:C.night})}</button><button id="restartBtn">${I("restart")}</button></div>`),tp($v(C.night-1,C.wave)),W("retryBtn").onclick=()=>us(C.night,se.bonus,C.seed),W("restartBtn").onclick=ql)}var Fh=new Rt,ap=performance.now(),Us=0;function nu(n){let e=Math.min(.05,(n-ap)/1e3);if(ap=n,Vt+=e,C){if(!nt&&C.state==="wave"){let s=cs*2;for(let r=0;r<s;r++)C.step(e/2),Wl()}else Wl();let t=C.offer?Lv:4;C.state==="build"&&se.auto&&!nt?(Us+=e,Us>t&&(Us=0,Yl())):Us=0;let i=W("offerCount");i&&(i.textContent=C.offer&&se.auto&&C.state==="build"?I("offerAuto",{s:Math.max(0,Math.ceil(t-Us))}):""),Zv(e),Yv(e),yp(),qv(),Zl()}bv(e),On.update(),Kt.render(yi,Bn),requestAnimationFrame(nu)}var kl=0;function Yv(n){let e=C.state==="wave"&&C.ruhe<=6,t=e&&C.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),Ph(e),!e||nt){kl=0;return}kl-=n,kl<=0&&(kl=t?.7:1.05,We("heart"))}function Zv(n){uv(n);let e=nt?0:n*(C.state==="wave"?cs:1);for(let a of C.ghosts){let o=ti.get(a.id);if(!o)continue;let l=St(a.x,a.y),c=l.x-o.root.position.x,h=l.z-o.root.position.z;c*c+h*h>1e-6&&(o.g.rotation.y=Zn.lerp(o.g.rotation.y,Math.atan2(-h,c),.2)),o.root.position.copy(l),o.phase+=e*3,o.g.position.set(0,o.hover+Math.sin(o.phase)*.07,0),o.anim&&o.anim(o,e,a);let m=qe[a.type].size*2;o.g.scale.x<m&&o.g.scale.setScalar(Math.min(m,o.g.scale.x+n*3));let p=qe[a.type].color,u=a.stun>0?16777215:a.burn>0?16752736:a.slow>0?10481888:p;o.body.material.emissiveIntensity=u!==p?.9:o.body.userData.glow,o.body.material.color.setHex(u),o.body.material.opacity=a.visible?o.baseOpacity:.1+.05*Math.sin(Vt*5+a.id),o.mark.visible=a.mark>0&&a.visible;let g=a.bf?Object.keys(Gt).filter(_=>a.bf[_]>0):[];if(o.aura.visible=g.length>0&&a.visible,o.aura.visible){let _=g[Math.floor(Vt*1.5)%g.length];o.aura.material.color.setHex(Gt[_].color),o.aura.material.opacity=.55+.3*Math.sin(Vt*6+a.id),o.aura.rotation.z+=e*2}if(o.tfg.visible=a.visible&&a.tsh>0,o.tfg.visible){let _=Math.min(1,a.tsh/a.tshMax);o.tfg.scale.x=.68*_,o.tfg.position.x=-.34*(1-_)}if(o.shield&&(o.shield.visible=a.shield>0,o.shield.scale.setScalar(.7+.3*a.shield/a.shieldMax),o.shield.material.opacity=.15+.1*Math.sin(Vt*4)),o.extra&&(o.extra.rotation.z+=e*2),o.bar.visible=a.visible,a.visible){let _=C.towers.some(f=>f.aim===a)||a.lastHit!==void 0&&C.waveTime-a.lastHit<.6;o.bar.position.y=m*1.15+.25,o.bar.quaternion.copy(Bn.quaternion),o.bar.scale.setScalar(_?1.55:1.2);let d=Math.max(0,a.hp/a.max);if(o.fg.scale.x=.68*d,o.fg.position.x=-.34*(1-d),o.fg.material.color.setHex(_?16727406:10133677),o.fg.material.opacity=_?1:.6,o.bg.material.opacity=_?.8:.35,o.sfg){let f=Math.max(0,a.shield/a.shieldMax);o.sbg.visible=o.sfg.visible=f>0,o.sfg.scale.x=.68*f,o.sfg.position.x=-.34*(1-f),o.sfg.material.color.setHex(_?4176127:8362668),o.sfg.material.opacity=_?1:.6,o.sbg.material.opacity=_?.8:.35}}}for(let[a,o]of ti)o.dying>0&&(o.dying-=n,o.g.position.y+=n*2,o.body.material.opacity=Math.max(0,o.dying*1.6),o.bar.visible=!1,o.dying<=0&&(ht.remove(o.root),ti.delete(a)));for(let a of C.towers){let o=fs.get(a.id)||fp(a);o.pop>1&&(o.pop=Math.max(1,o.pop-n*2),o.g.scale.setScalar(o.pop));let l=a.level<Oi&&C.mut>=C.upCost(a);if(o.up.visible=l,l){let c=.5+.5*Math.sin(Vt*3.2+a.id);o.up.material.opacity=.35+.5*c,o.up.scale.setScalar(1+.12*c)}if(a.type==="lampe"&&a.aim&&a.aim.alive){let c=Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x);o.head.rotation.y=Zn.lerp(o.head.rotation.y,c,.25)}else if(a.type==="kette")o.head.rotation.y+=n*.8;else if(a.type==="leuchtturm")a.aim&&a.aim.alive?o.head.rotation.y=Zn.lerp(o.head.rotation.y,Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x),.2):o.head.rotation.y+=n*.9;else if(a.type==="atem"){o.pulse=Math.max(0,o.pulse-n*1.5);let c=1+Math.sin(Vt*1.4)*.08+o.pulse*.25;o.head.userData.orb.scale.setScalar(c),o.head.position.y=Math.sin(Vt*1.4)*.04}else a.type==="nachtlicht"?o.glow.material.opacity=.3+Math.sin(Vt*2+a.id)*.05:a.type==="tagebuch"&&(o.head.rotation.y+=n*.6,o.head.position.y=.55+Math.sin(Vt*1.6+a.id)*.05)}for(let a=Ma.length-1;a>=0;a--){let o=Ma[a];if(o.life-=n,o.life<=0){ht.remove(o.o),o.o.geometry!==jh&&o.o.geometry.dispose(),o.o.material.dispose(),Ma.splice(a,1);continue}o.update(o,o.life/o.max,n)}let t=Gi.userData.items,i=C.state==="build"?1:.25;Gi.material.opacity=Zn.lerp(Gi.material.opacity,.8*i,.05),t.forEach((a,o)=>{a.d=(a.d+n*1.6)%(a.ro.len-1);let l=a.ro.tiles,c=Math.floor(a.d),h=a.d-c,m=l[c],p=l[c+1];Fh.position.copy(St(m[0]+(p[0]-m[0])*h,m[1]+(p[1]-m[1])*h,.05+Math.sin(Vt*4+o)*.04)),Fh.updateMatrix(),Gi.setMatrixAt(o,Fh.matrix)}),Gi.instanceMatrix.needsUpdate=!0,xi.shake>0?(xi.shake-=n,xi.g.rotation.z=Math.sin(Vt*60)*.04*xi.shake,xi.glow.material.color.setHex(16733542)):(xi.g.rotation.z=0,xi.glow.material.color.setHex(16765578)),xi.glow.material.opacity=.35+Math.min(1,C.ruhe/20)*.35;let s=null;if(yt&&Wt){let a=C.canBuild(yt.x,yt.y)&&C.mut>=xt[Wt].cost;if(Fn.visible=!0,Fn.position.copy(St(yt.x,yt.y,.02)),Fn.material.color.setHex(a?8188064:16737911),C.canBuild(yt.x,yt.y)){let o=C.statsFor(Wt,1,null,yt.x,yt.y).range;s=o<50?{x:yt.x,y:yt.y,r:o}:null}}else tt&&tt.clutter?(Fn.visible=!0,Fn.position.copy(St(tt.x,tt.y,.02)),Fn.material.color.setHex(16765562)):Fn.visible=!1;if(tt&&!tt.clutter){let a=C.stats_(tt).range;s=a<50?{x:tt.x,y:tt.y,r:a}:null}Os.visible=!!s,s&&(Os.position.copy(St(s.x,s.y,.03)),Os.scale.setScalar(s.r)),Kt.domElement.style.cursor=Wt?"crosshair":yt&&(C.towerAt(yt.x,yt.y)||C.phoneAt(yt.x,yt.y)||C.tileAt(yt.x,yt.y)===jn)?"pointer":"grab",kv();for(let[a,o]of Ta){if(!C.phones.includes(o.p)){mp(a);continue}let l=.5+.5*Math.sin(Vt*9);o.screen.material.color.setHex(Gt[o.p.kind].color).offsetHSL(0,0,.15*l),o.glow.material.opacity=.4+.5*l,o.ring.material.opacity=.2+.2*l,o.g.position.y=Math.abs(Math.sin(Vt*18))*.03*l}let r=C.light.t>0?Math.min(1,C.light.t*2):0;if(C.weather==="gewitter"&&C.state==="wave"&&!nt&&!cp&&(zl-=n,zl<=0&&(zl=7+Math.random()*9,Ns=.35,setTimeout(()=>We("thunder"),250))),Ns>0&&(Ns-=n,r=Math.max(r,Ns>.2||Ns>.05&&Ns<.12?1.3:0)),kh.intensity=Zn.lerp(kh.intensity,.9+r*1.6,.25),zh.intensity=Zn.lerp(zh.intensity,.6+r*1,.25),Sa){let a=Sa.geometry.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o)-n*9;l<0&&(l+=9),a.setY(o,l)}a.needsUpdate=!0}}window.NL={get game(){return C},startDaily:Ra,unlock:Ht,achScreen:Fp,boardScreen:Jl,get save(){return se},lb:xn,titleScreen:()=>En(),startNight:us,startWave:Yl,setBuild:hs,select:yn,renderer:Kt,scene:yi,camera:Bn,controls:On,frame:()=>nu(performance.now())};var Op=W("build").textContent.includes("__BUILD"),Oh=W("ver").dataset.sha||"",Bp=null,Bh=!1;async function Jv(){if(!(Op||Bh||!Oh||Oh.includes("__"))){Bh=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==Oh&&e.sha!==Bp&&jv(e.sha)}}catch{}finally{Bh=!1}}}function jv(n){if(!C||C.state!=="build"||W("overlay").classList.contains("on"))return;let e=nt;nt=!0,Nt(`<h2>${I("updTitle")}</h2><p>${I("updText")}</p>
    <div class="acts"><button id="updLater">${I("updLater")}</button><button class="primary" id="updNow">${I("updNow")}</button></div>`),W("updNow").onclick=()=>{$l="",Zl(),Pt(),location.reload()},W("updLater").onclick=()=>{Bp=n,Nt(null),nt=e}}function kp(){Op&&(W("build").textContent=I("local"))}kp();En();requestAnimationFrame(nu);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

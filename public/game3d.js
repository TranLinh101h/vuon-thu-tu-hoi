var yd=0,Gh=1,_d=2;var Js=1,Md=2,Gr=3,ws=0,Un=1,gn=2,Ks=0,Vr=1,Vh=2,Wh=3,Xh=4,vd=5;var js=100,bd=101,Sd=102,Ed=103,wd=104,Td=200,Ad=201,Rd=202,Cd=203,qh=204,Yh=205,Pd=206,Id=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,el=0,nl=1,il=2,Ar=3,sl=4,rl=5,ol=6,al=7,Fl=0,zd=1,kd=2,zi=0,Zh=1,$h=2,Jh=3,Kh=4,jh=5,Qh=6,tu=7,Ph="attached",Hd="detached",eu=300,ns=301,Ts=302,$o=303,Jo=304,Rr=1e3,Di=1001,ll=1002,Ke=1003,Ol=1004;var nu=1005;var on=1006,Gd=1007;var Qs=1008;var Bn=1009,iu=1010,su=1011,Wr=1012,Bl=1013,Ei=1014,Rn=1015,wi=1016,zl=1017,kl=1018,tr=1020,ru=35902,ou=35899,au=1021,lu=1022,oi=1023,Fi=1026,ki=1027,Hl=1028,Gl=1029,As=1030,Vl=1031;var Wl=1033,Ko=33776,jo=33777,Qo=33778,ta=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,$l=36196,Jl=37492,Kl=37496,jl=37488,Ql=37489,ea=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,yc=36283,_c=36284,na=36285,Mc=36286;var xo=2300,cl=2301,Qa=2302,Ih=2303,Lh=2400,Dh=2401,Nh=2402;var Vd=3200;var ia=0,Wd=1,is="",$e="srgb",yo="srgb-linear",_o="linear",De="srgb";var tl=7680;var Xd=519,qd=512,Yd=513,Zd=514,cu=515,$d=516,Jd=517,hu=518,uu=519,Kd=35044,sa=35048;var fu="300 es",si=2e3,Cr=2001;function c0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var h0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(h0.Float16Array=Float16Array);function u0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=Mo("canvas");return n.style.display="block",n}var Cf={},Pr=null;function du(...n){let t="THREE."+n.shift();Pr?Pr("log",t,...n):console.log(t,...n)}function Qd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=Qd(n);let t="THREE."+n.shift();if(Pr)Pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=Qd(n);let t="THREE."+n.shift();if(Pr)Pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ni(...n){let t=n.join(" ");t in Cf||(Cf[t]=!0,ae(...n))}function tp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ep={[el]:el,[il]:ol,[sl]:sl,[Ar]:rl,[nl]:nl,[ol]:il,[al]:al,[rl]:Ar},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var th=Math.PI/180,hl=180/Math.PI;function er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function f0(n,t){return(n%t+t)%t}function eh(n,t,e){return(1-e)*n+e*t}function vc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function p0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new L,Pf=new Ne,pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],w=s[2],b=s[5],y=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*m+a*M+l*b,r[6]=o*g+a*v+l*y,r[1]=c*x+h*_+f*w,r[4]=c*m+h*M+f*b,r[7]=c*g+h*v+f*y,r[2]=u*x+d*_+p*w,r[5]=u*m+d*M+p*b,r[8]=u*g+d*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new pe,If=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let n={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yo]:{primaries:t,whitePoint:i,transfer:_o,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:De,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var we=m0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Mo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ts(e[i]/255)*255):e[i]=ts(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var x0=0,rh=new L,Dn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=on,o=Qs,a=oi,l=Bn,c=n.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=er(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=eu;Dn.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,w=(g+1)/2,b=(h+u)/4,y=(f+x)/4,S=(p+m)/4;return M>v&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=y/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=y/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,_0)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ms.crossVectors(i,Vn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ms.crossVectors(i,Vn)),ms.normalize(),ba.crossVectors(Vn,ms),s[0]=ms.x,s[4]=ba.x,s[8]=Vn.x,s[1]=ms.y,s[5]=ba.y,s[9]=Vn.y,s[2]=ms.z,s[6]=ba.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],w=i[15],b=s[0],y=s[4],S=s[8],P=s[12],R=s[1],C=s[5],F=s[9],N=s[13],H=s[2],V=s[6],B=s[10],G=s[14],z=s[3],D=s[7],X=s[11],nt=s[15];return r[0]=o*b+a*R+l*H+c*z,r[4]=o*y+a*C+l*V+c*D,r[8]=o*S+a*F+l*B+c*X,r[12]=o*P+a*N+l*G+c*nt,r[1]=h*b+f*R+u*H+d*z,r[5]=h*y+f*C+u*V+d*D,r[9]=h*S+f*F+u*B+d*X,r[13]=h*P+f*N+u*G+d*nt,r[2]=p*b+x*R+m*H+g*z,r[6]=p*y+x*C+m*V+g*D,r[10]=p*S+x*F+m*B+g*X,r[14]=p*P+x*N+m*G+g*nt,r[3]=_*b+M*R+v*H+w*z,r[7]=_*y+M*C+v*V+w*D,r[11]=_*S+M*F+v*B+w*X,r[15]=_*P+M*N+v*G+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*d-c*u,M=a*d-c*f,v=a*u-l*f,w=o*d-c*h,b=o*u-l*h,y=o*f-a*h;return e*(x*_-m*M+g*v)-i*(p*_-m*w+g*b)+s*(p*M-x*w+g*y)-r*(p*v-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-i*o,M=e*l-s*o,v=e*c-r*o,w=i*l-s*a,b=i*c-r*a,y=s*c-r*l,S=h*x-f*p,P=h*m-u*p,R=h*g-d*p,C=f*m-u*x,F=f*g-d*x,N=u*g-d*m,H=_*N-M*F+v*C+w*R-b*P+y*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return t[0]=(a*N-l*F+c*C)*V,t[1]=(s*F-i*N-r*C)*V,t[2]=(x*y-m*b+g*w)*V,t[3]=(u*b-f*y-d*w)*V,t[4]=(l*R-o*N-c*P)*V,t[5]=(e*N-s*R+r*P)*V,t[6]=(m*v-p*y-g*M)*V,t[7]=(h*y-u*v+d*M)*V,t[8]=(o*F-a*R+c*S)*V,t[9]=(i*R-e*F-r*S)*V,t[10]=(p*b-x*v+g*_)*V,t[11]=(f*v-h*b-d*_)*V,t[12]=(a*P-o*C-l*S)*V,t[13]=(e*C-i*P+s*S)*V,t[14]=(x*M-p*w-m*_)*V,t[15]=(h*w-f*M+u*_)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,x=o*h,m=o*f,g=a*f,_=l*c,M=l*h,v=l*f,w=i.x,b=i.y,y=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(u+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*y,s[9]=(m-_)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,e.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Cr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Cr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new L,xi=new $t,y0=new L(0,0,0),_0=new L(1,1,1),ms=new L,ba=new L,Vn=new L,Df=new $t,Nf=new Ne,qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,Uf=new L,pr=new Ne,$i=new $t,Sa=new L,so=new L,v0=new L,b0=new Ne,Ff=new L(1,0,0),Of=new L(0,1,0),Bf=new L(0,0,1),zf={type:"added"},S0={type:"removed"},mr={type:"childadded",child:null},oh={type:"childremoved",child:null},ah=!0,lh=!0,mn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new qn,i=new Ne,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new pe}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(so,Sa,this.up):$i.lookAt(Sa,so,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),pr.setFromRotationMatrix($i),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),mr.child=t,this.dispatchEvent(mr),mr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};mn.DEFAULT_UP=new L(0,1,0);var fe=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function ch(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=f0(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ch(o,r,t+1/3),this.g=ch(o,r,t),this.b=ch(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return we.workingToColorSpace(wn.copy(this),t),Math.round(ve(wn.r*255,0,255))*65536+Math.round(ve(wn.g*255,0,255))*256+Math.round(ve(wn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=$e){we.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ks),yi.s===0&&(yi.h=ks.h),ks.s===0&&(ks.h=yi.h);let i=eh(yi.h,ks.h,e),s=eh(yi.s,ks.s,e),r=eh(yi.l,ks.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new qt;qt.NAMES=np;var bo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new L,Ji=new L,hh=new L,Ki=new L,gr=new L,xr=new L,kf=new L,uh=new L,fh=new L,dh=new L,ph=new Te,mh=new Te,gh=new Te,So=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),Ji.subVectors(i,e),hh.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Ji),l=_i.dot(hh),c=Ji.dot(Ji),h=Ji.dot(hh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,i),gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),Ji.subVectors(t,e),_i.cross(Ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),_i.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),xr.subVectors(r,i),uh.subVectors(t,i);let l=gr.dot(uh),c=xr.dot(uh);if(l<=0&&c<=0)return e.copy(i);fh.subVectors(t,s);let h=gr.dot(fh),f=xr.dot(fh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(gr,o);dh.subVectors(t,r);let d=gr.dot(dh),p=xr.dot(dh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(xr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return kf.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(kf,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ro),wa.subVectors(this.max,ro),yr.subVectors(t.a,ro),_r.subVectors(t.b,ro),Mr.subVectors(t.c,ro),!xh(w0,yr,_r,Mr,wa)))return!1;gs.subVectors(_r,yr),xs.subVectors(Mr,_r),Hs.subVectors(yr,Mr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Hs.z,Hs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Hs.z,0,-Hs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Hs.y,Hs.x,0];return xh(e,yr,_r,Mr,wa)?(Ta.crossVectors(gs,xs),e=[Ta.x,Ta.y,Ta.z],xh(e,yr,_r,Mr,wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,Ea=new Yn,yr=new L,_r=new L,Mr=new L,gs=new L,xs=new L,Hs=new L,ro=new L,wa=new L,Ta=new L,Gs=new L,w0=[1,0,0,0,1,0,0,0,1];function xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),h=i.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rn=new L,Aa=new vt,T0=0,ke=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kd,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?pu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):p0(t,this.array)}};var Nr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ur=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},A0=new Yn,oo=new L,yh=new L,Zn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(yh)),this.expandByPoint(oo.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,ii=new $t,_h=new mn,vr=new L,Wn=new Yn,ao=new Yn,Ii=new L,Ra=new L,Ca=new L,Pe=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,Wn.min),Ca.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ra.addVectors(Wn.min,ao.min),Ca.addVectors(Wn.max,ao.max),Wn.expandByPoint(Ra),Wn.expandByPoint(Ca)):(Wn.expandByPoint(ao.min),Wn.expandByPoint(ao.max))}Wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(t,c),Ii.add(vr)),s=Math.max(s,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;let h=new L,f=new L,u=new L,d=new vt,p=new vt,x=new vt,m=new L,g=new L;function _(P,R,C){c[P]=c[R]=c[C]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(F),a[P].add(m),a[R].add(m),a[C].add(m),l[P].add(g),l[R].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){let C=M[P],F=C.start,N=C.count;for(let H=F,V=Math.min(t.count,F+N);H<V;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new L,w=new L,b=new L,y=new L;function S(P){b.fromBufferAttribute(s,P),y.copy(b);let R=a[P];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),w.crossVectors(y,R);let F=w.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new ke(u,h,f)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mh=new L,C0=new L,P0=new pe,Ln=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mh.subVectors(i,e).cross(C0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P0.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,Bi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Vr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new L,vh=new L,Pa=new L,Ia=new L,Xs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vh.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=Ia.dot(this.direction),l=-Ia.dot(Pa),c=Ia.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vh).addScaledVector(Pa,u),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,_=i.y-o.y,M=i.z-o.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,S,P,R,C,F,N,H,V,B,G,z;if(v>=w&&v>=b?(P=l,F=f,V=p,z=g,l>=0?(y=c,S=h,R=u,C=d,N=x,H=m,B=_,G=M):(y=h,S=c,R=d,C=u,N=m,H=x,B=M,G=_)):w>=b?(P=c,F=u,V=x,z=_,c>=0?(y=h,S=l,R=d,C=f,N=m,H=p,B=M,G=g):(y=l,S=h,R=f,C=d,N=p,H=m,B=g,G=M)):(P=h,F=d,V=m,z=M,h>=0?(y=l,S=c,R=f,C=u,N=p,H=x,B=g,G=_):(y=c,S=l,R=u,C=f,N=x,H=p,B=_,G=g)),P===0)return null;let D=y/P,X=S/P,nt=1/P,pt=R-D*F,it=C-X*F,Z=N-D*V,at=H-X*V,bt=B-D*z,Dt=G-X*z,At=bt*at-Dt*Z,Rt=pt*Dt-it*bt,le=Z*it-at*pt;if(s){if(At<0||Rt<0||le<0)return null}else if((At<0||Rt<0||le<0)&&(At>0||Rt>0||le>0))return null;let Ht=At+Rt+le;if(Ht===0)return null;let te=nt*(At*F+Rt*V+le*z);return(Ht>0?te<0:te>0)?null:this.at(te/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hf=new $t,Vs=new Xs,La=new Zn,Gf=new L,Da=new L,Na=new L,Ua=new L,Vf=new L,Wf=new L,Xf=new L,Fa=new vt,Oa=new vt,Ba=new vt,bh=new Te,za=new Te,qf=new L,ka=new L,wt=class extends mn{constructor(t=new Pe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){za.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(bh.fromBufferAttribute(o[c],e),a?za.addScaledVector(bh,f):za.addScaledVector(bh.sub(i),f))}i.add(za)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(La.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(La,Gf)===null||Vs.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Hf),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=Ha(this,g,t,i,c,h,f,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Ha(this,o,t,i,c,h,f,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=v,y=v+1,S=v+2;s=Ha(this,g,t,i,c,h,f,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;s=Ha(this,o,t,i,c,h,f,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function L0(n,t,e,i,s,r,o,a){let l;if(t.side===Un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ws,a),l===null)return null;ka.copy(a),ka.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:n}}function Ha(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Da),n.getVertexAttribute("position",l,Na),n.getVertexAttribute("position",c,Ua);let h=L0(n,t,e,i,Da,Na,Ua,qf);if(h){let f=new L;So.getBarycoord(qf,Da,Na,Ua,f),s&&(n.getVertexAttribute("uv",a,Fa),n.getVertexAttribute("uv",l,Oa),n.getVertexAttribute("uv",c,Ba),h.uv=new vt().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),r&&(n.getVertexAttribute("uv1",a,Fa),n.getVertexAttribute("uv1",l,Oa),n.getVertexAttribute("uv1",c,Ba),h.uv1=new vt().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),o&&(n.getVertexAttribute("normal",a,Vf),n.getVertexAttribute("normal",l,Wf),n.getVertexAttribute("normal",c,Xf),h.normal=new L().addScaledVector(Vf,f.x).addScaledVector(Wf,f.y).addScaledVector(Xf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};So.getNormal(Da,Na,Ua,u.normal),h.face=u,h.barycoord=f}return h}var lo=new Te,Yf=new Te,Zf=new Te,$f=new Te,co=new Te,Ga=new L,Sh=new Zn,Jf=new $t,Eh=new Xs,Eo=class extends wt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ga),this.boundingSphere.expandByPoint(Ga)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sh.copy(this.boundingSphere),Sh.applyMatrix4(s),t.ray.intersectsSphere(Sh)!==!1&&(Jf.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(Jf),!(this.boundingBox!==null&&Eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(co.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,co),i.x=co.x,i.y=co.y,i.z=co.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Yf.fromBufferAttribute(s.attributes.skinIndex,t),Zf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(lo.copy(e),e.set(0,0,0,0)):(lo.set(e.x,e.y,e.z,1),e.set(0,0,0)),lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zf.getComponent(r);if(o!==0){let a=Yf.getComponent(r);$f.copy(lo).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector($f,o)}}return e.isVector4&&(e.w=lo.w),e.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Dn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ke,h=Ke,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kf=new $t,D0=new $t,wo=class n{constructor(t=[],e=[]){this.uuid=er(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:D0;Kf.multiplyMatrices(a,e[r]),Kf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new vi(e,t,t,oi,Rn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(ae("Skeleton: No bone found with UUID:",r),o=new Fr),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ms=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new $t,jf=new $t,Va=[],Qf=new Yn,N0=new $t,ho=new wt,uo=new Zn,Le=class extends wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),Qf.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),uo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),jf.multiplyMatrices(i,br),ho.matrixWorld=jf,ho.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Hl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new Zn,U0=new vt(.5,.5),Wa=new L,ri=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-_).normalize(),s[1].setComponents(c+o,d+h,g+p,w+_).normalize(),s[2].setComponents(c+a,d+f,g+x,w+M).normalize(),s[3].setComponents(c-a,d-f,g-x,w-M).normalize(),i)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,g-m,w-v).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-v).normalize(),e===si)s[5].setComponents(c+l,d+u,g+m,w+v).normalize();else if(e===Cr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=U0.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wa.x=s.normal.x>0?t.max.x:t.min.x,Wa.y=s.normal.y>0?t.max.y:t.min.y,Wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new $t,pl=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ri),i[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Or=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ml=new L,gl=new L,ed=new $t,fo=new Xs,Xa=new Zn,wh=new L,nd=new L,To=class extends mn{constructor(t=new Pe,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ml.fromBufferAttribute(e,s-1),gl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new ue(i,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,t.ray.intersectsSphere(Xa)===!1)return;ed.copy(s).invert(),fo.copy(t.ray).applyMatrix4(ed);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),M=qa(this,t,fo,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=qa(this,t,fo,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=qa(this,t,fo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=qa(this,t,fo,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ml.fromBufferAttribute(a,s),gl.fromBufferAttribute(a,r),e.distanceSqToSegment(ml,gl,wh,nd)>i)return;wh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wh);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ao=class extends Dn{constructor(t=[],e=ns,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends Dn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends Dn{constructor(t,e,i=Ei,s,r,o,a=Ke,l=Ke,c,h=Fi,f=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends es{constructor(t,e=Ei,i=ns,s,r,o=Ke,a=Ke,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qe=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function p(x,m,g,_,M,v,w,b,y,S,P){let R=v/y,C=w/S,F=v/2,N=w/2,H=b/2,V=y+1,B=S+1,G=0,z=0,D=new L;for(let X=0;X<B;X++){let nt=X*C-N;for(let pt=0;pt<V;pt++){let it=pt*R-F;D[x]=it*_,D[m]=nt*M,D[g]=H,c.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[g]=b>0?1:-1,h.push(D.x,D.y,D.z),f.push(pt/y),f.push(1-X/S),G+=1}}for(let X=0;X<S;X++)for(let nt=0;nt<y;nt++){let pt=u+nt+V*X,it=u+nt+V*(X+1),Z=u+(nt+1)+V*(X+1),at=u+(nt+1)+V*X;l.push(pt,it,at),l.push(it,Z,at),z+=6}a.addGroup(d,z,P),d+=z,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tn=class n extends Pe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=i*2+r,x=s+1,m=new L,g=new L;for(let _=0;_<=p;_++){let M=0,v=0,w=0,b=0;if(_<=i){let P=_/i,R=P*Math.PI/2;v=-h-t*Math.cos(R),w=t*Math.sin(R),b=-t*Math.cos(R),M=P*f}else if(_<=i+r){let P=(_-i)/r;v=-h+P*e,w=t,b=0,M=f+P*u}else{let P=(_-i-r)/i,R=P*Math.PI/2;v=h+t*Math.sin(R),w=t*Math.cos(R),b=t*Math.sin(R),M=f+u+P*f}let y=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let P=0;P<=s;P++){let R=P/s,C=R*Math.PI*2,F=Math.sin(C),N=Math.cos(C);g.x=-w*N,g.y=v,g.z=w*F,a.push(g.x,g.y,g.z),m.set(-w*N,b,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,y)}if(_>0){let P=(_-1)*x;for(let R=0;R<s;R++){let C=P+R,F=P+R+1,N=_*x+R,H=_*x+R+1;o.push(C,F,N),o.push(F,H,N)}}}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bi=class n extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=i/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function _(){let v=new L,w=new L,b=0,y=(e-t)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,C=R*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,H=N*l+a,V=Math.sin(H),B=Math.cos(H);w.x=C*V,w.y=-R*i+m,w.z=C*B,f.push(w.x,w.y,w.z),v.set(V,y,B).normalize(),u.push(v.x,v.y,v.z),d.push(N,1-R),P.push(p++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=x[P][S],C=x[P+1][S],F=x[P+1][S+1],N=x[P][S+1];(t>0||P!==0)&&(h.push(R,C,N),b+=3),(e>0||P!==r-1)&&(h.push(C,F,N),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let w=p,b=new vt,y=new L,S=0,P=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let C=p;for(let F=0;F<=s;F++){let H=F/s*l+a,V=Math.cos(H),B=Math.sin(H);y.x=P*B,y.y=m*R,y.z=P*V,f.push(y.x,y.y,y.z),u.push(0,R,0),b.x=V*.5+.5,b.y=B*.5*R+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){let N=w+F,H=C+F;v===!0?h.push(H,H+1,N):h.push(H+1,H,N),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ae=class n extends be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,v=new L,w=new L;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],w),l(M,v,w,_)}function l(_,M,v,w){let b=w+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let P=_.clone().lerp(v,S/b),R=M.clone().lerp(v,S/b),C=b-S;for(let F=0;F<=C;F++)F===0&&S===b?y[S][F]=P:y[S][F]=P.clone().lerp(R,F/C)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let R=Math.floor(P/2);P%2===0?(u(y[S][R+1]),u(y[S+1][R]),u(y[S][R])):(u(y[S][R+1]),u(y[S+1][R+1]),u(y[S+1][R]))}}function c(_){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],w=o[_+4],b=Math.max(M,v,w),y=Math.min(M,v,w);b>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new L,M=new L,v=new L,w=new L,b=new vt,y=new vt,S=new vt;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),b.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(_).add(M).add(v).divideScalar(3);let C=m(w);x(b,R+0,_,C),x(y,R+2,M,C),x(S,R+4,v,C)}}function x(_,M,v,w){w<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new $t;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends Br{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var id=new L,sd=new L,Th=new mu,Ah=new mu,Rh=new mu,zr=class extends Jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Th.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Ah.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Rh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ah.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Rh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Th.calc(l),Ah.calc(l),Rh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function F0(n,t){let e=1-n;return e*e*t}function O0(n,t){return 2*(1-n)*n*t}function B0(n,t){return n*n*t}function mo(n,t,e,i){return F0(n,t)+O0(n,e)+B0(n,i)}function z0(n,t){let e=1-n;return e*e*e*t}function k0(n,t){let e=1-n;return 3*e*e*n*t}function H0(n,t){return 3*(1-n)*n*n*t}function G0(n,t){return n*n*n*t}function go(n,t,e,i,s){return z0(n,t)+k0(n,e)+H0(n,i)+G0(n,s)}var Io=class extends Jn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends Jn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y),go(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Jn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Jn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Jn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Jn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y),mo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(rd(a,l.x,c.x,h.x,f.x),rd(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:zr,CubicBezierCurve:Io,CubicBezierCurve3:yl,EllipseCurve:Br,LineCurve:Lo,LineCurve3:_l,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Uo}),vl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fo=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Lo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Do(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Io(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Uo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Br(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nn=class extends Fo{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}};function V0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ip(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Z0(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Oo(r,o,e,a,l,c,0),o}function ip(n,t,e,i,s){let r;if(s===rg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=od(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=od(o/i|0,n[o],n[o+1],r);return r&&kr(r,r.next)&&(zo(r),r=r.next),r}function qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(kr(e,e.next)||Je(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Oo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Q0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?X0(n,i,s,r):W0(n)){t.push(l.i,n.i,c.i),zo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=q0(qs(n),t),Oo(n,t,e,i,s,r,2)):o===2&&Y0(n,t,e,i,s,r):Oo(qs(n),t,e,i,s,r,1);break}}}function W0(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&po(s,a,r,l,o,c,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),g=Uh(d,p,t,e,i),_=Uh(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,f,c,u,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&po(a,h,l,f,c,u,v.x,v.y)&&Je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,f,c,u,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&po(a,h,l,f,c,u,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function q0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!kr(i,s)&&rp(i,e,e.next,s)&&Bo(i,s)&&Bo(s,i)&&(t.push(i.i,e.i,s.i),zo(e),zo(e.next),e=n=s),e=e.next}while(e!==n);return qs(e)}function Y0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let l=op(o,a);o=qs(o,o.next),l=qs(l,l.next),Oo(o,t,e,i,s,r,0),Oo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Z0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ip(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort($0);for(let r=0;r<s.length;r++)e=J0(s[r],e);return e}function $0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function J0(n,t){let e=K0(n,t);if(!e)return t;let i=op(e,n);return qs(i,i.next),qs(e,e.next)}function K0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(kr(n,e))return e;do{if(kr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Bo(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&j0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function j0(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function Q0(n,t,e,i){let s=n;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Uh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function eg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function po(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&sp(n,t,e,i,s,r,o,a)}function ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ig(n,t)&&(Bo(n,t)&&Bo(t,n)&&sg(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||kr(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function kr(n,t){return n.x===t.x&&n.y===t.y}function rp(n,t,e,i){let s=Za(Je(n,t,e)),r=Za(Je(n,t,i)),o=Za(Je(e,i,n)),a=Za(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&Ya(n,e,t)||r===0&&Ya(n,i,t)||o===0&&Ya(e,n,i)||a===0&&Ya(e,t,i))}function Ya(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Za(n){return n>0?1:n<0?-1:0}function ig(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Bo(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function op(n,t){let e=Fh(n.i,n.x,n.y),i=Fh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function od(n,t,e,i){let s=Fh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Oh=class{static triangulate(t,e,i=2){return V0(t,e,i)}},Ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ad(t),ld(i,t);let o=t.length;e.forEach(ad);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ld(i,e[l]);let a=Oh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ld(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Si=class n extends Pe{constructor(t=new Nn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:og,M,v=!1,w,b,y,S;if(g){M=g.getSpacedPoints(h),v=!0,u=!1;let dt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,dt),b=new L,y=new L,S=new L}u||(m=0,d=0,p=0,x=0);let P=a.extractPoints(c),R=P.shape,C=P.holes;!Ui.isClockWise(R)&&(R=R.reverse());for(let dt=0,gt=C.length;dt<gt;dt++){let q=C[dt];Ui.isClockWise(q)&&(C[dt]=q.reverse())}function N(dt){let q=10000000000000001e-36,ht=dt[0];for(let Q=1;Q<=dt.length;Q++){let yt=Q%dt.length,ft=dt[yt],Et=ft.x-ht.x,Lt=ft.y-ht.y,kt=Et*Et+Lt*Lt,O=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(ht.x),Math.abs(ht.y)),ie=q*O*O;if(kt<=ie){dt.splice(yt,1),Q--;continue}ht=ft}}N(R),C.forEach(N);let H=C.length,V=R;for(let dt=0;dt<H;dt++){let gt=C[dt];R=R.concat(gt)}function B(dt,gt,q){return gt||he("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(gt,q)}let G=R.length;function z(dt,gt,q){let ht,Q,yt,ft=dt.x-gt.x,Et=dt.y-gt.y,Lt=q.x-dt.x,kt=q.y-dt.y,O=ft*ft+Et*Et,ie=ft*kt-Et*Lt;if(Math.abs(ie)>Number.EPSILON){let Kt=Math.sqrt(O),Yt=Math.sqrt(Lt*Lt+kt*kt),St=gt.x-Et/Kt,Se=gt.y+ft/Kt,Jt=q.x-kt/Yt,se=q.y+Lt/Yt,I=((Jt-St)*kt-(se-Se)*Lt)/(ft*kt-Et*Lt);ht=St+ft*I-dt.x,Q=Se+Et*I-dt.y;let T=ht*ht+Q*Q;if(T<=2)return new vt(ht,Q);yt=Math.sqrt(T/2)}else{let Kt=!1;ft>Number.EPSILON?Lt>Number.EPSILON&&(Kt=!0):ft<-Number.EPSILON?Lt<-Number.EPSILON&&(Kt=!0):Math.sign(Et)===Math.sign(kt)&&(Kt=!0),Kt?(ht=-Et,Q=ft,yt=Math.sqrt(O)):(ht=ft,Q=Et,yt=Math.sqrt(O/2))}return new vt(ht/yt,Q/yt)}let D=[];for(let dt=0,gt=V.length,q=gt-1,ht=dt+1;dt<gt;dt++,q++,ht++)q===gt&&(q=0),ht===gt&&(ht=0),D[dt]=z(V[dt],V[q],V[ht]);let X=[],nt,pt=D.concat();for(let dt=0,gt=H;dt<gt;dt++){let q=C[dt];nt=[];for(let ht=0,Q=q.length,yt=Q-1,ft=ht+1;ht<Q;ht++,yt++,ft++)yt===Q&&(yt=0),ft===Q&&(ft=0),nt[ht]=z(q[ht],q[yt],q[ft]);X.push(nt),pt=pt.concat(nt)}let it;if(m===0)it=Ui.triangulateShape(V,C);else{let dt=[],gt=[];for(let q=0;q<m;q++){let ht=q/m,Q=d*Math.cos(ht*Math.PI/2),yt=p*Math.sin(ht*Math.PI/2)+x;for(let ft=0,Et=V.length;ft<Et;ft++){let Lt=B(V[ft],D[ft],yt);Rt(Lt.x,Lt.y,-Q),ht===0&&dt.push(Lt)}for(let ft=0,Et=H;ft<Et;ft++){let Lt=C[ft];nt=X[ft];let kt=[];for(let O=0,ie=Lt.length;O<ie;O++){let Kt=B(Lt[O],nt[O],yt);Rt(Kt.x,Kt.y,-Q),ht===0&&kt.push(Kt)}ht===0&&gt.push(kt)}}it=Ui.triangulateShape(dt,gt)}let Z=it.length,at=p+x;for(let dt=0;dt<G;dt++){let gt=u?B(R[dt],pt[dt],at):R[dt];v?(y.copy(w.normals[0]).multiplyScalar(gt.x),b.copy(w.binormals[0]).multiplyScalar(gt.y),S.copy(M[0]).add(y).add(b),Rt(S.x,S.y,S.z)):Rt(gt.x,gt.y,0)}for(let dt=1;dt<=h;dt++)for(let gt=0;gt<G;gt++){let q=u?B(R[gt],pt[gt],at):R[gt];v?(y.copy(w.normals[dt]).multiplyScalar(q.x),b.copy(w.binormals[dt]).multiplyScalar(q.y),S.copy(M[dt]).add(y).add(b),Rt(S.x,S.y,S.z)):Rt(q.x,q.y,f/h*dt)}for(let dt=m-1;dt>=0;dt--){let gt=dt/m,q=d*Math.cos(gt*Math.PI/2),ht=p*Math.sin(gt*Math.PI/2)+x;for(let Q=0,yt=V.length;Q<yt;Q++){let ft=B(V[Q],D[Q],ht);Rt(ft.x,ft.y,f+q)}for(let Q=0,yt=C.length;Q<yt;Q++){let ft=C[Q];nt=X[Q];for(let Et=0,Lt=ft.length;Et<Lt;Et++){let kt=B(ft[Et],nt[Et],ht);v?Rt(kt.x,kt.y+M[h-1].y,M[h-1].x+q):Rt(kt.x,kt.y,f+q)}}}bt(),Dt();function bt(){let dt=s.length/3;if(u){let gt=0,q=G*gt;for(let ht=0;ht<Z;ht++){let Q=it[ht];le(Q[2]+q,Q[1]+q,Q[0]+q)}gt=h+m*2,q=G*gt;for(let ht=0;ht<Z;ht++){let Q=it[ht];le(Q[0]+q,Q[1]+q,Q[2]+q)}}else{for(let gt=0;gt<Z;gt++){let q=it[gt];le(q[2],q[1],q[0])}for(let gt=0;gt<Z;gt++){let q=it[gt];le(q[0]+G*h,q[1]+G*h,q[2]+G*h)}}i.addGroup(dt,s.length/3-dt,0)}function Dt(){let dt=s.length/3,gt=0;At(V,gt),gt+=V.length;for(let q=0,ht=C.length;q<ht;q++){let Q=C[q];At(Q,gt),gt+=Q.length}i.addGroup(dt,s.length/3-dt,1)}function At(dt,gt){let q=dt.length;for(;--q>=0;){let ht=q,Q=q-1;Q<0&&(Q=dt.length-1);for(let yt=0,ft=h+m*2;yt<ft;yt++){let Et=G*yt,Lt=G*(yt+1),kt=gt+ht+Et,O=gt+Q+Et,ie=gt+Q+Lt,Kt=gt+ht+Lt;Ht(kt,O,ie,Kt)}}}function Rt(dt,gt,q){l.push(dt),l.push(gt),l.push(q)}function le(dt,gt,q){te(dt),te(gt),te(q);let ht=s.length/3,Q=_.generateTopUV(i,s,ht-3,ht-2,ht-1);ce(Q[0]),ce(Q[1]),ce(Q[2])}function Ht(dt,gt,q,ht){te(dt),te(gt),te(ht),te(gt),te(q),te(ht);let Q=s.length/3,yt=_.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);ce(yt[0]),ce(yt[1]),ce(yt[3]),ce(yt[1]),ce(yt[2]),ce(yt[3])}function te(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function ce(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ag(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ml[s.type]().fromJSON(s)),new n(i,t.options)}},og={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-f),new vt(u,1-p),new vt(x,1-g)]:[new vt(a,1-l),new vt(h,1-f),new vt(d,1-p),new vt(m,1-g)]}};function ag(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ko=class n extends Po{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var yn=class n extends Po{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},nn=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let M=0;M<c;M++){let v=M*f-r;p.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;d.push(M,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ys=class n extends Pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new L,p=new vt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,w=_+i+2,b=_+1;a.push(M,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class n extends Pe{constructor(t=new Nn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ui.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Ui.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+f,v=_[1]+f,w=_[2]+f;i.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function lg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var me=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=o+M*a,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;f.x=-b*Math.cos(R),f.y=w,f.z=b*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(P+y,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],w=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&d.push(M,v,b),(g!==i-1||l<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ge=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Go=class n extends Pe{constructor(t=new No(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new vt,h=new L,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){h=t.getPointAt(M/e,h);let v=o.normals[M],w=o.binormals[M];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*v.x+S*w.x,l.y=P*v.y+S*w.y,l.z=P*v.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),y=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(w,b,S),p.push(b,y,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cd(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let s in i)t[s]=i[s]}return t}function cd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var ap={clone:nr,merge:Cn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vs=class extends Bi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Kn=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $a(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-i;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*i-e;break;case Nh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[c+w]+M*o[l+w]+v*o[f+w];return r}},wl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Tl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends bs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*u+p*2,_=f[g],M=f[g+1],v=t*u+p*2,w=h[v],b=h[v+1],y=dg(i,e,_,w,s);r[p]=lp(y,x,M,b,m)}return r}};function lp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function fg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function dg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=lp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=fg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$a(t.settings)&&(i.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$a(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$a(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ud(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=cl;var Ss=class extends jn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=xo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends jn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=xo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xo=class extends Wo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new $t,fd=new L,dd=new L,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new L,Ka=new Ne,Li=new L,qo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ja,Ka,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new L,pd=new vt,md=new vt,pn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(th*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yo=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Nl{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Er=-90,wr=1,Hr=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Er,wr,t,e);s.layers=this.layers,this.add(s);let r=new pn(Er,wr,t,e);r.layers=this.layers,this.add(r);let o=new pn(Er,wr,t,e);o.layers=this.layers,this.add(o);let a=new pn(Er,wr,t,e);a.layers=this.layers,this.add(a);let l=new pn(Er,wr,t,e);l.layers=this.layers,this.add(l);let c=new pn(Er,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ul=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",pg=new RegExp("["+xu+"]","g"),yu="[^"+xu+"]",mg="[^"+xu.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",yu),xg=/(WCOD+)?/.source.replace("WCOD",mg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Mg=new RegExp("^"+gg+xg+yg+_g+"$"),vg=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],zh=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(i)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=zh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var gd=new $t,$s=class{constructor(t,e,i=0,s=1/0){this.ray=new Xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,i=[]){return kh(t,this,i,e),i.sort(xd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,i,e);return i.sort(xd),i}};function xd(n,t){return n.distance-t.distance}function kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],t,e,!0)}}var Hh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function _u(n,t,e,i){let s=bg(i);switch(e){case au:return n*t;case Hl:return n*t/s.components*s.byteLength;case Gl:return n*t/s.components*s.byteLength;case As:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case lu:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case Ko:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Jl:case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case ea:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case na:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case Bn:case iu:return{byteLength:1,components:1};case Wr:case su:case wi:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case Ei:case Bl:case Rn:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ip(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pg(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,J1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Ig,alphahash_pars_fragment:Lg,alphamap_fragment:Dg,alphamap_pars_fragment:Ng,alphatest_fragment:Ug,alphatest_pars_fragment:Fg,aomap_fragment:Og,aomap_pars_fragment:Bg,batching_pars_vertex:zg,batching_vertex:kg,begin_vertex:Hg,beginnormal_vertex:Gg,bsdfs:Vg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:$g,color_fragment:Jg,color_pars_fragment:Kg,color_pars_vertex:jg,color_vertex:Qg,common:tx,defaultnormal_vertex:ex,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:bx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:yx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:Mx,lights_pars_begin:vx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ex,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Ix,lightprobes_pars_fragment:Lx,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:Ox,map_pars_fragment:Bx,map_particle_fragment:zx,map_particle_pars_fragment:kx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Vx,morphcolor_vertex:Wx,morphnormal_vertex:Xx,morphtarget_pars_vertex:qx,morphtarget_vertex:Yx,normal_fragment_begin:Zx,normal_fragment_maps:$x,normal_pars_fragment:Jx,normal_pars_vertex:Kx,normal_vertex:jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:o1,project_vertex:a1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:x1,skinning_vertex:y1,skinnormal_vertex:_1,specularmap_fragment:M1,specularmap_pars_fragment:v1,tonemapping_fragment:b1,tonemapping_pars_fragment:S1,transmission_fragment:E1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:R1,worldpos_vertex:C1,background_vert:P1,background_frag:I1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:U1,depth_vert:F1,depth_frag:O1,distance_vert:B1,distance_frag:z1,equirect_vert:k1,equirect_frag:H1,linedashed_vert:G1,linedashed_frag:V1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:Z1,meshmatcap_frag:$1,meshnormal_vert:J1,meshnormal_frag:K1,meshphong_vert:j1,meshphong_frag:Q1,meshphysical_vert:ty,meshphysical_frag:ey,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:oy,shadow_frag:ay,sprite_vert:ly,sprite_frag:cy},aa=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Ks});r.uniforms.tEquirect.value=e;let o=new wt(s,r),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=on),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new wt(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ns||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(n,t,e){return new aa(n,{minFilter:Qs,generateMipmaps:t,type:wi,colorSpace:yo,depthBuffer:e})}function qr(n,t,e){return new An({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Un,blending:Ks,depthTest:!1,depthWrite:!1})}function hp(n){return qr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(n){return qr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hy=256,fp=256,uy=512,bu=class{constructor(t){this._cubeMapGenerator=new Ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(vc(6/r),16),hy),a=Math.min(2*o,fp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=wc(o,!1,!1),i.texture.minFilter=on);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===Ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vc(s),fp),uy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fy(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Gi={basic:{uniforms:Cn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Cn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Cn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Cn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Cn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Cn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Cn([Wt.points,Wt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Cn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Cn([Wt.common,Wt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Cn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Cn([Wt.sprite,Wt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Cn([Wt.common,Wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Cn([Wt.lights,Wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Gi.physical={uniforms:Cn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var bc={r:0,b:0,g:0},dy=new $t,Lp=new pe;Lp.set(-1,0,0,0,1,0,0,0,1);function py(n,t,e,i,s,r){let o=new qt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let y=b.mapping;(y===ns||y===Ts||y===$o||y===Jo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new bu(n)),y.renderTarget=p.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let b=!1,y=x(w);y===null?M(o,a):y&&y.isColor&&(M(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new wt(new Qe(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:nr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=we.getTransfer(y.colorSpace)!==De,(h!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new wt(new nn(2,2),new An({name:"BackgroundMaterial",uniforms:nr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(y.colorSpace)!==De,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(bc,gu(n)),e.buffers.color.setClear(bc.r,bc.g,bc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:_,dispose:v}}function my(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,F,N,H,V){let B=!1,G=f(C,H,N,F);r!==G&&(r=G,c(r.object)),B=d(C,H,N,V),B&&p(C,H,N,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(C,F,N,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,F,N,H){let V=H.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let G=C.isInstancedMesh===!0?C.id:0,z=B[G];z===void 0&&(z={},B[G]=z);let D=z[N.id];D===void 0&&(D={},z[N.id]=D);let X=D[V];return X===void 0&&(X=u(l()),D[V]=X),X}function u(C){let F=[],N=[],H=[];for(let V=0;V<e;V++)F[V]=0,N[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:H,object:C,attributes:{},index:null}}function d(C,F,N,H){let V=r.attributes,B=F.attributes,G=0,z=N.getAttributes();for(let D in z)if(z[D].location>=0){let nt=V[D],pt=B[D];if(pt===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor)),nt===void 0||nt.attribute!==pt||pt&&nt.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function p(C,F,N,H){let V={},B=F.attributes,G=0,z=N.getAttributes();for(let D in z)if(z[D].location>=0){let nt=B[D];nt===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));let pt={};pt.attribute=nt,nt&&nt.data&&(pt.data=nt.data),V[D]=pt,G++}r.attributes=V,r.attributesNum=G,r.index=H}function x(){let C=r.newAttributes;for(let F=0,N=C.length;F<N;F++)C[F]=0}function m(C){g(C,0)}function g(C,F){let N=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;N[C]=1,H[C]===0&&(n.enableVertexAttribArray(C),H[C]=1),V[C]!==F&&(n.vertexAttribDivisor(C,F),V[C]=F)}function _(){let C=r.newAttributes,F=r.enabledAttributes;for(let N=0,H=F.length;N<H;N++)F[N]!==C[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function M(C,F,N,H,V,B,G){G===!0?n.vertexAttribIPointer(C,F,N,V,B):n.vertexAttribPointer(C,F,N,H,V,B)}function v(C,F,N,H){x();let V=H.attributes,B=N.getAttributes(),G=F.defaultAttributeValues;for(let z in B){let D=B[z];if(D.location>=0){let X=V[z];if(X===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let nt=X.normalized,pt=X.itemSize,it=t.get(X);if(it===void 0)continue;let Z=it.buffer,at=it.type,bt=it.bytesPerElement,Dt=at===n.INT||at===n.UNSIGNED_INT||X.gpuType===Bl;if(X.isInterleavedBufferAttribute){let At=X.data,Rt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,le=X.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ht=0;Ht<D.locationSize;Ht++)g(D.location+Ht,At.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ht=0;Ht<D.locationSize;Ht++)m(D.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ht=0;Ht<D.locationSize;Ht++)M(D.location+Ht,pt/D.locationSize,at,nt,Rt*bt,(le+pt/D.locationSize*Ht)*bt,Dt)}else{if(X.isInstancedBufferAttribute){for(let At=0;At<D.locationSize;At++)g(D.location+At,X.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let At=0;At<D.locationSize;At++)m(D.location+At);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let At=0;At<D.locationSize;At++)M(D.location+At,pt/D.locationSize,at,nt,pt*bt,pt/D.locationSize*At*bt,Dt)}}else if(G!==void 0){let nt=G[z];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(D.location,nt);break;case 3:n.vertexAttrib3fv(D.location,nt);break;case 4:n.vertexAttrib4fv(D.location,nt);break;default:n.vertexAttrib1fv(D.location,nt)}}}}_()}function w(){P();for(let C in i){let F=i[C];for(let N in F){let H=F[N];for(let V in H){let B=H[V];for(let G in B)h(B[G].object),delete B[G];delete H[V]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let F=i[C.id];for(let N in F){let H=F[N];for(let V in H){let B=H[V];for(let G in B)h(B[G].object),delete B[G];delete H[V]}}delete i[C.id]}function y(C){for(let F in i){let N=i[F];for(let H in N){let V=N[H];if(V[C.id]===void 0)continue;let B=V[C.id];for(let G in B)h(B[G].object),delete B[G];delete V[C.id]}}}function S(C){for(let F in i){let N=i[F],H=C.isInstancedMesh===!0?C.id:0,V=N[H];if(V!==void 0){for(let B in V){let G=V[B];for(let z in G)h(G[z].object),delete G[z];delete V[B]}delete N[H],Object.keys(N).length===0&&delete i[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function gy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==oi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Bn&&y!==Rn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:b}}function yy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ln,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=h(p,u,M,d);for(let w=0;w!==M;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dp=256,_y=3,My=20,Dp=256,Np=16,vy=3,by=new L,Sy=new qt,Tc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=by}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Sy));let m=new Hr(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dp,vc(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Ts?this._setSize(t.image.length===0?dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wc(t,!1,!1),i=Math.log2(t)-_y;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ey(),this._integrationMaterial=wy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Np);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-vy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ty());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ey(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function wy(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function Ty(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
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
	`)}function Ay(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$o||d===Jo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new aa(p.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===$o||d===Jo,x=d===ns||d===Ts;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Tc(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Tc(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===$o?u.mapping=ns:d===Jo&&(u.mapping=Ts),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ry(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function Cy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?Ur:Nr,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let R=y[S+0],C=y[S+1],F=y[S+2];w[P++]=R,w[P++]=C,w[P++]=C,w[P++]=F,w[P++]=F,w[P++]=R}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let P=y+0,R=y+1,C=y+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=C,w[S++]=C,w[S++]=P}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Py(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Iy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ly(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*f),y=new vo(b,v,w,f);y.type=Rn,y.needsUpdate=!0;let S=M*4;for(let R=0;R<f;R++){let C=m[R],F=g[R],N=_[R],H=v*w*4*R;for(let V=0;V<C.count;V++){let B=V*S;d===!0&&(s.fromBufferAttribute(C,V),b[H+B+0]=s.x,b[H+B+1]=s.y,b[H+B+2]=s.z,b[H+B+3]=0),p===!0&&(s.fromBufferAttribute(F,V),b[H+B+4]=s.x,b[H+B+5]=s.y,b[H+B+6]=s.z,b[H+B+7]=0),x===!0&&(s.fromBufferAttribute(N,V),b[H+B+8]=s.x,b[H+B+9]=s.y,b[H+B+10]=s.z,b[H+B+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new vt(v,w)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Dy(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ny={[Zh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function Uy(n,t,e,i,s,r){let o=new Xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pe;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new wt(h,f),d=new Yo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1,w=performance.now();this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(b,y)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let y=o.width,S=o.height;M.length>0&&a===null&&(a=new Xn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new es(y,S),r===!0&&(c.format=ki,c.type=tr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(y,S),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===zi&&M.length===0)return!1;if(_=y,y!==null){let S=y.width,P=y.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let P=o,R=a;for(let C=0;C<M.length;C++){let F=M[C];F.enabled!==!1&&(F.render(b,R,P,S),F.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},we.getTransfer(p)===De&&(f.defines.SRGB_TRANSFER="");let C=Ny[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(_),b.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Up=new Dn,Fp=new es(1,1),Op=new Ro(1),Bp=new vo,zp=new dl,kp=new Ao,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),yp=new Float32Array(4);function Yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function ky(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;yp.set(i),n.uniformMatrix2fv(this.addr,!1,yp),hn(e,i)}}function Hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),hn(e,i)}}function Gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),hn(e,i)}}function Vy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function Yy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function Jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Cc(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function Ky(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Cc(Fp):r=Up,e.setTexture2D(t||r,s)}function jy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function Qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cc(Op):r=kp,e.setTextureCube(t||r,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bp,s)}function e_(n){switch(n){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return zy;case 35674:return ky;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return $y;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(n,t){n.uniform1fv(this.addr,t)}function i_(n,t){let e=Yr(t,this.size,2);n.uniform2fv(this.addr,e)}function s_(n,t){let e=Yr(t,this.size,3);n.uniform3fv(this.addr,e)}function r_(n,t){let e=Yr(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){let e=Yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a_(n,t){let e=Yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){let e=Yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c_(n,t){n.uniform1iv(this.addr,t)}function h_(n,t){n.uniform2iv(this.addr,t)}function u_(n,t){n.uniform3iv(this.addr,t)}function f_(n,t){n.uniform4iv(this.addr,t)}function d_(n,t){n.uniform1uiv(this.addr,t)}function p_(n,t){n.uniform2uiv(this.addr,t)}function m_(n,t){n.uniform3uiv(this.addr,t)}function g_(n,t){n.uniform4uiv(this.addr,t)}function x_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Cc(Fp):o=Up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function y_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function __(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Cc(Op):o=kp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function M_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bp,r[o])}function v_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}var Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function _p(n,t){n.seq.push(t),n.map[t.id]=t}function b_(n,t,e){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),o=Mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(e,c===void 0?new Su(a,n,t):new Eu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new wu(a),_p(e,f)),e=f}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);b_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var S_=37297,E_=0;function w_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vp=new pe;function T_(n){we._getMatrix(vp,we.workingColorSpace,n);let t=`mat3( ${vp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case _o:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(n.getShaderSource(t),a)}else return r}function A_(n,t){let e=T_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[Zh]:"Linear",[$h]:"Reinhard",[Jh]:"Cineon",[Kh]:"ACESFilmic",[Qh]:"AgX",[tu]:"Neutral",[jh]:"Custom"};function C_(n,t){let e=R_[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new L;function P_(){we.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function L_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oa(n){return n!==""}function Sp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(N_,U_)}function U_(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(n){return n.replace(F_,O_)}function O_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var B_={[Js]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function z_(n){return B_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k_={[Ts]:"ENVMAP_MODE_REFRACTION"};function H_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function V_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G_[n.combine]||"ENVMAP_BLENDING_NONE"}function W_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),f=V_(e),u=I_(e),d=L_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(x=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?_e.tonemapping_pars_fragment:"",e.toneMapping!==zi?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,A_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),o=Tu(o),o=Sp(o,e),o=Ep(o,e),a=Tu(a),a=Sp(a,e),a=Ep(a,e),o=wp(o),a=wp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,v=Mp(s,s.VERTEX_SHADER,_),w=Mp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(w)||"",H=C.trim(),V=F.trim(),B=N.trim(),G=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,w);else{let D=bp(s,v,"vertex"),X=bp(s,w,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+D+`
`+X)}else H!==""?ae("WebGLProgram: Program Info Log:",H):(V===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:G,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(v),s.deleteShader(w),y=new Xr(s,p),S=D_(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,S_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var X_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ru(t),e.set(t,i)),i}},Ru=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};function q_(n){return n===As||n===ea||n===na}function Y_(n,t,e,i,s,r){let o=new Lr,a=new Au,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,R,C,F){let N=R.fog,H=C.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||V,B),z=u[y.type],D=i.precision;y.precision!==null&&(D=i.getMaxPrecision(y.precision),D!==y.precision&&ae("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=X!==void 0?X.length:0,pt=0;H.morphAttributes.position!==void 0&&(pt=1),H.morphAttributes.normal!==void 0&&(pt=2),H.morphAttributes.color!==void 0&&(pt=3);let it,Z,at,bt;if(z){let Pt=Gi[z];it=Pt.vertexShader,Z=Pt.fragmentShader}else{it=y.vertexShader,Z=y.fragmentShader;let Pt=a.getVertexShaderStage(y),j=a.getFragmentShaderStage(y);a.update(y,Pt,j),at=Pt.id,bt=j.id}let Dt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Rt=C.isInstancedMesh===!0,le=C.isBatchedMesh===!0,Ht=!!y.map,te=!!y.matcap,ce=!!G,dt=ce&&G.isPMREMTexture===!0,gt=!!y.aoMap,q=!!y.lightMap,ht=!!y.bumpMap&&y.wireframe===!1,Q=!!y.normalMap,yt=!!y.displacementMap,ft=!!y.emissiveMap,Et=!!y.metalnessMap,Lt=!!y.roughnessMap,kt=y.anisotropy>0,O=y.clearcoat>0,ie=y.diffuseRoughness>0,Kt=y.dispersion>0,Yt=y.retroreflectivity>0,St=y.iridescence>0,Se=y.sheen>0,Jt=y.transmission>0,se=kt&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,T=O&&!!y.clearcoatNormalMap,K=O&&!!y.clearcoatRoughnessMap,Mt=ie&&!!y.diffuseRoughnessMap,ut=St&&!!y.iridescenceMap,Nt=St&&!!y.iridescenceThicknessMap,Ft=Se&&!!y.sheenColorMap,ot=Se&&!!y.sheenRoughnessMap,lt=!!y.specularMap,Ut=!!y.specularColorMap,k=!!y.specularIntensityMap,E=Jt&&!!y.transmissionMap,U=Jt&&!!y.thicknessMap,Y=!!y.gradientMap,$=!!y.alphaMap,J=y.alphaTest>0,rt=!!y.alphaHash,Ct=!!y.extensions,ct=zi;y.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Zt=dt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Vt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:Z,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:le,batchingColor:le&&C._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&C.instanceColor!==null,instancingMorph:Rt&&C.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:te,envMap:ce,envMapMode:ce&&G.mapping,envMapPMREM:dt,envMapMaxLod:dt?Zt.length-1:null,envMapSize:dt?Zt[0].width:null,aoMap:gt,lightMap:q,bumpMap:ht,normalMap:Q,displacementMap:yt,emissiveMap:ft,normalMapObjectSpace:Q&&y.normalMapType===Wd,normalMapTangentSpace:Q&&y.normalMapType===ia,packedNormalMap:Q&&y.normalMapType===ia&&q_(y.normalMap.format),metalnessMap:Et,roughnessMap:Lt,anisotropy:kt,anisotropyMap:se,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:ie,diffuseRoughnessMap:Mt,dispersion:Kt,retroreflection:Yt,iridescence:St,iridescenceMap:ut,iridescenceThicknessMap:Nt,sheen:Se,sheenColorMap:Ft,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Ut,specularIntensityMap:k,transmission:Jt,transmissionMap:E,thicknessMap:U,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:J,alphaHash:rt,combine:y.combine,mapUv:Ht&&d(y.map.channel),aoMapUv:gt&&d(y.aoMap.channel),lightMapUv:q&&d(y.lightMap.channel),bumpMapUv:ht&&d(y.bumpMap.channel),normalMapUv:Q&&d(y.normalMap.channel),displacementMapUv:yt&&d(y.displacementMap.channel),emissiveMapUv:ft&&d(y.emissiveMap.channel),metalnessMapUv:Et&&d(y.metalnessMap.channel),roughnessMapUv:Lt&&d(y.roughnessMap.channel),anisotropyMapUv:se&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(y.sheenRoughnessMap.channel),specularMapUv:lt&&d(y.specularMap.channel),specularColorMapUv:Ut&&d(y.specularColorMap.channel),specularIntensityMapUv:k&&d(y.specularIntensityMap.channel),transmissionMapUv:E&&d(y.transmissionMap.channel),thicknessMapUv:U&&d(y.thicknessMap.channel),alphaMapUv:$&&d(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Q||kt),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!H.attributes.uv&&(Ht||$),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===De,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===De,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===Un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=u[y.type],P;if(S){let R=Gi[S];P=ap.clone(R.uniforms)}else P=y.uniforms;return P}function M(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new W_(n,S,y,s),c.push(P),h.set(S,P)),P}function v(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function Z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ap(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,x,m,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(u,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,x,m,g){let _=a(u,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||$_),i.length>1&&i.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function J_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new qt};break;case"SpotLight":e={position:new L,direction:new L,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function tM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function eM(n){let t=new K_,e=j_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new $t,o=new $t;function a(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,w=0,b=0,y=0,S=0,P=0;c.sort(tM);for(let C=0,F=c.length;C<F;C++){let N=c[C],H=N.color,V=N.intensity,B=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*V,f+=H.g*V,u+=H.b*V;else if(N.isSunLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,X=e.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=G;let nt=D.getViewportCount();for(let pt=0;pt<nt;pt++)i.sunShadowMatrix[x+pt]=D.getMatrix(pt),i.sunShadowCascade[x+pt]=D._cascadeData[pt];x+=nt,p++}i.sun[d]=z,d++}else if(N.isDirectionalLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,X=e.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=z,m++}else if(N.isSpotLight){let z=t.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(H).multiplyScalar(V),z.distance=B,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[_]=z;let D=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,D.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=D.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=G,y++}_++}else if(N.isRectAreaLight){let z=t.get(N);z.color.copy(H).multiplyScalar(V),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=z,M++}else if(N.isPointLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let D=N.shadow,X=e.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,X.shadowCameraNear=D.camera.near,X.shadowCameraFar=D.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=N.shadow.matrix,b++}i.point[g]=z,g++}else if(N.isHemisphereLight){let z=t.get(N);z.skyColor.copy(N.color).multiplyScalar(V),z.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[v]=z,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=S,i.version=Q_++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Cp(n){let t=new eM(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cp(n),t.set(s,[a])):r>=o.length?(a=new Cp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],oM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Pp=new $t,ra=new L,vu=new L;function aM(n,t,e){let i=new ri,s=new vt,r=new vt,o=new Te,a=new Zs,l=new Sl,c={},h=e.maxTextureSize,f={[ws]:Un,[Un]:ws,[gn]:gn},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:iM,fragmentShader:sM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pe;p.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Md&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ks),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=b.length;H<V;H++){let B=b[H],G=B.shadow;if(G===void 0){ae("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let z=G.getFrameExtents();s.multiply(z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,G.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=D,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Gr){if(B.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xn(s.x,s.y,{format:As,type:wi,minFilter:on,magFilter:on,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new es(s.x,s.y,Rn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Fi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ke,G.map.depthTexture.magFilter=Ke}else B.isPointLight?(G.map=new aa(s.x),G.map.depthTexture=new Ro(s.x,Ei)):(G.map=new Xn(s.x,s.y),G.map.depthTexture=new es(s.x,s.y,Ei)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Fi,this.type===Js?(G.map.depthTexture.compareFunction=D?hu:cu,G.map.depthTexture.minFilter=on,G.map.depthTexture.magFilter=on):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ke,G.map.depthTexture.magFilter=Ke);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let X=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,S);let nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let pt=0;pt<X;pt++){let it=G.getCamera(pt);if(B.isPointLight){let Z=G.camera,at=G.matrix,bt=B.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),ra.setFromMatrixPosition(B.matrixWorld),Z.position.copy(ra),vu.copy(Z.position),vu.add(rM[pt]),Z.up.copy(oM[pt]),Z.lookAt(vu),Z.updateMatrixWorld(),at.makeTranslation(-ra.x,-ra.y,-ra.z),Pp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Pp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(pt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}i=G.getFrustum(pt),v(y,S,it,B,nt,this.type)}G.isPointLightShadow!==!0&&this.type===Gr&&_(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,C)};function _(b,y){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(s.x,s.y,{format:As,type:wi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(y,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(y,null,S,d,x,null)}function M(b,y,S,P){let R=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,N=y.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let V=H[N];V===void 0&&(V=R.clone(),H[N]=V,y.addEventListener("dispose",w)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Gr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function v(b,y,S,P,R,C){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Gr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let H=t.update(b),V=b.material;if(Array.isArray(V)){let B=H.groups;for(let G=0,z=B.length;G<z;G++){let D=B[G],X=V[D.materialIndex];if(X&&X.visible){let nt=M(b,X,P,C);b.onBeforeShadow(n,b,y,S,H,nt,D),n.renderBufferDirect(S,null,H,nt,b,D),b.onAfterShadow(n,b,y,S,H,nt,D)}}}else if(V.visible){let B=M(b,V,P,C);b.onBeforeShadow(n,b,y,S,H,B,null),n.renderBufferDirect(S,null,H,B,b,null),b.onAfterShadow(n,b,y,S,H,B,null)}}let N=b.children;for(let H=0,V=N.length;H<V;H++)v(N[H],y,S,P,R,C)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function lM(n,t){function e(){let E=!1,U=new Te,Y=null,$=new Te(0,0,0,0);return{setMask:function(J){Y!==J&&!E&&(n.colorMask(J,J,J,J),Y=J)},setLocked:function(J){E=J},setClear:function(J,rt,Ct,ct,Zt){Zt===!0&&(J*=ct,rt*=ct,Ct*=ct),U.set(J,rt,Ct,ct),$.equals(U)===!1&&(n.clearColor(J,rt,Ct,ct),$.copy(U))},reset:function(){E=!1,Y=null,$.set(-1,0,0,0)}}}function i(){let E=!1,U=!1,Y=null,$=null,J=null;return{setReversed:function(rt){if(U!==rt){let Ct=t.get("EXT_clip_control");rt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),U=rt;let ct=J;J=null,this.setClear(ct)}},getReversed:function(){return U},setTest:function(rt){rt?At(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(rt){Y!==rt&&!E&&(n.depthMask(rt),Y=rt)},setFunc:function(rt){if(U&&(rt=ep[rt]),$!==rt){switch(rt){case el:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case il:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case rl:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=rt}},setLocked:function(rt){E=rt},setClear:function(rt){J!==rt&&(J=rt,U&&(rt=1-rt),n.clearDepth(rt))},reset:function(){E=!1,Y=null,$=null,J=null,U=!1}}}function s(){let E=!1,U=null,Y=null,$=null,J=null,rt=null,Ct=null,ct=null,Zt=null;return{setTest:function(Vt){E||(Vt?At(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Vt){U!==Vt&&!E&&(n.stencilMask(Vt),U=Vt)},setFunc:function(Vt,Pt,j){(Y!==Vt||$!==Pt||J!==j)&&(n.stencilFunc(Vt,Pt,j),Y=Vt,$=Pt,J=j)},setOp:function(Vt,Pt,j){(rt!==Vt||Ct!==Pt||ct!==j)&&(n.stencilOp(Vt,Pt,j),rt=Vt,Ct=Pt,ct=j)},setLocked:function(Vt){E=Vt},setClear:function(Vt){Zt!==Vt&&(n.clearStencil(Vt),Zt=Vt)},reset:function(){E=!1,U=null,Y=null,$=null,J=null,rt=null,Ct=null,ct=null,Zt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,b=null,y=null,S=new qt(0,0,0),P=0,R=!1,C=null,F=null,N=null,H=null,V=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=z>=2);let X=null,nt={},pt=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Z=new Te().fromArray(pt),at=new Te().fromArray(it);function bt(E,U,Y,$){let J=new Uint8Array(4),rt=n.createTexture();n.bindTexture(E,rt),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<Y;Ct++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(U,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(U+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return rt}let Dt={};Dt[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(n.DEPTH_TEST),o.setFunc(Ar),Q(!1),yt(Gh),At(n.CULL_FACE),q(Ks);function At(E){h[E]!==!0&&(n.enable(E),h[E]=!0)}function Rt(E){h[E]!==!1&&(n.disable(E),h[E]=!1)}function le(E,U){return E===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===U&&u[n.READ_FRAMEBUFFER]===U?!1:(n.bindFramebuffer(n.FRAMEBUFFER,U),u[n.DRAW_FRAMEBUFFER]=U,u[n.READ_FRAMEBUFFER]=U,!0):u[E]===U?!1:(n.bindFramebuffer(E,U),u[E]=U,!0)}function Ht(E){return E===n.FRAMEBUFFER&&(E=n.DRAW_FRAMEBUFFER),u[E]||null}function te(E,U){let Y=p,$=!1;if(E){Y=d.get(U),Y===void 0&&(Y=[],d.set(U,Y));let J=E.textures;if(Y.length!==J.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Ct=J.length;rt<Ct;rt++)Y[rt]=n.COLOR_ATTACHMENT0+rt;Y.length=J.length,$=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,$=!0);$&&n.drawBuffers(Y)}function ce(E){return x!==E?(n.useProgram(E),x=E,!0):!1}let dt={[js]:n.FUNC_ADD,[bd]:n.FUNC_SUBTRACT,[Sd]:n.FUNC_REVERSE_SUBTRACT};dt[Ed]=n.MIN,dt[wd]=n.MAX;let gt={[Td]:n.ZERO,[Ad]:n.ONE,[Rd]:n.SRC_COLOR,[qh]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[Yh]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function q(E,U,Y,$,J,rt,Ct,ct,Zt,Vt){if(E===Ks){m===!0&&(Rt(n.BLEND),m=!1);return}if(m===!1&&(At(n.BLEND),m=!0),E!==vd){if(E!==g||Vt!==R){if((_!==js||w!==js)&&(n.blendEquation(n.FUNC_ADD),_=js,w=js),Vt)switch(E){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vh:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",E);break}else switch(E){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",E);break}M=null,v=null,b=null,y=null,S.set(0,0,0),P=0,g=E,R=Vt}return}J=J||U,rt=rt||Y,Ct=Ct||$,(U!==_||J!==w)&&(n.blendEquationSeparate(dt[U],dt[J]),_=U,w=J),(Y!==M||$!==v||rt!==b||Ct!==y)&&(n.blendFuncSeparate(gt[Y],gt[$],gt[rt],gt[Ct]),M=Y,v=$,b=rt,y=Ct),(ct.equals(S)===!1||Zt!==P)&&(n.blendColor(ct.r,ct.g,ct.b,Zt),S.copy(ct),P=Zt),g=E,R=!1}function ht(E,U){E.side===gn?Rt(n.CULL_FACE):At(n.CULL_FACE);let Y=E.side===Un;U&&(Y=!Y),Q(Y),E.blending===Vr&&E.transparent===!1?q(Ks):q(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let $=E.stencilWrite;a.setTest($),$&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Et(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(E){C!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),C=E)}function yt(E){E!==yd?(At(n.CULL_FACE),E!==F&&(E===Gh?n.cullFace(n.BACK):E===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),F=E}function ft(E){E!==N&&(G&&n.lineWidth(E),N=E)}function Et(E,U,Y){E?(At(n.POLYGON_OFFSET_FILL),(H!==U||V!==Y)&&(H=U,V=Y,o.getReversed()&&(U=-U,Y=-Y),n.polygonOffset(U,Y))):Rt(n.POLYGON_OFFSET_FILL)}function Lt(E){E?At(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function kt(E){E===void 0&&(E=n.TEXTURE0+B-1),X!==E&&(n.activeTexture(E),X=E)}function O(E,U,Y){Y===void 0&&(X===null?Y=n.TEXTURE0+B-1:Y=X);let $=nt[Y];$===void 0&&($={type:void 0,texture:void 0},nt[Y]=$),($.type!==E||$.texture!==U)&&(X!==Y&&(n.activeTexture(Y),X=Y),n.bindTexture(E,U||Dt[E]),$.type=E,$.texture=U)}function ie(){let E=nt[X];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(E){he("WebGLState:",E)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(E){he("WebGLState:",E)}}function St(){try{n.texSubImage2D(...arguments)}catch(E){he("WebGLState:",E)}}function Se(){try{n.texSubImage3D(...arguments)}catch(E){he("WebGLState:",E)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(E){he("WebGLState:",E)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(E){he("WebGLState:",E)}}function I(){try{n.texStorage2D(...arguments)}catch(E){he("WebGLState:",E)}}function T(){try{n.texStorage3D(...arguments)}catch(E){he("WebGLState:",E)}}function K(){try{n.texImage2D(...arguments)}catch(E){he("WebGLState:",E)}}function Mt(){try{n.texImage3D(...arguments)}catch(E){he("WebGLState:",E)}}function ut(E){return f[E]!==void 0?f[E]:n.getParameter(E)}function Nt(E,U){f[E]!==U&&(n.pixelStorei(E,U),f[E]=U)}function Ft(E){Z.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function ot(E){at.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),at.copy(E))}function lt(E,U){let Y=c.get(U);Y===void 0&&(Y=new WeakMap,c.set(U,Y));let $=Y.get(E);$===void 0&&($=n.getUniformBlockIndex(U,E.name),n.uniformBlockBinding(U,$,$),Y.set(E,$))}function Ut(E,U,Y){let J=c.get(U).get(E);l[J]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,J,Y),l[J]=Y)}function k(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,nt={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,b=null,y=null,S=new qt(0,0,0),P=0,R=!1,C=null,F=null,N=null,H=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Rt,bindFramebuffer:le,getBoundFramebuffer:Ht,drawBuffers:te,useProgram:ce,setBlending:q,setMaterial:ht,setFlipSided:Q,setCullFace:yt,setLineWidth:ft,setPolygonOffset:Et,setScissorTest:Lt,activeTexture:kt,bindTexture:O,unbindTexture:ie,compressedTexImage2D:Kt,compressedTexImage3D:Yt,texImage2D:K,texImage3D:Mt,pixelStorei:Nt,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:Ut,texStorage2D:I,texStorage3D:T,texSubImage2D:St,texSubImage3D:Se,compressedTexSubImage2D:Jt,compressedTexSubImage3D:se,scissor:Ft,viewport:ot,reset:k}}function cM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Mo("canvas")}function _(I,T,K){let Mt=1,ut=se(I);if((ut.width>K||ut.height>K)&&(Mt=K/Math.max(ut.width,ut.height)),Mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Nt=Math.floor(Mt*ut.width),Ft=Math.floor(Mt*ut.height);u===void 0&&(u=g(Nt,Ft));let ot=T?g(Nt,Ft):u;return ot.width=Nt,ot.height=Ft,ot.getContext("2d").drawImage(I,0,0,Nt,Ft),ae("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Nt+"x"+Ft+")."),ot}else return"data"in I&&ae("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function M(I){return I.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,T,K,Mt,ut,Nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ft;Mt&&(Ft=t.get("EXT_texture_norm16"),Ft||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=T;if(T===n.RED&&(K===n.FLOAT&&(ot=n.R32F),K===n.HALF_FLOAT&&(ot=n.R16F),K===n.UNSIGNED_BYTE&&(ot=n.R8),K===n.UNSIGNED_SHORT&&Ft&&(ot=Ft.R16_EXT),K===n.SHORT&&Ft&&(ot=Ft.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.R8UI),K===n.UNSIGNED_SHORT&&(ot=n.R16UI),K===n.UNSIGNED_INT&&(ot=n.R32UI),K===n.BYTE&&(ot=n.R8I),K===n.SHORT&&(ot=n.R16I),K===n.INT&&(ot=n.R32I)),T===n.RG&&(K===n.FLOAT&&(ot=n.RG32F),K===n.HALF_FLOAT&&(ot=n.RG16F),K===n.UNSIGNED_BYTE&&(ot=n.RG8),K===n.UNSIGNED_SHORT&&Ft&&(ot=Ft.RG16_EXT),K===n.SHORT&&Ft&&(ot=Ft.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RG8UI),K===n.UNSIGNED_SHORT&&(ot=n.RG16UI),K===n.UNSIGNED_INT&&(ot=n.RG32UI),K===n.BYTE&&(ot=n.RG8I),K===n.SHORT&&(ot=n.RG16I),K===n.INT&&(ot=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),K===n.UNSIGNED_INT&&(ot=n.RGB32UI),K===n.BYTE&&(ot=n.RGB8I),K===n.SHORT&&(ot=n.RGB16I),K===n.INT&&(ot=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),K===n.UNSIGNED_INT&&(ot=n.RGBA32UI),K===n.BYTE&&(ot=n.RGBA8I),K===n.SHORT&&(ot=n.RGBA16I),K===n.INT&&(ot=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&Ft&&(ot=Ft.RGB16_EXT),K===n.SHORT&&Ft&&(ot=Ft.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),T===n.RGBA){let lt=Nt?_o:we.getTransfer(ut);K===n.FLOAT&&(ot=n.RGBA32F),K===n.HALF_FLOAT&&(ot=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ot=lt===De?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ft&&(ot=Ft.RGBA16_EXT),K===n.SHORT&&Ft&&(ot=Ft.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(I,T){let K;return I?T===null||T===Ei||T===tr?K=n.DEPTH24_STENCIL8:T===Rn?K=n.DEPTH32F_STENCIL8:T===Wr&&(K=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===tr?K=n.DEPTH_COMPONENT24:T===Rn?K=n.DEPTH_COMPONENT32F:T===Wr&&(K=n.DEPTH_COMPONENT16),K}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ke&&I.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,p.add(T),x.register(I,T,T)}function R(I){let T=i.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function C(I){N(I.target)}function F(I){H(I.target)}function N(I){I.removeEventListener("dispose",C),R(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function H(I){I.removeEventListener("dispose",F),R(I),z(I)}function V(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):N(T))}p.clear(),f.clear()}function B(I){let T=i.get(I);if(T.__webglInit===void 0)return;let K=I.source,Mt=d.get(K);if(Mt){let ut=Mt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&G(I),Object.keys(Mt).length===0&&d.delete(K)}i.remove(I)}function G(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let K=I.source,Mt=d.get(K);delete Mt[T.__cacheKey],o.memory.textures--}function z(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&N(K),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Nt=0;Nt<T.__webglFramebuffer[ut].length;Nt++)n.deleteFramebuffer(T.__webglFramebuffer[ut][Nt]);else n.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[ut]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Mt=I.textures;for(let ut=0,Nt=Mt.length;ut<Nt;ut++){let Ft=i.get(Mt[ut]);Ft.__webglTexture&&(n.deleteTexture(Ft.__webglTexture),o.memory.textures--),i.remove(Mt[ut])}i.remove(I)}let D=0;function X(){D=0}function nt(){return D}function pt(I){D=I}function it(){let I=D;return I>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function Z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function at(I,T){let K=i.get(I);if(I.isVideoTexture&&Se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Mt=I.image;if(Mt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,I,T);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function bt(I,T){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){q(K,I,T);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function Dt(I,T){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){q(K,I,T);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function At(I,T){let K=i.get(I);if(I.version>0&&K.__version!==I.version){ht(K,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}let Rt={[Rr]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},le={[Ke]:n.NEAREST,[Ol]:n.NEAREST_MIPMAP_NEAREST,[nu]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Gd]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},Ht={[qd]:n.NEVER,[uu]:n.ALWAYS,[Yd]:n.LESS,[cu]:n.LEQUAL,[Zd]:n.EQUAL,[hu]:n.GEQUAL,[$d]:n.GREATER,[Jd]:n.NOTEQUAL};function te(I,T){let K=T.magFilter,Mt=T.minFilter;if(T.type===Rn&&T.format!==Fi&&T.format!==ki&&t.has("OES_texture_float_linear")===!1&&((K!==Ke||Mt!==Ke&&Mt!==Ol)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ke,Mt=Mt!==Ke&&Mt!==on&&T.mipmaps.length>0?Ol:Ke),n.texParameteri(I,n.TEXTURE_WRAP_S,Rt[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Rt[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Rt[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,le[K]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,le[Mt]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==nu&&T.minFilter!==Qs||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ce(I,T){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),P(T));let Mt=T.source,ut=d.get(Mt);ut===void 0&&(ut={},d.set(Mt,ut));let Nt=Z(T);if(Nt!==I.__cacheKey){ut[Nt]===void 0&&(ut[Nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ut[Nt].usedTimes++;let Ft=ut[I.__cacheKey];Ft!==void 0&&(ut[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&G(T)),I.__cacheKey=Nt,I.__webglTexture=ut[Nt].texture}return K}function dt(I,T,K){return Math.floor(Math.floor(I/K)/T)}function gt(I,T,K,Mt){let Nt=I.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,Mt,T.data);else{Nt.sort((k,E)=>k.start-E.start);let Ft=0;for(let k=1;k<Nt.length;k++){let E=Nt[Ft],U=Nt[k],Y=E.start+E.count,$=dt(U.start,T.width,4),J=dt(E.start,T.width,4);U.start<=Y+1&&$===J&&dt(U.start+U.count-1,T.width,4)===$?E.count=Math.max(E.count,U.start+U.count-E.start):(++Ft,Nt[Ft]=U)}Nt.length=Ft+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,E=Nt.length;k<E;k++){let U=Nt[k],Y=Math.floor(U.start/4),$=Math.ceil(U.count/4),J=Y%T.width,rt=Math.floor(Y/T.width),Ct=$,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,J,rt,Ct,ct,K,Mt,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function q(I,T,K){let Mt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Mt=n.TEXTURE_3D);let ut=ce(I,T),Nt=T.source;e.bindTexture(Mt,I.__webglTexture,n.TEXTURE0+K);let Ft=i.get(Nt);if(Nt.version!==Ft.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=we.getPrimaries(we.workingColorSpace),Zt=T.colorSpace===is?null:we.getPrimaries(T.colorSpace),Vt=T.colorSpace===is||ct===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=_(T.image,!1,s.maxTextureSize);lt=Jt(T,lt);let Ut=r.convert(T.format,T.colorSpace),k=r.convert(T.type),E=b(T.internalFormat,Ut,k,T.normalized,T.colorSpace,T.isVideoTexture);te(Mt,T);let U,Y=T.mipmaps,$=T.isVideoTexture!==!0,J=Ft.__version===void 0||ut===!0,rt=Nt.dataReady,Ct=S(T,lt);if(T.isDepthTexture)E=y(T.format===ki,T.type),J&&($?e.texStorage2D(n.TEXTURE_2D,1,E,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,E,lt.width,lt.height,0,Ut,k,null));else if(T.isDataTexture)if(Y.length>0){$&&J&&e.texStorage2D(n.TEXTURE_2D,Ct,E,Y[0].width,Y[0].height);for(let ct=0,Zt=Y.length;ct<Zt;ct++)U=Y[ct],$?rt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,U.width,U.height,Ut,k,U.data):e.texImage2D(n.TEXTURE_2D,ct,E,U.width,U.height,0,Ut,k,U.data);T.generateMipmaps=!1}else $?(J&&e.texStorage2D(n.TEXTURE_2D,Ct,E,lt.width,lt.height),rt&&gt(T,lt,Ut,k)):e.texImage2D(n.TEXTURE_2D,0,E,lt.width,lt.height,0,Ut,k,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$&&J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,E,Y[0].width,Y[0].height,lt.depth);for(let ct=0,Zt=Y.length;ct<Zt;ct++)if(U=Y[ct],T.format!==oi)if(Ut!==null)if($){if(rt)if(T.layerUpdates.size>0){let Vt=_u(U.width,U.height,T.format,T.type);for(let Pt of T.layerUpdates){let j=U.data.subarray(Pt*Vt/U.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Pt,U.width,U.height,1,Ut,j)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,U.width,U.height,lt.depth,Ut,U.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,E,U.width,U.height,lt.depth,0,U.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,U.width,U.height,lt.depth,Ut,k,U.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,E,U.width,U.height,lt.depth,0,Ut,k,U.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{$&&J&&e.texStorage2D(n.TEXTURE_2D,Ct,E,Y[0].width,Y[0].height);for(let ct=0,Zt=Y.length;ct<Zt;ct++)U=Y[ct],T.format!==oi?Ut!==null?$?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,U.width,U.height,Ut,U.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,E,U.width,U.height,0,U.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?rt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,U.width,U.height,Ut,k,U.data):e.texImage2D(n.TEXTURE_2D,ct,E,U.width,U.height,0,Ut,k,U.data)}else if(T.isDataArrayTexture)if($){if(J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,E,lt.width,lt.height,lt.depth),rt)if(T.layerUpdates.size>0){let ct=_u(lt.width,lt.height,T.format,T.type);for(let Zt of T.layerUpdates){let Vt=lt.data.subarray(Zt*ct/lt.data.BYTES_PER_ELEMENT,(Zt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,lt.width,lt.height,1,Ut,k,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ut,k,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,E,lt.width,lt.height,lt.depth,0,Ut,k,lt.data);else if(T.isData3DTexture)$?(J&&e.texStorage3D(n.TEXTURE_3D,Ct,E,lt.width,lt.height,lt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ut,k,lt.data)):e.texImage3D(n.TEXTURE_3D,0,E,lt.width,lt.height,lt.depth,0,Ut,k,lt.data);else if(T.isFramebufferTexture){if(J)if($)e.texStorage2D(n.TEXTURE_2D,Ct,E,lt.width,lt.height);else{let ct=lt.width,Zt=lt.height;for(let Vt=0;Vt<Ct;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,E,ct,Zt,0,Ut,k,null),ct>>=1,Zt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ct){ct.appendChild(lt),f.add(T),ct.onpaint=j=>{let It=j.changedElements;for(let xe of f)It.includes(xe.image)&&(xe.needsUpdate=!0)},ct.requestPaint();return}let Zt;try{Zt=ct.getElementImageDefaultSize(lt)}catch(j){if(j.name!=="InvalidStateError")throw j;ct.requestPaint();return}let Vt=Math.ceil(Zt.width),Pt=Math.ceil(Zt.height);if(Vt===0||Pt===0)return;(J||I.__width!==Vt||I.__height!==Pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Pt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Vt,I.__height=Pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Vt,height:Pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Y.length>0){if($&&J){let ct=se(Y[0]);e.texStorage2D(n.TEXTURE_2D,Ct,E,ct.width,ct.height)}for(let ct=0,Zt=Y.length;ct<Zt;ct++)U=Y[ct],$?rt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Ut,k,U):e.texImage2D(n.TEXTURE_2D,ct,E,Ut,k,U);T.generateMipmaps=!1}else if($){if(J){let ct=se(lt);e.texStorage2D(n.TEXTURE_2D,Ct,E,ct.width,ct.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,k,lt)}else e.texImage2D(n.TEXTURE_2D,0,E,Ut,k,lt);M(T)&&T.mipmapsAutoUpdate===!0&&v(Mt),Ft.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ht(I,T,K){if(T.image.length!==6)return;let Mt=ce(I,T),ut=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let Nt=i.get(ut);if(ut.version!==Nt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+K);let Ft=we.getPrimaries(we.workingColorSpace),ot=T.colorSpace===is?null:we.getPrimaries(T.colorSpace),lt=T.colorSpace===is||Ft===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,E=[];for(let Pt=0;Pt<6;Pt++)!Ut&&!k?E[Pt]=_(T.image[Pt],!0,s.maxCubemapSize):E[Pt]=k?T.image[Pt].image:T.image[Pt],E[Pt]=Jt(T,E[Pt]);let U=E[0],Y=r.convert(T.format,T.colorSpace),$=r.convert(T.type),J=b(T.internalFormat,Y,$,T.normalized,T.colorSpace),rt=T.isVideoTexture!==!0,Ct=Nt.__version===void 0||Mt===!0,ct=ut.dataReady,Zt=S(T,U);te(n.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(J=y(T.format===ki,T.type),Ct)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,J,U.width,U.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,J,U.width,U.height,0,Y,$,null)}else if(Ut){rt&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,J,U.width,U.height);for(let Pt=0;Pt<6;Pt++){Vt=E[Pt].mipmaps;for(let j=0;j<Vt.length;j++){let It=Vt[j];T.format!==oi?Y!==null?rt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j,0,0,It.width,It.height,Y,It.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j,J,It.width,It.height,0,It.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j,0,0,It.width,It.height,Y,$,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j,J,It.width,It.height,0,Y,$,It.data)}}}else{if(Vt=T.mipmaps,rt&&Ct){Vt.length>0&&Zt++;let Pt=se(E[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,J,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(k){rt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,E[Pt].width,E[Pt].height,Y,$,E[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,J,E[Pt].width,E[Pt].height,0,Y,$,E[Pt].data);for(let j=0;j<Vt.length;j++){let xe=Vt[j].image[Pt].image;rt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j+1,0,0,xe.width,xe.height,Y,$,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j+1,J,xe.width,xe.height,0,Y,$,xe.data)}}else{rt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Y,$,E[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,J,Y,$,E[Pt]);for(let j=0;j<Vt.length;j++){let It=Vt[j];rt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j+1,0,0,Y,$,It.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,j+1,J,Y,$,It.image[Pt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Nt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Q(I,T,K,Mt,ut,Nt){let Ft=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),lt=b(K.internalFormat,Ft,ot,K.normalized,K.colorSpace),Ut=i.get(T),k=i.get(K);if(k.__renderTarget=T,!Ut.__hasExternalTextures){let E=Math.max(1,T.width>>Nt),U=Math.max(1,T.height>>Nt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Nt,lt,E,U,T.depth,0,Ft,ot,null):e.texImage2D(ut,Nt,lt,E,U,0,Ft,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),St(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,ut,k.__webglTexture,0,Yt(T)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,ut,k.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(I,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let Mt=T.depthTexture,ut=Mt&&Mt.isDepthTexture?Mt.type:null,Nt=y(T.stencilBuffer,ut),Ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(T),Nt,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(T),Nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,I)}else{let Mt=T.textures;for(let ut=0;ut<Mt.length;ut++){let Nt=Mt[ut],Ft=r.convert(Nt.format,Nt.colorSpace),ot=r.convert(Nt.type),lt=b(Nt.internalFormat,Ft,ot,Nt.normalized,Nt.colorSpace);St(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(T),lt,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(T),lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(I,T,K){let Mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(T.depthTexture);ut.__renderTarget=T;let Nt=Mt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),Mt?At(T.depthTexture,0):at(T.depthTexture,0);let Ft=ut.__webglTexture,ot=Yt(T),lt=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ut=T.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)St(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,lt,Ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,lt,Ft,0);else if(T.depthTexture.format===ki)St(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,lt,Ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,lt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(I){let T=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Mt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Mt){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Mt.removeEventListener("dispose",ut)};Mt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=Mt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let Mt=0;Mt<6;Mt++)ft(T.__webglFramebuffer[Mt],I,Mt);else I.texture.mipmaps.length>0?ft(T.__webglFramebuffer[0],I,0):ft(T.__webglFramebuffer,I,0);else if(K){T.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Mt]),T.__webglDepthbuffer[Mt]===void 0)T.__webglDepthbuffer[Mt]=n.createRenderbuffer(),yt(T.__webglDepthbuffer[Mt],I,!1);else{let ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Nt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),yt(T.__webglDepthbuffer,I,!1);else{let ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,T,K){let Mt=i.get(I);T!==void 0&&Q(Mt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Et(I)}function kt(I){let T=I.texture,K=i.get(I),Mt=i.get(T);I.addEventListener("dispose",F),P(I);let ut=I.textures,Nt=I.isWebGLCubeRenderTarget===!0,Ft=ut.length>1;if(Ft||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=T.version,o.memory.textures++),Nt){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let lt=0;lt<T.mipmaps.length;lt++)K.__webglFramebuffer[ot][lt]=n.createFramebuffer()}else K.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)K.__webglFramebuffer[ot]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let ot=0,lt=ut.length;ot<lt;ot++){let Ut=i.get(ut[ot]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<ut.length;ot++){let lt=ut[ot];K.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let Ut=r.convert(lt.format,lt.colorSpace),k=r.convert(lt.type),E=b(lt.internalFormat,Ut,k,lt.normalized,lt.colorSpace,I.isXRRenderTarget===!0),U=Yt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,U,E,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),te(n.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Q(K.__webglFramebuffer[ot][lt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else Q(K.__webglFramebuffer[ot],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let ot=0,lt=ut.length;ot<lt;ot++){let Ut=ut[ot],k=i.get(Ut),E=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(E=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(E,k.__webglTexture),te(E,Ut),Q(K.__webglFramebuffer,I,Ut,n.COLOR_ATTACHMENT0+ot,E,0),M(Ut)&&v(E)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Mt.__webglTexture),te(ot,T),T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Q(K.__webglFramebuffer[lt],I,T,n.COLOR_ATTACHMENT0,ot,lt);else Q(K.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ot,0);M(T)?v(ot):T.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Et(I)}function O(I){let T=I.textures;for(let K=0,Mt=T.length;K<Mt;K++){let ut=T[K];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Nt=w(I),Ft=i.get(ut).__webglTexture;e.bindTexture(Nt,Ft),v(Nt),e.unbindTexture()}}}let ie=[];function Kt(I){if(I.samples>0){if(St(I)===!1){let T=I.textures,K=I.width,Mt=I.height,ut=n.COLOR_BUFFER_BIT,Nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(I),ot=T.length>1;if(ot)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);let k=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,K,Mt,0,0,K,Mt,ut,n.NEAREST),l===!0&&(ie.length=0,ie.push(n.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ie.push(Nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);let k=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,k,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Yt(I){return Math.min(s.maxSamples,I.samples)}function St(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Jt(I,T){let K=I.colorSpace,Mt=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==yo&&K!==is&&(we.getTransfer(K)===De?(Mt!==oi||ut!==Bn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",K)),T}function se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=X,this.getTextureUnits=nt,this.setTextureUnits=pt,this.setTexture2D=at,this.setTexture2DArray=bt,this.setTexture3D=Dt,this.setTextureCube=At,this.rebindTextures=Lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=St,this.dispose=V}function hM(n,t){function e(i,s=is){let r,o=we.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===su)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===lu)return n.RGB;if(i===oi)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===As)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Ko||i===jo||i===Qo||i===ta)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Jl||i===Kl||i===jl||i===Ql||i===ea||i===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Jl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===_c||i===na||i===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:uM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Cu,g={},_=e.getContextAttributes(),M=null,v=null,w=[],b=[],y=new vt,S=null,P=null,R=new pn;R.viewport=new Te;let C=new pn;C.viewport=new Te;let F=[R,C],N=new Ul,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=w[Z];return at===void 0&&(at=new Dr,w[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=w[Z];return at===void 0&&(at=new Dr,w[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=w[Z];return at===void 0&&(at=new Dr,w[Z]=at),at.getHandSpace()};function B(Z){let at=b.indexOf(Z.inputSource);if(at===-1)return;let bt=w[at];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let at=b[Z];at!==null&&(b[Z]=null,w[Z].disconnect(at))}H=null,V=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Dt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?ki:Fi,Dt=_.stencil?tr:Ei);let Rt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:oi,type:Bn,depthTexture:new es(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Xn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let at=0;at<Z.removed.length;at++){let bt=Z.removed[at],Dt=b.indexOf(bt);Dt>=0&&(b[Dt]=null,w[Dt].disconnect(bt))}for(let at=0;at<Z.added.length;at++){let bt=Z.added[at],Dt=b.indexOf(bt);if(Dt===-1){for(let Rt=0;Rt<w.length;Rt++)if(Rt>=b.length){b.push(bt),Dt=Rt;break}else if(b[Rt]===null){b[Rt]=bt,Dt=Rt;break}if(Dt===-1)break}let At=w[Dt];At&&At.connect(bt)}}function D(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,bt=Z.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=C.near=R.near=at,N.far=C.far=R.far=bt,(H!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,V=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Dt=Z.parent,At=N.cameras;D(N,Dt);for(let Rt=0;Rt<At.length;Rt++)D(At[Rt],Dt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,N,Dt)};function X(Z,at,bt){bt===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let nt=null;function pt(Z,at){if(h=at.getViewerPose(c||o),p=at,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let Ht=0;Ht<bt.length;Ht++){let te=bt[Ht],ce=null;if(d!==null)ce=d.getViewport(te);else{let gt=f.getViewSubImage(u,te);ce=gt.viewport,Ht===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let dt=F[Ht];dt===void 0&&(dt=new pn,dt.layers.enable(Ht),dt.viewport=new Te,F[Ht]=dt),dt.matrix.fromArray(te.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(te.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ce.x,ce.y,ce.width,ce.height),Ht===0&&(N.matrix.copy(dt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(dt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Ht=f.getDepthInformation(bt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Ht=0;Ht<bt.length;Ht++){let te=bt[Ht].camera;if(te){let ce=g[te];ce||(ce=new Co,g[te]=ce);let dt=f.getCameraImage(te);ce.sourceTexture=dt}}}}for(let bt=0;bt<w.length;bt++){let Dt=b[bt],At=w[bt];Dt!==null&&At!==void 0&&At.update(Dt,at,c||o)}nt&&nt(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let it=new Ip;it.setAnimationLoop(pt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},dM=new $t,Hp=new pe;Hp.set(-1,0,0,0,1,0,0,0,1);function pM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,gu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(n,t,e,i){let s={},r={};function o(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),v=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,y=v.length;b<y;b++){let S=v[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],b,P,w);else h(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,w){if(u(_,M,v,w)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let R=y[P],C=x(R,!0);f(R,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function u(_,M,v,w){let b=_.value,y=M+"_"+v;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],P=!1;for(let R=0;R<b.length;R++)d(b[R],S,R)===!0&&(P=!0);return P}return d(b,w,y)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,w=16;for(let y=0,S=M.length;y<S;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,C=P.length;R<C;R++){let F=P[R],N=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(M[y])||Array.isArray(F.value),V=v;for(let G=0,z=N.length;G<z;G++){let D=N[G],X=x(D,H),nt=v%w,pt=nt%X.boundary,it=nt+pt;v+=pt,it!==0&&w-it<X.storage&&(v+=w-it),G===0&&(V=v),v+=X.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((v-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=v%w;return b>0&&(v+=w-b),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function xM(){return Hi===null&&(Hi=new vi(gM,16,16,As,wi),Hi.name="DFG_LUT",Hi.minFilter=on,Hi.magFilter=on,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Ac=class{constructor(t={}){let{canvas:e=jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Wl,Vl,Gl]),g=new Set([Bn,Ei,Wr,tr,zl,kl]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,y=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,F=null,N=null,H=null,V=null;this._outputColorSpace=$e;let B=0,G=0,z=null,D=-1,X=null,nt=new Te,pt=new Te,it=null,Z=new qt(0),at=0,bt=e.width,Dt=e.height,At=1,Rt=null,le=null,Ht=new Te(0,0,bt,Dt),te=new Te(0,0,bt,Dt),ce=!1,dt=new ri,gt=new pl,q=!1,ht=!1,Q=new $t,yt=new L,ft=new Te,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function kt(){return z===null?At:1}let O=i;function ie(A,W){return e.getContext(A,W)}let Kt,Yt,St,Se,Jt,se,I,T,K,Mt,ut,Nt,Ft,ot,lt,Ut,k,E,U,Y,$,J,rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),O===null){let W="webgl2";if(O=ie(W,A),O===null)throw ie(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),he("WebGLRenderer: "+A.message),A}function Ct(){Kt=new Ry(O),Kt.init(),$=new hM(O,Kt),Yt=new xy(O,Kt,t,$),St=new lM(O,Kt),Yt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),N=O.createFramebuffer(),H=O.createFramebuffer(),V=O.createFramebuffer(),Se=new Iy(O),Jt=new Z_,se=new cM(O,Kt,St,Jt,Yt,$,Se),I=new Ay(R),T=new Pg(O),J=new my(O,T),K=new Cy(O,T,Se,J),Mt=new Dy(O,K,T,J,Se),E=new Ly(O,Yt,se),lt=new yy(Jt),ut=new Y_(R,I,Kt,Yt,J,lt),Nt=new pM(R,Jt),Ft=new J_,ot=new nM(Kt),k=new py(R,I,St,Mt,p,l),Ut=new aM(R,Mt,Yt),rt=new mM(O,Se,Yt,St),U=new gy(O,Kt,Se),Y=new Py(O,Kt,Se),Se.programs=ut.programs,R.capabilities=Yt,R.extensions=Kt,R.properties=Jt,R.renderLists=Ft,R.shadowMap=Ut,R.state=St,R.info=Se}x!==Bn&&(P=new Uy(x,e.width,e.height,a,s,r));let ct=new Pu(R,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(A){A===void 0||A===At||(At=A,this.setSize(bt,Dt,!1))},this.getSize=function(A){return A.set(bt,Dt)},this.setSize=function(A,W,st=!0){if(ct.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Dt=W,e.width=Math.floor(A*At),e.height=Math.floor(W*At),st===!0&&(e.style.width=A+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(bt*At,Dt*At).floor()},this.setDrawingBufferSize=function(A,W,st){bt=A,Dt=W,At=st,e.width=Math.floor(A*st),e.height=Math.floor(W*st),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(x===Bn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,W,st,tt){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,W,st,tt),St.viewport(nt.copy(Ht).multiplyScalar(kt()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,W,st,tt){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,W,st,tt),St.scissor(pt.copy(te).multiplyScalar(kt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){St.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,st=!0){let tt=0;if(A){let et=!1;if(z!==null){let Bt=z.texture.format;et=m.has(Bt)}if(et){let Bt=z.texture.type,jt=g.has(Bt),zt=k.getClearColor(),Xt=k.getClearAlpha(),oe=zt.r,de=zt.g,Ee=zt.b;jt?(_[0]=oe,_[1]=de,_[2]=Ee,_[3]=Xt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=oe,M[1]=de,M[2]=Ee,M[3]=Xt,O.clearBufferiv(O.COLOR,0,M))}else tt|=O.COLOR_BUFFER_BIT}W&&(tt|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),P!==null&&P.dispose(),k.dispose(),Ft.dispose(),ot.dispose(),se.dispose(),Jt.dispose(),I.dispose(),Mt.dispose(),K.dispose(),J.dispose(),rt.dispose(),ut.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ei),ct.removeEventListener("sessionend",ur),ni.stop()};function Zt(A){A.preventDefault(),du("WebGLRenderer: Context Lost."),C=!0}function Vt(){du("WebGLRenderer: Context Restored."),C=!1;let A=Se.autoReset,W=Ut.enabled,st=Ut.autoUpdate,tt=Ut.needsUpdate,et=Ut.type;Ct(),Se.autoReset=A,Ut.enabled=W,Ut.autoUpdate=st,Ut.needsUpdate=tt,Ut.type=et}function Pt(A){he("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let W=A.target;W.removeEventListener("dispose",j),It(W)}function It(A){xe(A),Jt.remove(A)}function xe(A){let W=Jt.get(A).programs;W!==void 0&&(W.forEach(function(st){ut.releaseProgram(st)}),(A.isShaderMaterial||A.isNodeMaterial)&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,st,tt,et,Bt){W===null&&(W=Et);let jt=et.isMesh&&et.matrixWorld.determinantAffine()<0,zt=o0(A,W,st,tt,et);St.setMaterial(tt,jt);let Xt=st.index,oe=1;if(tt.wireframe===!0){if(Xt=K.getWireframeAttribute(st),Xt===void 0)return;oe=2}let de=st.drawRange,Ee=st.attributes.position,ee=de.start*oe,Me=(de.start+de.count)*oe;Bt!==null&&(ee=Math.max(ee,Bt.start*oe),Me=Math.min(Me,(Bt.start+Bt.count)*oe)),Xt!==null?(ee=Math.max(ee,0),Me=Math.min(Me,Xt.count)):Ee!=null&&(ee=Math.max(ee,0),Me=Math.min(Me,Ee.count));let je=Me-ee;if(je<0||je===1/0)return;J.setup(et,tt,zt,st,Xt);let ze,Oe=U;if(Xt!==null&&(ze=T.get(Xt),Oe=Y,Oe.setIndex(ze)),et.isMesh)tt.wireframe===!0?(St.setLineWidth(tt.wireframeLinewidth*kt()),Oe.setMode(O.LINES)):Oe.setMode(O.TRIANGLES);else if(et.isLine){let bn=tt.linewidth;bn===void 0&&(bn=1),St.setLineWidth(bn*kt()),et.isLineSegments?Oe.setMode(O.LINES):et.isLineLoop?Oe.setMode(O.LINE_LOOP):Oe.setMode(O.LINE_STRIP)}else et.isPoints?Oe.setMode(O.POINTS):et.isSprite&&Oe.setMode(O.TRIANGLES);if(et.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let bn=et._multiDrawStarts,Qt=et._multiDrawCounts,In=et._multiDrawCount,Ie=Xt?T.get(Xt).bytesPerElement:1,Bs=Jt.get(tt).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)Bs.setValue(O,"_gl_DrawID",Sn),Oe.render(bn[Sn]/Ie,Qt[Sn])}else if(et.isInstancedMesh)Oe.renderInstances(ee,je,et.count);else if(st.isInstancedBufferGeometry){let bn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Qt=Math.min(st.instanceCount,bn);Oe.renderInstances(ee,je,Qt)}else Oe.render(ee,je)};function fn(A,W,st,tt){F!==null&&A.isNodeMaterial&&F.setObject(tt,A),q===!0&&lt.setState(A,st,!1),A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,io(A,W,tt),A.side=ws,A.needsUpdate=!0,io(A,W,tt),A.side=gn):io(A,W,tt)}this.compile=function(A,W,st=null){st===null&&(st=A),F!==null&&F.renderStart(A,W,st),b=ot.get(st),b.init(W),S.push(b),st.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),A!==st&&A.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,q=lt.init(this.clippingPlanes,ht),q===!0&&lt.setGlobalState(this.clippingPlanes,W),F!==null&&Ut.render(b.state.shadowsArray,st,W);let tt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Bt=et.material;if(Bt)if(Array.isArray(Bt))for(let jt=0;jt<Bt.length;jt++){let zt=Bt[jt];fn(zt,st,W,et),tt.add(zt)}else fn(Bt,st,W,et),tt.add(Bt)}),b=S.pop(),F!==null&&F.renderEnd(),tt},this.compileAsync=function(A,W,st=null){let tt=this.compile(A,W,st);return new Promise(et=>{function Bt(){if(tt.forEach(function(jt){let Xt=Jt.get(jt).currentProgram;(Xt===void 0||Xt.isReady())&&tt.delete(jt)}),tt.size===0){et(A);return}setTimeout(Bt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let vn=null;function en(A){vn&&vn(A)}function ei(){ni.stop()}function ur(){ni.start()}let ni=new Ip;ni.setAnimationLoop(en),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(A){vn=A,ct.setAnimationLoop(A),A===null?ni.stop():ni.start()},ct.addEventListener("sessionstart",ei),ct.addEventListener("sessionend",ur),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(A,W);let st=ct.enabled===!0&&ct.isPresenting===!0,tt=P!==null&&(z===null||st)&&P.begin(R,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,W,z),b=ot.get(A,S.length),b.init(W),b.state.textureUnits=se.getTextureUnits(),S.push(b),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?gt.setFromArrayCamera(W):dt.setFromProjectionMatrix(Q,si,W.reversedDepth),ht=this.localClippingEnabled,q=lt.init(this.clippingPlanes,ht),w=Ft.get(A,y.length),w.init(),y.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&Gn(jt,W,-1/0,R.sortObjects)}Gn(A,W,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Rt,le),Lt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Lt&&k.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),q===!0&&lt.beginShadows();let et=b.state.shadowsArray;if(Ut.render(et,A,W),q===!0&&lt.endShadows(),(tt&&P.hasRenderPass())===!1){let jt=w.opaque,zt=w.transmissive;if(b.setupLights(),W.isArrayCamera){let Xt=W.cameras;if(zt.length>0)for(let oe=0,de=Xt.length;oe<de;oe++){let Ee=Xt[oe];bf(jt,zt,A,Ee)}Lt&&k.render(A);for(let oe=0,de=Xt.length;oe<de;oe++){let Ee=Xt[oe];no(w,A,Ee,Ee.viewport)}}else zt.length>0&&bf(jt,zt,A,W),Lt&&k.render(A),no(w,A,W)}z!==null&&G===0&&(se.updateMultisampleRenderTarget(z),se.updateRenderTargetMipmap(z)),tt&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,W),J.resetDefaultState(),D=-1,X=null,S.pop(),S.length>0?(b=S[S.length-1],se.setTextureUnits(b.state.textureUnits),q===!0&&lt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,F!==null&&F.renderEnd()};function Gn(A,W,st,tt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let jt=W.isArrayCamera?gt:dt;if(!A.frustumCulled||A.intersectsFrustum(jt)){tt&&ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);let zt=Mt.update(A),Xt=A.material;Xt.visible&&w.push(A,zt,Xt,st,ft.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let jt=W.isArrayCamera?gt:dt;if(!A.frustumCulled||A.intersectsFrustum(jt)){let zt=Mt.update(A),Xt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ft.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),ft.copy(zt.boundingSphere.center)),ft.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(Xt)){let oe=zt.groups;for(let de=0,Ee=oe.length;de<Ee;de++){let ee=oe[de],Me=Xt[ee.materialIndex];Me&&Me.visible&&w.push(A,zt,Me,st,ft.z,ee,W)}}else Xt.visible&&w.push(A,zt,Xt,st,ft.z,null,W)}}}let Bt=A.children;for(let jt=0,zt=Bt.length;jt<zt;jt++)Gn(Bt[jt],W,st,tt)}function no(A,W,st,tt){let{opaque:et,transmissive:Bt,transparent:jt}=A;b.setupLightsView(st),q===!0&&lt.setGlobalState(R.clippingPlanes,st),tt&&St.viewport(nt.copy(tt)),et.length>0&&Ma(et,W,st),Bt.length>0&&Ma(Bt,W,st),jt.length>0&&Ma(jt,W,st),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function bf(A,W,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let ee=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new Xn(1,1,{generateMipmaps:!0,type:ee?wi:Bn,minFilter:Qs,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[tt.id],jt=tt.viewport||nt;Bt.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let zt=R.getRenderTarget(),Xt=R.getActiveCubeFace(),oe=R.getActiveMipmapLevel();R.setRenderTarget(Bt),R.getClearColor(Z),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),Lt&&k.render(st);let de=R.toneMapping;R.toneMapping=zi;let Ee=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),q===!0&&lt.setGlobalState(R.clippingPlanes,tt),Ma(A,st,tt),se.updateMultisampleRenderTarget(Bt),se.updateRenderTargetMipmap(Bt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Me=0,je=W.length;Me<je;Me++){let ze=W[Me],{object:Oe,geometry:bn,material:Qt,group:In}=ze;if(Qt.side===gn&&Oe.layers.test(tt.layers)){let Ie=Qt.side;Qt.side=Un,Qt.needsUpdate=!0,Sf(Oe,st,tt,bn,Qt,In),Qt.side=Ie,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(se.updateMultisampleRenderTarget(Bt),se.updateRenderTargetMipmap(Bt))}R.setRenderTarget(zt,Xt,oe),R.setClearColor(Z,at),Ee!==void 0&&(tt.viewport=Ee),R.toneMapping=de}function Ma(A,W,st){let tt=W.isScene===!0?W.overrideMaterial:null;for(let et=0,Bt=A.length;et<Bt;et++){let jt=A[et],{object:zt,geometry:Xt,group:oe}=jt,de=jt.material;de.allowOverride===!0&&tt!==null&&(de=tt),zt.layers.test(st.layers)&&Sf(zt,W,st,Xt,de,oe)}}function Sf(A,W,st,tt,et,Bt){F!==null&&et.isNodeMaterial&&F.setObject(A,et),A.onBeforeRender(R,W,st,tt,et,Bt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(R,W,st,tt,A,Bt),et.transparent===!0&&et.side===gn&&et.forceSinglePass===!1?(et.side=Un,et.needsUpdate=!0,R.renderBufferDirect(st,W,tt,et,A,Bt),et.side=ws,et.needsUpdate=!0,R.renderBufferDirect(st,W,tt,et,A,Bt),et.side=gn):R.renderBufferDirect(st,W,tt,et,A,Bt),A.onAfterRender(R,W,st,tt,et,Bt)}function Ef(A){let W=0;for(let st of A)st.texture!==null&&W++;return W}function io(A,W,st){W.isScene!==!0&&(W=Et);let tt=Jt.get(A),et=b.state.lights,Bt=b.state.shadowsArray,jt=et.state.version,zt=ut.getParameters(A,et.state,Bt,W,st,b.state.lightProbeGridArray),Xt=ut.getProgramCacheKey(zt),oe=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,tt.fog=W.fog;let de=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=I.get(A.envMap||tt.environment,de),tt.envMapRotation=tt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,oe===void 0&&(A.addEventListener("dispose",j),oe=new Map,tt.programs=oe,tt.programVariants=new Map);let Ee=oe.get(Xt);if(Ee!==void 0){if(tt.currentProgram===Ee&&tt.lightsStateVersion===jt)return Tf(A,zt),Ee}else zt.uniforms=ut.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,st,zt),A.onBeforeCompile(zt,R),Ee=ut.acquireProgram(zt,Xt),oe.set(Xt,Ee),tt.uniforms=zt.uniforms;let ee=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=lt.uniform),Tf(A,zt),tt.needsLights=l0(A),tt.lightsStateVersion=jt,tt.needsLights&&(ee.ambientLightColor.value=et.state.ambient,ee.sunLights.value=et.state.sun,ee.sunLightShadows.value=et.state.sunShadow,ee.directionalLights.value=et.state.directional,ee.directionalLightShadows.value=et.state.directionalShadow,ee.spotLights.value=et.state.spot,ee.spotLightShadows.value=et.state.spotShadow,ee.rectAreaLights.value=et.state.rectArea,ee.ltc_1.value=et.state.rectAreaLTC1,ee.ltc_2.value=et.state.rectAreaLTC2,ee.pointLights.value=et.state.point,ee.pointLightShadows.value=et.state.pointShadow,ee.hemisphereLights.value=et.state.hemi,ee.sunShadowMatrix.value=et.state.sunShadowMatrix,ee.sunShadowCascade.value=et.state.sunShadowCascade,ee.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ee.spotLightMatrix.value=et.state.spotLightMatrix,ee.spotLightMap.value=et.state.spotLightMap,ee.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=Ef(b.state.lightProbeGridArray),tt.currentProgram=Ee,tt.uniformsList=null,Ee}function r0(A,W,st,tt,et){let Bt=Jt.get(A),jt=Bt.currentProgram.id+","+tt+","+et,zt=Bt.programVariants.get(jt);return zt===void 0?(zt=io(A,W,st),Bt.programVariants.set(jt,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=tt,Bt.toneMapping=et),zt}function wf(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Tf(A,W){let st=Jt.get(A);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function o0(A,W,st,tt,et){W.isScene!==!0&&(W=Et),se.resetTextureUnits();let Bt=W.fog,jt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?W.environment:null,zt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:we.workingColorSpace,Xt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,oe=I.get(tt.envMap||jt,Xt),de=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Ee=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ee=!!st.morphAttributes.position,Me=!!st.morphAttributes.normal,je=!!st.morphAttributes.color,ze=zi;tt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ze=R.toneMapping);let Oe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,bn=Oe!==void 0?Oe.length:0,Qt=Jt.get(tt),In=b.state.lights;if(q===!0&&(ht===!0||A!==X)){let We=A===X&&tt.id===D;lt.setState(tt,A,We)}let Ie=!1,Bs=!1;tt.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==In.state.version||et.isBatchedMesh&&Qt.batching===!1||!et.isBatchedMesh&&Qt.batching===!0||et.isBatchedMesh&&Qt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Qt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Qt.instancing===!1||!et.isInstancedMesh&&Qt.instancing===!0||et.isSkinnedMesh&&Qt.skinning===!1||!et.isSkinnedMesh&&Qt.skinning===!0||et.isInstancedMesh&&Qt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Qt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Qt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Qt.instancingMorph===!1&&et.morphTexture!==null||Qt.envMap!==oe||tt.fog===!0&&Qt.fog!==Bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==lt.numPlanes||Qt.numIntersection!==lt.numIntersection)||Qt.vertexAlphas!==de||Qt.vertexTangents!==Ee||Qt.morphTargets!==ee||Qt.morphNormals!==Me||Qt.morphColors!==je||Qt.morphTargetsCount!==bn||Qt.numLightProbeGrids!==Ef(b.state.lightProbeGridArray)?Ie=!0:(Qt.outputColorSpace!==zt||Qt.toneMapping!==ze)&&(Bs=!0):(Ie=!0,Qt.__version=tt.version);let Sn=Qt.currentProgram;(Ie===!0||Bs===!0)&&(Sn=Bs===!0?r0(tt,W,et,zt,ze):io(tt,W,et),F&&tt.isNodeMaterial&&F.onUpdateProgram(tt,Sn,Qt));let va=!1,ps=!1,zs=!1,Ce=Sn.getUniforms(),dn=Qt.uniforms;if(St.useProgram(Sn.program)&&(va=!0,ps=!0,zs=!0),tt.id!==D&&(D=tt.id,ps=!0),va||X!==A){St.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ce.setValue(O,"projectionMatrix",A.projectionMatrix),Ce.setValue(O,"viewMatrix",A.matrixWorldInverse);let ln=Ce.map.cameraPosition;ln!==void 0&&ln.setValue(O,yt.setFromMatrixPosition(A.matrixWorld)),Yt.logarithmicDepthBuffer&&Ce.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ce.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,ps=!0,zs=!0)}if(Qt.needsLights&&(In.state.sunShadowMap.length>0&&Ce.setValue(O,"sunShadowMap",In.state.sunShadowMap,se),In.state.directionalShadowMap.length>0&&Ce.setValue(O,"directionalShadowMap",In.state.directionalShadowMap,se),In.state.spotShadowMap.length>0&&Ce.setValue(O,"spotShadowMap",In.state.spotShadowMap,se),In.state.pointShadowMap.length>0&&Ce.setValue(O,"pointShadowMap",In.state.pointShadowMap,se)),et.isSkinnedMesh){Ce.setOptional(O,et,"bindMatrix"),Ce.setOptional(O,et,"bindMatrixInverse");let We=et.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ce.setValue(O,"boneTexture",We.boneTexture,se))}et.isBatchedMesh&&(Ce.setOptional(O,et,"batchingTexture"),Ce.setValue(O,"batchingTexture",et._matricesTexture,se),Ce.setOptional(O,et,"batchingIdTexture"),Ce.setValue(O,"batchingIdTexture",et._indirectTexture,se),Ce.setOptional(O,et,"batchingColorTexture"),et._colorsTexture!==null&&Ce.setValue(O,"batchingColorTexture",et._colorsTexture,se));let gi=st.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&E.update(et,st,Sn),(ps||Qt.receiveShadow!==et.receiveShadow)&&(Qt.receiveShadow=et.receiveShadow,Ce.setValue(O,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&W.environment!==null&&(dn.envMapIntensity.value=W.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=xM()),ps){if(Ce.setValue(O,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&a0(dn,zs),Bt&&tt.fog===!0&&Nt.refreshFogUniforms(dn,Bt),Nt.refreshMaterialUniforms(dn,tt,At,Dt,b.state.transmissionRenderTarget[A.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let We=v,ln=0;for(let Pi of b.state.lightProbeGridArray)Pi.texture!==null&&(We.textures[ln]=Pi.texture,We.min[ln]=Pi.boundingBox.min,We.max[ln]=Pi.boundingBox.max,We.resolution[ln]=Pi.resolution,We.intensity[ln]=Pi.intensity,ln++);for(let Pi in We)We[Pi].length=ln;dn.probesSH.value=We.textures,dn.probesMin.value=We.min,dn.probesMax.value=We.max,dn.probesResolution.value=We.resolution,dn.probesIntensity.value=We.intensity}Xr.upload(O,wf(Qt),dn,se)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Xr.upload(O,wf(Qt),dn,se),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ce.setValue(O,"center",et.center),Ce.setValue(O,"modelViewMatrix",et.modelViewMatrix),Ce.setValue(O,"normalMatrix",et.normalMatrix),Ce.setValue(O,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let We=tt.uniformsGroups;for(let ln=0,Pi=We.length;ln<Pi;ln++){let Rf=We[ln];rt.update(Rf,Sn),rt.bind(Rf,Sn)}}return Sn}function a0(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function l0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,W,st){let tt=Jt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Jt.get(A.texture).__webglTexture=W,Jt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let st=Jt.get(A);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,st=0){z=A,B=W,G=st;let tt=null,et=!1,Bt=!1;if(A){let zt=Jt.get(A);if(zt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(O.FRAMEBUFFER,zt.__webglFramebuffer),nt.copy(A.viewport),pt.copy(A.scissor),it=A.scissorTest,St.viewport(nt),St.scissor(pt),St.setScissorTest(it),D=-1;return}else if(zt.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(zt.__hasExternalTextures)se.rebindTextures(A,Jt.get(A.texture).__webglTexture,Jt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let de=A.depthTexture;if(zt.__boundDepthTexture!==de){if(de!==null&&Jt.has(de)&&(A.width!==de.image.width||A.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}let Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Bt=!0);let oe=Jt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(oe[W])?tt=oe[W][st]:tt=oe[W],et=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?tt=Jt.get(A).__webglMultisampledFramebuffer:Array.isArray(oe)?tt=oe[st]:tt=oe,nt.copy(A.viewport),pt.copy(A.scissor),it=A.scissorTest}else nt.copy(Ht).multiplyScalar(At).round(),pt.copy(te).multiplyScalar(At).round(),it=ce;if(st!==0&&(tt=N),St.bindFramebuffer(O.FRAMEBUFFER,tt)&&St.drawBuffers(A,tt),St.viewport(nt),St.scissor(pt),St.setScissorTest(it),et){let zt=Jt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,st)}else if(Bt){let zt=W;for(let Xt=0;Xt<A.textures.length;Xt++){let oe=Jt.get(A.textures[Xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Xt,oe.__webglTexture,st,zt)}}else if(A!==null&&st!==0){let zt=Jt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,st)}D=-1};function Af(A){let W=Jt.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Yt.textureFormatReadable(A.format),W.__typeReadable=Yt.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,st,tt,et,Bt,jt,zt=0){if(!(A&&A.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Jt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let oe=St.getBoundFramebuffer(O.READ_FRAMEBUFFER);St.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);try{let de=A.textures[zt],Ee=de.format,ee=de.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+zt);let Me=Af(de);if(Me.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-tt&&st>=0&&st<=A.height-et&&O.readPixels(W,st,tt,et,$.convert(Ee),$.convert(ee),Bt)}finally{St.bindFramebuffer(O.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(A,W,st,tt,et,Bt,jt,zt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Jt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(W>=0&&W<=A.width-tt&&st>=0&&st<=A.height-et){let oe=St.getBoundFramebuffer(O.READ_FRAMEBUFFER);St.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let de=A.textures[zt],Ee=de.format,ee=de.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+zt);let Me=Af(de);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.bufferData(O.PIXEL_PACK_BUFFER,Bt.byteLength,O.STREAM_READ),O.readPixels(W,st,tt,et,$.convert(Ee),$.convert(ee),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(O.READ_FRAMEBUFFER,oe);let ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tp(O,ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(je),O.deleteSync(ze),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(A.image.width*tt),Bt=Math.floor(A.image.height*tt),jt=W!==null?W.x:0,zt=W!==null?W.y:0;se.setTexture2D(A,0),St.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,st,0,0,jt,zt,et,Bt),St.unbindTexture()},this.copyTextureToTexture=function(A,W,st=null,tt=null,et=0,Bt=0){let jt,zt,Xt,oe,de,Ee,ee,Me,je,ze=A.isCompressedTexture?A.mipmaps[Bt]:A.image;if(st!==null)jt=st.max.x-st.min.x,zt=st.max.y-st.min.y,Xt=st.isBox3?st.max.z-st.min.z:1,oe=st.min.x,de=st.min.y,Ee=st.isBox3?st.min.z:0;else{let Ce=Math.pow(2,-et);jt=Math.floor(A.width*Ce),zt=Math.floor(A.height*Ce),A.isDataArrayTexture?Xt=ze.depth:A.isData3DTexture?Xt=Math.floor(ze.depth*Ce):Xt=1,oe=0,de=0,Ee=0}tt!==null?(ee=tt.x,Me=tt.y,je=tt.z):(ee=0,Me=0,je=0);let Oe=$.convert(W.format),bn=$.convert(W.type),Qt;W.isData3DTexture?(se.setTexture3D(W,0),Qt=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(se.setTexture2DArray(W,0),Qt=O.TEXTURE_2D_ARRAY):(se.setTexture2D(W,0),Qt=O.TEXTURE_2D),St.activeTexture(O.TEXTURE0),St.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),St.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),St.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let In=St.getParameter(O.UNPACK_ROW_LENGTH),Ie=St.getParameter(O.UNPACK_IMAGE_HEIGHT),Bs=St.getParameter(O.UNPACK_SKIP_PIXELS),Sn=St.getParameter(O.UNPACK_SKIP_ROWS),va=St.getParameter(O.UNPACK_SKIP_IMAGES);St.pixelStorei(O.UNPACK_ROW_LENGTH,ze.width),St.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ze.height),St.pixelStorei(O.UNPACK_SKIP_PIXELS,oe),St.pixelStorei(O.UNPACK_SKIP_ROWS,de),St.pixelStorei(O.UNPACK_SKIP_IMAGES,Ee);let ps=A.isDataArrayTexture||A.isData3DTexture,zs=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Ce=Jt.get(A),dn=Jt.get(W),gi=Jt.get(Ce.__renderTarget),We=Jt.get(dn.__renderTarget);St.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ln=0;ln<Xt;ln++)ps&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(A).__webglTexture,et,Ee+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(W).__webglTexture,Bt,je+ln)),O.blitFramebuffer(oe,de,oe+jt,de+zt,ee,Me,ee+jt,Me+zt,O.DEPTH_BUFFER_BIT,O.NEAREST);St.bindFramebuffer(O.READ_FRAMEBUFFER,null),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||Jt.has(A)){let Ce=Jt.get(A),dn=Jt.get(W);St.bindFramebuffer(O.READ_FRAMEBUFFER,H),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let gi=0;gi<Xt;gi++)ps?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,et,Ee+gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,et),zs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,Bt,je+gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,Bt),et!==0?O.blitFramebuffer(oe,de,oe+jt,de+zt,ee,Me,ee+jt,Me+zt,O.COLOR_BUFFER_BIT,O.NEAREST):zs?O.copyTexSubImage3D(Qt,Bt,ee,Me,je+gi,oe,de,jt,zt):O.copyTexSubImage2D(Qt,Bt,ee,Me,oe,de,jt,zt);St.bindFramebuffer(O.READ_FRAMEBUFFER,null),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else zs?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Qt,Bt,ee,Me,je,jt,zt,Xt,Oe,bn,ze.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Qt,Bt,ee,Me,je,ze.width,ze.height,Xt,Oe,ze.data):O.texSubImage3D(Qt,Bt,ee,Me,je,jt,zt,Xt,Oe,bn,ze):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Bt,ee,Me,jt,zt,Oe,bn,ze.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Bt,ee,Me,ze.width,ze.height,Oe,ze.data):O.texSubImage2D(O.TEXTURE_2D,Bt,ee,Me,jt,zt,Oe,bn,ze);St.pixelStorei(O.UNPACK_ROW_LENGTH,In),St.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie),St.pixelStorei(O.UNPACK_SKIP_PIXELS,Bs),St.pixelStorei(O.UNPACK_SKIP_ROWS,Sn),St.pixelStorei(O.UNPACK_SKIP_IMAGES,va),Bt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&O.generateMipmap(Qt),St.unbindTexture()},this.initRenderTarget=function(A){Jt.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),St.unbindTexture()},this.resetState=function(){B=0,G=0,z=null,St.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ue={left:-1100,right:3320,top:-800,bottom:2350},Zr={left:-1100,right:2e3,top:-800,bottom:1400},Fn={left:348,right:350,top:680,bottom:590},yM=38,Pc=28,Fe=14;var _n={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},Vp=["squirrel","duck","rabbit","cat","corgi"],Cs=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],Be={x:226,y:322,rx:101,ry:73},Ye={x:-620,y:420,rx:190,ry:118},_M=[Be,Ye],qe={x:305,y:156,doorY:218};var Wp=1250;var sr={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var Iu=(n,t)=>Math.hypot((t.x-n.x)/n.rx,(t.y-n.y)/n.ry),MM=n=>Iu(Be,n)<=Iu(Ye,n)?Be:Ye;function Lu(n){if(!vM(n)){let s=MM(n),r=s===Ye?.68:.42;return{x:s.x+(n.x-s.x)*r,y:s.y+(n.y-s.y)*r}}let{x:t,y:e}=n,i=Math.hypot(t-Re.x,e-Re.y)||1;return n.ride==="boat"?{x:t+(n.facing||1)*78,y:e+34,sea:!0}:Nu(n)?e>an.bottom-60?{x:t,y:e+95,sea:!0}:{x:an.x+(t<an.x?-115:115),y:e+12,sea:!0}:i<=Re.r?{x:Re.x+(t-Re.x)/i*(Re.r+65),y:Re.y+(e-Re.y)/i*(Re.r+65),sea:!0}:{x:t,y:rs(t)+68,sea:!0}}var vM=n=>n.y>1600&&(n.ride==="boat"||!as(n)&&(Nu(n)?n.y>rs(n.x)+20:n.y<rs(n.x)&&rs(n.x)-n.y<95||Math.hypot(n.x-Re.x,n.y-Re.y)>Re.r-60&&Math.hypot(n.x-Re.x,n.y-Re.y)<=Re.r));var bM=(n,t,[e,i],[s,r])=>{let o=s-e,a=r-i,l=Math.min(1,Math.max(0,((n-e)*o+(t-i)*a)/(o*o+a*a)));return Math.sqrt((n-e-o*l)**2+(t-i-a*l)**2)},SM=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],EM=n=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,i],s)=>{let[r,o]=t[s];return[[r*.75+e*.25,o*.75+i*.25],[r*.25+e*.75,o*.25+i*.75]]}),t.at(-1)],n),wM=SM.map(EM),TM=wM.map(n=>({steps:n.slice(1).map((t,e)=>[n[e],t]),left:Math.min(...n.map(([t])=>t)),right:Math.max(...n.map(([t])=>t)),top:Math.min(...n.map(([,t])=>t)),bottom:Math.max(...n.map(([,t])=>t))}));function Rs(n,t,e=1/0){let i=e;for(let{steps:s,left:r,right:o,top:a,bottom:l}of TM)if(!(Math.max(r-n,n-o,a-t,t-l)>=i))for(let[c,h]of s)i=Math.min(i,bM(n,t,c,h));return i}var sn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([n,t])=>({x:n,y:t})),ss={x:1004,y:880,left:920,right:1088,top:655,bottom:1105},Du=(n,t)=>t<9?{x:sn[n].x+(t%3-1)*62,y:sn[n].y-31+Math.floor(t/3)*62}:{x:ss.x+(t-9.5)*100,y:ss.y+(n-2.5)*76},Vi={x:860,y:1230},os={base:1740,waves:[[28,230],[9,97]]},rs=n=>os.base+os.waves.reduce((t,[e,i])=>t+Math.sin(n/i)*e,0),ir=1430,Re={x:1240,y:2110,r:120},an={x:640,half:30,top:1640,bottom:1905},Nu=({x:n,y:t})=>Math.abs(n-an.x)<an.half&&t>an.top&&t<an.bottom;function as(n){return n.y>os.base-40&&n.y>rs(n.x)&&!Nu(n)&&Math.hypot(n.x-Re.x,n.y-Re.y)>Re.r}var ci={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var Xp=Object.values(ci).flatMap(({yard:n})=>n?[n]:[]),Ti={x:2680,y:1200,rx:500,ry:158,half:46};function Ps(n){let t=1+Math.sin(n*3)*.045,e=1+Math.cos(n*4)*.07;return{x:Ti.x+Math.sin(n)*Ti.rx*t,y:Ti.y-Math.cos(n)*Ti.ry*e}}var Gp=Array.from({length:160},(n,t)=>({turn:t/160*Math.PI*2,...Ps(t/160*Math.PI*2)}));function Uu({x:n,y:t}){let e=Gp[0],i=1/0;for(let s of Gp){let r=Math.hypot(s.x-n,s.y-t);r<i&&(i=r,e=s)}return{turn:e.turn,off:i}}var AM=(n,t)=>Math.hypot((n-Ti.x)/(Ti.rx+90),(t-Ti.y)/(Ti.ry+80))<1,ai={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"}};function Is({x:n,y:t}){return n>-40&&n<940&&t>-40&&t<600?"village":t>ir?"beach":n>2040?"park":n<0?t>700?"mushroom":"maple":n>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var un={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var qp=(n,t,e)=>n>un.wall[0]-e&&n<un.wall[2]+e&&t>un.wall[1]-e&&t<un.wall[3]+e;function li(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Nc=(()=>{let n=li(77),t=[];for(let i=Zr.top+40;i<Zr.bottom-20;i+=86)for(let s=Zr.left+40;s<Zr.right-20;s+=90){let r=Math.round(s+(n()-.5)*52),o=Math.round(i+(n()-.5)*50),a=n(),l=.85+n()*.4,c=n()*6.28,h=Is({x:r,y:o}),{tree:f}=ai[h];r>-70&&r<970&&o>-70&&o<630||h==="farm"&&(o<1150||a>.4)||a>(h==="savanna"?.42:.8)||Rs(r,o)<52||Iu(Ye,{x:r,y:o})<1.3||Math.abs(r-Vi.x)<190&&o>Vi.y-110||qp(r,o,50)||r>ss.left-20&&r<ss.right+20&&o>ss.top-20&&o<ss.bottom+20||Object.values(ai).some(u=>u.r&&Math.hypot(r-u.x,o-u.y)<u.r+20)||t.push({x:r,y:o,size:l,turn:c,kind:f??"leafy"})}let e=li(78);for(let i=Ue.top+40;i<ir-20;i+=88)for(let s=Zr.right+20;s<Ue.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),o=Math.round(i+(e()-.5)*46),a=e(),l=.8+e()*.35,c=e()*6.28,h=o<-330||r>3270||r<2110;a>(h?.7:.3)||Rs(r,o,60)<52||AM(r,o)||o>ir-40||Xp.some(([f,u,d,p])=>r>f-46&&r<d+46&&o>u-46&&o<p+70)||t.push({x:r,y:o,size:l,turn:c,kind:"leafy"})}for(let i=Ue.left+60;i<Ue.right-60;i+=135){let s=Math.round(i+(e()-.5)*90),r=Math.round(1475+e()*150),o=.85+e()*.35,a=e()*6.28;e()>.72||Rs(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:o,turn:a,kind:"palm"})}return t})(),Dc=80,Lc=new Map,RM=13;for(let n of Nc){let t=Math.floor(n.x/Dc)+","+Math.floor(n.y/Dc);Lc.has(t)||Lc.set(t,[]),Lc.get(t).push(n)}function CM(n,t){let e=RM+Fe,i=Math.floor(n/Dc),s=Math.floor(t/Dc);for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)for(let a of Lc.get(i+r+","+(s+o))??[])if(Math.hypot(n-a.x,t-a.y)<e)return!0;return!1}var Ic=(n,t)=>Math.abs(n-t)<yM-Fe/2;function PM(n,t){let e=Pc,i=900-Pc,s=Pc,r=560-Pc;return n<e-Fe||n>i+Fe||t<s-Fe||t>r+Fe?!1:Math.abs(n-e)<Fe?!Ic(t,Fn.left):Math.abs(n-i)<Fe?!Ic(t,Fn.right):Math.abs(t-s)<Fe?!Ic(n,Fn.top):Math.abs(t-r)<Fe?!Ic(n,Fn.bottom):!1}function Yp(n,t){if(n<Ue.left+Fe||n>Ue.right-Fe||t<Ue.top+Fe||t>Ue.bottom-Fe||PM(n,t))return!1;if(n>Zr.right){for(let[e,i,s,r]of Xp)if(n>e-Fe&&n<s+Fe&&t>i-Fe&&t<r+Fe)return!1}for(let e of _M)if(((n-e.x)/(e.rx+Fe))**2+((t-e.y)/(e.ry+Fe))**2<1)return!1;return n<0||n>900||t<0||t>560?!CM(n,t)&&!(Math.abs(n-Vi.x)<66+Fe&&Math.abs(t-Vi.y)<46+Fe)&&!qp(n,t,Fe):Math.abs(n-qe.x)<55+Fe&&t>qe.y-55-Fe&&t<qe.y+36+Fe||Cs.some(([e,i])=>Math.hypot(n-e,t-i)<24+Fe)?!1:!Object.values(_n).some(e=>Math.hypot(n-e.x,t-e.y)<43+Fe)}var Zp={swim:.62,bike:1.8,boat:1.45};var zn={x:174,y:444};var $r={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:!0},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:!0},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:!0},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:!0},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:!0},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:!0},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18}};var Fu;function $p(n="/models.bin"){return Fu??=fetch(n).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(IM).catch(t=>{throw Fu=void 0,t}),Fu}function IM(n){let t=new DataView(n).getUint32(4,!0),{unit:e,meshes:i,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),r=Math.ceil((8+t)/4)*4,o={};for(let a of i){let l=new Pe,c=new Int16Array(n,r+a.p,a.v*3);if(l.setAttribute("position",new ke(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new ke(new Int8Array(n,r+a.n,a.v*3),3,!0)),l.setIndex(new ke(new Uint16Array(n,r+a.x,a.i),1)),a.j!==void 0&&(l.setAttribute("skinIndex",new ke(new Uint8Array(n,r+a.j,a.v*4),4)),l.setAttribute("skinWeight",new ke(new Uint8Array(n,r+a.w,a.v*4),4,!0))),a.c!==void 0){let h=new Uint8Array(n,r+a.c,a.v*3);l.setAttribute("color",new ke(Float32Array.from(h,f=>f<10?f/255/12.92:((f/255+.055)/1.055)**2.4),3))}o[a.name]=l}return{...s,geometry:o}}var rr;function LM(){if(rr)return rr;let n=64,t=new Uint8Array(n*4),e=(i,s,r)=>{let o=Math.min(1,Math.max(0,(r-i)/(s-i)));return o*o*(3-2*o)};for(let i=0;i<n;i++){let s=i/(n-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),i*4,i*4+4)}return rr=new vi(t,n,1),rr.minFilter=rr.magFilter=on,rr.needsUpdate=!0,rr}var la=n=>Number(n).toFixed(4),Bu=n=>"vec3("+n.map(la).join(",")+")",zu=n=>Bu(new qt(n).toArray());function re({color:n="#ffffff",vertexColors:t=!1,paint:e="",rim:i=.22,sway:s=0,key:r="",...o}={}){let a=new vs({color:n,vertexColors:t,gradientMap:LM(),...o});return a.onBeforeCompile=l=>{l.uniforms.uTime=Wi,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRest = position;
        ${s?`
        #ifdef USE_INSTANCING
          float bend = uTime * 1.3 + instanceMatrix[3].x * .9 + instanceMatrix[3].z * .7;
        #else
          float bend = uTime * 1.3 + modelMatrix[3].x * .9 + modelMatrix[3].z * .7;
        #endif
        float lift = max(0., position.y);
        transformed.x += sin(bend) * lift * ${la(s)};
        transformed.z += cos(bend * .8) * lift * ${la(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${la(i)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>[e,i,s,r].join("|"),a}var Wi={value:0},Ou=new WeakMap;function Ai(n){if(!Ou.has(n)){let t=n.clone();t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,Ou.set(n,t)}return Ou.get(n)}var hi={repeated:new Zs,boned:new Zs};function Jp(n){return`diffuseColor.rgb = ${zu(n.coat)};`+n.paint.map(([t,e,i,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${zu(i)}, blob(${r?"p":"m"}, ${Bu(t)}, ${Bu(e)}, ${la(s)}));`).join(`
`)}var tn=(n,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${zu(n)}, ${t});`,Kp={vest:tn("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+tn("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+tn("#4f8f45","smoothstep(.1,.5,s)")+tn("#ff7d7a","smoothstep(.5,.485,p.y)")+tn("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:tn("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+tn("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+tn("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:tn("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+tn("#3f6fb5","smoothstep(.76,.78,p.y)")+tn("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:tn("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+tn("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+tn("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:tn("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+tn("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+tn("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+tn("#e9fbff","smoothstep(.12,.07,wave)")+tn("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+tn("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+tn("#6b4226","smoothstep(.36,.31,d)")+tn("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);"};function Ls(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=jp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=jp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function jp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var DM=new Float64Array(1),XS=new Int32Array(DM.buffer);var ne=(n,t,e,i,s=1,r=1,o=1,a=14)=>new me(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i),qi=(n,t,e,i=0,s=0,r=0,o=18)=>new be(n,t,e,o).translate(i,s,r),Ri=(n,t,e=0,i=0,s=0,r=18)=>new Ae(n,t,r).translate(e,i,s),or=(n,t,e=0,i=0,s=0)=>new ge(n,t,8,28).rotateX(Math.PI/2).translate(e,i,s),Xi=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),ku=(n,t=.03)=>{let e=new Nn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Si(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-t/2)},tm=(n,t,e,i,s=0)=>ku([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(n,n,n).rotateY(s).translate(t,e,i),ca=(n,t=1.32)=>[1,-1].map(e=>[new Tn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]),Hu={beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(n,t)=>{n.rotation.z=Math.sin(t*3.1)*.07,n.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(n,t)=>{n.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(n=>[[ne(.075,n*.24,.37,.19,1,1,.6),"#ffffff"],[ne(.045,n*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new ge(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[qi(.32,.29,.17,0,.07,0,24),"#ffc93c"],[or(.3,.035,0,0,0),"#ffe07a"],...Xi(6,n=>[Ri(.085,.22,Math.sin(n)*.28,.24,Math.cos(n)*.28,8),"#ffc93c"]),...Xi(6,(n,t)=>[ne(.042,Math.sin(n)*.28,.36,Math.cos(n)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...Xi(6,(n,t)=>[ne(.04,Math.sin(n+.52)*.32,.06,Math.cos(n+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[qi(.56,.58,.045,0,0,0,28),"#5a4bb0"],[Ri(.36,.5,0,.25,0,20),"#6c5bd0"],[Ri(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[or(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([n,t,e])=>[new yn(.05).translate(n,t,e),"#ffe27a"]),[ne(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[Ri(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((n,t)=>[or(.23-t*.062,.024,0,n,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...Xi(7,(n,t)=>[ne(.055,Math.cos(n)*.05,.57+t%3*.035,Math.sin(n)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[qi(.3,.29,.24,0,.1,0,22),"#ffffff"],...Xi(6,n=>[ne(.2,Math.sin(n)*.2,.32,Math.cos(n)*.2),"#fdfbf5"]),[ne(.23,0,.42,0),"#ffffff"],[or(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[qi(.66,.7,.035,0,0,0,30),"#f2d58a"],[new ge(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new me(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[or(.372,.045,0,.06,0),"#ff6f8f"],[ne(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...Xi(5,n=>[ne(.05,.33+Math.cos(n)*.07,.16+Math.sin(n)*.07,.2,1,1,.6,7),"#fff6e8"]),[ne(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([n,[t,e,i,s=t]])=>["plush"+n,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,o)=>{r.rotation.z=.06+Math.sin(o*2.6)*.05},pieces:()=>[...n==="lion"?Xi(10,r=>[ne(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[ne(.23,0,.16,0,1,.92,.95),t],[ne(.15,0,.15,.12,1,1,.7),e],[ne(.22,0,.5,.02),t],[ne(.1,0,.44,.18,1.15,.8,.8,10),n==="pig"?"#ff8fab":e],[ne(.03,0,.47,.26,1.3,.9,1,7),n==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[ne(.075,r*.16,.5+i*.5+.14,0,1,n==="bunny"?2.6:n==="koala"?1.3:1,.6,9),s],[ne(n==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[ne(.012,r*.08,.555,n==="panda"?.222:.206,1,1,1,5),"#ffffff"],[ne(.085,r*.23,.2,.08,1,1,1,9),s],[ne(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...Xi(6,(n,t)=>[new me(.4,6,9,n,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new be(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[qi(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[ne(.045,0,0,0,1,1,1,8),"#ff6b5e"],[ne(.17,.17,0,0,1,.1,.32),"#ffd54a"],[ne(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(n,t,e)=>{n.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let n=[[or(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,i=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let o=r/5*Math.PI*2;n.push([ne(.05,i+Math.cos(o)*.055*Math.cos(e),.04+Math.sin(o)*.055,s-Math.cos(o)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}n.push([ne(.036,i*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return n}}},Uc=(n,t,e,i=.05)=>new be(t,e,i,22).rotateX(Math.PI/2).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.615),Gu={shades:()=>[[Uc(1,.165,.145),"#2d2b38"],[Uc(-1,.165,.145),"#2d2b38"],...ca("#2d2b38"),[new Tn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(n=>[ne(.045,n*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[Uc(1,.18,.15),"#ff8f3a"],[Uc(-1,.18,.15),"#ff8f3a"],...[1,-1].map(n=>[new ge(.17,.028,7,24).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.63),"#fff6e8"]),...ca("#fff6e8"),[new Tn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(n=>[ne(.045,n*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(n=>[[new ge(.15,.034,9,24).rotateY(n*.3).translate(n*.24,1.28,.61),"#6cb84e"],[ne(.14,n*.24,1.28,.56,1,1,.62),"#ffffff"],[ne(.065,n*.2,1.25,.645,1,1,.4),"#33303a"],[ne(.02,n*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...ca("#6cb84e"),[new Tn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(n=>[[tm(.175,n*.25,1.28,.62,n*.32),"#ff4d7a"],[ne(.035,n*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...ca("#ff8fae"),[new Tn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[ne(.12,0,1.165,.69),"#ff3b3b"],[ne(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(n=>Xi(5,(t,e)=>[ne(.13,n*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(n=>[[ne(.1,n*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[ne(.075,n*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[ne(.045,n*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[ne(.03,n*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new be(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[ne(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new ge(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new ge(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new be(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[ne(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[qi(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[ne(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new Tn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...ca("#3b3a46",1.3)]},Qp=(n,t,e,i)=>[[ku(t.map(s=>s.map((r,o)=>o%2?r:r*n))),e],...i],Vu={angel:{at:[0,.74,-.36],moving:[1,-1].map(n=>({at:[n*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>Xi(4,(e,i)=>[ne(.1+(3-t)*.018,n*(.12+i*.13),.16+i*.07-t*.13-i*t*.035,-.01*t,1.5,.62,.35,9),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=n*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(n=>({at:[n*.04,0,0],pieces:()=>[...Qp(n,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...Qp(n,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[ne(.1,n*.5,.4,0,1,1,.4,10),"#fff0a6"],[ne(.055,n*.66,.27,0,1,1,.6,8),"#ffffff"],[ne(.07,n*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=n*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[ne(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new ge(.41,.05,9,30).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([n,t,e])=>[ne(e,n,t,-.2+(n*n+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new ge(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[ne(.2,0,.3,.55),"#ffd54a"],[Ri(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(n=>[[ne(.035,n*.1,.36,.71,1,1,.7,8),"#33303a"],[ne(.13,n*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[Ri(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[ne(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[ne(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[ne(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[Ri(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[qi(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[ku([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[tm(.1,0,-.36,-.03),"#ffd94a"]],move:(n,t,e)=>{n.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(n=>[[qi(.12,.12,.4,n*.15,0,0,16),"#eef1f6"],[Ri(.12,.18,n*.15,.29,0,16),"#ff5d4d"],[qi(.07,.1,.09,n*.15,-.24,0,12),"#7d8495"],[or(.122,.018,n*.15,.08,0),"#5fb3f0"],[ne(.04,n*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new Qe(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(n=>({at:[n*.15,-.3,0],pieces:()=>[[Ri(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[Ri(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,i)=>{t.scale.set(1,.35+i*.9+Math.sin(e*40+n)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([n,t,e,i])=>({at:[0,0,0],pieces:()=>[[ne(.19,n,t,-.12,1,1.18,1,14),e],[Ri(.04,.05,n,t-.24,-.12,7),e],[ne(.045,n-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[qi(.007,.007,Math.hypot(n,t-.25),0,Math.hypot(n,t-.25)/2,0,4).rotateZ(-Math.atan2(n,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,o)=>{s.rotation.z=Math.sin(r*1.4+i)*.07,s.rotation.x=-o*.3+Math.cos(r*1.1+i)*.05}}))}};var Wu=new Map,ha=(n,t)=>(Wu.has(n)||Wu.set(n,t()),Wu.get(n)),Xu=()=>ha("plain",()=>re({vertexColors:!0,rim:.2})),NM=()=>ha("face",()=>new He({vertexColors:!0})),Fc=new Map;function Jr(n,t){if(Fc.has(n))return Fc.get(n);let e=t().map(([i,s])=>{let r=i.index?i.toNonIndexed():i,o=new qt(s).toArray(),a=new Float32Array(r.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set(o,l);return r.setAttribute("color",new ke(a,3)),r.deleteAttribute("uv"),r});return Fc.set(n,Ls(e)),Fc.get(n)}var qu=(n,t,e,i,s=1,r=1,o=1,a=14)=>new me(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i);function UM(n){return Jr("scarf-"+n.scarf+!!n.bell,()=>{let t=new ge(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(n.bell)return[[t.scale(1,.8,1).translate(0,.16,0),n.scarf],[qu(.085,0,.77,.33),"#ffce45"],[qu(.02,0,.745,.41),"#8a5a2b"]];let e=i=>new Ae(.095,.2,10).scale(1,1,.5).rotateZ(i*.45).translate(i*.075,.7,.33);return[[t,n.scarf],[qu(.07,0,.81,.32),n.scarf],[e(1),n.scarf],[e(-1),n.scarf]]})}var FM={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},Yu=new Map;function OM(n,{index:t,attributes:e}){if(!Yu.has(n)){let i=new Pe().setIndex(t);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);Yu.set(n,i)}return Yu.get(n)}var nm=Math.PI*2,im=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],em=()=>Object.fromEntries(im.map(n=>[n,[0,0,0]])),ui=class{constructor(t,e,{lite:i=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new fe,this.body=new fe,this.root.add(this.body),this.bones={};let o=[];for(let[a,l]of Object.entries(t.bones)){let c=new Fr,h=t.bones[l.parent];c.position.fromArray(l.at.map((f,u)=>f-(h?.at[u]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[a]=c,o.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new wo(o),this.coat=ha("coat-"+this.animal,()=>re({paint:Jp(r),rim:.3})),this.skin=this.wear(this.animal+(i?"-lite":""),this.coat),this.shade(),this.scarf=this.pin("chest",UM(r),Xu()),this.faces={};for(let a of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+a],NM());l.visible=a==="calm",l.castShadow=!1,this.faces[a]=l}this.hand=new fe,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=em(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let i=new Eo(this.library.geometry[t],e);return i.bind(this.skeleton,new $t),i.frustumCulled=!1,this.body.add(i),i}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=OM(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=hi.boned,this.shadow=t}pin(t,e,i){let s=new wt(e,i);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=["hat","eyes","top","pants","back"].map(i=>t[i]??"").join();if(e!==this.outfitKey){this.outfitKey=e;for(let i of Object.values(this.garments))i.removeFromParent();this.garments={},this.moving=[];for(let i of["top","pants"]){let s=t[i];$r[s]&&(this.garments[i]=this.wear(this.animal+"-"+i,ha("cloth-"+s,()=>re({color:$r[s].color,paint:Kp[s],rim:.18}))))}Hu[t.hat]&&(this.garments.hat=this.attach("head","hat-"+t.hat,Hu[t.hat])),Vu[t.back]&&(this.garments.back=this.attach("chest","back-"+t.back,Vu[t.back])),Gu[t.eyes]&&(this.garments.eyes=this.pin("head",Jr("eyes-"+t.eyes,Gu[t.eyes]),Xu()))}}attach(t,e,{prop:i,pieces:s,at:r,turn:o=[0,0,0],size:a=1,move:l,moving:c=[]}){let h=new fe;h.position.fromArray(r).sub(new L(...this.library.bones[t].at)),h.rotation.set(...o),h.scale.setScalar(a);let f=(u,d=[0,0,0])=>{let p=new wt(u,Xu());return p.position.fromArray(d),p.castShadow=!0,h.add(p),p};return i&&f(this.library.geometry["prop-"+i]),s&&f(Jr(e,s)),c.forEach((u,d)=>{let p=f(Jr(e+d,u.pieces),u.at);this.moving.push(x=>u.move(p,x,this.pace))}),l&&this.moving.push(u=>l(h,u,this.pace)),this.bones[t].add(h),h}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,i]of Object.entries(this.faces))i.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let i=e.userData.solid??=e.material;e.material=t?i:ha(i.uuid+"-faded",()=>{let s=re({color:"#ffffff"});return s.copy(i),s.onBeforeCompile=i.onBeforeCompile,s.customProgramCacheKey=i.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,i={}){let r={target:em(),lift:0,squash:1,lean:0,spin:0,mood:i.mood,rate:20},o=i.speed??0;this.pace=(this.pace??0)+(o-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let a=FM[this.animal];this.phase=(this.phase+t*a.rate*(.45+.55*o)*(o>.02?1:0))%(nm*8),o>.02?this.walk(r,a,o):this.idle(r,e,i.kind?0:1),i.kind&&BM[i.kind]?.(r,i.time??e,this,i),this.settle(r,t,e)}walk({target:t},e,i){let s=Math.sin(this.phase),r=arguments[0],o=.35+.65*i;if(e.hop){let a=Math.max(0,s);r.lift=a*e.bounce*o,r.squash=1+a*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*o,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*o,t.legR[0]=-s*e.leg*o,t.armL[0]=-s*.75*o,t.armR[0]=s*.75*o,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*o,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*o,t.hips[1]=s*.12*o,t.hips[0]=.09*i;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,i){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!i)return;let o=r%9,a=Math.sin(Math.min(1,Math.max(0,(o-5.4)/2.4))*Math.PI);if(o<5.4||o>7.8)return;let l=Math.min(1,a*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,i){let s=1-Math.exp(-e*t.rate);for(let u of im){let d=this.pose[u],p=t.target[u];for(let x=0;x<3;x++)d[x]+=(p[x]-d[x])*s;this.bones[u].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let o=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=o,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let a=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(a,this.squash,a);let l=this.spring,c=Math.min(e,.033);if(c>0){let u=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-u*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-o/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let f=(i+this.seed*977)%4300;this.mood(t.mood??(f<120||f>260&&f<350?"sleepy":"calm"))}dispose(){this.hold(null),this.root.removeFromParent(),this.skeleton.dispose()}},Zu=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)},BM={wave({target:n},t){n.armR=[-.55,0,1.45+Math.sin(t/75)*.4],n.head[2]=-.14,arguments[0].mood??="happy"},sit(n,t){let{target:e}=n;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,n.lift=-.14},ride(n,t,e,i){let{target:s}=n,r=i.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,n.lift=0,n.rate=30,i.quick&&(n.mood??="happy")},whee(n,t,e,i){let{target:s}=n,r=i.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],i.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,n.mood??=r?"happy":void 0,n.lift=-.1},aim(n,t,e,i){let{target:s}=n,r=i.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,n.rate=24},row(n,t,e,i){let{target:s}=n,r=Math.sin(i.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,n.rate=18},perch(n,t){let{target:e}=n;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,n.lift=Math.abs(Math.sin(t/210))*.02,n.mood??="happy"},swim(n,t,e,i){let{target:s}=n,r=t/(i.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=i.quick?.5:.08,s.head[0]=i.quick?-.5:-.06,n.lift=Math.sin(t/480)*.05,n.rate=14},fish(n,t){let{target:e}=n,i=Math.min(1,t/520),s=i<1?Math.sin(i*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.hips[0]=.5*e,n.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],n.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],n.target.head[0]=-.1*e,n.squash=1-.1*e,n.mood="happy"},pour(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.armR=[-1.5+e*.2,0,.1],n.target.armL[2]=-.3,n.target.hips[0]=.16*e,n.mood="happy"},carry({target:n}){n.armR=[-1.15,0,.1]},haul({target:n}){n.armR[2]=.15,n.hips[2]+=-.07},hug(n,t){let{target:e}=n;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,n.mood??="love",n.squash=1+Math.sin(t/170)*.035},bonk(n,t,e,i){let s=i.depth??0;n.target.armR=[-2.75+s*1.7,0,.1],n.target.armL=[-1.1,0,.2],n.target.hips[0]=-.12+s*.3,n.mood??="happy",n.rate=34},bonked(n,t,e,i){let s=i.depth??0;n.squash=1-s*.24,n.target.armL[2]=-.9*s,n.target.armR[2]=.9*s,n.target.head[0]=.3*s,n.mood="dizzy",n.rate=34},toss(n,t){let e=t/420,i=Math.sin(Math.min(1,e)*Math.PI);n.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],n.target.hips[1]=.35-Math.min(1,e)*.6,n.lift=i*.06,n.rate=30},splat(n,t){let e=Math.max(0,1-t/900);n.target.head[2]=Math.sin(t/55)*.26*e,n.target.armL[2]=-.8*e,n.target.armR[2]=.8*e,n.squash=1-e*.12,n.mood="dizzy",n.rate=30},smitten(n,t){let e=Math.max(0,1-t/1250);n.lift=Math.abs(Math.sin(t/130))*.24*e,n.target.armL=[-.4*e,0,-1.4*e],n.target.armR=[-.4*e,0,1.4*e],n.mood="love"},squat(n,t){let e=Zu(t/180)*(1-Zu((t-1060)/180));n.target.legL=[-1*e,0,-.4*e],n.target.legR=[-1*e,0,.4*e],n.target.hips[0]=.3*e,n.target.armL[0]=n.target.armR[0]=-.9*e,n.target.head[2]=Math.sin(t/38)*.06*e,n.lift=-.13*e,n.squash=1-.1*e,n.mood=t<1e3?"sleepy":"happy"},cheer(n,t,e){let i=Math.abs(Math.sin(t/190));n.lift=i*.42,n.squash=1+i*.08-(i<.2?.12:0),n.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],n.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],n.target.legL[2]=-.25*i,n.target.legR[2]=.25*i,n.spin=Zu(t%2280/900)*nm,n.mood="happy",n.rate=30},hold(n,t){n.target.armL=[-1.25,0,.35],n.target.armR=[-1.25,0,-.35],n.target.head[0]=.12+Math.sin(t/900)*.04},write(n,t){n.target.armL=[-1.1,0,.3],n.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],n.target.head[0]=.28},deal(n,t){n.target.armL=[-1.2,0,.3],n.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],n.rate=30},slam(n,t){let e=Math.min(1,t/650),i=Math.sin(Math.min(1,e/.55)*Math.PI);n.target.armR=[e<.4?-2.9:-1.1,0,-.1],n.lift=i*.3,n.squash=e>.5&&e<.72?.86:1,n.target.hips[0]=e>.4?.22:-.1,n.mood="happy",n.rate=30},draw(n,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);n.target.armR=[-.9-e*.7,0,-.2],n.target.hips[0]=e*.2},shake(n,t){n.target.armL=[-1.7,0,.5],n.target.armR=[-1.7,0,-.5],n.target.armL[0]+=Math.sin(t/48)*.35,n.target.armR[0]+=Math.sin(t/48)*.35,n.target.hips[2]=Math.sin(t/96)*.1,n.mood="happy",n.rate=34},think({target:n},t){n.armR=[-2.05,0,-.7],n.head[2]=.13+Math.sin(t/600)*.04,n.head[0]=.06}};var ua=new L;function fi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(t),ua[i]=0,ua.normalize();let c=.5*o/(o+a),h=1-ua.angleTo(n)/l;return Math.sign(ua[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Kr=class n extends Qe{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new L,m=.5/o;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=fi(x,c,"z","y",r,i),d[_+1]=1-fi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-fi(x,c,"z","y",r,i),d[_+1]=1-fi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-fi(x,c,"x","z",r,t),d[_+1]=fi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-fi(x,c,"x","z",r,t),d[_+1]=1-fi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-fi(x,c,"x","y",r,t),d[_+1]=1-fi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=fi(x,c,"x","y",r,t),d[_+1]=1-fi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ye=40,xt=n=>(n-900/2)/ye,_t=n=>(n-560/2)/ye,hs=n=>n*ye+900/2,us=n=>n*ye+560/2,fa=.66,sm=.4;function Oc(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function da(n,t,e){let i=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:n.x+Math.cos(i)*58,y:n.y+Math.sin(i)*54,heading:Math.atan2(-Math.cos(i),-Math.sin(i))}}var Yi={width:40,depth:30},Bc=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function zM(n,t){n.beginPath(),n.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[i,s]=t[e],[r,o]=t[e+1];n.quadraticCurveTo(i,s,e===t.length-2?r:(i+r)/2,e===t.length-2?o:(s+o)/2)}t.length===2&&n.lineTo(...t[1])}function rm(n=1){let t=document.createElement("canvas");t.width=2048*n,t.height=1536*n;let e=t.getContext("2d"),i=t.width/(Yi.width*ye);e.scale(i,i),e.translate(-hs(-Yi.width/2),-us(-Yi.depth/2));let s=hs(-Yi.width/2),r=us(-Yi.depth/2),o=Yi.width*ye,a=Yi.depth*ye,l=Oc(11);e.fillStyle="#a5d46a",e.fillRect(s,r,o,a);for(let u=0;u<520;u++){let d=s+l()*o,p=r+l()*a,x=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,x),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-x,p-x,x*2,x*2)}e.lineCap=e.lineJoin="round";for(let u=0;u<6200;u++){let d=s+l()*o,p=r+l()*a,x=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-x*.6,d+(l()-.5)*4,p-x),e.stroke()}for(let[u,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=u,e.lineWidth=d;for(let p of Bc)zM(e,p),e.stroke()}let c=[...Object.values(_n).map(({x:u,y:d})=>[u,d,88]),[qe.x,qe.doorY+8,34],[zn.x,zn.y+10,62]];for(let[u,d,p]of c)for(let[x,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(u,d,p+x,(p+x)*.92,0,0,Math.PI*2),e.fill();for(let u=0;u<700;u++){let d=Bc[Math.floor(l()*Bc.length)],p=Math.floor(l()*(d.length-1)),x=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*x+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*x+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[u,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(Be.x,Be.y,Be.rx+u,Be.ry+u,0,0,Math.PI*2),e.fill();let h=(u,d,p,x,m=.3)=>{e.save(),e.translate(u+p*.28,d-x*.3),e.scale(p,x);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[u,d]of Cs)h(u,d,58,48,.36);for(let u of Object.values(_n))h(u.x,u.y,62,56,.34);h(qe.x,qe.y,94,74,.4),h(zn.x,zn.y-12,70,40,.36);for(let u=0;u<420;u++){let[d,p]=Cs[Math.floor(l()*Cs.length)],x=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(x,m,2.6,1.6,l()*3,0,7),e.fill()}let f=new $n(t);return f.colorSpace=$e,f.anisotropy=4,f}function $u(n,t){return Math.hypot((n-Be.x)/(Be.rx+26),(t-Be.y)/(Be.ry+26))<1||Object.values(_n).some(e=>Math.hypot(e.x-n,e.y-t)<94)||Math.abs(n-qe.x)<72&&Math.abs(t-qe.y)<78||Math.hypot(n-zn.x,t-zn.y)<72?!1:!Bc.some(e=>e.some((i,s)=>{if(!s)return!1;let r=e[s-1],o=i[0]-r[0],a=i[1]-r[1],l=Math.min(1,Math.max(0,((n-r[0])*o+(t-r[1])*a)/(o*o+a*a)));return Math.hypot(n-r[0]-o*l,t-r[1]-a*l)<38}))}var Tt=(n,t,e,i=0,s=0,r=0,o=.05,a=2)=>new Kr(n,t,e,a,Math.min(o,n/2.01,t/2.01,e/2.01)).translate(i,s,r),mt=(n,t,e,i=0,s=0,r=0,o=20)=>new be(n,t,e,o).translate(i,s,r),Gt=(n,t=0,e=0,i=0,s=12)=>new me(n,s,Math.ceil(s*.7)).translate(t,e,i);function Ot(n){return Ls(n.map(([t,e])=>{let i=t.index?t.toNonIndexed():t,s=new qt(e).toArray(),r=new Float32Array(i.attributes.position.count*3);for(let o=0;o<r.length;o+=3)r.set(s,o);return i.setAttribute("color",new ke(r,3)),i.deleteAttribute("uv"),i}))}var zc={point:{value:new Te(0,0,0,0)}};function On(n){let t=n.onBeforeCompile;n.onBeforeCompile=i=>{t(i),i.uniforms.uFocus=zc.point,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=n.customProgramCacheKey;return n.customProgramCacheKey=()=>e()+"|see",n}function di(n,t,e){let i=new Le(n,Ai(t),e.length),s=new $t,r=new Ne,o=new L(0,1,0);return e.forEach(({x:a,y:l=0,z:c,turn:h=0,size:f=1,tall:u=f,color:d},p)=>{i.setMatrixAt(p,s.compose(new L(a,l,c),r.setFromAxisAngle(o,h),new L(f,u,f))),d&&i.setColorAt(p,new qt(d))}),i.computeBoundingSphere(),i}function Ju(n){let t=new An({uniforms:{uTime:Wi},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(n.rx/ye).toFixed(3)}, ${(n.ry/ye).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new bi(1,56).rotateX(-Math.PI/2).scale(n.rx/ye,1,n.ry/ye),i=new wt(e,t);return i.position.set(xt(n.x),.035,_t(n.y)),i}function Ds(n,{width:t=256,height:e=72,ink:i="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,t,e),a.fillStyle=i,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(n,t/2,e/2+2,t-12);let l=new $n(o);return l.colorSpace=$e,new He({map:l})}function kM(n){let t=_n[n].color,e=new qt(t),i="#"+e.clone().lerp(new qt("#ffffff"),.3).getHexString(),s=[[mt(.98,1,.1,0,.6,0,36),"#c98f5b"],[mt(.88,.88,.03,0,.66,0,36),t],[mt(.68,.68,.012,0,.68,0,36),i],[mt(.64,.64,.014,0,.681,0,36),t],[mt(.12,.17,.56,0,.3,0),"#a87148"],[mt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(n==="baucua"&&s.push([mt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new me(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[Gt(.05,0,r+.28,0),"#f3c45b"]),n==="loto"&&(s.push([Tt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[Tt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[mt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((o,a)=>s.push([Gt(.065,Math.cos(a*1.26)*.085,r+.22,-.15+Math.sin(a*1.26)*.085,10),o]))),n==="blackjack"||n==="tienlen"){s.push([Tt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[Tt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let o=0;o<4;o++)s.push([Tt(.2,.01,.28).rotateY((o-1.5)*-.3).translate(.05+o*.16,r+.012+o*.008,.06+Math.abs(o-1.5)*.05),o%2?"#fffdf5":"#fff5dd"])}return Ot(s)}var HM=n=>Ot([[mt(.25,.22,.08,0,.26,0),"#b77d50"],[new me(.24,16,8).scale(1,.28,1).translate(0,.31,0),n],...[0,1,2].map(t=>[mt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function GM(n,t,e,i,s,r){let o=new Nn([new vt(-n/2,0),new vt(n/2,0),new vt(0,t)]);return new Si(o,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(i,s,r-(e-.16)/2)}function VM(n){let t=new fe,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let f=(l+.5)/5;e.push([Tt(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-f*1.32),1.32+f*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let i=new wt(Ot([[Tt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[Tt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[GM(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[Tt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[Tt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[Tt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[Tt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[Tt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[Gt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[Tt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[Tt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[Gt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[Gt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[Tt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),re({vertexColors:!0})),s=new He({color:"#9fd8e0"}),r=new wt(Ot([-.76,.76].map(l=>[Tt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),o=new wt(Ot([-.76,.76].flatMap(l=>[[Tt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[Tt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),re({vertexColors:!0})),a=new wt(n.geometry["prop-heart"],re({vertexColors:!0,rim:.4}));return a.scale.setScalar(1.35),a.position.set(0,1.5,.92),t.add(i,r,o,a),t.position.set(xt(qe.x),0,_t(qe.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:a}}function WM(n){let t=new fe,e=[];for(let a=0;a<8;a++){let l=-1.05+a*.3,c=a%2?"#fff6e2":"#ef7a63";e.push([Tt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[Gt(.15,l,2.11,.62,10),c])}let i=n.geometry["prop-fish"],s=new wt(Ot([[Tt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[Tt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(a=>[Tt(.46,.5,.05,a,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(a=>[[mt(.05,.055,2.32,a,1.16,.55,9),"#96633f"],[mt(.05,.055,2.5,a,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(a=>[Tt(.7,.16,.46,a,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(a=>[Tt(.6,.05,.36,a,.95,.32,.02),"#eefaff"])]),re({vertexColors:!0}));t.add(s);let r=re({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([a,l],c)=>{let h=new wt(i,r);h.position.set(a,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let o=new wt(new nn(1.15,.32),Ds("QU\u1EA6Y H\xC0NG"));return o.position.set(0,.42,.655),t.add(o),t.position.set(xt(zn.x),0,_t(zn.y)-.55),t}function XM(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},n}function om(n,{detail:t=1}={}){let e=new fe,i=Oc(5),s=new wt(new nn(Yi.width,Yi.depth).rotateX(-Math.PI/2),XM(new Kn({map:rm(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=re({vertexColors:!0}),o=On(re({vertexColors:!0,sway:.022,rim:.34})),a=On(re({vertexColors:!0})),l=t<1?new Proxy(n.geometry,{get:(z,D)=>z[D+"-far"]??z[D]}):n.geometry,c=Cs.map(([z,D],X)=>({x:xt(z),z:_t(D),turn:i()*6,size:(D>380?.62:.78)+i()*.12,pink:X%3!==1}));e.add(di(l["prop-trunk"],a,c),di(l["prop-sakura"],o,c.filter(z=>z.pink)),di(l["prop-leafy"],o,c.filter(z=>!z.pink)));let h=c.filter(z=>!z.pink).flatMap(z=>Array.from({length:7},()=>{let D=i()*6.28,X=i();return{x:z.x+Math.cos(D)*z.size*(1.05-X*.3),y:z.size*(1.5+X),z:z.z+Math.sin(D)*z.size*(1.05-X*.3),size:.1}}));e.add(di(Gt(1,0,0,0,9),On(re({color:"#ec5b4d"})),h));let f=[],u=[];for(let z=0;z<34;z++){let D=z%2?1:-1;f.push(z<22?{x:-11.6+z*1.12,z:-7.35-i()*.5,turn:i()*6,size:.8+i()*.5}:{x:D*(11.9+i()*.5),z:-6+(z-22)*1.05,turn:i()*6,size:.8+i()*.5})}for(let z=0;z<30;z++){let D=z/30*Math.PI*2;u.push({x:xt(Be.x+Math.cos(D)*(Be.rx+7)),z:_t(Be.y+Math.sin(D)*(Be.ry+7)),turn:i()*6,size:.38+i()*.3})}let d=({x:z,z:D})=>Math.hypot(z-xt(Fn.top),D+7)>2&&Math.hypot(z-11.5,D-_t(Fn.right))>2&&Math.hypot(z+11.5,D-_t(Fn.left))>2;e.add(di(l["prop-bush"],o,f.filter(d)),di(l["prop-rock"],r,u));let p=(z,D,X,nt,pt)=>new Qe(z,D,X).translate(nt,pt,0),x=Ot([[mt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[Gt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,_=(z,D,X,nt)=>{let pt=Math.max(1,Math.round((D-z)/g));for(let it=0;it<pt;it++){let Z=z+(D-z)*it/pt;m.push(nt?{x:X,z:Z+g,turn:nt}:{x:Z,z:X})}},M=1.05;for(let[z,D]of[["top",-6.3],["bottom",6.3]]){let X=xt(Fn[z]);_(-10.55,X-M,D,0),_(X+M,10.55,D,0)}for(let[z,D]of[["left",-10.55],["right",10.55]]){let X=_t(Fn[z]);_(-6.3,X-M,D,Math.PI/2),_(X+M,6.3,D,Math.PI/2)}e.add(di(x,r,m));let v=Ls([-.05,0,.05].map((z,D)=>new Ae(.022,.17+D%2*.07,3).translate(z,.09,D%2*.03))),w=Array.from({length:5},(z,D)=>[new me(.052,5,2).scale(1,.45,1).translate(Math.cos(D*1.257)*.06,.2,Math.sin(D*1.257)*.06),"#ffffff"]),b=Ot([...w,[Gt(.036,0,.215,0,4),"#ffc845"],[mt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),y=[],S=[];for(;y.length<620*t;){let z=i()*960-30,D=i()*600-20;$u(z,D)&&y.push({x:xt(z),z:_t(D),turn:i()*6,size:.8+i()*.7,color:i()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let z=30+i()*840,D=30+i()*500;if(!$u(z,D))continue;let X=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(i()*4)];for(let nt=0;nt<3;nt++)S.push({x:xt(z+i()*26),z:_t(D+i()*20),turn:i()*6,size:.8+i()*.5,color:X})}e.add(di(v,re({sway:.35,rim:.1}),y),di(b,re({vertexColors:!0,sway:.16,rim:.1}),S));let P=Ju(Be);e.add(P);let R=Ot([[new be(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[Gt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[Gt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(di(R,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([z,D,X],nt)=>({x:xt(Be.x+z),y:.05,z:_t(Be.y+D),size:X,turn:nt*2}))));let C=Ot([...[0,1,2].map(z=>[mt(.012,.018,.7+z*.12,(z-1)*.1,.35,z%2*.08,5),"#6fa650"]),...[0,1,2].map(z=>[new Tn(.04,.13,3,7).translate((z-1)*.1,.72+z*.1,z%2*.08),"#9b6a45"])]);e.add(di(C,re({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([z,D],X)=>({x:xt(Be.x+z),z:_t(Be.y+D),turn:X,size:1}))));let F=[0,1,2].map(z=>{let D=new wt(l["prop-fish"],r);return D.scale.setScalar(1.05-z*.15),e.add(D),D}),N=[];for(let[z,D]of Object.entries(_n)){let X=new wt(kM(z),r);X.position.set(xt(D.x),0,_t(D.y)),e.add(X);for(let nt=0;nt<D.capacity;nt++){let pt=da(D,nt,D.capacity);N.push({x:xt(pt.x),z:_t(pt.y),color:D.color})}}e.add(di(HM("#fff1dc"),r,N.map(({color:z,...D})=>D)));let H=VM(n);e.add(H.group,WM(n));let V=new wt(Ot([[Tt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[Tt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[Tt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[Tt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(z=>[[Tt(.09,.42,.46,z,.21,0,.03),"#96633f"],[Tt(.09,.66,.08,z,.72,-.31,.03),"#96633f"]])]),r);V.position.set(xt(415),0,_t(80));let B=new wt(Ot([[mt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[mt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[mt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[mt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);B.position.set(xt(448),0,_t(78));let G=new wt(new me(.14,12,9).translate(0,2.12,0),new He({color:"#ffe9a3"}));return G.position.copy(B.position),e.add(V,B,G),e.traverse(z=>{z.isMesh&&(z.matrixAutoUpdate=F.includes(z)||z===H.heart,z.updateMatrix())}),{group:e,update(z,D){F.forEach((nt,pt)=>{let it=z/(4200+pt*900)+pt*2.1,Z=.42+pt*.16;nt.position.set(xt(Be.x)+Math.cos(it)*Be.rx/ye*Z,-.1,_t(Be.y)+Math.sin(it)*Be.ry/ye*Z),nt.rotation.y=-it+Math.sin(z/160+pt)*.12});let X=D.houseActive?1.35+Math.abs(Math.sin(z/170))*.35:1.35+Math.sin(z/900)*.04;H.heart.scale.setScalar(X),H.glass.color.set(D.houseActive||D.visitors.length?"#ffd978":"#9fd8e0")}}}var jr=1e3,kn={left:Ue.left-jr,top:Ue.top-jr,width:Ue.right-Ue.left+jr*2,height:Ue.bottom-Ue.top+jr*2},qM=(n,t)=>sn.some(e=>Math.abs(n-e.x)<122&&Math.abs(t-e.y-31)<123)||Math.abs(n-Vi.x)<100&&Math.abs(t-Vi.y)<84,YM=(n,t,e=1.16)=>Math.hypot((n-Ye.x)/Ye.rx,(t-Ye.y)/Ye.ry)<e,ZM=(n,t)=>n>-14&&n<914&&t>-14&&t<574;function $M(n){let t=n<1?16:12,e=Math.ceil(kn.width/t),i=Math.ceil(kn.height/t),s=new Uint8Array(e*i*4),r=Object.fromEntries(Object.entries(ai).map(([f,{color:u}])=>[f,new qt(u).convertLinearToSRGB().toArray()])),o=Object.values(ai).filter(({r:f})=>f),a=(f,u,d)=>{let p=Math.min(1,Math.max(0,(d-f)/(u-f)));return p*p*(3-2*p)},l=li(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let f=0;f<i;f++)for(let u=0;u<e;u++){let d=kn.left+(u+.5)*t,p=kn.top+(f+.5)*t,x=[0,0,0],m=(f*e+u)*4,g=Math.sin(p/130)*46,_=Math.sin(d/150)*46;for(let[w,b]of c)r[Is({x:d+w+g,y:p+b+_})].forEach((y,S)=>{x[S]+=y/c.length});let M=(.97+l()*.05)*255,v=.8*Math.max(0,...o.map(w=>1-a(w.r*.5,w.r+24,Math.hypot(d-w.x,p-w.y))));for(let w=0;w<3;w++)s[m+w]=Math.min(255,x[w]*M*(1+v*.05)+v*[13,13,4][w]);s[m+3]=Math.min(255,Rs(d,p,128)*2)}let h=new vi(s,e,i);return h.magFilter=h.minFilter=on,h.needsUpdate=!0,h}function JM(){let n=li(5),t=new Uint8Array(256*256*4);for(let i=0;i<t.length;i+=4)t.fill(n()*256,i,i+4);let e=new vi(t,256,256);return e.wrapS=e.wrapT=Rr,e.magFilter=e.minFilter=on,e.needsUpdate=!0,e}function KM(n){let t=new Kn({color:"#ffffff"}),e={value:$M(n)},i={value:JM()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=i,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${ye}. + vec2(${900/2}., ${560/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${kn.left}., ${kn.top}.)) / vec2(${kn.width}., ${kn.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${Ye.x}., ${Ye.y}.)) / vec2(${Ye.rx}., ${Ye.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${ir-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${os.base}.${os.waves.map(([f,u])=>` + sin(at.x / ${u}.) * ${f}.`).join("")}), distance(at, vec2(${Re.x}., ${Re.y}.)) - ${Re.r}.);
        float dry = smoothstep(${ir-40}., ${ir+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,o,a]=[xt(kn.left),xt(kn.left+kn.width),_t(kn.top),_t(kn.top+kn.height)],l={x:11.2,z:6.9},c=new wt(Ls([[s,r,o,-l.z],[s,r,l.z,a],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,f,u,d])=>new nn(f-h,d-u).rotateX(-Math.PI/2).translate((h+f)/2,0,(u+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function jM(){let n=li(31),t=[],e=ai.beach.tree;for(let i=Ue.top-560;i<Ue.bottom+380;i+=84)for(let s=Ue.left-620;s<Ue.right+620;s+=92){if(s>Ue.left+10&&s<Ue.right-10&&i>Ue.top+10&&i<Ue.bottom-10)continue;let r={x:s+(n()-.5)*60,y:i+(n()-.5)*54,size:1+n()*.5,turn:n()*6.28},o=ai[Is(r)].tree??"leafy";(o!==e||r.y<rs(r.x)-90)&&t.push({...r,kind:o})}return t}var QM=()=>Ot([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([n,t,e,i],s)=>{let r=(s-2)*.035,o=[];for(let a=0;a<e;a+=.55)o.push([new be(i*.93,i,.53,7,1,a+.55<e).translate(n+r*a,a+.27,t),s%2?"#8cc65a":"#7ab84e"],[new be(i*1.12,i*1.12,.05,7,1,!0).translate(n+r*a,a+.53,t),"#c5e08a"]);for(let a=0;a<7;a++){let l=a*2.4+s,c=e*(.52+a*.075),h=.24+a%3*.07;o.push([new me(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(n+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),a%2?"#6fb34b":"#9bd062"])}return o})),tv=()=>Ot([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([n,t,e,i],s)=>[[new be(i*.9,i,e,4,1,!0).translate(n,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let o=r*1.7+s,a=e*(.55+r*.13);return[new yn(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-o).translate(n+Math.cos(o)*.3,a,t+Math.sin(o)*.3),r%2?"#6fb34b":"#9bd062"]})])),ev=()=>Ot([[new be(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,i)=>[new yn(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(i/7*6.283).translate(.92,2.62,0),i%2?"#58b26a":"#6cc77a"])]),nv=8.5;function pi(n,t,e,{tall:i=2.6,wide:s=1.4,far:r=!1}={}){let o=(m,g,_,M)=>{let v=new Le(m,Ai(g),M);return v.customDepthMaterial=hi.repeated,v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!_,v},a=n.map(([m,g,_])=>o(m,g,_,e)),l=r?n.map(([m,g,,_])=>o(_??m,g,!1,e*3)):[],c=new $t,h=new Ne,f=new L(0,1,0),u=new L,d=new L,p=new qt,x=new Zn;return{meshes:[...a,...l],refill(m){let g=0,_=0;for(let M of typeof t=="function"?t(m):t){let v=xt(M.x),w=_t(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||w<m.z-m.deep||w>m.z+m.near)continue;x.center.set(v,i*b*.5,w),x.radius=Math.max(i*.5,s)*b+m.slack;let y=m.frustum.intersectsSphere(x),S=!r||Math.hypot(v-m.x,w-m.z)<nv;if(!(!y&&!(r&&S&&a[0].castShadow))&&!(S?g>=e:_>=e*3)){c.compose(u.set(v,0,w),h.setFromAxisAngle(f,M.turn??0),d.setScalar(b));for(let P of S?a:l)P.setMatrixAt(S?g:_,c),M.color&&P.setColorAt(g,p.set(M.color));S?g++:_++}}for(let M of a)M.count=g;for(let M of l)M.count=_;for(let M of[...a,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,M.count*3),M.instanceColor.needsUpdate=!0))}}}function iv(){let t=Ue.left-jr,e=Ue.right+jr,i=os.base-70,s=Ue.bottom+1500,r=new An({uniforms:{uTime:Wi,uAir:{value:new qt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${ye}. + vec2(${900/2}., ${560/2}.);
        float line = at.y - (${os.base}.${os.waves.map(([a,l])=>` + sin(at.x / ${l}.) * ${a}.`).join("")});
        float tide = min(line, distance(at, vec2(${Re.x}., ${Re.y}.)) - ${Re.r}.);
        float reach = tide + 7. - (sin(uTime * .8 + at.x * .012) * .5 + .5) * 12. + sin(at.x * .06 + uTime) * 2.;
        if (reach < 0.) discard;
        vec3 color = mix(vec3(.56,.9,.86), vec3(.2,.64,.8), smoothstep(0., 230., tide));
        float ripple = swell(vAt * 1.3);
        color += vec3(.13) * smoothstep(.16, .0, abs(ripple)) * .7;
        color += vec3(.45) * smoothstep(3.1, 3.6, swell(vAt * 1.9 + 7.));
        float foam = smoothstep(9., 2., reach) + smoothstep(4.5, 1., abs(reach - 24. - sin(at.x * .045) * 5.)) * .55;
        color = mix(color, vec3(1.), clamp(foam, 0., 1.) * .9);
        float alpha = mix(.62, .93, smoothstep(0., 160., tide)) + foam * .3;
        gl_FragColor = vec4(mix(color, uAir, smoothstep(24., 46., vFar)), min(alpha, 1.));
        #include <colorspace_fragment>
      }`}),o=new wt(new nn((e-t)/ye,(s-i)/ye).rotateX(-Math.PI/2).translate(xt((t+e)/2),.02,_t((i+s)/2)),r);return o.renderOrder=1,o}var sv=()=>{let n=[],t=0,e=0;for(let i=0;i<8;i++){let s=i*.035;n.push([new be(.13-i*.007,.15-i*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),i%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let i=0;i<8;i++){let s=i/8*6.283;for(let r=0;r<4;r++)n.push([new me(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(i+r)%2?"#58b26a":"#6cc77a"])}for(let[i,s]of[[.14,.1],[-.12,.12],[.02,-.15]])n.push([Gt(.11,t+i,e-.08,s,8),"#8a5a3a"]);return Ot(n)},rv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},ov=[un.wall,...Object.values(ci).flatMap(({yard:n})=>n?[n]:[])],av=(n,t)=>ov.some(([e,i,s,r])=>n>e-24&&n<s+24&&t>i-24&&t<r+40),lv=[];function am(n,t,e,i){let r=new Map,o=(l,c)=>{let h=l*4096+c,f=r.get(h);return f||(f=[...a(l,c)],r.set(h,f.length?f:lv)),f};function*a(l,c){let h=li(l*73856093^c*19349663^e*1e3),f=(l+h())*44,u=(c+h())*44,d=Is({x:f,y:u}),p=rv[d];if(!p||ZM(f,u)||h()>e*p.many*t||Rs(f,u,40)<31||YM(f,u)||qM(f,u)||d==="park"&&(av(f,u)||Uu({x:f,y:u}).off<70))return;let x=p[n],m=new qt(x[Math.floor(h()*x.length)]);for(let g=n==="bloom"?3:2;g;g--)yield{x:f+(h()-.5)*30,y:u+(h()-.5)*26,turn:h()*6,size:i*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),f=Math.min(12,l.near),u=Math.floor(hs(l.x-c)/44),d=Math.ceil(hs(l.x+c)/44),p=Math.floor(us(l.z-h)/44),x=Math.ceil(us(l.z+f)/44);for(let m=p;m<=x;m++)for(let g=u;g<=d;g++)yield*o(g,m)}}var lm={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},cm={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function cv(n){let t=[],e=(an.bottom-an.top)/ye;for(let s=0;s*.32<e;s++)t.push([Tt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([mt(.07,.08,.9,r,.1,s,8),"#96633f"],[Gt(.085,r,.56,s,7),"#e8b679"]);let i=new wt(Ot(t),n);return i.position.set(xt(an.x),0,_t(an.top)),i.castShadow=i.receiveShadow=!0,i}function hv({x:n,y:t,turn:e,text:i}){let s=new fe;s.add(new wt(Ot([...[-1.12,1.12].flatMap(o=>[[mt(.13,.16,2.3,o,1.15,0,10),"#b77d4f"],[Gt(.2,o,2.36,0,10),"#e8b679"],[mt(.2,.24,.16,o,.08,0,10),"#96633f"]]),[Tt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[Tt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(o,a)=>[Gt(.12+a%3*.03,-1.15+a*.165,2.2+Math.sin(a/14*Math.PI)*.22,a%2*.08-.04,8),a%4===1?"#ffb3cb":a%4===3?"#ffe07a":"#7dbf58"])]),re({vertexColors:!0})));let r=Ds(i,{width:384,height:88,font:"bold 46px system-ui"});for(let o of[0,Math.PI]){let a=new wt(new nn(1.76,.4),r);a.position.set(0,1.68,o?-.05:.09),a.rotation.y=o,s.add(a)}return s.position.set(xt(n),0,_t(t)),s.rotation.y=e,s}function hm(n,t,e,{detail:i=1}={}){let s=new fe,r=i<1?new Proxy(n.geometry,{get:(D,X)=>D[X+"-far"]??D[X]}):n.geometry,o=On(re({vertexColors:!0})),a=On(re({vertexColors:!0})),l=re({vertexColors:!0}),c=On(re({vertexColors:!0,sway:.02,rim:.3})),h=On(re({vertexColors:!0,sway:.035,rim:.2})),f=[...Nc,...jM()],u=D=>f.filter(X=>X.kind===D),d=mt(.16,.24,.9,0,.4,0,9),p=Ls([-.06,0,.06].map((D,X)=>new Ae(.026,.2+X%2*.1,3).translate(D,.1,X%2*.03))),x=Ot([...Array.from({length:5},(D,X)=>[new me(.056,5,2).scale(1,.45,1).translate(Math.cos(X*1.257)*.065,.22,Math.sin(X*1.257)*.065),"#ffffff"]),[Gt(.038,0,.235,0,4),"#ffc845"],[mt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],_=[],M=li(23);for(let{x:D,y:X,r:nt}of Object.values(ai))if(nt)for(let pt=0;pt<16;pt++){let it=M()*6.28,Z=nt+8+M()*46,at={x:D+Math.cos(it)*Z,y:X+Math.sin(it)*Z*.96,turn:M()*6,size:.5+M()*.6};Rs(at.x,at.y)>46&&(pt%3?g:m).push(at)}for(let D=0;D<40;D++){let X=Ue.left+60+M()*(Ue.right-Ue.left-120);m.push({x:X,y:rs(X)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let D=0;D<22;D++){let X=D/22*6.283+M()*.2;m.push({x:Re.x+Math.cos(X)*(Re.r+6),y:Re.y+Math.sin(X)*(Re.r+4),turn:M()*6,size:.45+M()*.5})}for(let D=0;D<34;D++){let X=D/34*6.283;m.push({x:Ye.x+Math.cos(X)*(Ye.rx+14),y:Ye.y+Math.sin(X)*(Ye.ry+12),turn:M()*6,size:.5+M()*.45})}for(let D of u("shroom"))for(let X=0;X<3;X++){let nt=M()*6.28;_.push({x:D.x+Math.cos(nt)*40,y:D.y+Math.sin(nt)*36,turn:nt,size:.9+M()*1.3})}let v=D=>n.geometry[D+"-far"],w={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],o,!0,v("prop-trunk")],y=[pi([[d,S(),!0,d],[r["prop-pine"],c,!0,v("prop-pine")]],u("pine"),60,w),pi([[QM(),h,!0,tv()]],u("bamboo"),50,{...w,tall:4}),pi([b,[r["prop-maple"],c,!0,v("prop-maple")]],u("maple"),60,w),pi([[r["prop-shroom"],a,!0,v("prop-shroom")]],u("shroom"),50,w),pi([[r["prop-acacia"],c,!0,v("prop-acacia")]],u("acacia"),40,w),pi([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],u("leafy"),50,w),pi([[sv(),c,!0,ev()]],[...u("palm"),{x:Re.x-34,y:Re.y-30,size:1.15,turn:1},{x:Re.x+38,y:Re.y-14,size:.95,turn:4}],30,w),pi([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),pi([[v("prop-bush"),re({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),pi([[r["prop-morel"],l,!1]],_,60,{tall:.8,wide:.4}),pi([[p,re({sway:.3,rim:.1}),!1]],am("tuft",i,.5,1.05),900,{tall:.3,wide:.2}),pi([[x,re({vertexColors:!0,sway:.16,rim:.1}),!1]],am("bloom",i,.13,1),320,{tall:.3,wide:.2})];function S(){return On(re({color:"#94694c"}))}for(let{meshes:D}of y)s.add(...D);let P=iv();s.add(KM(i),Ju(Ye),P,cv(l));let R=[{x:Fn.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:Fn.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:Fn.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:Fn.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let D of R)s.add(hv(D));let C=[0,1,2,3].map(D=>{let X=new wt(r["prop-fish"],l);return X.scale.setScalar(1.5-D*.2),X.visible=!1,s.add(X),X});t.add(s);let F={x:1e9,z:1e9},N=new ri,H=new $t,V=1.7,B=[],G=new qt(lm.village),z=new qt;return{group:s,update(D,X,nt,pt,it,Z){let at={x:nt.x,z:nt.z,...Z,tilt:nt.tilt??0,slack:V};nt.reach&&Object.assign(at,{wide:nt.reach,deep:nt.reach,near:nt.reach});let bt=Math.hypot(at.x-F.x,at.z-F.z);if((!B.length&&(bt>1.3||Math.abs(at.wide-F.wide)>.8||Math.abs(at.tilt-F.tilt)>.06)||bt>4)&&(Object.assign(F,at),at.frustum=N.setFromProjectionMatrix(H.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse)),B=y.map(Rt=>()=>Rt.refill(at)),bt>4||nt.filming)){for(let Rt of B)Rt();B=[]}for(let Rt of B.splice(0,3))Rt();let Dt=Is({x:hs(nt.x),y:us(nt.z)});if(G.lerp(z.set(lm[Dt]),1-Math.exp(-D*1.4)),t.fog.color.copy(G),t.background.copy(G),P.material.uniforms.uAir.value.copy(G),P.visible=nt.z>20||nt.reach>40,!pt&&cm[Dt]&&Math.random()<D*(Dt==="maple"?9:5)){let Rt=cm[Dt],le=Rt[Math.floor(Math.random()*Rt.length)],Ht=nt.x+(Math.random()-.4)*16,te=nt.z+(Math.random()-.6)*10;Dt==="mushroom"?e.add("puff",Ht,.3+Math.random()*1.6,te,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:le}):e.add("flake",Ht,5,te,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:le})}Math.abs(nt.x-xt(Ye.x))<20&&C.forEach((Rt,le)=>{let Ht=X/(5200+le*1100)+le*1.7,te=.3+le*.15;Rt.position.set(xt(Ye.x)+Math.cos(Ht)*Ye.rx/ye*te,-.12,_t(Ye.y)+Math.sin(Ht)*Ye.ry/ye*te),Rt.rotation.y=-Ht});let At=Math.abs(nt.x-xt(Ye.x))<20;for(let Rt of C)Rt.visible=At}}}var Pn=6e4,fs={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:Pn},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*Pn},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*Pn},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*Pn},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*Pn},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*Pn},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*Pn},sweetpotato:{label:"Khoai lang",icon:"\u{1F360}",seed:3,sell:9,grow:3.5*Pn},chili:{label:"\u1EDAt",icon:"\u{1F336}\uFE0F",seed:4,sell:12,grow:5*Pn},pineapple:{label:"D\u1EE9a",icon:"\u{1F34D}",seed:7,sell:19,grow:8*Pn},dragonfruit:{label:"Thanh long",icon:"\u{1F409}",seed:9,sell:28,grow:12*Pn},lavender:{label:"O\u1EA3i h\u01B0\u01A1ng",icon:"\u{1FABB}",seed:4,sell:10,grow:4.5*Pn,calm:!0},grape:{label:"Nho",icon:"\u{1F347}",seed:14,sell:13,grow:5*Pn,place:"vine",harvests:3},passion:{label:"Chanh d\xE2y",icon:"\u{1F7E3}",seed:18,sell:18,grow:7.5*Pn,place:"vine",harvests:3},orange:{label:"Cam",icon:"\u{1F34A}",seed:45,sell:6,grow:20*Pn,place:"tree",gives:4},mango:{label:"Xo\xE0i",icon:"\u{1F96D}",seed:60,sell:8,grow:20*Pn,place:"tree",gives:4}},uv=3;var fv=Object.fromEntries(Object.entries(fs).filter(([,{place:n}])=>n!=="tree").map(([n,{label:t,icon:e,sell:i}])=>["giant-"+n,{label:t+" kh\u1ED5ng l\u1ED3",icon:"\u{1F31F}"+e,sell:i*uv}])),Ku={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12}},dv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([n,[t,e]])=>["meat-"+n,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),SE={...fs,...Ku,...dv,...fv};var pv=6,ar=9,kc=ar+2;var ju=n=>n>=ar,Qu=(n,t)=>ju(t)||t<(n??pv);function tf(n,t){if(!n)return null;let{grow:e,place:i}=fs[n.crop],s=n.auto||i==="tree",r=n.pest?e*n.pest:e,o=Math.min(r,n.growth+Math.max(0,(s?t:Math.min(t,n.wetUntil))-n.at)),a=o>=e,l=!!n.pest&&o>=r;return{growth:o,share:o/e,ripe:a,worm:l,dry:!a&&!s&&t>=n.wetUntil,left:e-o}}function um(n,t,e){if(!n)return e?"sow":null;let i=tf(n,t);return i.ripe?e?"harvest":null:i.worm?"worm":i.dry?"water":null}var Ze={net:330,left:190,right:470,top:1520,bottom:1645};var fm=({x:n,y:t},e=0)=>n>Ze.left-e&&n<Ze.right+e&&t>Ze.top-e&&t<Ze.bottom+e;var TE=5*6e4;var Qn={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},pa=Object.entries(Qn).flatMap(([n,{region:t,count:e}])=>Array.from({length:e},(i,s)=>({id:n+"-"+s,kind:n,region:t})));var ef=9e3,dm=(n,t,e)=>li(n*7919+t*104729+e*31)();function pm(n,t){let{region:e,kind:i}=pa[n],s=ai[e],r=dm(n,t,1)*Math.PI*2,o=Math.sqrt(dm(n,t,2))*(s.r-(Qn[i].big?55:20));return{x:s.x+Math.cos(r)*o,y:s.y+Math.sin(r)*o}}function Hc(n,t){let e=t+n*2371,i=Math.floor(e/ef),s=e-i*ef,r=pm(n,i),o=pm(n,i+1),a=Math.hypot(o.x-r.x,o.y-r.y),l=Qn[pa[n].kind].pace,c=Math.min(ef*.8,a/l*1e3),h=Math.min(1,s/c),f=h<1;return{x:r.x+(o.x-r.x)*h,y:r.y+(o.y-r.y)*h,vx:(o.x-r.x)/(a||1),vy:(o.y-r.y)/(a||1),speed:f?a/c*1e3:0}}var mv=15e4,nf=(()=>{let n=li(4711),t=[];for(let[e,{region:i}]of Object.entries(Ku)){if(!i)continue;let s=ai[i];for(let r=0,o=0;o<(i==="beach"?5:9)&&r<400;r++){let a=n()*Math.PI*2,l=60+n()*400,c=Math.round(s.x+Math.cos(a)*l),h=Math.round(s.y+Math.sin(a)*l);i==="beach"&&(h<1450||as({x:c,y:h})||fm({x:c,y:h},20)||Math.abs(c-an.x)<50)||!Yp(c,h)||t.some(f=>Math.hypot(f.x-c,f.y-h)<70)||(t.push({x:c,y:h,kind:e,region:i}),o++)}}return t})();function mm(n,t){let e=Math.floor((t+n*13007)/mv);return{cycle:e,kind:li(n*599+e*8191)()<.09?"crystal":nf[n].kind}}var mi=(n,t,e,i,s=.16,r=.7,o="#6fb84d")=>[new me(1,5,3).scale(s,.03,s*.4).translate(s*.8,0,0).rotateZ(r).rotateY(i).translate(n,t,e),o],Ge=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),Ci=(n,t,e,i,s=1,r=1,o=1)=>new me(n,7,5).scale(s,r,o).translate(t,e,i),gm=(n,t)=>()=>Array.from({length:16},(e,i)=>{let s=-.56+i%8*.16,r=i<8?.98:.56;return mi(s,r,.02,i*2.1,.2,.5-i%3*.5,i%2?n:t)}),xm=(n,t)=>()=>[[mt(.09,.14,.95,0,.47,0,7),"#94694c"],...[[0,1.62,0,.52],[.4,1.25,.1,.42],[-.4,1.28,-.05,.43],[.05,1.22,.38,.4],[-.05,1.25,-.38,.4]].map(([e,i,s,r],o)=>[new me(r,9,7).translate(e,i,s),o%2?n:t])],ym=(n,t,e)=>()=>Ge(9,(i,s)=>{let r=.66-s%3*.06,o=1.08+s%3*.32;return[Ci(.1,Math.sin(i)*r,o,Math.cos(i)*r,1,e,1),s%3?n:t]}),Gc=[[0,0]],gv={carrot:[()=>Ge(7,(n,t)=>mi(0,.04,0,n,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new Ae(.1,.26,7).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[Ci(.1,0,.15,0),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>Ge(9,(n,t)=>mi(0,.08,0,n,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a")),()=>Ge(5,n=>[new Ae(.075,.15,6).rotateX(Math.PI).translate(Math.cos(n)*.22,.12,Math.sin(n)*.22),"#f0455a"]).concat(Ge(5,n=>[new yn(.055).translate(Math.cos(n)*.22,.2,Math.sin(n)*.22),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[mt(.02,.03,.8,0,.4,0,5),"#b98350"],...Ge(12,(n,t)=>mi(0,.16+t*.05,0,n*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>Ge(6,(n,t)=>[Ci(.095,Math.cos(n)*.17,.24+t%3*.19,Math.sin(n)*.17),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]],!0],corn:[()=>[[mt(.035,.05,1.15,0,.57,0,6),"#7cbb52"],...Ge(8,(n,t)=>mi(0,.15+t*.11,0,n*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[Ci(.05,0,1.18,0),"#f3d98b"]],()=>[0,2.6].flatMap((n,t)=>[[Ci(.08,0,0,0,1,2,1).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(n),"#ffd447"],[Ci(.075,0,0,0,1,1.3,1).rotateZ(-.3).translate(.085,.46+t*.2,0).rotateY(n),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]],!0],sunflower:[()=>[[mt(.03,.045,1.15,0,.57,0,6),"#6fae4a"],...Ge(5,(n,t)=>mi(0,.25+t*.15,0,n*2,.24,.3))],()=>[[new be(.15,.13,.08,11).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...Ge(12,n=>[new yn(1).scale(.13,.06,.03).translate(.21,0,0).rotateZ(n).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]],!0],pumpkin:[()=>[...Ge(7,(n,t)=>mi(Math.cos(n)*.15,.1,Math.sin(n)*.15,n,.2,.3,t%2?"#5c9f48":"#78b95a")),[new ge(.3,.02,4,12).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...Ge(7,n=>[Ci(.17,Math.cos(n)*.13,.2,Math.sin(n)*.13),n>3?"#f58a2e":"#ff9b3d"]),[mt(.025,.045,.14,0,.43,0,5),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>Ge(8,(n,t)=>mi(Math.cos(n)*.2,.08,Math.sin(n)*.2,n,.19,.25,t%2?"#4f9c4a":"#6cb65a")),()=>[[new me(.27,13,9).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...Ge(6,n=>[new ge(.262,.022,3,9,Math.PI).rotateY(n/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]],sweetpotato:[()=>Ge(9,(n,t)=>mi(Math.cos(n)*.12,.07,Math.sin(n)*.12,n,.19,.2+t%3*.2,t%3?"#6aa84f":"#9a6aa8")),()=>Ge(3,(n,t)=>[Ci(.095,0,0,0,1.75,1,1).rotateY(n+.4).translate(Math.cos(n)*.2,.07,Math.sin(n)*.2),t?"#c5597c":"#b0486f"]),[[-.4,-.2],[.06,.2],[.42,-.18]]],chili:[()=>[[mt(.02,.03,.42,0,.21,0,5),"#7a9a48"],...Ge(11,(n,t)=>mi(0,.18+t%4*.09,0,n*3,.2,.35,t%2?"#4f9f48":"#70bb58"))],()=>Ge(7,(n,t)=>[new Ae(.042,.2,5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(n)*.2,.26+t%3*.1,Math.sin(n)*.2),t%4?"#f03b32":"#ff8a2e"]),[[-.42,-.2],[.02,-.22],[.42,-.16],[-.22,.24],[.24,.24]]],pineapple:[()=>Ge(11,(n,t)=>[new Ae(.045,.42,4).translate(0,.21,0).rotateZ(-.5-t%3*.28).rotateY(n*2).translate(0,.04,0),t%2?"#5b9d6a":"#7cb87a"]),()=>[[new me(.15,8,7).scale(1,1.45,1).translate(0,.4,0),"#f2b23a"],...Ge(9,(n,t)=>[new yn(.035).translate(Math.cos(n*2)*.145,.3+t%3*.1,Math.sin(n*2)*.145),"#d98a24"]),...Ge(6,(n,t)=>[new Ae(.035,.26,4).translate(0,.12,0).rotateZ(-.2-t%2*.35).rotateY(n).translate(0,.59,0),"#67ad5c"])],[[-.4,-.1],[.04,.14],[.44,-.12]]],dragonfruit:[()=>[[mt(.05,.06,.85,0,.42,0,6),"#a97a50"],...Ge(7,(n,t)=>[new ge(.26,.045,4,7,2.5).rotateY(-n).translate(Math.cos(n)*.24,.72+t%2*.08,Math.sin(n)*.24),t%2?"#4fa35c":"#6cbb68"])],()=>Ge(5,(n,t)=>[[Ci(.1,0,0,0,1,1.25,1),"#ff4f93"],...[0,2.1,4.2].map(e=>[new Ae(.028,.13,4).rotateZ(-.7).rotateY(e).translate(Math.cos(e)*.09,.07,-Math.sin(e)*.09),"#b9e07a"])].map(([e,i])=>[e.translate(Math.cos(n)*.45,.5+t%2*.22,Math.sin(n)*.45),i])).flat(),[[-.34,0],[.36,.02]],!0],lavender:[()=>Ge(8,(n,t)=>[new be(.008,.014,.4+t%3*.06,3,1,!0).translate(0,.2,0).rotateZ(-.22).rotateY(n),t%2?"#7fae6a":"#94bf7c"]),()=>Ge(8,(n,t)=>[new yn(1).scale(.035,.13,.035).translate(0,.46+t%3*.06,0).rotateZ(-.22).rotateY(n),t%3?"#9a7be0":"#b79bf0"]),[[-.44,-.24],[0,-.26],[.44,-.24],[-.44,.24],[0,.22],[.44,.24]]],grape:[gm("#5fa548","#86c25e"),()=>[-.45,-.12,.2,.5].flatMap((n,t)=>Array.from({length:7},(e,i)=>[new ko(.055).translate(n+[0,-.06,.06,-.03,.04,0,0][i],.82-[0,0,0,.08,.08,.15,.22][i]-t%2*.3,.1+i%2*.04),i%3?"#7a4fc0":"#9a72dc"])),Gc,!0],passion:[gm("#4f9a55","#79bd63"),()=>[[-.48,.82],[-.2,.42],[.05,.86],[.3,.4],[.52,.78]].flatMap(([n,t],e)=>[[Ci(.1,n,t,.11),e%2?"#6f3d86":"#8a4fa0"],[new yn(.04).translate(n,t+.1,.11),"#a9cf6a"]]),Gc,!0],orange:[xm("#4f9f48","#6cb65a"),ym("#ff9a2e","#ffb14d",1),Gc,!0],mango:[xm("#3f8f4c","#5fae5a"),ym("#ffb52e","#ff8a4d",1.35),Gc,!0]};function xv(n){let t=["\u{1F4A7}","\u{1F41B}","\u{1FAB5}","\u{1F331}",...Object.values(fs).map(({icon:f})=>f)],e=Math.ceil(Math.sqrt(t.length)),i=96,s=document.createElement("canvas");s.width=s.height=e*i;let r=s.getContext("2d");r.strokeStyle="#8b6a4c",r.lineWidth=5,r.font="46px system-ui",r.textAlign="center",r.textBaseline="middle",t.forEach((f,u)=>{let d=u%e*i+48,p=Math.floor(u/e)*i+46;r.fillStyle="#fffdf6",r.beginPath(),r.arc(d,p,38,0,7),r.fill(),r.stroke(),r.fillStyle="#4b3a33",r.fillText(f,d,p+4)});let o=new $n(s),a=new nn(1,1),l=new Ms(new Float32Array(n*2),2);o.colorSpace=$e,a.setAttribute("aCell",l);let c=new Le(a,new An({uniforms:{uMap:{value:o},uSide:{value:e},uTime:Wi},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,fragmentShader:`varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; 
#include <colorspace_fragment>
}`}),n);c.frustumCulled=!1,c.renderOrder=4,c.count=0;let h=new $t;return{mesh:c,begin(){c.count=0},add(f,u,d,p){let x=t.indexOf(f),m=c.count++;l.setXY(m,x%e,Math.floor(x/e)),c.setMatrixAt(m,h.makeTranslation(u,d,p))},end(){c.visible=c.count>0,c.instanceMatrix.needsUpdate=l.needsUpdate=!0}}}function yv(){let n=new fe,t=re({vertexColors:!0}),e=(s,r,o)=>{let a=new Nn([new vt(-s/2,0),new vt(s/2,0),new vt(s*.34,r*.62),new vt(0,r),new vt(-s*.34,r*.62)]);return new Si(a,{depth:o,bevelEnabled:!1}).translate(0,0,-o/2)};n.add(new wt(Ot([[Tt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[Tt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[Tt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[Tt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[Tt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[Tt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[Tt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[Tt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[Tt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[Tt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[mt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new me(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new ge(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,o])=>[new be(.3,.3,.56,14).rotateZ(1.57).translate(s,r,o),"#f0cc6a"])]),t));let i=new wt(Ot([...Ge(4,s=>[Tt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[Gt(.13,0,0,.03,9),"#b98350"]]),t);return i.position.set(2.05,2.75,.5),n.add(i),n.position.set(xt(Vi.x),0,_t(Vi.y)),{group:n,mill:i}}var _v=(n,t,e,i,s,r)=>new Qe(n,t,e).translate(i,s,r),Mv=()=>Ot([[mt(.045,.05,1.5,0,.75,0,6),"#a97a50"],[mt(.035,.035,1.2,0,0,0,6).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[Tt(.5,.56,.26,0,.86,0,.1,1),"#5f9fd0"],...[-.34,.34].map(n=>[Tt(.44,.2,.22,n,1.02,0,.08,1),"#5f9fd0"]),[Gt(.24,0,1.4,0,10),"#f4d9a0"],[mt(.42,.44,.04,0,1.55,0,13),"#dcae5c"],[mt(.16,.24,.24,0,1.68,0,10),"#e7bd6c"],...[.09,-.09].map(n=>[Gt(.032,n,1.43,.22,5),"#4a3a33"]),[new Ae(.035,.13,5).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[_v(.13,.13,.03,.12,.8,.14),"#ffd35e"]]);function _m(n,t){let e=new fe,i=re({vertexColors:!0}),s=re({vertexColors:!0,sway:.04}),r=On(re({vertexColors:!0,sway:.02,key:"airy"})),o=Ot([[Tt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(it=>[new be(.05,.1,1.2,5,1,!0).rotateZ(Math.PI/2).scale(1,.8,1).translate(0,.11,it),"#ffffff"])]),a=Ot([[Tt(5.5,.05,5.45,0,.005,.775,.02),"#d9b878"],...[-1.93,3.48].map(it=>[Tt(5.6,.1,.1,0,.06,it,.04),"#b98350"]),...[-1,1].map(it=>[Tt(.1,.1,5.45,it*2.76,.06,.775,.04),"#b98350"])]),l=sn.length*kc,c=new Le(a,Ai(i),sn.length),h=new Le(o,re(),sn.length*ar),f=new Le(Ot([[mt(.62,.68,.12,0,.05,0,18),"#ffffff"],[new ge(.64,.06,5,18).rotateX(Math.PI/2).translate(0,.1,0),"#d8c7a4"]]),h.material,sn.length*2);h.receiveShadow=c.receiveShadow=f.receiveShadow=!0,h.frustumCulled=f.frustumCulled=!1;let u=new $t,d=new Ne,p=new L(0,1,0),x=new qt,m=new L,g=new L,_=(it,Z,at,bt,Dt,At,Rt)=>it.setMatrixAt(Z,u.compose(m.set(at,bt,Dt),d.setFromAxisAngle(p,At),g.setScalar(Rt)));sn.forEach((it,Z)=>_(c,Z,xt(it.x),0,_t(it.y),0,1));for(let it of[h,f])for(let Z=0;Z<it.instanceMatrix.count;Z++)it.setColorAt(Z,x);c.computeBoundingSphere(),e.add(c,h,f);let M=(it,Z,at,bt=s)=>{let Dt=new Le(it,bt,Z);return Dt.count=0,Dt.frustumCulled=!1,Dt.castShadow=!!at,Dt.customDepthMaterial=hi.repeated,e.add(Dt),Dt},v={};for(let[it,[Z,at,bt,Dt]]of Object.entries(gv)){let At=(fs[it].place==="tree"?2:ar)*sn.length*bt.length,Rt=fs[it].place==="tree"?r:s;v[it]={places:bt,meshes:[M(Ot(Z()),At,Dt,Rt),M(Ot(at()),At,!1,Rt)]}}let w=M(Ot([...[-.62,.62].map(it=>[mt(.035,.045,1.15,it,.57,0,6),"#a97a50"]),...[1.06,.62].map(it=>[new be(.02,.02,1.3,5,1,!0).rotateZ(Math.PI/2).translate(0,it,0),"#c89a66"])]),sn.length*ar,!0),b=M(Ot([[mt(.03,.04,.34,0,.17,0,6),"#8fa3b5"],[mt(.09,.05,.06,0,.36,0,8),"#5fb3f0"],[Ci(.045,0,.42,0),"#ff9d4d"]]),sn.length*ar),y=new Le(Ot([[mt(.02,.025,.14,0,.07,0,5),"#8ccb62"],mi(0,.13,0,.3,.1,.4,"#93d468"),mi(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);y.count=0,y.frustumCulled=!1;let S=Ot([[mt(.04,.05,.8,0,.4,0,7),"#96633f"],[Tt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),P=(it,Z,at)=>{let bt=new fe,Dt=new wt(new nn(1.26,.32));return Dt.position.set(0,.86,.04),bt.add(new wt(S,i),Dt),bt.position.set(xt(it),0,_t(Z)),bt.scale.setScalar(at),bt.visible=!1,bt.face=Dt,e.add(bt),bt},R=sn.map(({x:it,y:Z})=>P(it-88,Z-82,1)),C=P(ss.x,ss.top-14,1.25),F=M(Mv(),sn.length,!0),N=xv(l);F.geometry.scale(.9,.9,.9),e.add(N.mesh);let{group:H,mill:V}=yv();e.add(y,H),H.traverse(it=>{it.isMesh&&(it.castShadow=!0)});let B={pinecone:n.geometry["prop-pinecone"],mushroom:n.geometry["prop-morel"],bamboo:Ot([[new Ae(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new Ae(.14,.22,9).translate(0,.11,0),"#a5764c"],[new Ae(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:Ot([[new me(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new me(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[mt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:Ot([...[-1.1,-.55,0,.55,1.1].map((it,Z)=>[new Ae(.09,.3-Math.abs(Z-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(it).translate(0,.16,0),Z%2?"#f0683a":"#e44c35"]),[mt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:Ot([...[-2,-1,0,1,2].map(it=>[new me(1,8,6).scale(.055,.19-Math.abs(it)*.018,.07).translate(0,.15,0).rotateZ(it*-.36).translate(0,.03,0),it%2?"#ffb7a3":"#ffe1d2"]),[Gt(.07,0,.05,0,8),"#ff9d86"]]),starfish:Ot([...[0,1,2,3,4].map(it=>[new Ae(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(it*1.2566),it%2?"#ff9a4d":"#ff8438"]),[Gt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(it=>[Gt(.018,Math.sin(it*-1.2566)*.13,Math.cos(it*1.2566)*.13,.045,5),"#fff0d8"])].map(([it,Z])=>[it.translate(0,.24,0),Z])),crystal:Ot([[new yn(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new yn(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new yn(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]])},G=re({vertexColors:!0,rim:.6}),z=nf.map(it=>{let Z=new wt(B[it.kind],G);return Z.position.set(xt(it.x),0,_t(it.y)),Z.castShadow=!0,t.add(Z),Z});t.add(e);let D=0,X=(it,Z,at)=>Math.abs(it-at.x)<Math.max(7+Math.max(0,at.z-Z)*.4,at.reach??0)&&Z-at.z<5.5&&at.z-Z<Math.max(13.5,at.reach??0);function nt(it,Z,at,bt){let Dt=0,At=0,Rt=0,le=0,Ht=0,te=0,ce=Object.fromEntries(Object.keys(v).map(gt=>[gt,0]));R.forEach(gt=>{gt.visible=!1}),N.begin();let dt=new Map(it.fields.map(gt=>[gt.field,gt]));for(let gt=0;gt<sn.length;gt++){let{id:q,beds:ht=[],open:Q,sprinklers:yt=[],scarecrow:ft}=dt.get(gt)??{},Et=q===at&&q!==void 0;R[gt].visible=q!==void 0&&X(xt(sn[gt].x),_t(sn[gt].y),bt),ft&&_(F,te++,xt(sn[gt].x+96),0,_t(sn[gt].y-84),-.25,.8);for(let Lt=0;Lt<kc;Lt++){let kt=Du(gt,Lt),O=xt(kt.x),ie=_t(kt.y),Kt=ju(Lt);if(!X(O,ie,bt)||!Qu(Q,Lt)&&!(Et&&Lt===Q))continue;let Yt=ht[Lt],St=tf(Yt,Z),Se=Kt?f:h,Jt=Kt?Rt++:At++,se=!Qu(Q,Lt);if(_(Se,Jt,O,se?-.06:0,ie,0,1),Se.setColorAt(Jt,x.set(Kt&&Et?"#f0b04c":se?"#cbb98a":Yt?Yt.fed?St.dry?"#8a5f45":"#67442f":St.dry?"#b07b50":"#83593e":Et?"#b98358":"#c0946a")),se){N.add("\u{1FAB5}",O,.75,ie);continue}if(!Kt&&yt.includes(Lt)&&_(b,Ht++,O+.62,.1,ie-.46,0,1),!Yt){Kt&&Et&&N.add("\u{1F331}",O,.8,ie);continue}let{place:I}=fs[Yt.crop],{places:T,meshes:K}=v[Yt.crop],Mt=Yt.times>0;I==="vine"&&_(w,le++,O,.1,ie,0,1),T.forEach(([Ft,ot],lt)=>{let Ut=(gt*kc+Lt)*1.3+lt*2.1,k=["sunflower","grape","passion"].includes(Yt.crop)?0:Ut;if(St.share<.16&&!Mt){Dt<220&&_(y,Dt++,O+Ft,.14,ie+ot,Ut,(.7+St.share*4)*(Kt?2:1));return}let E=(Mt?1:.38+.62*Math.min(1,St.share*1.08))*(Kt?.76:1),U=ce[Yt.crop]++,Y=Yt.big&&St.ripe&&!lt?1.9:1;_(K[0],U,O+Ft,.13,ie+ot,k,E),_(K[1],U,O+Ft,.13,ie+ot,k,E*Y*Math.min(1,Math.max(.001,(St.share-.55)/.42)))});let ut=um(Yt,Z,Et),Nt={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:fs[Yt.crop].icon}[ut];Nt&&N.add(Nt,O,Kt?1.95:1.25,ie)}}N.end();for(let[gt,{meshes:q}]of Object.entries(v))for(let ht of q)pt(ht,ce[gt]);for(let[gt,q]of[[y,Dt],[h,At],[f,Rt],[w,le],[b,Ht],[F,te]])pt(gt,q);h.instanceColor.needsUpdate=f.instanceColor.needsUpdate=!0}function pt(it,Z){it.count=Z,it.visible=Z>0,it.instanceMatrix.needsUpdate=!0}return{refresh(){D=0},update(it,Z,at,bt,Dt,At){let Rt=e.visible=at.z>0&&at.z<38&&at.x>-28&&at.x<32||at.reach>40;if(V.rotation.z=it/1400,Rt&&it-D>400){D=it,nt(bt,Z,At,at),C.visible=X(C.position.x,C.position.z,at),C.face.text||(C.face.text="\u{1F34A} V\u01B0\u1EDDn c\xE2y",C.face.material=Ds(C.face.text,{width:320,height:80,font:"bold 38px system-ui"}));for(let{id:le,field:Ht}of bt.fields){let te=le===At?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":Dt.get(le)??"",{face:ce}=R[Ht];ce.text!==te&&(ce.text=te,ce.material.map?.dispose(),ce.material.dispose(),ce.material=Ds(te,{width:320,height:80,font:"bold 38px system-ui"}))}}z.forEach((le,Ht)=>{let{x:te,z:ce}=le.position;if(Math.abs(te-at.x)>17||Math.abs(ce-at.z)>20){le.visible=!1;return}let{cycle:dt,kind:gt}=mm(Ht,Z);le.visible=bt.taken[Ht]!==dt,le.geometry=B[gt],le.position.y=.06+Math.abs(Math.sin(it/420+Ht))*.09,le.rotation.y=it/1300+Ht,le.scale.setScalar(gt==="crystal"?1.5:1.35)})}}}var vv=900;var Mm=n=>n/vv*1e3;function vm(n,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...Hc(n,t),speed:0,gone:!0};let i=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!i||t<i.start||t>=i.back)return Hc(n,t);let s=t<i.end,r=s?i.to:Hc(n,i.back),o=s?i:i.to,a=s?i.start:i.end,l=s?i.end:i.back,c=(t-a)/(l-a),h=Math.hypot(r.x-o.x,r.y-o.y);return{x:o.x+(r.x-o.x)*c,y:o.y+(r.y-o.y)*c,vx:(r.x-o.x)/(h||1),vy:(r.y-o.y)/(h||1),speed:h/(l-a)*1e3,scared:s}}var bv={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},bm=(n,t,e,i)=>new me(n,12,9).translate(t,e,i);function Sm(n,t){let e=On(re({vertexColors:!0,rim:.3})),i=pa.map(({id:s,kind:r},o)=>{let a=bv[r],l=new fe,c=R=>n.geometry["beast-"+r+"-"+R],h=(R,C)=>{let F=new wt(c(R),e);return F.castShadow=!0,C.add(F),F},f=h("body",l),u=h("head",l);u.position.set(...a.neck);let[d,p,x,m]=a.eyes,[g,_,M]=a.blush,v=new wt(Jr("eyes-"+r,()=>[1,-1].flatMap(R=>[[bm(m,R*d,p,x).scale(1,1,1),"#33262b"],[bm(m*.36,R*d-m*.25,p+m*.42,x+m*.78),"#ffffff"],[new me(1,10,6).scale(m*1.1,m*.65,m*.5).translate(R*g,_,M),"#ff9d94"]])),e);u.add(v);let[w,b,y,S]=a.legs,P=(r==="monkey"?[[1,y],[-1,y]]:[[1,y],[-1,y],[1,S],[-1,S]]).map(([R,C])=>{let F=h("leg",l);return F.position.set(R*w,b,C),F});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:o,root:l,body:f,head:u,legs:P,heading:o,phase:0,happy:0,look:0}});return{list:i,cheer(s,r){let o=i.find(a=>a.id===s);return o&&(o.happy=r+2200),o},update(s,r,o,a,l,c,h,f){for(let u of i){let d=vm(u.index,o,h.beasts[u.id]),p=xt(d.x),x=_t(d.y),{root:m,head:g,legs:_,kind:M}=u;if(u.x=d.x,u.y=d.y,m.visible=!d.gone&&Math.abs(p-a.x)<20&&Math.abs(x-a.z)<24,f(u.id,o)&&m.visible&&(u.born=r),!m.visible)continue;let{tall:v,big:w}=Qn[M],b=d.speed>0,y=r<u.happy,S=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,P=b?Math.atan2(d.vx,d.vy):y&&l?Math.atan2(l.x-d.x,l.y-d.y):u.heading;u.heading+=Math.atan2(Math.sin(P-u.heading),Math.cos(P-u.heading))*(1-Math.exp(-s*(w?3.5:7))),u.phase+=s*(b?d.speed/(w?9:6.5):0);let R=Math.sin(u.phase),C=r/1e3+u.index*1.7;_.forEach((z,D)=>{z.rotation.x+=((b?R*(D===0||D===3?.5:-.5):0)-z.rotation.x)*Math.min(1,s*12)});let F=y?Math.abs(Math.sin(r/150))*(w?.12:.3):b?Math.abs(R)*.04:0;m.position.set(p,F,x),m.rotation.set(0,u.heading,b?R*.025:0);let N=(r-(u.born??-9999))/420,H=u.size??=m.scale.x;m.scale.setScalar(H*(N<1?Math.max(.05,N*(2-N)):1));let V=1+Math.sin(C*2)*.012;u.body.scale.set(V,V,1);let B=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-u.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-u.heading)))):Math.sin(C*.6)*.25;u.look+=(B-u.look)*Math.min(1,s*4);let G=!b&&!S&&Math.sin(C*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=u.look,g.rotation.x+=((y?-.18+Math.sin(r/110)*.12:G+Math.sin(C*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=y?Math.sin(r/130)*.1:0,c.add(p,x,w?1.25:v>1.2?.62:.5)}}}}var Vc={puff:130,heart:48,flake:180};function Wc(n,t){let e=new nn(.11,.07),i={puff:new Le(new me(.1,9,7),re({rim:.1}),Vc.puff),heart:new Le(n.geometry["prop-heart"],new He({vertexColors:!0}),Vc.heart),flake:new Le(e,new He({side:gn}),Vc.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(i))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(sa),t.add(d);let r=new $t,o=new Ne,a=new qn,l=new L,c=new L,h=new qt;function f(d,p,x,m,{vx:g=0,vy:_=0,vz:M=0,life:v=1,size:w=1,color:b="#ffffff",gravity:y=0,drag:S=0,grow:P=0}={}){s[d].length>=Vc[d]&&s[d].shift(),s[d].push({x:p,y:x,z:m,vx:g,vy:_,vz:M,life:v,age:0,size:w,color:b,gravity:y,drag:S,grow:P,spin:Math.random()*6})}let u=d=>(Math.random()-.5)*2*d;return{add:f,dust(d,p){f("puff",d+u(.06),.06,p+u(.06),{vx:u(.25),vy:.35,vz:u(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(d,p,x,m,g=9){for(let _=0;_<g;_++)f("puff",d,p,x,{vx:u(1.7),vy:.5+Math.random()*1.6,vz:u(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[_%m.length],gravity:3.4})},hearts(d,p,x,m=1){for(let g=0;g<m;g++)f("heart",d+u(.45),p+Math.random()*.3,x+u(.3),{vx:u(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,x,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let _=0;_<m;_++)f("flake",d+u(.7),p+Math.random()*.4,x+u(.5),{vx:u(.9),vy:1.5+Math.random()*1.6,vz:u(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,x){f("flake",d,p,x,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,x]of Object.entries(s)){let m=i[p];if(m.visible=x.length>0,!!m.visible){for(let g=x.length-1;g>=0;g--){let _=x[g];if(_.age+=d,_.age>=_.life||_.y<-.05){x.splice(g,1);continue}_.vy-=_.gravity*d;let M=Math.exp(-_.drag*d);_.vx*=M,_.vz*=M,_.drag&&(_.vy*=M),_.x+=_.vx*d,_.y+=_.vy*d,_.z+=_.vz*d}x.forEach((g,_)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?a.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?a.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):a.set(0,0,0),m.setMatrixAt(_,r.compose(l.set(g.x,g.y,g.z),o.setFromEuler(a),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(_,h.set(g.color))}),m.count=x.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,x.length*g.itemSize),g.needsUpdate=!0)}}}}}var Ve=(n,t,e,i,s,r)=>{n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fillStyle=r,n.fill()};function Qr(n,t,e){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function lr(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)n.bezierCurveTo(...t.slice(s,s+3).flat());n.lineCap="round",n.lineWidth=e,n.strokeStyle=i,n.stroke()}var tw=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function Em(n,t,e,i,s){n.save(),n.translate(e,i),n.scale(s/48,s/48);let r="#443d32",o="#e6b954",a="#c95d47",l="#59845d";if(t==="bau")lr(n,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),Ve(n,5,-16,4,2,l),Ve(n,0,-6,7,7,"#b3974e"),Ve(n,0,7,11,10,"#cfab54"),Ve(n,-2,-7,4,5,"#e4c572"),Ve(n,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])lr(n,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,a);Ve(n,c*13,-7,5,5,a),Qr(n,[[c*17,-7],[c*18,-16],[c*12,-10]],a),Qr(n,[[c*13,-9],[c*10,-15],[c*10,-8]],a)}Ve(n,0,2,12,8,a),Ve(n,-2,0,7,4,"#df8060");for(let c of[-4,4])Ve(n,c,-5,1.6,1.8,r)}else if(t==="tom"){lr(n,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])Ve(n,c,h,1.2,2.5,"#b9654f");Qr(n,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],a),Ve(n,-10,-7,5,4,"#e69578"),Ve(n,-12,-8,1.2,1.2,r),lr(n,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,a)}else if(t==="ca")Qr(n,[[-8,0],[-18,-8],[-17,8]],"#458579"),Qr(n,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),Ve(n,2,0,13,8,"#75a894"),Ve(n,6,2,7,4,"#b5cba3"),Ve(n,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])Ve(n,c,-3+c/4,3,7,l);Ve(n,-1,3,11,8,"#cb8954"),Ve(n,-4,1,6,4,"#e0ae65"),Ve(n,8,-5,6,7,"#edc680"),Ve(n,8,-12,5,2.7,a),Qr(n,[[13,-6],[19,-4],[13,-2]],o),Ve(n,10,-7,1.2,1.2,r);for(let c of[-3,3])lr(n,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])lr(n,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),lr(n,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),Ve(n,c*9,-3,5,3,"#bc885b");Ve(n,0,3,8,11,"#c39764"),Ve(n,0,9,5,4,"#ebd0a0");for(let c of[-3,3])Ve(n,c,1,1.3,1.6,r);Ve(n,0,8,2,1.6,r)}n.restore()}var sf=760,ma=390;var Sv={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},wm={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},Xc;function Tm(n){if(Xc)return Xc;let t=re({vertexColors:!0}),e=new Map,i=new wt(Ot([[mt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[mt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[Gt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new wt(Ot([[mt(.075,.04,.8,0,.4,0,9),"#b98350"],[Gt(.076,0,.8,0,9),"#cb9762"]]),t),r=new wt(Ot([[mt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[mt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[mt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[mt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new ge(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),o=new wt(Ot([[mt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[mt(.2,.2,.035,0,.2,0,12),"#b98048"],[new ge(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[Gt(.08,.07,.24,.03,8),"#f2503f"],[Gt(.075,-.07,.24,.05,8),"#ff9b3d"],[Gt(.07,0,.25,-.07,8),"#8fcb61"]]),t),a=new wt(Ot([...[0,1,2,3,4].map(f=>[new me(.09,9,7).scale(1,.5,1).translate(Math.cos(f*1.257)*.1,0,Math.sin(f*1.257)*.1),"#ff9dbb"]),[Gt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new wt(Ot([[mt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new Ae(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new wt(Ot([[Tt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(f=>[Tt(.07,.012,.15,f,.012,0,.004),"#e88b72"])]),t),h=new wt(Ot([[new ge(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new ge(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[mt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(f=>[Gt(.04,.2,f*.455,0,7),"#ffd35e"])]),t);return Xc={paint:t,rod:i,bow:h,club:s,can:r,blossom:a,pen:l,ticket:c,make(f){if(f==="\u{1F9FA}")return o.clone();if(f==="\u{1F338}"||f==="flower")return a.clone();let u={slipper:"slipper",poop:"poop"}[f]??Sv[f];if(u)return new wt(n.geometry["prop-"+u],t);let d=wm[f]?f:"\u{1F420}";if(!e.has(d)){let[p,x]=wm[d];e.set(d,re({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${x}), smoothstep(.36, .66, pale));`}))}return new wt(n.geometry["prop-fish"],e.get(d))}},Xc}var Ns={carry:n=>(n.rotation.set(1.15,.3,0),n.position.set(.02,.04,.2),n.scale.setScalar(1.45),n),haul:n=>(n.rotation.set(0,0,-.2),n.position.set(.06,-.34,0),n.scale.setScalar(1.35),n),rod:n=>(n.rotation.set(2.18,0,0),n.position.set(-.06,0,0),n),can:n=>(n.rotation.set(1.3,0,0),n.position.set(-.05,-.02,.12),n.scale.setScalar(1.35),n),club:n=>(n.rotation.set(2.5,0,0),n),bow:n=>(n.setRotationFromMatrix(new $t().makeBasis(new L(0,-1,0),new L(0,0,1),new L(-1,0,0))),n.position.set(0,.6,.02),n.scale.setScalar(1.3),n),pen:n=>(n.rotation.set(.9,0,.4),n.position.set(-.05,-.02,.08),n)};var Ev=["\u2660","\u2663","\u2666","\u2665"],wv=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],Us=.62;function qc(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new $n(i);return s.colorSpace=$e,s.anisotropy=4,s}function Tv(){let n=new Nn,t=.29,e=.41,i=.045;n.moveTo(-t+i,-e),n.lineTo(t-i,-e),n.quadraticCurveTo(t,-e,t,-e+i),n.lineTo(t,e-i),n.quadraticCurveTo(t,e,t-i,e),n.lineTo(-t+i,e),n.quadraticCurveTo(-t,e,-t,e-i),n.lineTo(-t,-e+i),n.quadraticCurveTo(-t,-e,-t+i,-e);let s=new Ho(n,4),r=s.attributes.uv,o=s.attributes.position;for(let f=0;f<r.count;f++)r.setXY(f,(o.getX(f)+t)/(2*t),(o.getY(f)+e)/(2*e));let a=s.clone().rotateY(Math.PI),l=(f,u)=>{f.fillStyle=u,f.fillRect(0,0,128,180)},c=new He({map:qc(128,180,f=>{l(f,"#fff6df"),f.fillStyle="#d9606b",f.beginPath(),f.roundRect(9,9,110,162,12),f.fill(),f.fillStyle="#f2a0a4";for(let u=0;u<6;u++)for(let d=0;d<4;d++)f.beginPath(),f.arc(26+d*25,27+u*25,6,0,7),f.fill();f.fillStyle="#fff6df",f.beginPath(),f.arc(64,90,25,0,7),f.fill(),f.fillStyle="#d9606b",f.font="34px system-ui",f.textAlign="center",f.fillText("\u273F",64,102)})}),h=new Map;return f=>{if(f!==void 0&&!h.has(f)){let x=wv[Math.floor(f/4)],m=Ev[f%4];h.set(f,new He({map:qc(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=f%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(x,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let u=new fe,d=new wt(s,f===void 0?c:h.get(f)),p=new wt(a,c);return d.position.z=.004,u.add(d,p),u}}function Am({library:n,items:t,contactShadows:e,lights:i}){let s=new _s;i(s).position.set(-4,7,7);let o=new pn(30,sf/ma,.5,60);o.position.set(0,4.9,10.4),o.lookAt(0,.62,0),o.updateMatrixWorld();let a=e(s,12),l=Wc(n,s),c=Tv(),h=new fe,f=new fe;s.add(h,f);let u=re({vertexColors:!0}),d=new Le(Ot([[new me(.62,26,10).scale(1,.16,1),"#ffffff"]]),re({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,x=new Map,m=[],g=new $s,_=new L,M=new $t,v,w=[],b,y=new Map,S=1,P=new L,R=1,C=!1,F="",N=[],H,V,B=[],G="",z=0,D,X;function nt(q,ht,Q){return g.setFromCamera(new vt(q/sf*2-1,1-ht/ma*2),o),g.ray.intersectPlane(new Ln(new L(0,1,0),-Q),new L)}function pt(){if(h.clear(),!v)return;let q=_n[v].color,ht=nt(380,120,Us),Q=nt(380,{baucua:338,loto:252}[v]??304,Us);P=ht.clone().lerp(Q,.5);let yt=(Q.z-ht.z)/2,ft=P.clone().project(o),Et=nt(v==="baucua"?606:590,(1-ft.y)/2*ma,Us).x,Lt=new qt(q),kt="#"+Lt.clone().lerp(new qt("#fff"),.28).getHexString(),O=new wt(Ot([[mt(1,1.01,.14,0,0,0,64),"#b77a4a"],[mt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[mt(.94,.94,.02,0,.075,0,64),kt],[mt(.925,.925,.022,0,.076,0,64),q],[mt(.8,.8,.024,0,.0765,0,64),kt],[mt(.79,.79,.026,0,.0768,0,64),q],[mt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),u);O.scale.set(Et,1,yt),O.position.set(P.x,Us-.09,P.z),h.add(O);let ie=nt(380,96,0),Kt=nt(380,378,0),Yt=new wt(Ot([[mt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[mt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[mt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[mt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),u),St=ie.z+(Kt.z-ie.z)/2,Se=new L(0,0,St).project(o);if(Yt.scale.set(nt(738,(1-Se.y)/2*ma,0).x,1,(Kt.z-ie.z)/2),Yt.position.z=St,h.add(Yt),R=Math.min(1.25,Et/3),v==="baucua"){D??=new ui(n,"panda",{seed:8}),D.dress({hat:"cone",top:"vest"});let Jt=nt(380,122,0);D.root.position.set(Jt.x,.12,Jt.z),D.root.scale.setScalar(S*.96),s.add(D.root);let se=nt(380,158,Us),I=new wt(Ot([[mt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[mt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),u);I.position.copy(se),h.add(I),X=new wt(Ot([[new me(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new ge(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[Gt(.09,0,.53,0),"#f4c65f"]]),u),X.userData.home=se,h.add(X)}else D?.root.removeFromParent(),X=null}function it(){o.updateMatrixWorld();let q=nt(380,318,0),ht=q.clone().applyMatrix4(o.matrixWorldInverse).z;S=.275*2*-ht*Math.tan(o.fov/2*Math.PI/180)/1.9,y=new Map(w.map(Q=>{let yt=nt(Q.x,Q.y,0),ft=Q.y>300;return[Q.id,{x:yt.x,z:yt.z,heading:ft?Q.x>380?-.75:.75:Math.atan2(-yt.x*.75,3.4-yt.z*.4)}]})),pt(),F=G="",H=void 0}let Z=q=>(x.has(q)||x.set(q,{}),x.get(q));function at(){x.clear();for(let q of m)q.mesh?.removeFromParent();m.length=0,f.clear(),N=[],B=[],V=null,F=G="",H=void 0}function bt(q,ht,Q){(v!==q||b?.round!==Q?.round)&&at();let yt=q+JSON.stringify(ht.map(({id:Et,x:Lt,y:kt})=>[Et,Lt,kt])),ft=yt!==bt.layout;if(bt.layout=yt,v=q,w=ht,b=Q,!v){for(let Et of p.values())Et.dispose();p.clear(),l.clear();return}ft&&it()}function Dt(q,ht){if(!w.some(yt=>yt.id===q.id))return;let Q=Z(q.id);if((q.kind==="slam"||q.kind==="draw")&&(Q.motion={start:ht,kind:q.kind}),q.kind==="draw"&&m.push({icon:"card",target:q.id,at:ht,duration:420,arc:.8}),q.kind==="mark"&&(Q.writing=ht+850),q.kind==="emoji"&&(Q.emoji={value:q.value,until:ht+2450,since:ht}),q.kind==="deal"){let yt=Math.min(13,q.count);Q.dealing=ht+650+yt*q.targets.length*27;for(let ft=0;ft<yt;ft++)q.targets.forEach((Et,Lt)=>m.push({icon:"card",id:q.id,target:Et,at:ht+130+(ft*q.targets.length+Lt)*27,duration:370,arc:.55}))}q.kind==="kinh"&&(Q.cheering=ht+1350,Q.since=ht,q.targets.forEach((yt,ft)=>m.push({icon:"poop",id:q.id,target:yt,at:ht+410+ft*410,duration:450,arc:1.3,hit:"poop"}))),q.kind==="prank"&&Object.hasOwn(sr,q.action)&&(Q.toss=ht,m.push({icon:q.action,id:q.id,target:q.target,at:ht+120,duration:470,arc:1.4,hit:q.action}))}function At(q){let ht=v==="tienlen"&&b?.last?.cards||[],Q=ht.join();if(Q!==F){F=Q;for(let kt of N)kt.mesh.removeFromParent();let yt=y.get(b?.last?.id)??{x:0,z:3},ft=1.4*R*Math.min(1,2/o.aspect),Et=nt(380,228,Us),Lt=Math.min(.5*ft,4.4*R/Math.max(1,ht.length));N=ht.map((kt,O)=>{let ie=c(kt),Kt=O-(ht.length-1)/2;return f.add(ie),{mesh:ie,from:yt,size:ft,x:Et.x+Kt*Lt,z:Et.z+Math.abs(Kt)*.015,tilt:-Kt*.035,order:O,at:q+O*28}})}for(let yt of N){let ft=Math.min(1,Math.max(0,(q-yt.at)/330)),Et=1-(1-ft)**3;yt.mesh.position.set(yt.from.x+(yt.x-yt.from.x)*Et,Us+.26*yt.size+yt.order*.006+Math.sin(Et*Math.PI)*.9,yt.from.z+(yt.z-yt.from.z)*Et),yt.mesh.rotation.set(-.72,(1-Et)*5,yt.tilt),yt.mesh.scale.setScalar((.5+Et*.5)*yt.size)}}function Rt(q){let ht=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(ht!==H&&(H=ht,V?.mesh.removeFromParent(),V=null,ht!==void 0)){let ft=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],Et=qc(256,128,kt=>{kt.fillStyle=ft[ht%5],kt.fillRect(0,0,256,128);for(let O of[64,192])kt.fillStyle="#fffaf0",kt.beginPath(),kt.arc(O,64,37,0,7),kt.fill(),kt.fillStyle="#3a3340",kt.font="bold 44px system-ui",kt.textAlign="center",kt.fillText(ht,O,80)}),Lt=new wt(new me(.46,28,18).rotateY(Math.PI),new vs({map:Et,gradientMap:u.gradientMap}));f.add(Lt),V={mesh:Lt,born:q,map:Et}}if(!V)return;let Q=(q-V.born)/700,yt=Q<1?Math.abs(Math.cos(Q*Math.PI*2.5))*(1-Q)*1.5:0;V.mesh.position.set(P.x,Us+.46+yt,P.z+.1),V.mesh.rotation.set(-.32,Q<1?(1-Q)*7:Math.sin(q/900)*.16,0)}function le(q,ht){if(v!=="baucua")return;let Q=b?.phase==="shake",yt=b?.phase==="result"&&b.dice,ft=X.userData.home,Et=Q&&!C?Math.sin(q/48):0,Lt=yt?b.round+b.dice.join():"";if(Lt!==G){G=Lt,z=q;for(let ie of B)ie.removeFromParent();B=[],yt&&(B=b.dice.map((ie,Kt)=>{let Yt=te.get(ie)??qc(128,128,Jt=>{Jt.fillStyle="#fff8e8",Jt.fillRect(0,0,128,128),Em(Jt,ie,64,66,118)});te.set(ie,Yt);let St=new vs({map:Yt,gradientMap:u.gradientMap}),Se=new wt(Ht,St);return Se.userData={x:ft.x+(Kt-1)*.78,z:ft.z+.12},f.add(Se),Se}))}let kt=Math.min(1,(q-z)/420),O=yt?1-(1-kt)**3:0;X.position.set(ft.x+Et*.14+O*1.7,ft.y+.08+Math.abs(Et)*.16+Math.sin(O*Math.PI)*.8,ft.z-O*.25),X.rotation.set(0,0,Et*.16-O*.3),B.forEach((ie,Kt)=>{let Yt=Math.max(0,1-(q-z-120-Kt*90)/520);ie.position.set(ie.userData.x,ft.y+.36+Math.abs(Math.sin(Yt*7))*Yt*.8,ie.userData.z),ie.rotation.set(-.26+Yt*9,(Kt-1)*-.1+Yt*7,0),ie.scale.setScalar(1.12)}),D.heading=0,D.update(ht,q,Q?{kind:"shake",time:q}:yt?{mood:"happy"}:{})}let Ht=new Kr(.56,.56,.56,3,.09),te=new Map;function ce(q){for(let ht=m.length-1;ht>=0;ht--){let Q=m[ht];if(q<Q.at)continue;let yt=y.get(Q.id)??{x:P.x-1.3,z:P.z},ft=y.get(Q.target),Et=(q-Q.at)/Q.duration;if(!ft||Et>=1){Q.mesh?.removeFromParent(),m.splice(ht,1),ft&&Q.hit&&(Z(Q.target).impact={value:Q.hit,since:q,until:q+1050},Q.hit==="flower"?l.hearts(ft.x,1.7*S,ft.z,7):l.burst(ft.x,1.4*S,ft.z,Q.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}Q.mesh||(Q.mesh=Q.icon==="card"?c():t.make(Q.icon),Q.mesh.scale.setScalar(Q.icon==="card"?.72:2.1),f.add(Q.mesh));let Lt=Et*Et*(3-2*Et);Q.mesh.position.set(yt.x+(ft.x-yt.x)*Lt,.95+Math.sin(Et*Math.PI)*Q.arc,yt.z+(ft.z-yt.z)*Lt),Q.icon==="card"?Q.mesh.rotation.set(-1.3,0,Et*6):Q.mesh.rotation.set(Et*8,Et*5,0)}}function dt(q,ht){if(q.fanCount===ht||(q.fanCount=ht,q.fan?.removeFromParent(),q.fan=null,!ht))return;let Q=new fe;for(let yt=0;yt<ht;yt++){let ft=c(),Et=yt-(ht-1)/2;ft.position.set(Et*.14,-Math.abs(Et)*.02,yt*.008),ft.rotation.z=-Et*.17,Q.add(ft)}Q.scale.setScalar(.8),Q.position.set(0,.55,.72),Q.rotation.x=-.15,Q.rotation.y=Math.PI,q.body.add(Q),q.fan=Q}function gt(q,ht){let Q=new Set;a.begin(),v==="baucua"&&a.add(D.root.position.x,D.root.position.z,.8);let yt=0;for(let ft of w){let Et=y.get(ft.id),Lt=Z(ft.id);if(!Et)continue;Q.add(ft.id);let kt=p.get(ft.id);kt&&kt.animal!==ft.animal&&(kt.dispose(),p.delete(ft.id),kt=null),kt||(kt=new ui(n,ft.animal),s.add(kt.root),p.set(ft.id,kt)),kt.root.position.set(Et.x,.12,Et.z),kt.root.scale.setScalar(S),kt.heading=Et.heading,kt.dress(ft.outfit),kt.fade(ft.online);let O=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(ft.id),ie=b?.status==="playing",Kt=ie&&b.hands?.[ft.id],Yt={};Lt.impact?.until>q?Yt={kind:Lt.impact.value==="flower"?"smitten":"splat",time:q-Lt.impact.since}:O&&!C?Yt={kind:"cheer",time:q}:Lt.cheering>q?Yt={kind:"cheer",time:q-Lt.since}:Lt.toss&&q-Lt.toss<430?Yt={kind:"toss",time:q-Lt.toss}:Lt.motion&&q-Lt.motion.start<650?Yt={kind:Lt.motion.kind,time:q-Lt.motion.start}:Lt.dealing>q?Yt={kind:"deal",time:q}:Lt.writing>q?Yt={kind:"write",time:q}:Lt.emoji?.until>q?Yt=Lt.emoji.value==="\u{1F44B}"?{kind:"wave",time:q}:Lt.emoji.value==="\u{1F389}"?{kind:"cheer",time:q-Lt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Lt.emoji.value]??"happy"}:ie&&b.turn===ft.id?Yt={kind:Kt?"hold":"think",time:q}:Kt?Yt={kind:"hold",time:q}:b?.status==="finished"&&b.winners?.length&&(Yt={mood:"sleepy"});let St=Yt.kind==="write"?"pen":"";kt.gear!==St&&(kt.gear=St,kt.hold(St?Ns.pen(t.pen.clone()):null)),dt(kt,Yt.kind==="hold"?Math.min(5,Kt):0),kt.update(ht,q,Yt),O&&Math.random()<ht*12&&l.confetti(Et.x,2.1*S,Et.z,2),a.add(Et.x,Et.z,.82*S+.1,.015);let Se=ie&&b.turn===ft.id,Jt=Se?1.06+Math.sin(q/240)*.04:1;d.setMatrixAt(yt,M.makeScale(Jt*S,1,Jt*S).setPosition(Et.x,.06,Et.z)),d.setColorAt(yt++,new qt(Se?"#ffcf5c":"#f3e2bf")),ft.symbol=Lt.cheering>q?"\u{1F389} Kinh!":Lt.impact?.until>q?sr[Lt.impact.value].impact:Lt.emoji?.until>q?Lt.emoji.value:O?"\u{1F3C6}":""}d.count=yt,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),a.end();for(let[ft,Et]of p)Q.has(ft)||(Et.dispose(),p.delete(ft))}return{update:bt,effect:Dt,resize(q){Math.abs(q-o.aspect)<.005||(o.aspect=q,o.updateProjectionMatrix(),v&&it())},render(q,ht){if(!v)return;let{now:Q,delta:yt}=ht;C=ht.still,gt(Q,yt),At(Q),Rt(Q),le(Q,yt),ce(Q),l.update(yt),ht.marks?.(w.map(ft=>{let Et=y.get(ft.id);return!ft.symbol||!Et?null:(_.set(Et.x,2.3*S,Et.z).project(o),{id:ft.id,text:ft.symbol,x:(_.x+1)*50,y:Math.max(4,(1-_.y)*50)})}).filter(Boolean)),q.setClearColor(0,0),q.render(s,o)}}}function Rm(n){let t=new Map,e=0;function i(o,a){let l=t.get(o);if(!l){let c=document.createElement("div");c.className="tag "+a,n.append(c),l={element:c,text:null},t.set(o,l)}return l.frame=e,l}let s=(o,a)=>{o.text!==a&&(o.text=a,o.element.textContent=a)},r=(o,a,l)=>{let c="translate3d("+a.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";o.spot!==c&&(o.element.style.transform=o.spot=c)};return{begin(){e++},name(o,a,l){let c=i("n"+o.id,"tag-name"+(l?" own":""));s(c,o.name),r(c,a.x,a.y),c.online!==o.online&&(c.online=o.online,c.element.style.opacity=o.online?"":".55")},speech(o,a,l,c,h){let f=i("s"+o,"tag-speech"+(c?" own":""));s(f,l),r(f,Math.max(88,Math.min(h-88,a.x)),Math.max(74,a.y-24))},mark(o,a,l,c){let h=i("m"+o,"tag-mark");s(h,l),r(h,a.x+(c?58:0),a.y-20)},place(o,a,l){let c=i("p"+o,"tag-place");s(c,l),r(c,a.x,a.y)},end(){for(let[o,a]of t)a.frame!==e&&(a.element.remove(),t.delete(o))},clear(){for(let{element:o}of t.values())o.remove();t.clear()}}}var Cm={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var to=.3,Pm=.52,Hn=(n,t,e=.03,i=7)=>{let s=new L(...n),r=new L(...t);return new be(e,e,s.distanceTo(r),i).applyQuaternion(new Ne().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Im=(n,t=.62)=>[[Gt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,n),"#6b4a35"]],Av=Ot([[new ge(to,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new ge(to-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(n=>[new be(.009,.009,to*1.9,4).rotateX(n*Math.PI/4),"#e8e4d8"]),[Gt(.05,0,0,0,7),"#c9c4b6"]]),Rv=Ot([[Hn([-.1,0,0],[.1,0,0],.02),"#8a8794"],[Hn([.1,0,0],[.1,.13,0],.017),"#8a8794"],[Hn([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[Tt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[Tt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),Dm={};function Cv(n){let{frame:t,trim:e}=Cm[n],i=n==="tandem"?.2:0,s=-Pm-i,r=Pm,o=[[Hn([0,.3,s],[0,.62,s+.3],.03),t],[Hn([0,.3,0],[0,.58,-.18],.034),t],[Hn([0,.3,0],[0,.72,r-.16],.036),t],[Hn([0,.58,-.18],[0,.7,r-.17],.03),t],[Hn([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(a=>[Hn([a,.3,r],[a*.5,.84,r-.2],.022),"#d8d4c8"]),[Hn([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[Hn([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(a=>[Gt(.04,a,.95,r-.32,8),e]),...Im(-.18),...i?[...Im(-.62,.6),[Hn([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[Hn([0,.6,-.3],[0,.84,-.4],.02),t]]:[[Tt(.26,.06,.36,0,.56,-.56,.03),e],[Hn([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(a=>[new ge(to+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,a),e]),[Gt(.055,0,.84,r-.1,8),"#fff6c8"]];return n==="basket"&&(o.push([mt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[mt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((a,l)=>o.push([Gt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),a]))),i&&o.push([Gt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),Dm[n]??={body:Ot(o),back:s,front:r}}var Lm;function Nm(n){Lm??=re({vertexColors:!0});let{body:t,back:e,front:i}=Dm[n]??Cv(n),s=new fe,r=l=>{let c=new wt(l,Lm);return c.castShadow=!0,s.add(c),c};r(t);let o=[i,e].map(l=>{let c=r(Av);return c.position.set(0,to,l),c}),a=r(Rv);return a.position.set(0,.3,0),{id:n,root:s,spin:0,roll(l){this.spin+=l/to;for(let c of o)c.rotation.x=this.spin;a.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var ds={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Fs={x:2590,r:1.75,low:.9,from:-212,to:-160},Pv=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(n,t)=>{let e=t/12*Math.PI*2;return[Fs.x-Math.sin(e)*Fs.r*40,Fs.from+(Fs.to-Fs.from)*t/12,Fs.low+Fs.r-Math.cos(e)*Fs.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],Um=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Yc=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},rf;function of(){if(rf)return rf;let n=Pv.map(([u,d,p,x])=>({p:[u/40,p,d/40],up:x??[0,1,0]})),t=n.length,e=[];for(let u=0;u<t;u++){let[d,p,x,m]=[-1,0,1,2].map(g=>n[(u+g+t)%t]);for(let g=0;g<40;g++){let _=g/40,M=_*_,v=M*_;e.push({p:p.p.map((w,b)=>.5*(2*p.p[b]+(x.p[b]-d.p[b])*_+(2*d.p[b]-5*p.p[b]+4*x.p[b]-m.p[b])*M+(3*p.p[b]-d.p[b]-3*x.p[b]+m.p[b])*v)),up:p.up.map((w,b)=>w+(x.up[b]-w)*_)})}}let i=0;e.forEach((u,d)=>{u.s=i;let p=e[(d+1)%e.length];i+=Math.hypot(...p.p.map((x,m)=>x-u.p[m]))});let s=1200,r=[];for(let u=0,d=0;u<s;u++){let p=u/s*i;for(;d<e.length-1&&e[d+1].s<=p;)d++;let x=e[d],m=e[(d+1)%e.length],g=(p-x.s)/((d+1<e.length?m.s:i)-x.s);r.push({p:x.p.map((_,M)=>_+(m.p[M]-_)*g),up:x.up.map((_,M)=>_+(m.up[M]-_)*g)})}let o=u=>r[(u+s)%s];r.forEach((u,d)=>{u.t=Yc(o(d+2).p.map((p,x)=>p-o(d-2).p[x]))});let a=r.map((u,d)=>{let p=o(d+14).t.map((x,m)=>x-o(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((u,d)=>{let p=Math.max(0,u.up[1]),x=u.up.map((g,_)=>g+a[d][_]*.75*p),m=Yc(Um(u.t,x));u.u=Um(m,u.t)});let l=r.reduce((u,{p:d},p)=>d[1]>r[u].p[1]?p:u,0),c=r[l].p[1],h=[0],f=i/s;for(let u=0;u<s;u++){let d=u*f,p=i-d,x=u<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[u].p[1]-(u-l)/s*.8)));x=Math.min(x,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[u]+f/x)}return rf={length:i,count:s,samples:r,times:h,duration:h[s]*1e3}}var Fm=()=>of();function af(n){let{times:t,count:e,length:i}=of(),s=n/1e3;if(s<=0)return 0;if(s>=t[e])return i;let r=0,o=e;for(;o-r>1;){let a=r+o>>1;t[a]<=s?r=a:o=a}return(r+(s-t[r])/(t[o]-t[r]))/e*i}function Om(n){let{length:t,count:e,samples:i}=of(),s=(n%t+t)%t/t*e,r=Math.floor(s),o=s-r,a=i[r%e],l=i[(r+1)%e],c=h=>a[h].map((f,u)=>f+(l[h][u]-f)*o);return{p:c("p"),t:Yc(c("t")),u:Yc(c("u"))}}var Bm=1.28,zm=n=>({car:Math.floor(n/2),side:n%2?-1:1}),Zi=Array.from({length:6},(n,t)=>({x:2424+t*38.5,y:622,targetY:335}));var bw=5*6e4,lf=(n,t)=>{let e=Ps(n),i=Ps(n+.01),s=Math.hypot(i.x-e.x,i.y-e.y);return{x:e.x+(i.y-e.y)/s*t,y:e.y-(i.x-e.x)/s*t}},km=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([n,t])=>lf(n,t)),Zc=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([n,t])=>({...lf(n,t),r:25}));var Sw=Array.from({length:6},(n,t)=>lf(-.05-Math.floor(t/2)*.075,t%2?-17:17));var Ew=Zp.bike;var Os=8,Iv=45e3,cr={x:3060,y:480,r:5.4,hub:6.7};function Hm(n){let t=Math.max(0,Math.min(1,n/Iv)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var cf=(n,t)=>{let e=t+n/Os*Math.PI*2;return{x:Math.sin(e)*cr.r,h:cr.hub-Math.cos(e)*cr.r}},Gm=n=>[0,1,Os-1][Math.floor(n/2)],ti={left:2562,top:712,right:2918,bottom:888};var ww=Array.from({length:6},(n,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((ti.left+ti.right)/2+Math.cos(e)*125),y:Math.round((ti.top+ti.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var Vm=Array.from({length:15},(n,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var Wm=[-34,0,34].map(n=>({x:ci.toss.x+n,y:ci.toss.y-18}));var hf=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],$c=(n,t,e=.05,i=6)=>{let s=new L(...n),r=new L(...t);return new be(e,e,s.distanceTo(r),i).applyQuaternion(new Ne().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Lv={t:[0,0,1],u:[0,1,0]};function Dv(n){let{r:t,hub:e}=cr,i=new fe,s=new fe,r=xt(cr.x),o=_t(cr.y);i.position.set(r,0,o);let a=[];for(let f of[-1,1]){for(let u of[-1,1])a.push([$c([u*2.6,0,f*.95],[0,e,f*.7],.12,8),"#fff6e8"],[mt(.32,.38,.16,u*2.6,.08,f*.95,10),"#e9e2cf"]);a.push([$c([-1.35,e*.48,f*.83],[1.35,e*.48,f*.83],.06),"#ff8fae"])}a.push([Tt(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[Tt(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new wt(Ot(a),n),c=[[mt(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[Gt(.34,0,0,.86,12),"#ff6f91"]];for(let f of[-.55,.55]){c.push([new ge(t,.075,6,56).translate(0,0,f),"#ff6f91"],[new ge(t*.62,.05,5,40).translate(0,0,f),"#7fd0e8"]);for(let u=0;u<Os;u++){let d=u/Os*Math.PI*2;c.push([$c([0,0,f],[Math.sin(d)*t,-Math.cos(d)*t,f],.045),"#fff6e8"],[Gt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,f*1.12,7),hf[u%6]])}}for(let f=0;f<Os;f++){let u=f/Os*Math.PI*2;c.push([$c([Math.sin(u)*t,-Math.cos(u)*t,-.6],[Math.sin(u)*t,-Math.cos(u)*t,.6],.05),"#8a8794"])}s.add(new wt(Ot(c),n)),s.position.y=e;let h=Array.from({length:Os},(f,u)=>{let d=hf[u%6],p=new wt(Ot([[new be(.62,.5,.5,14).translate(0,-.98,0),d],[new ge(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[mt(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(x=>[mt(.03,.03,.85,Math.cos(x*1.571+.785)*.55,-.32,Math.sin(x*1.571+.785)*.55,5),"#fff6e8"]),[new Ae(.8,.42,14).translate(0,.28,0),d],[Gt(.09,0,.52,0,7),"#ffd35e"]]),n);return i.add(p),p});return i.add(l,s),i.traverse(f=>{f.castShadow=f.isMesh}),{group:i,spin:s,cars:h,x:r,z:o}}function Nv(n,t){let e=new wt(Ot([[Tt(.86,.2,1.1,0,.22,0,.1),t],[new Tn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new Tn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(i=>[new Tn(.1,.95,4,8).rotateX(Math.PI/2).translate(i*.46,.16,0),"#4b4550"]),[Tt(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[Tt(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(i=>[Gt(.085,i*.25,.38,.56,8),"#fff2a8"]),[new ge(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[mt(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[Gt(.07,0,1.9,-.5,7),"#ffd35e"]]),n);return e.castShadow=!0,e}var Mn={x:ci.toss.x,y:465,top:.78};function Uv(n){let t=xt(Mn.x),e=_t(Mn.y),i=[[Tt(3.1,.1,1.7,t,Mn.top-.05,e,.04),"#fff1cf"],[Tt(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,o)=>[Tt(.25,.7,1.57,t-1.25+o*.5,.35,e,.03),"#fff6e8"])];Vm.forEach((r,o)=>{let a=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][o%3];i.push([mt(.095,.105,.22,a,Mn.top+.11,l,10),c],[mt(.036,.09,.1,a,Mn.top+.27,l,10),c],[mt(.036,.036,.12,a,Mn.top+.37,l,8),c],[mt(.044,.044,.04,a,Mn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])i.push([mt(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);i.push([Tt(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)i.push([Tt(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[Gt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,o)=>{let a=t-1.25+o*.5,l=1.76,c=e-.93;i.push([Gt(.15,a,l+.13,c,10),r],[Gt(.14,a,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[Gt(.055,a+h*.1,l+.48,c,7),r],[Gt(.02,a+h*.05,l+.39,c+.145,5),"#33303a"]]),[Gt(.045,a,l+.33,c+.14,7),"#fff6e8"])});let s=new wt(Ot(i),n);return s.castShadow=s.receiveShadow=!0,s}function Xm(n,t){let e=new fe,i=Dv(n),s=Uv(n),r=hf.map(b=>Nv(n,b)),o=(ti.right-ti.left)/ye,a=(ti.bottom-ti.top)/ye,l={x:xt((ti.left+ti.right)/2),z:_t((ti.top+ti.bottom)/2)},c=[[Tt(o+.5,.05,a+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let b=0;b<9;b++)for(let y=0;y<4;y++)(b+y)%2&&c.push([Tt(o/9,.052,a/4,l.x+(b-4)*o/9,.012,l.z+(y-1.5)*a/4,.01),"#6b7a99"]);let h=new wt(Ot(c),n);h.receiveShadow=!0;let f=new Le(new ge(.135,.026,7,20).rotateX(Math.PI/2),n.clone(),40),u=new qt;f.material.vertexColors=!1;for(let b=0;b<40;b++)f.setColorAt(b,u.set(["#ff5d7a","#ffb52e","#4fb0ea"][b%3]));f.count=0,f.frustumCulled=!1,f.castShadow=!0,f.customDepthMaterial=hi.repeated,e.add(i.group,s,h,f,...r);let d=new $t,p=new Ne,x=new qn,m=new L(1,1,1),g=new L,_=new WeakSet,M=0,v=[],w=({x:b,y},S)=>g.set(xt(Mn.x)+b,S,_t(Mn.y)-y);return{group:e,karts:r,moving:[i.spin,...i.cars,...r,f],get cars(){return v},aimPoint:b=>w(b,Mn.top+.36).clone(),seat(b,y){if(b.fun?.kind==="wheel"&&b.fun.seat!==void 0){let{x:P,h:R}=cf(Gm(b.fun.seat),M);return{rails:Lv,position:new L(i.x+P+(b.fun.seat%2?.24:-.24),R-.72,i.z)}}let S=b.fun?.kind==="karts"&&v.find(({id:P})=>P===b.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new L(xt(S.x)-Math.sin(S.a)*.12,.3,_t(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(b,y,S,P){let{kind:R}=b.fun,C=Math.max(1,1.75/S);if(R==="wheel"){let{position:F}=this.seat(b);if(!y)return{eye:new L(i.x,7,i.z+21*C),look:new L(i.x,6.2,i.z),fov:38,reach:26,far:!0};let N=-2.05+Math.sin(P/9e3)*.75;return{eye:F.clone().add(new L(0,.95,.3)),look:F.clone().add(new L(Math.sin(N)*20,-3.4-F.y*.28,Math.cos(N)*-20+8)),fov:52,reach:66,far:!0}}if(R==="karts")return{eye:new L(l.x,10.4*C,l.z+8.6*C),look:new L(l.x,0,l.z+.35),fov:34,reach:17};if(R==="toss")return{eye:new L(xt(Mn.x)+.1,3.35,_t(Mn.y)+3.7*Math.max(1,1.2/S)),look:new L(xt(Mn.x),.98,_t(Mn.y)-.12),fov:32}},update(b,y,S){let{state:P,fair:R}=y;M=P.wheel.phase==="run"?Hm(S-P.wheel.startedAt):0,i.spin.rotation.z=M,i.cars.forEach((F,N)=>{let{x:H,h:V}=cf(N,M);F.position.set(H,V,0),F.rotation.z=Math.sin(b/900+N)*.035}),{cars:v}=R,r.forEach((F,N)=>{let H=v.find(({spot:B})=>B===N),V=!H;F.position.set(V?l.x-2.6+N*1.04:xt(H.x),.02,V?l.z-a/2+.75:_t(H.y)),F.rotation.y=V?0:H.a,F.visible=!V||!v.length});for(let F of R.bumps)_.has(F)||(_.add(F),t.burst(xt(F.x),.5,_t(F.y),["#ffe27a","#ffffff","#ff9d6b"],8));let C=0;for(let[F,{thrown:N}]of Object.entries(P.toss))N.forEach((H,V)=>{if(C>=36||R.rings.some(G=>G.id===F&&G.index===V))return;let B=H.bottle<0&&(Math.abs(H.x)>1.5||Math.abs(H.y)>.8);f.setMatrixAt(C++,d.compose(w(H,H.bottle>=0?Mn.top+.25:B?.04:Mn.top+.03),p.setFromEuler(x.set(H.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:F,hit:N,started:H,caught:V}of R.rings){let B=Math.min(1,(b-H)/520),G=Wm[F],z=w(N,Mn.top+(V?.3:.04)).clone(),D=g.set(xt(G.x),.85,_t(G.y)-.4).lerp(z,B);D.y+=Math.sin(B*Math.PI)*.85,f.setMatrixAt(C++,d.compose(D,p.setFromEuler(x.set(Math.sin(B*9)*.25*(1-B),B*9,0)),m))}f.count=C,f.instanceMatrix.needsUpdate=!0}}}var gf=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function Fv([n,t,e,i],s){let r=[],o=(a,l,c,h)=>{let f=Math.hypot(c-a,h-l),u=Math.max(1,Math.round(f/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<u;p++){let x=a+(c-a)*(p+.5)/u,m=l+(h-l)*(p+.5)/u;if(s&&Math.abs(m-i)<2&&Math.abs(x-s.x)<s.half)continue;let g=f/u/ye;for(let _ of[.22,.46])r.push([new Qe(g,.07,.05).rotateY(d).translate(xt(x),_,_t(m)),"#fff6e8"]);r.push([new Qe(.12,.66,.08).rotateY(d).translate(xt(x),.33,_t(m)),gf[p%5]],[Gt(.075,xt(x),.7,_t(m),6),"#fff6e8"])}};return o(n,t,e,t),o(n,i,e,i),o(n,t,n,i),o(e,t,e,i),Ot(r)}function xa({label:n,icon:t,x:e,y:i},s){let r=new fe,o=t+" "+n,a=new wt(Ot([[mt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[mt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[Tt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...gf.map((c,h)=>[Gt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new wt(new nn(1.84,.4),Ds(o,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),a.castShadow=!0,r.add(a,l),r.position.set(xt(e),0,_t(i)),r}function Ov(n){let e=(c,h,f,u)=>{let d=[],p=[],x=[],m=new qt;for(let _=0;_<=120;_++){let M=_/120*Math.PI*2,v=Ps(M),w=Ps(M+.01),b=Math.hypot(w.x-v.x,w.y-v.y),y=(w.y-v.y)/b,S=-(w.x-v.x)/b;for(let P of[c,h])d.push(xt(v.x+y*P),f,_t(v.y+S*P)),m.set(u[_%u.length]).toArray(p,p.length);_<120&&x.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}let g=new Pe;return g.setAttribute("position",new ue(d,3)),g.setAttribute("color",new ue(p,3)),g.setIndex(x),g.computeVertexNormals(),g},i=new fe,s=new Kn({vertexColors:!0,side:gn}),{half:r}=Ti,o=c=>{let h=new wt(c,s);h.receiveShadow=!0,i.add(h)};o(e(-r,r,.012,["#e9bd90","#e6b888"])),o(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),o(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let a=Ps(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new Qe(.17,.012,.165).translate(xt(a.x)+h*.17,.024,_t(a.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return i.add(new wt(Ot(l),n)),i}var Kc=900/2/ye,jc=560/2/ye,df=n=>new L(n[0]-Kc,n[1],n[2]-jc),Bv=new $t,uf=new L,Jc=new L,ga=new L;function pf(n,{t,u:e}){Jc.set(...t),ga.set(...e),uf.crossVectors(ga,Jc).normalize(),ga.crossVectors(Jc,uf),n.quaternion.setFromRotationMatrix(Bv.makeBasis(uf,ga,Jc))}function qm(n,t,e,i,s,r){let o=[],a=[],l=[],c=[],h=Math.floor(n.length/t);for(let u=0;u<h;u++){let{p:d,t:p,u:x}=n[u*t],m=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],g=s(d,m,x);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,v=m.map((b,y)=>b*Math.cos(M)+x[y]*Math.sin(M));o.push(g[0]+v[0]*i-Kc,g[1]+v[1]*i,g[2]+v[2]*i-jc),a.push(...v);let w=(u+1)%h;l.push(u*e+_,u*e+(_+1)%e,w*e+_,u*e+(_+1)%e,w*e+(_+1)%e,w*e+_)}}let f=new Pe;return f.setAttribute("position",new ue(o,3)),f.setAttribute("normal",new ue(a,3)),f.setIndex(l),[f,r]}var ff=.27;function zv(n){let t=new fe,{samples:e,length:i}=Fm(),s=e.length/i,r=(M,v,w,b,y)=>M.map((S,P)=>S+v[P]*b+w[P]*y),o=[...[-ff,ff].map(M=>qm(e,3,5,.05,(v,w,b)=>r(v,w,b,M,0),"#ff6f91")),qm(e,4,5,.075,(M,v,w)=>r(M,v,w,0,-.2),"#ffd35e")],a=new $t,l=new mn;for(let M=0;M<i;M+=.62){let v=e[Math.floor(M*s)%e.length];pf(l,v),l.position.copy(df(v.p)),l.updateMatrix(),o.push([new Qe(ff*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<i;M+=2.1){let{p:v,u:w}=e[Math.floor(M*s)%e.length],b=v[1]-.22;w[1]<.55||b<.5||e.some(({p:y})=>y[1]<v[1]-.8&&Math.hypot(y[0]-v[0],y[2]-v[2])<.5)||c.push([mt(.07,.1,b,v[0]-Kc,b/2,v[2]-jc,7),"#8fd8f5"],[mt(.2,.24,.1,v[0]-Kc,.05,v[2]-jc,9),"#e9e2cf"])}let h=new wt(Ot(o),n),f=new wt(Ot(c),n);h.castShadow=f.castShadow=!0;let u=xt(2730),d=_t(97),p=[];for(let M=0;M<12;M++)p.push([Tt(.5,.07,2,u-2.75+M*.5,2.75,d-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[Gt(.25,u-2.75+M*.5,2.72,d+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let x=new wt(Ot([[Tt(6.4,.62,.8,u,.31,d+.12,.06),"#f3d79b"],[Tt(6.4,.1,.86,u,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[mt(.06,.07,2.7,u+M,1.35,d+.3,8),"#fff6e8"],[mt(.06,.07,2.7,u+M,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[Tt(1.6,.2*(3-M),.3,u-.25,.1*(3-M),d+.68+M*.28,.03),"#dba872"])]),n);x.castShadow=x.receiveShadow=!0,t.add(h,f,x);let m=Ot([[Tt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[Tt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[Tt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[Tt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[mt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new ge(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=Ot([[Gt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new Ae(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[Gt(.07,M*.17,.42,.92,8),"#2f2a3a"],[Gt(.025,M*.17-.02,.45,.98,6),"#ffffff"],[Gt(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[Gt(.045,0,.33,.96,7),"#ff7a93"]]),_=[0,1,2].map(M=>{let v=new fe,w=b=>{let y=new wt(b,n);y.castShadow=!0,v.add(y)};return w(m),M||w(g),t.add(v),v});return{group:t,cars:_,matrix:a}}var mf=1.35,eo=.85;function kv(n){let t=new fe,i=Ot([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,x)=>[new be(eo*(1-x/10),eo*(1-x/10),.05,30).rotateX(Math.PI/2).translate(0,mf,-.03+x*.006),p]),[new be(eo+.06,eo+.06,.12,30).rotateX(Math.PI/2).translate(0,mf,-.09),"#e3c07f"],...[-1,1].map(p=>[mt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[mt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Le(i,Ai(n),Zi.length),r=new $t;Zi.forEach(({x:p,targetY:x},m)=>s.setMatrixAt(m,r.setPosition(xt(p),0,_t(x)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=hi.repeated;let[o,a,l,c]=ci.archery.yard,h=(o+l)/2,f=new wt(Ot([...Array.from({length:5},(p,x)=>[Tt(1.25,1.1,.7,xt(o+24+x*48),.55,_t(a+12),.2,1),x%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,x)=>[Tt(1.25,.8,.6,xt(o+48+x*48),1.45,_t(a+10),.2,1),"#e3bb5f"]),[Tt((l-o)/ye,.1,.3,xt(h),.86,_t(c+6),.04),"#dba872"],...[o+8,h,l-8].map(p=>[mt(.06,.07,.84,xt(p),.42,_t(c+6),8),"#96633f"]),...Zi.map(({x:p},x)=>[new bi(.36,20).rotateX(-Math.PI/2).translate(xt(p),.014,_t(622)),gf[x%5]])]),n);f.castShadow=f.receiveShadow=!0;let u=new wt(Ot([[mt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[Gt(.07,0,2.62,0,7),"#ff5d4d"]]),n),d=new wt(new Ae(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Kn({color:"#ff8f3a",side:gn}));return u.position.set(xt(o-6),0,_t(470)),d.position.set(xt(o-6),2.4,_t(470)),t.add(s,f,u,d),{group:t,ribbon:d}}var xf=()=>Ot([[mt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new Ae(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(n=>[new Qe(.006,.09,.16).translate(0,.045,-.32).rotateZ(n*2.094),n?"#fff6e8":"#ff5d4d"])]);function Ym(n,t,e){let i=new fe,s=re({vertexColors:!0});for(let{yard:C}of Object.values(ci))if(C){let F=new wt(Fv(C),s);F.castShadow=!0,i.add(F)}for(let C of Object.values(ci))i.add(xa({...C,x:C.sign?.[0]??C.x-74,y:C.sign?.[1]??C.y-14},s));let r=zv(s),o=kv(s),a=Xm(s,e);i.add(Ov(s),r.group,o.group,a.group);let l=new Le(new bi(1,22).rotateX(-Math.PI/2),new Kn({color:"#7a5335"}),Zc.length),c=new Le(new bi(1,14).rotateX(-Math.PI/2),new He({color:"#a97650"}),Zc.length),h=new $t;Zc.forEach(({x:C,y:F,r:N},H)=>{l.setMatrixAt(H,h.makeScale(N/ye*1.1,1,N/ye*.86).setPosition(xt(C),.02,_t(F))),c.setMatrixAt(H,h.makeScale(N/ye*.5,1,N/ye*.26).setPosition(xt(C)-.1,.026,_t(F)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let f=new Si(new Nn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([C,F])=>new vt(C,F))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),u=new He({color:"#ffd52e"}),d=km.map(({x:C,y:F})=>{let N=new wt(f,u);return N.position.set(xt(C),.7,_t(F)),N.moves=!0,i.add(N),N});i.add(l,c);let p=xf(),x=new Le(p,Ai(s),48);x.count=0,x.frustumCulled=!1,i.add(x);let m=new Set([...a.moving,...r.cars,o.ribbon,...d]);i.traverse(C=>{!m.has(C)&&!m.has(C.parent)&&(C.matrixAutoUpdate=!1,C.updateMatrix())}),t.add(i);let g=new $t,_=new Ne,M=new L(1,1,1),v=new L,w=new L,b=new L(0,0,1),y=null,S=0,P=(C,F,N)=>v.set(xt(Zi[C].x)+F*eo,mf+N*eo,_t(Zi[C].targetY)+.04),R=C=>Om(S+1.6-C*Bm);return{group:i,orient:pf,speed:0,get cars(){return a.cars},aimPoint:({kind:C,lane:F},N)=>C==="toss"?a.aimPoint(N):P(F,N.x,N.y).clone(),seat(C){if(C.fun?.kind!=="coaster"||C.fun.seat===void 0)return a.seat(C);let{car:F,side:N}=zm(C.fun.seat),H=R(F),{p:V,t:B,u:G}=H,z=[G[1]*B[2]-G[2]*B[1],G[2]*B[0]-G[0]*B[2],G[0]*B[1]-G[1]*B[0]];return{rails:H,position:df(V.map((D,X)=>D+z[X]*N*.25+G[X]*.22-B[X]*.12))}},shot(C,F,N,H){if(!C?.fun)return null;if(["wheel","karts","toss"].includes(C.fun.kind))return a.shot(C,F,N,H);if(C.fun.kind==="archery"){let X=xt(C.x),nt=_t(C.y);return{eye:new L(X+.66,1.95,nt+2.5),look:new L(xt(Zi[C.fun.lane].x)+.12,1.15,_t(Zi[C.fun.lane].targetY)),fov:25}}let V=this.seat(C);if(!V)return null;let{t:B,u:G}=V.rails,z=w.set(...B),D=new L(...G);return F?{eye:V.position.clone().addScaledVector(D,1.08).addScaledVector(z,.16),look:V.position.clone().addScaledVector(z,6).addScaledVector(D,.5),up:D,fov:62,reach:26,quick:!0}:{eye:V.position.clone().add(new L(0,4.4,10.5)),look:V.position.clone(),fov:34,reach:20}},update(C,F,N,H){if(y=N?.state,i.visible=F.x>24&&F.z<44,!i.visible||!y)return;a.update(C,N,H),S=y.coaster.phase==="run"?af(H-y.coaster.startedAt):0,this.speed=y.coaster.phase==="run"?(af(H-y.coaster.startedAt+200)-S)*5:0,r.cars.forEach((G,z)=>{let D=R(z);G.position.copy(df(D.p)).addScaledVector(ga.set(...D.u),.02),pf(G,D)});let V=N.own?.wind??Math.sin(C/5e3)*.5;o.ribbon.rotation.set(0,V<0?0:Math.PI,0),o.ribbon.scale.set(.35+Math.abs(V)*.8,1,1),o.ribbon.rotation.y+=Math.sin(C/130)*.12,d.forEach((G,z)=>{G.visible=H>=y.race.taken[z],G.rotation.y=C/420+z,G.position.y=.7+Math.sin(C/260+z)*.08});let B=0;for(let{lane:G,hits:z}of Object.values(y.archery))z.forEach(({x:D,y:X},nt)=>{if(B>=40||N.flights.some(it=>it.lane===G&&it.index===nt))return;let pt=P(G,D,X);Math.hypot(D,X)>1.05&&(pt.z-=1.1,pt.y=Math.min(pt.y,.5)),x.setMatrixAt(B++,g.compose(pt.add(w.set(0,0,.24)),_.setFromUnitVectors(b,w.set(.05*(nt-2),-.12,-1).normalize()),M))});for(let{lane:G,hit:z,started:D}of N.flights){let X=Math.min(1,(C-D)/380),nt=P(G,z.x,z.y).clone(),pt=w.set(xt(Zi[G].x),1.05,_t(Zi[G].y)-.5).clone(),it=pt.clone().lerp(nt,X);it.y+=Math.sin(X*Math.PI)*.35,x.setMatrixAt(B++,g.compose(it,_.setFromUnitVectors(b,nt.sub(pt).normalize()),M))}x.count=B,x.instanceMatrix.needsUpdate=!0}}}var ya=(n,t,e=.03,i=6)=>{let s=new L(...n),r=new L(...t);return new be(e,e,s.distanceTo(r),i).applyQuaternion(new Ne().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function Zm(n,t,e,i=0){let o=[],a=[];for(let c=0;c<=14;c++){let h=c/14*2-1,f=(n+i)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,u=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+i)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let x=Math.PI+p/9*Math.PI;o.push(Math.cos(x)*f,u+e+Math.sin(x)*d,h*(t+i))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let f=c*10+h,u=f+9+1;a.push(f,u,f+1,f+1,u,u+1)}let l=new Pe;return l.setAttribute("position",new ue(o,3)),l.setIndex(i<0?a.reverse():a),l.computeVertexNormals(),l}var Hv=(n,t,e,i)=>{let s=[];for(let r of[1,-1])for(let o=0;o<20;o++){let a=(o/20*2-1)*r;s.push(new L(r*(n*Math.pow(Math.max(0,1-Math.abs(a)**2.6),.62)+.015),Math.max(0,Math.abs(a)-.35)**2*.42+e,a*t))}return new Go(new zr(s,!0),60,i,6,!0)},$m,Jm,Gv=()=>($m??=Ot([[Zm(.62,1.35,.42),"#f2f7fa"],[Zm(.62,1.35,.42,-.05),"#c98f5e"],[Hv(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((n,t)=>[Tt(t===2?.86:1.08,.06,.26,0,.3,n,.025),"#e8b679"]),[Gt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(n=>[mt(.05,.05,.1,n*.62,.46,-.1,8),"#8a8794"])]),Jm??=Ot([[ya([-.35,0,0],[1.25,0,0],.028),"#dba872"],[Tt(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:$m,oarShape:Jm}),Qc=re({vertexColors:!0,side:gn});function _f(){let{boatShape:n,oarShape:t}=Gv(),e=new fe,i=new wt(n,Qc);i.castShadow=!0;let s=[1,-1].map(o=>{let a=new fe,l=new wt(t,Qc);return o<0&&(l.rotation.y=Math.PI),a.position.set(o*.6,.5,-.1),a.add(l),e.add(a),{holder:a,k:o}});e.add(i);let r=0;return{root:e,id:"boat",roll(o){r+=o*2.6},get stroke(){return r},row(o){for(let{holder:a,k:l}of s)a.rotation.y=l*Math.sin(r)*.55,a.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(o/760)*.035,e.rotation.x=Math.sin(o/990)*.025},dispose(){e.removeFromParent()}}}var hr={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},Mf=-.02,yf="#edd49c",Km="#dcbd80";function Vv(n){let t=(i,s,r,o)=>[[mt(o*.86,o,r,i,r/2,s,12),yf],[mt(o,o*.9,.07,i,r+.02,s,12),Km],...n>3?[[new Ae(o*.95,.24,12).translate(i,r+.17,s),"#f4e0b0"]]:[]],e=[[new me(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+n*.04,.12,.5+n*.03),Km],[Tt(.62,.26,.5,0,.2,0,.06),yf]];return n>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),n>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[Tt(.5,.16,.12,0,.42,.2,.03),yf]),n>3&&e.push(...t(0,0,.82,.2),[Tt(.17,.24,.03,0,.16,.265,.02),"#a98654"]),n>4&&e.push([mt(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[Tt(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(i=>[Gt(.05,i,.84,.2,7),"#ffb7a3"]),[Gt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),Ot(e)}function jm(n,t){let e=new fe,i=_=>xt(_),s=_=>_t(_),r=1.75,o=(_,M,v,w)=>[Tt(Math.abs(v-_)/ye+.07,.02,Math.abs(w-M)/ye+.07,i((_+v)/2),.018,s((M+w)/2),.005),"#ffffff"],a=s(Ze.top),l=s(Ze.bottom),c=i(Ze.net),h=[o(Ze.left,Ze.top,Ze.right,Ze.top),o(Ze.left,Ze.bottom,Ze.right,Ze.bottom),o(Ze.left,Ze.top,Ze.left,Ze.bottom),o(Ze.right,Ze.top,Ze.right,Ze.bottom),...[a-.25,l+.25].flatMap(_=>[[mt(.06,.075,r,c,r/2,_,9),"#5fb3f0"],[Gt(.09,c,r+.02,_,8),"#ffd35e"]]),[ya([c,r-.06,a-.25],[c,r-.06,l+.25],.028),"#ffffff"],[ya([c,r-.62,a-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let _=1;_<16;_++){let M=a-.25+(l-a+.5)*_/16;h.push([ya([c,r-.62,M],[c,r-.06,M],.009,4),"#ffffff"])}for(let _=1;_<4;_++)h.push([ya([c,r-.06-_*.14,a-.25],[c,r-.06-_*.14,l+.25],.009,4),"#ffffff"]);let f=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[_,M,v]of f){h.push([mt(.035,.04,2,i(_),1,s(M),7),"#fff6e8"],[Gt(.06,i(_),2.06,s(M),7),v],[Tt(.74,.03,1.5,i(_)+.72,.03,s(M)+.2,.01),v],[Tt(.74,.034,.22,i(_)+.72,.034,s(M)+.55,.01),"#fff6e8"],[Tt(.74,.034,.22,i(_)+.72,.034,s(M)-.1,.01),"#fff6e8"]);for(let w=0;w<8;w++)h.push([new me(1.15,5,5,w*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(i(_),1.42,s(M)),w%2?"#fff6e8":v])}let u=new wt(Ot(h),On(re({vertexColors:!0,side:gn})));u.castShadow=u.receiveShadow=!0;let d=[-1,1].map(_=>{let M=_f();return M.root.position.set(i(an.x+_*58),Mf,s(an.bottom-70+_*12)),M.root.rotation.y=_*.2,M});e.add(u,xa({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:an.x-62,y:an.top-24},re({vertexColors:!0})),...d.map(({root:_})=>_)),n.add(e);let p=[],x=new Map,m=new wt(Ot([[Gt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(_=>[new ge(.198,.013,5,24).rotateY(_*1.05),_?"#5fb3f0":"#ffb52e"])]),Qc);m.castShadow=!0;let g=new wt(new Ys(.42,.52,26).rotateX(-Math.PI/2),new He({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return n.add(m,g),{update(_,M,v,w){let b=M.z>18;e.visible=b;for(let C of d)b&&C.row(_);let y=new Set;if(b)for(let{id:C,x:F,y:N,stage:H}of v.castles){y.add(C);let V=x.get(C);V||(V={mesh:new wt(void 0,Qc),stage:0},V.mesh.position.set(i(F),0,s(N)),V.mesh.castShadow=V.mesh.receiveShadow=!0,n.add(V.mesh),x.set(C,V)),V.stage!==H&&(V.stage=H,V.at=_,V.mesh.geometry=p[H]??=Vv(H),H===5&&t.confetti(i(F),1.2,s(N),14));let B=Math.min(1,(_-V.at)/300);V.mesh.scale.set(1.15,1.15*(.6+.4*B+Math.sin(B*Math.PI)*.15),1.15)}for(let[C,{mesh:F}]of x)y.has(C)||(F.removeFromParent(),x.delete(C));let S=v.now;if(m.visible=g.visible=!!(b&&S),!m.visible)return;m.position.set(i(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(_/260*!S.resting,0,_/340*!S.resting),w.add(i(S.x),s(S.y),.24);let{to:P,rally:R}=v.ball;g.visible=!S.resting,g.position.set(i(P.x),.03,s(P.y)),g.scale.setScalar(1+S.high*.16),this.rally=R>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+R}:null},rally:null}}function Wv(n){let[t,e,i,s]=un.wall,r=(i-t)/ye,o=(s-e)/ye,a=xt((t+i)/2),l=_t((e+s)/2),c=u=>u%2?"#b77d4f":"#a56c41",h=[];for(let u=0;u<7;u++){let d=.14+u*.27,p=u>2;h.push([mt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l-o/2),c(u)]);for(let x of[-1,1])h.push([mt(.135,.135,o+.3,0,0,0,8).rotateX(Math.PI/2).translate(a+x*r/2,d+.02,l),c(u+1)]);p||h.push([mt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l+o/2),c(u)])}h.push([Tt(r+.4,.1,.5,a,.86,l+o/2+.06,.04),"#e3b374"],[Tt(r,.06,o,a,.05,l,.02),"#7d5a3c"]);for(let u of[-1,1])for(let d=0;d<(u>0?3:5);d++)h.push([new Qe(r+.9,.07,.42).rotateX(u*.62).translate(a,2.72-d*.235,l+u*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([mt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(a,2.86,l),"#3f7449"]),h.push([mt(.24,.2,.5,a-r/2-.45,.25,l+o/2+.15,12),"#b98048"],[mt(.25,.25,.05,a-r/2-.45,.42,l+o/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((u,d)=>[mt(.015,.015,.5,a-r/2-.45+u,.62,l+o/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((u,d)=>[Gt(.045,a-r/2-.45+u,.88,l+o/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((u,d)=>[new be(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(a+r/2+.62,.5-d*.001,l+o/2+.1+d*.012),u]));let f=new wt(Ot(h),n);return f.castShadow=f.receiveShadow=!0,f}var Xv=()=>Ot([[Gt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[Gt(.13,-.12,.32,.05,9),"#e58f70"],[mt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[Gt(.065,.41,.47,.03,7),"#fff6e4"],[Gt(.065,.43,.4,-.03,7),"#fff6e4"]]);function Qm(n,t,e,i){let s=re({vertexColors:!0}),r=new fe,o=Wv(s),a=xa({label:un.label,icon:un.icon,x:un.wall[0]-62,y:un.y-8},s),l=new ui(n,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(xt((un.wall[0]+un.wall[2])/2)+.55,.5,_t(un.wall[3])-.5),r.add(o,a,l.root);let c=(S,P,R)=>{let C=new Le(S,Ai(P),R);return C.customDepthMaterial=hi.repeated,C.count=0,C.frustumCulled=!1,C.instanceMatrix.setUsage(sa),t.add(C),C},h=c(xf(),s,16),f=c(Xv(),s,24),u=c(new bi(.075,12).rotateX(-Math.PI/2),new He({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new Ys(.3,.38,24).rotateX(-Math.PI/2),new He({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);u.renderOrder=6,f.castShadow=h.castShadow=!0,t.add(r);let p=new $t,x=new Ne,m=new L,g=new L(1,1,1),_=new L(0,1,0),M=new L(0,0,1),v=new L,w=new Set,b=new Map;return{update(S,P,R,C,F,N){r.visible=Math.hypot(C.x-xt(un.x),C.z-_t(un.y))<24,r.visible&&l.update(S,P,N&&Math.hypot(N.x-un.x,N.y-un.y)<130?{kind:"wave",time:P}:{});let H=0;for(let{from:B,way:G,far:z,time:D,beast:X,x:nt,y:pt,down:it,safe:Z}of F.flights){let at=(R-D)/Mm(z),bt=D+":"+B.x;if(at>=1&&!w.has(bt)){w.add(bt);let Dt=xt(nt??B.x+G.x*z),At=_t(pt??B.y+G.y*z);X?Z?i.hearts(Dt,1.4,At,4):i.burst(Dt,.9,At,["#ffffff","#fff6d5","#ffe27a"],it?6:9):i.dust(Dt,At),it&&y(Dt,At,1.4)}if(!(at<0||at>=1)&&(v.set(G.x,.12-at*.24,G.y).normalize(),h.setMatrixAt(H++,p.compose(m.set(xt(B.x+G.x*z*at),.78+Math.sin(at*Math.PI)*.12,_t(B.y+G.y*z*at)),x.setFromUnitVectors(M,v),g)),H>=16))break}h.count=H,h.instanceMatrix.needsUpdate=!0,w.size>60&&w.clear();for(let[B,{back:G}]of Object.entries(F.beasts))G>R&&b.set(B,G);H=0;let V=0;for(let{x:B,y:G,born:z,until:D,owner:X,free:nt,kind:pt}of F.meat){if(R<z||H>=24)continue;let it=xt(B),Z=_t(G),at=Math.min(1,(R-z)/350),bt=at*(D-R<8e3&&Math.sin(P/90)>.3?.6:1)*(Qn[pt].big?1.35:.95);Math.abs(it-C.x)>20||Math.abs(Z-C.z)>22||(f.setMatrixAt(H++,p.compose(m.set(it,.12+Math.abs(Math.sin(P/380+B))*.12+Math.sin(at*Math.PI)*.7,Z),x.setFromAxisAngle(_,P/900+B),g.setScalar(Math.max(.01,bt)))),(X===F.own||R>=nt)&&d.setMatrixAt(V++,p.compose(m.set(it,.03,Z),x.identity(),g.setScalar(1+Math.sin(P/220)*.08))))}if(g.setScalar(1),f.count=H,f.instanceMatrix.needsUpdate=!0,d.count=V,d.instanceMatrix.needsUpdate=!0,H=0,F.aim&&N)for(let B=34+P/9%20;B<F.aim.far&&H<22;B+=20)u.setMatrixAt(H++,p.compose(m.set(xt(N.x+F.aim.x*B),.05,_t(N.y+F.aim.y*B)),x.identity(),g.setScalar(1.25-B/800)));g.setScalar(1),u.count=H,u.instanceMatrix.needsUpdate=!0},returned(S,P){return P>=b.get(S)?(b.delete(S),!0):!1},puff:y};function y(S,P,R=1){for(let C=0;C<16;C++){let F=C/16*Math.PI*2,N=.5+Math.random()*.7;i.add("puff",S+Math.cos(F)*.25,.3+Math.random()*.8,P+Math.sin(F)*.25,{vx:Math.cos(F)*N,vy:.35+Math.random()*.5,vz:Math.sin(F)*N,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*R,color:C%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function t0({last:n,start:t=0}){let e=Math.min(n,Math.max(0,t)),i=[],s=0,r=null,o=0,a=12,l=0,c=90,h=!1,f=u=>(e=u,i=[],o=s,e);return{get level(){return e},step(u){if(!(u>0)||u>1){i=[];return}if(s+=u,i.push(u),i.length<45)return;let d=i.sort((x,m)=>x-m).slice(0,41),p=d.reduce((x,m)=>x+m,0)/d.length;if(i=[],p>.02){if(o=s,h)return h=!1,a=Math.min(600,a*4),f(e+1);if(s<l)return;if(e<n)return r??={level:e,pace:p},f(Math.min(n,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:x}=r;return r=null,l=s+c,c=Math.min(1200,c*3),f(x)}r=null;return}if(p>.0182){o=s;return}if(r=null,h&&s-o>6&&(h=!1),e>0&&s-o>a)return h=!0,f(e-1)}}}var _a=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],e0={get(){try{let n=localStorage.getItem("vuon/quality");return n===null?NaN:Number(n)}catch{return NaN}},set(n){try{localStorage.setItem("vuon/quality",String(n))}catch{}}},n0=.69;function qv(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function vf(n){n.add(new Xo("#fffaf4","#bcd99a",1.55));let t=new Zo("#fff3df",1.9);return n.add(t,t.target),t}async function Yv({canvas:n,overlay:t,stage:e,still:i}){let s=await $p(),r=matchMedia("(pointer: coarse)").matches,o=e0.get(),a=_a[o]?o:r?1:0,l=t0({last:_a.length-1,start:a}),c=new Ac({canvas:n,antialias:a<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=$e,c.shadowMap.enabled=!0,c.shadowMap.type=Js,c.info.autoReset=!1;let h=Tm(s),f=new _s;f.background=new qt("#bfe6f5"),f.fog=new bo("#cdebd9",24,46);let u=vf(f);u.castShadow=!0,Object.assign(u.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),u.shadow.bias=-6e-4,u.shadow.normalBias=.03,u.shadow.radius=5,u.shadow.intensity=.55;let d=new pn(30,1.6,.5,120),p=om(s,{detail:r?.6:1});f.add(p.group);let x=Wc(s,f),m=hm(s,f,x,{detail:r?.6:1}),g=_m(s,f),_=Sm(s,f),M=Ym(s,f,x),v=Qm(s,f,h,x),w=jm(f,x),b=Rm(t),y=new ui(s,"panda",{seed:3,lite:!0});y.root.scale.setScalar(fa),y.root.position.set(xt(zn.x),.4,_t(zn.y)-.72),y.dress({hat:"cone"}),f.add(y.root);let S=s0(f,72),P=Am({library:s,items:h,contactShadows:s0,lights:vf}),R=Zv(s),C={width:900,height:560},F=n.parentElement,N=!1,H=!1,V=0,B={x:0,z:0,distance:17,ready:!1},G=new Map,z=new Map,D=new Map,X=new Map,nt=new Map,pt=new Map,it=new L,Z=new $s,at=new Ln(new L(0,1,0),0),bt=new ri,Dt=new $t,At=new Yn(new L(-16,-1,-12),new L(16,6,12)),Rt=[],le=0,Ht=i0(B);n.addEventListener("webglcontextlost",k=>{k.preventDefault(),H=!0}),n.addEventListener("webglcontextrestored",()=>{H=!1});function te(){let{ratio:k,shadow:E,pixels:U}=_a[a];c.setPixelRatio(Math.min(devicePixelRatio||1,k,Math.sqrt(U*1e6/(C.width*C.height)))),c.setSize(C.width,C.height,!1),u.castShadow=E>0,E&&u.shadow.mapSize.x!==E&&(u.shadow.mapSize.set(E,E),u.shadow.map?.dispose(),u.shadow.map=null)}function ce(){let k=n.getBoundingClientRect();!k.width||!k.height||(C={width:k.width,height:k.height},d.aspect=C.width/C.height,d.updateProjectionMatrix(),P.resize(C.width/C.height),te())}function dt(k){document.hidden||l.step(k)===void 0||({level:a}=l,e0.set(a),te())}function gt(k){k!==N&&(N=k,k?e.prepend(n):F.prepend(n),n.classList.toggle("at-table",k),b.clear(),ce())}function q(k,E,U,Y,$){let J=k.get(E);return J&&J.animal!==U&&(J.dispose(),k.delete(E),J=null),J||(J=new ui(s,U,Y),J.root.scale.setScalar($),f.add(J.root),k.set(E,J)),J}function ht(k,E){for(let[U,Y]of k)E.has(U)||(Y.dispose(),k.delete(U))}let Q=new L,yt=new L(0,1,0),ft=new L(0,1,0);function Et(k,E,U){B.filming&&(Object.assign(f.fog,{near:24,far:46}),Object.assign(B,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let Y=C.height>520,$=E?Y?15:11.2:20,J=U?$*.7:$,rt=E?E.x:Math.sin(Wi.value*.07)*1.4,Ct=E?E.z-.3:-.4,Zt=!B.ready||i.matches||Math.hypot(rt-B.x,Ct-B.z)>9?1:1-Math.exp(-k*5.5);B.x+=(rt-B.x)*Zt,B.z+=(Ct-B.z)*Zt,B.distance+=(J-B.distance)*(B.ready?1-Math.exp(-k*3):1),B.ready=!0,B.aspect=d.aspect,d.position.set(B.x,.5+Math.sin(n0)*B.distance,B.z+Math.cos(n0)*B.distance),d.lookAt(B.x,.5,B.z),d.updateMatrixWorld(),kt()}function Lt(k,E){let U=B.filming?1-Math.exp(-k*(E.quick?26:9)):1;B.filming=!0,d.position.lerp(E.eye,U),Q.lerp(E.look,U),yt.lerp(E.up??ft,U).normalize(),d.up.copy(yt),d.lookAt(Q),d.up.set(0,1,0),Object.assign(f.fog,E.far?{near:48,far:118}:{near:24,far:46}),d.fov!==E.fov&&(d.fov=E.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let Y=E.reach?E.eye:E.look;Object.assign(B,{x:Y.x,z:Y.z,reach:E.reach,tilt:Math.atan2(Q.x-d.position.x,Q.z-d.position.z)+d.position.y*.1}),E.reach||(B.x=E.eye.x,B.z=E.eye.z-5),kt()}function kt(){let k=.021484375,E=Math.round(B.x/k)*k,U=Math.round(B.z/k)*k;u.target.position.set(E,0,U),u.position.set(E-6,13,U+6.5),u.target.updateMatrixWorld()}function O(k,E,U){it.set(k,E,U).project(d);let Y=(it.x+1)/2*C.width,$=(1-it.y)/2*C.height;return{x:Y,y:$,seen:it.z<1,inside:it.z<1&&Y>-140&&Y<C.width+140&&$>-20&&$<C.height+90}}function ie(k,E){let{now:U}=E,Y=k.gesture;if(Y)return Y;let $=U-E.poops.get(k.id);if($<Wp)return{kind:"squat",time:$};let J=E.impacts.get(k.id);if(J&&U-J.started<1320)return{kind:J.action==="flower"?"smitten":"splat",time:U-J.started};let rt=E.works.get(k.id);if(rt&&U-rt.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[rt.kind]??"dig",time:U-rt.started,heading:Math.atan2(rt.x-k.x,rt.y-k.y)};for(let Zt of E.projectiles)if(Zt.id===k.id&&U-Zt.started<460&&U>=Zt.started)return{kind:"toss",time:U-Zt.started};if(k.fishing)return{kind:"fish",time:U-k.fishingSince};if(k.seat)return{kind:"sit",time:U};if(k.fun?.kind==="coaster")return{kind:"whee",time:U,quick:E.fun?.state?.coaster.phase==="run"&&M.speed>3.4};if(k.fun?.kind==="wheel")return{kind:"whee",time:U};if(k.fun?.kind==="karts")return{kind:"whee",time:U,driving:!0};if(k.fun?.kind==="toss")return{kind:k.id===E.identity&&E.fun?.pull===1?"aim":"free",time:U,heading:Math.PI};if(k.fun?.kind==="archery")return{kind:"aim",time:U,pull:k.id===E.identity?E.fun?.pull:.5,heading:Math.PI};if(k.behind)return{kind:"perch",time:U};if(k.ride==="boat")return{kind:"row",time:U,stroke:pt.get(k.id)?.stroke??0};if(k.ride&&!as(k))return{kind:"ride",time:U,turn:(pt.get(k.id)?.spin??0)*.45,quick:k.speed>.6};let Ct=k.id===E.identity&&E.hunt.aim;if(k.bow&&(Ct||!k.speed))return{kind:"aim",time:U,pull:Ct?1:.1,still:!0,heading:Ct?Math.atan2(Ct.x,Ct.y):void 0};if(as(k))return{kind:"swim",time:U,quick:k.speed>.1};let ct=E.reactions.get(k.id);return ct?.expires>U&&!k.speed?ct.value==="\u{1F44B}"?{kind:"wave",time:U}:ct.value==="\u{1F389}"?{kind:"cheer",time:2400-(ct.expires-U)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[ct.value]??"happy"}:k.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(k.carrying)?"haul":"carry",time:U}:{}}function Kt(k,E,U){let Y=E.kind==="fish"?"rod":E.kind==="bonk"?"club":E.kind==="pour"?"can":E.kind==="aim"&&U.fun?.kind!=="toss"||U.bow?"bow":E.kind==="carry"||E.kind==="haul"?U.carrying:"";k.gear!==Y&&(k.gear=Y,k.hold(Y?Y==="rod"?Ns.rod(h.rod.clone()):Y==="club"?Ns.club(h.club.clone()):Y==="can"?Ns.can(h.can.clone()):Y==="bow"?Ns.bow(h.bow.clone()):Ns[E.kind](h.make(Y)):null))}let Yt=new Or({color:"#fdfdf0",transparent:!0,opacity:.85}),St=new me(.075,10,8),Se=new Kn({color:"#f0604f"});function Jt(k,E,U){let Y=nt.get(E.id);if(!Y){let j=new Pe;j.setAttribute("position",new ke(new Float32Array(42),3)),Y={rope:new To(j,Yt),bob:new wt(St,Se)},Y.rope.frustumCulled=!1,f.add(Y.rope,Y.bob),nt.set(E.id,Y)}let $=Math.min(1,Math.max(0,(U-E.fishingSince-260)/420));k.root.updateWorldMatrix(!1,!0);let J=k.held.localToWorld(new L(0,1.24,0)),rt=Lu(E),Ct=xt(rt.x),ct=_t(rt.y),Zt=Math.sin(U/260)*.02+(Math.sin(U/900)>.8?Math.sin(U/45)*.03:0),Vt=new L(J.x+(Ct-J.x)*$,J.y+(.06+Zt-J.y)*$+Math.sin($*Math.PI)*.5,J.z+(ct-J.z)*$),Pt=Y.rope.geometry.attributes.position;for(let j=0;j<14;j++){let It=j/13;Pt.setXYZ(j,J.x+(Vt.x-J.x)*It,J.y+(Vt.y-J.y)*It-Math.sin(It*Math.PI)*.22*$,J.z+(Vt.z-J.z)*It)}Pt.needsUpdate=!0,Y.bob.position.copy(Vt)}function se(k,E,U,Y){let $=pt.get(E.id);$?.id!==E.ride&&($?.dispose(),$=Nm(E.ride),$.root.scale.setScalar(.92),f.add($.root),pt.set(E.id,$),$.at={x:U,z:Y});let J=Math.hypot(U-$.at.x,Y-$.at.z),rt=Math.max(-.22,Math.min(.22,Math.sin(k.heading-k.turn)*.5));$.at={x:U,z:Y},J<3&&$.roll(J),$.root.position.set(U,0,Y),$.root.rotation.set(0,k.turn,-rt,"YXZ"),k.root.position.set(U-Math.sin(k.turn)*ds.driver.back,ds.driver.up,Y-Math.cos(k.turn)*ds.driver.back)}function I(k,E,U,Y,$){let J=pt.get(E.id);J?.id!=="boat"&&(J?.dispose(),J=_f(),f.add(J.root),pt.set(E.id,J),J.at={x:U,z:Y});let rt=Math.hypot(U-J.at.x,Y-J.at.z);J.at={x:U,z:Y},rt<3&&J.roll(rt),J.turn=E.fishing?J.turn??k.turn:k.turn,J.root.position.set(U,Mf+Math.sin($/700)*.03,Y),J.root.rotation.y=J.turn,J.row($),k.root.position.set(U+Math.sin(J.turn)*hr.driver.front,hr.driver.up+Math.sin($/700)*.03,Y+Math.cos(J.turn)*hr.driver.front),E.speed>.4&&(J.wake??0)<$&&(J.wake=$+150,x.burst(U-Math.sin(J.turn)*1.3,.05,Y-Math.cos(J.turn)*1.3,["#ffffff","#c8f0ff"],2))}function T(k){let E=G.get(k.id),U=G.get(k.behind),Y=Rt.find(Ct=>Ct.player===k);if(!U)return;let $=pt.get(k.behind);if($?.id==="boat"){E.heading=E.turn=$.turn+Math.PI,E.root.position.set($.at.x+Math.sin($.turn)*hr.passenger.front,hr.passenger.up,$.at.z+Math.cos($.turn)*hr.passenger.front),Object.assign(Y,{x:E.root.position.x,z:E.root.position.z,height:0});return}let{x:J,z:rt}=$?.at??{x:Y.x,z:Y.z};E.heading=E.turn=U.turn,E.root.position.set(J-Math.sin(U.turn)*ds.passenger.back,ds.passenger.up,rt-Math.cos(U.turn)*ds.passenger.back),Object.assign(Y,{x:E.root.position.x,z:E.root.position.z,height:ds.passenger.up})}function K(k){let{now:E,delta:U,players:Y,identity:$}=k,J=B.reach??0,rt=(j,It,xe=0)=>Math.abs(j-B.x)<Math.max(J,Ht.wide)+xe&&It>B.z-Math.max(J,Ht.deep)-xe&&It<B.z+Math.max(J,Ht.near)+xe;Ht=i0(B),bt.setFromProjectionMatrix(Dt.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),p.group.visible=!B.ready||bt.intersectsBox(At),p.group.visible&&p.update(E,k.garden),M.update(E,B,k.fun,k.time),S.begin();let Ct=new Set,ct=new Set,Zt=new Set;Rt=[];for(let j of Y){Ct.add(j.id);let It=q(G,j.id,j.animal,{lite:r&&j.id!==$},fa);It.simplify(_a[a].simple>(j.id===$?1:0)||r&&j.id!==$);let xe=j.seat&&da(_n[j.seat.kind],j.seat.index,_n[j.seat.kind].capacity),fn=xt(xe?xe.x:j.x),vn=_t(xe?xe.y:j.y),en=ie(j,k),ei=en.kind==="swim",ur=xe?.24:ei?-.5:0;if(j.fishing){let no=Lu(j);It.heading=Math.atan2(no.x-j.x,no.y-j.y)}else xe?It.heading=xe.heading:en.heading!==void 0?It.heading=en.heading:j.fun?.kind==="race"&&!j.fun.free?It.heading=Math.PI/2:j.speed>.02?It.heading=Math.atan2(j.vx,j.vy):(en.kind==="wave"||en.mood)&&(It.heading*=.9);let ni=j.id===$||rt(fn,vn,2);Kt(It,en,j),It.dress(j.outfit),It.fade(j.online);let Gn=M.seat(j);if(It.root.position.set(fn,ur,vn),Gn?(It.root.position.copy(Gn.position),M.orient(It.root,Gn.rails),It.heading=It.turn=0):It.root.quaternion.identity(),It.root.visible=ni&&!(Gn&&j.id===$&&k.fun?.seatView),ni?It.update(U,E,{...en,speed:xe||["fish","row","ride","perch","swim","whee","aim"].includes(en.kind)?0:j.speed}):It.turn=It.heading,en.kind==="ride"&&(Zt.add(j.id),se(It,j,fn,vn)),j.ride==="boat"&&(Zt.add(j.id),I(It,j,fn,vn,E)),Zt.has(j.id)&&(pt.get(j.id).root.visible=ni),!ni){Rt.push({player:j,x:fn,z:vn,height:ur});continue}if(Gn){Rt.push({player:j,x:Gn.position.x,z:Gn.position.z,height:Gn.position.y,hits:Gn.hits});continue}!ei&&!as(j)?S.add(fn,vn,en.kind==="ride"?.7:.46-It.lift*.2):ei&&j.speed>.1&&(It.dustAt??0)<E&&(It.dustAt=E+170,x.burst(fn,.1,vn,["#ffffff","#c8f0ff"],3)),j.fishing&&(ct.add(j.id),Jt(It,j,E)),!ei&&!j.behind&&j.ride!=="boat"&&j.speed>.5&&(It.dustAt??0)<E&&(It.dustAt=E+190,x.dust(fn,vn)),Rt.push({player:j,x:fn,z:vn,height:en.kind==="ride"?ds.driver.up:ur})}for(let{player:j}of Rt)j.behind&&T(j);for(let[j,It]of pt)Zt.has(j)||(It.dispose(),pt.delete(j));for(let[j,It]of nt)ct.has(j)||(It.rope.removeFromParent(),It.rope.geometry.dispose(),It.bob.removeFromParent(),nt.delete(j));for(let[j,It]of Object.entries(k.bots))for(let{id:xe,index:fn}of It){let vn=j+xe,en=da(_n[j],fn,_n[j].capacity);Ct.add(vn);let ei=q(G,vn,Vp[Number(xe.split("-").at(-1))],{lite:!0},fa);ei.heading=en.heading,ei.root.position.set(xt(en.x),.24,_t(en.y)),(ei.root.visible=rt(xt(en.x),_t(en.y),2))&&(ei.update(U,E,{kind:"sit",time:E}),S.add(xt(en.x),_t(en.y),.4))}for(let j of M.cars)if(j.bot&&rt(xt(j.x),_t(j.y),3)){Ct.add(j.id);let It=q(G,j.id,j.animal,{lite:!0},fa),xe=M.seat({id:j.id,fun:{kind:"karts"}});It.root.position.copy(xe.position),M.orient(It.root,xe.rails),It.heading=It.turn=0,It.update(U,E,{kind:"whee",time:E,driving:!0}),Rt.push({player:{id:j.id,name:j.name,bot:!0},x:xe.position.x,z:xe.position.z,height:xe.position.y,hits:j.hits})}ht(G,Ct);let Vt=new Set;for(let j of k.children){Vt.add(j.id);let It=q(z,j.id,j.animal,{lite:!0},sm);if(j.speed>.02&&(It.heading=Math.atan2(j.vx,j.vy)),It.root.position.set(xt(j.x),0,_t(j.y)),!(It.root.visible=rt(xt(j.x),_t(j.y),2))){It.turn=It.heading;continue}It.update(U,E,j.following===null?{kind:"think",time:E,speed:j.speed}:{speed:j.speed,mood:j.speed?"happy":void 0}),S.add(xt(j.x),_t(j.y),.28)}ht(z,Vt),y.root.visible=rt(y.root.position.x,y.root.position.z,2),y.root.visible&&y.update(U,E,k.marketThrowing?{kind:"toss",time:E%520,mood:"dizzy"}:{});for(let j of k.garden.piles)if(!D.has(j.id)){let It=h.make("poop");It.position.set(xt(j.x),0,_t(j.y)),It.castShadow=!0,f.add(It),D.set(j.id,{mesh:It,born:E})}for(let[j,It]of D){if(!k.garden.piles.some(fn=>fn.id===j)){It.mesh.removeFromParent(),D.delete(j);continue}let xe=(E-It.born)/420;It.mesh.scale.setScalar(1.15*(xe<1?Math.max(.01,1+Math.sin(xe*9)*.25*(1-xe))*Math.min(1,xe*3):1))}Mt(k),k.garden.houseActive&&Math.random()<U*7&&x.hearts(xt(qe.x),2.1,_t(qe.y)+.7);for(let j of k.gestures)j.action==="hug"&&Math.random()<U*8&&x.hearts(xt(j.pose.center.x),1.25,_t(j.pose.center.y)),j.action==="bonk"&&j.pose.hit&&le+200<E&&(le=E,x.burst(xt(j.pose.target.x),1.2,_t(j.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!i.matches&&Math.abs(B.x)<13&&Math.abs(B.z)<9&&Math.random()<U*5&&x.petal(B.x+(Math.random()-.3)*14,5,B.z+(Math.random()-.6)*9);let Pt=Y.find(j=>j.id===$);v.update(U,E,k.time,B,k.hunt,Pt),_.update(U,E,k.time,B,Pt,S,k.hunt,(j,It)=>{if(!v.returned(j,It))return!1;let xe=_.list.find(fn=>fn.id===j);return v.puff(xt(xe.x),_t(xe.y)),!0}),g.update(E,k.time,B,k.farm,new Map(Y.map(j=>[j.id,j.name])),$),w.update(E,B,k.beach,S),m.update(U,E,B,i.matches,d,Ht),S.end()}function Mt(k){let{now:E,projectiles:U,players:Y}=k,$=new Set;for(let J of U){let rt=(E-J.started)/480;if(rt<0||rt>=1)continue;$.add(J);let Ct=X.get(J);Ct||(Ct=h.make(J.icon??sr[J.action].icon),Ct.scale.setScalar(1.3),Ct.castShadow=!0,f.add(Ct),X.set(J,Ct));let ct=Y.find(Pt=>Pt.id===J.target)??J.to,Zt=J.from.x+(ct.x-J.from.x)*rt,Vt=J.from.y+(ct.y-J.from.y)*rt;Ct.position.set(xt(Zt),.75+Math.sin(rt*Math.PI)*1.35,_t(Vt)),Ct.rotation.set(rt*9,rt*6,0)}for(let[J,rt]of X)if(!$.has(J)){rt.removeFromParent(),X.delete(J);let Ct=Rt.find(ct=>ct.player.id===J.target);if(!Ct||E-J.started>900)continue;J.action==="flower"?x.hearts(Ct.x,1.1,Ct.z,6):x.burst(Ct.x,.9,Ct.z,J.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let ut=(k,E,U)=>{E.inside&&b.place(k,E,U)};function Nt(k){b.begin();let{now:E,identity:U}=k;for(let{player:Y,x:$,z:J,height:rt,hits:Ct}of Rt){let ct=O($,rt+1.52,J);if(!ct.seen)continue;let Zt=k.speech.get(Y.id),Vt=Zt?.expires>E;if(Vt&&b.speech(Y.id,ct,Zt.value,Y.id===U,C.width),!ct.inside)continue;Ct!==void 0&&b.place("hits"+Y.id,O($,rt+1.95,J),"\u{1F4A5} "+Ct),b.name(Y,ct,Y.id===U);let Pt=k.impacts.get(Y.id),j=k.reactions.get(Y.id),It=Pt&&E-Pt.started<1320?sr[Pt.action].impact:j?.expires>E?j.value:"";It&&b.mark(Y.id,ct,It,Vt)}if(U){for(let[$,J]of Object.entries(_n))ut($,O(xt(J.x),1.62,_t(J.y)),J.label);let Y=Rt.find(({player:$})=>$.id===U)?.player;if(Y)for(let $ of _.list)$.root.visible&&Math.hypot($.x-Y.x,$.y-Y.y)<(Y.bow?420:190)&&ut($.id,O(xt($.x),Qn[$.kind].tall+.3,_t($.y)),Qn[$.kind].label+(k.hunt.left($)&&" "+k.hunt.left($)));w.rally&&ut("ball",O(w.rally.x,w.rally.y,w.rally.z),w.rally.text),ut("house",O(xt(qe.x),3.35,_t(qe.y)),"Nh\xE0 t\xECnh y\xEAu")}b.end()}function Ft(k){if(H)return;let E=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,Wi.value=i.matches?0:k.now/1e3,dt(k.rawDelta),R.paint(c,C,k),N){P.render(c,k);return}let U=k.players.find(rt=>rt.id===k.identity),Y=k.garden.visitors.includes(k.identity);K(k);let $=U?{x:xt(U.x),z:_t(U.y)}:Y?{x:xt(qe.x),z:_t(qe.doorY)}:null,J=M.shot(U,k.fun?.seatView,d.aspect,k.now);J?Lt(k.delta,J):Et(k.delta,$,Y||!!(U?.gesture&&U.gesture.kind)),U&&!J?(it.set($.x,.7,$.z).applyMatrix4(d.matrixWorldInverse),zc.point.value.set(it.x/-it.z,it.y/-it.z,-it.z,.15)):zc.point.value.w=0,x.update(k.delta),Nt(k),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(V++%_a[a].every),c.render(f,d),ot.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:a,cpu:performance.now()-E}}let ot={stats:null,scene:f,library:s,resize:ce,render:Ft,setTable:gt,table:P,preview:R.set,pick(k,E,U){let Y=Rt.filter(({player:rt})=>rt.id!==U&&rt.online).sort((rt,Ct)=>Ct.z-rt.z);for(let{player:rt,x:Ct,z:ct,height:Zt}of Y){let Vt=O(Ct,Zt+1.5,ct),Pt=O(Ct,Zt,ct),j=(Pt.y-Vt.y)*.38+6;if(Math.abs(k-Pt.x)<j&&E>Vt.y-4&&E<Pt.y+10)return{player:rt}}let $=O(xt(qe.x),3,_t(qe.y)),J=O(xt(qe.x),0,_t(qe.doorY));if(Math.abs(k-J.x)<(J.y-$.y)*.42&&E>$.y&&E<J.y+12)return{house:!0};for(let rt of _.list){if(!rt.root.visible)continue;let Ct=Qn[rt.kind].tall,ct=O(xt(rt.x),Ct,_t(rt.y)),Zt=O(xt(rt.x),0,_t(rt.y));if(Math.abs(k-Zt.x)<(Zt.y-ct.y)*.42+10&&E>ct.y-6&&E<Zt.y+12)return{beast:rt.id}}return Z.setFromCamera(new vt(k/C.width*2-1,1-E/C.height*2),d),Z.ray.intersectPlane(at,it)?{ground:{x:hs(it.x),y:us(it.z)}}:{}},soil(){g.refresh()},work({kind:k,x:E,y:U,crop:Y}){let $=xt(E),J=_t(U);if(g.refresh(),k==="water")for(let rt=0;rt<3;rt++)setTimeout(()=>x.burst($,.7,J,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+rt*170);else k==="harvest"?(x.burst($,.5,J,["#ffe27a","#fff6d5","#a9dc6a"],12),x.confetti($,.8,J,8)):k==="worm"?x.burst($,.4,J,["#a8d86a","#86c24a"],6):k==="pick"?x.burst($,.4,J,["#fff6d5","#ffe27a","#ffffff"],9):k==="sand"?x.burst($,.3,J,["#f3dfae","#e6c98c","#fff3d0"],9):x.burst($,.25,J,["#a97650","#8a5a3a","#c79a6c"],8)},cheerBeast(k,E){let U=_.cheer(k,E);U&&x.hearts(xt(U.x),Qn[U.kind].tall*.85,_t(U.y),7)},sight(k,E){let{x:U,y:Y,z:$}=M.aimPoint(k,E);return O(U,Y,$)},locate(k){let E=Rt.find(({player:U})=>U.id===k);return E&&O(E.x,E.height+.8,E.z)},clear(){for(let k of[G,z])ht(k,new Set);for(let k of pt.values())k.dispose();pt.clear();for(let{mesh:k}of D.values())k.removeFromParent();D.clear(),x.clear(),b.clear(),B.ready=!1}};async function lt(){let k=[],E=[];f.traverse(U=>{U.isLight||U===f||!U.isObject3D||(k.push([U,U.visible,U.frustumCulled]),U.visible=!0,U.frustumCulled=!1,U.isInstancedMesh&&!U.count&&(E.push(U),U.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(f,d),new Promise(U=>{setTimeout(U,4e3)})]),c.setViewport(0,0,1,1),c.render(f,d),c.setViewport(0,0,C.width,C.height);for(let[U,Y,$]of k)U.visible=Y,U.frustumCulled=$;for(let U of E)U.count=0}function Ut(){let k=Object.entries($r).filter(([,{slot:Y}])=>Y==="top"||Y==="pants"),E=new ui(s,"corgi",{lite:!0}),U=()=>{let[Y,{slot:$}]=k.pop();E.dress({[$]:Y}),H||c.compileAsync(E.root,d,f),k.length?setTimeout(U,250):E.dispose()};setTimeout(U,1500)}return F=n.parentElement,ce(),await lt(),Ut(),ot}var i0=({distance:n,aspect:t=1.6})=>({wide:n*.42*Math.max(1,t)+4.2,deep:n*.72+3.5,near:n*.3+5});function s0(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Le(new nn(2,2).rotateX(-Math.PI/2),new He({map:new $n(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,n.add(r);let o=new $t,a=0;return{begin(){a=0},add(l,c,h,f=.02){a<t&&r.setMatrixAt(a++,o.makeScale(h,1,h*.85).setPosition(l,f,c))},end(){r.count=a,r.instanceMatrix.needsUpdate=!0}}}function Zv(n){let t=new _s;vf(t).position.set(-3,5,6);let i=new pn(22,1,.1,40),s=new Map,r=new Map;return{set(o,a){a?s.set(o,Object.assign(a,{fresh:!0})):s.delete(o)},paint(o,a,l){for(let[c,h]of s){if(!h.live&&!h.fresh||h.when?.()===!1)continue;h.fresh=!1;let f=c.id||h.animal,u=r.get(f);(!u||u.animal!==h.animal)&&(u?.dispose(),u=new ui(n,h.animal,{seed:1.2}),r.set(f,u),t.add(u.root));for(let w of r.values())w.root.visible=w===u;u.dress(h.outfit),u.heading=h.turn?.(l.now)??.22;let d=h.live?1:40;for(let w=0;w<d;w++)u.update(h.live?l.delta:.03,h.live?l.now:1500,h.act?.(l.now)??{});let p=o.getPixelRatio(),x=Math.min(1/p,a.width/c.width,a.height/c.height),m=c.width*x,g=c.height*x;i.aspect=m/g,i.updateProjectionMatrix();let _=h.close?4.7:7;i.position.set(0,h.close?1.55:1.8,_),i.lookAt(0,h.close?1.42:1.16,0);let M=o.domElement;o.setViewport(0,0,m,g),o.setScissor(0,0,m,g),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,i);let v=c.getContext("2d");v.clearRect(0,0,c.width,c.height),v.drawImage(M,0,M.height-g*p,m*p,g*p,0,0,c.width,c.height),o.setScissorTest(!1),o.setViewport(0,0,a.width,a.height)}}}}export{Yv as createView,qv as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

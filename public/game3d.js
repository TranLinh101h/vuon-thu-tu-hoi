var xp=0,Bf=1,yp=2;var Sr=1,_p=2,ya=3,Ks=0,ei=1,bn=2,Er=0,_a=1,Ro=2,zf=3,Hf=4,Mp=5;var wr=100,vp=101,bp=102,Sp=103,Ep=104,wp=200,Tp=201,Ap=202,Rp=203,kf=204,Gf=205,Cp=206,Pp=207,Ip=208,Lp=209,Dp=210,Np=211,Up=212,Fp=213,Op=214,Hl=0,kl=1,Gl=2,ia=3,Vl=4,Wl=5,Xl=6,ql=7,bc=0,Bp=1,zp=2,hs=0,Vf=1,Wf=2,Xf=3,qf=4,Yf=5,Zf=6,$f=7,wf="attached",Hp="detached",Jf=300,Cs=301,js=302,Co=303,Po=304,sa=1e3,rs=1001,Yl=1002,pn=1003,Sc=1004;var Kf=1005;var wn=1006,kp=1007;var Tr=1008;var li=1009,jf=1010,Qf=1011,Ma=1012,Ec=1013,Ki=1014,Zn=1015,ji=1016,wc=1017,Tc=1018,Ar=1020,tu=35902,eu=35899,nu=1021,iu=1022,Ui=1023,ls=1026,fs=1027,Ac=1028,Rc=1029,Qs=1030,Cc=1031;var Pc=1033,Io=33776,Lo=33777,Do=33778,No=33779,Ic=35840,Lc=35841,Dc=35842,Nc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,zc=37489,Uo=37490,Hc=37491,kc=37808,Gc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,$c=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,Fo=36285,ah=36286;var Ja=2300,Zl=2301,Bl=2302,Tf=2303,Af=2400,Rf=2401,Cf=2402;var Gp=3200;var Oo=0,Vp=1,Ps="",Ke="srgb",Ka="srgb-linear",ja="linear",Ze="srgb";var zl=7680;var Wp=519,Xp=512,qp=513,Yp=514,su=515,Zp=516,$p=517,ru=518,au=519,Jp=35044,Rr=35048;var ou="300 es",Ni=2e3,ra=2001;function Mg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vg.Float16Array=Float16Array);function bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kp(){let n=Qa("canvas");return n.style.display="block",n}var Td={},aa=null;function lu(...n){let t="THREE."+n.shift();aa?aa("log",t,...n):console.log(t,...n)}function jp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=jp(n);let t="THREE."+n.shift();if(aa)aa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function be(...n){n=jp(n);let t="THREE."+n.shift();if(aa)aa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function as(...n){let t=n.join(" ");t in Td||(Td[t]=!0,ge(...n))}function Qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tm={[Hl]:Hl,[Gl]:Xl,[Vl]:Vl,[ia]:Wl,[kl]:kl,[Xl]:Gl,[ql]:ql,[Wl]:ia},cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zh=Math.PI/180,$l=180/Math.PI;function Cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Sg(n,t){return(n%t+t)%t}function $h(n,t,e){return(1-e)*n+e*t}function oh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function wg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new P,Ad=new ke,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],E=s[2],b=s[5],y=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*m+o*M+l*b,r[6]=a*g+o*v+l*y,r[1]=c*x+h*_+u*E,r[4]=c*m+h*M+u*b,r[7]=c*g+h*v+u*y,r[2]=f*x+d*_+p*E,r[5]=f*m+d*M+p*b,r[8]=f*g+d*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new we,Rd=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let n={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ka]:{primaries:t,whitePoint:i,transfer:ja,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}var Oe=Tg();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,Jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=Qa("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(As(e[i]/255)*255):e[i]=As(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ag=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var Rg=0,Qh=new P,ti=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=wn,a=Tr,o=Ui,l=li,c=n.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Cr(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Jf;ti.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(g+1)/2,b=(h+f)/4,y=(u+x)/4,S=(p+m)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=y/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},to=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),a=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cg,t,Pg)}lookAt(t,e,i){let s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),zs.crossVectors(i,xi),zs.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),zs.crossVectors(i,xi)),zs.normalize(),rl.crossVectors(xi,zs),s[0]=zs.x,s[4]=rl.x,s[8]=xi.x,s[1]=zs.y,s[5]=rl.y,s[9]=xi.y,s[2]=zs.z,s[6]=rl.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],E=i[15],b=s[0],y=s[4],S=s[8],C=s[12],A=s[1],R=s[5],N=s[9],D=s[13],H=s[2],q=s[6],V=s[10],W=s[14],z=s[3],L=s[7],O=s[11],G=s[15];return r[0]=a*b+o*A+l*H+c*z,r[4]=a*y+o*R+l*q+c*L,r[8]=a*S+o*N+l*V+c*O,r[12]=a*C+o*D+l*W+c*G,r[1]=h*b+u*A+f*H+d*z,r[5]=h*y+u*R+f*q+d*L,r[9]=h*S+u*N+f*V+d*O,r[13]=h*C+u*D+f*W+d*G,r[2]=p*b+x*A+m*H+g*z,r[6]=p*y+x*R+m*q+g*L,r[10]=p*S+x*N+m*V+g*O,r[14]=p*C+x*D+m*W+g*G,r[3]=_*b+M*A+v*H+E*z,r[7]=_*y+M*R+v*q+E*L,r[11]=_*S+M*N+v*V+E*O,r[15]=_*C+M*D+v*W+E*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*d-c*f,M=o*d-c*u,v=o*f-l*u,E=a*d-c*h,b=a*f-l*h,y=a*u-o*h;return e*(x*_-m*M+g*v)-i*(p*_-m*E+g*b)+s*(p*M-x*E+g*y)-r*(p*v-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,M=e*l-s*a,v=e*c-r*a,E=i*l-s*o,b=i*c-r*o,y=s*c-r*l,S=h*x-u*p,C=h*m-f*p,A=h*g-d*p,R=u*m-f*x,N=u*g-d*x,D=f*g-d*m,H=_*D-M*N+v*R+E*A-b*C+y*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return t[0]=(o*D-l*N+c*R)*q,t[1]=(s*N-i*D-r*R)*q,t[2]=(x*y-m*b+g*E)*q,t[3]=(f*b-u*y-d*E)*q,t[4]=(l*A-a*D-c*C)*q,t[5]=(e*D-s*A+r*C)*q,t[6]=(m*v-p*y-g*M)*q,t[7]=(h*y-f*v+d*M)*q,t[8]=(a*N-o*A+c*S)*q,t[9]=(i*A-e*N-r*S)*q,t[10]=(p*b-x*v+g*_)*q,t[11]=(u*v-h*b-d*_)*q,t[12]=(o*C-a*R-l*S)*q,t[13]=(e*R-i*C+s*S)*q,t[14]=(x*M-p*E-m*_)*q,t[15]=(h*E-u*M+f*_)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=l*c,M=l*h,v=l*u,E=i.x,b=i.y,y=i.z;return s[0]=(1-(x+g))*E,s[1]=(d+v)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*y,s[9]=(m-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,u=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ni)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ni)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ra)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vr=new P,Xi=new Zt,Cg=new P(0,0,0),Pg=new P(1,1,1),zs=new P,rl=new P,xi=new P,Pd=new Zt,Id=new ke,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,Ld=new P,Wr=new ke,bs=new Zt,al=new P,Ba=new P,Lg=new P,Dg=new ke,Dd=new P(1,0,0),Nd=new P(0,1,0),Ud=new P(0,0,1),Fd={type:"added"},Ng={type:"removed"},Xr={type:"childadded",child:null},tf={type:"childremoved",child:null},ef=!0,nf=!0,Rn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new zn,i=new ke,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new we}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=ef,this.matrixWorldAutoUpdate=nf,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?al.copy(t):al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Ba,al,this.up):bs.lookAt(al,Ba,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(bs),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ng),tf.child=t,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,Lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef}static set DEFAULT_MATRIX_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf=t}};Rn.DEFAULT_UP=new P(0,1,0);var de=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function sf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=Sg(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sf(a,r,t+1/3),this.g=sf(a,r,t),this.b=sf(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=em[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=na(t.r),this.g=na(t.g),this.b=na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Oe.workingToColorSpace(Yn.copy(this),t),Math.round(Ne(Yn.r*255,0,255))*65536+Math.round(Ne(Yn.g*255,0,255))*256+Math.round(Ne(Yn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Ke){Oe.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,s=Yn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(dr),qi.s===0&&(qi.h=dr.h),dr.s===0&&(dr.h=qi.h);let i=$h(qi.h,dr.h,e),s=$h(qi.s,dr.s,e),r=$h(qi.l,dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new zt;zt.NAMES=em;var eo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new P,Ss=new P,rf=new P,Es=new P,qr=new P,Yr=new P,Od=new P,af=new P,of=new P,lf=new P,cf=new Be,hf=new Be,ff=new Be,no=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yi.subVectors(s,e),Ss.subVectors(i,e),rf.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(Ss),l=Yi.dot(rf),c=Ss.dot(Ss),h=Ss.dot(rf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(a,Es.y),l.addScaledVector(o,Es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return cf.setScalar(0),hf.setScalar(0),ff.setScalar(0),cf.fromBufferAttribute(t,e),hf.fromBufferAttribute(t,i),ff.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cf,r.x),a.addScaledVector(hf,r.y),a.addScaledVector(ff,r.z),a}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),Ss.subVectors(t,e),Yi.cross(Ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Yi.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,i),Yr.subVectors(r,i),af.subVectors(t,i);let l=qr.dot(af),c=Yr.dot(af);if(l<=0&&c<=0)return e.copy(i);of.subVectors(t,s);let h=qr.dot(of),u=Yr.dot(of);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(qr,a);lf.subVectors(t,r);let d=qr.dot(lf),p=Yr.dot(lf);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Yr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Od.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Od,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(qr,a).addScaledVector(Yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(za),ll.subVectors(this.max,za),Zr.subVectors(t.a,za),$r.subVectors(t.b,za),Jr.subVectors(t.c,za),!uf(Fg,Zr,$r,Jr,ll)))return!1;Hs.subVectors($r,Zr),ks.subVectors(Jr,$r),pr.subVectors(Zr,Jr);let e=[0,-Hs.z,Hs.y,0,-ks.z,ks.y,0,-pr.z,pr.y,Hs.z,0,-Hs.x,ks.z,0,-ks.x,pr.z,0,-pr.x,-Hs.y,Hs.x,0,-ks.y,ks.x,0,-pr.y,pr.x,0];return uf(e,Zr,$r,Jr,ll)?(cl.crossVectors(Hs,ks),e=[cl.x,cl.y,cl.z],uf(e,Zr,$r,Jr,ll)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new P,new P,new P,new P,new P,new P,new P,new P],Zi=new P,ol=new Mi,Zr=new P,$r=new P,Jr=new P,Hs=new P,ks=new P,pr=new P,za=new P,ll=new P,cl=new P,mr=new P,Fg=[1,0,0,0,1,0,0,0,1];function uf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mr.fromArray(n,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=t.dot(mr),c=e.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var En=new P,hl=new At,Og=0,Ve=class extends cs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jp,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wg(t,this.array)}};var ha=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Se=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bg=new Mi,Ha=new P,df=new P,ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(df.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(df)),this.expandByPoint(Ha.copy(t.center).sub(df))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zg=0,Di=new Zt,pf=new Rn,Kr=new P,yi=new Mi,ka=new Mi,is=new P,fl=new P,ul=new P,Ue=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?fa:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new we().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return pf.lookAt(t),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(fl.addVectors(this.boundingBox.min,yi.min),ul.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(fl),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(fl.addVectors(yi.min,ka.min),ul.addVectors(yi.max,ka.max),yi.expandByPoint(fl),yi.expandByPoint(ul)):(yi.expandByPoint(ka.min),yi.expandByPoint(ka.max))}yi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)is.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(is));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)is.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(t,c),is.add(Kr)),s=Math.max(s,i.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;let h=new P,u=new P,f=new P,d=new At,p=new At,x=new At,m=new P,g=new P;function _(C,A,R){c[C]=c[A]=c[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[C].add(m),o[A].add(m),o[R].add(m),l[C].add(g),l[A].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let R=M[C],N=R.start,D=R.count;for(let H=N,q=Math.min(t.count,N+D);H<q;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new P,E=new P,b=new P,y=new P;function S(C){b.fromBufferAttribute(s,C),y.copy(b);let A=o[C];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),E.crossVectors(y,A);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)is.fromBufferAttribute(t,e),is.normalize(),t.setXYZ(e,is.x,is.y,is.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mf=new P,Hg=new P,kg=new we,Qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mf.subVectors(i,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kg.getNormalMatrix(t),s=this.coplanarPoint(mf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gg=0,$i=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=_a,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kf,this.blendDst=Gf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ts=new P,gf=new P,dl=new P,pl=new P,Ws=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,e),Ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gf.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),pl.copy(this.origin).sub(gf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dl),o=pl.dot(this.direction),l=-pl.dot(dl),c=pl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gf).addScaledVector(dl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ts.subVectors(t.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),y,S,C,A,R,N,D,H,q,V,W,z;if(v>=E&&v>=b?(C=l,N=u,q=p,z=g,l>=0?(y=c,S=h,A=f,R=d,D=x,H=m,V=_,W=M):(y=h,S=c,A=d,R=f,D=m,H=x,V=M,W=_)):E>=b?(C=c,N=f,q=x,z=_,c>=0?(y=h,S=l,A=d,R=u,D=m,H=p,V=M,W=g):(y=l,S=h,A=u,R=d,D=p,H=m,V=g,W=M)):(C=h,N=d,q=m,z=M,h>=0?(y=l,S=c,A=u,R=f,D=p,H=x,V=g,W=_):(y=c,S=l,A=f,R=u,D=x,H=p,V=_,W=g)),C===0)return null;let L=y/C,O=S/C,G=1/C,rt=A-L*N,st=R-O*N,X=D-L*q,nt=H-O*q,yt=V-L*z,wt=W-O*z,St=yt*nt-wt*X,Nt=rt*wt-st*yt,ye=X*st-nt*rt;if(s){if(St<0||Nt<0||ye<0)return null}else if((St<0||Nt<0||ye<0)&&(St>0||Nt>0||ye>0))return null;let jt=St+Nt+ye;if(jt===0)return null;let Xt=G*(St*N+Nt*q+ye*z);return(jt>0?Xt<0:Xt>0)?null:this.at(Xt/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bd=new Zt,gr=new Ws,ml=new ai,zd=new P,gl=new P,xl=new P,yl=new P,Hd=new P,kd=new P,Gd=new P,_l=new At,Ml=new At,vl=new At,xf=new Be,bl=new Be,Vd=new P,Sl=new P,bt=class extends Rn{constructor(t=new Ue,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(xf.fromBufferAttribute(a[c],e),o?bl.addScaledVector(xf,u):bl.addScaledVector(xf.sub(i),u))}i.add(bl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(ml.containsPoint(gr.origin)===!1&&(gr.intersectSphere(ml,zd)===null||gr.origin.distanceToSquared(zd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),gr.copy(t.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let b=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);s=El(this,g,t,i,c,h,u,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=El(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let b=v,y=v+1,S=v+2;s=El(this,g,t,i,c,h,u,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;s=El(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vg(n,t,e,i,s,r,a,o){let l;if(t.side===ei?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ks,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Sl);return c<e.near||c>e.far?null:{distance:c,point:Sl.clone(),object:n}}function El(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,gl),n.getVertexAttribute("position",l,xl),n.getVertexAttribute("position",c,yl);let h=Vg(n,t,e,i,gl,xl,yl,Vd);if(h){let u=new P;no.getBarycoord(Vd,gl,xl,yl,u),s&&(n.getVertexAttribute("uv",o,_l),n.getVertexAttribute("uv",l,Ml),n.getVertexAttribute("uv",c,vl),h.uv=new At().addScaledVector(_l,u.x).addScaledVector(Ml,u.y).addScaledVector(vl,u.z)),r&&(n.getVertexAttribute("uv1",o,_l),n.getVertexAttribute("uv1",l,Ml),n.getVertexAttribute("uv1",c,vl),h.uv1=new At().addScaledVector(_l,u.x).addScaledVector(Ml,u.y).addScaledVector(vl,u.z)),a&&(n.getVertexAttribute("normal",o,Hd),n.getVertexAttribute("normal",l,kd),n.getVertexAttribute("normal",c,Gd),h.normal=new P().addScaledVector(Hd,u.x).addScaledVector(kd,u.y).addScaledVector(Gd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};no.getNormal(gl,xl,yl,f.normal),h.face=f,h.barycoord=u}return h}var Ga=new Be,Wd=new Be,Xd=new Be,qd=new Be,Va=new Be,wl=new P,yf=new ai,Yd=new Zt,_f=new Ws,ua=class extends bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,wl),this.boundingSphere.expandByPoint(wl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(s),t.ray.intersectsSphere(yf)!==!1&&(Yd.copy(s).invert(),_f.copy(t.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&_f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_f)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Va.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Va),i.x=Va.x,i.y=Va.y,i.z=Va.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Wd.fromBufferAttribute(s.attributes.skinIndex,t),Xd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ga.copy(e),e.set(0,0,0,0)):(Ga.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Xd.getComponent(r);if(a!==0){let o=Wd.getComponent(r);qd.copy(Ga).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(qd,a)}}return e.isVector4&&(e.w=Ga.w),e.applyMatrix4(this.bindMatrixInverse)}},da=class extends Rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends ti{constructor(t=null,e=1,i=1,s,r,a,o,l,c=pn,h=pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new Zt,Wg=new Zt,io=class n{constructor(t=[],e=[]){this.uuid=Cr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Wg;Zd.multiplyMatrices(o,e[r]),Zd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ji(e,t,t,Ui,Zn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(ge("Skeleton: No bone found with UUID:",r),a=new da),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Xs=class extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Zt,$d=new Zt,Tl=[],Jd=new Mi,Xg=new Zt,Wa=new bt,Xa=new ai,Ge=class extends bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Jd.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Xa.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),$d.multiplyMatrices(i,jr),Wa.matrixWorld=$d,Wa.raycast(t,Tl);for(let a=0,o=Tl.length;a<o;a++){let l=Tl[a];l.instanceId=r,l.object=this,e.push(l)}Tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,Ac,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new ai,qg=new At(.5,.5),Al=new P,oi=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-_).normalize(),s[1].setComponents(c+a,d+h,g+p,E+_).normalize(),s[2].setComponents(c+o,d+u,g+x,E+M).normalize(),s[3].setComponents(c-o,d-u,g-x,E-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,g-m,E-v).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-v).normalize(),e===Ni)s[5].setComponents(c+l,d+f,g+m,E+v).normalize();else if(e===ra)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=qg.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Al.x=s.normal.x>0?t.max.x:t.min.x,Al.y=s.normal.y>0?t.max.y:t.min.y,Al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Zt,Ql=class n{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new oi),i[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new oi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var pa=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new P,ec=new P,jd=new Zt,qa=new Ws,Rl=new ai,Mf=new P,Qd=new P,so=class extends Rn{constructor(t=new Ue,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new Se(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,t.ray.intersectsSphere(Rl)===!1)return;jd.copy(s).invert(),qa.copy(t.ray).applyMatrix4(jd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),M=Cl(this,t,qa,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Cl(this,t,qa,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Cl(this,t,qa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Cl(this,t,qa,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(tc.fromBufferAttribute(o,s),ec.fromBufferAttribute(o,r),e.distanceSqToSegment(tc,ec,Mf,Qd)>i)return;Mf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Mf);if(!(c<t.near||c>t.far))return{distance:c,point:Qd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var nc=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tp=new Zt,Pf=new Ws,Pl=new ai,Il=new P,ro=class extends Rn{constructor(t=new Ue,e=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,t.ray.intersectsSphere(Pl)===!1)return;tp.copy(s).invert(),Pf.copy(t.ray).applyMatrix4(tp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Il.fromBufferAttribute(u,m),ep(Il,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Il.fromBufferAttribute(u,p),ep(Il,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ep(n,t,e,i,s,r,a){let o=Pf.distanceSqToPoint(n);if(o<e){let l=new P;Pf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends ti{constructor(t=[],e=Cs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vi=class extends ti{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rs=class extends ti{constructor(t,e,i=Ki,s,r,a,o=pn,l=pn,c,h=ls,u=1){if(h!==ls&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Rs{constructor(t,e=Ki,i=Cs,s,r,a=pn,o=pn,l,c=ls){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lo=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function p(x,m,g,_,M,v,E,b,y,S,C){let A=v/y,R=E/S,N=v/2,D=E/2,H=b/2,q=y+1,V=S+1,W=0,z=0,L=new P;for(let O=0;O<V;O++){let G=O*R-D;for(let rt=0;rt<q;rt++){let st=rt*A-N;L[x]=st*_,L[m]=G*M,L[g]=H,c.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=b>0?1:-1,h.push(L.x,L.y,L.z),u.push(rt/y),u.push(1-O/S),W+=1}}for(let O=0;O<S;O++)for(let G=0;G<y;G++){let rt=f+G+q*O,st=f+G+q*(O+1),X=f+(G+1)+q*(O+1),nt=f+(G+1)+q*O;l.push(rt,st,nt),l.push(st,X,nt),z+=6}o.addGroup(d,z,C),d+=z,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vn=class n extends Ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,x=s+1,m=new P,g=new P;for(let _=0;_<=p;_++){let M=0,v=0,E=0,b=0;if(_<=i){let C=_/i,A=C*Math.PI/2;v=-h-t*Math.cos(A),E=t*Math.sin(A),b=-t*Math.cos(A),M=C*u}else if(_<=i+r){let C=(_-i)/r;v=-h+C*e,E=t,b=0,M=u+C*f}else{let C=(_-i-r)/i,A=C*Math.PI/2;v=h+t*Math.sin(A),E=t*Math.cos(A),b=t*Math.sin(A),M=u+f+C*u}let y=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,R=A*Math.PI*2,N=Math.sin(R),D=Math.cos(R);g.x=-E*D,g.y=v,g.z=E*N,o.push(g.x,g.y,g.z),m.set(-E*D,b,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,y)}if(_>0){let C=(_-1)*x;for(let A=0;A<s;A++){let R=C+A,N=C+A+1,D=_*x+A,H=_*x+A+1;a.push(R,N,D),a.push(N,H,D)}}}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bi=class n extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new At;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ce=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function _(){let v=new P,E=new P,b=0,y=(e-t)/i;for(let S=0;S<=r;S++){let C=[],A=S/r,R=A*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,H=D*l+o,q=Math.sin(H),V=Math.cos(H);E.x=R*q,E.y=-A*i+m,E.z=R*V,u.push(E.x,E.y,E.z),v.set(q,y,V).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-A),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=x[C][S],R=x[C+1][S],N=x[C+1][S+1],D=x[C][S+1];(t>0||C!==0)&&(h.push(A,R,D),b+=3),(e>0||C!==r-1)&&(h.push(R,N,D),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let E=p,b=new At,y=new P,S=0,C=v===!0?t:e,A=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let N=0;N<=s;N++){let H=N/s*l+o,q=Math.cos(H),V=Math.sin(H);y.x=C*V,y.y=m*A,y.z=C*q,u.push(y.x,y.y,y.z),f.push(0,A,0),b.x=q*.5+.5,b.y=V*.5*A+.5,d.push(b.x,b.y),p++}for(let N=0;N<s;N++){let D=E+N,H=R+N;v===!0?h.push(H,H+1,D):h.push(H+1,H,D),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Te=class n extends ce{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class n extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new P,v=new P,E=new P;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],E),l(M,v,E,_)}function l(_,M,v,E){let b=E+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let C=_.clone().lerp(v,S/b),A=M.clone().lerp(v,S/b),R=b-S;for(let N=0;N<=R;N++)N===0&&S===b?y[S][N]=C:y[S][N]=C.clone().lerp(A,N/R)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(y[S][A+1]),f(y[S+1][A]),f(y[S][A])):(f(y[S][A+1]),f(y[S+1][A+1]),f(y[S+1][A]))}}function c(_){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(v,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],E=a[_+4],b=Math.max(M,v,E),y=Math.min(M,v,E);b>.9&&y<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new P,M=new P,v=new P,E=new P,b=new At,y=new At,S=new At;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(_).add(M).add(v).divideScalar(3);let R=m(E);x(b,A+0,_,R),x(y,A+2,M,R),x(S,A+4,v,R)}}function x(_,M,v,E){E<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new At:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Zt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends ma{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var np=new P,ip=new P,vf=new hu,bf=new hu,Sf=new hu,qs=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ip.subVectors(s[0],s[1]).add(s[0]),c=ip);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(np.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=np),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),vf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),bf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Sf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),bf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(vf.calc(l),bf.calc(l),Sf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Yg(n,t){let e=1-n;return e*e*t}function Zg(n,t){return 2*(1-n)*n*t}function $g(n,t){return n*n*t}function Za(n,t,e,i){return Yg(n,t)+Zg(n,e)+$g(n,i)}function Jg(n,t){let e=1-n;return e*e*e*t}function Kg(n,t){let e=1-n;return 3*e*e*n*t}function jg(n,t){return 3*(1-n)*n*n*t}function Qg(n,t){return n*n*n*t}function $a(n,t,e,i,s){return Jg(n,t)+Kg(n,e)+jg(n,i)+Qg(n,s)}var ho=class extends Si{constructor(t=new At,e=new At,i=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($a(t,s.x,r.x,a.x,o.x),$a(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Si{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($a(t,s.x,r.x,a.x,o.x),$a(t,s.y,r.y,a.y,o.y),$a(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Si{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Si{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Si{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Si{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y),Za(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(sp(o,l.x,c.x,h.x,u.x),sp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:qs,CubicBezierCurve:ho,CubicBezierCurve3:sc,EllipseCurve:ma,LineCurve:fo,LineCurve3:rc,QuadraticBezierCurve:uo,QuadraticBezierCurve3:po,SplineCurve:mo}),oc=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends oc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fo(this.currentPoint.clone(),new At(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new uo(this.currentPoint.clone(),new At(t,e),new At(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ho(this.currentPoint.clone(),new At(t,e),new At(i,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new mo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ma(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hn=class extends go{constructor(t){super(t),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function t1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=nm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=r1(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return xo(r,a,e,o,l,c,0),a}function nm(n,t,e,i,s){let r;if(s===g1(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=rp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=rp(a/i|0,n[a],n[a+1],r);return r&&ga(r,r.next)&&(_o(r),r=r.next),r}function yr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ga(e,e.next)||dn(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&h1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?n1(n,i,s,r):e1(n)){t.push(l.i,n.i,c.i),_o(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=i1(yr(n),t),xo(n,t,e,i,s,r,2)):a===2&&s1(n,t,e,i,s,r):xo(yr(n),t,e,i,s,r,1);break}}}function e1(n){let t=n.prev,e=n,i=n.next;if(dn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ya(s,o,r,l,a,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=If(d,p,t,e,i),_=If(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ya(o,h,l,u,c,f,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ya(o,h,l,u,c,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ya(o,h,l,u,c,f,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ya(o,h,l,u,c,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function i1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ga(i,s)&&sm(i,e,e.next,s)&&yo(i,s)&&yo(s,i)&&(t.push(i.i,e.i,s.i),_o(e),_o(e.next),e=n=s),e=e.next}while(e!==n);return yr(e)}function s1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d1(a,o)){let l=rm(a,o);a=yr(a,a.next),l=yr(l,l.next),xo(a,t,e,i,s,r,0),xo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function r1(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=nm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(u1(c))}s.sort(a1);for(let r=0;r<s.length;r++)e=o1(s[r],e);return e}function a1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function o1(n,t){let e=l1(n,t);if(!e)return t;let i=rm(e,n);return yr(i,i.next),yr(e,e.next)}function l1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ga(n,e))return e;do{if(ga(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&im(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);yo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&c1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function c1(n,t){return dn(n.prev,n,t.prev)<0&&dn(t.next,n,n.next)<0}function h1(n,t,e,i){let s=n;do s.z===0&&(s.z=If(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,f1(s)}function f1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function If(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function u1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function im(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ya(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&im(n,t,e,i,s,r,a,o)}function d1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!p1(n,t)&&(yo(n,t)&&yo(t,n)&&m1(n,t)&&(dn(n.prev,n,t.prev)||dn(n,t.prev,t))||ga(n,t)&&dn(n.prev,n,n.next)>0&&dn(t.prev,t,t.next)>0)}function dn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ga(n,t){return n.x===t.x&&n.y===t.y}function sm(n,t,e,i){let s=Dl(dn(n,t,e)),r=Dl(dn(n,t,i)),a=Dl(dn(e,i,n)),o=Dl(dn(e,i,t));return!!(s!==r&&a!==o||s===0&&Ll(n,e,t)||r===0&&Ll(n,i,t)||a===0&&Ll(e,n,i)||o===0&&Ll(e,t,i))}function Ll(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dl(n){return n>0?1:n<0?-1:0}function p1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function yo(n,t){return dn(n.prev,n,n.next)<0?dn(n,t,n.next)>=0&&dn(n,n.prev,t)>=0:dn(n,t,n.prev)<0||dn(n,n.next,t)<0}function m1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rm(n,t){let e=Lf(n.i,n.x,n.y),i=Lf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rp(n,t,e,i){let s=Lf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Df=class{static triangulate(t,e,i=2){return t1(t,e,i)}},os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ap(t),op(i,t);let a=t.length;e.forEach(ap);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,op(i,e[l]);let o=Df.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ap(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function op(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ei=class n extends Ue{constructor(t=new Hn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:x1,M,v=!1,E,b,y,S;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ft),b=new P,y=new P,S=new P}f||(m=0,d=0,p=0,x=0);let C=o.extractPoints(c),A=C.shape,R=C.holes;!os.isClockWise(A)&&(A=A.reverse());for(let ft=0,Rt=R.length;ft<Rt;ft++){let $=R[ft];os.isClockWise($)&&(R[ft]=$.reverse())}function D(ft){let $=10000000000000001e-36,at=ft[0];for(let Z=1;Z<=ft.length;Z++){let tt=Z%ft.length,it=ft[tt],_t=it.x-at.x,Dt=it.y-at.y,Lt=_t*_t+Dt*Dt,B=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(at.x),Math.abs(at.y)),fe=$*B*B;if(Lt<=fe){ft.splice(tt,1),Z--;continue}at=it}}D(A),R.forEach(D);let H=R.length,q=A;for(let ft=0;ft<H;ft++){let Rt=R[ft];A=A.concat(Rt)}function V(ft,Rt,$){return Rt||be("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Rt,$)}let W=A.length;function z(ft,Rt,$){let at,Z,tt,it=ft.x-Rt.x,_t=ft.y-Rt.y,Dt=$.x-ft.x,Lt=$.y-ft.y,B=it*it+_t*_t,fe=it*Lt-_t*Dt;if(Math.abs(fe)>Number.EPSILON){let ae=Math.sqrt(B),ie=Math.sqrt(Dt*Dt+Lt*Lt),It=Rt.x-_t/ae,Le=Rt.y+it/ae,Ht=$.x-Lt/ie,oe=$.y+Dt/ie,I=((Ht-It)*Lt-(oe-Le)*Dt)/(it*Lt-_t*Dt);at=It+it*I-ft.x,Z=Le+_t*I-ft.y;let w=at*at+Z*Z;if(w<=2)return new At(at,Z);tt=Math.sqrt(w/2)}else{let ae=!1;it>Number.EPSILON?Dt>Number.EPSILON&&(ae=!0):it<-Number.EPSILON?Dt<-Number.EPSILON&&(ae=!0):Math.sign(_t)===Math.sign(Lt)&&(ae=!0),ae?(at=-_t,Z=it,tt=Math.sqrt(B)):(at=it,Z=_t,tt=Math.sqrt(B/2))}return new At(at/tt,Z/tt)}let L=[];for(let ft=0,Rt=q.length,$=Rt-1,at=ft+1;ft<Rt;ft++,$++,at++)$===Rt&&($=0),at===Rt&&(at=0),L[ft]=z(q[ft],q[$],q[at]);let O=[],G,rt=L.concat();for(let ft=0,Rt=H;ft<Rt;ft++){let $=R[ft];G=[];for(let at=0,Z=$.length,tt=Z-1,it=at+1;at<Z;at++,tt++,it++)tt===Z&&(tt=0),it===Z&&(it=0),G[at]=z($[at],$[tt],$[it]);O.push(G),rt=rt.concat(G)}let st;if(m===0)st=os.triangulateShape(q,R);else{let ft=[],Rt=[];for(let $=0;$<m;$++){let at=$/m,Z=d*Math.cos(at*Math.PI/2),tt=p*Math.sin(at*Math.PI/2)+x;for(let it=0,_t=q.length;it<_t;it++){let Dt=V(q[it],L[it],tt);Nt(Dt.x,Dt.y,-Z),at===0&&ft.push(Dt)}for(let it=0,_t=H;it<_t;it++){let Dt=R[it];G=O[it];let Lt=[];for(let B=0,fe=Dt.length;B<fe;B++){let ae=V(Dt[B],G[B],tt);Nt(ae.x,ae.y,-Z),at===0&&Lt.push(ae)}at===0&&Rt.push(Lt)}}st=os.triangulateShape(ft,Rt)}let X=st.length,nt=p+x;for(let ft=0;ft<W;ft++){let Rt=f?V(A[ft],rt[ft],nt):A[ft];v?(y.copy(E.normals[0]).multiplyScalar(Rt.x),b.copy(E.binormals[0]).multiplyScalar(Rt.y),S.copy(M[0]).add(y).add(b),Nt(S.x,S.y,S.z)):Nt(Rt.x,Rt.y,0)}for(let ft=1;ft<=h;ft++)for(let Rt=0;Rt<W;Rt++){let $=f?V(A[Rt],rt[Rt],nt):A[Rt];v?(y.copy(E.normals[ft]).multiplyScalar($.x),b.copy(E.binormals[ft]).multiplyScalar($.y),S.copy(M[ft]).add(y).add(b),Nt(S.x,S.y,S.z)):Nt($.x,$.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let Rt=ft/m,$=d*Math.cos(Rt*Math.PI/2),at=p*Math.sin(Rt*Math.PI/2)+x;for(let Z=0,tt=q.length;Z<tt;Z++){let it=V(q[Z],L[Z],at);Nt(it.x,it.y,u+$)}for(let Z=0,tt=R.length;Z<tt;Z++){let it=R[Z];G=O[Z];for(let _t=0,Dt=it.length;_t<Dt;_t++){let Lt=V(it[_t],G[_t],at);v?Nt(Lt.x,Lt.y+M[h-1].y,M[h-1].x+$):Nt(Lt.x,Lt.y,u+$)}}}yt(),wt();function yt(){let ft=s.length/3;if(f){let Rt=0,$=W*Rt;for(let at=0;at<X;at++){let Z=st[at];ye(Z[2]+$,Z[1]+$,Z[0]+$)}Rt=h+m*2,$=W*Rt;for(let at=0;at<X;at++){let Z=st[at];ye(Z[0]+$,Z[1]+$,Z[2]+$)}}else{for(let Rt=0;Rt<X;Rt++){let $=st[Rt];ye($[2],$[1],$[0])}for(let Rt=0;Rt<X;Rt++){let $=st[Rt];ye($[0]+W*h,$[1]+W*h,$[2]+W*h)}}i.addGroup(ft,s.length/3-ft,0)}function wt(){let ft=s.length/3,Rt=0;St(q,Rt),Rt+=q.length;for(let $=0,at=R.length;$<at;$++){let Z=R[$];St(Z,Rt),Rt+=Z.length}i.addGroup(ft,s.length/3-ft,1)}function St(ft,Rt){let $=ft.length;for(;--$>=0;){let at=$,Z=$-1;Z<0&&(Z=ft.length-1);for(let tt=0,it=h+m*2;tt<it;tt++){let _t=W*tt,Dt=W*(tt+1),Lt=Rt+at+_t,B=Rt+Z+_t,fe=Rt+Z+Dt,ae=Rt+at+Dt;jt(Lt,B,fe,ae)}}}function Nt(ft,Rt,$){l.push(ft),l.push(Rt),l.push($)}function ye(ft,Rt,$){Xt(ft),Xt(Rt),Xt($);let at=s.length/3,Z=_.generateTopUV(i,s,at-3,at-2,at-1);ue(Z[0]),ue(Z[1]),ue(Z[2])}function jt(ft,Rt,$,at){Xt(ft),Xt(Rt),Xt(at),Xt(Rt),Xt($),Xt(at);let Z=s.length/3,tt=_.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);ue(tt[0]),ue(tt[1]),ue(tt[3]),ue(tt[1]),ue(tt[2]),ue(tt[3])}function Xt(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function ue(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return y1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ac[s.type]().fromJSON(s)),new n(i,t.options)}},x1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,l),new At(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new At(a,1-l),new At(c,1-u),new At(f,1-p),new At(x,1-g)]:[new At(o,1-l),new At(h,1-u),new At(d,1-p),new At(m,1-g)]}};function y1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mo=class n extends co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Un=class n extends co{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},an=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,v=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;d.push(M,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_r=class n extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new P,p=new At;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,E=_+i+2,b=_+1;o.push(M,v,b),o.push(v,E,b)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class n extends Ue{constructor(t=new Hn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;os.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];os.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=os.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+u,v=_[1]+u,E=_[2]+u;i.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function _1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ne=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=a+M*o,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+y,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],E=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&d.push(M,v,b),(g!==i-1||l<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $t=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,d=new P,p=new P;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Mr=class n extends Ue{constructor(t=new po(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new At,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){h=t.getPointAt(M/e,h);let v=a.normals[M],E=a.binormals[M];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,S=Math.sin(y),C=-Math.cos(y);l.x=C*v.x+S*E.x,l.y=C*v.y+S*E.y,l.z=C*v.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),y=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(E,b,S),p.push(b,y,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(lp(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=Pr(n[e]);for(let s in i)t[s]=i[s]}return t}function lp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var am={clone:Pr,merge:$n},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=M1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new we().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ys=class extends $i{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var wi=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vr=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:r=t,o=2*e-i;break;case Cf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:a=t,l=2*i-e;break;case Cf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+M*a[l+E]+v*a[u+E];return r}},fc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},uc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dc=class extends Zs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],M=u[g+1],v=t*f+p*2,E=h[v],b=h[v+1],y=E1(i,e,_,E,s);r[p]=om(y,x,M,b,m)}return r}};function om(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function S1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function E1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=om(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=S1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Nl(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case Zl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break;case Tf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ge("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Tf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Nl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Nl(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){be("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){be("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Zl;var $s=class extends Ti{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ja;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};pc.prototype.ValueTypeName="color";var mc=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};mc.prototype.ValueTypeName="number";var gc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},bo=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ti{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Ja;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lm=new yc,_c=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Eo=class extends So{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ef=new Zt,fp=new P,up=new P,Mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ef,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ef)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=new P,Fl=new ke,ss=new P,wo=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ul,Fl,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ul,Fl,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new P,dp=new At,pp=new At,Nn=class extends wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,dp,pp),e.subVectors(pp,dp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var To=class extends wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nf=class extends Mc{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ta=-90,ea=1,xa=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ta,ea,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ta,ea,t,e);r.layers=this.layers,this.add(r);let a=new Nn(ta,ea,t,e);a.layers=this.layers,this.add(a);let o=new Nn(ta,ea,t,e);o.layers=this.layers,this.add(o);let l=new Nn(ta,ea,t,e);l.layers=this.layers,this.add(l);let c=new Nn(ta,ea,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",w1=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",T1="[^"+uu.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",du),R1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),I1=new RegExp("^"+A1+R1+C1+P1+"$"),L1=["material","materials","bones","map"],Ol=["__proto__","constructor","prototype"],Uf=class{constructor(t,e,i){let s=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ol.includes(i)||Ol.includes(e.objectIndex)||Ol.includes(s)||Ol.includes(r)){be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Uf;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);var mp=new Zt,br=class{constructor(t,e,i=0,s=1/0){this.ray=new Ws(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(t,e=!0,i=[]){return Ff(t,this,i,e),i.sort(gp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ff(t[s],this,i,e);return i.sort(gp),i}};function gp(n,t){return n.distance-t.distance}function Ff(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ff(r[a],t,e,!0)}}var Of=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function pu(n,t,e,i){let s=D1(i);switch(e){case nu:return n*t;case Ac:return n*t/s.components*s.byteLength;case Rc:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case Cc:return n*t*2/s.components*s.byteLength;case iu:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case Pc:return n*t*4/s.components*s.byteLength;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Uc:case Fc:case Bc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Uo:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fo:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case li:case jf:return{byteLength:1,components:1};case Ma:case Qf:case ji:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Ki:case Ec:case Zn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k1(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z1=`#ifdef USE_AOMAP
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
#endif`,$1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J1=`#ifdef USE_BATCHING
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
#endif`,K1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ANISOTROPY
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
}`,Hx=`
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,My=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ty=`float getShadowMask() {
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
}`,Ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform float backgroundBlurriness;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,$y=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,f_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:G1,alphahash_pars_fragment:V1,alphamap_fragment:W1,alphamap_pars_fragment:X1,alphatest_fragment:q1,alphatest_pars_fragment:Y1,aomap_fragment:Z1,aomap_pars_fragment:$1,batching_pars_vertex:J1,batching_vertex:K1,begin_vertex:j1,beginnormal_vertex:Q1,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ax,color_fragment:ox,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:fx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:_x,envmap_common_pars_fragment:Mx,envmap_pars_fragment:vx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Dx,envmap_vertex:Sx,fog_vertex:Ex,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ox,lights_physical_fragment:Bx,lights_physical_pars_fragment:zx,lights_fragment_begin:Hx,lights_fragment_maps:kx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:$x,map_particle_fragment:Jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:ty,morphcolor_vertex:ey,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:ay,normal_pars_fragment:oy,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:uy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:xy,project_vertex:yy,dithering_fragment:_y,dithering_pars_fragment:My,roughnessmap_fragment:vy,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:Sy,shadowmap_pars_vertex:Ey,shadowmap_vertex:wy,shadowmask_pars_fragment:Ty,skinbase_vertex:Ay,skinning_pars_vertex:Ry,skinning_vertex:Cy,skinnormal_vertex:Py,specularmap_fragment:Iy,specularmap_pars_fragment:Ly,tonemapping_fragment:Dy,tonemapping_pars_fragment:Ny,transmission_fragment:Uy,transmission_pars_fragment:Fy,uv_pars_fragment:Oy,uv_pars_vertex:By,uv_vertex:zy,worldpos_vertex:Hy,background_vert:ky,background_frag:Gy,backgroundCube_vert:Vy,backgroundCube_frag:Wy,cube_vert:Xy,cube_frag:qy,depth_vert:Yy,depth_frag:Zy,distance_vert:$y,distance_frag:Jy,equirect_vert:Ky,equirect_frag:jy,linedashed_vert:Qy,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:a_,meshnormal_vert:o_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:f_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:x_,shadow_frag:y_,sprite_vert:__,sprite_frag:M_},Ho=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Er});r.uniforms.tEquirect.value=e;let a=new bt(s,r),o=e.minFilter;return e.minFilter===Tr&&(e.minFilter=wn),new xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},hh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xa(1,10,null),this._boxMesh=new bt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fh(n,t,e){return new Ho(n,{minFilter:Tr,generateMipmaps:t,type:ji,colorSpace:Ka,depthBuffer:e})}function ba(n,t,e){return new Fn({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:ei,blending:Er,depthTest:!1,depthWrite:!1})}function cm(n){return ba(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hm(n){return ba(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v_=256,fm=256,b_=512,xu=class{constructor(t){this._cubeMapGenerator=new hh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oh(6/r),16),v_),o=Math.min(2*a,fm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=fh(a,!1,!1),i.texture.minFilter=wn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oh(s),fm),b_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S_(){return ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ds={basic:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:$n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:$n([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:$n([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:$n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:$n([Yt.points,Yt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:$n([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:$n([Yt.common,Yt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:$n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:$n([Yt.sprite,Yt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:$n([Yt.common,Yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:$n([Yt.lights,Yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ds.physical={uniforms:$n([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var lh={r:0,b:0,g:0},E_=new Zt,Im=new we;Im.set(-1,0,0,0,1,0,0,0,1);function w_(n,t,e,i,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Cs||y===js||y===Co||y===Po)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,y=d.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(E,y));let S=E.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new xu(n)),y.renderTarget=p.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(E){let b=!1,y=x(E);y===null?M(a,o):y&&y.isColor&&(M(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new bt(new hn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Pr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=Oe.getTransfer(y.colorSpace)!==Ze,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new bt(new an(2,2),new Fn({name:"BackgroundMaterial",uniforms:Pr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(y.colorSpace)!==Ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,b){E.getRGB(lh,fu(n)),e.buffers.color.setClear(lh.r,lh.g,lh.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:_,dispose:v}}function T_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(R,N,D,H,q){let V=!1,W=u(R,H,D,N);r!==W&&(r=W,c(r.object)),V=d(R,H,D,q),V&&p(R,H,D,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(R,N,D,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,N,D,H){let q=H.wireframe===!0,V=i[N.id];V===void 0&&(V={},i[N.id]=V);let W=R.isInstancedMesh===!0?R.id:0,z=V[W];z===void 0&&(z={},V[W]=z);let L=z[D.id];L===void 0&&(L={},z[D.id]=L);let O=L[q];return O===void 0&&(O=f(l()),L[q]=O),O}function f(R){let N=[],D=[],H=[];for(let q=0;q<e;q++)N[q]=0,D[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:H,object:R,attributes:{},index:null}}function d(R,N,D,H){let q=r.attributes,V=N.attributes,W=0,z=D.getAttributes();for(let L in z)if(z[L].location>=0){let G=q[L],rt=V[L];if(rt===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),G===void 0||G.attribute!==rt||rt&&G.data!==rt.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function p(R,N,D,H){let q={},V=N.attributes,W=0,z=D.getAttributes();for(let L in z)if(z[L].location>=0){let G=V[L];G===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));let rt={};rt.attribute=G,G&&G.data&&(rt.data=G.data),q[L]=rt,W++}r.attributes=q,r.attributesNum=W,r.index=H}function x(){let R=r.newAttributes;for(let N=0,D=R.length;N<D;N++)R[N]=0}function m(R){g(R,0)}function g(R,N){let D=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;D[R]=1,H[R]===0&&(n.enableVertexAttribArray(R),H[R]=1),q[R]!==N&&(n.vertexAttribDivisor(R,N),q[R]=N)}function _(){let R=r.newAttributes,N=r.enabledAttributes;for(let D=0,H=N.length;D<H;D++)N[D]!==R[D]&&(n.disableVertexAttribArray(D),N[D]=0)}function M(R,N,D,H,q,V,W){W===!0?n.vertexAttribIPointer(R,N,D,q,V):n.vertexAttribPointer(R,N,D,H,q,V)}function v(R,N,D,H){x();let q=H.attributes,V=D.getAttributes(),W=N.defaultAttributeValues;for(let z in V){let L=V[z];if(L.location>=0){let O=q[z];if(O===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){let G=O.normalized,rt=O.itemSize,st=t.get(O);if(st===void 0)continue;let X=st.buffer,nt=st.type,yt=st.bytesPerElement,wt=nt===n.INT||nt===n.UNSIGNED_INT||O.gpuType===Ec;if(O.isInterleavedBufferAttribute){let St=O.data,Nt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ye=O.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let jt=0;jt<L.locationSize;jt++)g(L.location+jt,St.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let jt=0;jt<L.locationSize;jt++)m(L.location+jt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let jt=0;jt<L.locationSize;jt++)M(L.location+jt,rt/L.locationSize,nt,G,Nt*yt,(ye+rt/L.locationSize*jt)*yt,wt)}else{if(O.isInstancedBufferAttribute){for(let St=0;St<L.locationSize;St++)g(L.location+St,O.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let St=0;St<L.locationSize;St++)m(L.location+St);n.bindBuffer(n.ARRAY_BUFFER,X);for(let St=0;St<L.locationSize;St++)M(L.location+St,rt/L.locationSize,nt,G,rt*yt,rt/L.locationSize*St*yt,wt)}}else if(W!==void 0){let G=W[z];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(L.location,G);break;case 3:n.vertexAttrib3fv(L.location,G);break;case 4:n.vertexAttrib4fv(L.location,G);break;default:n.vertexAttrib1fv(L.location,G)}}}}_()}function E(){C();for(let R in i){let N=i[R];for(let D in N){let H=N[D];for(let q in H){let V=H[q];for(let W in V)h(V[W].object),delete V[W];delete H[q]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;let N=i[R.id];for(let D in N){let H=N[D];for(let q in H){let V=H[q];for(let W in V)h(V[W].object),delete V[W];delete H[q]}}delete i[R.id]}function y(R){for(let N in i){let D=i[N];for(let H in D){let q=D[H];if(q[R.id]===void 0)continue;let V=q[R.id];for(let W in V)h(V[W].object),delete V[W];delete q[R.id]}}}function S(R){for(let N in i){let D=i[N],H=R.isInstancedMesh===!0?R.id:0,q=D[H];if(q!==void 0){for(let V in q){let W=q[V];for(let z in W)h(W[z].object),delete W[z];delete q[V]}delete D[H],Object.keys(D).length===0&&delete i[N]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function A_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ui&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==li&&y!==Zn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:b}}function C_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Qn,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=h(p,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var um=256,P_=3,I_=20,Lm=256,Dm=16,L_=3,D_=new P,N_=new zt,uh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=D_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(N_));let m=new xa(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(um,oh(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===js?this._setSize(t.image.length===0?um:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fh(t,!1,!1),i=Math.log2(t)-P_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U_(),this._integrationMaterial=F_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-L_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function U_(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lm}u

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
	`)}function F_(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dm}},`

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
	`)}function O_(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I_}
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
	`)}function B_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Co||d===Po)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Ho(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Co||d===Po,x=d===Cs||d===js;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new uh(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new uh(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Co?f.mapping=Cs:d===Po&&(f.mapping=js),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function z_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&as("WebGLRenderer: "+i+" extension not supported."),s}}}function H_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?fa:ha,v=new M(Math.ceil(_/3)*6,1),E=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,C=0;S<_;S+=3){let A=y[S+0],R=y[S+1],N=y[S+2];E[C++]=A,E[C++]=R,E[C++]=R,E[C++]=N,E[C++]=N,E[C++]=A}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let C=y+0,A=y+1,R=y+2;E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=R,E[S++]=R,E[S++]=C}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function k_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V_(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),y=new to(b,v,E,u);y.type=Zn,y.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let R=m[A],N=g[A],D=_[A],H=v*E*4*A;for(let q=0;q<R.count;q++){let V=q*S;d===!0&&(s.fromBufferAttribute(R,q),b[H+V+0]=s.x,b[H+V+1]=s.y,b[H+V+2]=s.z,b[H+V+3]=0),p===!0&&(s.fromBufferAttribute(N,q),b[H+V+4]=s.x,b[H+V+5]=s.y,b[H+V+6]=s.z,b[H+V+7]=0),x===!0&&(s.fromBufferAttribute(D,q),b[H+V+8]=s.x,b[H+V+9]=s.y,b[H+V+10]=s.z,b[H+V+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new At(v,E)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function W_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var X_={[Vf]:"LINEAR_TONE_MAPPING",[Wf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[Zf]:"AGX_TONE_MAPPING",[$f]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function q_(n,t,e,i,s,r){let a=new _i(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let u=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(h,u),d=new To(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1,E=performance.now();this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),l!==null&&l.setSize(b,y);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(b,y)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,S=a.height;M.length>0&&o===null&&(o=new _i(y,S,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new _i(y,S,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Rs(y,S),r===!0&&(c.format=fs,c.type=Ar)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(y,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===hs&&M.length===0)return!1;if(_=y,y!==null){let S=y.width,C=y.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=hs,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),S=(y-E)/1e3;E=y;let C=a,A=o;for(let R=0;R<M.length;R++){let N=M[R];N.enabled!==!1&&(N.render(b,A,C,S),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},Oe.getTransfer(p)===Ze&&(u.defines.SRGB_TRANSFER="");let R=X_[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nm=new ti,Um=new Rs(1,1),Fm=new oo(1),Om=new to,Bm=new jl,zm=new ao,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function Sa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),Pn(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),Pn(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),Pn(e,t)}}function K_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,i))return;xm.set(i),n.uniformMatrix2fv(this.addr,!1,xm),Pn(e,i)}}function j_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,i))return;gm.set(i),n.uniformMatrix3fv(this.addr,!1,gm),Pn(e,i)}}function Q_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,i))return;mm.set(i),n.uniformMatrix4fv(this.addr,!1,mm),Pn(e,i)}}function tM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),Pn(e,t)}}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),Pn(e,t)}}function iM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),Pn(e,t)}}function sM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),Pn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),Pn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),Pn(e,t)}}function mh(n){return n.version===0&&(n.compareFunction=au,n.needsUpdate=!0),n}function lM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mh(Um):r=Nm,e.setTexture2D(t||r,s)}function cM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bm,s)}function hM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mh(Fm):r=zm,e.setTextureCube(t||r,s)}function fM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Om,s)}function uM(n){switch(n){case 5126:return Y_;case 35664:return Z_;case 35665:return $_;case 35666:return J_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return fM}}function dM(n,t){n.uniform1fv(this.addr,t)}function pM(n,t){let e=Sa(t,this.size,2);n.uniform2fv(this.addr,e)}function mM(n,t){let e=Sa(t,this.size,3);n.uniform3fv(this.addr,e)}function gM(n,t){let e=Sa(t,this.size,4);n.uniform4fv(this.addr,e)}function xM(n,t){let e=Sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yM(n,t){let e=Sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _M(n,t){let e=Sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function MM(n,t){n.uniform1iv(this.addr,t)}function vM(n,t){n.uniform2iv(this.addr,t)}function bM(n,t){n.uniform3iv(this.addr,t)}function SM(n,t){n.uniform4iv(this.addr,t)}function EM(n,t){n.uniform1uiv(this.addr,t)}function wM(n,t){n.uniform2uiv(this.addr,t)}function TM(n,t){n.uniform3uiv(this.addr,t)}function AM(n,t){n.uniform4uiv(this.addr,t)}function RM(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=mh(Um):a=Nm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function CM(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bm,r[a])}function PM(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mh(Fm):a=zm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function IM(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Om,r[a])}function LM(n){switch(n){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return yM;case 35676:return _M;case 5124:case 35670:return MM;case 35667:case 35671:return vM;case 35668:case 35672:return bM;case 35669:case 35673:return SM;case 5125:return EM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return IM}}var yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uM(e.type)}},_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LM(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function ym(n,t){n.seq.push(t),n.map[t.id]=t}function DM(n,t,e){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let r=mu.exec(i),a=mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ym(e,c===void 0?new yu(o,n,t):new _u(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Mu(o),ym(e,u)),e=u}}}var va=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);DM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function _m(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var NM=37297,UM=0;function FM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Mm=new we;function OM(n){Oe._getMatrix(Mm,Oe.workingColorSpace,n);let t=`mat3( ${Mm.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case ja:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+FM(n.getShaderSource(t),o)}else return r}function BM(n,t){let e=OM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zM={[Vf]:"Linear",[Wf]:"Reinhard",[Xf]:"Cineon",[qf]:"ACESFilmic",[Zf]:"AgX",[$f]:"Neutral",[Yf]:"Custom"};function HM(n,t){let e=zM[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new P;function kM(){Oe.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function VM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function WM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zo(n){return n!==""}function bm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(XM,qM)}function qM(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(n){return n.replace(YM,ZM)}function ZM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var $M={[Sr]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function JM(n){return $M[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KM={[js]:"ENVMAP_MODE_REFRACTION"};function jM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":KM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Bp]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function t2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":QM[n.combine]||"ENVMAP_BLENDING_NONE"}function e2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=JM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jM(e),u=t2(e),f=GM(e),d=VM(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(zo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(x=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Ie.tonemapping_pars_fragment:"",e.toneMapping!==hs?HM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,BM("linearToOutputTexel",e.outputColorSpace),kM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),a=vu(a),a=bm(a,e),a=Sm(a,e),o=vu(o),o=bm(o,e),o=Sm(o,e),a=Em(a),o=Em(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,M=g+m+o,v=_m(s,s.VERTEX_SHADER,_),E=_m(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(E)||"",H=R.trim(),q=N.trim(),V=D.trim(),W=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,E);else{let L=vm(s,v,"vertex"),O=vm(s,E,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+L+`
`+O)}else H!==""?ge("WebGLProgram: Program Info Log:",H):(q===""||V==="")&&(z=!1);z&&(A.diagnostics={runnable:W,programLog:H,vertexShader:{log:q,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(v),s.deleteShader(E),y=new va(s,p),S=WM(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,NM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=UM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var n2=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Su(t),e.set(t,i)),i}},Su=class{constructor(t){this.id=n2++,this.code=t,this.usedTimes=0}};function i2(n){return n===Qs||n===Uo||n===Fo}function s2(n,t,e,i,s,r){let a=new la,o=new bu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,C,A,R,N){let D=A.fog,H=R.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=t.get(y.envMap||q,V),z=f[y.type],L=i.precision;y.precision!==null&&(L=i.getMaxPrecision(y.precision),L!==y.precision&&ge("WebGLProgram.getParameters:",y.precision,"not supported, using",L,"instead."));let O=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=O!==void 0?O.length:0,rt=0;H.morphAttributes.position!==void 0&&(rt=1),H.morphAttributes.normal!==void 0&&(rt=2),H.morphAttributes.color!==void 0&&(rt=3);let st,X,nt,yt;if(z){let F=ds[z];st=F.vertexShader,X=F.fragmentShader}else{st=y.vertexShader,X=y.fragmentShader;let F=o.getVertexShaderStage(y),J=o.getFragmentShaderStage(y);o.update(y,F,J),nt=F.id,yt=J.id}let wt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Nt=R.isInstancedMesh===!0,ye=R.isBatchedMesh===!0,jt=!!y.map,Xt=!!y.matcap,ue=!!W,ft=ue&&W.isPMREMTexture===!0,Rt=!!y.aoMap,$=!!y.lightMap,at=!!y.bumpMap&&y.wireframe===!1,Z=!!y.normalMap,tt=!!y.displacementMap,it=!!y.emissiveMap,_t=!!y.metalnessMap,Dt=!!y.roughnessMap,Lt=y.anisotropy>0,B=y.clearcoat>0,fe=y.diffuseRoughness>0,ae=y.dispersion>0,ie=y.retroreflectivity>0,It=y.iridescence>0,Le=y.sheen>0,Ht=y.transmission>0,oe=Lt&&!!y.anisotropyMap,I=B&&!!y.clearcoatMap,w=B&&!!y.clearcoatNormalMap,K=B&&!!y.clearcoatRoughnessMap,Tt=fe&&!!y.diffuseRoughnessMap,mt=It&&!!y.iridescenceMap,Ft=It&&!!y.iridescenceThicknessMap,Bt=Le&&!!y.sheenColorMap,ht=Le&&!!y.sheenRoughnessMap,ut=!!y.specularMap,Ot=!!y.specularColorMap,te=!!y.specularIntensityMap,k=Ht&&!!y.transmissionMap,lt=Ht&&!!y.thicknessMap,Ct=!!y.gradientMap,Ut=!!y.alphaMap,Gt=y.alphaTest>0,qt=!!y.alphaHash,_e=!!y.extensions,Pt=hs;y.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let Ce=ft?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,U={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:st,fragmentShader:X,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:L,batching:ye,batchingColor:ye&&R._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&R.instanceColor!==null,instancingMorph:Nt&&R.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:jt,matcap:Xt,envMap:ue,envMapMode:ue&&W.mapping,envMapPMREM:ft,envMapMaxLod:ft?Ce.length-1:null,envMapSize:ft?Ce[0].width:null,aoMap:Rt,lightMap:$,bumpMap:at,normalMap:Z,displacementMap:tt,emissiveMap:it,normalMapObjectSpace:Z&&y.normalMapType===Vp,normalMapTangentSpace:Z&&y.normalMapType===Oo,packedNormalMap:Z&&y.normalMapType===Oo&&i2(y.normalMap.format),metalnessMap:_t,roughnessMap:Dt,anisotropy:Lt,anisotropyMap:oe,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:fe,diffuseRoughnessMap:Tt,dispersion:ae,retroreflection:ie,iridescence:It,iridescenceMap:mt,iridescenceThicknessMap:Ft,sheen:Le,sheenColorMap:Bt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Ot,specularIntensityMap:te,transmission:Ht,transmissionMap:k,thicknessMap:lt,gradientMap:Ct,opaque:y.transparent===!1&&y.blending===_a&&y.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Gt,alphaHash:qt,combine:y.combine,mapUv:jt&&d(y.map.channel),aoMapUv:Rt&&d(y.aoMap.channel),lightMapUv:$&&d(y.lightMap.channel),bumpMapUv:at&&d(y.bumpMap.channel),normalMapUv:Z&&d(y.normalMap.channel),displacementMapUv:tt&&d(y.displacementMap.channel),emissiveMapUv:it&&d(y.emissiveMap.channel),metalnessMapUv:_t&&d(y.metalnessMap.channel),roughnessMapUv:Dt&&d(y.roughnessMap.channel),anisotropyMapUv:oe&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(y.sheenRoughnessMap.channel),specularMapUv:ut&&d(y.specularMap.channel),specularColorMapUv:Ot&&d(y.specularColorMap.channel),specularIntensityMapUv:te&&d(y.specularIntensityMap.channel),transmissionMapUv:k&&d(y.transmissionMap.channel),thicknessMapUv:lt&&d(y.thicknessMap.channel),alphaMapUv:Ut&&d(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Lt),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(jt||Ut),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&Z===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(F=>F.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:jt&&y.map.isVideoTexture===!0&&Oe.getTransfer(y.map.colorSpace)===Ze,decodeVideoTextureEmissive:it&&y.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(y.emissiveMap.colorSpace)===Ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===ei,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:_e&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&y.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return U.vertexUv1s=l.has(1),U.vertexUv2s=l.has(2),U.vertexUv3s=l.has(3),l.clear(),U}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let S=f[y.type],C;if(S){let A=ds[S];C=am.clone(A.uniforms)}else C=y.uniforms;return C}function M(y,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new e2(n,S,y,s),c.push(C),h.set(S,C)),C}function v(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function r2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function a2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Tm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Am(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,x,m,g){let _=o(f,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||a2),i.length>1&&i.sort(d||Tm),s.length>1&&s.sort(d||Tm)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Am,n.set(i,[a])):s>=r.length?(a=new Am,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function l2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function c2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var h2=0;function f2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function u2(n){let t=new l2,e=c2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Zt,a=new Zt;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,E=0,b=0,y=0,S=0,C=0;c.sort(f2);for(let R=0,N=c.length;R<N;R++){let D=c[R],H=D.color,q=D.intensity,V=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qs?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*q,u+=H.g*q,f+=H.b*q;else if(D.isSunLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,O=e.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[p]=O,i.sunShadowMap[p]=W;let G=L.getViewportCount();for(let rt=0;rt<G;rt++)i.sunShadowMatrix[x+rt]=L.getMatrix(rt),i.sunShadowCascade[x+rt]=L._cascadeData[rt];x+=G,p++}i.sun[d]=z,d++}else if(D.isDirectionalLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,O=e.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=z,m++}else if(D.isSpotLight){let z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(H).multiplyScalar(q),z.distance=V,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,i.spot[_]=z;let L=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,L.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=L.matrix,D.castShadow){let O=e.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,i.spotShadow[_]=O,i.spotShadowMap[_]=W,y++}_++}else if(D.isRectAreaLight){let z=t.get(D);z.color.copy(H).multiplyScalar(q),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=z,M++}else if(D.isPointLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let L=D.shadow,O=e.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,O.shadowCameraNear=L.camera.near,O.shadowCameraFar=L.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=z,g++}else if(D.isHemisphereLight){let z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(q),z.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[v]=z,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=S,i.version=h2++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(v.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Rm(n){let t=new u2(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rm(n),t.set(s,[o])):r>=a.length?(o=new Rm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`,g2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],x2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Cm=new Zt,Bo=new P,gu=new P;function y2(n,t,e){let i=new oi,s=new At,r=new At,a=new Be,o=new vr,l=new cc,c={},h=e.maxTextureSize,u={[Ks]:ei,[ei]:Ks,[bn]:bn},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===_p&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=b.length;H<q;H++){let V=b[H],W=V.shadow;if(W===void 0){ge("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let z=W.getFrameExtents();s.multiply(z),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,W.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=L,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ya){if(V.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _i(s.x,s.y,{format:Qs,type:ji,minFilter:wn,magFilter:wn,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new Rs(s.x,s.y,Zn),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=ls,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn}else V.isPointLight?(W.map=new Ho(s.x),W.map.depthTexture=new oo(s.x,Ki)):(W.map=new _i(s.x,s.y),W.map.depthTexture=new Rs(s.x,s.y,Ki)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=ls,this.type===Sr?(W.map.depthTexture.compareFunction=L?ru:su,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let O=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,S);let G=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let rt=0;rt<O;rt++){let st=W.getCamera(rt);if(V.isPointLight){let X=W.camera,nt=W.matrix,yt=V.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),Bo.setFromMatrixPosition(V.matrixWorld),X.position.copy(Bo),gu.copy(X.position),gu.add(g2[rt]),X.up.copy(x2[rt]),X.lookAt(gu),X.updateMatrixWorld(),nt.makeTranslation(-Bo.x,-Bo.y,-Bo.z),Cm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Cm,X.coordinateSystem,X.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(W.map),n.clear());let X=W.getViewport(rt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=W.getFrustum(rt),v(y,S,st,V,G,this.type)}W.isPointLightShadow!==!0&&this.type===ya&&_(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,R)};function _(b,y){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new _i(s.x,s.y,{format:Qs,type:ji}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(y,null,S,d,x,null)}function M(b,y,S,C){let A=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=A.uuid,D=y.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let q=H[D];q===void 0&&(q=A.clone(),H[D]=q,y.addEventListener("dispose",E)),A=q}if(A.visible=y.visible,A.wireframe=y.wireframe,C===ya?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=S}return A}function v(b,y,S,C,A,R){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===ya)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let H=t.update(b),q=b.material;if(Array.isArray(q)){let V=H.groups;for(let W=0,z=V.length;W<z;W++){let L=V[W],O=q[L.materialIndex];if(O&&O.visible){let G=M(b,O,C,R);b.onBeforeShadow(n,b,y,S,H,G,L),n.renderBufferDirect(S,null,H,G,b,L),b.onAfterShadow(n,b,y,S,H,G,L)}}}else if(q.visible){let V=M(b,q,C,R);b.onBeforeShadow(n,b,y,S,H,V,null),n.renderBufferDirect(S,null,H,V,b,null),b.onAfterShadow(n,b,y,S,H,V,null)}}let D=b.children;for(let H=0,q=D.length;H<q;H++)v(D[H],y,S,C,A,R)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _2(n,t){function e(){let k=!1,lt=new Be,Ct=null,Ut=new Be(0,0,0,0);return{setMask:function(Gt){Ct!==Gt&&!k&&(n.colorMask(Gt,Gt,Gt,Gt),Ct=Gt)},setLocked:function(Gt){k=Gt},setClear:function(Gt,qt,_e,Pt,Ce){Ce===!0&&(Gt*=Pt,qt*=Pt,_e*=Pt),lt.set(Gt,qt,_e,Pt),Ut.equals(lt)===!1&&(n.clearColor(Gt,qt,_e,Pt),Ut.copy(lt))},reset:function(){k=!1,Ct=null,Ut.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,Ct=null,Ut=null,Gt=null;return{setReversed:function(qt){if(lt!==qt){let _e=t.get("EXT_clip_control");qt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),lt=qt;let Pt=Gt;Gt=null,this.setClear(Pt)}},getReversed:function(){return lt},setTest:function(qt){qt?St(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(qt){Ct!==qt&&!k&&(n.depthMask(qt),Ct=qt)},setFunc:function(qt){if(lt&&(qt=tm[qt]),Ut!==qt){switch(qt){case Hl:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case ia:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=qt}},setLocked:function(qt){k=qt},setClear:function(qt){Gt!==qt&&(Gt=qt,lt&&(qt=1-qt),n.clearDepth(qt))},reset:function(){k=!1,Ct=null,Ut=null,Gt=null,lt=!1}}}function s(){let k=!1,lt=null,Ct=null,Ut=null,Gt=null,qt=null,_e=null,Pt=null,Ce=null;return{setTest:function(U){k||(U?St(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(U){lt!==U&&!k&&(n.stencilMask(U),lt=U)},setFunc:function(U,F,J){(Ct!==U||Ut!==F||Gt!==J)&&(n.stencilFunc(U,F,J),Ct=U,Ut=F,Gt=J)},setOp:function(U,F,J){(qt!==U||_e!==F||Pt!==J)&&(n.stencilOp(U,F,J),qt=U,_e=F,Pt=J)},setLocked:function(U){k=U},setClear:function(U){Ce!==U&&(n.clearStencil(U),Ce=U)},reset:function(){k=!1,lt=null,Ct=null,Ut=null,Gt=null,qt=null,_e=null,Pt=null,Ce=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,E=null,b=null,y=null,S=new zt(0,0,0),C=0,A=!1,R=null,N=null,D=null,H=null,q=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),W=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),W=z>=2);let O=null,G={},rt=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),X=new Be().fromArray(rt),nt=new Be().fromArray(st);function yt(k,lt,Ct,Ut){let Gt=new Uint8Array(4),qt=n.createTexture();n.bindTexture(k,qt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<Ct;_e++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,Gt):n.texImage2D(lt+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Gt);return qt}let wt={};wt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(ia),Z(!1),tt(Bf),St(n.CULL_FACE),$(Er);function St(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Nt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ye(k,lt){return k===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===lt&&f[n.READ_FRAMEBUFFER]===lt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,lt),f[n.DRAW_FRAMEBUFFER]=lt,f[n.READ_FRAMEBUFFER]=lt,!0):f[k]===lt?!1:(n.bindFramebuffer(k,lt),f[k]=lt,!0)}function jt(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),f[k]||null}function Xt(k,lt){let Ct=p,Ut=!1;if(k){Ct=d.get(lt),Ct===void 0&&(Ct=[],d.set(lt,Ct));let Gt=k.textures;if(Ct.length!==Gt.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let qt=0,_e=Gt.length;qt<_e;qt++)Ct[qt]=n.COLOR_ATTACHMENT0+qt;Ct.length=Gt.length,Ut=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(Ct)}function ue(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ft={[wr]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};ft[Sp]=n.MIN,ft[Ep]=n.MAX;let Rt={[wp]:n.ZERO,[Tp]:n.ONE,[Ap]:n.SRC_COLOR,[kf]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Cp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[Gf]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[Op]:n.ONE_MINUS_CONSTANT_ALPHA};function $(k,lt,Ct,Ut,Gt,qt,_e,Pt,Ce,U){if(k===Er){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),k!==Mp){if(k!==g||U!==A){if((_!==wr||E!==wr)&&(n.blendEquation(n.FUNC_ADD),_=wr,E=wr),U)switch(k){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:be("WebGLState: Invalid blending: ",k);break}else switch(k){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zf:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",k);break}M=null,v=null,b=null,y=null,S.set(0,0,0),C=0,g=k,A=U}return}Gt=Gt||lt,qt=qt||Ct,_e=_e||Ut,(lt!==_||Gt!==E)&&(n.blendEquationSeparate(ft[lt],ft[Gt]),_=lt,E=Gt),(Ct!==M||Ut!==v||qt!==b||_e!==y)&&(n.blendFuncSeparate(Rt[Ct],Rt[Ut],Rt[qt],Rt[_e]),M=Ct,v=Ut,b=qt,y=_e),(Pt.equals(S)===!1||Ce!==C)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Ce),S.copy(Pt),C=Ce),g=k,A=!1}function at(k,lt){k.side===bn?Nt(n.CULL_FACE):St(n.CULL_FACE);let Ct=k.side===ei;lt&&(Ct=!Ct),Z(Ct),k.blending===_a&&k.transparent===!1?$(Er):$(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ut=k.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(k){R!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),R=k)}function tt(k){k!==xp?(St(n.CULL_FACE),k!==N&&(k===Bf?n.cullFace(n.BACK):k===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),N=k}function it(k){k!==D&&(W&&n.lineWidth(k),D=k)}function _t(k,lt,Ct){k?(St(n.POLYGON_OFFSET_FILL),(H!==lt||q!==Ct)&&(H=lt,q=Ct,a.getReversed()&&(lt=-lt,Ct=-Ct),n.polygonOffset(lt,Ct))):Nt(n.POLYGON_OFFSET_FILL)}function Dt(k){k?St(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function Lt(k){k===void 0&&(k=n.TEXTURE0+V-1),O!==k&&(n.activeTexture(k),O=k)}function B(k,lt,Ct){Ct===void 0&&(O===null?Ct=n.TEXTURE0+V-1:Ct=O);let Ut=G[Ct];Ut===void 0&&(Ut={type:void 0,texture:void 0},G[Ct]=Ut),(Ut.type!==k||Ut.texture!==lt)&&(O!==Ct&&(n.activeTexture(Ct),O=Ct),n.bindTexture(k,lt||wt[k]),Ut.type=k,Ut.texture=lt)}function fe(){let k=G[O];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(k){be("WebGLState:",k)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(k){be("WebGLState:",k)}}function It(){try{n.texSubImage2D(...arguments)}catch(k){be("WebGLState:",k)}}function Le(){try{n.texSubImage3D(...arguments)}catch(k){be("WebGLState:",k)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(k){be("WebGLState:",k)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){be("WebGLState:",k)}}function I(){try{n.texStorage2D(...arguments)}catch(k){be("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){be("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){be("WebGLState:",k)}}function Tt(){try{n.texImage3D(...arguments)}catch(k){be("WebGLState:",k)}}function mt(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function Ft(k,lt){u[k]!==lt&&(n.pixelStorei(k,lt),u[k]=lt)}function Bt(k){X.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),X.copy(k))}function ht(k){nt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),nt.copy(k))}function ut(k,lt){let Ct=c.get(lt);Ct===void 0&&(Ct=new WeakMap,c.set(lt,Ct));let Ut=Ct.get(k);Ut===void 0&&(Ut=n.getUniformBlockIndex(lt,k.name),n.uniformBlockBinding(lt,Ut,Ut),Ct.set(k,Ut))}function Ot(k,lt,Ct){let Gt=c.get(lt).get(k);l[Gt]!==Ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Gt,Ct),l[Gt]=Ct)}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,G={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,E=null,b=null,y=null,S=new zt(0,0,0),C=0,A=!1,R=null,N=null,D=null,H=null,q=null,X.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Nt,bindFramebuffer:ye,getBoundFramebuffer:jt,drawBuffers:Xt,useProgram:ue,setBlending:$,setMaterial:at,setFlipSided:Z,setCullFace:tt,setLineWidth:it,setPolygonOffset:_t,setScissorTest:Dt,activeTexture:Lt,bindTexture:B,unbindTexture:fe,compressedTexImage2D:ae,compressedTexImage3D:ie,texImage2D:K,texImage3D:Tt,pixelStorei:Ft,getParameter:mt,updateUBOMapping:ut,uniformBlockBinding:Ot,texStorage2D:I,texStorage3D:w,texSubImage2D:It,texSubImage3D:Le,compressedTexSubImage2D:Ht,compressedTexSubImage3D:oe,scissor:Bt,viewport:ht,reset:te}}function M2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Qa("canvas")}function _(I,w,K){let Tt=1,mt=oe(I);if((mt.width>K||mt.height>K)&&(Tt=K/Math.max(mt.width,mt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ft=Math.floor(Tt*mt.width),Bt=Math.floor(Tt*mt.height);f===void 0&&(f=g(Ft,Bt));let ht=w?g(Ft,Bt):f;return ht.width=Ft,ht.height=Bt,ht.getContext("2d").drawImage(I,0,0,Ft,Bt),ge("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Ft+"x"+Bt+")."),ht}else return"data"in I&&ge("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),I;return I}function M(I){return I.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,w,K,Tt,mt,Ft=!1){if(I!==null){if(n[I]!==void 0)return n[I];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Bt;Tt&&(Bt=t.get("EXT_texture_norm16"),Bt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=w;if(w===n.RED&&(K===n.FLOAT&&(ht=n.R32F),K===n.HALF_FLOAT&&(ht=n.R16F),K===n.UNSIGNED_BYTE&&(ht=n.R8),K===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.R16_EXT),K===n.SHORT&&Bt&&(ht=Bt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.R8UI),K===n.UNSIGNED_SHORT&&(ht=n.R16UI),K===n.UNSIGNED_INT&&(ht=n.R32UI),K===n.BYTE&&(ht=n.R8I),K===n.SHORT&&(ht=n.R16I),K===n.INT&&(ht=n.R32I)),w===n.RG&&(K===n.FLOAT&&(ht=n.RG32F),K===n.HALF_FLOAT&&(ht=n.RG16F),K===n.UNSIGNED_BYTE&&(ht=n.RG8),K===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RG16_EXT),K===n.SHORT&&Bt&&(ht=Bt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RG8UI),K===n.UNSIGNED_SHORT&&(ht=n.RG16UI),K===n.UNSIGNED_INT&&(ht=n.RG32UI),K===n.BYTE&&(ht=n.RG8I),K===n.SHORT&&(ht=n.RG16I),K===n.INT&&(ht=n.RG32I)),w===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),K===n.UNSIGNED_INT&&(ht=n.RGB32UI),K===n.BYTE&&(ht=n.RGB8I),K===n.SHORT&&(ht=n.RGB16I),K===n.INT&&(ht=n.RGB32I)),w===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),K===n.UNSIGNED_INT&&(ht=n.RGBA32UI),K===n.BYTE&&(ht=n.RGBA8I),K===n.SHORT&&(ht=n.RGBA16I),K===n.INT&&(ht=n.RGBA32I)),w===n.RGB&&(K===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RGB16_EXT),K===n.SHORT&&Bt&&(ht=Bt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),w===n.RGBA){let ut=Ft?ja:Oe.getTransfer(mt);K===n.FLOAT&&(ht=n.RGBA32F),K===n.HALF_FLOAT&&(ht=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ht=ut===Ze?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Bt&&(ht=Bt.RGBA16_EXT),K===n.SHORT&&Bt&&(ht=Bt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(I,w){let K;return I?w===null||w===Ki||w===Ar?K=n.DEPTH24_STENCIL8:w===Zn?K=n.DEPTH32F_STENCIL8:w===Ma&&(K=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===Ar?K=n.DEPTH_COMPONENT24:w===Zn?K=n.DEPTH_COMPONENT32F:w===Ma&&(K=n.DEPTH_COMPONENT16),K}function S(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==pn&&I.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);i.get(I).__ref=w,p.add(w),x.register(I,w,w)}function A(I){let w=i.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function R(I){D(I.target)}function N(I){H(I.target)}function D(I){I.removeEventListener("dispose",R),A(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function H(I){I.removeEventListener("dispose",N),A(I),z(I)}function q(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?H(w):D(w))}p.clear(),u.clear()}function V(I){let w=i.get(I);if(w.__webglInit===void 0)return;let K=I.source,Tt=d.get(K);if(Tt){let mt=Tt[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&W(I),Object.keys(Tt).length===0&&d.delete(K)}i.remove(I)}function W(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let K=I.source,Tt=d.get(K);delete Tt[w.__cacheKey],a.memory.textures--}function z(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&D(K),I.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(w.__webglFramebuffer[mt]))for(let Ft=0;Ft<w.__webglFramebuffer[mt].length;Ft++)n.deleteFramebuffer(w.__webglFramebuffer[mt][Ft]);else n.deleteFramebuffer(w.__webglFramebuffer[mt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let mt=0;mt<w.__webglFramebuffer.length;mt++)n.deleteFramebuffer(w.__webglFramebuffer[mt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let mt=0;mt<w.__webglColorRenderbuffer.length;mt++)w.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[mt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Tt=I.textures;for(let mt=0,Ft=Tt.length;mt<Ft;mt++){let Bt=i.get(Tt[mt]);Bt.__webglTexture&&(n.deleteTexture(Bt.__webglTexture),a.memory.textures--),i.remove(Tt[mt])}i.remove(I)}let L=0;function O(){L=0}function G(){return L}function rt(I){L=I}function st(){let I=L;return I>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function nt(I,w){let K=i.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Tt=I.image;if(Tt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,I,w);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function yt(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){$(K,I,w);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function wt(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){$(K,I,w);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function St(I,w){let K=i.get(I);if(I.version>0&&K.__version!==I.version){at(K,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}let Nt={[sa]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ye={[pn]:n.NEAREST,[Sc]:n.NEAREST_MIPMAP_NEAREST,[Kf]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[kp]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},jt={[Xp]:n.NEVER,[au]:n.ALWAYS,[qp]:n.LESS,[su]:n.LEQUAL,[Yp]:n.EQUAL,[ru]:n.GEQUAL,[Zp]:n.GREATER,[$p]:n.NOTEQUAL};function Xt(I,w){let K=w.magFilter,Tt=w.minFilter;if(w.type===Zn&&w.format!==ls&&w.format!==fs&&t.has("OES_texture_float_linear")===!1&&((K!==pn||Tt!==pn&&Tt!==Sc)&&as("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=pn,Tt=Tt!==pn&&Tt!==wn&&w.mipmaps.length>0?Sc:pn),n.texParameteri(I,n.TEXTURE_WRAP_S,Nt[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Nt[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Nt[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ye[K]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ye[Tt]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,jt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Kf&&w.minFilter!==Tr||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ue(I,w){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",R),C(w));let Tt=w.source,mt=d.get(Tt);mt===void 0&&(mt={},d.set(Tt,mt));let Ft=X(w);if(Ft!==I.__cacheKey){mt[Ft]===void 0&&(mt[Ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),mt[Ft].usedTimes++;let Bt=mt[I.__cacheKey];Bt!==void 0&&(mt[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&W(w)),I.__cacheKey=Ft,I.__webglTexture=mt[Ft].texture}return K}function ft(I,w,K){return Math.floor(Math.floor(I/K)/w)}function Rt(I,w,K,Tt){let Ft=I.updateRanges;if(Ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,K,Tt,w.data);else{Ft.sort((te,k)=>te.start-k.start);let Bt=0;for(let te=1;te<Ft.length;te++){let k=Ft[Bt],lt=Ft[te],Ct=k.start+k.count,Ut=ft(lt.start,w.width,4),Gt=ft(k.start,w.width,4);lt.start<=Ct+1&&Ut===Gt&&ft(lt.start+lt.count-1,w.width,4)===Ut?k.count=Math.max(k.count,lt.start+lt.count-k.start):(++Bt,Ft[Bt]=lt)}Ft.length=Bt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let te=0,k=Ft.length;te<k;te++){let lt=Ft[te],Ct=Math.floor(lt.start/4),Ut=Math.ceil(lt.count/4),Gt=Ct%w.width,qt=Math.floor(Ct/w.width),_e=Ut,Pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,Gt,qt,_e,Pt,K,Tt,w.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function $(I,w,K){let Tt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Tt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Tt=n.TEXTURE_3D);let mt=ue(I,w),Ft=w.source;e.bindTexture(Tt,I.__webglTexture,n.TEXTURE0+K);let Bt=i.get(Ft);if(Ft.version!==Bt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Pt=Oe.getPrimaries(Oe.workingColorSpace),Ce=w.colorSpace===Ps?null:Oe.getPrimaries(w.colorSpace),U=w.colorSpace===Ps||Pt===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=_(w.image,!1,s.maxTextureSize);ut=Ht(w,ut);let Ot=r.convert(w.format,w.colorSpace),te=r.convert(w.type),k=b(w.internalFormat,Ot,te,w.normalized,w.colorSpace,w.isVideoTexture);Xt(Tt,w);let lt,Ct=w.mipmaps,Ut=w.isVideoTexture!==!0,Gt=Bt.__version===void 0||mt===!0,qt=Ft.dataReady,_e=S(w,ut);if(w.isDepthTexture)k=y(w.format===fs,w.type),Gt&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,k,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,k,ut.width,ut.height,0,Ot,te,null));else if(w.isDataTexture)if(Ct.length>0){Ut&&Gt&&e.texStorage2D(n.TEXTURE_2D,_e,k,Ct[0].width,Ct[0].height);for(let Pt=0,Ce=Ct.length;Pt<Ce;Pt++)lt=Ct[Pt],Ut?qt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,lt.width,lt.height,Ot,te,lt.data):e.texImage2D(n.TEXTURE_2D,Pt,k,lt.width,lt.height,0,Ot,te,lt.data);w.generateMipmaps=!1}else Ut?(Gt&&e.texStorage2D(n.TEXTURE_2D,_e,k,ut.width,ut.height),qt&&Rt(w,ut,Ot,te)):e.texImage2D(n.TEXTURE_2D,0,k,ut.width,ut.height,0,Ot,te,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,k,Ct[0].width,Ct[0].height,ut.depth);for(let Pt=0,Ce=Ct.length;Pt<Ce;Pt++)if(lt=Ct[Pt],w.format!==Ui)if(Ot!==null)if(Ut){if(qt)if(w.layerUpdates.size>0){let U=pu(lt.width,lt.height,w.format,w.type);for(let F of w.layerUpdates){let J=lt.data.subarray(F*U/lt.data.BYTES_PER_ELEMENT,(F+1)*U/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,F,lt.width,lt.height,1,Ot,J)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,lt.width,lt.height,ut.depth,Ot,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,k,lt.width,lt.height,ut.depth,0,lt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,lt.width,lt.height,ut.depth,Ot,te,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,k,lt.width,lt.height,ut.depth,0,Ot,te,lt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ut&&Gt&&e.texStorage2D(n.TEXTURE_2D,_e,k,Ct[0].width,Ct[0].height);for(let Pt=0,Ce=Ct.length;Pt<Ce;Pt++)lt=Ct[Pt],w.format!==Ui?Ot!==null?Ut?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,lt.width,lt.height,Ot,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,k,lt.width,lt.height,0,lt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?qt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,lt.width,lt.height,Ot,te,lt.data):e.texImage2D(n.TEXTURE_2D,Pt,k,lt.width,lt.height,0,Ot,te,lt.data)}else if(w.isDataArrayTexture)if(Ut){if(Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,k,ut.width,ut.height,ut.depth),qt)if(w.layerUpdates.size>0){let Pt=pu(ut.width,ut.height,w.format,w.type);for(let Ce of w.layerUpdates){let U=ut.data.subarray(Ce*Pt/ut.data.BYTES_PER_ELEMENT,(Ce+1)*Pt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,ut.width,ut.height,1,Ot,te,U)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ot,te,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ut.width,ut.height,ut.depth,0,Ot,te,ut.data);else if(w.isData3DTexture)Ut?(Gt&&e.texStorage3D(n.TEXTURE_3D,_e,k,ut.width,ut.height,ut.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ot,te,ut.data)):e.texImage3D(n.TEXTURE_3D,0,k,ut.width,ut.height,ut.depth,0,Ot,te,ut.data);else if(w.isFramebufferTexture){if(Gt)if(Ut)e.texStorage2D(n.TEXTURE_2D,_e,k,ut.width,ut.height);else{let Pt=ut.width,Ce=ut.height;for(let U=0;U<_e;U++)e.texImage2D(n.TEXTURE_2D,U,k,Pt,Ce,0,Ot,te,null),Pt>>=1,Ce>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Pt=n.canvas;if(Pt.getAttribute("content")!=="drawable"&&Pt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Pt){Pt.appendChild(ut),u.add(w),Pt.onpaint=J=>{let ot=J.changedElements;for(let xt of u)ot.includes(xt.image)&&(xt.needsUpdate=!0)},Pt.requestPaint();return}let Ce;try{Ce=Pt.getElementImageDefaultSize(ut)}catch(J){if(J.name!=="InvalidStateError")throw J;Pt.requestPaint();return}let U=Math.ceil(Ce.width),F=Math.ceil(Ce.height);if(U===0||F===0)return;(Gt||I.__width!==U||I.__height!==F)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,U,F,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=U,I.__height=F),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ut,{width:U,height:F}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Ut&&Gt){let Pt=oe(Ct[0]);e.texStorage2D(n.TEXTURE_2D,_e,k,Pt.width,Pt.height)}for(let Pt=0,Ce=Ct.length;Pt<Ce;Pt++)lt=Ct[Pt],Ut?qt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Ot,te,lt):e.texImage2D(n.TEXTURE_2D,Pt,k,Ot,te,lt);w.generateMipmaps=!1}else if(Ut){if(Gt){let Pt=oe(ut);e.texStorage2D(n.TEXTURE_2D,_e,k,Pt.width,Pt.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,te,ut)}else e.texImage2D(n.TEXTURE_2D,0,k,Ot,te,ut);M(w)&&w.mipmapsAutoUpdate===!0&&v(Tt),Bt.__version=Ft.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function at(I,w,K){if(w.image.length!==6)return;let Tt=ue(I,w),mt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let Ft=i.get(mt);if(mt.version!==Ft.__version||Tt===!0){e.activeTexture(n.TEXTURE0+K);let Bt=Oe.getPrimaries(Oe.workingColorSpace),ht=w.colorSpace===Ps?null:Oe.getPrimaries(w.colorSpace),ut=w.colorSpace===Ps||Bt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,te=w.image[0]&&w.image[0].isDataTexture,k=[];for(let F=0;F<6;F++)!Ot&&!te?k[F]=_(w.image[F],!0,s.maxCubemapSize):k[F]=te?w.image[F].image:w.image[F],k[F]=Ht(w,k[F]);let lt=k[0],Ct=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),Gt=b(w.internalFormat,Ct,Ut,w.normalized,w.colorSpace),qt=w.isVideoTexture!==!0,_e=Ft.__version===void 0||Tt===!0,Pt=mt.dataReady,Ce=S(w,lt);Xt(n.TEXTURE_CUBE_MAP,w);let U;if(w.isDepthTexture){if(Gt=y(w.format===fs,w.type),_e)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Gt,lt.width,lt.height);else for(let F=0;F<6;F++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Gt,lt.width,lt.height,0,Ct,Ut,null)}else if(Ot){qt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Gt,lt.width,lt.height);for(let F=0;F<6;F++){U=k[F].mipmaps;for(let J=0;J<U.length;J++){let ot=U[J];w.format!==Ui?Ct!==null?qt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J,Gt,ot.width,ot.height,0,ot.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J,0,0,ot.width,ot.height,Ct,Ut,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J,Gt,ot.width,ot.height,0,Ct,Ut,ot.data)}}}else{if(U=w.mipmaps,qt&&_e){U.length>0&&Ce++;let F=oe(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Gt,F.width,F.height)}for(let F=0;F<6;F++)if(te){qt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,k[F].width,k[F].height,Ct,Ut,k[F].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Gt,k[F].width,k[F].height,0,Ct,Ut,k[F].data);for(let J=0;J<U.length;J++){let xt=U[J].image[F].image;qt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J+1,0,0,xt.width,xt.height,Ct,Ut,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J+1,Gt,xt.width,xt.height,0,Ct,Ut,xt.data)}}else{qt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Ct,Ut,k[F]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Gt,Ct,Ut,k[F]);for(let J=0;J<U.length;J++){let ot=U[J];qt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J+1,0,0,Ct,Ut,ot.image[F]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,J+1,Gt,Ct,Ut,ot.image[F])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ft.__version=mt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Z(I,w,K,Tt,mt,Ft){let Bt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),ut=b(K.internalFormat,Bt,ht,K.normalized,K.colorSpace),Ot=i.get(w),te=i.get(K);if(te.__renderTarget=w,!Ot.__hasExternalTextures){let k=Math.max(1,w.width>>Ft),lt=Math.max(1,w.height>>Ft);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Ft,ut,k,lt,w.depth,0,Bt,ht,null):e.texImage2D(mt,Ft,ut,k,lt,0,Bt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,mt,te.__webglTexture,0,ie(w)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Tt,mt,te.__webglTexture,Ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(I,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Tt=w.depthTexture,mt=Tt&&Tt.isDepthTexture?Tt.type:null,Ft=y(w.stencilBuffer,mt),Bt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(w),Ft,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(w),Ft,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,I)}else{let Tt=w.textures;for(let mt=0;mt<Tt.length;mt++){let Ft=Tt[mt],Bt=r.convert(Ft.format,Ft.colorSpace),ht=r.convert(Ft.type),ut=b(Ft.internalFormat,Bt,ht,Ft.normalized,Ft.colorSpace);It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(w),ut,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(w),ut,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ut,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(I,w,K){let Tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(w.depthTexture);mt.__renderTarget=w;let Ft=Tt?w.depthTexture.image[0]:w.depthTexture.image;(!mt.__webglTexture||Ft.width!==w.width||Ft.height!==w.height)&&(Ft.width=w.width,Ft.height=w.height,w.depthTexture.needsUpdate=!0),Tt?St(w.depthTexture,0):nt(w.depthTexture,0);let Bt=mt.__webglTexture,ht=ie(w),ut=Tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ot=w.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ls)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ot,ut,Bt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Ot,ut,Bt,0);else if(w.depthTexture.format===fs)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ot,ut,Bt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Ot,ut,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(I){let w=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Tt){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Tt.removeEventListener("dispose",mt)};Tt.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=Tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let Tt=0;Tt<6;Tt++)it(w.__webglFramebuffer[Tt],I,Tt);else I.texture.mipmaps.length>0?it(w.__webglFramebuffer[0],I,0):it(w.__webglFramebuffer,I,0);else if(K){w.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Tt]),w.__webglDepthbuffer[Tt]===void 0)w.__webglDepthbuffer[Tt]=n.createRenderbuffer(),tt(w.__webglDepthbuffer[Tt],I,!1);else{let mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=w.__webglDepthbuffer[Tt];n.bindRenderbuffer(n.RENDERBUFFER,Ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),tt(w.__webglDepthbuffer,I,!1);else{let mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(I,w,K){let Tt=i.get(I);w!==void 0&&Z(Tt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&_t(I)}function Lt(I){let w=I.texture,K=i.get(I),Tt=i.get(w);I.addEventListener("dispose",N),C(I);let mt=I.textures,Ft=I.isWebGLCubeRenderTarget===!0,Bt=mt.length>1;if(Bt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture()),Tt.__version=w.version,a.memory.textures++),Ft){K.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps.length>0){K.__webglFramebuffer[ht]=[];for(let ut=0;ut<w.mipmaps.length;ut++)K.__webglFramebuffer[ht][ut]=n.createFramebuffer()}else K.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)K.__webglFramebuffer[ht]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let ht=0,ut=mt.length;ht<ut;ht++){let Ot=i.get(mt[ht]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&It(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let ut=mt[ht];K.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ht]);let Ot=r.convert(ut.format,ut.colorSpace),te=r.convert(ut.type),k=b(ut.internalFormat,Ot,te,ut.normalized,ut.colorSpace,I.isXRRenderTarget===!0),lt=ie(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,k,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,K.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(n.TEXTURE_CUBE_MAP,Tt.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)Z(K.__webglFramebuffer[ht][ut],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Z(K.__webglFramebuffer[ht],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);M(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let ht=0,ut=mt.length;ht<ut;ht++){let Ot=mt[ht],te=i.get(Ot),k=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,te.__webglTexture),Xt(k,Ot),Z(K.__webglFramebuffer,I,Ot,n.COLOR_ATTACHMENT0+ht,k,0),M(Ot)&&v(k)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Tt.__webglTexture),Xt(ht,w),w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)Z(K.__webglFramebuffer[ut],I,w,n.COLOR_ATTACHMENT0,ht,ut);else Z(K.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ht,0);M(w)?v(ht):w.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&_t(I)}function B(I){let w=I.textures;for(let K=0,Tt=w.length;K<Tt;K++){let mt=w[K];if(M(mt)&&mt.mipmapsAutoUpdate===!0){let Ft=E(I),Bt=i.get(mt).__webglTexture;e.bindTexture(Ft,Bt),v(Ft),e.unbindTexture()}}}let fe=[];function ae(I){if(I.samples>0){if(It(I)===!1){let w=I.textures,K=I.width,Tt=I.height,mt=n.COLOR_BUFFER_BIT,Ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(I),ht=w.length>1;if(ht)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);let te=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,K,Tt,0,0,K,Tt,mt,n.NEAREST),l===!0&&(fe.length=0,fe.push(n.COLOR_ATTACHMENT0+Ot),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&fe.push(Ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);let te=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ie(I){return Math.min(s.maxSamples,I.samples)}function It(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ht(I,w){let K=I.colorSpace,Tt=I.format,mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Ka&&K!==Ps&&(Oe.getTransfer(K)===Ze?(Tt!==Ui||mt!==li)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",K)),w}function oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=O,this.getTextureUnits=G,this.setTextureUnits=rt,this.setTexture2D=nt,this.setTexture2DArray=yt,this.setTexture3D=wt,this.setTextureCube=St,this.rebindTextures=Dt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=It,this.dispose=q}function v2(n,t){function e(i,s=Ps){let r,a=Oe.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Ui)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Cc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Io||i===Lo||i===Do||i===No)if(a===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ic||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Uo||i===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Fc)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uo)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===Fo||i===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var b2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S2=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:b2,fragmentShader:S2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bt(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Eu,g={},_=e.getContextAttributes(),M=null,v=null,E=[],b=[],y=new At,S=null,C=null,A=new Nn;A.viewport=new Be;let R=new Nn;R.viewport=new Be;let N=[A,R],D=new vc,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=E[X];return nt===void 0&&(nt=new ca,E[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=E[X];return nt===void 0&&(nt=new ca,E[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=E[X];return nt===void 0&&(nt=new ca,E[X]=nt),nt.getHandSpace()};function V(X){let nt=b.indexOf(X.inputSource);if(nt===-1)return;let yt=E[nt];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",z);for(let X=0;X<E.length;X++){let nt=b[X];nt!==null&&(b[X]=null,E[X].disconnect(nt))}H=null,q=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,wt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?fs:ls,wt=_.stencil?Ar:Ki);let Nt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new _i(f.textureWidth,f.textureHeight,{format:Ui,type:li,depthTexture:new Rs(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _i(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(X){for(let nt=0;nt<X.removed.length;nt++){let yt=X.removed[nt],wt=b.indexOf(yt);wt>=0&&(b[wt]=null,E[wt].disconnect(yt))}for(let nt=0;nt<X.added.length;nt++){let yt=X.added[nt],wt=b.indexOf(yt);if(wt===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=b.length){b.push(yt),wt=Nt;break}else if(b[Nt]===null){b[Nt]=yt,wt=Nt;break}if(wt===-1)break}let St=E[wt];St&&St.connect(yt)}}function L(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,yt=X.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),D.near=R.near=A.near=nt,D.far=R.far=A.far=yt,(H!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,q=D.far),D.layers.mask=X.layers.mask|6,A.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let wt=X.parent,St=D.cameras;L(D,wt);for(let Nt=0;Nt<St.length;Nt++)L(St[Nt],wt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),O(X,D,wt)};function O(X,nt,yt){yt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$l*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let G=null;function rt(X,nt){if(h=nt.getViewerPose(c||a),p=nt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let wt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let jt=0;jt<yt.length;jt++){let Xt=yt[jt],ue=null;if(d!==null)ue=d.getViewport(Xt);else{let Rt=u.getViewSubImage(f,Xt);ue=Rt.viewport,jt===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let ft=N[jt];ft===void 0&&(ft=new Nn,ft.layers.enable(jt),ft.viewport=new Be,N[jt]=ft),ft.matrix.fromArray(Xt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Xt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ue.x,ue.y,ue.width,ue.height),jt===0&&(D.matrix.copy(ft.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(ft)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let jt=u.getDepthInformation(yt[0]);jt&&jt.isValid&&jt.texture&&m.init(jt,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let jt=0;jt<yt.length;jt++){let Xt=yt[jt].camera;if(Xt){let ue=g[Xt];ue||(ue=new lo,g[Xt]=ue);let ft=u.getCameraImage(Xt);ue.sourceTexture=ft}}}}for(let yt=0;yt<E.length;yt++){let wt=b[yt],St=E[yt];wt!==null&&St!==void 0&&St.update(wt,nt,c||a)}G&&G(X,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let st=new Pm;st.setAnimationLoop(rt),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},E2=new Zt,Hm=new we;Hm.set(-1,0,0,0,1,0,0,0,1);function w2(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,fu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ei&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ei&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T2(n,t,e,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),v=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,y=v.length;b<y;b++){let S=v[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,E);else h(S,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,E){if(f(_,M,v,E)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){let A=y[C],R=x(A,!0);u(A,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,E){let b=_.value,y=M+"_"+v;if(Array.isArray(b)){E[y]===void 0&&(E[y]=[]);let S=E[y],C=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(C=!0);return C}return d(b,E,y)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let E=M[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,E=16;for(let y=0,S=M.length;y<S;y++){let C=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,R=C.length;A<R;A++){let N=C[A],D=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(M[y])||Array.isArray(N.value),q=v;for(let W=0,z=D.length;W<z;W++){let L=D[W],O=x(L,H),G=v%E,rt=G%O.boundary,st=G+rt;v+=rt,st!==0&&E-st<O.storage&&(v+=E-st),W===0&&(q=v),v+=O.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((v-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}let b=v%E;return b>0&&(v+=E-b),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var A2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function R2(){return us===null&&(us=new Ji(A2,16,16,Qs,ji),us.name="DFG_LUT",us.minFilter=wn,us.magFilter=wn,us.wrapS=rs,us.wrapT=rs,us.generateMipmaps=!1,us.needsUpdate=!0),us}var dh=class{constructor(t={}){let{canvas:e=Kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Pc,Cc,Rc]),g=new Set([li,Ki,Ma,Ar,wc,Tc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,y=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,N=null,D=null,H=null,q=null;this._outputColorSpace=Ke;let V=0,W=0,z=null,L=-1,O=null,G=new Be,rt=new Be,st=null,X=new zt(0),nt=0,yt=e.width,wt=e.height,St=1,Nt=null,ye=null,jt=new Be(0,0,yt,wt),Xt=new Be(0,0,yt,wt),ue=!1,ft=new oi,Rt=new Ql,$=!1,at=!1,Z=new Zt,tt=new P,it=new Be,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Lt(){return z===null?St:1}let B=i;function fe(T,Y){return e.getContext(T,Y)}let ae,ie,It,Le,Ht,oe,I,w,K,Tt,mt,Ft,Bt,ht,ut,Ot,te,k,lt,Ct,Ut,Gt,qt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",F,!1),B===null){let Y="webgl2";if(B=fe(Y,T),B===null)throw fe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(T){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",F,!1),be("WebGLRenderer: "+T.message),T}function _e(){ae=new z_(B),ae.init(),Ut=new v2(B,ae),ie=new R_(B,ae,t,Ut),It=new _2(B,ae),ie.reversedDepthBuffer&&f&&It.buffers.depth.setReversed(!0),D=B.createFramebuffer(),H=B.createFramebuffer(),q=B.createFramebuffer(),Le=new G_(B),Ht=new r2,oe=new M2(B,ae,It,Ht,ie,Ut,Le),I=new B_(A),w=new k1(B),Gt=new T_(B,w),K=new H_(B,w,Le,Gt),Tt=new W_(B,K,w,Gt,Le),k=new V_(B,ie,oe),ut=new C_(Ht),mt=new s2(A,I,ae,ie,Gt,ut),Ft=new w2(A,Ht),Bt=new o2,ht=new d2(ae),te=new w_(A,I,It,Tt,p,l),Ot=new y2(A,Tt,ie),qt=new T2(B,Le,ie,It),lt=new A_(B,ae,Le),Ct=new k_(B,ae,Le),Le.programs=mt.programs,A.capabilities=ie,A.extensions=ae,A.properties=Ht,A.renderLists=Bt,A.shadowMap=Ot,A.state=It,A.info=Le}x!==li&&(C=new q_(x,e.width,e.height,o,s,r));let Pt=new wu(A,B);this.xr=Pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(T){T===void 0||T===St||(St=T,this.setSize(yt,wt,!1))},this.getSize=function(T){return T.set(yt,wt)},this.setSize=function(T,Y,et=!0){if(Pt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,wt=Y,e.width=Math.floor(T*St),e.height=Math.floor(Y*St),et===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(yt*St,wt*St).floor()},this.setDrawingBufferSize=function(T,Y,et){yt=T,wt=Y,St=et,e.width=Math.floor(T*et),e.height=Math.floor(Y*et),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.setEffects=function(T){if(x===li){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Y=0;Y<T.length;Y++)if(T[Y].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(jt)},this.setViewport=function(T,Y,et,j){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,Y,et,j),It.viewport(G.copy(jt).multiplyScalar(Lt()).round())},this.getScissor=function(T){return T.copy(Xt)},this.setScissor=function(T,Y,et,j){T.isVector4?Xt.set(T.x,T.y,T.z,T.w):Xt.set(T,Y,et,j),It.scissor(rt.copy(Xt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){It.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,et=!0){let j=0;if(T){let Q=!1;if(z!==null){let Vt=z.texture.format;Q=m.has(Vt)}if(Q){let Vt=z.texture.type,se=g.has(Vt),Wt=te.getClearColor(),Kt=te.getClearAlpha(),pe=Wt.r,Ee=Wt.g,Fe=Wt.b;se?(_[0]=pe,_[1]=Ee,_[2]=Fe,_[3]=Kt,B.clearBufferuiv(B.COLOR,0,_)):(M[0]=pe,M[1]=Ee,M[2]=Fe,M[3]=Kt,B.clearBufferiv(B.COLOR,0,M))}else j|=B.COLOR_BUFFER_BIT}Y&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",F,!1),C!==null&&C.dispose(),te.dispose(),Bt.dispose(),ht.dispose(),oe.dispose(),Ht.dispose(),I.dispose(),Tt.dispose(),K.dispose(),Gt.dispose(),qt.dispose(),mt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",ve),Pt.removeEventListener("sessionend",Ye),nn.stop()};function Ce(T){T.preventDefault(),lu("WebGLRenderer: Context Lost."),R=!0}function U(){lu("WebGLRenderer: Context Restored."),R=!1;let T=Le.autoReset,Y=Ot.enabled,et=Ot.autoUpdate,j=Ot.needsUpdate,Q=Ot.type;_e(),Le.autoReset=T,Ot.enabled=Y,Ot.autoUpdate=et,Ot.needsUpdate=j,Ot.type=Q}function F(T){be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let Y=T.target;Y.removeEventListener("dispose",J),ot(Y)}function ot(T){xt(T),Ht.remove(T)}function xt(T){let Y=Ht.get(T).programs;Y!==void 0&&(Y.forEach(function(et){mt.releaseProgram(et)}),(T.isShaderMaterial||T.isNodeMaterial)&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,et,j,Q,Vt){Y===null&&(Y=_t);let se=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Wt=Mn(T,Y,et,j,Q);It.setMaterial(j,se);let Kt=et.index,pe=1;if(j.wireframe===!0){if(Kt=K.getWireframeAttribute(et),Kt===void 0)return;pe=2}let Ee=et.drawRange,Fe=et.attributes.position,le=Ee.start*pe,De=(Ee.start+Ee.count)*pe;Vt!==null&&(le=Math.max(le,Vt.start*pe),De=Math.min(De,(Vt.start+Vt.count)*pe)),Kt!==null?(le=Math.max(le,0),De=Math.min(De,Kt.count)):Fe!=null&&(le=Math.max(le,0),De=Math.min(De,Fe.count));let mn=De-le;if(mn<0||mn===1/0)return;Gt.setup(Q,j,Wt,et,Kt);let Qe,Je=lt;if(Kt!==null&&(Qe=w.get(Kt),Je=Ct,Je.setIndex(Qe)),Q.isMesh)j.wireframe===!0?(It.setLineWidth(j.wireframeLinewidth*Lt()),Je.setMode(B.LINES)):Je.setMode(B.TRIANGLES);else if(Q.isLine){let Wn=j.linewidth;Wn===void 0&&(Wn=1),It.setLineWidth(Wn*Lt()),Q.isLineSegments?Je.setMode(B.LINES):Q.isLineLoop?Je.setMode(B.LINE_LOOP):Je.setMode(B.LINE_STRIP)}else Q.isPoints?Je.setMode(B.POINTS):Q.isSprite&&Je.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Je.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Wn=Q._multiDrawStarts,re=Q._multiDrawCounts,jn=Q._multiDrawCount,Xe=Kt?w.get(Kt).bytesPerElement:1,fr=Ht.get(j).currentProgram.getUniforms();for(let Xn=0;Xn<jn;Xn++)fr.setValue(B,"_gl_DrawID",Xn),Je.render(Wn[Xn]/Xe,re[Xn])}else if(Q.isInstancedMesh)Je.renderInstances(le,mn,Q.count);else if(et.isInstancedBufferGeometry){let Wn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,re=Math.min(et.instanceCount,Wn);Je.renderInstances(le,mn,re)}else Je.render(le,mn)};function vt(T,Y,et,j){N!==null&&T.isNodeMaterial&&N.setObject(j,T),$===!0&&ut.setState(T,et,!1),T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=ei,T.needsUpdate=!0,Jt(T,Y,j),T.side=Ks,T.needsUpdate=!0,Jt(T,Y,j),T.side=bn):Jt(T,Y,j)}this.compile=function(T,Y,et=null){et===null&&(et=T),N!==null&&N.renderStart(T,Y,et),b=ht.get(et),b.init(Y),S.push(b),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==et&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),at=this.localClippingEnabled,$=ut.init(this.clippingPlanes,at),$===!0&&ut.setGlobalState(this.clippingPlanes,Y),N!==null&&Ot.render(b.state.shadowsArray,et,Y);let j=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Vt=Q.material;if(Vt)if(Array.isArray(Vt))for(let se=0;se<Vt.length;se++){let Wt=Vt[se];vt(Wt,et,Y,Q),j.add(Wt)}else vt(Vt,et,Y,Q),j.add(Vt)}),b=S.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(T,Y,et=null){let j=this.compile(T,Y,et);return new Promise(Q=>{function Vt(){if(j.forEach(function(se){let Kt=Ht.get(se).currentProgram;(Kt===void 0||Kt.isReady())&&j.delete(se)}),j.size===0){Q(T);return}setTimeout(Vt,10)}ae.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Qt=null;function Me(T){Qt&&Qt(T)}function ve(){nn.stop()}function Ye(){nn.start()}let nn=new Pm;nn.setAnimationLoop(Me),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(T){Qt=T,Pt.setAnimationLoop(T),T===null?nn.stop():nn.start()},Pt.addEventListener("sessionstart",ve),Pt.addEventListener("sessionend",Ye),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(T,Y);let et=Pt.enabled===!0&&Pt.isPresenting===!0,j=C!==null&&(z===null||et)&&C.begin(A,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(Y),Y=Pt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,Y,z),b=ht.get(T,S.length),b.init(Y),b.state.textureUnits=oe.getTextureUnits(),S.push(b),Z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Rt.setFromArrayCamera(Y):ft.setFromProjectionMatrix(Z,Ni,Y.reversedDepth),at=this.localClippingEnabled,$=ut.init(this.clippingPlanes,at),E=Bt.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let se=A.xr.getDepthSensingMesh();se!==null&&yn(se,Y,-1/0,A.sortObjects)}yn(T,Y,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Nt,ye),Dt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Dt&&te.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),$===!0&&ut.beginShadows();let Q=b.state.shadowsArray;if(Ot.render(Q,T,Y),$===!0&&ut.endShadows(),(j&&C.hasRenderPass())===!1){let se=E.opaque,Wt=E.transmissive;if(b.setupLights(),Y.isArrayCamera){let Kt=Y.cameras;if(Wt.length>0)for(let pe=0,Ee=Kt.length;pe<Ee;pe++){let Fe=Kt[pe];Ii(se,Wt,T,Fe)}Dt&&te.render(T);for(let pe=0,Ee=Kt.length;pe<Ee;pe++){let Fe=Kt[pe];Ln(E,T,Fe,Fe.viewport)}}else Wt.length>0&&Ii(se,Wt,T,Y),Dt&&te.render(T),Ln(E,T,Y)}z!==null&&W===0&&(oe.updateMultisampleRenderTarget(z),oe.updateRenderTargetMipmap(z)),j&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,Y),Gt.resetDefaultState(),L=-1,O=null,S.pop(),S.length>0?(b=S[S.length-1],oe.setTextureUnits(b.state.textureUnits),$===!0&&ut.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,N!==null&&N.renderEnd()};function yn(T,Y,et,j){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let se=Y.isArrayCamera?Rt:ft;if(!T.frustumCulled||T.intersectsFrustum(se)){j&&it.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);let Wt=Tt.update(T),Kt=T.material;Kt.visible&&E.push(T,Wt,Kt,et,it.z,null,Y)}}else if(T.isMesh||T.isLine||T.isPoints){let se=Y.isArrayCamera?Rt:ft;if(!T.frustumCulled||T.intersectsFrustum(se)){let Wt=Tt.update(T),Kt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),it.copy(T.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),it.copy(Wt.boundingSphere.center)),it.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(Kt)){let pe=Wt.groups;for(let Ee=0,Fe=pe.length;Ee<Fe;Ee++){let le=pe[Ee],De=Kt[le.materialIndex];De&&De.visible&&E.push(T,Wt,De,et,it.z,le,Y)}}else Kt.visible&&E.push(T,Wt,Kt,et,it.z,null,Y)}}}let Vt=T.children;for(let se=0,Wt=Vt.length;se<Wt;se++)yn(Vt[se],Y,et,j)}function Ln(T,Y,et,j){let{opaque:Q,transmissive:Vt,transparent:se}=T;b.setupLightsView(et),$===!0&&ut.setGlobalState(A.clippingPlanes,et),j&&It.viewport(G.copy(j)),Q.length>0&&cr(Q,Y,et),Vt.length>0&&cr(Vt,Y,et),se.length>0&&cr(se,Y,et),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ii(T,Y,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let le=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new _i(1,1,{generateMipmaps:!0,type:le?ji:li,minFilter:Tr,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Vt=b.state.transmissionRenderTarget[j.id],se=j.viewport||G;Vt.setSize(se.z*A.transmissionResolutionScale,se.w*A.transmissionResolutionScale);let Wt=A.getRenderTarget(),Kt=A.getActiveCubeFace(),pe=A.getActiveMipmapLevel();A.setRenderTarget(Vt),A.getClearColor(X),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),Dt&&te.render(et);let Ee=A.toneMapping;A.toneMapping=hs;let Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),$===!0&&ut.setGlobalState(A.clippingPlanes,j),cr(T,et,j),oe.updateMultisampleRenderTarget(Vt),oe.updateRenderTargetMipmap(Vt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let De=0,mn=Y.length;De<mn;De++){let Qe=Y[De],{object:Je,geometry:Wn,material:re,group:jn}=Qe;if(re.side===bn&&Je.layers.test(j.layers)){let Xe=re.side;re.side=ei,re.needsUpdate=!0,Oa(Je,et,j,Wn,re,jn),re.side=Xe,re.needsUpdate=!0,le=!0}}le===!0&&(oe.updateMultisampleRenderTarget(Vt),oe.updateRenderTargetMipmap(Vt))}A.setRenderTarget(Wt,Kt,pe),A.setClearColor(X,nt),Fe!==void 0&&(j.viewport=Fe),A.toneMapping=Ee}function cr(T,Y,et){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,Vt=T.length;Q<Vt;Q++){let se=T[Q],{object:Wt,geometry:Kt,group:pe}=se,Ee=se.material;Ee.allowOverride===!0&&j!==null&&(Ee=j),Wt.layers.test(et.layers)&&Oa(Wt,Y,et,Kt,Ee,pe)}}function Oa(T,Y,et,j,Q,Vt){N!==null&&Q.isNodeMaterial&&N.setObject(T,Q),T.onBeforeRender(A,Y,et,j,Q,Vt),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(A,Y,et,j,T,Vt),Q.transparent===!0&&Q.side===bn&&Q.forceSinglePass===!1?(Q.side=ei,Q.needsUpdate=!0,A.renderBufferDirect(et,Y,j,Q,T,Vt),Q.side=Ks,Q.needsUpdate=!0,A.renderBufferDirect(et,Y,j,Q,T,Vt),Q.side=bn):A.renderBufferDirect(et,Y,j,Q,T,Vt),T.onAfterRender(A,Y,et,j,Q,Vt)}function ct(T){let Y=0;for(let et of T)et.texture!==null&&Y++;return Y}function Jt(T,Y,et){Y.isScene!==!0&&(Y=_t);let j=Ht.get(T),Q=b.state.lights,Vt=b.state.shadowsArray,se=Q.state.version,Wt=mt.getParameters(T,Q.state,Vt,Y,et,b.state.lightProbeGridArray),Kt=mt.getProgramCacheKey(Wt),pe=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;let Ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=I.get(T.envMap||j.environment,Ee),j.envMapRotation=j.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,pe===void 0&&(T.addEventListener("dispose",J),pe=new Map,j.programs=pe,j.programVariants=new Map);let Fe=pe.get(Kt);if(Fe!==void 0){if(j.currentProgram===Fe&&j.lightsStateVersion===se)return Bn(T,Wt),Fe}else Wt.uniforms=mt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,et,Wt),T.onBeforeCompile(Wt,A),Fe=mt.acquireProgram(Wt,Kt),pe.set(Kt,Fe),j.uniforms=Wt.uniforms;let le=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(le.clippingPlanes=ut.uniform),Bn(T,Wt),j.needsLights=Os(T),j.lightsStateVersion=se,j.needsLights&&(le.ambientLightColor.value=Q.state.ambient,le.sunLights.value=Q.state.sun,le.sunLightShadows.value=Q.state.sunShadow,le.directionalLights.value=Q.state.directional,le.directionalLightShadows.value=Q.state.directionalShadow,le.spotLights.value=Q.state.spot,le.spotLightShadows.value=Q.state.spotShadow,le.rectAreaLights.value=Q.state.rectArea,le.ltc_1.value=Q.state.rectAreaLTC1,le.ltc_2.value=Q.state.rectAreaLTC2,le.pointLights.value=Q.state.point,le.pointLightShadows.value=Q.state.pointShadow,le.hemisphereLights.value=Q.state.hemi,le.sunShadowMatrix.value=Q.state.sunShadowMatrix,le.sunShadowCascade.value=Q.state.sunShadowCascade,le.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,le.spotLightMatrix.value=Q.state.spotLightMatrix,le.spotLightMap.value=Q.state.spotLightMap,le.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=ct(b.state.lightProbeGridArray),j.currentProgram=Fe,j.uniformsList=null,Fe}function We(T,Y,et,j,Q){let Vt=Ht.get(T),se=Vt.currentProgram.id+","+j+","+Q,Wt=Vt.programVariants.get(se);return Wt===void 0?(Wt=Jt(T,Y,et),Vt.programVariants.set(se,Wt)):(Vt.currentProgram=Wt,Vt.uniformsList=null,Vt.outputColorSpace=j,Vt.toneMapping=Q),Wt}function _n(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=va.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Bn(T,Y){let et=Ht.get(T);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Mn(T,Y,et,j,Q){Y.isScene!==!0&&(Y=_t),oe.resetTextureUnits();let Vt=Y.fog,se=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,Wt=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Oe.workingColorSpace,Kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,pe=I.get(j.envMap||se,Kt),Ee=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Fe=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),le=!!et.morphAttributes.position,De=!!et.morphAttributes.normal,mn=!!et.morphAttributes.color,Qe=hs;j.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Qe=A.toneMapping);let Je=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Wn=Je!==void 0?Je.length:0,re=Ht.get(j),jn=b.state.lights;if($===!0&&(at===!0||T!==O)){let sn=T===O&&j.id===L;ut.setState(j,T,sn)}let Xe=!1,fr=!1;j.version===re.__version?re.needsLights&&re.lightsStateVersion!==jn.state.version||Q.isBatchedMesh&&re.batching===!1||!Q.isBatchedMesh&&re.batching===!0||Q.isBatchedMesh&&re.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&re.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&re.instancing===!1||!Q.isInstancedMesh&&re.instancing===!0||Q.isSkinnedMesh&&re.skinning===!1||!Q.isSkinnedMesh&&re.skinning===!0||Q.isInstancedMesh&&re.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&re.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&re.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&re.instancingMorph===!1&&Q.morphTexture!==null||re.envMap!==pe||j.fog===!0&&re.fog!==Vt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==ut.numPlanes||re.numIntersection!==ut.numIntersection)||re.vertexAlphas!==Ee||re.vertexTangents!==Fe||re.morphTargets!==le||re.morphNormals!==De||re.morphColors!==mn||re.morphTargetsCount!==Wn||re.numLightProbeGrids!==ct(b.state.lightProbeGridArray)?Xe=!0:(re.outputColorSpace!==Wt||re.toneMapping!==Qe)&&(fr=!0):(Xe=!0,re.__version=j.version);let Xn=re.currentProgram;(Xe===!0||fr===!0)&&(Xn=fr===!0?We(j,Y,Q,Wt,Qe):Jt(j,Y,Q),N&&j.isNodeMaterial&&N.onUpdateProgram(j,Xn,re));let sl=!1,Bs=!1,ur=!1,He=Xn.getUniforms(),Dn=re.uniforms;if(It.useProgram(Xn.program)&&(sl=!0,Bs=!0,ur=!0),j.id!==L&&(L=j.id,Bs=!0),sl||O!==T){It.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),He.setValue(B,"projectionMatrix",T.projectionMatrix),He.setValue(B,"viewMatrix",T.matrixWorldInverse);let An=He.map.cameraPosition;An!==void 0&&An.setValue(B,tt.setFromMatrixPosition(T.matrixWorld)),ie.logarithmicDepthBuffer&&He.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&He.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,Bs=!0,ur=!0)}if(re.needsLights&&(jn.state.sunShadowMap.length>0&&He.setValue(B,"sunShadowMap",jn.state.sunShadowMap,oe),jn.state.directionalShadowMap.length>0&&He.setValue(B,"directionalShadowMap",jn.state.directionalShadowMap,oe),jn.state.spotShadowMap.length>0&&He.setValue(B,"spotShadowMap",jn.state.spotShadowMap,oe),jn.state.pointShadowMap.length>0&&He.setValue(B,"pointShadowMap",jn.state.pointShadowMap,oe)),Q.isSkinnedMesh){He.setOptional(B,Q,"bindMatrix"),He.setOptional(B,Q,"bindMatrixInverse");let sn=Q.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),He.setValue(B,"boneTexture",sn.boneTexture,oe))}Q.isBatchedMesh&&(He.setOptional(B,Q,"batchingTexture"),He.setValue(B,"batchingTexture",Q._matricesTexture,oe),He.setOptional(B,Q,"batchingIdTexture"),He.setValue(B,"batchingIdTexture",Q._indirectTexture,oe),He.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&He.setValue(B,"batchingColorTexture",Q._colorsTexture,oe));let Wi=et.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&k.update(Q,et,Xn),(Bs||re.receiveShadow!==Q.receiveShadow)&&(re.receiveShadow=Q.receiveShadow,He.setValue(B,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(Dn.envMapIntensity.value=Y.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=R2()),Bs){if(He.setValue(B,"toneMappingExposure",A.toneMappingExposure),re.needsLights&&Li(Dn,ur),Vt&&j.fog===!0&&Ft.refreshFogUniforms(Dn,Vt),Ft.refreshMaterialUniforms(Dn,j,St,wt,b.state.transmissionRenderTarget[T.id]),re.needsLights&&re.numLightProbeGrids>0){let sn=v,An=0;for(let ns of b.state.lightProbeGridArray)ns.texture!==null&&(sn.textures[An]=ns.texture,sn.min[An]=ns.boundingBox.min,sn.max[An]=ns.boundingBox.max,sn.resolution[An]=ns.resolution,sn.intensity[An]=ns.intensity,An++);for(let ns in sn)sn[ns].length=An;Dn.probesSH.value=sn.textures,Dn.probesMin.value=sn.min,Dn.probesMax.value=sn.max,Dn.probesResolution.value=sn.resolution,Dn.probesIntensity.value=sn.intensity}va.upload(B,_n(re),Dn,oe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(va.upload(B,_n(re),Dn,oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&He.setValue(B,"center",Q.center),He.setValue(B,"modelViewMatrix",Q.modelViewMatrix),He.setValue(B,"normalMatrix",Q.normalMatrix),He.setValue(B,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let sn=j.uniformsGroups;for(let An=0,ns=sn.length;An<ns;An++){let wd=sn[An];qt.update(wd,Xn),qt.bind(wd,Xn)}}return Xn}function Li(T,Y){T.ambientLightColor.needsUpdate=Y,T.sunLights.needsUpdate=Y,T.sunLightShadows.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function Os(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,Y,et){let j=Ht.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=Y,Ht.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let et=Ht.get(T);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,et=0){z=T,V=Y,W=et;let j=null,Q=!1,Vt=!1;if(T){let Wt=Ht.get(T);if(Wt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(B.FRAMEBUFFER,Wt.__webglFramebuffer),G.copy(T.viewport),rt.copy(T.scissor),st=T.scissorTest,It.viewport(G),It.scissor(rt),It.setScissorTest(st),L=-1;return}else if(Wt.__webglFramebuffer===void 0)oe.setupRenderTarget(T);else if(Wt.__hasExternalTextures)oe.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ee=T.depthTexture;if(Wt.__boundDepthTexture!==Ee){if(Ee!==null&&Ht.has(Ee)&&(T.width!==Ee.image.width||T.height!==Ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(T)}}let Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Vt=!0);let pe=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(pe[Y])?j=pe[Y][et]:j=pe[Y],Q=!0):T.samples>0&&oe.useMultisampledRTT(T)===!1?j=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(pe)?j=pe[et]:j=pe,G.copy(T.viewport),rt.copy(T.scissor),st=T.scissorTest}else G.copy(jt).multiplyScalar(St).round(),rt.copy(Xt).multiplyScalar(St).round(),st=ue;if(et!==0&&(j=D),It.bindFramebuffer(B.FRAMEBUFFER,j)&&It.drawBuffers(T,j),It.viewport(G),It.scissor(rt),It.setScissorTest(st),Q){let Wt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Wt.__webglTexture,et)}else if(Vt){let Wt=Y;for(let Kt=0;Kt<T.textures.length;Kt++){let pe=Ht.get(T.textures[Kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Kt,pe.__webglTexture,et,Wt)}}else if(T!==null&&et!==0){let Wt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wt.__webglTexture,et)}L=-1};function hr(T){let Y=Ht.get(T);return(Y.__readFormat!==T.format||Y.__readType!==T.type)&&(Y.__readFormat=T.format,Y.__readType=T.type,Y.__formatReadable=ie.textureFormatReadable(T.format),Y.__typeReadable=ie.textureTypeReadable(T.type)),Y}this.readRenderTargetPixels=function(T,Y,et,j,Q,Vt,se,Wt=0){if(!(T&&T.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let pe=It.getBoundFramebuffer(B.READ_FRAMEBUFFER);It.bindFramebuffer(B.READ_FRAMEBUFFER,Kt);try{let Ee=T.textures[Wt],Fe=Ee.format,le=Ee.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Wt);let De=hr(Ee);if(De.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-j&&et>=0&&et<=T.height-Q&&B.readPixels(Y,et,j,Q,Ut.convert(Fe),Ut.convert(le),Vt)}finally{It.bindFramebuffer(B.READ_FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(T,Y,et,j,Q,Vt,se,Wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(Y>=0&&Y<=T.width-j&&et>=0&&et<=T.height-Q){let pe=It.getBoundFramebuffer(B.READ_FRAMEBUFFER);It.bindFramebuffer(B.READ_FRAMEBUFFER,Kt);let Ee=T.textures[Wt],Fe=Ee.format,le=Ee.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Wt);let De=hr(Ee);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.bufferData(B.PIXEL_PACK_BUFFER,Vt.byteLength,B.STREAM_READ),B.readPixels(Y,et,j,Q,Ut.convert(Fe),Ut.convert(le),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),It.bindFramebuffer(B.READ_FRAMEBUFFER,pe);let Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qp(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mn),B.deleteSync(Qe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,et=0){let j=Math.pow(2,-et),Q=Math.floor(T.image.width*j),Vt=Math.floor(T.image.height*j),se=Y!==null?Y.x:0,Wt=Y!==null?Y.y:0;oe.setTexture2D(T,0),It.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,se,Wt,Q,Vt),It.unbindTexture()},this.copyTextureToTexture=function(T,Y,et=null,j=null,Q=0,Vt=0){let se,Wt,Kt,pe,Ee,Fe,le,De,mn,Qe=T.isCompressedTexture?T.mipmaps[Vt]:T.image;if(et!==null)se=et.max.x-et.min.x,Wt=et.max.y-et.min.y,Kt=et.isBox3?et.max.z-et.min.z:1,pe=et.min.x,Ee=et.min.y,Fe=et.isBox3?et.min.z:0;else{let He=Math.pow(2,-Q);se=Math.floor(T.width*He),Wt=Math.floor(T.height*He),T.isDataArrayTexture?Kt=Qe.depth:T.isData3DTexture?Kt=Math.floor(Qe.depth*He):Kt=1,pe=0,Ee=0,Fe=0}j!==null?(le=j.x,De=j.y,mn=j.z):(le=0,De=0,mn=0);let Je=Ut.convert(Y.format),Wn=Ut.convert(Y.type),re;Y.isData3DTexture?(oe.setTexture3D(Y,0),re=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(oe.setTexture2DArray(Y,0),re=B.TEXTURE_2D_ARRAY):(oe.setTexture2D(Y,0),re=B.TEXTURE_2D),It.activeTexture(B.TEXTURE0),It.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),It.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),It.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);let jn=It.getParameter(B.UNPACK_ROW_LENGTH),Xe=It.getParameter(B.UNPACK_IMAGE_HEIGHT),fr=It.getParameter(B.UNPACK_SKIP_PIXELS),Xn=It.getParameter(B.UNPACK_SKIP_ROWS),sl=It.getParameter(B.UNPACK_SKIP_IMAGES);It.pixelStorei(B.UNPACK_ROW_LENGTH,Qe.width),It.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qe.height),It.pixelStorei(B.UNPACK_SKIP_PIXELS,pe),It.pixelStorei(B.UNPACK_SKIP_ROWS,Ee),It.pixelStorei(B.UNPACK_SKIP_IMAGES,Fe);let Bs=T.isDataArrayTexture||T.isData3DTexture,ur=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let He=Ht.get(T),Dn=Ht.get(Y),Wi=Ht.get(He.__renderTarget),sn=Ht.get(Dn.__renderTarget);It.bindFramebuffer(B.READ_FRAMEBUFFER,Wi.__webglFramebuffer),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let An=0;An<Kt;An++)Bs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,Q,Fe+An),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(Y).__webglTexture,Vt,mn+An)),B.blitFramebuffer(pe,Ee,pe+se,Ee+Wt,le,De,le+se,De+Wt,B.DEPTH_BUFFER_BIT,B.NEAREST);It.bindFramebuffer(B.READ_FRAMEBUFFER,null),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||Ht.has(T)){let He=Ht.get(T),Dn=Ht.get(Y);It.bindFramebuffer(B.READ_FRAMEBUFFER,H),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Wi=0;Wi<Kt;Wi++)Bs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,Q,Fe+Wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,He.__webglTexture,Q),ur?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,Vt,mn+Wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,Vt),Q!==0?B.blitFramebuffer(pe,Ee,pe+se,Ee+Wt,le,De,le+se,De+Wt,B.COLOR_BUFFER_BIT,B.NEAREST):ur?B.copyTexSubImage3D(re,Vt,le,De,mn+Wi,pe,Ee,se,Wt):B.copyTexSubImage2D(re,Vt,le,De,pe,Ee,se,Wt);It.bindFramebuffer(B.READ_FRAMEBUFFER,null),It.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ur?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(re,Vt,le,De,mn,se,Wt,Kt,Je,Wn,Qe.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(re,Vt,le,De,mn,Qe.width,Qe.height,Kt,Je,Qe.data):B.texSubImage3D(re,Vt,le,De,mn,se,Wt,Kt,Je,Wn,Qe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Vt,le,De,se,Wt,Je,Wn,Qe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Vt,le,De,Qe.width,Qe.height,Je,Qe.data):B.texSubImage2D(B.TEXTURE_2D,Vt,le,De,se,Wt,Je,Wn,Qe);It.pixelStorei(B.UNPACK_ROW_LENGTH,jn),It.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xe),It.pixelStorei(B.UNPACK_SKIP_PIXELS,fr),It.pixelStorei(B.UNPACK_SKIP_ROWS,Xn),It.pixelStorei(B.UNPACK_SKIP_IMAGES,sl),Vt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&B.generateMipmap(re),It.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&oe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?oe.setTextureCube(T,0):T.isData3DTexture?oe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?oe.setTexture2DArray(T,0):oe.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){V=0,W=0,z=null,It.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Ae={left:-1100,right:3320,top:-800,bottom:2350},qe=14,ps={base:1740,waves:[[28,230],[9,97]]},kn=n=>ps.base+ps.waves.reduce((t,[e,i])=>t+Math.sin(n/i)*e,0);function xn(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ni=6e3,Is=({y:n})=>n>5e3;var Gm=({x:n,y:t})=>({x:n,y:Math.min(t-ni,Ae.bottom-40)}),Vm=2720,km={reef:960,kelp:2200};var Ea=n=>n<km.reef?"reef":n<km.kelp?"kelp":"wreck",ci={x:2790,y:ni+2110,turn:-.22,long:560,wide:168},Wm=Array.from({length:6},(n,t)=>{let e=(t/5-.5)*(ci.long-ci.wide);return{x:ci.x+Math.cos(ci.turn)*e,y:ci.y-Math.sin(ci.turn)*e,r:ci.wide/2-(t===5?18:0)}}),Tu={x:1240,y:ni+2110,r:150},Ai={x:2560,y:ni+2395};var tr=[[-860,2060],[-430,2430],[-60,2070],[330,2520],[700,2150],[1010,2560],[1420,2380],[1820,2100],[2090,2540],[2420,2130],[3130,2420]].map(([n,t])=>({x:n,y:t+ni}));var Au=(()=>{let n=xn(6601),t=[];for(let e=0;e<900&&t.length<64;e++){let i=Math.round(Ae.left+90+n()*(Ae.right-Ae.left-180)),s=Math.round(ni+1850+n()*(Vm-1900)),r=.75+n()*.7,a=n()*6.28,o=34*r,l=(c,h)=>Math.hypot(c.x-i,c.y-s)>o+h;s-ni<kn(i)+110||!l(Tu,Tu.r+50)||Wm.some(c=>!l(c,c.r+70))||!l(Ai,110)||tr.some(c=>!l(c,80))||t.some(c=>!l(c,c.r+46))||t.push({x:i,y:s,r:o,size:r,turn:a})}return t})(),C2=[...Au,...Wm,Tu];function Ru(n,t){let e=t-ni;return n<Ae.left+40||n>Ae.right-40||e<kn(n)+60||e>Vm?!1:!C2.some(i=>Math.hypot(i.x-n,i.y-t)<i.r+qe)}var gh=(()=>{let n=xn(6602);return Array.from({length:13},(t,e)=>({x:e<3?-700+e*560+n()*200:1050+(e-3)*230+n()*120,y:ni+2020+n()*560,wide:60+n()*70,high:40+n()*60,beat:9e3+n()*7e3,turn:n()*6.28}))})();function Xm(n,t){let{x:e,y:i,wide:s,high:r,beat:a,turn:o}=gh[n],l=t/a*Math.PI*2+o;return{x:e+Math.cos(l)*s,y:i+Math.sin(l*2)*r*.5}}var Cu={seaturtle:{label:"R\xF9a bi\u1EC3n",icon:"\u{1F422}",region:"reef",x:120,y:2260,rx:520,ry:170,beat:96e3,high:1.5,reach:130,gift:5},octopus:{label:"B\u1EA1ch tu\u1ED9c",icon:"\u{1F419}",region:"reef",x:-560,y:2190,rx:110,ry:80,beat:52e3,high:.1,reach:115,gift:5},dolphin:{label:"C\xE1 heo",icon:"\u{1F42C}",region:"reef",x:640,y:2290,rx:860,ry:200,beat:62e3,high:1.9,reach:150,gift:6},ray:{label:"C\xE1 \u0111u\u1ED1i",icon:"\u{1FA81}",region:"kelp",x:1620,y:2350,rx:420,ry:190,beat:74e3,high:1.1,reach:130,gift:6},whale:{label:"C\xE1 voi xanh",icon:"\u{1F40B}",region:"wreck",every:27e4,lasts:82e3,from:[3700,1930],to:[500,2080],high:2.4,reach:430,gift:15}};function qm(n,t){let{x:e,y:i,rx:s,ry:r,beat:a,every:o,lasts:l,from:c,to:h,high:u}=Cu[n];if(o){let _=t%o/l;if(_>1)return null;let M=h[0]-c[0],v=h[1]-c[1],E=Math.hypot(M,v);return{x:c[0]+M*_,y:ni+c[1]+v*_+Math.sin(_*9)*26,vx:M/E,vy:v/E,high:u+Math.sin(_*12)*.3}}let f=t/a*Math.PI*2,d=f+Math.sin(f*2)*.3,p=1+Math.cos(f*2)*.6,x=-Math.sin(d)*s*p,m=Math.cos(d)*r*p,g=Math.hypot(x,m)||1;return{x:e+Math.cos(d)*s,y:ni+i+Math.sin(d)*r,vx:x/g,vy:m/g,high:u+Math.sin(f*5)*.25}}var Ym=(n,t)=>Ru(n,t)&&!tr.some(e=>Math.hypot(e.x-n,e.y-t)<70);var fi=900,ui=560,wa={left:-1100,right:2e3,top:-800,bottom:1400},ii={left:348,right:350,top:680,bottom:590},P2=38,xh=28;var Gn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},$m=["squirrel","duck","rabbit","cat","corgi"],nr=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],je={x:226,y:322,rx:101,ry:73},ln={x:-620,y:420,rx:190,ry:118},I2=[je,ln],on={x:305,y:156,doorY:218};var Jm=1250;var Lr={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var Pu=(n,t)=>Math.hypot((t.x-n.x)/n.rx,(t.y-n.y)/n.ry),L2=n=>Pu(je,n)<=Pu(ln,n)?je:ln;function Iu(n){if(!D2(n)){let s=L2(n),r=s===ln?.68:.42;return{x:s.x+(n.x-s.x)*r,y:s.y+(n.y-s.y)*r}}let{x:t,y:e}=n,i=Math.hypot(t-ze.x,e-ze.y)||1;return n.ride==="boat"?{x:t+(n.facing||1)*78,y:e+34,sea:!0}:Du(n)?e>Tn.bottom-60?{x:t,y:e+95,sea:!0}:{x:Tn.x+(t<Tn.x?-115:115),y:e+12,sea:!0}:i<=ze.r?{x:ze.x+(t-ze.x)/i*(ze.r+65),y:ze.y+(e-ze.y)/i*(ze.r+65),sea:!0}:{x:t,y:kn(t)+68,sea:!0}}var D2=n=>n.y>1600&&(n.ride==="boat"||!Ds(n)&&(Du(n)?n.y>kn(n.x)+20:n.y<kn(n.x)&&kn(n.x)-n.y<95||Math.hypot(n.x-ze.x,n.y-ze.y)>ze.r-60&&Math.hypot(n.x-ze.x,n.y-ze.y)<=ze.r));var N2=(n,t,[e,i],[s,r])=>{let a=s-e,o=r-i,l=Math.min(1,Math.max(0,((n-e)*a+(t-i)*o)/(a*a+o*o)));return Math.sqrt((n-e-a*l)**2+(t-i-o*l)**2)},U2=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],F2=n=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,i],s)=>{let[r,a]=t[s];return[[r*.75+e*.25,a*.75+i*.25],[r*.25+e*.75,a*.25+i*.75]]}),t.at(-1)],n),O2=U2.map(F2),B2=O2.map(n=>({steps:n.slice(1).map((t,e)=>[n[e],t]),left:Math.min(...n.map(([t])=>t)),right:Math.max(...n.map(([t])=>t)),top:Math.min(...n.map(([,t])=>t)),bottom:Math.max(...n.map(([,t])=>t))}));function er(n,t,e=1/0){let i=e;for(let{steps:s,left:r,right:a,top:o,bottom:l}of B2)if(!(Math.max(r-n,n-a,o-t,t-l)>=i))for(let[c,h]of s)i=Math.min(i,N2(n,t,c,h));return i}var Sn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([n,t])=>({x:n,y:t})),Ls={x:1004,y:880,left:920,right:1088,top:655,bottom:1105},Lu=(n,t)=>t<9?{x:Sn[n].x+(t%3-1)*62,y:Sn[n].y-31+Math.floor(t/3)*62}:{x:Ls.x+(t-9.5)*100,y:Ls.y+(n-2.5)*76},ms={x:860,y:1230},Ir=1430,ze={x:1240,y:2110,r:120},Tn={x:640,half:30,top:1640,bottom:1905},Du=({x:n,y:t})=>Math.abs(n-Tn.x)<Tn.half&&t>Tn.top&&t<Tn.bottom;function Ds(n){return n.y>ps.base-40&&!Is(n)&&n.y>kn(n.x)&&!Du(n)&&Math.hypot(n.x-ze.x,n.y-ze.y)>ze.r}var Fi={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var Km=Object.values(Fi).flatMap(({yard:n})=>n?[n]:[]),Qi={x:2680,y:1200,rx:500,ry:158,half:46};function ir(n){let t=1+Math.sin(n*3)*.045,e=1+Math.cos(n*4)*.07;return{x:Qi.x+Math.sin(n)*Qi.rx*t,y:Qi.y-Math.cos(n)*Qi.ry*e}}var Zm=Array.from({length:160},(n,t)=>({turn:t/160*Math.PI*2,...ir(t/160*Math.PI*2)}));function Nu({x:n,y:t}){let e=Zm[0],i=1/0;for(let s of Zm){let r=Math.hypot(s.x-n,s.y-t);r<i&&(i=r,e=s)}return{turn:e.turn,off:i}}var z2=(n,t)=>Math.hypot((n-Qi.x)/(Qi.rx+90),(t-Qi.y)/(Qi.ry+80))<1,hi={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"},reef:{label:"R\u1EA1n san h\xF4",icon:"\u{1FAB8}",x:260,y:8180,color:"#5fc8d8",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},kelp:{label:"R\u1EEBng t\u1EA3o b\u1EB9",icon:"\u{1F33F}",x:1590,y:8260,color:"#3f9f8f",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},wreck:{label:"X\xE1c t\xE0u \u0111\u1EAFm",icon:"\u2693",x:2740,y:8260,color:"#33658f",zone:"deep",way:"L\u1EB7n xa v\u1EC1 ph\xEDa \u0111\xF4ng"}};function gs({x:n,y:t}){return Is({y:t})?Ea(n):n>-40&&n<fi+40&&t>-40&&t<ui+40?"village":t>Ir?"beach":n>2040?"park":n<0?t>700?"mushroom":"maple":n>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var In={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var jm=(n,t,e)=>n>In.wall[0]-e&&n<In.wall[2]+e&&t>In.wall[1]-e&&t<In.wall[3]+e,vh=(()=>{let n=xn(77),t=[];for(let i=wa.top+40;i<wa.bottom-20;i+=86)for(let s=wa.left+40;s<wa.right-20;s+=90){let r=Math.round(s+(n()-.5)*52),a=Math.round(i+(n()-.5)*50),o=n(),l=.85+n()*.4,c=n()*6.28,h=gs({x:r,y:a}),{tree:u}=hi[h];r>-70&&r<fi+70&&a>-70&&a<ui+70||h==="farm"&&(a<1150||o>.4)||o>(h==="savanna"?.42:.8)||er(r,a)<52||Pu(ln,{x:r,y:a})<1.3||Math.abs(r-ms.x)<190&&a>ms.y-110||jm(r,a,50)||r>Ls.left-20&&r<Ls.right+20&&a>Ls.top-20&&a<Ls.bottom+20||Object.values(hi).some(f=>f.r&&Math.hypot(r-f.x,a-f.y)<f.r+20)||t.push({x:r,y:a,size:l,turn:c,kind:u??"leafy"})}let e=xn(78);for(let i=Ae.top+40;i<Ir-20;i+=88)for(let s=wa.right+20;s<Ae.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),a=Math.round(i+(e()-.5)*46),o=e(),l=.8+e()*.35,c=e()*6.28,h=a<-330||r>3270||r<2110;o>(h?.7:.3)||er(r,a,60)<52||z2(r,a)||a>Ir-40||Km.some(([u,f,d,p])=>r>u-46&&r<d+46&&a>f-46&&a<p+70)||t.push({x:r,y:a,size:l,turn:c,kind:"leafy"})}for(let i=Ae.left+60;i<Ae.right-60;i+=135){let s=Math.round(i+(e()-.5)*90),r=Math.round(1475+e()*150),a=.85+e()*.35,o=e()*6.28;e()>.72||er(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:a,turn:o,kind:"palm"})}return t})(),Mh=80,_h=new Map,H2=13;for(let n of vh){let t=Math.floor(n.x/Mh)+","+Math.floor(n.y/Mh);_h.has(t)||_h.set(t,[]),_h.get(t).push(n)}function k2(n,t){let e=H2+qe,i=Math.floor(n/Mh),s=Math.floor(t/Mh);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)for(let o of _h.get(i+r+","+(s+a))??[])if(Math.hypot(n-o.x,t-o.y)<e)return!0;return!1}var yh=(n,t)=>Math.abs(n-t)<P2-qe/2;function G2(n,t){let e=xh,i=fi-xh,s=xh,r=ui-xh;return n<e-qe||n>i+qe||t<s-qe||t>r+qe?!1:Math.abs(n-e)<qe?!yh(t,ii.left):Math.abs(n-i)<qe?!yh(t,ii.right):Math.abs(t-s)<qe?!yh(n,ii.top):Math.abs(t-r)<qe?!yh(n,ii.bottom):!1}function Uu(n,t){if(Is({y:t}))return Ru(n,t);if(n<Ae.left+qe||n>Ae.right-qe||t<Ae.top+qe||t>Ae.bottom-qe||G2(n,t))return!1;if(n>wa.right){for(let[e,i,s,r]of Km)if(n>e-qe&&n<s+qe&&t>i-qe&&t<r+qe)return!1}for(let e of I2)if(((n-e.x)/(e.rx+qe))**2+((t-e.y)/(e.ry+qe))**2<1)return!1;return n<0||n>fi||t<0||t>ui?!k2(n,t)&&!(Math.abs(n-ms.x)<66+qe&&Math.abs(t-ms.y)<46+qe)&&!jm(n,t,qe):Math.abs(n-on.x)<55+qe&&t>on.y-55-qe&&t<on.y+36+qe||nr.some(([e,i])=>Math.hypot(n-e,t-i)<24+qe)?!1:!Object.values(Gn).some(e=>Math.hypot(n-e.x,t-e.y)<43+qe)}var Qm={swim:.62,bike:1.8,boat:1.45,dive:.8};var di={x:174,y:444};var bh=[null,"#ff8fb3","#6fb7f2","#8fd06a","#ffd25e","#b99af2","#ff9d6b"];var Ta={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:"toss"},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:"toss"},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:"toss"},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:"toss"},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:"toss"},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:"toss"},divehelm:{slot:"hat",label:"M\u0169 l\u1EB7n \u0111\u1ED3ng",icon:"\u{1FA96}",price:45,hint:"L\u1EB7n s\xE2u kh\xF4ng b\u1ECB \xE9p n\u01B0\u1EDBc"},climbhelm:{slot:"hat",label:"M\u0169 leo n\xFAi",icon:"\u26D1\uFE0F",price:18},glowcap:{slot:"hat",label:"M\u0169 n\u1EA5m ph\xE1t s\xE1ng",icon:"\u{1F344}",price:26},ricecooker:{slot:"hat",label:"N\u1ED3i c\u01A1m \u0111i\u1EC7n",icon:"\u{1F35A}",price:17},turban:{slot:"hat",label:"Kh\u0103n \u0111\xF3ng",icon:"\u{1F38E}",price:15},santa:{slot:"hat",label:"M\u0169 \xF4ng gi\xE0 Noel",icon:"\u{1F385}",price:12},headset:{slot:"hat",label:"Tai nghe tai m\xE8o",icon:"\u{1F3A7}",price:21},captain:{slot:"hat",label:"M\u0169 thuy\u1EC1n tr\u01B0\u1EDFng",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:60,prize:"chest"},summitcap:{slot:"hat",label:"M\u0169 chinh ph\u1EE5c \u0111\u1EC9nh",icon:"\u{1F3D4}\uFE0F",price:60,prize:"summit"},explorer:{slot:"hat",label:"M\u0169 nh\xE0 th\xE1m hi\u1EC3m",icon:"\u{1F9ED}",price:60,prize:"notebook"},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},swim:{slot:"eyes",label:"K\xEDnh b\u01A1i",icon:"\u{1F97D}",price:8},ski:{slot:"eyes",label:"K\xEDnh tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F3BF}",price:14},starry:{slot:"eyes",label:"K\xEDnh ng\xF4i sao",icon:"\u{1F929}",price:11},heromask:{slot:"eyes",label:"M\u1EB7t n\u1EA1 si\xEAu anh h\xF9ng",icon:"\u{1F3AD}",price:13},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},aodai:{slot:"top",label:"\xC1o d\xE0i",icon:"\u{1F3EE}",color:"#e2473f",price:24},puffer:{slot:"top",label:"\xC1o phao b\xE9o",icon:"\u{1F9E5}",color:"#ff8a5c",price:20},wool:{slot:"top",label:"\xC1o len",icon:"\u{1F9F6}",color:"#5f9f86",price:13},super:{slot:"top",label:"\xC1o si\xEAu anh h\xF9ng",icon:"\u{1F9B8}\u200D\u2642\uFE0F",color:"#3f78d8",price:18},raincoat:{slot:"top",label:"\xC1o m\u01B0a",icon:"\u2614",color:"#ffd23e",price:16},hoodie:{slot:"top",label:"\xC1o hoodie",icon:"\u{1F9E2}",color:"#a58be0",price:15},aloha:{slot:"top",label:"\xC1o hoa \u0111i bi\u1EC3n",icon:"\u{1F33A}",color:"#3fb8b0",price:12},tux:{slot:"top",label:"\xC1o vest th\u1EAFt n\u01A1",icon:"\u{1F935}",color:"#3b3a4a",price:25},wetsuit:{slot:"top",label:"\xC1o l\u1EB7n",icon:"\u{1F30A}",color:"#3a4456",price:16},plaid:{slot:"top",label:"\xC1o k\u1EBB ca r\xF4",icon:"\u{1F9D1}\u200D\u{1F33E}",color:"#e2574c",price:11},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},skirt:{slot:"pants",label:"Ch\xE2n v\xE1y x\xF2e",icon:"\u{1F457}",color:"#ff8fb3",price:14},dungarees:{slot:"pants",label:"Qu\u1EA7n y\u1EBFm",icon:"\u{1F468}\u200D\u{1F33E}",color:"#5f8fc4",price:15},mermaid:{slot:"pants",label:"\u0110u\xF4i ti\xEAn c\xE1",icon:"\u{1F9DC}\u200D\u2640\uFE0F",color:"#3fb8c8",price:38},tutu:{slot:"pants",label:"V\xE1y m\xFAa ba l\xEA",icon:"\u{1FA70}",color:"#ffb3d1",price:19},jogger:{slot:"pants",label:"Qu\u1EA7n th\u1EC3 thao",icon:"\u{1F3C3}",color:"#4b5a78",price:9},silk:{slot:"pants",label:"Qu\u1EA7n l\u1EE5a",icon:"\u{1F38B}",color:"#fffaf0",price:10},wetpants:{slot:"pants",label:"Qu\u1EA7n l\u1EB7n",icon:"\u{1F40B}",color:"#3a4456",price:12},snowpants:{slot:"pants",label:"Qu\u1EA7n tuy\u1EBFt",icon:"\u26F7\uFE0F",color:"#5b7fd0",price:14},grip:{slot:"shoes",label:"Gi\xE0y b\xE1m \u0111\xE1",icon:"\u{1F97E}",color:"#ff7a3a",price:20,hint:"Leo v\xE1ch \u0111\u1EE1 m\u1ECFi"},flippers:{slot:"shoes",label:"Ch\xE2n v\u1ECBt",icon:"\u{1F438}",color:"#3f9bdc",price:18,hint:"B\u01A1i v\xE0 l\u1EB7n nhanh h\u01A1n"},beeslip:{slot:"shoes",label:"D\xE9p ong b\xF4ng",icon:"\u{1F41D}",color:"#ffd04a",price:11},glowshoe:{slot:"shoes",label:"Gi\xE0y ph\xE1t s\xE1ng",icon:"\u{1F45F}",color:"#7ff0ff",price:22},boots:{slot:"shoes",label:"\u1EE6ng \u0111i m\u01B0a",icon:"\u{1F462}",color:"#ffce3a",price:9},clogs:{slot:"shoes",label:"Gu\u1ED1c m\u1ED9c",icon:"\u{1FA74}",color:"#c98f5e",price:8},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18},tank:{slot:"back",label:"B\xECnh d\u01B0\u1EE1ng kh\xED",icon:"\u{1F93F}",price:40,hint:"L\u1EB7n \u0111\u01B0\u1EE3c 2 ph\xFAt"},climbbag:{slot:"back",label:"Ba l\xF4 leo n\xFAi",icon:"\u{1F392}",price:21},sharkfin:{slot:"back",label:"V\xE2y c\xE1 m\u1EADp",icon:"\u{1F988}",price:17},guitar:{slot:"back",label:"\u0110\xE0n ghi ta",icon:"\u{1F3B8}",price:23},crab:{slot:"friend",label:"Cua con",icon:"\u{1F980}",price:28},penguin:{slot:"friend",label:"C\xE1nh c\u1EE5t con",icon:"\u{1F427}",price:45},firefly:{slot:"friend",label:"\u0110om \u0111\xF3m",icon:"\u2728",price:34},starfriend:{slot:"friend",label:"Sao bi\u1EC3n con",icon:"\u{1F31F}",price:26},chick:{slot:"friend",label:"G\xE0 con",icon:"\u{1F424}",price:22}};var Fu;function t0(n="/models.bin"){return Fu??=fetch(n).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(V2).catch(t=>{throw Fu=void 0,t}),Fu}function V2(n){let t=new DataView(n).getUint32(4,!0),{unit:e,meshes:i,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),r=Math.ceil((8+t)/4)*4,a={};for(let o of i){let l=new Ue,c=new Int16Array(n,r+o.p,o.v*3);if(l.setAttribute("position",new Ve(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new Ve(new Int8Array(n,r+o.n,o.v*3),3,!0)),l.setIndex(new Ve(new Uint16Array(n,r+o.x,o.i),1)),o.j!==void 0&&(l.setAttribute("skinIndex",new Ve(new Uint8Array(n,r+o.j,o.v*4),4)),l.setAttribute("skinWeight",new Ve(new Uint8Array(n,r+o.w,o.v*4),4,!0))),o.c!==void 0){let h=new Uint8Array(n,r+o.c,o.v*3);l.setAttribute("color",new Ve(Float32Array.from(h,u=>u<10?u/255/12.92:((u/255+.055)/1.055)**2.4),3))}a[o.name]=l}return{...s,geometry:a}}var Dr;function W2(){if(Dr)return Dr;let n=64,t=new Uint8Array(n*4),e=(i,s,r)=>{let a=Math.min(1,Math.max(0,(r-i)/(s-i)));return a*a*(3-2*a)};for(let i=0;i<n;i++){let s=i/(n-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),i*4,i*4+4)}return Dr=new Ji(t,n,1),Dr.minFilter=Dr.magFilter=wn,Dr.needsUpdate=!0,Dr}var Go=n=>Number(n).toFixed(4),Bu=n=>"vec3("+n.map(Go).join(",")+")",zu=n=>Bu(new zt(n).toArray());function ee({color:n="#ffffff",vertexColors:t=!1,paint:e="",rim:i=.22,sway:s=0,key:r="",...a}={}){let o=new Ys({color:n,vertexColors:t,gradientMap:W2(),...a});return o.onBeforeCompile=l=>{l.uniforms.uTime=Oi,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${Go(s)};
        transformed.z += cos(bend * .8) * lift * ${Go(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${Go(i)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>[e,i,s,r].join("|"),o}var X2=new zt,Sh={},ko={};function Eh(n,t){return!bh[t]||(n.getHSL(ko,Ke),ko.s<.22||ko.l>.93)?n:(X2.set(bh[t]).getHSL(Sh,Ke),n.setHSL(Sh.h,Math.min(1,ko.s*.35+Sh.s*.65),ko.l*.6+Sh.l*.4,Ke))}var e0=(n,t)=>"#"+Eh(new zt(n),t).getHexString(),Oi={value:0},Ou=new WeakMap;function Ri(n){if(!Ou.has(n)){let t=n.clone();t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,Ou.set(n,t)}return Ou.get(n)}var si={repeated:new vr,boned:new vr};function n0(n){return`diffuseColor.rgb = ${zu(n.coat)};`+n.paint.map(([t,e,i,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${zu(i)}, blob(${r?"p":"m"}, ${Bu(t)}, ${Bu(e)}, ${Go(s)}));`).join(`
`)}var xe=(n,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${zu(n)}, ${t});`,i0={vest:xe("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+xe("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+xe("#4f8f45","smoothstep(.1,.5,s)")+xe("#ff7d7a","smoothstep(.5,.485,p.y)")+xe("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:xe("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+xe("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+xe("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:xe("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+xe("#3f6fb5","smoothstep(.76,.78,p.y)")+xe("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:xe("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+xe("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+xe("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:xe("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+xe("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+xe("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+xe("#e9fbff","smoothstep(.12,.07,wave)")+xe("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+xe("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+xe("#6b4226","smoothstep(.36,.31,d)")+xe("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);",aodai:xe("#ffd35e","smoothstep(.02,.012,abs(p.y-.84))")+"vec2 q = vec2(atan(p.x, p.z) * 2.6, p.y * 6.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float turn = atan(g.y, g.x);"+xe("#ffd98a","smoothstep(.02,-.02,length(g) - .2 - sin(turn * 5.) * .05)")+xe("#e2473f","smoothstep(.09,.07,length(g))"),puffer:xe("#ffffff","smoothstep(.45,.5,abs(fract(p.y * 7.7) - .5)) * .35"),wool:"float knit = sin(atan(p.x, p.z) * 26. + step(.5, fract(p.y * 14.)) * 3.14) * sin(p.y * 88.);"+xe("#ffffff","smoothstep(.1,.9,knit) * .3")+xe("#fff6e8","smoothstep(.055,.045,abs(p.y - .7 + abs(fract(atan(p.x, p.z) * 2.5) - .5) * .09))")+xe("#fff6e8","smoothstep(.46,.44,p.y)"),super:xe("#ffd94a","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .13) * step(0., p.z)")+xe("#e8433f","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .075) * step(0., p.z)")+xe("#e8433f","smoothstep(.79,.8,p.y)"),raincoat:xe("#fff3a8","smoothstep(.025,.018,abs(p.x)) * step(0., p.z)"),hoodie:xe("#ffffff","smoothstep(.46,.45,p.y) * .4"),aloha:"vec2 q = vec2(atan(p.x, p.z) * 2.4, p.y * 6.5); vec2 c = floor(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float petal = length(g) - .24 - cos(atan(g.y, g.x) * 5.) * .09;"+xe("#fff6e8","smoothstep(.03,-.03,petal)")+xe("#ff8fae","smoothstep(.03,-.03,petal) * step(.5, fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5))")+xe("#ffd35e","smoothstep(.1,.07,length(g))"),tux:xe("#ffffff","smoothstep(.02,-.02,abs(p.x) - (p.y - .5) * .42) * step(0., p.z)")+xe("#33303a","smoothstep(.022,.014,length(vec2(p.x, fract(p.y * 9.) / 9. - .055))) * step(0., p.z)"),wetsuit:xe("#5fd0f0","smoothstep(.02,.012,abs(abs(p.x) - .17)) * step(0., p.z)")+xe("#5fd0f0","smoothstep(.74,.75,p.y)"),plaid:"float across = atan(p.x, p.z) * 3.2;"+xe("#fff3e4","smoothstep(.2,.17,abs(fract(across) - .5)) * .55")+xe("#fff3e4","smoothstep(.2,.17,abs(fract(p.y * 6.5) - .5)) * .55")+xe("#5b2a2a","smoothstep(.05,.03,abs(fract(across) - .5))")+xe("#5b2a2a","smoothstep(.05,.03,abs(fract(p.y * 6.5) - .5))"),dungarees:xe("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))"),jogger:xe("#ffffff","smoothstep(.05,.04,abs(p.z)) * smoothstep(.16,.18,m.x)")+xe("#ffffff","smoothstep(.43,.44,p.y) * .6"),silk:xe("#ffd98a","smoothstep(.23,.215,p.y)"),wetpants:xe("#5fd0f0","smoothstep(.03,.02,abs(p.z)) * smoothstep(.16,.18,m.x)")+xe("#ffc93c","smoothstep(.41,.42,p.y)"),snowpants:xe("#ffffff","smoothstep(.44,.49,abs(fract(p.y * 8.) - .5)) * .45")+xe("#ff9d5c","smoothstep(.02,.01,abs(p.x - .22)) * step(0., p.z)")};var me=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ne(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),pi=(n,t,e,i=0,s=0,r=0,a=16)=>new ce(n,t,e,a).translate(i,s,r),s0=(n,t,e,i=0,s=0,r=0,a=20)=>new ce(n,t,e,a,1,!0).translate(i,s,r),Bi=(n,t,e=0,i=0,s=0,r=14)=>new Te(n,t,r).translate(e,i,s),Ra=(n,t,e=0,i=0,s=0,r=20)=>new $t(n,t,6,r).rotateX(Math.PI/2).translate(e,i,s),cn=(n,t,e,i=0,s=0,r=0)=>new hn(n,t,e).translate(i,s,r),wh=(n,t=1,e=0)=>new ne(n,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,t,1).translate(0,e,0),Ah=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),fn=n=>[1,-1].flatMap(n),Nr=(n,t=.03)=>{let e=new Hn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ei(e,{depth:t,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:8}).translate(0,0,-t/2)},Vo=(n,t=.06)=>Nr(Array.from({length:11},(e,i)=>{let s=i/10*Math.PI*2,r=n*(i%2?.46:1);return[Math.sin(s)*r,Math.cos(s)*r]}),t),q2=(n,t=1.32)=>fn(e=>[[new vn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]]),r0=(n,t=1.3,e=.035)=>[new $t(.585,e,6,34).rotateX(Math.PI/2).scale(1.06,1.4,1).translate(0,t,.02),n],a0={divehelm:{at:[0,1.36,.03],pieces:()=>[[new $t(.6,.06,6,22).rotateX(Math.PI/2).translate(0,-.42,0),"#d99a3c"],[new ne(.72,18,7,0,Math.PI*2,0,1.05).translate(0,.02,-.02),"#e8ad4b"],[new ne(.715,14,8,2.75,3.93,.9,1.35).translate(0,.02,-.02),"#d99a3c"],[new $t(.4,.055,6,22).scale(1.22,.92,1).translate(0,-.08,.55),"#f4c566"],...Ah(8,n=>[me(.035,Math.cos(n)*.49,-.08+Math.sin(n)*.37,.59,1,1,.6,5),"#b57a2c"]),[pi(.09,.12,.14,0,.75,0,12),"#c98a34"],...fn(n=>[[new $t(.14,.035,6,16).rotateY(Math.PI/2).translate(n*.7,-.02,0),"#f4c566"]])]},climbhelm:{at:[0,1.62,.01],turn:[-.12,0,0],pieces:()=>[[wh(.53,.78),"#ff7a3a"],[Ra(.53,.035,0,0,0,28),"#d95a24"],...[-.2,0,.2].map(n=>[new $t(.42-Math.abs(n)*.3,.028,5,16,2.4).rotateY(Math.PI/2).rotateX(-.37).translate(n,.02,0),"#ffb07a"]),[cn(.2,.13,.1,0,.16,.5),"#5b606e"],[me(.07,0,.16,.57,1,1,.6,10),"#fff6b8"]]},glowcap:{at:[0,1.7,.02],turn:[-.08,0,.06],glow:!0,pieces:()=>[[pi(.15,.19,.22,0,.08,0,12),"#fff4dc"],[new ne(.5,18,9,0,Math.PI*2,0,1.65).scale(1,.78,1).translate(0,.17,0),"#2fa9cf"],...[[.2,.5,.2,.08],[-.24,.44,.16,.07],[.02,.42,.4,.075],[.33,.3,.24,.055],[-.1,.54,-.1,.08],[-.36,.3,-.12,.06],[.3,.36,-.2,.06]].map(([n,t,e,i])=>[me(i,n,t,e,1,.7,1,8),"#e9ffff"])]},ricecooker:{at:[0,1.68,.02],turn:[-.08,0,.05],pieces:()=>[[pi(.4,.37,.34,0,.16,0,22),"#fff6f0"],[Ra(.4,.03,0,.33,0),"#ff9db5"],[wh(.39,.45,.33),"#ffd9e2"],[cn(.17,.05,.1,0,.52,0),"#ff7f9d"],[cn(.2,.13,.03,0,.14,.385),"#5b606e"],[me(.028,-.05,.14,.405,1,1,.5,6),"#ff5d4d"],[me(.028,.05,.14,.405,1,1,.5,6),"#8fe07a"],...fn(n=>[[cn(.09,.05,.14,n*.42,.2,0),"#ff9db5"]])],moving:[{at:[.18,.52,-.12],pieces:()=>[[me(.07,0,0,0,1,1,1,7),"#ffffff"],[me(.05,.05,.1,0,1,1,1,7),"#ffffff"]],move:(n,t)=>{let e=t*.8%1;n.position.y=.5+e*.45,n.scale.setScalar(Math.sin(e*Math.PI)+.01)}}]},turban:{at:[0,1.66,.02],turn:[-.16,0,0],pieces:()=>[0,1,2,3].map(n=>[new $t(.44-n*.018,.058,6,22).rotateX(Math.PI/2+(n%2?.05:-.05)).translate(0,n*.062,-.01),n%2?"#c93a34":"#e2473f"]).concat([[Nr([[-.1,0],[0,.1],[.1,0],[0,-.08]],.04).translate(0,.14,.47),"#ffd35e"]])},santa:{at:[0,1.7,.02],turn:[-.12,0,.06],pieces:()=>[[new $t(.4,.085,6,22).rotateX(Math.PI/2),"#ffffff"],[Bi(.39,.4,0,.2,0,18),"#e8433f"],[Bi(.22,.42,0,0,0,14).rotateZ(-.7).translate(.14,.42,0),"#e8433f"],[me(.1,.34,.47,0),"#ffffff"]]},headset:{at:[0,1.36,0],pieces:()=>[[new $t(.62,.05,6,22,Math.PI),"#6c5bd0"],...fn(n=>[[new ce(.17,.17,.12,16).rotateZ(Math.PI/2).translate(n*.64,0,0),"#8a7ae8"],[new $t(.13,.04,6,16).rotateY(Math.PI/2).translate(n*.71,0,0),"#7ff0d8"],[Bi(.13,.22,n*.27,.66,0,4),"#8a7ae8"]])]},captain:{at:[0,1.7,.02],turn:[-.12,0,.04],pieces:()=>[[new ne(.56,20,8,0,Math.PI*2,0,1.5).scale(1.12,.55,.92).translate(0,.12,0),"#2f3a5c"],...fn(n=>[[Nr([[0,0],[.35,.34,.66,.1],[.4,.06,0,-.02]],.05).scale(n,1,1).translate(0,.1,.42),"#25304e"]]),[new $t(.5,.035,6,28).rotateX(Math.PI/2).scale(1.08,1,.9).translate(0,.1,0),"#ffd35e"],[me(.1,0,.26,.45,1,1,.5,9),"#fbf8ee"],...fn(n=>[[me(.026,n*.04,.27,.5,1,1,.6,6),"#33303a"],[new vn(.02,.24,3,5).rotateZ(n*.9).translate(0,.15,.47),"#fbf8ee"]])]},summitcap:{at:[0,1.66,.02],turn:[-.12,0,0],pieces:()=>[[wh(.5,.85),"#f6f8ff"],[new $t(.48,.09,6,22).rotateX(Math.PI/2),"#cfe0f5"],[me(.13,0,.48,0),"#cfe0f5"],...fn(n=>[[me(.14,n*.5,-.2,0,.5,1.3,.9),"#cfe0f5"]]),[Bi(.13,.2,0,.2,.46,4).scale(1,1,.4).translate(0,0,.28),"#5b9bd8"],[Bi(.06,.08,0,.26,.475,4).scale(1,1,.5).translate(0,0,.25),"#ffffff"]]},explorer:{at:[0,1.68,.02],turn:[-.1,0,.04],pieces:()=>[[pi(.62,.66,.04,0,0,0,26),"#d8b478"],[wh(.42,.8),"#e6c78f"],[Ra(.425,.045,0,.05,0),"#8a5a3a"],[me(.06,0,.36,0,1,.6,1,8),"#c79a5c"],[new ce(.1,.1,.04,14).rotateX(Math.PI/2).translate(0,.12,.43),"#ffd35e"],[cn(.02,.12,.02,0,.12,.46),"#e8433f"]]}},Y2=(n,t,e=.05)=>new ce(t,t*.92,e,18).rotateX(Math.PI/2).rotateY(n*.34).translate(n*.24,1.27,.615),o0={swim:()=>[...fn(n=>[[new $t(.15,.04,6,20).scale(1.15,.85,1).rotateY(n*.34).translate(n*.24,1.28,.61),"#2f7fc4"],[Y2(n,.14),"#a9ecff"]]),[cn(.12,.04,.04,0,1.3,.66),"#2f7fc4"],r0("#2f7fc4",1.32)],ski:()=>[[new ne(.46,20,9,.55,2.05,1.18,.62).scale(1.22,1,1.05).translate(0,1.27,.23),"#ff8f5c"],[new ne(.46,20,9,.66,1.83,1.27,.46).scale(1.24,1,1.09).translate(0,1.27,.23),"#8a6bf0"],[me(.05,-.2,1.36,.69,1.8,.5,.3,7),"#e8ddff"],r0("#4b4a5c",1.3,.045)],starry:()=>[...fn(n=>[[Vo(.2,.05).rotateY(n*.32).translate(n*.26,1.28,.62),"#ffd23e"],[Vo(.12,.03).rotateY(n*.32).translate(n*.27,1.28,.66),"#fff3b0"]]),...q2("#ffb52e"),[cn(.1,.03,.03,0,1.31,.66),"#ffb52e"]],heromask:()=>[...fn(n=>[[new $t(.17,.07,5,20).scale(1.15,.9,.5).rotateY(n*.36).translate(n*.23,1.28,.6),"#3f5fd0"],[Bi(.07,.16,0,0,0,4).scale(1,1,.4).rotateZ(n*-1).translate(n*.5,1.42,.46),"#3f5fd0"]]),[me(.09,0,1.3,.65,1.1,.8,.4,8),"#3f5fd0"]]},l0={tank:{at:[0,.68,-.42],pieces:()=>[...fn(n=>[[new vn(.13,.4,5,14).translate(n*.14,0,0),"#ffc93c"],[pi(.135,.135,.05,n*.14,-.08,0,14),"#4b5a6c"],[pi(.04,.05,.1,n*.14,.38,0,8),"#8a93a2"]]),[new $t(.14,.025,6,14,Math.PI).translate(0,.42,0),"#4b5a6c"],...fn(n=>[[new $t(.34,.022,5,14,1.6).rotateY(Math.PI/2).rotateX(-.2).translate(n*.27,-.02,.3),"#4b5a6c"]])]},climbbag:{at:[0,.68,-.42],pieces:()=>[[me(.3,0,0,0,1,1.15,.7,14),"#4fa36b"],[me(.2,0,-.12,-.17,1.1,.8,.6,12),"#66bd80"],[new vn(.09,.42,4,12).rotateZ(Math.PI/2).translate(0,.37,.02),"#ff9d5c"],[new $t(.14,.035,6,18).rotateY(.6).translate(.24,-.06,-.12),"#ffd35e"],...fn(n=>[[pi(.012,.012,.12,n*.16,.2,-.12,5),"#ffd35e"]]),[cn(.05,.62,.04,-.32,.06,-.04),"#a97a50"],[Nr([[-.18,0],[0,.09,.2,-.03],[0,.03,-.18,0]],.03).translate(-.32,.38,-.04),"#aeb6c6"]]},sharkfin:{at:[0,.7,-.33],pieces:()=>[[Nr([[.12,-.3],[-.1,.1,-.34,.28],[-.3,-.05,-.26,-.3],[0,-.36,.12,-.3]],.06).rotateY(Math.PI/2).translate(0,.05,-.06),"#7f97ae"],...[-.12,0,.12].map(n=>[cn(.012,.05,.02,.05,n-.14,-.12),"#5f7488"])]},guitar:{at:[0,.68,-.4],turn:[0,0,.55],pieces:()=>[[me(.24,0,-.22,0,1,.95,.32,14),"#e08a3c"],[me(.18,0,.06,0,1,.95,.4,14),"#e08a3c"],[new ce(.075,.075,.02,14).rotateX(Math.PI/2).translate(0,-.08,-.085),"#5b3a26"],[cn(.07,.62,.05,0,.5,-.03),"#8a5a3a"],[cn(.13,.17,.05,0,.87,-.03),"#6b4226"],[cn(.17,.03,.03,0,-.28,-.09),"#5b3a26"],...[-.02,0,.02].map(n=>[cn(.005,1.05,.005,n,.25,-.1),"#fff6e8"])]}},Hu={aodai:{bone:"hips",moving:[1,-1].map(n=>({at:[0,.44,n*.29],pieces:()=>[[cn(.44,.36,.02,0,-.17,0),"#e2473f"],[cn(.46,.03,.024,0,-.34,0),"#ffd35e"],[Vo(.06,.02).translate(0,-.2,n*.02),"#ffd35e"]],move:(t,e,i)=>{t.rotation.x=n*-(.12+i*.3+Math.sin(e*6)*i*.2)}}))},puffer:{bone:"chest",pieces:()=>[.52,.65,.78].map((n,t)=>[new $t(.3-t*.012,.085,6,22).rotateX(Math.PI/2).scale(1.08,.9,1).translate(0,n,.02),"@"]).concat([[cn(.03,.36,.03,0,.65,.42),"#fff6e8"]])},raincoat:{bone:"hips",pieces:()=>[[s0(.36,.52,.26,0,.36,.01,20),"@"],...[.32,.45].map(n=>[me(.03,0,n,.47-(n-.32)*.8,1,1,.5,6),"#ffffff"])]},hoodie:{bone:"chest",pieces:()=>[[new $t(.3,.1,6,20,Math.PI*1.1).rotateX(Math.PI/2).rotateY(Math.PI*-.05).scale(1.05,.9,1).translate(0,.84,-.06),"@"],[cn(.26,.13,.05,0,.56,.34),"@"],...fn(n=>[[pi(.012,.012,.16,n*.08,.74,.33,5),"#ffffff"]])]},tux:{bone:"chest",pieces:()=>[...fn(n=>[[Bi(.075,.13,0,0,0,4).rotateZ(n*1.571).translate(n*.065,.8,.34),"#e8433f"]]),[me(.03,0,.8,.36,1,1,1,7),"#c93a34"]]},skirt:{bone:"hips",alone:!0,pieces:()=>[[s0(.33,.56,.27,0,.34,0,24),"@"],[Ra(.555,.02,0,.21,0,26),"#fff6e8"],[Ra(.335,.03,0,.47,0,20),"#fff6e8"]]},tutu:{bone:"hips",alone:!0,pieces:()=>[0,1,2].map(n=>[new Te(.62-n*.05,.13,26,1,!0).translate(0,.37+n*.035,0),n%2?"#ffffff":"@"]).concat(Ah(9,n=>[me(.03,Math.sin(n)*.36,.46,Math.cos(n)*.36,1,1,1,6),"#fff3b0"]))},dungarees:{bone:"chest",pieces:()=>[[new ne(.355,12,6,1.02,1.1,1.05,.8).scale(1,1,1.05).translate(0,.57,.02),"@"],...fn(n=>[[new $t(.34,.032,5,14,2.5).rotateY(Math.PI/2).translate(n*.17,.55,.02),"@"],[me(.03,n*.16,.71,.34,1,1,.5,7),"#ffd35e"]]),[cn(.13,.09,.02,0,.56,.395),"#fff3d0"]]},mermaid:{bone:"hips",alone:!0,legless:!0,pieces:()=>[[new ne(.36,18,10).scale(1,.78,.95).translate(0,.3,0),"@"],[new ce(.24,.13,.3,14).rotateX(-1.05).translate(0,.1,.22),"@"],...Ah(9,n=>[me(.06,Math.sin(n)*.335,.4,Math.cos(n)*.32,1,.8,.6,7),"#fff3b0"]),...fn(n=>[[Nr([[0,0],[.4,.02,.5,.36],[.22,.34,0,.12]],.035).scale(n,1,1).rotateX(-.5).translate(0,.04,.36),"#7ff0d8"]])]}},Aa=n=>fn(t=>n(t).map(([e,i])=>[e,i,t])),ku={grip:()=>Aa(n=>[[me(.165,n*.185,.1,.09,.95,.72,1.28,12),"#ff7a3a"],[cn(.25,.05,.43,n*.185,.02,.1),"#3a3a44"],[pi(.15,.155,.13,n*.18,.19,.01,12),"#ff9d5c"],...[-.05,.03,.11].map(t=>[cn(.13,.018,.02,n*.185,.215-t*.5,t+.08),"#fff6e8"])]),flippers:()=>Aa(n=>[[me(.155,n*.185,.09,.06,1,.7,1.15,10),"#2f7fc4"],[Nr([[-.1,0],[-.22,.2,-.2,.46],[0,.54,.2,.46],[.22,.2,.1,0]],.025).rotateX(Math.PI/2).translate(n*.2,.035,.14),"#4fb0ea"],...[-.07,.07].map(t=>[cn(.022,.03,.36,n*.2+t,.06,.38),"#8fdcff"])]),beeslip:()=>Aa(n=>[[me(.18,n*.185,.1,.1,.98,.7,1.3,12),"#ffd04a"],...[.02,.14].map(t=>[new $t(.13,.025,5,12,Math.PI).translate(n*.185,.09,t+.06),"#3a3038"]),...[-.05,.05].map(t=>[me(.022,n*.185+t,.16,.27,1,1,.7,6),"#3a3038"]),...[-.05,.05].map(t=>[pi(.008,.008,.1,n*.185+t,.25,.22,4),"#3a3038"]),...[-.05,.05].map(t=>[me(.022,n*.185+t,.3,.22,1,1,1,6),"#ff8f3a"])]),glowshoe:()=>Aa(n=>[[me(.165,n*.185,.11,.09,.95,.7,1.28,12),"#ffffff"],[cn(.26,.055,.44,n*.185,.025,.1),"#7ff0ff"],[new $t(.12,.02,5,14).rotateX(1.2).translate(n*.185,.19,.04),"#ff7fe0"],[Vo(.05,.02).rotateY(n*1.4).translate(n*.335,.11,.08),"#fff06a"]]),boots:()=>Aa(n=>[[me(.17,n*.185,.1,.09,.95,.75,1.28,12),"#ffce3a"],[pi(.155,.15,.26,n*.175,.22,0,14),"#ffce3a"],[Ra(.155,.028,n*.175,.34,0,16),"#ffe58a"],[cn(.24,.035,.42,n*.185,.015,.1),"#e09a24"]]),clogs:()=>Aa(n=>[[cn(.25,.05,.44,n*.185,.075,.1),"#c98f5e"],...[-.02,.2].map(t=>[cn(.22,.06,.06,n*.185,.03,t),"#a8713f"]),[new $t(.13,.032,5,14,Math.PI).scale(1,.75,1).translate(n*.185,.1,.16),"#e8433f"]])},Th=(n,t,e,i=.03)=>fn(s=>[[me(i,s*n,t,e,1,1,.7,7),"#33303a"],[me(i*.36,s*n-i*.25,t+i*.4,e+i*.55,1,1,1,5),"#ffffff"]]),Wo={crab:{gait:"scuttle",pieces:()=>[[me(.2,0,.17,0,1.25,.72,.9),"#ff6b4a"],[me(.17,0,.13,.06,1.1,.5,.85,10),"#ff9a7a"],...fn(n=>[[pi(.02,.02,.1,n*.08,.32,.1,6),"#ff6b4a"],[me(.05,n*.08,.39,.1),"#ffffff"],[me(.028,n*.08,.4,.14,1,1,.7,7),"#33303a"],[me(.085,n*.31,.25,.12,1,1,.7,10),"#ff5236"],[Bi(.045,.12,0,0,0,5).rotateZ(n*-.5).translate(n*.34,.35,.12),"#ff5236"],[Bi(.035,.1,0,0,0,5).rotateZ(n*.4).translate(n*.27,.34,.12),"#ff5236"],...[-.06,.04].map(t=>[pi(.018,.012,.16,0,0,0,5).rotateZ(n*1).translate(n*.25,.06,t),"#e2472e"])])]},penguin:{gait:"waddle",pieces:()=>[[me(.2,0,.26,0,1,1.2,.95),"#3f4a66"],[me(.16,0,.22,.07,1,1.15,.85),"#ffffff"],[me(.17,0,.5,.02),"#3f4a66"],...fn(n=>[[me(.085,n*.06,.51,.1,1,1.1,.7,9),"#ffffff"]]),[Bi(.045,.1,0,0,0,7).rotateX(1.571).translate(0,.47,.21),"#ff9d3a"],...fn(n=>[[me(.07,n*.1,.03,.07,1,.4,1.4,8),"#ff9d3a"],[me(.09,n*.21,.27,0,.35,1.4,.9,8),"#35405a"],[me(.035,n*.12,.46,.14,1,.7,.5,7),"#ffb3b8"]]),...Th(.065,.53,.165,.026),[new $t(.15,.035,6,16).rotateX(1.571).translate(0,.38,.02),"#ff6b7f"]]},firefly:{gait:"fly",high:.85,glow:!0,pieces:()=>[[me(.1,0,.1,.06),"#4b3f5a"],[me(.13,0,.06,-.12,1,.95,1.25),"#fff06a"],...Th(.045,.13,.14,.03),...fn(n=>[[me(.13,n*.15,.19,-.02,1.1,.2,.65,9),"#d8f4ff"],[pi(.007,.007,.1,n*.04,.22,.1,4),"#4b3f5a"],[me(.02,n*.045,.28,.11,1,1,1,5),"#fff06a"]])]},starfriend:{gait:"spin",high:.12,pieces:()=>[[Vo(.24,.1).translate(0,.24,0),"#ffb03a"],...Ah(5,n=>[me(.022,Math.sin(n)*.14,.24+Math.cos(n)*.14,.07,1,1,.6,5),"#fff0d8"]),...Th(.055,.26,.075,.028),[new $t(.035,.009,4,8,Math.PI).rotateZ(Math.PI).translate(0,.215,.075),"#8a4a2a"]]},chick:{gait:"hop",pieces:()=>[[me(.18,0,.17,0,1,.95,1.05),"#ffe068"],[me(.14,0,.36,.05),"#ffe884"],[Bi(.035,.07,0,0,0,6).rotateX(1.571).translate(0,.35,.21),"#ff9b3d"],...Th(.055,.39,.165,.024),...fn(n=>[[me(.08,n*.17,.19,-.02,.4,.8,1.2,7),"#ffd24a"],[me(.04,n*.07,.01,.05,1,.4,1.4,6),"#ff9b3d"]]),...[-.03,0,.03].map(n=>[Bi(.014,.09,n,.52,.03,4),"#ffd24a"])]}};var he=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ne(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),ys=(n,t,e,i=0,s=0,r=0,a=14)=>new ce(n,t,e,a).translate(i,s,r),ts=(n,t,e=0,i=0,s=0,r=14)=>new Te(n,t,r).translate(e,i,s),Ur=(n,t,e=0,i=0,s=0)=>new $t(n,t,6,20).rotateX(Math.PI/2).translate(e,i,s),xs=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),Gu=(n,t=.03)=>{let e=new Hn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ei(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:7}).translate(0,0,-t/2)},h0=(n,t,e,i,s=0)=>Gu([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(n,n,n).rotateY(s).translate(t,e,i),Xo=(n,t=1.32)=>[1,-1].map(e=>[new vn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]),Vu={...a0,beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(n,t)=>{n.rotation.z=Math.sin(t*3.1)*.07,n.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(n,t)=>{n.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(n=>[[he(.075,n*.24,.37,.19,1,1,.6),"#ffffff"],[he(.045,n*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new $t(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[ys(.32,.29,.17,0,.07,0,24),"#ffc93c"],[Ur(.3,.035,0,0,0),"#ffe07a"],...xs(6,n=>[ts(.085,.22,Math.sin(n)*.28,.24,Math.cos(n)*.28,8),"#ffc93c"]),...xs(6,(n,t)=>[he(.042,Math.sin(n)*.28,.36,Math.cos(n)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...xs(6,(n,t)=>[he(.04,Math.sin(n+.52)*.32,.06,Math.cos(n+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[ys(.56,.58,.045,0,0,0,28),"#5a4bb0"],[ts(.36,.5,0,.25,0,20),"#6c5bd0"],[ts(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[Ur(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([n,t,e])=>[new Un(.05).translate(n,t,e),"#ffe27a"]),[he(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[ts(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((n,t)=>[Ur(.23-t*.062,.024,0,n,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...xs(7,(n,t)=>[he(.055,Math.cos(n)*.05,.57+t%3*.035,Math.sin(n)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[ys(.3,.29,.24,0,.1,0,22),"#ffffff"],...xs(6,n=>[he(.2,Math.sin(n)*.2,.32,Math.cos(n)*.2),"#fdfbf5"]),[he(.23,0,.42,0),"#ffffff"],[Ur(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[ys(.66,.7,.035,0,0,0,30),"#f2d58a"],[new $t(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new ne(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[Ur(.372,.045,0,.06,0),"#ff6f8f"],[he(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...xs(5,n=>[he(.05,.33+Math.cos(n)*.07,.16+Math.sin(n)*.07,.2,1,1,.6,7),"#fff6e8"]),[he(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([n,[t,e,i,s=t]])=>["plush"+n,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,a)=>{r.rotation.z=.06+Math.sin(a*2.6)*.05},pieces:()=>[...n==="lion"?xs(10,r=>[he(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[he(.23,0,.16,0,1,.92,.95),t],[he(.15,0,.15,.12,1,1,.7),e],[he(.22,0,.5,.02),t],[he(.1,0,.44,.18,1.15,.8,.8,10),n==="pig"?"#ff8fab":e],[he(.03,0,.47,.26,1.3,.9,1,7),n==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[he(.075,r*.16,.5+i*.5+.14,0,1,n==="bunny"?2.6:n==="koala"?1.3:1,.6,9),s],[he(n==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[he(.012,r*.08,.555,n==="panda"?.222:.206,1,1,1,5),"#ffffff"],[he(.085,r*.23,.2,.08,1,1,1,9),s],[he(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...xs(6,(n,t)=>[new ne(.4,6,9,n,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new ce(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[ys(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[he(.045,0,0,0,1,1,1,8),"#ff6b5e"],[he(.17,.17,0,0,1,.1,.32),"#ffd54a"],[he(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(n,t,e)=>{n.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let n=[[Ur(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,i=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let a=r/5*Math.PI*2;n.push([he(.05,i+Math.cos(a)*.055*Math.cos(e),.04+Math.sin(a)*.055,s-Math.cos(a)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}n.push([he(.036,i*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return n}}},Rh=(n,t,e,i=.05)=>new ce(t,e,i,18).rotateX(Math.PI/2).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.615),Wu={...o0,shades:()=>[[Rh(1,.165,.145),"#2d2b38"],[Rh(-1,.165,.145),"#2d2b38"],...Xo("#2d2b38"),[new vn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(n=>[he(.045,n*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[Rh(1,.18,.15),"#ff8f3a"],[Rh(-1,.18,.15),"#ff8f3a"],...[1,-1].map(n=>[new $t(.17,.028,6,20).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.63),"#fff6e8"]),...Xo("#fff6e8"),[new vn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(n=>[he(.045,n*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(n=>[[new $t(.15,.034,6,20).rotateY(n*.3).translate(n*.24,1.28,.61),"#6cb84e"],[he(.14,n*.24,1.28,.56,1,1,.62),"#ffffff"],[he(.065,n*.2,1.25,.645,1,1,.4),"#33303a"],[he(.02,n*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...Xo("#6cb84e"),[new vn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(n=>[[h0(.175,n*.25,1.28,.62,n*.32),"#ff4d7a"],[he(.035,n*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...Xo("#ff8fae"),[new vn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[he(.12,0,1.165,.69),"#ff3b3b"],[he(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(n=>xs(5,(t,e)=>[he(.13,n*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(n=>[[he(.1,n*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[he(.075,n*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[he(.045,n*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[he(.03,n*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new ce(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[he(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new $t(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new $t(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new ce(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[he(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[ys(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[he(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new vn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...Xo("#3b3a46",1.3)]},c0=(n,t,e,i)=>[[Gu(t.map(s=>s.map((r,a)=>a%2?r:r*n))),e],...i],Xu={...l0,angel:{at:[0,.74,-.36],moving:[1,-1].map(n=>({at:[n*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>xs(4,(e,i)=>[he(.1+(3-t)*.018,n*(.12+i*.13),.16+i*.07-t*.13-i*t*.035,-.01*t,1.5,.62,.35,7),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=n*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(n=>({at:[n*.04,0,0],pieces:()=>[...c0(n,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...c0(n,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[he(.1,n*.5,.4,0,1,1,.4,10),"#fff0a6"],[he(.055,n*.66,.27,0,1,1,.6,8),"#ffffff"],[he(.07,n*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=n*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[he(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new $t(.41,.05,6,20).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([n,t,e])=>[he(e,n,t,-.2+(n*n+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new $t(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[he(.2,0,.3,.55),"#ffd54a"],[ts(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(n=>[[he(.035,n*.1,.36,.71,1,1,.7,8),"#33303a"],[he(.13,n*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[ts(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[he(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[he(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[he(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[ts(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[ys(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[Gu([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[h0(.1,0,-.36,-.03),"#ffd94a"]],move:(n,t,e)=>{n.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(n=>[[ys(.12,.12,.4,n*.15,0,0,16),"#eef1f6"],[ts(.12,.18,n*.15,.29,0,16),"#ff5d4d"],[ys(.07,.1,.09,n*.15,-.24,0,12),"#7d8495"],[Ur(.122,.018,n*.15,.08,0),"#5fb3f0"],[he(.04,n*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new hn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(n=>({at:[n*.15,-.3,0],pieces:()=>[[ts(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[ts(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,i)=>{t.scale.set(1,.35+i*.9+Math.sin(e*40+n)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([n,t,e,i])=>({at:[0,0,0],pieces:()=>[[he(.19,n,t,-.12,1,1.18,1,14),e],[ts(.04,.05,n,t-.24,-.12,7),e],[he(.045,n-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[ys(.007,.007,Math.hypot(n,t-.25),0,Math.hypot(n,t-.25)/2,0,4).rotateZ(-Math.atan2(n,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,a)=>{s.rotation.z=Math.sin(r*1.4+i)*.07,s.rotation.x=-a*.3+Math.cos(r*1.1+i)*.05}}))}};var qu=new Map,Or=(n,t)=>(qu.has(n)||qu.set(n,t()),qu.get(n)),Ch=()=>Or("plain",()=>ee({vertexColors:!0,rim:.2})),Z2=()=>Or("sewn",()=>ee({vertexColors:!0,rim:.2})),$2=()=>Or("face",()=>new $e({vertexColors:!0})),Fr=new P,Yu=new zt,f0=new we;function ju(n,t=!1){let e=0,i=0;for(let{shape:u}of n)e+=u.attributes.position.count,i+=(u.index??u.attributes.position).count;let s={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*3)},r=t&&new Uint8Array(e*4),a=t&&new Uint8Array(e*4),o=new(e>65535?Uint32Array:Uint16Array)(i),l=0,c=0;for(let{shape:u,color:f,dye:d=0,glow:p=1,place:x,bone:m}of n){let{position:g,normal:_,color:M}=u.attributes,v=u.index;x&&f0.getNormalMatrix(x),f&&Eh(Yu.set(f),d).multiplyScalar(p);for(let E=0;E<g.count;E++){let b=l+E;Fr.fromBufferAttribute(g,E),x&&Fr.applyMatrix4(x),Fr.toArray(s.position,b*3),Fr.fromBufferAttribute(_,E),x&&Fr.applyMatrix3(f0).normalize(),Fr.toArray(s.normal,b*3),f||Eh(Yu.fromBufferAttribute(M,E),d).multiplyScalar(p),Yu.toArray(s.color,b*3),t&&(r[b*4]=m(Fr.fromBufferAttribute(g,E)),a[b*4]=255)}for(let E=0,b=(v??g).count;E<b;E++)o[c++]=l+(v?v.getX(E):E);l+=g.count}let h=new Ue().setIndex(new Ve(o,1));for(let[u,f]of Object.entries(s))h.setAttribute(u,new Ve(f,3));return t&&(h.setAttribute("skinIndex",new Ve(r,4)),h.setAttribute("skinWeight",new Ve(a,4,!0))),h}var Zu=new Map;function Ns(n,t,{base:e="#ffffff",dye:i=0,glow:s=1}={}){return Zu.has(n)||Zu.set(n,ju(t().map(([r,a])=>({shape:r,color:a==="@"?e:a,dye:i,glow:s})))),Zu.get(n)}var $u=(n,t,e,i,s=1,r=1,a=1,o=14)=>new ne(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i);function J2(n){return Ns("scarf-"+n.scarf+!!n.bell,()=>{let t=new $t(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(n.bell)return[[t.scale(1,.8,1).translate(0,.16,0),n.scarf],[$u(.085,0,.77,.33),"#ffce45"],[$u(.02,0,.745,.41),"#8a5a2b"]];let e=i=>new Te(.095,.2,10).scale(1,1,.5).rotateZ(i*.45).translate(i*.075,.7,.33);return[[t,n.scarf],[$u(.07,0,.81,.32),n.scarf],[e(1),n.scarf],[e(-1),n.scarf]]})}var K2={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},Ju=new Map;function j2(n,{index:t,attributes:e}){if(!Ju.has(n)){let i=new Ue().setIndex(t);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);Ju.set(n,i)}return Ju.get(n)}var d0=Math.PI*2,p0=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],u0=()=>Object.fromEntries(p0.map(n=>[n,[0,0,0]])),Q2=["hat","eyes","top","pants","shoes","back"],zi=class{constructor(t,e,{lite:i=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new de,this.body=new de,this.root.add(this.body),this.bones={};let a=[];for(let[o,l]of Object.entries(t.bones)){let c=new da,h=t.bones[l.parent];c.position.fromArray(l.at.map((u,f)=>u-(h?.at[f]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[o]=c,a.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new io(a),this.coat=Or("coat-"+this.animal,()=>ee({paint:n0(r),rim:.3})),this.skin=this.wear(this.animal+(i?"-lite":""),this.coat),this.shade(),this.scarf=this.pin("chest",J2(r),Ch()),this.faces={};for(let o of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+o],$2());l.visible=o==="calm",l.castShadow=!1,this.faces[o]=l}this.hand=new de,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=u0(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let i=new ua(this.library.geometry[t],e);return i.bind(this.skeleton,new Zt),i.frustumCulled=!1,this.body.add(i),i}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=j2(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=si.boned,this.shadow=t}pin(t,e,i){let s=new bt(e,i);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=t.dye??{},i=[...Q2.map(o=>(t[o]??"")+(e[o]??"")),this.animal].join();if(i===this.outfitKey)return;this.outfitKey=i,this.undress();let s=[],r=o=>Object.hasOwn(Hu,t[o]??"")?Hu[t[o]]:void 0;for(let o of["top","pants"]){let l=t[o],c=Ta[l],h=r(o);c&&(h?.alone||(this.garments[o]=this.wear(this.animal+"-"+o,Or("cloth-"+l+(e[o]??""),()=>ee({color:e0(c.color,e[o]),paint:i0[l],rim:.18})))),h&&this.hang(s,h.bone,"cut-"+l,{at:this.library.bones[h.bone].at,...h,loose:!0},e[o],c.color))}Vu[t.hat]&&this.hang(s,"head","hat-"+t.hat,Vu[t.hat],e.hat),Xu[t.back]&&this.hang(s,"chest","back-"+t.back,Xu[t.back]),Wu[t.eyes]&&s.push({shape:Ns("eyes-"+t.eyes,Wu[t.eyes]),bone:"head"});let a=this.legless=!!r("pants")?.legless;for(let o of[this.bones.legL,this.bones.legR])o.scale.setScalar(a?.01:1);!a&&Object.hasOwn(ku,t.shoes??"")&&s.push({shape:Ns("shoes-"+t.shoes,ku[t.shoes]),bone:"legs",dye:e.shoes}),this.scarf.visible=!s.length,s.length&&this.sew([...s,{shape:this.scarf.geometry,bone:"chest"}].sort((o,l)=>!!l.outline-!!o.outline))}undress(){for(let t of Object.values(this.garments))t.removeFromParent();this.trim?.geometry.dispose(),this.trim=void 0,this.garments={},this.moving=[]}sew(t){let e=Object.keys(this.library.bones),i=e.indexOf("legL"),s=e.indexOf("legR"),r=ju(t.map(l=>({...l,bone:l.bone==="legs"?c=>c.x>0?s:i:()=>e.indexOf(l.bone)})),!0),a=this.trim=this.garments.trim=new ua(r,Z2());a.bind(this.skeleton,new Zt),a.frustumCulled=!1;let o=t.filter(l=>l.outline).reduce((l,{shape:c})=>l+(c.index??c.attributes.position).count,0);a.castShadow=o>0,a.onBeforeShadow=()=>r.setDrawRange(0,o),a.onBeforeRender=()=>r.setDrawRange(0,1/0),a.customDepthMaterial=si.boned,this.body.add(a)}hang(t,e,i,{prop:s,pieces:r,at:a,turn:o=[0,0,0],size:l=1,move:c,moving:h=[],glow:u,loose:f},d=0,p){let x=new P(...a),m=new zn(...o),g=u?1.6:1,_=[...s?[this.library.geometry["prop-"+s]]:[],...r?[Ns(i,r,{base:p,glow:g})]:[]];if(!c){let E=f?void 0:new Zt().compose(x,new ke().setFromEuler(m),new P().setScalar(l));for(let b of _)t.push({shape:b,bone:e,place:E,dye:d,outline:!f});if(!h.length)return}let M=new de;f||(M.position.copy(x),M.rotation.copy(m),M.scale.setScalar(l)),M.position.sub(new P(...this.library.bones[e].at));let v=(E,b=[0,0,0])=>{let y=new bt(E,Ch());return y.position.fromArray(b),y.castShadow=!!c,M.add(y),y};if(c)for(let[E,b]of _.entries())v(d?Or(i+"-dye"+d+E,()=>ju([{shape:b,dye:d}])):b);h.forEach((E,b)=>{let y=v(Ns(i+b+"-dye"+d,E.pieces,{dye:d}),E.at);this.moving.push(S=>E.move(y,S,this.pace))}),c&&this.moving.push(E=>c(M,E,this.pace)),this.bones[e].add(M),this.garments[i]=M}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,i]of Object.entries(this.faces))i.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let i=e.userData.solid??=e.material;e.material=t?i:Or(i.uuid+"-faded",()=>{let s=ee({color:"#ffffff"});return s.copy(i),s.onBeforeCompile=i.onBeforeCompile,s.customProgramCacheKey=i.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,i={}){let r={target:u0(),lift:0,squash:1,lean:0,spin:0,mood:i.mood,rate:20},a=i.speed??0;this.pace=(this.pace??0)+(a-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let o=K2[this.animal];this.phase=(this.phase+t*o.rate*(.45+.55*a)*(a>.02?1:0))%(d0*8),a>.02?this.walk(r,o,a):this.idle(r,e,i.kind?0:1),i.kind&&tv[i.kind]?.(r,i.time??e,this,i),this.settle(r,t,e)}walk({target:t},e,i){let s=Math.sin(this.phase),r=arguments[0],a=.35+.65*i;if(e.hop||this.legless){let o=Math.max(0,s);r.lift=o*(e.hop?e.bounce:.16)*a,r.squash=1+o*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*a,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*a,t.legR[0]=-s*e.leg*a,t.armL[0]=-s*.75*a,t.armR[0]=s*.75*a,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*a,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*a,t.hips[1]=s*.12*a,t.hips[0]=.09*i;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,i){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!i)return;let a=r%9,o=Math.sin(Math.min(1,Math.max(0,(a-5.4)/2.4))*Math.PI);if(a<5.4||a>7.8)return;let l=Math.min(1,o*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,i){let s=1-Math.exp(-e*t.rate);for(let f of p0){let d=this.pose[f],p=t.target[f];for(let x=0;x<3;x++)d[x]+=(p[x]-d[x])*s;this.bones[f].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let a=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=a,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let o=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(o,this.squash,o);let l=this.spring,c=Math.min(e,.033);if(c>0){let f=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-f*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-a/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let u=(i+this.seed*977)%4300;this.mood(t.mood??(u<120||u>260&&u<350?"sleepy":"calm"))}dispose(){this.hold(null),this.undress(),this.root.removeFromParent(),this.skeleton.dispose()}},Ku=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)},tv={wave({target:n},t){n.armR=[-.55,0,1.45+Math.sin(t/75)*.4],n.head[2]=-.14,arguments[0].mood??="happy"},sit(n,t){let{target:e}=n;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,n.lift=-.14},ride(n,t,e,i){let{target:s}=n,r=i.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,n.lift=0,n.rate=30,i.quick&&(n.mood??="happy")},whee(n,t,e,i){let{target:s}=n,r=i.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],i.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,n.mood??=r?"happy":void 0,n.lift=-.1},aim(n,t,e,i){let{target:s}=n,r=i.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,n.rate=24},row(n,t,e,i){let{target:s}=n,r=Math.sin(i.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,n.rate=18},perch(n,t){let{target:e}=n;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,n.lift=Math.abs(Math.sin(t/210))*.02,n.mood??="happy"},swim(n,t,e,i){let{target:s}=n,r=t/(i.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=i.quick?.5:.08,s.head[0]=i.quick?-.5:-.06,n.lift=Math.sin(t/480)*.05,n.rate=14},dive(n,t,e,i){let{target:s}=n,r=i.quick?1:0,a=Math.sin(t/(r?105:380)),o=t/(r?330:900);s.hips[0]=r*1.02+.06,s.head[0]=r*-.86,s.hips[2]=Math.sin(t/760)*.06,s.legL[0]=a*(r?.55:.25)+r*.2,s.legR[0]=-a*(r?.55:.25)+r*.2,s.armL=[-.5-r*.7+Math.sin(o)*.5,0,-.75-Math.cos(o)*.5],s.armR=[-.5-r*.7+Math.sin(o)*.5,0,.75+Math.cos(o)*.5],i.reach&&(s.armL=[-1.7,0,.15],s.armR=[-1.7,0,-.15],s.hips[0]=.7),i.stung&&(s.hips[2]=Math.sin(t/40)*.16,n.mood="dizzy"),n.lift=r*.12,n.rate=9},fish(n,t){let{target:e}=n,i=Math.min(1,t/520),s=i<1?Math.sin(i*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.hips[0]=.5*e,n.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],n.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],n.target.head[0]=-.1*e,n.squash=1-.1*e,n.mood="happy"},pour(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.armR=[-1.5+e*.2,0,.1],n.target.armL[2]=-.3,n.target.hips[0]=.16*e,n.mood="happy"},carry({target:n}){n.armR=[-1.15,0,.1]},haul({target:n}){n.armR[2]=.15,n.hips[2]+=-.07},hug(n,t){let{target:e}=n;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,n.mood??="love",n.squash=1+Math.sin(t/170)*.035},bonk(n,t,e,i){let s=i.depth??0;n.target.armR=[-2.75+s*1.7,0,.1],n.target.armL=[-1.1,0,.2],n.target.hips[0]=-.12+s*.3,n.mood??="happy",n.rate=34},bonked(n,t,e,i){let s=i.depth??0;n.squash=1-s*.24,n.target.armL[2]=-.9*s,n.target.armR[2]=.9*s,n.target.head[0]=.3*s,n.mood="dizzy",n.rate=34},toss(n,t){let e=t/420,i=Math.sin(Math.min(1,e)*Math.PI);n.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],n.target.hips[1]=.35-Math.min(1,e)*.6,n.lift=i*.06,n.rate=30},splat(n,t){let e=Math.max(0,1-t/900);n.target.head[2]=Math.sin(t/55)*.26*e,n.target.armL[2]=-.8*e,n.target.armR[2]=.8*e,n.squash=1-e*.12,n.mood="dizzy",n.rate=30},smitten(n,t){let e=Math.max(0,1-t/1250);n.lift=Math.abs(Math.sin(t/130))*.24*e,n.target.armL=[-.4*e,0,-1.4*e],n.target.armR=[-.4*e,0,1.4*e],n.mood="love"},squat(n,t){let e=Ku(t/180)*(1-Ku((t-1060)/180));n.target.legL=[-1*e,0,-.4*e],n.target.legR=[-1*e,0,.4*e],n.target.hips[0]=.3*e,n.target.armL[0]=n.target.armR[0]=-.9*e,n.target.head[2]=Math.sin(t/38)*.06*e,n.lift=-.13*e,n.squash=1-.1*e,n.mood=t<1e3?"sleepy":"happy"},cheer(n,t,e){let i=Math.abs(Math.sin(t/190));n.lift=i*.42,n.squash=1+i*.08-(i<.2?.12:0),n.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],n.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],n.target.legL[2]=-.25*i,n.target.legR[2]=.25*i,n.spin=Ku(t%2280/900)*d0,n.mood="happy",n.rate=30},hold(n,t){n.target.armL=[-1.25,0,.35],n.target.armR=[-1.25,0,-.35],n.target.head[0]=.12+Math.sin(t/900)*.04},write(n,t){n.target.armL=[-1.1,0,.3],n.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],n.target.head[0]=.28},deal(n,t){n.target.armL=[-1.2,0,.3],n.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],n.rate=30},slam(n,t){let e=Math.min(1,t/650),i=Math.sin(Math.min(1,e/.55)*Math.PI);n.target.armR=[e<.4?-2.9:-1.1,0,-.1],n.lift=i*.3,n.squash=e>.5&&e<.72?.86:1,n.target.hips[0]=e>.4?.22:-.1,n.mood="happy",n.rate=30},draw(n,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);n.target.armR=[-.9-e*.7,0,-.2],n.target.hips[0]=e*.2},shake(n,t){n.target.armL=[-1.7,0,.5],n.target.armR=[-1.7,0,-.5],n.target.armL[0]+=Math.sin(t/48)*.35,n.target.armR[0]+=Math.sin(t/48)*.35,n.target.hips[2]=Math.sin(t/96)*.1,n.mood="happy",n.rate=34},think({target:n},t){n.armR=[-2.05,0,-.7],n.head[2]=.13+Math.sin(t/600)*.04,n.head[0]=.06}};var qo=class{constructor(t,e){let{pieces:i,gait:s,high:r=0,glow:a}=Wo[t];Object.assign(this,{id:t,gait:s,high:r,x:void 0,z:0,heading:0,pace:0,phase:Math.random()*6}),this.root=new bt(Ns("buddy-"+t,i,{glow:a?1.35:1}),Ch()),this.root.castShadow=!r,this.root.rotation.order="YXZ",this.scale=e*1.25,this.root.scale.setScalar(this.scale)}follow(t,e,i,s,r,a=0){let l=r+2.45,c=i+Math.sin(l)*.72,h=s+Math.cos(l)*.72;(this.x===void 0||Math.hypot(c-this.x,h-this.z)>4)&&(this.x=c,this.z=h);let u=Math.hypot(c-this.x,h-this.z),f=u>.06?u*(1-Math.exp(-t*4.2)):0;if(f){let d=Math.atan2(c-this.x,h-this.z);this.x+=(c-this.x)/u*f,this.z+=(h-this.z)/u*f,this.heading+=Math.atan2(Math.sin(d-this.heading),Math.cos(d-this.heading))*(1-Math.exp(-t*9))}else this.heading+=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading))*(1-Math.exp(-t*2));this.pace+=(Math.min(1,f/Math.max(t,.001)/1.6)-this.pace)*Math.min(1,t*8),this.phase+=t*(4+this.pace*12),this.floor=this.floor===void 0?a:this.floor+(a-this.floor)*(1-Math.exp(-t*8)),this.pose(e/1e3)}pose(t){let{root:e,phase:i,pace:s,scale:r}=this,a=Math.sin(i),o=0,l=0,c=0,h=0,u=1;switch(this.gait){case"scuttle":l=Math.PI/2*Math.min(1,s*1.6),c=a*.1*s,o=Math.abs(a)*.03*s,u=1+Math.sin(t*3)*.03;break;case"waddle":c=a*.2*s+Math.sin(t*1.4)*.03,o=Math.abs(a)*.03*s;break;case"fly":o=Math.sin(t*2.3)*.13,l=Math.sin(t*1.1)*.5*(1-s),h=s*.25,c=Math.sin(t*17)*.05;break;case"spin":o=Math.abs(Math.sin(i*.5))*.16*(.25+s),c=Math.sin(t*1.6)*.16,l=s>.3?Math.sin(i*.5)*.7:0;break;default:o=Math.max(0,a)*.16*s,u=1+a*.08*s+Math.sin(t*3.4)*.02}e.position.set(this.x,this.floor+this.high*r+o,this.z),e.rotation.set(h,this.heading+l,c),e.scale.set(r/Math.sqrt(u),r*u,r/Math.sqrt(u))}dispose(){this.root.removeFromParent()}};var Yo=new P;function Hi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yo.copy(t),Yo[i]=0,Yo.normalize();let c=.5*a/(a+o),h=1-Yo.angleTo(n)/l;return Math.sign(Yo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ca=class n extends hn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new P,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=Hi(x,c,"z","y",r,i),d[_+1]=1-Hi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-Hi(x,c,"z","y",r,i),d[_+1]=1-Hi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-Hi(x,c,"x","z",r,t),d[_+1]=Hi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Hi(x,c,"x","z",r,t),d[_+1]=1-Hi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Hi(x,c,"x","y",r,t),d[_+1]=1-Hi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=Hi(x,c,"x","y",r,t),d[_+1]=1-Hi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Pa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=m0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=m0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function m0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Zn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ev=new Float64Array(1),D3=new Int32Array(ev.buffer);var Re=40,dt=n=>(n-fi/2)/Re,gt=n=>(n-ui/2)/Re,ki=n=>n*Re+fi/2,_s=n=>n*Re+ui/2,Ia=.66,g0=.4;function Ph(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Zo(n,t,e){let i=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:n.x+Math.cos(i)*58,y:n.y+Math.sin(i)*54,heading:Math.atan2(-Math.cos(i),-Math.sin(i))}}var Ms={width:40,depth:30},Ih=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function nv(n,t){n.beginPath(),n.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[i,s]=t[e],[r,a]=t[e+1];n.quadraticCurveTo(i,s,e===t.length-2?r:(i+r)/2,e===t.length-2?a:(s+a)/2)}t.length===2&&n.lineTo(...t[1])}function x0(n=1){let t=document.createElement("canvas");t.width=2048*n,t.height=1536*n;let e=t.getContext("2d"),i=t.width/(Ms.width*Re);e.scale(i,i),e.translate(-ki(-Ms.width/2),-_s(-Ms.depth/2));let s=ki(-Ms.width/2),r=_s(-Ms.depth/2),a=Ms.width*Re,o=Ms.depth*Re,l=Ph(11);e.fillStyle="#a5d46a",e.fillRect(s,r,a,o);for(let f=0;f<520;f++){let d=s+l()*a,p=r+l()*o,x=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,x),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-x,p-x,x*2,x*2)}e.lineCap=e.lineJoin="round";for(let f=0;f<6200;f++){let d=s+l()*a,p=r+l()*o,x=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-x*.6,d+(l()-.5)*4,p-x),e.stroke()}for(let[f,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=f,e.lineWidth=d;for(let p of Ih)nv(e,p),e.stroke()}let c=[...Object.values(Gn).map(({x:f,y:d})=>[f,d,88]),[on.x,on.doorY+8,34],[di.x,di.y+10,62]];for(let[f,d,p]of c)for(let[x,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(f,d,p+x,(p+x)*.92,0,0,Math.PI*2),e.fill();for(let f=0;f<700;f++){let d=Ih[Math.floor(l()*Ih.length)],p=Math.floor(l()*(d.length-1)),x=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*x+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*x+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[f,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(je.x,je.y,je.rx+f,je.ry+f,0,0,Math.PI*2),e.fill();let h=(f,d,p,x,m=.3)=>{e.save(),e.translate(f+p*.28,d-x*.3),e.scale(p,x);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[f,d]of nr)h(f,d,58,48,.36);for(let f of Object.values(Gn))h(f.x,f.y,62,56,.34);h(on.x,on.y,94,74,.4),h(di.x,di.y-12,70,40,.36);for(let f=0;f<420;f++){let[d,p]=nr[Math.floor(l()*nr.length)],x=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(x,m,2.6,1.6,l()*3,0,7),e.fill()}let u=new vi(t);return u.colorSpace=Ke,u.anisotropy=4,u}function Qu(n,t){return Math.hypot((n-je.x)/(je.rx+26),(t-je.y)/(je.ry+26))<1||Object.values(Gn).some(e=>Math.hypot(e.x-n,e.y-t)<94)||Math.abs(n-on.x)<72&&Math.abs(t-on.y)<78||Math.hypot(n-di.x,t-di.y)<72?!1:!Ih.some(e=>e.some((i,s)=>{if(!s)return!1;let r=e[s-1],a=i[0]-r[0],o=i[1]-r[1],l=Math.min(1,Math.max(0,((n-r[0])*a+(t-r[1])*o)/(a*a+o*o)));return Math.hypot(n-r[0]-a*l,t-r[1]-o*l)<38}))}var Mt=(n,t,e,i=0,s=0,r=0,a=.05,o=2)=>new Ca(n,t,e,o,Math.min(a,n/2.01,t/2.01,e/2.01)).translate(i,s,r),pt=(n,t,e,i=0,s=0,r=0,a=20)=>new ce(n,t,e,a).translate(i,s,r),kt=(n,t=0,e=0,i=0,s=12)=>new ne(n,s,Math.ceil(s*.7)).translate(t,e,i);function Et(n){return Pa(n.map(([t,e])=>{let i=t.index?t.toNonIndexed():t,s=new zt(e).toArray(),r=new Float32Array(i.attributes.position.count*3);for(let a=0;a<r.length;a+=3)r.set(s,a);return i.setAttribute("color",new Ve(r,3)),i.deleteAttribute("uv"),i}))}var Lh={point:{value:new Be(0,0,0,0)}};function On(n){let t=n.onBeforeCompile;n.onBeforeCompile=i=>{t(i),i.uniforms.uFocus=Lh.point,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=n.customProgramCacheKey;return n.customProgramCacheKey=()=>e()+"|see",n}function Gi(n,t,e){let i=new Ge(n,Ri(t),e.length),s=new Zt,r=new ke,a=new P(0,1,0);return e.forEach(({x:o,y:l=0,z:c,turn:h=0,size:u=1,tall:f=u,color:d},p)=>{i.setMatrixAt(p,s.compose(new P(o,l,c),r.setFromAxisAngle(a,h),new P(u,f,u))),d&&i.setColorAt(p,new zt(d))}),i.computeBoundingSphere(),i}function td(n){let t=new Fn({uniforms:{uTime:Oi},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(n.rx/Re).toFixed(3)}, ${(n.ry/Re).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new bi(1,56).rotateX(-Math.PI/2).scale(n.rx/Re,1,n.ry/Re),i=new bt(e,t);return i.position.set(dt(n.x),.035,gt(n.y)),i}function sr(n,{width:t=256,height:e=72,ink:i="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,t,e),o.fillStyle=i,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(n,t/2,e/2+2,t-12);let l=new vi(a);return l.colorSpace=Ke,new $e({map:l})}function iv(n){let t=Gn[n].color,e=new zt(t),i="#"+e.clone().lerp(new zt("#ffffff"),.3).getHexString(),s=[[pt(.98,1,.1,0,.6,0,36),"#c98f5b"],[pt(.88,.88,.03,0,.66,0,36),t],[pt(.68,.68,.012,0,.68,0,36),i],[pt(.64,.64,.014,0,.681,0,36),t],[pt(.12,.17,.56,0,.3,0),"#a87148"],[pt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(n==="baucua"&&s.push([pt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new ne(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[kt(.05,0,r+.28,0),"#f3c45b"]),n==="loto"&&(s.push([Mt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[Mt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[pt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((a,o)=>s.push([kt(.065,Math.cos(o*1.26)*.085,r+.22,-.15+Math.sin(o*1.26)*.085,10),a]))),n==="blackjack"||n==="tienlen"){s.push([Mt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[Mt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let a=0;a<4;a++)s.push([Mt(.2,.01,.28).rotateY((a-1.5)*-.3).translate(.05+a*.16,r+.012+a*.008,.06+Math.abs(a-1.5)*.05),a%2?"#fffdf5":"#fff5dd"])}return Et(s)}var sv=n=>Et([[pt(.25,.22,.08,0,.26,0),"#b77d50"],[new ne(.24,16,8).scale(1,.28,1).translate(0,.31,0),n],...[0,1,2].map(t=>[pt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function rv(n,t,e,i,s,r){let a=new Hn([new At(-n/2,0),new At(n/2,0),new At(0,t)]);return new Ei(a,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(i,s,r-(e-.16)/2)}function av(n){let t=new de,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let u=(l+.5)/5;e.push([Mt(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-u*1.32),1.32+u*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let i=new bt(Et([[Mt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[Mt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[rv(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[Mt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[Mt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[Mt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[Mt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[Mt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[kt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[Mt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[Mt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[kt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[kt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[Mt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),ee({vertexColors:!0})),s=new $e({color:"#9fd8e0"}),r=new bt(Et([-.76,.76].map(l=>[Mt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),a=new bt(Et([-.76,.76].flatMap(l=>[[Mt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[Mt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),ee({vertexColors:!0})),o=new bt(n.geometry["prop-heart"],ee({vertexColors:!0,rim:.4}));return o.scale.setScalar(1.35),o.position.set(0,1.5,.92),t.add(i,r,a,o),t.position.set(dt(on.x),0,gt(on.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:o}}function ov(n){let t=new de,e=[];for(let o=0;o<8;o++){let l=-1.05+o*.3,c=o%2?"#fff6e2":"#ef7a63";e.push([Mt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[kt(.15,l,2.11,.62,10),c])}let i=n.geometry["prop-fish"],s=new bt(Et([[Mt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[Mt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(o=>[Mt(.46,.5,.05,o,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(o=>[[pt(.05,.055,2.32,o,1.16,.55,9),"#96633f"],[pt(.05,.055,2.5,o,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(o=>[Mt(.7,.16,.46,o,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(o=>[Mt(.6,.05,.36,o,.95,.32,.02),"#eefaff"])]),ee({vertexColors:!0}));t.add(s);let r=ee({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([o,l],c)=>{let h=new bt(i,r);h.position.set(o,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let a=new bt(new an(1.15,.32),sr("QU\u1EA6Y H\xC0NG"));return a.position.set(0,.42,.655),t.add(a),t.position.set(dt(di.x),0,gt(di.y)-.55),t}function lv(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},n}function y0(n,{detail:t=1}={}){let e=new de,i=Ph(5),s=new bt(new an(Ms.width,Ms.depth).rotateX(-Math.PI/2),lv(new wi({map:x0(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=ee({vertexColors:!0}),a=On(ee({vertexColors:!0,sway:.022,rim:.34})),o=On(ee({vertexColors:!0})),l=t<1?new Proxy(n.geometry,{get:(z,L)=>z[L+"-far"]??z[L]}):n.geometry,c=nr.map(([z,L],O)=>({x:dt(z),z:gt(L),turn:i()*6,size:(L>380?.62:.78)+i()*.12,pink:O%3!==1}));e.add(Gi(l["prop-trunk"],o,c),Gi(l["prop-sakura"],a,c.filter(z=>z.pink)),Gi(l["prop-leafy"],a,c.filter(z=>!z.pink)));let h=c.filter(z=>!z.pink).flatMap(z=>Array.from({length:7},()=>{let L=i()*6.28,O=i();return{x:z.x+Math.cos(L)*z.size*(1.05-O*.3),y:z.size*(1.5+O),z:z.z+Math.sin(L)*z.size*(1.05-O*.3),size:.1}}));e.add(Gi(kt(1,0,0,0,9),On(ee({color:"#ec5b4d"})),h));let u=[],f=[];for(let z=0;z<34;z++){let L=z%2?1:-1;u.push(z<22?{x:-11.6+z*1.12,z:-7.35-i()*.5,turn:i()*6,size:.8+i()*.5}:{x:L*(11.9+i()*.5),z:-6+(z-22)*1.05,turn:i()*6,size:.8+i()*.5})}for(let z=0;z<30;z++){let L=z/30*Math.PI*2;f.push({x:dt(je.x+Math.cos(L)*(je.rx+7)),z:gt(je.y+Math.sin(L)*(je.ry+7)),turn:i()*6,size:.38+i()*.3})}let d=({x:z,z:L})=>Math.hypot(z-dt(ii.top),L+7)>2&&Math.hypot(z-11.5,L-gt(ii.right))>2&&Math.hypot(z+11.5,L-gt(ii.left))>2;e.add(Gi(l["prop-bush"],a,u.filter(d)),Gi(l["prop-rock"],r,f));let p=(z,L,O,G,rt)=>new hn(z,L,O).translate(G,rt,0),x=Et([[pt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[kt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,_=(z,L,O,G)=>{let rt=Math.max(1,Math.round((L-z)/g));for(let st=0;st<rt;st++){let X=z+(L-z)*st/rt;m.push(G?{x:O,z:X+g,turn:G}:{x:X,z:O})}},M=1.05;for(let[z,L]of[["top",-6.3],["bottom",6.3]]){let O=dt(ii[z]);_(-10.55,O-M,L,0),_(O+M,10.55,L,0)}for(let[z,L]of[["left",-10.55],["right",10.55]]){let O=gt(ii[z]);_(-6.3,O-M,L,Math.PI/2),_(O+M,6.3,L,Math.PI/2)}e.add(Gi(x,r,m));let v=Pa([-.05,0,.05].map((z,L)=>new Te(.022,.17+L%2*.07,3).translate(z,.09,L%2*.03))),E=Array.from({length:5},(z,L)=>[new ne(.052,5,2).scale(1,.45,1).translate(Math.cos(L*1.257)*.06,.2,Math.sin(L*1.257)*.06),"#ffffff"]),b=Et([...E,[kt(.036,0,.215,0,4),"#ffc845"],[pt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),y=[],S=[];for(;y.length<620*t;){let z=i()*960-30,L=i()*600-20;Qu(z,L)&&y.push({x:dt(z),z:gt(L),turn:i()*6,size:.8+i()*.7,color:i()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let z=30+i()*840,L=30+i()*500;if(!Qu(z,L))continue;let O=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(i()*4)];for(let G=0;G<3;G++)S.push({x:dt(z+i()*26),z:gt(L+i()*20),turn:i()*6,size:.8+i()*.5,color:O})}e.add(Gi(v,ee({sway:.35,rim:.1}),y),Gi(b,ee({vertexColors:!0,sway:.16,rim:.1}),S));let C=td(je);e.add(C);let A=Et([[new ce(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[kt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[kt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(Gi(A,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([z,L,O],G)=>({x:dt(je.x+z),y:.05,z:gt(je.y+L),size:O,turn:G*2}))));let R=Et([...[0,1,2].map(z=>[pt(.012,.018,.7+z*.12,(z-1)*.1,.35,z%2*.08,5),"#6fa650"]),...[0,1,2].map(z=>[new vn(.04,.13,3,7).translate((z-1)*.1,.72+z*.1,z%2*.08),"#9b6a45"])]);e.add(Gi(R,ee({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([z,L],O)=>({x:dt(je.x+z),z:gt(je.y+L),turn:O,size:1}))));let N=[0,1,2].map(z=>{let L=new bt(l["prop-fish"],r);return L.scale.setScalar(1.05-z*.15),e.add(L),L}),D=[];for(let[z,L]of Object.entries(Gn)){let O=new bt(iv(z),r);O.position.set(dt(L.x),0,gt(L.y)),e.add(O);for(let G=0;G<L.capacity;G++){let rt=Zo(L,G,L.capacity);D.push({x:dt(rt.x),z:gt(rt.y),color:L.color})}}e.add(Gi(sv("#fff1dc"),r,D.map(({color:z,...L})=>L)));let H=av(n);e.add(H.group,ov(n));let q=new bt(Et([[Mt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[Mt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[Mt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[Mt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(z=>[[Mt(.09,.42,.46,z,.21,0,.03),"#96633f"],[Mt(.09,.66,.08,z,.72,-.31,.03),"#96633f"]])]),r);q.position.set(dt(415),0,gt(80));let V=new bt(Et([[pt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[pt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[pt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[pt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);V.position.set(dt(448),0,gt(78));let W=new bt(new ne(.14,12,9).translate(0,2.12,0),new $e({color:"#ffe9a3"}));return W.position.copy(V.position),e.add(q,V,W),e.traverse(z=>{z.isMesh&&(z.matrixAutoUpdate=N.includes(z)||z===H.heart,z.updateMatrix())}),{group:e,update(z,L){N.forEach((G,rt)=>{let st=z/(4200+rt*900)+rt*2.1,X=.42+rt*.16;G.position.set(dt(je.x)+Math.cos(st)*je.rx/Re*X,-.1,gt(je.y)+Math.sin(st)*je.ry/Re*X),G.rotation.y=-st+Math.sin(z/160+rt)*.12});let O=L.houseActive?1.35+Math.abs(Math.sin(z/170))*.35:1.35+Math.sin(z/900)*.04;H.heart.scale.setScalar(O),H.glass.color.set(L.houseActive||L.visitors.length?"#ffd978":"#9fd8e0")}}}var La=1e3,mi={left:Ae.left-La,top:Ae.top-La,width:Ae.right-Ae.left+La*2,height:Ae.bottom-Ae.top+La*2},cv=(n,t)=>Sn.some(e=>Math.abs(n-e.x)<122&&Math.abs(t-e.y-31)<123)||Math.abs(n-ms.x)<100&&Math.abs(t-ms.y)<84,hv=(n,t,e=1.16)=>Math.hypot((n-ln.x)/ln.rx,(t-ln.y)/ln.ry)<e,fv=(n,t)=>n>-14&&n<fi+14&&t>-14&&t<ui+14;function uv(n){let t=n<1?16:12,e=Math.ceil(mi.width/t),i=Math.ceil(mi.height/t),s=new Uint8Array(e*i*4),r=Object.fromEntries(Object.entries(hi).map(([u,{color:f}])=>[u,new zt(f).convertLinearToSRGB().toArray()])),a=Object.values(hi).filter(({r:u})=>u),o=(u,f,d)=>{let p=Math.min(1,Math.max(0,(d-u)/(f-u)));return p*p*(3-2*p)},l=xn(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let u=0;u<i;u++)for(let f=0;f<e;f++){let d=mi.left+(f+.5)*t,p=mi.top+(u+.5)*t,x=[0,0,0],m=(u*e+f)*4,g=Math.sin(p/130)*46,_=Math.sin(d/150)*46;for(let[E,b]of c)r[gs({x:d+E+g,y:p+b+_})].forEach((y,S)=>{x[S]+=y/c.length});let M=(.97+l()*.05)*255,v=.8*Math.max(0,...a.map(E=>1-o(E.r*.5,E.r+24,Math.hypot(d-E.x,p-E.y))));for(let E=0;E<3;E++)s[m+E]=Math.min(255,x[E]*M*(1+v*.05)+v*[13,13,4][E]);s[m+3]=Math.min(255,er(d,p,128)*2)}let h=new Ji(s,e,i);return h.magFilter=h.minFilter=wn,h.needsUpdate=!0,h}function dv(){let n=xn(5),t=new Uint8Array(256*256*4);for(let i=0;i<t.length;i+=4)t.fill(n()*256,i,i+4);let e=new Ji(t,256,256);return e.wrapS=e.wrapT=sa,e.magFilter=e.minFilter=wn,e.needsUpdate=!0,e}function pv(n){let t=new wi({color:"#ffffff"}),e={value:uv(n)},i={value:dv()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=i,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${Re}. + vec2(${fi/2}., ${ui/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${mi.left}., ${mi.top}.)) / vec2(${mi.width}., ${mi.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${ln.x}., ${ln.y}.)) / vec2(${ln.rx}., ${ln.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${Ir-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${ps.base}.${ps.waves.map(([u,f])=>` + sin(at.x / ${f}.) * ${u}.`).join("")}), distance(at, vec2(${ze.x}., ${ze.y}.)) - ${ze.r}.);
        float dry = smoothstep(${Ir-40}., ${Ir+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,a,o]=[dt(mi.left),dt(mi.left+mi.width),gt(mi.top),gt(mi.top+mi.height)],l={x:11.2,z:6.9},c=new bt(Pa([[s,r,a,-l.z],[s,r,l.z,o],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,u,f,d])=>new an(u-h,d-f).rotateX(-Math.PI/2).translate((h+u)/2,0,(f+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function mv(){let n=xn(31),t=[],e=hi.beach.tree;for(let i=Ae.top-560;i<Ae.bottom+380;i+=84)for(let s=Ae.left-620;s<Ae.right+620;s+=92){if(s>Ae.left+10&&s<Ae.right-10&&i>Ae.top+10&&i<Ae.bottom-10)continue;let r={x:s+(n()-.5)*60,y:i+(n()-.5)*54,size:1+n()*.5,turn:n()*6.28},a=hi[gs(r)].tree??"leafy";(a!==e||r.y<kn(r.x)-90)&&t.push({...r,kind:a})}return t}var gv=()=>Et([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([n,t,e,i],s)=>{let r=(s-2)*.035,a=[];for(let o=0;o<e;o+=.55)a.push([new ce(i*.93,i,.53,7,1,o+.55<e).translate(n+r*o,o+.27,t),s%2?"#8cc65a":"#7ab84e"],[new ce(i*1.12,i*1.12,.05,7,1,!0).translate(n+r*o,o+.53,t),"#c5e08a"]);for(let o=0;o<7;o++){let l=o*2.4+s,c=e*(.52+o*.075),h=.24+o%3*.07;a.push([new ne(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(n+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),o%2?"#6fb34b":"#9bd062"])}return a})),xv=()=>Et([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([n,t,e,i],s)=>[[new ce(i*.9,i,e,4,1,!0).translate(n,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let a=r*1.7+s,o=e*(.55+r*.13);return[new Un(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-a).translate(n+Math.cos(a)*.3,o,t+Math.sin(a)*.3),r%2?"#6fb34b":"#9bd062"]})])),yv=()=>Et([[new ce(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,i)=>[new Un(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(i/7*6.283).translate(.92,2.62,0),i%2?"#58b26a":"#6cc77a"])]),_v=8.5;function Jn(n,t,e,{tall:i=2.6,wide:s=1.4,far:r=!1}={}){let a=(m,g,_,M)=>{let v=new Ge(m,Ri(g),M);return v.customDepthMaterial=si.repeated,v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!_,v},o=n.map(([m,g,_])=>a(m,g,_,e)),l=r?n.map(([m,g,,_])=>a(_??m,g,!1,e*3)):[],c=new Zt,h=new ke,u=new P(0,1,0),f=new P,d=new P,p=new zt,x=new ai;return{meshes:[...o,...l],refill(m){let g=0,_=0;for(let M of typeof t=="function"?t(m):t){let v=dt(M.x),E=gt(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||E<m.z-m.deep||E>m.z+m.near)continue;x.center.set(v,i*b*.5,E),x.radius=Math.max(i*.5,s)*b+m.slack;let y=m.frustum.intersectsSphere(x),S=!r||Math.hypot(v-m.x,E-m.z)<_v;if(!(!y&&!(r&&S&&o[0].castShadow))&&!(S?g>=e:_>=e*3)){c.compose(f.set(v,M.h??0,E),h.setFromAxisAngle(u,M.turn??0),d.setScalar(b));for(let C of S?o:l)C.setMatrixAt(S?g:_,c),M.color&&C.setColorAt(g,p.set(M.color));S?g++:_++}}for(let M of o)M.count=g;for(let M of l)M.count=_;for(let M of[...o,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,M.count*3),M.instanceColor.needsUpdate=!0))}}}function Mv(){let t=Ae.left-La,e=Ae.right+La,i=ps.base-70,s=Ae.bottom+1500,r=new Fn({uniforms:{uTime:Oi,uAir:{value:new zt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${Re}. + vec2(${fi/2}., ${ui/2}.);
        float line = at.y - (${ps.base}.${ps.waves.map(([o,l])=>` + sin(at.x / ${l}.) * ${o}.`).join("")});
        float tide = min(line, distance(at, vec2(${ze.x}., ${ze.y}.)) - ${ze.r}.);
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
      }`}),a=new bt(new an((e-t)/Re,(s-i)/Re).rotateX(-Math.PI/2).translate(dt((t+e)/2),.02,gt((i+s)/2)),r);return a.renderOrder=1,a}var vv=()=>{let n=[],t=0,e=0;for(let i=0;i<8;i++){let s=i*.035;n.push([new ce(.13-i*.007,.15-i*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),i%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let i=0;i<8;i++){let s=i/8*6.283;for(let r=0;r<4;r++)n.push([new ne(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(i+r)%2?"#58b26a":"#6cc77a"])}for(let[i,s]of[[.14,.1],[-.12,.12],[.02,-.15]])n.push([kt(.11,t+i,e-.08,s,8),"#8a5a3a"]);return Et(n)},bv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},Sv=[In.wall,...Object.values(Fi).flatMap(({yard:n})=>n?[n]:[])],Ev=(n,t)=>Sv.some(([e,i,s,r])=>n>e-24&&n<s+24&&t>i-24&&t<r+40),wv=[];function _0(n,t,e,i){let r=new Map,a=(l,c)=>{let h=l*4096+c,u=r.get(h);return u||(u=[...o(l,c)],r.set(h,u.length?u:wv)),u};function*o(l,c){let h=xn(l*73856093^c*19349663^e*1e3),u=(l+h())*44,f=(c+h())*44,d=gs({x:u,y:f}),p=bv[d];if(!p||fv(u,f)||h()>e*p.many*t||er(u,f,40)<31||hv(u,f)||cv(u,f)||d==="park"&&(Ev(u,f)||Nu({x:u,y:f}).off<70))return;let x=p[n],m=new zt(x[Math.floor(h()*x.length)]);for(let g=n==="bloom"?3:2;g;g--)yield{x:u+(h()-.5)*30,y:f+(h()-.5)*26,turn:h()*6,size:i*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),u=Math.min(12,l.near),f=Math.floor(ki(l.x-c)/44),d=Math.ceil(ki(l.x+c)/44),p=Math.floor(_s(l.z-h)/44),x=Math.ceil(_s(l.z+u)/44);for(let m=p;m<=x;m++)for(let g=f;g<=d;g++)yield*a(g,m)}}var M0={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},v0={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function Tv(n){let t=[],e=(Tn.bottom-Tn.top)/Re;for(let s=0;s*.32<e;s++)t.push([Mt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([pt(.07,.08,.9,r,.1,s,8),"#96633f"],[kt(.085,r,.56,s,7),"#e8b679"]);let i=new bt(Et(t),n);return i.position.set(dt(Tn.x),0,gt(Tn.top)),i.castShadow=i.receiveShadow=!0,i}function Av({x:n,y:t,turn:e,text:i}){let s=new de;s.add(new bt(Et([...[-1.12,1.12].flatMap(a=>[[pt(.13,.16,2.3,a,1.15,0,10),"#b77d4f"],[kt(.2,a,2.36,0,10),"#e8b679"],[pt(.2,.24,.16,a,.08,0,10),"#96633f"]]),[Mt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[Mt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(a,o)=>[kt(.12+o%3*.03,-1.15+o*.165,2.2+Math.sin(o/14*Math.PI)*.22,o%2*.08-.04,8),o%4===1?"#ffb3cb":o%4===3?"#ffe07a":"#7dbf58"])]),ee({vertexColors:!0})));let r=sr(i,{width:384,height:88,font:"bold 46px system-ui"});for(let a of[0,Math.PI]){let o=new bt(new an(1.76,.4),r);o.position.set(0,1.68,a?-.05:.09),o.rotation.y=a,s.add(o)}return s.position.set(dt(n),0,gt(t)),s.rotation.y=e,s}function b0(n,t,e,{detail:i=1}={}){let s=new de,r=i<1?new Proxy(n.geometry,{get:(L,O)=>L[O+"-far"]??L[O]}):n.geometry,a=On(ee({vertexColors:!0})),o=On(ee({vertexColors:!0})),l=ee({vertexColors:!0}),c=On(ee({vertexColors:!0,sway:.02,rim:.3})),h=On(ee({vertexColors:!0,sway:.035,rim:.2})),u=[...vh,...mv()],f=L=>u.filter(O=>O.kind===L),d=pt(.16,.24,.9,0,.4,0,9),p=Pa([-.06,0,.06].map((L,O)=>new Te(.026,.2+O%2*.1,3).translate(L,.1,O%2*.03))),x=Et([...Array.from({length:5},(L,O)=>[new ne(.056,5,2).scale(1,.45,1).translate(Math.cos(O*1.257)*.065,.22,Math.sin(O*1.257)*.065),"#ffffff"]),[kt(.038,0,.235,0,4),"#ffc845"],[pt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],_=[],M=xn(23);for(let{x:L,y:O,r:G}of Object.values(hi))if(G)for(let rt=0;rt<16;rt++){let st=M()*6.28,X=G+8+M()*46,nt={x:L+Math.cos(st)*X,y:O+Math.sin(st)*X*.96,turn:M()*6,size:.5+M()*.6};er(nt.x,nt.y)>46&&(rt%3?g:m).push(nt)}for(let L=0;L<40;L++){let O=Ae.left+60+M()*(Ae.right-Ae.left-120);m.push({x:O,y:kn(O)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let L=0;L<22;L++){let O=L/22*6.283+M()*.2;m.push({x:ze.x+Math.cos(O)*(ze.r+6),y:ze.y+Math.sin(O)*(ze.r+4),turn:M()*6,size:.45+M()*.5})}for(let L=0;L<34;L++){let O=L/34*6.283;m.push({x:ln.x+Math.cos(O)*(ln.rx+14),y:ln.y+Math.sin(O)*(ln.ry+12),turn:M()*6,size:.5+M()*.45})}for(let L of f("shroom"))for(let O=0;O<3;O++){let G=M()*6.28;_.push({x:L.x+Math.cos(G)*40,y:L.y+Math.sin(G)*36,turn:G,size:.9+M()*1.3})}let v=L=>n.geometry[L+"-far"],E={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],a,!0,v("prop-trunk")],y=[Jn([[d,S(),!0,d],[r["prop-pine"],c,!0,v("prop-pine")]],f("pine"),60,E),Jn([[gv(),h,!0,xv()]],f("bamboo"),50,{...E,tall:4}),Jn([b,[r["prop-maple"],c,!0,v("prop-maple")]],f("maple"),60,E),Jn([[r["prop-shroom"],o,!0,v("prop-shroom")]],f("shroom"),50,E),Jn([[r["prop-acacia"],c,!0,v("prop-acacia")]],f("acacia"),40,E),Jn([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],f("leafy"),50,E),Jn([[vv(),c,!0,yv()]],[...f("palm"),{x:ze.x-34,y:ze.y-30,size:1.15,turn:1},{x:ze.x+38,y:ze.y-14,size:.95,turn:4}],30,E),Jn([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),Jn([[v("prop-bush"),ee({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),Jn([[r["prop-morel"],l,!1]],_,60,{tall:.8,wide:.4}),Jn([[p,ee({sway:.3,rim:.1}),!1]],_0("tuft",i,.5,1.05),900,{tall:.3,wide:.2}),Jn([[x,ee({vertexColors:!0,sway:.16,rim:.1}),!1]],_0("bloom",i,.13,1),320,{tall:.3,wide:.2})];function S(){return On(ee({color:"#94694c"}))}for(let{meshes:L}of y)s.add(...L);let C=Mv();s.add(pv(i),td(ln),C,Tv(l));let A=[{x:ii.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:ii.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:ii.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:ii.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let L of A)s.add(Av(L));let R=[0,1,2,3].map(L=>{let O=new bt(r["prop-fish"],l);return O.scale.setScalar(1.5-L*.2),O.visible=!1,s.add(O),O});t.add(s);let N={x:1e9,z:1e9},D=new oi,H=new Zt,q=1.7,V=[],W=new zt(M0.village),z=new zt;return{group:s,air:W,update(L,O,G,rt,st,X){let nt={x:G.x,z:G.z,...X,tilt:G.tilt??0,slack:q};G.reach&&Object.assign(nt,{wide:G.reach,deep:G.reach,near:G.reach});let yt=Math.hypot(nt.x-N.x,nt.z-N.z);if((!V.length&&(yt>1.3||Math.abs(nt.wide-N.wide)>.8||Math.abs(nt.tilt-N.tilt)>.06)||yt>4)&&(Object.assign(N,nt),nt.frustum=D.setFromProjectionMatrix(H.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse)),V=y.map(Nt=>()=>Nt.refill(nt)),yt>4||G.filming)){for(let Nt of V)Nt();V=[]}for(let Nt of V.splice(0,3))Nt();let wt=gs({x:ki(G.x),y:_s(G.z)});if(W.lerp(z.set(M0[wt]),1-Math.exp(-L*1.4)),C.material.uniforms.uAir.value.copy(W),C.visible=G.z>20||G.reach>40,!rt&&v0[wt]&&Math.random()<L*(wt==="maple"?9:5)){let Nt=v0[wt],ye=Nt[Math.floor(Math.random()*Nt.length)],jt=G.x+(Math.random()-.4)*16,Xt=G.z+(Math.random()-.6)*10;wt==="mushroom"?e.add("puff",jt,.3+Math.random()*1.6,Xt,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:ye}):e.add("flake",jt,5,Xt,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:ye})}Math.abs(G.x-dt(ln.x))<20&&R.forEach((Nt,ye)=>{let jt=O/(5200+ye*1100)+ye*1.7,Xt=.3+ye*.15;Nt.position.set(dt(ln.x)+Math.cos(jt)*ln.rx/Re*Xt,-.12,gt(ln.y)+Math.sin(jt)*ln.ry/Re*Xt),Nt.rotation.y=-jt});let St=Math.abs(G.x-dt(ln.x))<20;for(let Nt of R)Nt.visible=St}}}var Kn=6e4,Us={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:Kn},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*Kn},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*Kn},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*Kn},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*Kn},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*Kn},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*Kn},sweetpotato:{label:"Khoai lang",icon:"\u{1F360}",seed:3,sell:9,grow:3.5*Kn},chili:{label:"\u1EDAt",icon:"\u{1F336}\uFE0F",seed:4,sell:12,grow:5*Kn},pineapple:{label:"D\u1EE9a",icon:"\u{1F34D}",seed:7,sell:19,grow:8*Kn},dragonfruit:{label:"Thanh long",icon:"\u{1F409}",seed:9,sell:28,grow:12*Kn},lavender:{label:"O\u1EA3i h\u01B0\u01A1ng",icon:"\u{1FABB}",seed:4,sell:10,grow:4.5*Kn,calm:!0},grape:{label:"Nho",icon:"\u{1F347}",seed:14,sell:13,grow:5*Kn,place:"vine",harvests:3},passion:{label:"Chanh d\xE2y",icon:"\u{1F7E3}",seed:18,sell:18,grow:7.5*Kn,place:"vine",harvests:3},orange:{label:"Cam",icon:"\u{1F34A}",seed:45,sell:6,grow:20*Kn,place:"tree",gives:4},mango:{label:"Xo\xE0i",icon:"\u{1F96D}",seed:60,sell:8,grow:20*Kn,place:"tree",gives:4}},Rv=3;var Cv=Object.fromEntries(Object.entries(Us).filter(([,{place:n}])=>n!=="tree").map(([n,{label:t,icon:e,sell:i}])=>["giant-"+n,{label:t+" kh\u1ED5ng l\u1ED3",icon:"\u{1F31F}"+e,sell:i*Rv}])),ed={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12},coral:{label:"San h\xF4 r\u1EE5ng",icon:"\u{1FAB8}",sell:3,region:"reef"},pearl:{label:"Ng\u1ECDc trai",icon:"\u{1FAE7}",sell:5,region:"kelp"},oldcoin:{label:"\u0110\u1ED3ng ti\u1EC1n c\u1ED5",icon:"\u{1FA99}",sell:7,region:"wreck"}},Pv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([n,[t,e]])=>["meat-"+n,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),iw={...Us,...ed,...Pv,...Cv};var Iv=6,Br=9,Dh=Br+2;var nd=n=>n>=Br,id=(n,t)=>nd(t)||t<(n??Iv);function sd(n,t){if(!n)return null;let{grow:e,place:i}=Us[n.crop],s=n.auto||i==="tree",r=n.pest?e*n.pest:e,a=Math.min(r,n.growth+Math.max(0,(s?t:Math.min(t,n.wetUntil))-n.at)),o=a>=e,l=!!n.pest&&a>=r;return{growth:a,share:a/e,ripe:o,worm:l,dry:!o&&!s&&t>=n.wetUntil,left:e-a}}function S0(n,t,e){if(!n)return e?"sow":null;let i=sd(n,t);return i.ripe?e?"harvest":null:i.worm?"worm":i.dry?"water":null}var Vi=(n,t,e,i,s=.16,r=.7,a="#6fb84d")=>[new ne(1,5,3).scale(s,.03,s*.4).translate(s*.8,0,0).rotateZ(r).rotateY(i).translate(n,t,e),a],tn=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),es=(n,t,e,i,s=1,r=1,a=1)=>new ne(n,7,5).scale(s,r,a).translate(t,e,i),E0=(n,t)=>()=>Array.from({length:16},(e,i)=>{let s=-.56+i%8*.16,r=i<8?.98:.56;return Vi(s,r,.02,i*2.1,.2,.5-i%3*.5,i%2?n:t)}),w0=(n,t)=>()=>[[pt(.09,.14,.95,0,.47,0,7),"#94694c"],...[[0,1.62,0,.52],[.4,1.25,.1,.42],[-.4,1.28,-.05,.43],[.05,1.22,.38,.4],[-.05,1.25,-.38,.4]].map(([e,i,s,r],a)=>[new ne(r,9,7).translate(e,i,s),a%2?n:t])],T0=(n,t,e)=>()=>tn(9,(i,s)=>{let r=.66-s%3*.06,a=1.08+s%3*.32;return[es(.1,Math.sin(i)*r,a,Math.cos(i)*r,1,e,1),s%3?n:t]}),Nh=[[0,0]],Lv={carrot:[()=>tn(7,(n,t)=>Vi(0,.04,0,n,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new Te(.1,.26,7).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[es(.1,0,.15,0),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>tn(9,(n,t)=>Vi(0,.08,0,n,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a")),()=>tn(5,n=>[new Te(.075,.15,6).rotateX(Math.PI).translate(Math.cos(n)*.22,.12,Math.sin(n)*.22),"#f0455a"]).concat(tn(5,n=>[new Un(.055).translate(Math.cos(n)*.22,.2,Math.sin(n)*.22),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[pt(.02,.03,.8,0,.4,0,5),"#b98350"],...tn(12,(n,t)=>Vi(0,.16+t*.05,0,n*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>tn(6,(n,t)=>[es(.095,Math.cos(n)*.17,.24+t%3*.19,Math.sin(n)*.17),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]],!0],corn:[()=>[[pt(.035,.05,1.15,0,.57,0,6),"#7cbb52"],...tn(8,(n,t)=>Vi(0,.15+t*.11,0,n*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[es(.05,0,1.18,0),"#f3d98b"]],()=>[0,2.6].flatMap((n,t)=>[[es(.08,0,0,0,1,2,1).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(n),"#ffd447"],[es(.075,0,0,0,1,1.3,1).rotateZ(-.3).translate(.085,.46+t*.2,0).rotateY(n),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]],!0],sunflower:[()=>[[pt(.03,.045,1.15,0,.57,0,6),"#6fae4a"],...tn(5,(n,t)=>Vi(0,.25+t*.15,0,n*2,.24,.3))],()=>[[new ce(.15,.13,.08,11).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...tn(12,n=>[new Un(1).scale(.13,.06,.03).translate(.21,0,0).rotateZ(n).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]],!0],pumpkin:[()=>[...tn(7,(n,t)=>Vi(Math.cos(n)*.15,.1,Math.sin(n)*.15,n,.2,.3,t%2?"#5c9f48":"#78b95a")),[new $t(.3,.02,4,12).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...tn(7,n=>[es(.17,Math.cos(n)*.13,.2,Math.sin(n)*.13),n>3?"#f58a2e":"#ff9b3d"]),[pt(.025,.045,.14,0,.43,0,5),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>tn(8,(n,t)=>Vi(Math.cos(n)*.2,.08,Math.sin(n)*.2,n,.19,.25,t%2?"#4f9c4a":"#6cb65a")),()=>[[new ne(.27,13,9).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...tn(6,n=>[new $t(.262,.022,3,9,Math.PI).rotateY(n/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]],sweetpotato:[()=>tn(9,(n,t)=>Vi(Math.cos(n)*.12,.07,Math.sin(n)*.12,n,.19,.2+t%3*.2,t%3?"#6aa84f":"#9a6aa8")),()=>tn(3,(n,t)=>[es(.095,0,0,0,1.75,1,1).rotateY(n+.4).translate(Math.cos(n)*.2,.07,Math.sin(n)*.2),t?"#c5597c":"#b0486f"]),[[-.4,-.2],[.06,.2],[.42,-.18]]],chili:[()=>[[pt(.02,.03,.42,0,.21,0,5),"#7a9a48"],...tn(11,(n,t)=>Vi(0,.18+t%4*.09,0,n*3,.2,.35,t%2?"#4f9f48":"#70bb58"))],()=>tn(7,(n,t)=>[new Te(.042,.2,5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(n)*.2,.26+t%3*.1,Math.sin(n)*.2),t%4?"#f03b32":"#ff8a2e"]),[[-.42,-.2],[.02,-.22],[.42,-.16],[-.22,.24],[.24,.24]]],pineapple:[()=>tn(11,(n,t)=>[new Te(.045,.42,4).translate(0,.21,0).rotateZ(-.5-t%3*.28).rotateY(n*2).translate(0,.04,0),t%2?"#5b9d6a":"#7cb87a"]),()=>[[new ne(.15,8,7).scale(1,1.45,1).translate(0,.4,0),"#f2b23a"],...tn(9,(n,t)=>[new Un(.035).translate(Math.cos(n*2)*.145,.3+t%3*.1,Math.sin(n*2)*.145),"#d98a24"]),...tn(6,(n,t)=>[new Te(.035,.26,4).translate(0,.12,0).rotateZ(-.2-t%2*.35).rotateY(n).translate(0,.59,0),"#67ad5c"])],[[-.4,-.1],[.04,.14],[.44,-.12]]],dragonfruit:[()=>[[pt(.05,.06,.85,0,.42,0,6),"#a97a50"],...tn(7,(n,t)=>[new $t(.26,.045,4,7,2.5).rotateY(-n).translate(Math.cos(n)*.24,.72+t%2*.08,Math.sin(n)*.24),t%2?"#4fa35c":"#6cbb68"])],()=>tn(5,(n,t)=>[[es(.1,0,0,0,1,1.25,1),"#ff4f93"],...[0,2.1,4.2].map(e=>[new Te(.028,.13,4).rotateZ(-.7).rotateY(e).translate(Math.cos(e)*.09,.07,-Math.sin(e)*.09),"#b9e07a"])].map(([e,i])=>[e.translate(Math.cos(n)*.45,.5+t%2*.22,Math.sin(n)*.45),i])).flat(),[[-.34,0],[.36,.02]],!0],lavender:[()=>tn(8,(n,t)=>[new ce(.008,.014,.4+t%3*.06,3,1,!0).translate(0,.2,0).rotateZ(-.22).rotateY(n),t%2?"#7fae6a":"#94bf7c"]),()=>tn(8,(n,t)=>[new Un(1).scale(.035,.13,.035).translate(0,.46+t%3*.06,0).rotateZ(-.22).rotateY(n),t%3?"#9a7be0":"#b79bf0"]),[[-.44,-.24],[0,-.26],[.44,-.24],[-.44,.24],[0,.22],[.44,.24]]],grape:[E0("#5fa548","#86c25e"),()=>[-.45,-.12,.2,.5].flatMap((n,t)=>Array.from({length:7},(e,i)=>[new Mo(.055).translate(n+[0,-.06,.06,-.03,.04,0,0][i],.82-[0,0,0,.08,.08,.15,.22][i]-t%2*.3,.1+i%2*.04),i%3?"#7a4fc0":"#9a72dc"])),Nh,!0],passion:[E0("#4f9a55","#79bd63"),()=>[[-.48,.82],[-.2,.42],[.05,.86],[.3,.4],[.52,.78]].flatMap(([n,t],e)=>[[es(.1,n,t,.11),e%2?"#6f3d86":"#8a4fa0"],[new Un(.04).translate(n,t+.1,.11),"#a9cf6a"]]),Nh,!0],orange:[w0("#4f9f48","#6cb65a"),T0("#ff9a2e","#ffb14d",1),Nh,!0],mango:[w0("#3f8f4c","#5fae5a"),T0("#ffb52e","#ff8a4d",1.35),Nh,!0]};function Dv(n){let t=["\u{1F4A7}","\u{1F41B}","\u{1FAB5}","\u{1F331}",...Object.values(Us).map(({icon:u})=>u)],e=Math.ceil(Math.sqrt(t.length)),i=96,s=document.createElement("canvas");s.width=s.height=e*i;let r=s.getContext("2d");r.strokeStyle="#8b6a4c",r.lineWidth=5,r.font="46px system-ui",r.textAlign="center",r.textBaseline="middle",t.forEach((u,f)=>{let d=f%e*i+48,p=Math.floor(f/e)*i+46;r.fillStyle="#fffdf6",r.beginPath(),r.arc(d,p,38,0,7),r.fill(),r.stroke(),r.fillStyle="#4b3a33",r.fillText(u,d,p+4)});let a=new vi(s),o=new an(1,1),l=new Xs(new Float32Array(n*2),2);a.colorSpace=Ke,o.setAttribute("aCell",l);let c=new Ge(o,new Fn({uniforms:{uMap:{value:a},uSide:{value:e},uTime:Oi},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,fragmentShader:`varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; 
#include <colorspace_fragment>
}`}),n);c.frustumCulled=!1,c.renderOrder=4,c.count=0;let h=new Zt;return{mesh:c,begin(){c.count=0},add(u,f,d,p){let x=t.indexOf(u),m=c.count++;l.setXY(m,x%e,Math.floor(x/e)),c.setMatrixAt(m,h.makeTranslation(f,d,p))},end(){c.visible=c.count>0,c.instanceMatrix.needsUpdate=l.needsUpdate=!0}}}function Nv(){let n=new de,t=ee({vertexColors:!0}),e=(s,r,a)=>{let o=new Hn([new At(-s/2,0),new At(s/2,0),new At(s*.34,r*.62),new At(0,r),new At(-s*.34,r*.62)]);return new Ei(o,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2)};n.add(new bt(Et([[Mt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[Mt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[Mt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[Mt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[Mt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[Mt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[Mt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[Mt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[Mt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[Mt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[pt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new ne(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new $t(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,a])=>[new ce(.3,.3,.56,14).rotateZ(1.57).translate(s,r,a),"#f0cc6a"])]),t));let i=new bt(Et([...tn(4,s=>[Mt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[kt(.13,0,0,.03,9),"#b98350"]]),t);return i.position.set(2.05,2.75,.5),n.add(i),n.position.set(dt(ms.x),0,gt(ms.y)),{group:n,mill:i}}var Uv=(n,t,e,i,s,r)=>new hn(n,t,e).translate(i,s,r),Fv=()=>Et([[pt(.045,.05,1.5,0,.75,0,6),"#a97a50"],[pt(.035,.035,1.2,0,0,0,6).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[Mt(.5,.56,.26,0,.86,0,.1,1),"#5f9fd0"],...[-.34,.34].map(n=>[Mt(.44,.2,.22,n,1.02,0,.08,1),"#5f9fd0"]),[kt(.24,0,1.4,0,10),"#f4d9a0"],[pt(.42,.44,.04,0,1.55,0,13),"#dcae5c"],[pt(.16,.24,.24,0,1.68,0,10),"#e7bd6c"],...[.09,-.09].map(n=>[kt(.032,n,1.43,.22,5),"#4a3a33"]),[new Te(.035,.13,5).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[Uv(.13,.13,.03,.12,.8,.14),"#ffd35e"]]);function A0(n,t){let e=new de,i=ee({vertexColors:!0}),s=ee({vertexColors:!0,sway:.04}),r=On(ee({vertexColors:!0,sway:.02,key:"airy"})),a=Et([[Mt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(O=>[new ce(.05,.1,1.2,5,1,!0).rotateZ(Math.PI/2).scale(1,.8,1).translate(0,.11,O),"#ffffff"])]),o=Et([[Mt(5.5,.05,5.45,0,.005,.775,.02),"#d9b878"],...[-1.93,3.48].map(O=>[Mt(5.6,.1,.1,0,.06,O,.04),"#b98350"]),...[-1,1].map(O=>[Mt(.1,.1,5.45,O*2.76,.06,.775,.04),"#b98350"])]),l=Sn.length*Dh,c=new Ge(o,Ri(i),Sn.length),h=new Ge(a,ee(),Sn.length*Br),u=new Ge(Et([[pt(.62,.68,.12,0,.05,0,18),"#ffffff"],[new $t(.64,.06,5,18).rotateX(Math.PI/2).translate(0,.1,0),"#d8c7a4"]]),h.material,Sn.length*2);h.receiveShadow=c.receiveShadow=u.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1;let f=new Zt,d=new ke,p=new P(0,1,0),x=new zt,m=new P,g=new P,_=(O,G,rt,st,X,nt,yt)=>O.setMatrixAt(G,f.compose(m.set(rt,st,X),d.setFromAxisAngle(p,nt),g.setScalar(yt)));Sn.forEach((O,G)=>_(c,G,dt(O.x),0,gt(O.y),0,1));for(let O of[h,u])for(let G=0;G<O.instanceMatrix.count;G++)O.setColorAt(G,x);c.computeBoundingSphere(),e.add(c,h,u);let M=(O,G,rt,st=s)=>{let X=new Ge(O,st,G);return X.count=0,X.frustumCulled=!1,X.castShadow=!!rt,X.customDepthMaterial=si.repeated,e.add(X),X},v={};for(let[O,[G,rt,st,X]]of Object.entries(Lv)){let nt=(Us[O].place==="tree"?2:Br)*Sn.length*st.length,yt=Us[O].place==="tree"?r:s;v[O]={places:st,meshes:[M(Et(G()),nt,X,yt),M(Et(rt()),nt,!1,yt)]}}let E=M(Et([...[-.62,.62].map(O=>[pt(.035,.045,1.15,O,.57,0,6),"#a97a50"]),...[1.06,.62].map(O=>[new ce(.02,.02,1.3,5,1,!0).rotateZ(Math.PI/2).translate(0,O,0),"#c89a66"])]),Sn.length*Br,!0),b=M(Et([[pt(.03,.04,.34,0,.17,0,6),"#8fa3b5"],[pt(.09,.05,.06,0,.36,0,8),"#5fb3f0"],[es(.045,0,.42,0),"#ff9d4d"]]),Sn.length*Br),y=new Ge(Et([[pt(.02,.025,.14,0,.07,0,5),"#8ccb62"],Vi(0,.13,0,.3,.1,.4,"#93d468"),Vi(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);y.count=0,y.frustumCulled=!1;let S=Et([[pt(.04,.05,.8,0,.4,0,7),"#96633f"],[Mt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),C=(O,G,rt)=>{let st=new de,X=new bt(new an(1.26,.32));return X.position.set(0,.86,.04),st.add(new bt(S,i),X),st.position.set(dt(O),0,gt(G)),st.scale.setScalar(rt),st.visible=!1,st.face=X,e.add(st),st},A=Sn.map(({x:O,y:G})=>C(O-88,G-82,1)),R=C(Ls.x,Ls.top-14,1.25),N=M(Fv(),Sn.length,!0),D=Dv(l);N.geometry.scale(.9,.9,.9),e.add(D.mesh);let{group:H,mill:q}=Nv();e.add(y,H),H.traverse(O=>{O.isMesh&&(O.castShadow=!0)}),t.add(e);let V=0,W=(O,G,rt)=>Math.abs(O-rt.x)<Math.max(7+Math.max(0,rt.z-G)*.4,rt.reach??0)&&G-rt.z<5.5&&rt.z-G<Math.max(13.5,rt.reach??0);function z(O,G,rt,st){let X=0,nt=0,yt=0,wt=0,St=0,Nt=0,ye=Object.fromEntries(Object.keys(v).map(Xt=>[Xt,0]));A.forEach(Xt=>{Xt.visible=!1}),D.begin();let jt=new Map(O.fields.map(Xt=>[Xt.field,Xt]));for(let Xt=0;Xt<Sn.length;Xt++){let{id:ue,beds:ft=[],open:Rt,sprinklers:$=[],scarecrow:at}=jt.get(Xt)??{},Z=ue===rt&&ue!==void 0;A[Xt].visible=ue!==void 0&&W(dt(Sn[Xt].x),gt(Sn[Xt].y),st),at&&_(N,Nt++,dt(Sn[Xt].x+96),0,gt(Sn[Xt].y-84),-.25,.8);for(let tt=0;tt<Dh;tt++){let it=Lu(Xt,tt),_t=dt(it.x),Dt=gt(it.y),Lt=nd(tt);if(!W(_t,Dt,st)||!id(Rt,tt)&&!(Z&&tt===Rt))continue;let B=ft[tt],fe=sd(B,G),ae=Lt?u:h,ie=Lt?yt++:nt++,It=!id(Rt,tt);if(_(ae,ie,_t,It?-.06:0,Dt,0,1),ae.setColorAt(ie,x.set(Lt&&Z?"#f0b04c":It?"#cbb98a":B?B.fed?fe.dry?"#8a5f45":"#67442f":fe.dry?"#b07b50":"#83593e":Z?"#b98358":"#c0946a")),It){D.add("\u{1FAB5}",_t,.75,Dt);continue}if(!Lt&&$.includes(tt)&&_(b,St++,_t+.62,.1,Dt-.46,0,1),!B){Lt&&Z&&D.add("\u{1F331}",_t,.8,Dt);continue}let{place:Le}=Us[B.crop],{places:Ht,meshes:oe}=v[B.crop],I=B.times>0;Le==="vine"&&_(E,wt++,_t,.1,Dt,0,1),Ht.forEach(([Tt,mt],Ft)=>{let Bt=(Xt*Dh+tt)*1.3+Ft*2.1,ht=["sunflower","grape","passion"].includes(B.crop)?0:Bt;if(fe.share<.16&&!I){X<220&&_(y,X++,_t+Tt,.14,Dt+mt,Bt,(.7+fe.share*4)*(Lt?2:1));return}let ut=(I?1:.38+.62*Math.min(1,fe.share*1.08))*(Lt?.76:1),Ot=ye[B.crop]++,te=B.big&&fe.ripe&&!Ft?1.9:1;_(oe[0],Ot,_t+Tt,.13,Dt+mt,ht,ut),_(oe[1],Ot,_t+Tt,.13,Dt+mt,ht,ut*te*Math.min(1,Math.max(.001,(fe.share-.55)/.42)))});let w=S0(B,G,Z),K={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:Us[B.crop].icon}[w];K&&D.add(K,_t,Lt?1.95:1.25,Dt)}}D.end();for(let[Xt,{meshes:ue}]of Object.entries(v))for(let ft of ue)L(ft,ye[Xt]);for(let[Xt,ue]of[[y,X],[h,nt],[u,yt],[E,wt],[b,St],[N,Nt]])L(Xt,ue);h.instanceColor.needsUpdate=u.instanceColor.needsUpdate=!0}function L(O,G){O.count=G,O.visible=G>0,O.instanceMatrix.needsUpdate=!0}return{refresh(){V=0},update(O,G,rt,st,X,nt){let yt=e.visible=rt.z>0&&rt.z<38&&rt.x>-28&&rt.x<32||rt.reach>40;if(q.rotation.z=O/1400,yt&&O-V>400){V=O,z(st,G,nt,rt),R.visible=W(R.position.x,R.position.z,rt),R.face.text||(R.face.text="\u{1F34A} V\u01B0\u1EDDn c\xE2y",R.face.material=sr(R.face.text,{width:320,height:80,font:"bold 38px system-ui"}));for(let{id:wt,field:St}of st.fields){let Nt=wt===nt?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":X.get(wt)??"",{face:ye}=A[St];ye.text!==Nt&&(ye.text=Nt,ye.material.map?.dispose(),ye.material.dispose(),ye.material=sr(Nt,{width:320,height:80,font:"bold 38px system-ui"}))}}}}}var un={net:330,left:190,right:470,top:1520,bottom:1645};var R0=({x:n,y:t},e=0)=>n>un.left-e&&n<un.right+e&&t>un.top-e&&t<un.bottom+e;var uw=5*6e4;var Ci={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},Jo=Object.entries(Ci).flatMap(([n,{region:t,count:e}])=>Array.from({length:e},(i,s)=>({id:n+"-"+s,kind:n,region:t})));var rd=9e3,C0=(n,t,e)=>xn(n*7919+t*104729+e*31)();function P0(n,t){let{region:e,kind:i}=Jo[n],s=hi[e],r=C0(n,t,1)*Math.PI*2,a=Math.sqrt(C0(n,t,2))*(s.r-(Ci[i].big?55:20));return{x:s.x+Math.cos(r)*a,y:s.y+Math.sin(r)*a}}function Uh(n,t){let e=t+n*2371,i=Math.floor(e/rd),s=e-i*rd,r=P0(n,i),a=P0(n,i+1),o=Math.hypot(a.x-r.x,a.y-r.y),l=Ci[Jo[n].kind].pace,c=Math.min(rd*.8,o/l*1e3),h=Math.min(1,s/c),u=h<1;return{x:r.x+(a.x-r.x)*h,y:r.y+(a.y-r.y)*h,vx:(a.x-r.x)/(o||1),vy:(a.y-r.y)/(o||1),speed:u?o/c*1e3:0}}var I0=15e4;function Ov(n,t){let e=xn(4712+t.length*97+t.charCodeAt(0)),i=hi[t],s=[];for(let r=0;s.length<8&&r<600;r++){let a=Math.round(i.x+(e()-.5)*1300),o=Math.round(i.y+(e()-.5)*760);!Uu(a,o)||gs({x:a,y:o})!==t||i.zone==="deep"&&!Ym(a,o)||s.some(l=>Math.hypot(l.x-a,l.y-o)<150)||s.push({x:a,y:o,kind:n,region:t})}return s}var $o=(()=>{let n=xn(4711),t=[];for(let[e,{region:i}]of Object.entries(ed)){if(!i)continue;let s=hi[i];if(s.zone){t.push(...Ov(e,i));continue}for(let r=0,a=0;a<(i==="beach"?5:9)&&r<400;r++){let o=n()*Math.PI*2,l=60+n()*400,c=Math.round(s.x+Math.cos(o)*l),h=Math.round(s.y+Math.sin(o)*l);i==="beach"&&(h<1450||Ds({x:c,y:h})||R0({x:c,y:h},20)||Math.abs(c-Tn.x)<50)||!Uu(c,h)||t.some(u=>Math.hypot(u.x-c,u.y-h)<70)||(t.push({x:c,y:h,kind:e,region:i}),a++)}}return t})();function L0(n,t){let e=Math.floor((t+n*13007)/(hi[$o[n].region].zone?I0*2.4:I0));return{cycle:e,kind:xn(n*599+e*8191)()<.09?"crystal":$o[n].kind}}var Bv=900;var D0=n=>n/Bv*1e3;function N0(n,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...Uh(n,t),speed:0,gone:!0};let i=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!i||t<i.start||t>=i.back)return Uh(n,t);let s=t<i.end,r=s?i.to:Uh(n,i.back),a=s?i:i.to,o=s?i.start:i.end,l=s?i.end:i.back,c=(t-o)/(l-o),h=Math.hypot(r.x-a.x,r.y-a.y);return{x:a.x+(r.x-a.x)*c,y:a.y+(r.y-a.y)*c,vx:(r.x-a.x)/(h||1),vy:(r.y-a.y)/(h||1),speed:h/(l-o)*1e3,scared:s}}var zv={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},U0=(n,t,e,i)=>new ne(n,12,9).translate(t,e,i);function F0(n,t){let e=On(ee({vertexColors:!0,rim:.3})),i=Jo.map(({id:s,kind:r},a)=>{let o=zv[r],l=new de,c=A=>n.geometry["beast-"+r+"-"+A],h=(A,R)=>{let N=new bt(c(A),e);return N.castShadow=!0,R.add(N),N},u=h("body",l),f=h("head",l);f.position.set(...o.neck);let[d,p,x,m]=o.eyes,[g,_,M]=o.blush,v=new bt(Ns("eyes-"+r,()=>[1,-1].flatMap(A=>[[U0(m,A*d,p,x).scale(1,1,1),"#33262b"],[U0(m*.36,A*d-m*.25,p+m*.42,x+m*.78),"#ffffff"],[new ne(1,10,6).scale(m*1.1,m*.65,m*.5).translate(A*g,_,M),"#ff9d94"]])),e);f.add(v);let[E,b,y,S]=o.legs,C=(r==="monkey"?[[1,y],[-1,y]]:[[1,y],[-1,y],[1,S],[-1,S]]).map(([A,R])=>{let N=h("leg",l);return N.position.set(A*E,b,R),N});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:a,root:l,body:u,head:f,legs:C,heading:a,phase:0,happy:0,look:0}});return{list:i,cheer(s,r){let a=i.find(o=>o.id===s);return a&&(a.happy=r+2200),a},update(s,r,a,o,l,c,h,u){for(let f of i){let d=N0(f.index,a,h.beasts[f.id]),p=dt(d.x),x=gt(d.y),{root:m,head:g,legs:_,kind:M}=f;if(f.x=d.x,f.y=d.y,m.visible=!d.gone&&Math.abs(p-o.x)<20&&Math.abs(x-o.z)<24,u(f.id,a)&&m.visible&&(f.born=r),!m.visible)continue;let{tall:v,big:E}=Ci[M],b=d.speed>0,y=r<f.happy,S=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,C=b?Math.atan2(d.vx,d.vy):y&&l?Math.atan2(l.x-d.x,l.y-d.y):f.heading;f.heading+=Math.atan2(Math.sin(C-f.heading),Math.cos(C-f.heading))*(1-Math.exp(-s*(E?3.5:7))),f.phase+=s*(b?d.speed/(E?9:6.5):0);let A=Math.sin(f.phase),R=r/1e3+f.index*1.7;_.forEach((z,L)=>{z.rotation.x+=((b?A*(L===0||L===3?.5:-.5):0)-z.rotation.x)*Math.min(1,s*12)});let N=y?Math.abs(Math.sin(r/150))*(E?.12:.3):b?Math.abs(A)*.04:0;m.position.set(p,N,x),m.rotation.set(0,f.heading,b?A*.025:0);let D=(r-(f.born??-9999))/420,H=f.size??=m.scale.x;m.scale.setScalar(H*(D<1?Math.max(.05,D*(2-D)):1));let q=1+Math.sin(R*2)*.012;f.body.scale.set(q,q,1);let V=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-f.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-f.heading)))):Math.sin(R*.6)*.25;f.look+=(V-f.look)*Math.min(1,s*4);let W=!b&&!S&&Math.sin(R*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=f.look,g.rotation.x+=((y?-.18+Math.sin(r/110)*.12:W+Math.sin(R*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=y?Math.sin(r/130)*.1:0,c.add(p,x,E?1.25:v>1.2?.62:.5)}}}}var Fh={puff:130,heart:48,flake:180};function Oh(n,t){let e=new an(.11,.07),i={puff:new Ge(new ne(.1,9,7),ee({rim:.1}),Fh.puff),heart:new Ge(n.geometry["prop-heart"],new $e({vertexColors:!0}),Fh.heart),flake:new Ge(e,new $e({side:bn}),Fh.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(i))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(Rr),t.add(d);let r=new Zt,a=new ke,o=new zn,l=new P,c=new P,h=new zt;function u(d,p,x,m,{vx:g=0,vy:_=0,vz:M=0,life:v=1,size:E=1,color:b="#ffffff",gravity:y=0,drag:S=0,grow:C=0}={}){s[d].length>=Fh[d]&&s[d].shift(),s[d].push({x:p,y:x,z:m,vx:g,vy:_,vz:M,life:v,age:0,size:E,color:b,gravity:y,drag:S,grow:C,spin:Math.random()*6})}let f=d=>(Math.random()-.5)*2*d;return{add:u,dust(d,p){u("puff",d+f(.06),.06,p+f(.06),{vx:f(.25),vy:.35,vz:f(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(d,p,x,m,g=9){for(let _=0;_<g;_++)u("puff",d,p,x,{vx:f(1.7),vy:.5+Math.random()*1.6,vz:f(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[_%m.length],gravity:3.4})},hearts(d,p,x,m=1){for(let g=0;g<m;g++)u("heart",d+f(.45),p+Math.random()*.3,x+f(.3),{vx:f(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,x,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let _=0;_<m;_++)u("flake",d+f(.7),p+Math.random()*.4,x+f(.5),{vx:f(.9),vy:1.5+Math.random()*1.6,vz:f(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,x){u("flake",d,p,x,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,x]of Object.entries(s)){let m=i[p];if(m.visible=x.length>0,!!m.visible){for(let g=x.length-1;g>=0;g--){let _=x[g];if(_.age+=d,_.age>=_.life||_.y<-.05){x.splice(g,1);continue}_.vy-=_.gravity*d;let M=Math.exp(-_.drag*d);_.vx*=M,_.vz*=M,_.drag&&(_.vy*=M),_.x+=_.vx*d,_.y+=_.vy*d,_.z+=_.vz*d}x.forEach((g,_)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?o.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?o.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):o.set(0,0,0),m.setMatrixAt(_,r.compose(l.set(g.x,g.y,g.z),a.setFromEuler(o),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(_,h.set(g.color))}),m.count=x.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,x.length*g.itemSize),g.needsUpdate=!0)}}}}}var en=(n,t,e,i,s,r)=>{n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fillStyle=r,n.fill()};function Da(n,t,e){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function zr(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)n.bezierCurveTo(...t.slice(s,s+3).flat());n.lineCap="round",n.lineWidth=e,n.strokeStyle=i,n.stroke()}var Nw=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function O0(n,t,e,i,s){n.save(),n.translate(e,i),n.scale(s/48,s/48);let r="#443d32",a="#e6b954",o="#c95d47",l="#59845d";if(t==="bau")zr(n,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),en(n,5,-16,4,2,l),en(n,0,-6,7,7,"#b3974e"),en(n,0,7,11,10,"#cfab54"),en(n,-2,-7,4,5,"#e4c572"),en(n,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])zr(n,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,o);en(n,c*13,-7,5,5,o),Da(n,[[c*17,-7],[c*18,-16],[c*12,-10]],o),Da(n,[[c*13,-9],[c*10,-15],[c*10,-8]],o)}en(n,0,2,12,8,o),en(n,-2,0,7,4,"#df8060");for(let c of[-4,4])en(n,c,-5,1.6,1.8,r)}else if(t==="tom"){zr(n,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])en(n,c,h,1.2,2.5,"#b9654f");Da(n,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],o),en(n,-10,-7,5,4,"#e69578"),en(n,-12,-8,1.2,1.2,r),zr(n,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,o)}else if(t==="ca")Da(n,[[-8,0],[-18,-8],[-17,8]],"#458579"),Da(n,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),en(n,2,0,13,8,"#75a894"),en(n,6,2,7,4,"#b5cba3"),en(n,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])en(n,c,-3+c/4,3,7,l);en(n,-1,3,11,8,"#cb8954"),en(n,-4,1,6,4,"#e0ae65"),en(n,8,-5,6,7,"#edc680"),en(n,8,-12,5,2.7,o),Da(n,[[13,-6],[19,-4],[13,-2]],a),en(n,10,-7,1.2,1.2,r);for(let c of[-3,3])zr(n,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])zr(n,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),zr(n,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),en(n,c*9,-3,5,3,"#bc885b");en(n,0,3,8,11,"#c39764"),en(n,0,9,5,4,"#ebd0a0");for(let c of[-3,3])en(n,c,1,1.3,1.6,r);en(n,0,8,2,1.6,r)}n.restore()}var ad=760,Ko=390;var Hv={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},B0={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},Bh;function z0(n){if(Bh)return Bh;let t=ee({vertexColors:!0}),e=new Map,i=new bt(Et([[pt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[pt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[kt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new bt(Et([[pt(.075,.04,.8,0,.4,0,9),"#b98350"],[kt(.076,0,.8,0,9),"#cb9762"]]),t),r=new bt(Et([[pt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[pt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[pt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[pt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new $t(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),a=new bt(Et([[pt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[pt(.2,.2,.035,0,.2,0,12),"#b98048"],[new $t(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[kt(.08,.07,.24,.03,8),"#f2503f"],[kt(.075,-.07,.24,.05,8),"#ff9b3d"],[kt(.07,0,.25,-.07,8),"#8fcb61"]]),t),o=new bt(Et([...[0,1,2,3,4].map(u=>[new ne(.09,9,7).scale(1,.5,1).translate(Math.cos(u*1.257)*.1,0,Math.sin(u*1.257)*.1),"#ff9dbb"]),[kt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new bt(Et([[pt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new Te(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new bt(Et([[Mt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(u=>[Mt(.07,.012,.15,u,.012,0,.004),"#e88b72"])]),t),h=new bt(Et([[new $t(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new $t(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[pt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(u=>[kt(.04,.2,u*.455,0,7),"#ffd35e"])]),t);return Bh={paint:t,rod:i,bow:h,club:s,can:r,blossom:o,pen:l,ticket:c,make(u){if(u==="\u{1F9FA}")return a.clone();if(u==="\u{1F338}"||u==="flower")return o.clone();let f={slipper:"slipper",poop:"poop"}[u]??Hv[u];if(f)return new bt(n.geometry["prop-"+f],t);let d=B0[u]?u:"\u{1F420}";if(!e.has(d)){let[p,x]=B0[d];e.set(d,ee({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${x}), smoothstep(.36, .66, pale));`}))}return new bt(n.geometry["prop-fish"],e.get(d))}},Bh}var rr={carry:n=>(n.rotation.set(1.15,.3,0),n.position.set(.02,.04,.2),n.scale.setScalar(1.45),n),haul:n=>(n.rotation.set(0,0,-.2),n.position.set(.06,-.34,0),n.scale.setScalar(1.35),n),rod:n=>(n.rotation.set(2.18,0,0),n.position.set(-.06,0,0),n),can:n=>(n.rotation.set(1.3,0,0),n.position.set(-.05,-.02,.12),n.scale.setScalar(1.35),n),club:n=>(n.rotation.set(2.5,0,0),n),bow:n=>(n.setRotationFromMatrix(new Zt().makeBasis(new P(0,-1,0),new P(0,0,1),new P(-1,0,0))),n.position.set(0,.6,.02),n.scale.setScalar(1.3),n),pen:n=>(n.rotation.set(.9,0,.4),n.position.set(-.05,-.02,.08),n)};var kv=["\u2660","\u2663","\u2666","\u2665"],Gv=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],ar=.62;function zh(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new vi(i);return s.colorSpace=Ke,s.anisotropy=4,s}function Vv(){let n=new Hn,t=.29,e=.41,i=.045;n.moveTo(-t+i,-e),n.lineTo(t-i,-e),n.quadraticCurveTo(t,-e,t,-e+i),n.lineTo(t,e-i),n.quadraticCurveTo(t,e,t-i,e),n.lineTo(-t+i,e),n.quadraticCurveTo(-t,e,-t,e-i),n.lineTo(-t,-e+i),n.quadraticCurveTo(-t,-e,-t+i,-e);let s=new vo(n,4),r=s.attributes.uv,a=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,(a.getX(u)+t)/(2*t),(a.getY(u)+e)/(2*e));let o=s.clone().rotateY(Math.PI),l=(u,f)=>{u.fillStyle=f,u.fillRect(0,0,128,180)},c=new $e({map:zh(128,180,u=>{l(u,"#fff6df"),u.fillStyle="#d9606b",u.beginPath(),u.roundRect(9,9,110,162,12),u.fill(),u.fillStyle="#f2a0a4";for(let f=0;f<6;f++)for(let d=0;d<4;d++)u.beginPath(),u.arc(26+d*25,27+f*25,6,0,7),u.fill();u.fillStyle="#fff6df",u.beginPath(),u.arc(64,90,25,0,7),u.fill(),u.fillStyle="#d9606b",u.font="34px system-ui",u.textAlign="center",u.fillText("\u273F",64,102)})}),h=new Map;return u=>{if(u!==void 0&&!h.has(u)){let x=Gv[Math.floor(u/4)],m=kv[u%4];h.set(u,new $e({map:zh(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=u%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(x,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let f=new de,d=new bt(s,u===void 0?c:h.get(u)),p=new bt(o,c);return d.position.z=.004,f.add(d,p),f}}function H0({library:n,items:t,contactShadows:e,lights:i}){let s=new Vs;i(s).position.set(-4,7,7);let a=new Nn(30,ad/Ko,.5,60);a.position.set(0,4.9,10.4),a.lookAt(0,.62,0),a.updateMatrixWorld();let o=e(s,12),l=Oh(n,s),c=Vv(),h=new de,u=new de;s.add(h,u);let f=ee({vertexColors:!0}),d=new Ge(Et([[new ne(.62,26,10).scale(1,.16,1),"#ffffff"]]),ee({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,x=new Map,m=[],g=new br,_=new P,M=new Zt,v,E=[],b,y=new Map,S=1,C=new P,A=1,R=!1,N="",D=[],H,q,V=[],W="",z=0,L,O;function G($,at,Z){return g.setFromCamera(new At($/ad*2-1,1-at/Ko*2),a),g.ray.intersectPlane(new Qn(new P(0,1,0),-Z),new P)}function rt(){if(h.clear(),!v)return;let $=Gn[v].color,at=G(380,120,ar),Z=G(380,{baucua:338,loto:252}[v]??304,ar);C=at.clone().lerp(Z,.5);let tt=(Z.z-at.z)/2,it=C.clone().project(a),_t=G(v==="baucua"?606:590,(1-it.y)/2*Ko,ar).x,Dt=new zt($),Lt="#"+Dt.clone().lerp(new zt("#fff"),.28).getHexString(),B=new bt(Et([[pt(1,1.01,.14,0,0,0,64),"#b77a4a"],[pt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[pt(.94,.94,.02,0,.075,0,64),Lt],[pt(.925,.925,.022,0,.076,0,64),$],[pt(.8,.8,.024,0,.0765,0,64),Lt],[pt(.79,.79,.026,0,.0768,0,64),$],[pt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),f);B.scale.set(_t,1,tt),B.position.set(C.x,ar-.09,C.z),h.add(B);let fe=G(380,96,0),ae=G(380,378,0),ie=new bt(Et([[pt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[pt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[pt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[pt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),f),It=fe.z+(ae.z-fe.z)/2,Le=new P(0,0,It).project(a);if(ie.scale.set(G(738,(1-Le.y)/2*Ko,0).x,1,(ae.z-fe.z)/2),ie.position.z=It,h.add(ie),A=Math.min(1.25,_t/3),v==="baucua"){L??=new zi(n,"panda",{seed:8}),L.dress({hat:"cone",top:"vest"});let Ht=G(380,122,0);L.root.position.set(Ht.x,.12,Ht.z),L.root.scale.setScalar(S*.96),s.add(L.root);let oe=G(380,158,ar),I=new bt(Et([[pt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[pt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),f);I.position.copy(oe),h.add(I),O=new bt(Et([[new ne(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new $t(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[kt(.09,0,.53,0),"#f4c65f"]]),f),O.userData.home=oe,h.add(O)}else L?.root.removeFromParent(),O=null}function st(){a.updateMatrixWorld();let $=G(380,318,0),at=$.clone().applyMatrix4(a.matrixWorldInverse).z;S=.275*2*-at*Math.tan(a.fov/2*Math.PI/180)/1.9,y=new Map(E.map(Z=>{let tt=G(Z.x,Z.y,0),it=Z.y>300;return[Z.id,{x:tt.x,z:tt.z,heading:it?Z.x>380?-.75:.75:Math.atan2(-tt.x*.75,3.4-tt.z*.4)}]})),rt(),N=W="",H=void 0}let X=$=>(x.has($)||x.set($,{}),x.get($));function nt(){x.clear();for(let $ of m)$.mesh?.removeFromParent();m.length=0,u.clear(),D=[],V=[],q=null,N=W="",H=void 0}function yt($,at,Z){(v!==$||b?.round!==Z?.round)&&nt();let tt=$+JSON.stringify(at.map(({id:_t,x:Dt,y:Lt})=>[_t,Dt,Lt])),it=tt!==yt.layout;if(yt.layout=tt,v=$,E=at,b=Z,!v){for(let _t of p.values())_t.dispose();p.clear(),l.clear();return}it&&st()}function wt($,at){if(!E.some(tt=>tt.id===$.id))return;let Z=X($.id);if(($.kind==="slam"||$.kind==="draw")&&(Z.motion={start:at,kind:$.kind}),$.kind==="draw"&&m.push({icon:"card",target:$.id,at,duration:420,arc:.8}),$.kind==="mark"&&(Z.writing=at+850),$.kind==="emoji"&&(Z.emoji={value:$.value,until:at+2450,since:at}),$.kind==="deal"){let tt=Math.min(13,$.count);Z.dealing=at+650+tt*$.targets.length*27;for(let it=0;it<tt;it++)$.targets.forEach((_t,Dt)=>m.push({icon:"card",id:$.id,target:_t,at:at+130+(it*$.targets.length+Dt)*27,duration:370,arc:.55}))}$.kind==="kinh"&&(Z.cheering=at+1350,Z.since=at,$.targets.forEach((tt,it)=>m.push({icon:"poop",id:$.id,target:tt,at:at+410+it*410,duration:450,arc:1.3,hit:"poop"}))),$.kind==="prank"&&Object.hasOwn(Lr,$.action)&&(Z.toss=at,m.push({icon:$.action,id:$.id,target:$.target,at:at+120,duration:470,arc:1.4,hit:$.action}))}function St($){let at=v==="tienlen"&&b?.last?.cards||[],Z=at.join();if(Z!==N){N=Z;for(let Lt of D)Lt.mesh.removeFromParent();let tt=y.get(b?.last?.id)??{x:0,z:3},it=1.4*A*Math.min(1,2/a.aspect),_t=G(380,228,ar),Dt=Math.min(.5*it,4.4*A/Math.max(1,at.length));D=at.map((Lt,B)=>{let fe=c(Lt),ae=B-(at.length-1)/2;return u.add(fe),{mesh:fe,from:tt,size:it,x:_t.x+ae*Dt,z:_t.z+Math.abs(ae)*.015,tilt:-ae*.035,order:B,at:$+B*28}})}for(let tt of D){let it=Math.min(1,Math.max(0,($-tt.at)/330)),_t=1-(1-it)**3;tt.mesh.position.set(tt.from.x+(tt.x-tt.from.x)*_t,ar+.26*tt.size+tt.order*.006+Math.sin(_t*Math.PI)*.9,tt.from.z+(tt.z-tt.from.z)*_t),tt.mesh.rotation.set(-.72,(1-_t)*5,tt.tilt),tt.mesh.scale.setScalar((.5+_t*.5)*tt.size)}}function Nt($){let at=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(at!==H&&(H=at,q?.mesh.removeFromParent(),q=null,at!==void 0)){let it=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],_t=zh(256,128,Lt=>{Lt.fillStyle=it[at%5],Lt.fillRect(0,0,256,128);for(let B of[64,192])Lt.fillStyle="#fffaf0",Lt.beginPath(),Lt.arc(B,64,37,0,7),Lt.fill(),Lt.fillStyle="#3a3340",Lt.font="bold 44px system-ui",Lt.textAlign="center",Lt.fillText(at,B,80)}),Dt=new bt(new ne(.46,28,18).rotateY(Math.PI),new Ys({map:_t,gradientMap:f.gradientMap}));u.add(Dt),q={mesh:Dt,born:$,map:_t}}if(!q)return;let Z=($-q.born)/700,tt=Z<1?Math.abs(Math.cos(Z*Math.PI*2.5))*(1-Z)*1.5:0;q.mesh.position.set(C.x,ar+.46+tt,C.z+.1),q.mesh.rotation.set(-.32,Z<1?(1-Z)*7:Math.sin($/900)*.16,0)}function ye($,at){if(v!=="baucua")return;let Z=b?.phase==="shake",tt=b?.phase==="result"&&b.dice,it=O.userData.home,_t=Z&&!R?Math.sin($/48):0,Dt=tt?b.round+b.dice.join():"";if(Dt!==W){W=Dt,z=$;for(let fe of V)fe.removeFromParent();V=[],tt&&(V=b.dice.map((fe,ae)=>{let ie=Xt.get(fe)??zh(128,128,Ht=>{Ht.fillStyle="#fff8e8",Ht.fillRect(0,0,128,128),O0(Ht,fe,64,66,118)});Xt.set(fe,ie);let It=new Ys({map:ie,gradientMap:f.gradientMap}),Le=new bt(jt,It);return Le.userData={x:it.x+(ae-1)*.78,z:it.z+.12},u.add(Le),Le}))}let Lt=Math.min(1,($-z)/420),B=tt?1-(1-Lt)**3:0;O.position.set(it.x+_t*.14+B*1.7,it.y+.08+Math.abs(_t)*.16+Math.sin(B*Math.PI)*.8,it.z-B*.25),O.rotation.set(0,0,_t*.16-B*.3),V.forEach((fe,ae)=>{let ie=Math.max(0,1-($-z-120-ae*90)/520);fe.position.set(fe.userData.x,it.y+.36+Math.abs(Math.sin(ie*7))*ie*.8,fe.userData.z),fe.rotation.set(-.26+ie*9,(ae-1)*-.1+ie*7,0),fe.scale.setScalar(1.12)}),L.heading=0,L.update(at,$,Z?{kind:"shake",time:$}:tt?{mood:"happy"}:{})}let jt=new Ca(.56,.56,.56,3,.09),Xt=new Map;function ue($){for(let at=m.length-1;at>=0;at--){let Z=m[at];if($<Z.at)continue;let tt=y.get(Z.id)??{x:C.x-1.3,z:C.z},it=y.get(Z.target),_t=($-Z.at)/Z.duration;if(!it||_t>=1){Z.mesh?.removeFromParent(),m.splice(at,1),it&&Z.hit&&(X(Z.target).impact={value:Z.hit,since:$,until:$+1050},Z.hit==="flower"?l.hearts(it.x,1.7*S,it.z,7):l.burst(it.x,1.4*S,it.z,Z.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}Z.mesh||(Z.mesh=Z.icon==="card"?c():t.make(Z.icon),Z.mesh.scale.setScalar(Z.icon==="card"?.72:2.1),u.add(Z.mesh));let Dt=_t*_t*(3-2*_t);Z.mesh.position.set(tt.x+(it.x-tt.x)*Dt,.95+Math.sin(_t*Math.PI)*Z.arc,tt.z+(it.z-tt.z)*Dt),Z.icon==="card"?Z.mesh.rotation.set(-1.3,0,_t*6):Z.mesh.rotation.set(_t*8,_t*5,0)}}function ft($,at){if($.fanCount===at||($.fanCount=at,$.fan?.removeFromParent(),$.fan=null,!at))return;let Z=new de;for(let tt=0;tt<at;tt++){let it=c(),_t=tt-(at-1)/2;it.position.set(_t*.14,-Math.abs(_t)*.02,tt*.008),it.rotation.z=-_t*.17,Z.add(it)}Z.scale.setScalar(.8),Z.position.set(0,.55,.72),Z.rotation.x=-.15,Z.rotation.y=Math.PI,$.body.add(Z),$.fan=Z}function Rt($,at){let Z=new Set;o.begin(),v==="baucua"&&o.add(L.root.position.x,L.root.position.z,.8);let tt=0;for(let it of E){let _t=y.get(it.id),Dt=X(it.id);if(!_t)continue;Z.add(it.id);let Lt=p.get(it.id);Lt&&Lt.animal!==it.animal&&(Lt.dispose(),p.delete(it.id),Lt=null),Lt||(Lt=new zi(n,it.animal),s.add(Lt.root),p.set(it.id,Lt)),Lt.root.position.set(_t.x,.12,_t.z),Lt.root.scale.setScalar(S),Lt.heading=_t.heading,Lt.dress(it.outfit),Lt.fade(it.online);let B=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(it.id),fe=b?.status==="playing",ae=fe&&b.hands?.[it.id],ie={};Dt.impact?.until>$?ie={kind:Dt.impact.value==="flower"?"smitten":"splat",time:$-Dt.impact.since}:B&&!R?ie={kind:"cheer",time:$}:Dt.cheering>$?ie={kind:"cheer",time:$-Dt.since}:Dt.toss&&$-Dt.toss<430?ie={kind:"toss",time:$-Dt.toss}:Dt.motion&&$-Dt.motion.start<650?ie={kind:Dt.motion.kind,time:$-Dt.motion.start}:Dt.dealing>$?ie={kind:"deal",time:$}:Dt.writing>$?ie={kind:"write",time:$}:Dt.emoji?.until>$?ie=Dt.emoji.value==="\u{1F44B}"?{kind:"wave",time:$}:Dt.emoji.value==="\u{1F389}"?{kind:"cheer",time:$-Dt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Dt.emoji.value]??"happy"}:fe&&b.turn===it.id?ie={kind:ae?"hold":"think",time:$}:ae?ie={kind:"hold",time:$}:b?.status==="finished"&&b.winners?.length&&(ie={mood:"sleepy"});let It=ie.kind==="write"?"pen":"";Lt.gear!==It&&(Lt.gear=It,Lt.hold(It?rr.pen(t.pen.clone()):null)),ft(Lt,ie.kind==="hold"?Math.min(5,ae):0),Lt.update(at,$,ie),B&&Math.random()<at*12&&l.confetti(_t.x,2.1*S,_t.z,2),o.add(_t.x,_t.z,.82*S+.1,.015);let Le=fe&&b.turn===it.id,Ht=Le?1.06+Math.sin($/240)*.04:1;d.setMatrixAt(tt,M.makeScale(Ht*S,1,Ht*S).setPosition(_t.x,.06,_t.z)),d.setColorAt(tt++,new zt(Le?"#ffcf5c":"#f3e2bf")),it.symbol=Dt.cheering>$?"\u{1F389} Kinh!":Dt.impact?.until>$?Lr[Dt.impact.value].impact:Dt.emoji?.until>$?Dt.emoji.value:B?"\u{1F3C6}":""}d.count=tt,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),o.end();for(let[it,_t]of p)Z.has(it)||(_t.dispose(),p.delete(it))}return{update:yt,effect:wt,resize($){Math.abs($-a.aspect)<.005||(a.aspect=$,a.updateProjectionMatrix(),v&&st())},render($,at){if(!v)return;let{now:Z,delta:tt}=at;R=at.still,Rt(Z,tt),St(Z),Nt(Z),ye(Z,tt),ue(Z),l.update(tt),at.marks?.(E.map(it=>{let _t=y.get(it.id);return!it.symbol||!_t?null:(_.set(_t.x,2.3*S,_t.z).project(a),{id:it.id,text:it.symbol,x:(_.x+1)*50,y:Math.max(4,(1-_.y)*50)})}).filter(Boolean)),$.setClearColor(0,0),$.render(s,a)}}}function k0(n){let t=new Map,e=0;function i(a,o){let l=t.get(a);if(!l){let c=document.createElement("div");c.className="tag "+o,n.append(c),l={element:c,text:null},t.set(a,l)}return l.frame=e,l}let s=(a,o)=>{a.text!==o&&(a.text=o,a.element.textContent=o)},r=(a,o,l)=>{let c="translate3d("+o.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";a.spot!==c&&(a.element.style.transform=a.spot=c)};return{begin(){e++},name(a,o,l){let c=i("n"+a.id,"tag-name"+(l?" own":""));s(c,a.name),r(c,o.x,o.y),c.online!==a.online&&(c.online=a.online,c.element.style.opacity=a.online?"":".55")},speech(a,o,l,c,h){let u=i("s"+a,"tag-speech"+(c?" own":""));s(u,l),r(u,Math.max(88,Math.min(h-88,o.x)),Math.max(74,o.y-24))},mark(a,o,l,c){let h=i("m"+a,"tag-mark");s(h,l),r(h,o.x+(c?58:0),o.y-20)},place(a,o,l){let c=i("p"+a,"tag-place");s(c,l),r(c,o.x,o.y)},end(){for(let[a,o]of t)o.frame!==e&&(o.element.remove(),t.delete(a))},clear(){for(let{element:a}of t.values())a.remove();t.clear()}}}var G0={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var Na=.3,V0=.52,gi=(n,t,e=.03,i=7)=>{let s=new P(...n),r=new P(...t);return new ce(e,e,s.distanceTo(r),i).applyQuaternion(new ke().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},W0=(n,t=.62)=>[[kt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,n),"#6b4a35"]],Wv=Et([[new $t(Na,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new $t(Na-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(n=>[new ce(.009,.009,Na*1.9,4).rotateX(n*Math.PI/4),"#e8e4d8"]),[kt(.05,0,0,0,7),"#c9c4b6"]]),Xv=Et([[gi([-.1,0,0],[.1,0,0],.02),"#8a8794"],[gi([.1,0,0],[.1,.13,0],.017),"#8a8794"],[gi([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[Mt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[Mt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),q0={};function qv(n){let{frame:t,trim:e}=G0[n],i=n==="tandem"?.2:0,s=-V0-i,r=V0,a=[[gi([0,.3,s],[0,.62,s+.3],.03),t],[gi([0,.3,0],[0,.58,-.18],.034),t],[gi([0,.3,0],[0,.72,r-.16],.036),t],[gi([0,.58,-.18],[0,.7,r-.17],.03),t],[gi([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(o=>[gi([o,.3,r],[o*.5,.84,r-.2],.022),"#d8d4c8"]),[gi([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[gi([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(o=>[kt(.04,o,.95,r-.32,8),e]),...W0(-.18),...i?[...W0(-.62,.6),[gi([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[gi([0,.6,-.3],[0,.84,-.4],.02),t]]:[[Mt(.26,.06,.36,0,.56,-.56,.03),e],[gi([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(o=>[new $t(Na+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,o),e]),[kt(.055,0,.84,r-.1,8),"#fff6c8"]];return n==="basket"&&(a.push([pt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[pt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((o,l)=>a.push([kt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),o]))),i&&a.push([kt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),q0[n]??={body:Et(a),back:s,front:r}}var X0;function Y0(n){X0??=ee({vertexColors:!0});let{body:t,back:e,front:i}=q0[n]??qv(n),s=new de,r=l=>{let c=new bt(l,X0);return c.castShadow=!0,s.add(c),c};r(t);let a=[i,e].map(l=>{let c=r(Wv);return c.position.set(0,Na,l),c}),o=r(Xv);return o.position.set(0,.3,0),{id:n,root:s,spin:0,roll(l){this.spin+=l/Na;for(let c of a)c.rotation.x=this.spin;o.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var Fs={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var or={x:2590,r:1.75,low:.9,from:-212,to:-160},Yv=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(n,t)=>{let e=t/12*Math.PI*2;return[or.x-Math.sin(e)*or.r*40,or.from+(or.to-or.from)*t/12,or.low+or.r-Math.cos(e)*or.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],Z0=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Hh=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},od;function ld(){if(od)return od;let n=Yv.map(([f,d,p,x])=>({p:[f/40,p,d/40],up:x??[0,1,0]})),t=n.length,e=[];for(let f=0;f<t;f++){let[d,p,x,m]=[-1,0,1,2].map(g=>n[(f+g+t)%t]);for(let g=0;g<40;g++){let _=g/40,M=_*_,v=M*_;e.push({p:p.p.map((E,b)=>.5*(2*p.p[b]+(x.p[b]-d.p[b])*_+(2*d.p[b]-5*p.p[b]+4*x.p[b]-m.p[b])*M+(3*p.p[b]-d.p[b]-3*x.p[b]+m.p[b])*v)),up:p.up.map((E,b)=>E+(x.up[b]-E)*_)})}}let i=0;e.forEach((f,d)=>{f.s=i;let p=e[(d+1)%e.length];i+=Math.hypot(...p.p.map((x,m)=>x-f.p[m]))});let s=1200,r=[];for(let f=0,d=0;f<s;f++){let p=f/s*i;for(;d<e.length-1&&e[d+1].s<=p;)d++;let x=e[d],m=e[(d+1)%e.length],g=(p-x.s)/((d+1<e.length?m.s:i)-x.s);r.push({p:x.p.map((_,M)=>_+(m.p[M]-_)*g),up:x.up.map((_,M)=>_+(m.up[M]-_)*g)})}let a=f=>r[(f+s)%s];r.forEach((f,d)=>{f.t=Hh(a(d+2).p.map((p,x)=>p-a(d-2).p[x]))});let o=r.map((f,d)=>{let p=a(d+14).t.map((x,m)=>x-a(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((f,d)=>{let p=Math.max(0,f.up[1]),x=f.up.map((g,_)=>g+o[d][_]*.75*p),m=Hh(Z0(f.t,x));f.u=Z0(m,f.t)});let l=r.reduce((f,{p:d},p)=>d[1]>r[f].p[1]?p:f,0),c=r[l].p[1],h=[0],u=i/s;for(let f=0;f<s;f++){let d=f*u,p=i-d,x=f<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[f].p[1]-(f-l)/s*.8)));x=Math.min(x,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[f]+u/x)}return od={length:i,count:s,samples:r,times:h,duration:h[s]*1e3}}var $0=()=>ld();function cd(n){let{times:t,count:e,length:i}=ld(),s=n/1e3;if(s<=0)return 0;if(s>=t[e])return i;let r=0,a=e;for(;a-r>1;){let o=r+a>>1;t[o]<=s?r=o:a=o}return(r+(s-t[r])/(t[a]-t[r]))/e*i}function J0(n){let{length:t,count:e,samples:i}=ld(),s=(n%t+t)%t/t*e,r=Math.floor(s),a=s-r,o=i[r%e],l=i[(r+1)%e],c=h=>o[h].map((u,f)=>u+(l[h][f]-u)*a);return{p:c("p"),t:Hh(c("t")),u:Hh(c("u"))}}var K0=1.28,j0=n=>({car:Math.floor(n/2),side:n%2?-1:1}),vs=Array.from({length:6},(n,t)=>({x:2424+t*38.5,y:622,targetY:335}));var nT=5*6e4,hd=(n,t)=>{let e=ir(n),i=ir(n+.01),s=Math.hypot(i.x-e.x,i.y-e.y);return{x:e.x+(i.y-e.y)/s*t,y:e.y-(i.x-e.x)/s*t}},Q0=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([n,t])=>hd(n,t)),kh=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([n,t])=>({...hd(n,t),r:25}));var iT=Array.from({length:6},(n,t)=>hd(-.05-Math.floor(t/2)*.075,t%2?-17:17));var sT=Qm.bike;var lr=8,Zv=45e3,Hr={x:3060,y:480,r:5.4,hub:6.7};function tg(n){let t=Math.max(0,Math.min(1,n/Zv)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var fd=(n,t)=>{let e=t+n/lr*Math.PI*2;return{x:Math.sin(e)*Hr.r,h:Hr.hub-Math.cos(e)*Hr.r}},eg=n=>[0,1,lr-1][Math.floor(n/2)],Pi={left:2562,top:712,right:2918,bottom:888};var rT=Array.from({length:6},(n,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((Pi.left+Pi.right)/2+Math.cos(e)*125),y:Math.round((Pi.top+Pi.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var ng=Array.from({length:15},(n,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var ig=[-34,0,34].map(n=>({x:Fi.toss.x+n,y:Fi.toss.y-18}));var ud=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],Gh=(n,t,e=.05,i=6)=>{let s=new P(...n),r=new P(...t);return new ce(e,e,s.distanceTo(r),i).applyQuaternion(new ke().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},$v={t:[0,0,1],u:[0,1,0]};function Jv(n){let{r:t,hub:e}=Hr,i=new de,s=new de,r=dt(Hr.x),a=gt(Hr.y);i.position.set(r,0,a);let o=[];for(let u of[-1,1]){for(let f of[-1,1])o.push([Gh([f*2.6,0,u*.95],[0,e,u*.7],.12,8),"#fff6e8"],[pt(.32,.38,.16,f*2.6,.08,u*.95,10),"#e9e2cf"]);o.push([Gh([-1.35,e*.48,u*.83],[1.35,e*.48,u*.83],.06),"#ff8fae"])}o.push([Mt(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[Mt(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new bt(Et(o),n),c=[[pt(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[kt(.34,0,0,.86,12),"#ff6f91"]];for(let u of[-.55,.55]){c.push([new $t(t,.075,6,56).translate(0,0,u),"#ff6f91"],[new $t(t*.62,.05,5,40).translate(0,0,u),"#7fd0e8"]);for(let f=0;f<lr;f++){let d=f/lr*Math.PI*2;c.push([Gh([0,0,u],[Math.sin(d)*t,-Math.cos(d)*t,u],.045),"#fff6e8"],[kt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,u*1.12,7),ud[f%6]])}}for(let u=0;u<lr;u++){let f=u/lr*Math.PI*2;c.push([Gh([Math.sin(f)*t,-Math.cos(f)*t,-.6],[Math.sin(f)*t,-Math.cos(f)*t,.6],.05),"#8a8794"])}s.add(new bt(Et(c),n)),s.position.y=e;let h=Array.from({length:lr},(u,f)=>{let d=ud[f%6],p=new bt(Et([[new ce(.62,.5,.5,14).translate(0,-.98,0),d],[new $t(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[pt(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(x=>[pt(.03,.03,.85,Math.cos(x*1.571+.785)*.55,-.32,Math.sin(x*1.571+.785)*.55,5),"#fff6e8"]),[new Te(.8,.42,14).translate(0,.28,0),d],[kt(.09,0,.52,0,7),"#ffd35e"]]),n);return i.add(p),p});return i.add(l,s),i.traverse(u=>{u.castShadow=u.isMesh}),{group:i,spin:s,cars:h,x:r,z:a}}function Kv(n,t){let e=new bt(Et([[Mt(.86,.2,1.1,0,.22,0,.1),t],[new vn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new vn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(i=>[new vn(.1,.95,4,8).rotateX(Math.PI/2).translate(i*.46,.16,0),"#4b4550"]),[Mt(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[Mt(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(i=>[kt(.085,i*.25,.38,.56,8),"#fff2a8"]),[new $t(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[pt(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[kt(.07,0,1.9,-.5,7),"#ffd35e"]]),n);return e.castShadow=!0,e}var Vn={x:Fi.toss.x,y:465,top:.78};function jv(n){let t=dt(Vn.x),e=gt(Vn.y),i=[[Mt(3.1,.1,1.7,t,Vn.top-.05,e,.04),"#fff1cf"],[Mt(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,a)=>[Mt(.25,.7,1.57,t-1.25+a*.5,.35,e,.03),"#fff6e8"])];ng.forEach((r,a)=>{let o=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][a%3];i.push([pt(.095,.105,.22,o,Vn.top+.11,l,10),c],[pt(.036,.09,.1,o,Vn.top+.27,l,10),c],[pt(.036,.036,.12,o,Vn.top+.37,l,8),c],[pt(.044,.044,.04,o,Vn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])i.push([pt(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);i.push([Mt(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)i.push([Mt(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[kt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,a)=>{let o=t-1.25+a*.5,l=1.76,c=e-.93;i.push([kt(.15,o,l+.13,c,10),r],[kt(.14,o,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[kt(.055,o+h*.1,l+.48,c,7),r],[kt(.02,o+h*.05,l+.39,c+.145,5),"#33303a"]]),[kt(.045,o,l+.33,c+.14,7),"#fff6e8"])});let s=new bt(Et(i),n);return s.castShadow=s.receiveShadow=!0,s}function sg(n,t){let e=new de,i=Jv(n),s=jv(n),r=ud.map(b=>Kv(n,b)),a=(Pi.right-Pi.left)/Re,o=(Pi.bottom-Pi.top)/Re,l={x:dt((Pi.left+Pi.right)/2),z:gt((Pi.top+Pi.bottom)/2)},c=[[Mt(a+.5,.05,o+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let b=0;b<9;b++)for(let y=0;y<4;y++)(b+y)%2&&c.push([Mt(a/9,.052,o/4,l.x+(b-4)*a/9,.012,l.z+(y-1.5)*o/4,.01),"#6b7a99"]);let h=new bt(Et(c),n);h.receiveShadow=!0;let u=new Ge(new $t(.135,.026,7,20).rotateX(Math.PI/2),n.clone(),40),f=new zt;u.material.vertexColors=!1;for(let b=0;b<40;b++)u.setColorAt(b,f.set(["#ff5d7a","#ffb52e","#4fb0ea"][b%3]));u.count=0,u.frustumCulled=!1,u.castShadow=!0,u.customDepthMaterial=si.repeated,e.add(i.group,s,h,u,...r);let d=new Zt,p=new ke,x=new zn,m=new P(1,1,1),g=new P,_=new WeakSet,M=0,v=[],E=({x:b,y},S)=>g.set(dt(Vn.x)+b,S,gt(Vn.y)-y);return{group:e,karts:r,moving:[i.spin,...i.cars,...r,u],get cars(){return v},aimPoint:b=>E(b,Vn.top+.36).clone(),seat(b,y){if(b.fun?.kind==="wheel"&&b.fun.seat!==void 0){let{x:C,h:A}=fd(eg(b.fun.seat),M);return{rails:$v,position:new P(i.x+C+(b.fun.seat%2?.24:-.24),A-.72,i.z)}}let S=b.fun?.kind==="karts"&&v.find(({id:C})=>C===b.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new P(dt(S.x)-Math.sin(S.a)*.12,.3,gt(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(b,y,S,C){let{kind:A}=b.fun,R=Math.max(1,1.75/S);if(A==="wheel"){let{position:N}=this.seat(b);if(!y)return{eye:new P(i.x,7,i.z+21*R),look:new P(i.x,6.2,i.z),fov:38,reach:26,far:!0};let D=-2.05+Math.sin(C/9e3)*.75;return{eye:N.clone().add(new P(0,.95,.3)),look:N.clone().add(new P(Math.sin(D)*20,-3.4-N.y*.28,Math.cos(D)*-20+8)),fov:52,reach:66,far:!0}}if(A==="karts")return{eye:new P(l.x,10.4*R,l.z+8.6*R),look:new P(l.x,0,l.z+.35),fov:34,reach:17};if(A==="toss")return{eye:new P(dt(Vn.x)+.1,3.35,gt(Vn.y)+3.7*Math.max(1,1.2/S)),look:new P(dt(Vn.x),.98,gt(Vn.y)-.12),fov:32}},update(b,y,S){let{state:C,fair:A}=y;M=C.wheel.phase==="run"?tg(S-C.wheel.startedAt):0,i.spin.rotation.z=M,i.cars.forEach((N,D)=>{let{x:H,h:q}=fd(D,M);N.position.set(H,q,0),N.rotation.z=Math.sin(b/900+D)*.035}),{cars:v}=A,r.forEach((N,D)=>{let H=v.find(({spot:V})=>V===D),q=!H;N.position.set(q?l.x-2.6+D*1.04:dt(H.x),.02,q?l.z-o/2+.75:gt(H.y)),N.rotation.y=q?0:H.a,N.visible=!q||!v.length});for(let N of A.bumps)_.has(N)||(_.add(N),t.burst(dt(N.x),.5,gt(N.y),["#ffe27a","#ffffff","#ff9d6b"],8));let R=0;for(let[N,{thrown:D}]of Object.entries(C.toss))D.forEach((H,q)=>{if(R>=36||A.rings.some(W=>W.id===N&&W.index===q))return;let V=H.bottle<0&&(Math.abs(H.x)>1.5||Math.abs(H.y)>.8);u.setMatrixAt(R++,d.compose(E(H,H.bottle>=0?Vn.top+.25:V?.04:Vn.top+.03),p.setFromEuler(x.set(H.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:N,hit:D,started:H,caught:q}of A.rings){let V=Math.min(1,(b-H)/520),W=ig[N],z=E(D,Vn.top+(q?.3:.04)).clone(),L=g.set(dt(W.x),.85,gt(W.y)-.4).lerp(z,V);L.y+=Math.sin(V*Math.PI)*.85,u.setMatrixAt(R++,d.compose(L,p.setFromEuler(x.set(Math.sin(V*9)*.25*(1-V),V*9,0)),m))}u.count=R,u.instanceMatrix.needsUpdate=!0}}}var yd=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function Qv([n,t,e,i],s){let r=[],a=(o,l,c,h)=>{let u=Math.hypot(c-o,h-l),f=Math.max(1,Math.round(u/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<f;p++){let x=o+(c-o)*(p+.5)/f,m=l+(h-l)*(p+.5)/f;if(s&&Math.abs(m-i)<2&&Math.abs(x-s.x)<s.half)continue;let g=u/f/Re;for(let _ of[.22,.46])r.push([new hn(g,.07,.05).rotateY(d).translate(dt(x),_,gt(m)),"#fff6e8"]);r.push([new hn(.12,.66,.08).rotateY(d).translate(dt(x),.33,gt(m)),yd[p%5]],[kt(.075,dt(x),.7,gt(m),6),"#fff6e8"])}};return a(n,t,e,t),a(n,i,e,i),a(n,t,n,i),a(e,t,e,i),Et(r)}function Qo({label:n,icon:t,x:e,y:i},s){let r=new de,a=t+" "+n,o=new bt(Et([[pt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[pt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[Mt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...yd.map((c,h)=>[kt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new bt(new an(1.84,.4),sr(a,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),o.castShadow=!0,r.add(o,l),r.position.set(dt(e),0,gt(i)),r}function tb(n){let e=(c,h,u,f)=>{let d=[],p=[],x=[],m=new zt;for(let _=0;_<=120;_++){let M=_/120*Math.PI*2,v=ir(M),E=ir(M+.01),b=Math.hypot(E.x-v.x,E.y-v.y),y=(E.y-v.y)/b,S=-(E.x-v.x)/b;for(let C of[c,h])d.push(dt(v.x+y*C),u,gt(v.y+S*C)),m.set(f[_%f.length]).toArray(p,p.length);_<120&&x.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}let g=new Ue;return g.setAttribute("position",new Se(d,3)),g.setAttribute("color",new Se(p,3)),g.setIndex(x),g.computeVertexNormals(),g},i=new de,s=new wi({vertexColors:!0,side:bn}),{half:r}=Qi,a=c=>{let h=new bt(c,s);h.receiveShadow=!0,i.add(h)};a(e(-r,r,.012,["#e9bd90","#e6b888"])),a(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),a(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let o=ir(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new hn(.17,.012,.165).translate(dt(o.x)+h*.17,.024,gt(o.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return i.add(new bt(Et(l),n)),i}var Wh=fi/2/Re,Xh=ui/2/Re,md=n=>new P(n[0]-Wh,n[1],n[2]-Xh),eb=new Zt,dd=new P,Vh=new P,jo=new P;function gd(n,{t,u:e}){Vh.set(...t),jo.set(...e),dd.crossVectors(jo,Vh).normalize(),jo.crossVectors(Vh,dd),n.quaternion.setFromRotationMatrix(eb.makeBasis(dd,jo,Vh))}function rg(n,t,e,i,s,r){let a=[],o=[],l=[],c=[],h=Math.floor(n.length/t);for(let f=0;f<h;f++){let{p:d,t:p,u:x}=n[f*t],m=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],g=s(d,m,x);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,v=m.map((b,y)=>b*Math.cos(M)+x[y]*Math.sin(M));a.push(g[0]+v[0]*i-Wh,g[1]+v[1]*i,g[2]+v[2]*i-Xh),o.push(...v);let E=(f+1)%h;l.push(f*e+_,f*e+(_+1)%e,E*e+_,f*e+(_+1)%e,E*e+(_+1)%e,E*e+_)}}let u=new Ue;return u.setAttribute("position",new Se(a,3)),u.setAttribute("normal",new Se(o,3)),u.setIndex(l),[u,r]}var pd=.27;function nb(n){let t=new de,{samples:e,length:i}=$0(),s=e.length/i,r=(M,v,E,b,y)=>M.map((S,C)=>S+v[C]*b+E[C]*y),a=[...[-pd,pd].map(M=>rg(e,3,5,.05,(v,E,b)=>r(v,E,b,M,0),"#ff6f91")),rg(e,4,5,.075,(M,v,E)=>r(M,v,E,0,-.2),"#ffd35e")],o=new Zt,l=new Rn;for(let M=0;M<i;M+=.62){let v=e[Math.floor(M*s)%e.length];gd(l,v),l.position.copy(md(v.p)),l.updateMatrix(),a.push([new hn(pd*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<i;M+=2.1){let{p:v,u:E}=e[Math.floor(M*s)%e.length],b=v[1]-.22;E[1]<.55||b<.5||e.some(({p:y})=>y[1]<v[1]-.8&&Math.hypot(y[0]-v[0],y[2]-v[2])<.5)||c.push([pt(.07,.1,b,v[0]-Wh,b/2,v[2]-Xh,7),"#8fd8f5"],[pt(.2,.24,.1,v[0]-Wh,.05,v[2]-Xh,9),"#e9e2cf"])}let h=new bt(Et(a),n),u=new bt(Et(c),n);h.castShadow=u.castShadow=!0;let f=dt(2730),d=gt(97),p=[];for(let M=0;M<12;M++)p.push([Mt(.5,.07,2,f-2.75+M*.5,2.75,d-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[kt(.25,f-2.75+M*.5,2.72,d+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let x=new bt(Et([[Mt(6.4,.62,.8,f,.31,d+.12,.06),"#f3d79b"],[Mt(6.4,.1,.86,f,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[pt(.06,.07,2.7,f+M,1.35,d+.3,8),"#fff6e8"],[pt(.06,.07,2.7,f+M,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[Mt(1.6,.2*(3-M),.3,f-.25,.1*(3-M),d+.68+M*.28,.03),"#dba872"])]),n);x.castShadow=x.receiveShadow=!0,t.add(h,u,x);let m=Et([[Mt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[Mt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[Mt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[Mt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[pt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new $t(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=Et([[kt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new Te(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[kt(.07,M*.17,.42,.92,8),"#2f2a3a"],[kt(.025,M*.17-.02,.45,.98,6),"#ffffff"],[kt(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[kt(.045,0,.33,.96,7),"#ff7a93"]]),_=[0,1,2].map(M=>{let v=new de,E=b=>{let y=new bt(b,n);y.castShadow=!0,v.add(y)};return E(m),M||E(g),t.add(v),v});return{group:t,cars:_,matrix:o}}var xd=1.35,Ua=.85;function ib(n){let t=new de,i=Et([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,x)=>[new ce(Ua*(1-x/10),Ua*(1-x/10),.05,30).rotateX(Math.PI/2).translate(0,xd,-.03+x*.006),p]),[new ce(Ua+.06,Ua+.06,.12,30).rotateX(Math.PI/2).translate(0,xd,-.09),"#e3c07f"],...[-1,1].map(p=>[pt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[pt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Ge(i,Ri(n),vs.length),r=new Zt;vs.forEach(({x:p,targetY:x},m)=>s.setMatrixAt(m,r.setPosition(dt(p),0,gt(x)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=si.repeated;let[a,o,l,c]=Fi.archery.yard,h=(a+l)/2,u=new bt(Et([...Array.from({length:5},(p,x)=>[Mt(1.25,1.1,.7,dt(a+24+x*48),.55,gt(o+12),.2,1),x%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,x)=>[Mt(1.25,.8,.6,dt(a+48+x*48),1.45,gt(o+10),.2,1),"#e3bb5f"]),[Mt((l-a)/Re,.1,.3,dt(h),.86,gt(c+6),.04),"#dba872"],...[a+8,h,l-8].map(p=>[pt(.06,.07,.84,dt(p),.42,gt(c+6),8),"#96633f"]),...vs.map(({x:p},x)=>[new bi(.36,20).rotateX(-Math.PI/2).translate(dt(p),.014,gt(622)),yd[x%5]])]),n);u.castShadow=u.receiveShadow=!0;let f=new bt(Et([[pt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[kt(.07,0,2.62,0,7),"#ff5d4d"]]),n),d=new bt(new Te(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new wi({color:"#ff8f3a",side:bn}));return f.position.set(dt(a-6),0,gt(470)),d.position.set(dt(a-6),2.4,gt(470)),t.add(s,u,f,d),{group:t,ribbon:d}}var _d=()=>Et([[pt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new Te(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(n=>[new hn(.006,.09,.16).translate(0,.045,-.32).rotateZ(n*2.094),n?"#fff6e8":"#ff5d4d"])]);function ag(n,t,e){let i=new de,s=ee({vertexColors:!0});for(let{yard:R}of Object.values(Fi))if(R){let N=new bt(Qv(R),s);N.castShadow=!0,i.add(N)}for(let R of Object.values(Fi))i.add(Qo({...R,x:R.sign?.[0]??R.x-74,y:R.sign?.[1]??R.y-14},s));let r=nb(s),a=ib(s),o=sg(s,e);i.add(tb(s),r.group,a.group,o.group);let l=new Ge(new bi(1,22).rotateX(-Math.PI/2),new wi({color:"#7a5335"}),kh.length),c=new Ge(new bi(1,14).rotateX(-Math.PI/2),new $e({color:"#a97650"}),kh.length),h=new Zt;kh.forEach(({x:R,y:N,r:D},H)=>{l.setMatrixAt(H,h.makeScale(D/Re*1.1,1,D/Re*.86).setPosition(dt(R),.02,gt(N))),c.setMatrixAt(H,h.makeScale(D/Re*.5,1,D/Re*.26).setPosition(dt(R)-.1,.026,gt(N)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let u=new Ei(new Hn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([R,N])=>new At(R,N))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),f=new $e({color:"#ffd52e"}),d=Q0.map(({x:R,y:N})=>{let D=new bt(u,f);return D.position.set(dt(R),.7,gt(N)),D.moves=!0,i.add(D),D});i.add(l,c);let p=_d(),x=new Ge(p,Ri(s),48);x.count=0,x.frustumCulled=!1,i.add(x);let m=new Set([...o.moving,...r.cars,a.ribbon,...d]);i.traverse(R=>{!m.has(R)&&!m.has(R.parent)&&(R.matrixAutoUpdate=!1,R.updateMatrix())}),t.add(i);let g=new Zt,_=new ke,M=new P(1,1,1),v=new P,E=new P,b=new P(0,0,1),y=null,S=0,C=(R,N,D)=>v.set(dt(vs[R].x)+N*Ua,xd+D*Ua,gt(vs[R].targetY)+.04),A=R=>J0(S+1.6-R*K0);return{group:i,orient:gd,speed:0,get cars(){return o.cars},aimPoint:({kind:R,lane:N},D)=>R==="toss"?o.aimPoint(D):C(N,D.x,D.y).clone(),seat(R){if(R.fun?.kind!=="coaster"||R.fun.seat===void 0)return o.seat(R);let{car:N,side:D}=j0(R.fun.seat),H=A(N),{p:q,t:V,u:W}=H,z=[W[1]*V[2]-W[2]*V[1],W[2]*V[0]-W[0]*V[2],W[0]*V[1]-W[1]*V[0]];return{rails:H,position:md(q.map((L,O)=>L+z[O]*D*.25+W[O]*.22-V[O]*.12))}},shot(R,N,D,H){if(!R?.fun)return null;if(["wheel","karts","toss"].includes(R.fun.kind))return o.shot(R,N,D,H);if(R.fun.kind==="archery"){let O=dt(R.x),G=gt(R.y);return{eye:new P(O+.66,1.95,G+2.5),look:new P(dt(vs[R.fun.lane].x)+.12,1.15,gt(vs[R.fun.lane].targetY)),fov:25}}let q=this.seat(R);if(!q)return null;let{t:V,u:W}=q.rails,z=E.set(...V),L=new P(...W);return N?{eye:q.position.clone().addScaledVector(L,1.08).addScaledVector(z,.16),look:q.position.clone().addScaledVector(z,6).addScaledVector(L,.5),up:L,fov:62,reach:26,quick:!0}:{eye:q.position.clone().add(new P(0,4.4,10.5)),look:q.position.clone(),fov:34,reach:20}},update(R,N,D,H){if(y=D?.state,i.visible=N.x>24&&N.z<44,!i.visible||!y)return;o.update(R,D,H),S=y.coaster.phase==="run"?cd(H-y.coaster.startedAt):0,this.speed=y.coaster.phase==="run"?(cd(H-y.coaster.startedAt+200)-S)*5:0,r.cars.forEach((W,z)=>{let L=A(z);W.position.copy(md(L.p)).addScaledVector(jo.set(...L.u),.02),gd(W,L)});let q=D.own?.wind??Math.sin(R/5e3)*.5;a.ribbon.rotation.set(0,q<0?0:Math.PI,0),a.ribbon.scale.set(.35+Math.abs(q)*.8,1,1),a.ribbon.rotation.y+=Math.sin(R/130)*.12,d.forEach((W,z)=>{W.visible=H>=y.race.taken[z],W.rotation.y=R/420+z,W.position.y=.7+Math.sin(R/260+z)*.08});let V=0;for(let{lane:W,hits:z}of Object.values(y.archery))z.forEach(({x:L,y:O},G)=>{if(V>=40||D.flights.some(st=>st.lane===W&&st.index===G))return;let rt=C(W,L,O);Math.hypot(L,O)>1.05&&(rt.z-=1.1,rt.y=Math.min(rt.y,.5)),x.setMatrixAt(V++,g.compose(rt.add(E.set(0,0,.24)),_.setFromUnitVectors(b,E.set(.05*(G-2),-.12,-1).normalize()),M))});for(let{lane:W,hit:z,started:L}of D.flights){let O=Math.min(1,(R-L)/380),G=C(W,z.x,z.y).clone(),rt=E.set(dt(vs[W].x),1.05,gt(vs[W].y)-.5).clone(),st=rt.clone().lerp(G,O);st.y+=Math.sin(O*Math.PI)*.35,x.setMatrixAt(V++,g.compose(st,_.setFromUnitVectors(b,G.sub(rt).normalize()),M))}x.count=V,x.instanceMatrix.needsUpdate=!0}}}var tl=(n,t,e=.03,i=6)=>{let s=new P(...n),r=new P(...t);return new ce(e,e,s.distanceTo(r),i).applyQuaternion(new ke().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function el(n,t,e,i=0){let a=[],o=[];for(let c=0;c<=14;c++){let h=c/14*2-1,u=(n+i)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,f=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+i)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let x=Math.PI+p/9*Math.PI;a.push(Math.cos(x)*u,f+e+Math.sin(x)*d,h*(t+i))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let u=c*10+h,f=u+9+1;o.push(u,f,u+1,u+1,f,f+1)}let l=new Ue;return l.setAttribute("position",new Se(a,3)),l.setIndex(i<0?o.reverse():o),l.computeVertexNormals(),l}var sb=(n,t,e,i)=>{let s=[];for(let r of[1,-1])for(let a=0;a<20;a++){let o=(a/20*2-1)*r;s.push(new P(r*(n*Math.pow(Math.max(0,1-Math.abs(o)**2.6),.62)+.015),Math.max(0,Math.abs(o)-.35)**2*.42+e,o*t))}return new Mr(new qs(s,!0),60,i,6,!0)},og,lg,rb=()=>(og??=Et([[el(.62,1.35,.42),"#f2f7fa"],[el(.62,1.35,.42,-.05),"#c98f5e"],[sb(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((n,t)=>[Mt(t===2?.86:1.08,.06,.26,0,.3,n,.025),"#e8b679"]),[kt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(n=>[pt(.05,.05,.1,n*.62,.46,-.1,8),"#8a8794"])]),lg??=Et([[tl([-.35,0,0],[1.25,0,0],.028),"#dba872"],[Mt(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:og,oarShape:lg}),qh=ee({vertexColors:!0,side:bn});function vd(){let{boatShape:n,oarShape:t}=rb(),e=new de,i=new bt(n,qh);i.castShadow=!0;let s=[1,-1].map(a=>{let o=new de,l=new bt(t,qh);return a<0&&(l.rotation.y=Math.PI),o.position.set(a*.6,.5,-.1),o.add(l),e.add(o),{holder:o,k:a}});e.add(i);let r=0;return{root:e,id:"boat",roll(a){r+=a*2.6},get stroke(){return r},row(a){for(let{holder:o,k:l}of s)o.rotation.y=l*Math.sin(r)*.55,o.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(a/760)*.035,e.rotation.x=Math.sin(a/990)*.025},dispose(){e.removeFromParent()}}}var kr={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},bd=-.02,Md="#edd49c",cg="#dcbd80";function ab(n){let t=(i,s,r,a)=>[[pt(a*.86,a,r,i,r/2,s,12),Md],[pt(a,a*.9,.07,i,r+.02,s,12),cg],...n>3?[[new Te(a*.95,.24,12).translate(i,r+.17,s),"#f4e0b0"]]:[]],e=[[new ne(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+n*.04,.12,.5+n*.03),cg],[Mt(.62,.26,.5,0,.2,0,.06),Md]];return n>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),n>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[Mt(.5,.16,.12,0,.42,.2,.03),Md]),n>3&&e.push(...t(0,0,.82,.2),[Mt(.17,.24,.03,0,.16,.265,.02),"#a98654"]),n>4&&e.push([pt(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[Mt(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(i=>[kt(.05,i,.84,.2,7),"#ffb7a3"]),[kt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),Et(e)}function hg(n,t){let e=new de,i=_=>dt(_),s=_=>gt(_),r=1.75,a=(_,M,v,E)=>[Mt(Math.abs(v-_)/Re+.07,.02,Math.abs(E-M)/Re+.07,i((_+v)/2),.018,s((M+E)/2),.005),"#ffffff"],o=s(un.top),l=s(un.bottom),c=i(un.net),h=[a(un.left,un.top,un.right,un.top),a(un.left,un.bottom,un.right,un.bottom),a(un.left,un.top,un.left,un.bottom),a(un.right,un.top,un.right,un.bottom),...[o-.25,l+.25].flatMap(_=>[[pt(.06,.075,r,c,r/2,_,9),"#5fb3f0"],[kt(.09,c,r+.02,_,8),"#ffd35e"]]),[tl([c,r-.06,o-.25],[c,r-.06,l+.25],.028),"#ffffff"],[tl([c,r-.62,o-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let _=1;_<16;_++){let M=o-.25+(l-o+.5)*_/16;h.push([tl([c,r-.62,M],[c,r-.06,M],.009,4),"#ffffff"])}for(let _=1;_<4;_++)h.push([tl([c,r-.06-_*.14,o-.25],[c,r-.06-_*.14,l+.25],.009,4),"#ffffff"]);let u=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[_,M,v]of u){h.push([pt(.035,.04,2,i(_),1,s(M),7),"#fff6e8"],[kt(.06,i(_),2.06,s(M),7),v],[Mt(.74,.03,1.5,i(_)+.72,.03,s(M)+.2,.01),v],[Mt(.74,.034,.22,i(_)+.72,.034,s(M)+.55,.01),"#fff6e8"],[Mt(.74,.034,.22,i(_)+.72,.034,s(M)-.1,.01),"#fff6e8"]);for(let E=0;E<8;E++)h.push([new ne(1.15,5,5,E*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(i(_),1.42,s(M)),E%2?"#fff6e8":v])}let f=new bt(Et(h),On(ee({vertexColors:!0,side:bn})));f.castShadow=f.receiveShadow=!0;let d=[-1,1].map(_=>{let M=vd();return M.root.position.set(i(Tn.x+_*58),bd,s(Tn.bottom-70+_*12)),M.root.rotation.y=_*.2,M});e.add(f,Qo({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:Tn.x-62,y:Tn.top-24},ee({vertexColors:!0})),...d.map(({root:_})=>_)),n.add(e);let p=[],x=new Map,m=new bt(Et([[kt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(_=>[new $t(.198,.013,5,24).rotateY(_*1.05),_?"#5fb3f0":"#ffb52e"])]),qh);m.castShadow=!0;let g=new bt(new _r(.42,.52,26).rotateX(-Math.PI/2),new $e({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return n.add(m,g),{update(_,M,v,E){let b=M.z>18;e.visible=b;for(let R of d)b&&R.row(_);let y=new Set;if(b)for(let{id:R,x:N,y:D,stage:H}of v.castles){y.add(R);let q=x.get(R);q||(q={mesh:new bt(void 0,qh),stage:0},q.mesh.position.set(i(N),0,s(D)),q.mesh.castShadow=q.mesh.receiveShadow=!0,n.add(q.mesh),x.set(R,q)),q.stage!==H&&(q.stage=H,q.at=_,q.mesh.geometry=p[H]??=ab(H),H===5&&t.confetti(i(N),1.2,s(D),14));let V=Math.min(1,(_-q.at)/300);q.mesh.scale.set(1.15,1.15*(.6+.4*V+Math.sin(V*Math.PI)*.15),1.15)}for(let[R,{mesh:N}]of x)y.has(R)||(N.removeFromParent(),x.delete(R));let S=v.now;if(m.visible=g.visible=!!(b&&S),!m.visible)return;m.position.set(i(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(_/260*!S.resting,0,_/340*!S.resting),E.add(i(S.x),s(S.y),.24);let{to:C,rally:A}=v.ball;g.visible=!S.resting,g.position.set(i(C.x),.03,s(C.y)),g.scale.setScalar(1+S.high*.16),this.rally=A>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+A}:null},rally:null}}var ri=n=>[1,-1].flatMap(n),Pe=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ne(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),Yh=(n,t,e,i)=>ri(s=>[[Pe(i,s*n,t,e,.8,1,.8,7),"#2f2a38"],[Pe(i*.38,s*(n+i*.3),t+i*.4,e+i*.6,1,1,1,5),"#ffffff"]]),Sd=(n,t,e=5)=>new Mr(new qs(n.map(i=>new P(...i))),n.length*3,t,e),nl={reef:{air:"#4fc3dc",near:10,far:31,sky:"#d2f6ff",ground:"#a9dcd6",glow:1.7,sun:"#fdf6de",light:1.6},kelp:{air:"#2f8f92",near:12,far:30,sky:"#bdf0dd",ground:"#6fae8c",glow:1.45,sun:"#d8ffd6",light:1.35},wreck:{air:"#1f4f7d",near:11,far:27,sky:"#9cc7f2",ground:"#4d6f96",glow:1.35,sun:"#bfe0ff",light:.95}};function ob(){let n=Ae.left-700,t=Ae.right+700,e=1450,i=3150,s=120,r=40,a=new an(1,1,s,r).rotateX(-Math.PI/2),o=a.attributes.position,l=new Float32Array(o.count*3),c=xn(91),h=[new zt("#efdfb4"),new zt("#a3b894"),new zt("#8296ad")],u=new zt;for(let p=0;p<o.count;p++){let x=n+(o.getX(p)+.5)*(t-n),m=e+(o.getZ(p)+.5)*(i-e),g=Math.max(0,kn(x)+45-m)/Re,_=Math.max(0,m-2790)/Re,M=Math.sin(x/83)*Math.cos(m/61)*.09+Math.sin(x/31+m/47)*.035;o.setXYZ(p,dt(x),g*1.25+_*-.18+M,gt(m+ni));let v=Math.min(1,Math.max(0,(x-700)/700)),E=Math.min(1,Math.max(0,(x-1900)/700));u.copy(h[0]).lerp(h[1],v).lerp(h[2],E).multiplyScalar(.94+c()*.1),u.toArray(l,p*3)}a.deleteAttribute("uv"),a.setAttribute("color",new Ve(l,3)),a.computeVertexNormals();let f=`vec2 q = p.xz * 1.15; float one = sin(q.x * 1.6 + uTime * .7 + sin(q.y * 1.4 + uTime * .5) * 1.5), two = sin(q.y * 1.8 - uTime * .6 + sin(q.x * 1.2 - uTime * .4) * 1.6);
    float web = pow(smoothstep(.6, 1., 1. - abs(one + two) * .62), 2.2); float ripple = sin(p.z * 5.2 + sin(p.x * .9) * 1.8 + sin(p.x * 2.3) * .4);
    diffuseColor.rgb *= 1. - smoothstep(.55, 1., ripple) * .06; diffuseColor.rgb += vec3(.24, .3, .3) * web * (1. - smoothstep(10., 62., p.x) * .82);`,d=new bt(a,ee({vertexColors:!0,paint:f,rim:0}));return d.receiveShadow=!0,d.frustumCulled=!1,d}var lb={branch:()=>Et(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.1+t%3*.1,s=.5+t%4*.16;return[[Sd([[Math.cos(e)*.04,0,Math.sin(e)*.04],[Math.cos(e)*i,s*.5,Math.sin(e)*i],[Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1]],.05),t%2?"#ffffff":"#e6e0ea"],[Pe(.075,Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1,1,1,1,6),"#ffffff"]]}).flat()),tubes:()=>Et([[0,0,.62,.13],[.22,.06,.44,.11],[-.2,.1,.5,.12],[.05,-.22,.36,.1],[-.12,-.16,.7,.1],[.2,-.16,.3,.09]].flatMap(([n,t,e,i])=>[[pt(i*1.15,i*.8,e,n,e/2,t,9),"#f4eef8"],[new $t(i*1.02,i*.28,5,10).rotateX(Math.PI/2).translate(n,e,t),"#ffffff"],[new bi(i,9).rotateX(-Math.PI/2).translate(n,e+.005,t),"#6b5672"]])),fan:()=>Et([[pt(.05,.07,.3,0,.13,0,6),"#d8c8dc"],...[-.95,-.55,-.18,.18,.55,.95].flatMap((n,t)=>[[new ce(.022,.035,.8,5).translate(0,.4,0).rotateZ(n).translate(0,.22,0),"#ffffff"],[Pe(.2,0,.74,0,.72,1.35,.12,8).rotateZ(n).translate(0,.2,t%2*.03),t%2?"#f3e8f6":"#ffffff"]])]),brain:()=>Et([[Pe(.36,0,.14,0,1.15,.78,1,12),"#ffffff"],...Array.from({length:7},(n,t)=>[new $t(.35,.022,4,16,Math.PI).rotateY(t/7*Math.PI).scale(1.17,.8,1.02).translate(0,.14,0),"#d9cfe0"])]),plate:()=>Et([[pt(.06,.12,.34,0,.16,0,8),"#e3d7e8"],[pt(.5,.16,.1,0,.36,0,14),"#ffffff"],[pt(.34,.1,.08,.08,.56,.05,12),"#f1e9f5"],[pt(.05,.08,.2,.05,.46,.03,7),"#e3d7e8"]]),grass:()=>Et(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.05+t*.025,s=.4+t%3*.16;return[new Te(.035,s,4).translate(Math.cos(e)*i,s/2,Math.sin(e)*i),t%2?"#ffffff":"#dfe8d2"]}))},cb=()=>Et([0,1,2].flatMap(n=>{let t=Math.cos(n*2.1)*.28,e=Math.sin(n*2.1)*.28,i=3.4+n*.75,s=[[new ce(.03,.05,i,5,5).translate(t,i/2,e),"#5b8f3a"]];for(let r=0;r*.42+.4<i;r++)s.push([new ne(1,5,3).scale(.34,.05,.11).rotateZ(.5).translate(.3,0,0).rotateY(r*2.3+n).translate(t,.4+r*.42,e),r%2?"#86b547":"#6da23f"]);return s.push([Pe(.09,t,i,e,1,1.4,1,6),"#c9cf6a"]),s}));function hb(n){let t=xn(77001),e=[],i={branch:[],tubes:[],fan:[],brain:[],plate:[],grass:[],kelp:[]},s=["#ff7f9d","#ff9d5c","#ffd25e","#c58cf0","#7fd6f5","#ff6f8f","#8fe0a8"],r=["#a98fc4","#7fa8c9","#8fb7a8"],a=["branch","tubes","fan","brain","plate"];for(let{x:o,y:l,r:c,size:h,turn:u}of Au){let f=Ea(o),d=f==="reef"?6:f==="kelp"?3:2;e.push({x:o,y:l,size:h*1.06,turn:u,color:f==="reef"?"#e9d8ce":f==="kelp"?"#b9c7ae":"#8fa3bd"});for(let p=0;p<d;p++){let x=u+p/d*6.283+t()*.5,m=p%3?c*1.02:c*.42,g=a[Math.floor(t()*a.length)],_=f==="wreck"?r:s;i[g].push({x:o+Math.cos(x)*m,y:l+Math.sin(x)*m,h:p%3?0:h*.62,turn:t()*6.283,size:.75+t()*.75,color:_[Math.floor(t()*_.length)]})}}for(let o=0;o<620*n;o++){let l=Ae.left+40+t()*(Ae.right-Ae.left-80),c=ni+kn(l)+20+t()*(2760-kn(l)),h=Ea(l),u=t();Math.hypot(l-Ai.x,c-Ai.y)<70||tr.some(f=>Math.hypot(f.x-l,f.y-c)<60)||Math.hypot(l-ci.x,(c-ci.y)*2.2)<ci.long*.56||(h==="kelp"&&u<.42?i.kelp.push({x:l,y:c,turn:t()*6.283,size:.75+t()*.5}):h==="reef"&&u<.26?i[a[Math.floor(t()*a.length)]].push({x:l,y:c,turn:t()*6.283,size:.5+t()*.55,color:s[Math.floor(t()*s.length)]}):u<.75&&i.grass.push({x:l,y:c,turn:t()*6.283,size:.8+t()*.9,color:h==="reef"?"#7fd08a":h==="kelp"?"#7fae52":"#5f8fa0"}))}return{rocks:e,sets:i}}function fb(){let n=["#7d6552","#6b5648","#8a725c"],t=[[el(1.9,6.6,1.9),"#6f5a4a"],[el(1.9,6.6,1.9,-.12),"#4d4038"]];for(let s=0;s<9;s++)s!==5&&t.push([Mt(3.3-Math.abs(s-4)**2*.1,.08,.92,0,1.55+s%3*.03,(s-4)*1.02,.02),n[s%3]]);t.push([new ce(.13,.19,3.6,8).rotateX(.22).rotateZ(-.18).translate(.2,3.1,1.2),"#8a6b4f"],[new ce(.07,.09,2.8,7).rotateZ(1.42).translate(.32,4,1.45),"#8a6b4f"],[new ce(.11,.15,2.6,7).rotateX(1.35).translate(.9,1.8,-3.2),"#7d6048"]),t.push([Mt(2.5,1.3,1.7,0,2.2,-4.6,.08),"#8a6e55"],[Mt(2.8,.16,2,0,2.9,-4.6,.06),"#a5533f"],...ri(s=>[[Mt(.5,.5,.06,s*.65,2.3,-3.73,.04),"#2b3a4c"],[Mt(.6,.08,.08,s*.65,2.05,-3.72,.02),"#c9a56b"]])),t.push([new an(1.5,1.7,3,3).rotateY(.4).translate(.55,3.1,1.5),"#d7dccb"],[kt(.3,0,1.5,6.55,9),"#c9a56b"],...[-2.6,-.6,1.4,3.2].flatMap(s=>ri(r=>[[kt(.13,r*1.72*(1-Math.abs(s)*.045),1.35,s,7),"#3b3230"]])));for(let[s,r,a,o]of[[1.4,1.75,2.8,.3],[-1.2,1.7,-1.6,.26],[-.6,3,-4.2,.22]])t.push([Pe(o,s,r,a,1.3,.5,1,8),"#6f9f6a"]);let e=t.map(([s,r])=>(s.attributes.normal||s.computeVertexNormals(),[s,r])),i=new bt(Et(e),On(ee({vertexColors:!0,side:bn})));return i.position.set(dt(ci.x),-.55,gt(ci.y)),i.rotation.set(0,Math.PI/2+ci.turn,0),i.rotateZ(.2),i.castShadow=i.receiveShadow=!0,i}function ub(){let n=ee({vertexColors:!0,rim:.4}),t=new de,e=new bt(Et([[Mt(1.1,.5,.7,0,.27,0,.05),"#a8693c"],...ri(s=>[[Mt(.1,.54,.74,s*.4,.27,0,.02),"#e8b84f"]]),[Mt(1,.06,.6,0,.52,0,.02),"#ffd45e"],...[[-.3,.1],[.05,-.1],[.3,.12],[-.1,.16],[.2,-.16]].map(([s,r])=>[pt(.09,.09,.03,s,.56,r,9),"#fff0a0"])]),n),i=new bt(Et([[new ce(.36,.36,1.12,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).scale(1,.8,1).translate(0,0,.35),"#b97845"],...ri(s=>[[new $t(.36,.045,5,12,Math.PI).rotateY(Math.PI/2).scale(1,.82,1).translate(s*.4,0,.35),"#e8b84f"]]),[Mt(.2,.22,.08,0,-.02,.72,.03),"#ffd45e"]]),n);return i.position.set(0,.53,-.35),e.castShadow=i.castShadow=!0,t.add(e,i),t.position.set(dt(Ai.x),0,gt(Ai.y)),t.rotation.y=.3,t.scale.setScalar(1.15),{root:t,lid:i}}var db={seaturtle:{size:.95,body:()=>[[Pe(.62,0,.1,0,1,.5,1.18,14),"#5f9f5a"],[Pe(.6,0,-.02,0,.96,.34,1.12,12),"#f0dfa2"],...[[0,.36,0,.24],[.3,.27,.3,.17],[-.3,.27,.3,.17],[.32,.27,-.26,.17],[-.32,.27,-.26,.17],[0,.3,.5,.15],[0,.3,-.48,.15]].map(([n,t,e,i])=>[Pe(i,n,t,e,1,.32,1,7),"#8cc870"]),[Pe(.27,0,.1,.92,.95,.9,1.1,10),"#a9d98c"],...Yh(.17,.16,1.08,.065),...ri(n=>[[Pe(.2,n*.5,-.02,-.62,.8,.2,1.2,8).rotateY(n*.5),"#a9d98c"],[Pe(.045,n*.2,.04,1.12,1,.6,.6,6),"#ffb3b0"]])],parts:ri(n=>[{at:[n*.5,.02,.42],pieces:[[Pe(.42,n*.4,0,-.12,1.15,.16,.5,9).rotateY(n*.35),"#a9d98c"]],move:(t,e)=>{t.rotation.z=n*(Math.sin(e*2)*.5+.1),t.rotation.y=n*Math.cos(e*2)*.25}}])},octopus:{size:1.05,body:()=>[[Pe(.52,0,.82,-.06,1,1.12,.98,14),"#d98adf"],[Pe(.4,0,.4,0,1.1,.6,1,12),"#c876d2"],...[[.26,1.2,.2],[-.3,1.08,.24],[.1,1.32,-.1]].map(([n,t,e])=>[Pe(.08,n,t,e,1,.8,1,6),"#efb4f0"]),...ri(n=>[[Pe(.12,n*.2,.72,.42,1,1.15,.6,9),"#ffffff"],[Pe(.065,n*.2,.72,.5,1,1.1,.6,7),"#2f2a38"],[Pe(.06,n*.32,.56,.42,1,.6,.5,6),"#ff9db5"]]),[new $t(.05,.014,4,8,Math.PI).rotateZ(Math.PI).translate(0,.57,.46),"#7a3f86"]],parts:[0,1].map(n=>({at:[0,.3,0],pieces:Array.from({length:4},(t,e)=>{let i=(e*2+n)/8*6.283+.2,s=Math.cos(i),r=Math.sin(i);return[Sd([[s*.2,.05,r*.2],[s*.55,.02,r*.55],[s*.85,-.24,r*.85],[s*1.12,-.2,r*1.12],[s*1.22,-.02,r*1.22]],.085,6),n?"#d98adf":"#c876d2"]}),move:(t,e)=>{t.rotation.y=Math.sin(e*1.3+n*2)*.16,t.scale.y=1+Math.sin(e*2+n*3)*.3}}))},dolphin:{size:1,body:()=>[[Pe(.42,0,0,.1,.92,.95,2.1,14),"#7fb4d8"],[Pe(.38,0,-.09,.18,.9,.8,1.95,12),"#eef8ff"],[Pe(.3,0,.06,.78,1,.95,1.05,10),"#7fb4d8"],[Pe(.13,0,-.04,1.18,.8,.6,1.5,8),"#a5cde8"],...Yh(.24,.06,.92,.05),...ri(n=>[[Pe(.05,n*.24,-.04,.96,1,.6,.7,6),"#ffb3c0"],[Pe(.2,n*.42,-.18,.32,1.3,.16,.6,7).rotateZ(n*-.5),"#6ba3c9"]]),[new Te(.2,.42,5).scale(.3,1,1).rotateX(-.5).translate(0,.5,-.05),"#6ba3c9"]],parts:[{at:[0,0,-.62],pieces:[[new ce(.07,.26,.72,9).rotateX(-Math.PI/2).translate(0,0,-.28),"#7fb4d8"],...ri(n=>[[Pe(.26,n*.22,0,-.68,1.1,.16,.6,7).rotateY(n*-.35),"#6ba3c9"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*7)*.32}}]},ray:{size:1.15,body:()=>[[Pe(.4,0,0,0,1,.32,1.35,12),"#7f8fc9"],[Pe(.36,0,-.05,.02,1,.26,1.25,10),"#f3efff"],...Yh(.2,.12,.36,.06),[new ce(.012,.04,1.4,5).rotateX(Math.PI/2).translate(0,.02,-1.15),"#6a78b4"],...[[.1,.11,-.1],[-.12,.11,-.2],[0,.13,.08]].map(([n,t,e])=>[Pe(.05,n,t,e,1,.4,1,6),"#b8c4f2"])],parts:ri(n=>[{at:[n*.24,0,0],pieces:[[new Te(.52,1,3).scale(1,1,.14).rotateX(Math.PI/2).rotateY(n*Math.PI/2).rotateX(0).translate(n*.42,0,0),"#7f8fc9"],[Pe(.3,n*.3,-.03,0,1.4,.14,1.2,8),"#8f9fd8"]],move:(t,e)=>{t.rotation.z=n*Math.sin(e*2.4)*.5}}])},whale:{size:3,body:()=>[[Pe(.78,0,0,.2,1,.92,2.1,18),"#4f7fb8"],[Pe(.74,0,-.12,.34,.97,.78,2,16),"#dcecf7"],...Array.from({length:5},(n,t)=>[new $t(.7,.012,4,12,1.5).rotateZ(3.93).rotateY(0).scale(1,.84,1).translate(0,-.1,1.25-t*.24),"#a9c4dc"]),...Yh(.6,.02,1.16,.07),...ri(n=>[[Pe(.09,n*.62,-.12,1.2,.5,.6,1,6),"#ffb3c0"],[Pe(.4,n*.85,-.4,.42,1.3,.14,.5,8).rotateZ(n*-.35),"#44709f"]]),[new Te(.14,.3,5).scale(.4,1,1.2).rotateX(-.6).translate(0,.72,-.8),"#44709f"]],parts:[{at:[0,0,-1.2],pieces:[[new ce(.12,.5,1.2,10).rotateX(-Math.PI/2).translate(0,0,-.45),"#4f7fb8"],...ri(n=>[[Pe(.46,n*.42,.02,-1.16,1.15,.13,.55,8).rotateY(n*-.4),"#44709f"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*1.5)*.24}}]}},fg=["#ff9f43","#ffd84f","#5fb8f5","#ff7f9d","#b98cf0","#6fe0b8"],pb=(()=>{let n=xn(9090);return Array.from({length:22},(t,e)=>({x:Ae.left+150+e*195+n()*60,y:ni+1980+n()*620,wide:110+n()*130,high:1+n()*1.6,beat:17e3+n()*15e3,many:8+Math.floor(n()*7),color:fg[e%fg.length],turn:n()*6.28}))})();function ug(n,{detail:t=1}={}){let e=new de,i=ee({vertexColors:!0}),s=On(ee({vertexColors:!0,sway:.1,rim:.3}));e.visible=!1;let{rocks:r,sets:a}=hb(t),o=Et([[Pe(.92,0,.12,0,1,.72,.95,11),"#ffffff"],[Pe(.5,.5,.06,.3,1,.7,1,8),"#e8e2e0"],[Pe(.42,-.5,.08,-.26,1,.9,1,8),"#f2eeec"]]),l=[Jn([[o,i,!0]],r,26,{tall:.9,wide:1}),...Object.entries(lb).map(([st,X])=>Jn([[X(),st==="grass"?ee({vertexColors:!0,sway:.22}):i,st==="branch"||st==="fan"]],a[st],st==="grass"?110:44,{tall:1.1,wide:.6})),Jn([[cb(),s,!1]],a.kelp,46,{tall:4.6,wide:.8})];for(let{meshes:st}of l)e.add(...st);let c=fb(),{root:h,lid:u}=ub();e.add(ob(),c,h);let f=(st,X,nt,yt)=>{let wt=new Ge(st,Ri(X),nt);return wt.customDepthMaterial=si.repeated,wt.frustumCulled=!1,wt.count=0,wt.castShadow=!!yt,wt.instanceMatrix.setUsage(Rr),e.add(wt),wt},d=f(Et([[Pe(.13,0,0,.02,.62,.95,1.35,7),"#ffffff"],[new Te(.1,.15,4).scale(.3,1,1).rotateX(Math.PI/2).translate(0,0,-.2),"#e8e8e8"],[new Te(.06,.1,4).scale(.3,1,1).translate(0,.14,0),"#e8e8e8"],...ri(st=>[[Pe(.026,st*.066,.03,.12,.6,1,1,5),"#2f2a38"]])]),i,150),p=f(Et([[new ne(.34,14,7,0,6.283,0,1.75).scale(1,.85,1),"#ffc2e6"],[new ne(.24,10,5,0,6.283,0,1.6).scale(1,.8,1).translate(0,.02,0),"#ff8fce"],...ri(st=>[[Pe(.04,st*.12,.08,.31,1,1.1,.6,6),"#5b3a5c"]]),...Array.from({length:6},(st,X)=>{let nt=X/6*6.283;return[Sd([[Math.cos(nt)*.2,0,Math.sin(nt)*.2],[Math.cos(nt)*.24,-.25,Math.sin(nt)*.2],[Math.cos(nt)*.15,-.5,Math.sin(nt)*.22],[Math.cos(nt)*.22,-.75,Math.sin(nt)*.16]],.02,4),"#ffd9ef"]})]),ee({vertexColors:!0,transparent:!0,opacity:.82,rim:.7,sway:0}),gh.length),x=f(new ne(.1,8,6),ee({color:"#eefcff",transparent:!0,opacity:.62,rim:1.2,depthWrite:!1}),110),m=f(Et(Array.from({length:8},(st,X)=>{let nt=X/8*6.283;return[Pe(.2+X%3*.05,Math.cos(nt)*.55,.04,Math.sin(nt)*.5,1,.7,1,7),X%2?"#8fa6b0":"#a9bcc2"]})),i,tr.length);tr.forEach(({x:st,y:X},nt)=>m.setMatrixAt(nt,new Zt().setPosition(dt(st),0,gt(X)))),m.count=tr.length;let g=Object.fromEntries(Object.entries(db).map(([st,{body:X,parts:nt,size:yt}])=>{let wt=new de,St=new bt(Et(X()),i),Nt=nt.map(({at:ye,pieces:jt,move:Xt})=>{let ue=new bt(Et(jt),i);return ue.position.fromArray(ye),ue.castShadow=!0,wt.add(ue),ft=>Xt(ue,ft)});return St.castShadow=!0,wt.add(St),wt.scale.setScalar(yt),wt.visible=!1,e.add(wt),[st,{root:wt,moving:Nt,turn:0}]})),_=new bt(new Ue,new $e({color:"#dffcff",transparent:!0,opacity:.075,blending:Ro,depthWrite:!1,side:bn,fog:!1})),M=Array.from({length:7},(st,X)=>new an(.7+X%3*.55,13).rotateZ(-.32).translate(-10+X*3.4,4.5,-5+X%3*3.2));_.geometry=Et(M.map(st=>[st,"#ffffff"])),_.frustumCulled=!1,_.renderOrder=3;let v=new Ue,E=[30,9,22],b=xn(5),y=Math.round(150*t);v.setAttribute("position",new Ve(Float32Array.from({length:y*3},(st,X)=>b()*E[X%3]),3));let S=new ro(v,new Fn({uniforms:{uTime:Oi,uEye:{value:new P}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform vec3 uEye; varying float vGlow; const vec3 room = vec3(${E.map(st=>st.toFixed(1)).join(",")});
      void main(){ vec3 at = mod(position + vec3(uTime * .12, uTime * .07 + sin(uTime * .5 + position.x) * .1, 0.) - uEye, room) - room * vec3(.5, 0., .6) + uEye; at.y = mod(position.y + uTime * .07, room.y); vec4 eye = viewMatrix * vec4(at, 1.); vGlow = fract(position.x * 7.3) * .5 + .25; gl_PointSize = (1.2 + fract(position.z * 3.1) * 2.4) * 22. / -eye.z; gl_Position = projectionMatrix * eye; }`,fragmentShader:"varying float vGlow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., .94, vGlow * smoothstep(.5, .1, d)); }"}));S.frustumCulled=!1,S.renderOrder=3,e.add(_,S),n.add(e);let C=new Zt,A=new ke,R=new zn(0,0,0,"YXZ"),N=new P,D=new P,H=new zt,q=(st,X,nt,yt,wt,St,Nt,ye=0,jt=Nt)=>st.setMatrixAt(X,C.compose(N.set(nt,yt,wt),A.setFromEuler(R.set(ye,St,0)),D.set(Nt,jt,Nt))),V={x:1e9,z:1e9},W=new oi,z=new Zt,L=[],O={air:new zt(nl.reef.air),sky:new zt(nl.reef.sky),ground:new zt(nl.reef.ground),sun:new zt(nl.reef.sun),glow:1.7,light:1.7,near:13,far:34},G=-1e9,rt=!0;return{group:e,mood:O,open(st){G=st},breathe(st,X,nt,yt=1){for(let wt=0;wt<yt&&L.length<70;wt++)L.push({x:st+(Math.random()-.5)*.2,y:X,z:nt+(Math.random()-.5)*.2,size:.4+Math.random()*.7,sway:Math.random()*6})},leave(){rt=!0,L.length=0},update(st,X,nt,yt,wt,St,Nt){let ye=Ea(ki(yt.x)),jt=nl[ye],Xt=rt?1:1-Math.exp(-st*1.3);for(let Z of["air","sky","ground","sun"])O[Z].lerp(H.set(jt[Z]),Xt);for(let Z of["glow","light","near","far"])O[Z]+=(jt[Z]-O[Z])*Xt;let ue=rt;if(rt=!1,ue||Math.hypot(yt.x-V.x,yt.z-V.z)>1.2||Math.abs(St.wide-V.wide)>.8){let Z={x:yt.x,z:yt.z,...St,slack:1.7,frustum:W.setFromProjectionMatrix(z.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse))};ue&&(Z.frustum={intersectsSphere:()=>!0}),Object.assign(V,{x:ue?1e9:Z.x,z:Z.z,wide:Z.wide});for(let tt of l)tt.refill(Z)}let ft=(Z,tt,it=0)=>Math.abs(Z-yt.x)<St.wide+it&&tt>yt.z-St.deep-it&&tt<yt.z+St.near+it;c.visible=ft(c.position.x,c.position.z,8),h.visible=ft(h.position.x,h.position.z,1);let Rt=Math.min(1,(X-G)/500)*(1-Math.min(1,Math.max(0,(X-G-5e3)/800)));u.rotation.x=-Rt*1.7-(X-G>6e3?Math.max(0,Math.sin(X/900))*.04:0),Rt>.2&&h.visible&&Math.random()<st*26&&this.breathe(h.position.x,.9,h.position.z);let $=0;for(let Z of pb){let tt=nt/Z.beat*6.283+Z.turn,it=dt(Z.x+Math.cos(tt)*Z.wide),_t=gt(Z.y+Math.sin(tt*2)*Z.wide*.4);if(!ft(it,_t,2))continue;let Dt=Math.atan2(-Math.sin(tt)*Z.wide,Math.cos(tt*2)*Z.wide*.8);H.set(Z.color);for(let Lt=0;Lt<Z.many&&$<150;Lt++){let B=Lt*2.4,fe=.28+Math.sqrt(Lt)*.3,ae=Math.sin(X/90+Lt*1.7)*.22,ie=it+Math.cos(B)*fe*1.2+Math.sin(X/1300+Lt)*.14,It=_t+Math.sin(B)*fe,Le=ie-yt.x,Ht=It-yt.z,oe=Math.hypot(Le,Ht);oe<1.3&&(ie+=Le/(oe||1)*(1.3-oe),It+=Ht/(oe||1)*(1.3-oe)),q(d,$,ie,Z.high+Math.sin(B*1.7)*.4+Math.sin(X/700+Lt)*.06,It,Dt+ae,1+Lt%3*.16),d.setColorAt($++,H)}}d.count=$,d.visible=$>0;let at=0;if(gh.forEach((Z,tt)=>{let it=Xm(tt,nt),_t=dt(it.x),Dt=gt(it.y);if(!ft(_t,Dt,1))return;let Lt=Math.sin(X/420+tt*1.3);q(p,at++,_t,1.15+Math.sin(X/900+tt)*.14,Dt,Math.sin(X/1700+tt)*.5,1.05-Lt*.09,0,1.05+Lt*.14)}),p.count=at,p.visible=at>0,!Nt)for(let{x:Z,y:tt}of tr)ft(dt(Z),gt(tt),1)&&Math.random()<st*16&&this.breathe(dt(Z)+(Math.random()-.5)*.7,.1,gt(tt)+(Math.random()-.5)*.6);for(let Z=L.length-1;Z>=0;Z--){let tt=L[Z];if(tt.y+=st*(1.1+tt.size*.7),tt.y>6.5){L.splice(Z,1);continue}}L.forEach((Z,tt)=>q(x,tt,Z.x+Math.sin(X/260+Z.sway)*.07,Z.y,Z.z,0,Z.size*Math.min(1,(6.5-Z.y)*1.2))),x.count=L.length,x.visible=L.length>0;for(let Z of[d,p,x])Z.visible&&(Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0));for(let[Z,tt]of Object.entries(g)){let it=qm(Z,nt),{root:_t}=tt,Dt=Z==="whale"?9:2;if(_t.visible=!!it&&ft(dt(it.x),gt(it.y),Dt),!_t.visible)continue;let Lt=Math.atan2(it.vx,it.vy);tt.turn+=Math.atan2(Math.sin(Lt-tt.turn),Math.cos(Lt-tt.turn))*Math.min(1,st*3),_t.position.set(dt(it.x),it.high,gt(it.y)),_t.rotation.y=Z==="octopus"?Math.sin(X/2600)*.6:tt.turn;for(let B of tt.moving)B(X/1e3);tt.x=it.x,tt.y=it.y,tt.high=it.high}_.visible=O.light>1.1,_.position.set(Math.round(yt.x/3.4)*3.4+Math.sin(X/5200)*.8,0,yt.z),_.material.opacity=(.05+Math.sin(X/1900)*.018)*Math.min(1,(O.light-.95)*1.6),S.material.uniforms.uEye.value.set(yt.x,0,yt.z)},get beasts(){return Object.entries(g).filter(([,{root:st}])=>st.visible).map(([st,{root:X,x:nt,y:yt}])=>({id:st,x:nt,y:yt,high:X.position.y,...Cu[st]}))},cheer(st){return g[st]?.root.visible?g[st].root.position:null}}}function dg(n,t,e){let i={pinecone:n.geometry["prop-pinecone"],mushroom:n.geometry["prop-morel"],bamboo:Et([[new Te(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new Te(.14,.22,9).translate(0,.11,0),"#a5764c"],[new Te(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:Et([[new ne(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new ne(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[pt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:Et([...[-1.1,-.55,0,.55,1.1].map((o,l)=>[new Te(.09,.3-Math.abs(l-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(o).translate(0,.16,0),l%2?"#f0683a":"#e44c35"]),[pt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:Et([...[-2,-1,0,1,2].map(o=>[new ne(1,8,6).scale(.055,.19-Math.abs(o)*.018,.07).translate(0,.15,0).rotateZ(o*-.36).translate(0,.03,0),o%2?"#ffb7a3":"#ffe1d2"]),[kt(.07,0,.05,0,8),"#ff9d86"]]),starfish:Et([...[0,1,2,3,4].map(o=>[new Te(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(o*1.2566),o%2?"#ff9a4d":"#ff8438"]),[kt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(o=>[kt(.018,Math.sin(o*-1.2566)*.13,Math.cos(o*1.2566)*.13,.045,5),"#fff0d8"])].map(([o,l])=>[o.translate(0,.24,0),l])),crystal:Et([[new Un(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new Un(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new Un(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]]),coral:Et([...[-.7,0,.7].flatMap((o,l)=>[[new ce(.03,.055,.34+l%2*.1,6).translate(0,.18,0).rotateZ(o).translate(0,.02,0),l%2?"#ff7f9d":"#ff9db5"],[kt(.055,-Math.sin(o)*(.36+l%2*.1),.02+Math.cos(o)*(.36+l%2*.1),0,7),"#ffd0da"]])]),pearl:Et([...[0,1].map(o=>[new ne(.24,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,.5,.9).rotateX(o?-.95:Math.PI).translate(0,o?.16:.13,o?-.08:0),o?"#cdb4e6":"#b79ad6"]),[kt(.095,0,.17,.05,11),"#ffffff"]]),oldcoin:Et([[pt(.17,.17,.05,0,0,0,16).rotateX(Math.PI/2).translate(0,.2,0),"#f0b93a"],[pt(.125,.125,.06,0,0,0,14).rotateX(Math.PI/2).translate(0,.2,0),"#ffd96a"],[Mt(.07,.07,.066,0,.2,0,.008),"#b8842a"]])},s=ee({vertexColors:!0,rim:.6}),r=$o.map(({x:o,y:l})=>e(o,l)),a=$o.map(o=>{let l=new bt(i[o.kind],s);return l.position.set(dt(o.x),0,gt(o.y)),l.castShadow=!0,t.add(l),l});return{update(o,l,c,h){a.forEach((u,f)=>{let{x:d,z:p}=u.position;if(Math.abs(d-c.x)>17||Math.abs(p-c.z)>20){u.visible=!1;return}let{cycle:x,kind:m}=L0(f,l);u.visible=h[f]!==x,u.geometry=i[m],u.position.y=r[f]+.06+Math.abs(Math.sin(o/420+f))*.09,u.rotation.y=o/1300+f,u.scale.setScalar(m==="crystal"?1.5:1.35)})}}}function mb(n){let[t,e,i,s]=In.wall,r=(i-t)/Re,a=(s-e)/Re,o=dt((t+i)/2),l=gt((e+s)/2),c=f=>f%2?"#b77d4f":"#a56c41",h=[];for(let f=0;f<7;f++){let d=.14+f*.27,p=f>2;h.push([pt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l-a/2),c(f)]);for(let x of[-1,1])h.push([pt(.135,.135,a+.3,0,0,0,8).rotateX(Math.PI/2).translate(o+x*r/2,d+.02,l),c(f+1)]);p||h.push([pt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l+a/2),c(f)])}h.push([Mt(r+.4,.1,.5,o,.86,l+a/2+.06,.04),"#e3b374"],[Mt(r,.06,a,o,.05,l,.02),"#7d5a3c"]);for(let f of[-1,1])for(let d=0;d<(f>0?3:5);d++)h.push([new hn(r+.9,.07,.42).rotateX(f*.62).translate(o,2.72-d*.235,l+f*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([pt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(o,2.86,l),"#3f7449"]),h.push([pt(.24,.2,.5,o-r/2-.45,.25,l+a/2+.15,12),"#b98048"],[pt(.25,.25,.05,o-r/2-.45,.42,l+a/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((f,d)=>[pt(.015,.015,.5,o-r/2-.45+f,.62,l+a/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((f,d)=>[kt(.045,o-r/2-.45+f,.88,l+a/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((f,d)=>[new ce(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(o+r/2+.62,.5-d*.001,l+a/2+.1+d*.012),f]));let u=new bt(Et(h),n);return u.castShadow=u.receiveShadow=!0,u}var gb=()=>Et([[kt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[kt(.13,-.12,.32,.05,9),"#e58f70"],[pt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[kt(.065,.41,.47,.03,7),"#fff6e4"],[kt(.065,.43,.4,-.03,7),"#fff6e4"]]);function pg(n,t,e,i){let s=ee({vertexColors:!0}),r=new de,a=mb(s),o=Qo({label:In.label,icon:In.icon,x:In.wall[0]-62,y:In.y-8},s),l=new zi(n,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(dt((In.wall[0]+In.wall[2])/2)+.55,.5,gt(In.wall[3])-.5),r.add(a,o,l.root);let c=(S,C,A)=>{let R=new Ge(S,Ri(C),A);return R.customDepthMaterial=si.repeated,R.count=0,R.frustumCulled=!1,R.instanceMatrix.setUsage(Rr),t.add(R),R},h=c(_d(),s,16),u=c(gb(),s,24),f=c(new bi(.075,12).rotateX(-Math.PI/2),new $e({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new _r(.3,.38,24).rotateX(-Math.PI/2),new $e({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);f.renderOrder=6,u.castShadow=h.castShadow=!0,t.add(r);let p=new Zt,x=new ke,m=new P,g=new P(1,1,1),_=new P(0,1,0),M=new P(0,0,1),v=new P,E=new Set,b=new Map;return{update(S,C,A,R,N,D){r.visible=Math.hypot(R.x-dt(In.x),R.z-gt(In.y))<24,r.visible&&l.update(S,C,D&&Math.hypot(D.x-In.x,D.y-In.y)<130?{kind:"wave",time:C}:{});let H=0;for(let{from:V,way:W,far:z,time:L,beast:O,x:G,y:rt,down:st,safe:X}of N.flights){let nt=(A-L)/D0(z),yt=L+":"+V.x;if(nt>=1&&!E.has(yt)){E.add(yt);let wt=dt(G??V.x+W.x*z),St=gt(rt??V.y+W.y*z);O?X?i.hearts(wt,1.4,St,4):i.burst(wt,.9,St,["#ffffff","#fff6d5","#ffe27a"],st?6:9):i.dust(wt,St),st&&y(wt,St,1.4)}if(!(nt<0||nt>=1)&&(v.set(W.x,.12-nt*.24,W.y).normalize(),h.setMatrixAt(H++,p.compose(m.set(dt(V.x+W.x*z*nt),.78+Math.sin(nt*Math.PI)*.12,gt(V.y+W.y*z*nt)),x.setFromUnitVectors(M,v),g)),H>=16))break}h.count=H,h.instanceMatrix.needsUpdate=!0,E.size>60&&E.clear();for(let[V,{back:W}]of Object.entries(N.beasts))W>A&&b.set(V,W);H=0;let q=0;for(let{x:V,y:W,born:z,until:L,owner:O,free:G,kind:rt}of N.meat){if(A<z||H>=24)continue;let st=dt(V),X=gt(W),nt=Math.min(1,(A-z)/350),yt=nt*(L-A<8e3&&Math.sin(C/90)>.3?.6:1)*(Ci[rt].big?1.35:.95);Math.abs(st-R.x)>20||Math.abs(X-R.z)>22||(u.setMatrixAt(H++,p.compose(m.set(st,.12+Math.abs(Math.sin(C/380+V))*.12+Math.sin(nt*Math.PI)*.7,X),x.setFromAxisAngle(_,C/900+V),g.setScalar(Math.max(.01,yt)))),(O===N.own||A>=G)&&d.setMatrixAt(q++,p.compose(m.set(st,.03,X),x.identity(),g.setScalar(1+Math.sin(C/220)*.08))))}if(g.setScalar(1),u.count=H,u.instanceMatrix.needsUpdate=!0,d.count=q,d.instanceMatrix.needsUpdate=!0,H=0,N.aim&&D)for(let V=34+C/9%20;V<N.aim.far&&H<22;V+=20)f.setMatrixAt(H++,p.compose(m.set(dt(D.x+N.aim.x*V),.05,gt(D.y+N.aim.y*V)),x.identity(),g.setScalar(1.25-V/800)));g.setScalar(1),f.count=H,f.instanceMatrix.needsUpdate=!0},returned(S,C){return C>=b.get(S)?(b.delete(S),!0):!1},puff:y};function y(S,C,A=1){for(let R=0;R<16;R++){let N=R/16*Math.PI*2,D=.5+Math.random()*.7;i.add("puff",S+Math.cos(N)*.25,.3+Math.random()*.8,C+Math.sin(N)*.25,{vx:Math.cos(N)*D,vy:.35+Math.random()*.5,vz:Math.sin(N)*D,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*A,color:R%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function mg({last:n,start:t=0}){let e=Math.min(n,Math.max(0,t)),i=[],s=0,r=null,a=0,o=12,l=0,c=90,h=!1,u=f=>(e=f,i=[],a=s,e);return{get level(){return e},step(f){if(!(f>0)||f>1){i=[];return}if(s+=f,i.push(f),i.length<45)return;let d=i.sort((x,m)=>x-m).slice(0,41),p=d.reduce((x,m)=>x+m,0)/d.length;if(i=[],p>.02){if(a=s,h)return h=!1,o=Math.min(600,o*4),u(e+1);if(s<l)return;if(e<n)return r??={level:e,pace:p},u(Math.min(n,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:x}=r;return r=null,l=s+c,c=Math.min(1200,c*3),u(x)}r=null;return}if(p>.0182){a=s;return}if(r=null,h&&s-a>6&&(h=!1),e>0&&s-a>o)return h=!0,u(e-1)}}}var il=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],gg={get(){try{let n=localStorage.getItem("vuon/quality");return n===null?NaN:Number(n)}catch{return NaN}},set(n){try{localStorage.setItem("vuon/quality",String(n))}catch{}}},xg=.69;function xb(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var Fa={sky:"#fffaf4",ground:"#bcd99a",glow:1.55,sun:"#fff3df",light:1.9};function Ed(n){let t=new Eo(Fa.sky,Fa.ground,Fa.glow),e=new Ao(Fa.sun,Fa.light);return n.add(t,e,e.target),e.userData.sky=t,e}async function yb({canvas:n,overlay:t,stage:e,still:i}){let s=await t0(),r=matchMedia("(pointer: coarse)").matches,a=gg.get(),o=il[a]?a:r?1:0,l=mg({last:il.length-1,start:o}),c=new dh({canvas:n,antialias:o<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=Ke,c.shadowMap.enabled=!0,c.shadowMap.type=Sr,c.info.autoReset=!1;let h=z0(s),u=new Vs;u.background=new zt("#bfe6f5"),u.fog=new eo("#cdebd9",24,46);let f=Ed(u);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,f.shadow.radius=5,f.shadow.intensity=.55;let d=new Nn(30,1.6,.5,120),p=new de;u.add(p);let x=y0(s,{detail:r?.6:1});p.add(x.group);let m=Oh(s,u),g=b0(s,p,m,{detail:r?.6:1}),_=A0(s,p),M=F0(s,p),v=ag(s,p,m),E=pg(s,p,h,m),b=hg(p,m),y=dg(s,u,()=>0),S=k0(t),C,A="land",R=()=>C??=ug(u,{detail:r?.6:1}),N=new zi(s,"panda",{seed:3,lite:!0});N.root.scale.setScalar(Ia),N.root.position.set(dt(di.x),.4,gt(di.y)-.72),N.dress({hat:"cone"}),p.add(N.root);let D=_g(u,72),H=H0({library:s,items:h,contactShadows:_g,lights:Ed}),q=_b(s),V={width:900,height:560},W=n.parentElement,z=!1,L=!1,O=0,G={x:0,z:0,distance:17,ready:!1},rt=new Map,st=new Map,X=new Map,nt=new Map,yt=new Map,wt=new Map,St=new Map,Nt=new P,ye=new br,jt=new Qn(new P(0,1,0),0),Xt=new oi,ue=new Zt,ft=new Mi(new P(-16,-1,-12),new P(16,6,12)),Rt=[],$=0,at=yg(G);n.addEventListener("webglcontextlost",U=>{U.preventDefault(),L=!0}),n.addEventListener("webglcontextrestored",()=>{L=!1});function Z(){let{ratio:U,shadow:F,pixels:J}=il[o];c.setPixelRatio(Math.min(devicePixelRatio||1,U,Math.sqrt(J*1e6/(V.width*V.height)))),c.setSize(V.width,V.height,!1),f.castShadow=F>0,F&&f.shadow.mapSize.x!==F&&(f.shadow.mapSize.set(F,F),f.shadow.map?.dispose(),f.shadow.map=null)}function tt(){let U=n.getBoundingClientRect();!U.width||!U.height||(V={width:U.width,height:U.height},d.aspect=V.width/V.height,d.updateProjectionMatrix(),H.resize(V.width/V.height),Z())}function it(U){document.hidden||l.step(U)===void 0||({level:o}=l,gg.set(o),Z())}function _t(U){U!==z&&(z=U,U?e.prepend(n):W.prepend(n),n.classList.toggle("at-table",U),S.clear(),tt())}function Dt(U,F,J,ot,xt){let vt=U.get(F);return vt&&vt.animal!==J&&(vt.dispose(),U.delete(F),vt=null),vt||(vt=new zi(s,J,ot),vt.root.scale.setScalar(xt),u.add(vt.root),U.set(F,vt)),vt}function Lt(U,F){for(let[J,ot]of U)F.has(J)||(ot.dispose(),U.delete(J))}let B=new P,fe=new P(0,1,0),ae=new P(0,1,0);function ie(U,F,J){G.filming&&(Object.assign(G,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let ot=V.height>520,xt=F?ot?15:11.2:20,vt=J?xt*.7:xt,Qt=F?F.x:Math.sin(Oi.value*.07)*1.4,Me=F?F.z-.3:-.4,Ye=!G.ready||i.matches||Math.hypot(Qt-G.x,Me-G.z)>9?1:1-Math.exp(-U*5.5);G.x+=(Qt-G.x)*Ye,G.z+=(Me-G.z)*Ye,G.distance+=(vt-G.distance)*(G.ready?1-Math.exp(-U*3):1),G.ready=!0,G.aspect=d.aspect,d.position.set(G.x,.5+Math.sin(xg)*G.distance,G.z+Math.cos(xg)*G.distance),d.lookAt(G.x,.5,G.z),d.updateMatrixWorld(),Le()}function It(U,F){let J=G.filming?1-Math.exp(-U*(F.quick?26:9)):1;G.filming=!0,d.position.lerp(F.eye,J),B.lerp(F.look,J),fe.lerp(F.up??ae,J).normalize(),d.up.copy(fe),d.lookAt(B),d.up.set(0,1,0),Object.assign(u.fog,F.far?{near:48,far:118}:{near:24,far:46}),d.fov!==F.fov&&(d.fov=F.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let ot=F.reach?F.eye:F.look;Object.assign(G,{x:ot.x,z:ot.z,reach:F.reach,tilt:Math.atan2(B.x-d.position.x,B.z-d.position.z)+d.position.y*.1}),F.reach||(G.x=F.eye.x,G.z=F.eye.z-5),Le()}function Le(){let U=.021484375,F=Math.round(G.x/U)*U,J=Math.round(G.z/U)*U;f.target.position.set(F,0,J),f.position.set(F-6,13,J+6.5),f.target.updateMatrixWorld()}function Ht(U,F,J){Nt.set(U,F,J).project(d);let ot=(Nt.x+1)/2*V.width,xt=(1-Nt.y)/2*V.height;return{x:ot,y:xt,seen:Nt.z<1,inside:Nt.z<1&&ot>-140&&ot<V.width+140&&xt>-20&&xt<V.height+90}}function oe(U,F){let{now:J}=F,ot=U.gesture;if(ot)return ot;if(Is(U)&&F.works.has(U.id)&&J-F.works.get(U.id).started<500)return{kind:"dive",time:J,reach:!0};let xt=J-F.poops.get(U.id);if(xt<Jm)return{kind:"squat",time:xt};let vt=F.impacts.get(U.id);if(vt&&J-vt.started<1320)return{kind:vt.action==="flower"?"smitten":"splat",time:J-vt.started};let Qt=F.works.get(U.id);if(Qt&&J-Qt.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[Qt.kind]??"dig",time:J-Qt.started,heading:Math.atan2(Qt.x-U.x,Qt.y-U.y)};for(let Ye of F.projectiles)if(Ye.id===U.id&&J-Ye.started<460&&J>=Ye.started)return{kind:"toss",time:J-Ye.started};if(U.fishing)return{kind:"fish",time:J-U.fishingSince};if(U.seat)return{kind:"sit",time:J};if(U.fun?.kind==="coaster")return{kind:"whee",time:J,quick:F.fun?.state?.coaster.phase==="run"&&v.speed>3.4};if(U.fun?.kind==="wheel")return{kind:"whee",time:J};if(U.fun?.kind==="karts")return{kind:"whee",time:J,driving:!0};if(U.fun?.kind==="toss")return{kind:U.id===F.identity&&F.fun?.pull===1?"aim":"free",time:J,heading:Math.PI};if(U.fun?.kind==="archery")return{kind:"aim",time:J,pull:U.id===F.identity?F.fun?.pull:.5,heading:Math.PI};if(U.behind)return{kind:"perch",time:J};if(U.ride==="boat")return{kind:"row",time:J,stroke:wt.get(U.id)?.stroke??0};if(U.ride&&!Ds(U))return{kind:"ride",time:J,turn:(wt.get(U.id)?.spin??0)*.45,quick:U.speed>.6};let Me=U.id===F.identity&&F.hunt.aim;if(U.bow&&(Me||!U.speed))return{kind:"aim",time:J,pull:Me?1:.1,still:!0,heading:Me?Math.atan2(Me.x,Me.y):void 0};if(Is(U))return{kind:"dive",time:J,quick:U.speed>.1,stung:U.stung>F.time};if(Ds(U))return{kind:"swim",time:J,quick:U.speed>.1};let ve=F.reactions.get(U.id);return ve?.expires>J&&!U.speed?ve.value==="\u{1F44B}"?{kind:"wave",time:J}:ve.value==="\u{1F389}"?{kind:"cheer",time:2400-(ve.expires-J)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[ve.value]??"happy"}:U.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(U.carrying)?"haul":"carry",time:J}:{}}function I(U,F,J){let ot=F.kind==="fish"?"rod":F.kind==="bonk"?"club":F.kind==="pour"?"can":F.kind==="aim"&&J.fun?.kind!=="toss"||J.bow?"bow":F.kind==="carry"||F.kind==="haul"?J.carrying:"";U.gear!==ot&&(U.gear=ot,U.hold(ot?ot==="rod"?rr.rod(h.rod.clone()):ot==="club"?rr.club(h.club.clone()):ot==="can"?rr.can(h.can.clone()):ot==="bow"?rr.bow(h.bow.clone()):rr[F.kind](h.make(ot)):null))}let w=new pa({color:"#fdfdf0",transparent:!0,opacity:.85}),K=new ne(.075,10,8),Tt=new wi({color:"#f0604f"});function mt(U,F,J){let ot=yt.get(F.id);if(!ot){let Ln=new Ue;Ln.setAttribute("position",new Ve(new Float32Array(42),3)),ot={rope:new so(Ln,w),bob:new bt(K,Tt)},ot.rope.frustumCulled=!1,u.add(ot.rope,ot.bob),yt.set(F.id,ot)}let xt=Math.min(1,Math.max(0,(J-F.fishingSince-260)/420));U.root.updateWorldMatrix(!1,!0);let vt=U.held.localToWorld(new P(0,1.24,0)),Qt=Iu(F),Me=dt(Qt.x),ve=gt(Qt.y),Ye=Math.sin(J/260)*.02+(Math.sin(J/900)>.8?Math.sin(J/45)*.03:0),nn=new P(vt.x+(Me-vt.x)*xt,vt.y+(.06+Ye-vt.y)*xt+Math.sin(xt*Math.PI)*.5,vt.z+(ve-vt.z)*xt),yn=ot.rope.geometry.attributes.position;for(let Ln=0;Ln<14;Ln++){let Ii=Ln/13;yn.setXYZ(Ln,vt.x+(nn.x-vt.x)*Ii,vt.y+(nn.y-vt.y)*Ii-Math.sin(Ii*Math.PI)*.22*xt,vt.z+(nn.z-vt.z)*Ii)}yn.needsUpdate=!0,ot.bob.position.copy(nn)}function Ft(U,F,J,ot,xt,vt,Qt){let Me=U.outfit?.friend,ve=St.get(U.id);ve&&ve.id!==Me&&(ve.dispose(),St.delete(U.id),ve=void 0),Object.hasOwn(Wo,Me??"")&&(ve||(ve=new qo(Me,Ia),u.add(ve.root),St.set(U.id,ve)),ve.root.visible=!U.behind&&!U.ride&&!U.seat,ve.follow(J,ot,xt,vt,F.turn??F.heading,Qt),ve.root.visible&&D.add(ve.x,ve.z,.2,Qt+.02))}function Bt(U,F,J,ot){let xt=wt.get(F.id);xt?.id!==F.ride&&(xt?.dispose(),xt=Y0(F.ride),xt.root.scale.setScalar(.92),u.add(xt.root),wt.set(F.id,xt),xt.at={x:J,z:ot});let vt=Math.hypot(J-xt.at.x,ot-xt.at.z),Qt=Math.max(-.22,Math.min(.22,Math.sin(U.heading-U.turn)*.5));xt.at={x:J,z:ot},vt<3&&xt.roll(vt),xt.root.position.set(J,0,ot),xt.root.rotation.set(0,U.turn,-Qt,"YXZ"),U.root.position.set(J-Math.sin(U.turn)*Fs.driver.back,Fs.driver.up,ot-Math.cos(U.turn)*Fs.driver.back)}function ht(U,F,J,ot,xt){let vt=wt.get(F.id);vt?.id!=="boat"&&(vt?.dispose(),vt=vd(),u.add(vt.root),wt.set(F.id,vt),vt.at={x:J,z:ot});let Qt=Math.hypot(J-vt.at.x,ot-vt.at.z);vt.at={x:J,z:ot},Qt<3&&vt.roll(Qt),vt.turn=F.fishing?vt.turn??U.turn:U.turn,vt.root.position.set(J,bd+Math.sin(xt/700)*.03,ot),vt.root.rotation.y=vt.turn,vt.row(xt),U.root.position.set(J+Math.sin(vt.turn)*kr.driver.front,kr.driver.up+Math.sin(xt/700)*.03,ot+Math.cos(vt.turn)*kr.driver.front),F.speed>.4&&(vt.wake??0)<xt&&(vt.wake=xt+150,m.burst(J-Math.sin(vt.turn)*1.3,.05,ot-Math.cos(vt.turn)*1.3,["#ffffff","#c8f0ff"],2))}function ut(U){let F=rt.get(U.id),J=rt.get(U.behind),ot=Rt.find(Me=>Me.player===U);if(!J)return;let xt=wt.get(U.behind);if(xt?.id==="boat"){F.heading=F.turn=xt.turn+Math.PI,F.root.position.set(xt.at.x+Math.sin(xt.turn)*kr.passenger.front,kr.passenger.up,xt.at.z+Math.cos(xt.turn)*kr.passenger.front),Object.assign(ot,{x:F.root.position.x,z:F.root.position.z,height:0});return}let{x:vt,z:Qt}=xt?.at??{x:ot.x,z:ot.z};F.heading=F.turn=J.turn,F.root.position.set(vt-Math.sin(J.turn)*Fs.passenger.back,Fs.passenger.up,Qt-Math.cos(J.turn)*Fs.passenger.back),Object.assign(ot,{x:F.root.position.x,z:F.root.position.z,height:Fs.passenger.up})}function Ot(U){let F=U&&Is(U)?"deep":"land";F!==A&&(A=F,p.visible=A==="land",C?.leave(),A==="deep"&&R(),C&&(C.group.visible=A==="deep"),Object.assign(G,{ready:!1,x:dt(U.x),z:gt(U.y)-.3}),S.clear(),D.tint(A==="deep"?"#22384a":"#ffffff"));let{sky:J}=f.userData,ot=A==="deep"?C.mood:Fa;J.color.set(ot.sky),J.groundColor.set(ot.ground),J.intensity=ot.glow,f.color.set(ot.sun),f.intensity=ot.light,A==="deep"?(u.fog.color.copy(ot.air),u.background.copy(ot.air),Object.assign(u.fog,{near:ot.near,far:ot.far})):G.filming||Object.assign(u.fog,{near:24,far:46})}let te=.85;function k(U,F,J,ot,xt,vt,Qt){if((F.breathAt??0)>Qt||i.matches)return;if(vt&&A==="deep"){F.breathAt=Qt+(U.speed>.1?420:900)+Math.random()*300,C.breathe(J+Math.sin(F.turn??0)*.4,xt+.95,ot+Math.cos(F.turn??0)*.4,2);return}let Me=Gm(U),ve=dt(Me.x),Ye=gt(Me.y);A!=="land"||Math.abs(ve-G.x)>at.wide||Math.abs(Ye-G.z)>at.deep||(F.breathAt=Qt+380,m.burst(ve+(Math.random()-.5)*.5,.04,Ye+(Math.random()-.5)*.4,["#ffffff","#d8f6ff"],3))}function lt(U){let{now:F,delta:J,players:ot,identity:xt}=U,vt=G.reach??0,Qt=(ct,Jt,We=0)=>Math.abs(ct-G.x)<Math.max(vt,at.wide)+We&&Jt>G.z-Math.max(vt,at.deep)-We&&Jt<G.z+Math.max(vt,at.near)+We;at=yg(G),Xt.setFromProjectionMatrix(ue.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),Ot(ot.find(ct=>ct.id===xt));let Me=A==="land";x.group.visible=!G.ready||Xt.intersectsBox(ft),Me&&(x.group.visible&&x.update(F,U.garden),v.update(F,G,U.fun,U.time)),D.begin();let ve=new Set,Ye=new Set,nn=new Set;Rt=[];let yn=ot.find(ct=>ct.id===xt)??{x:ki(G.x),y:_s(G.z)},Ln=ct=>Math.hypot(ct.x-yn.x,ct.y-yn.y),Ii=new Set([yn,...ot.filter(ct=>ct!==yn).sort((ct,Jt)=>Ln(ct)-Ln(Jt)).slice(0,2)]);for(let ct of ot){ve.add(ct.id);let Jt=Dt(rt,ct.id,ct.animal,{lite:r&&ct.id!==xt},Ia);Jt.simplify(il[o].simple>(ct.id===xt?1:0)||r&&ct.id!==xt||!Ii.has(ct));let We=ct.seat&&Zo(Gn[ct.seat.kind],ct.seat.index,Gn[ct.seat.kind].capacity),_n=dt(We?We.x:ct.x),Bn=gt(We?We.y:ct.y),Mn=oe(ct,U),Li=Mn.kind==="swim",Os=Is(ct),hr=We?.24:Li?-.5:Os?te+Math.sin(F/620+_n)*.07:0;if(ct.fishing){let et=Iu(ct);Jt.heading=Math.atan2(et.x-ct.x,et.y-ct.y)}else We?Jt.heading=We.heading:Mn.heading!==void 0?Jt.heading=Mn.heading:ct.fun?.kind==="race"&&!ct.fun.free?Jt.heading=Math.PI/2:ct.speed>.02?Jt.heading=Math.atan2(ct.vx,ct.vy):(Mn.kind==="wave"||Mn.mood)&&(Jt.heading*=.9);let T=ct.id===xt||Qt(_n,Bn,2);Os&&k(ct,Jt,_n,Bn,hr,T,F),I(Jt,Mn,ct),Jt.dress(ct.outfit),Jt.fade(ct.online);let Y=v.seat(ct);if(Jt.root.position.set(_n,hr,Bn),Y?(Jt.root.position.copy(Y.position),v.orient(Jt.root,Y.rails),Jt.heading=Jt.turn=0):Jt.root.quaternion.identity(),Jt.root.visible=T&&!(Y&&ct.id===xt&&U.fun?.seatView),T?Jt.update(J,F,{...Mn,speed:We||["fish","row","ride","perch","swim","dive","whee","aim"].includes(Mn.kind)?0:ct.speed}):Jt.turn=Jt.heading,Mn.kind==="ride"&&(nn.add(ct.id),Bt(Jt,ct,_n,Bn)),ct.ride==="boat"&&(nn.add(ct.id),ht(Jt,ct,_n,Bn,F)),nn.has(ct.id)&&(wt.get(ct.id).root.visible=T),!T||Y){let et=St.get(ct.id);et&&(et.root.visible=!1)}if(!T){Rt.push({player:ct,x:_n,z:Bn,height:hr});continue}if(Y){Rt.push({player:ct,x:Y.position.x,z:Y.position.z,height:Y.position.y,hits:Y.hits});continue}!Li&&!Ds(ct)?D.add(_n,Bn,Mn.kind==="ride"?.7:Os?.4:.46-Jt.lift*.2,Os?.05:.02):Li&&ct.speed>.1&&(Jt.dustAt??0)<F&&(Jt.dustAt=F+170,m.burst(_n,.1,Bn,["#ffffff","#c8f0ff"],3)),ct.fishing&&(Ye.add(ct.id),mt(Jt,ct,F)),!Li&&!Os&&!ct.behind&&ct.ride!=="boat"&&ct.speed>.5&&(Jt.dustAt??0)<F&&(Jt.dustAt=F+190,m.dust(_n,Bn)),Ft(ct,Jt,J,F,_n,Bn,Li?-.3:Os?te*.75:0),Rt.push({player:ct,x:_n,z:Bn,height:Mn.kind==="ride"?Fs.driver.up:hr})}for(let{player:ct}of Rt)ct.behind&&ut(ct);for(let[ct,Jt]of wt)nn.has(ct)||(Jt.dispose(),wt.delete(ct));for(let[ct,Jt]of yt)Ye.has(ct)||(Jt.rope.removeFromParent(),Jt.rope.geometry.dispose(),Jt.bob.removeFromParent(),yt.delete(ct));for(let[ct,Jt]of Object.entries(U.bots))for(let{id:We,index:_n}of Jt){let Bn=ct+We,Mn=Zo(Gn[ct],_n,Gn[ct].capacity);ve.add(Bn);let Li=Dt(rt,Bn,$m[Number(We.split("-").at(-1))],{lite:!0},Ia);Li.heading=Mn.heading,Li.root.position.set(dt(Mn.x),.24,gt(Mn.y)),(Li.root.visible=Qt(dt(Mn.x),gt(Mn.y),2))&&(Li.update(J,F,{kind:"sit",time:F}),D.add(dt(Mn.x),gt(Mn.y),.4))}if(Me){for(let ct of v.cars)if(ct.bot&&Qt(dt(ct.x),gt(ct.y),3)){ve.add(ct.id);let Jt=Dt(rt,ct.id,ct.animal,{lite:!0},Ia),We=v.seat({id:ct.id,fun:{kind:"karts"}});Jt.root.position.copy(We.position),v.orient(Jt.root,We.rails),Jt.heading=Jt.turn=0,Jt.update(J,F,{kind:"whee",time:F,driving:!0}),Rt.push({player:{id:ct.id,name:ct.name,bot:!0},x:We.position.x,z:We.position.z,height:We.position.y,hits:ct.hits})}}Lt(rt,ve),Lt(St,ve);let cr=new Set;for(let ct of U.children){cr.add(ct.id);let Jt=Dt(st,ct.id,ct.animal,{lite:!0},g0);if(ct.speed>.02&&(Jt.heading=Math.atan2(ct.vx,ct.vy)),Jt.root.position.set(dt(ct.x),0,gt(ct.y)),!(Jt.root.visible=Qt(dt(ct.x),gt(ct.y),2))){Jt.turn=Jt.heading;continue}Jt.update(J,F,ct.following===null?{kind:"think",time:F,speed:ct.speed}:{speed:ct.speed,mood:ct.speed?"happy":void 0}),D.add(dt(ct.x),gt(ct.y),.28)}Lt(st,cr),N.root.visible=Me&&Qt(N.root.position.x,N.root.position.z,2),N.root.visible&&N.update(J,F,U.marketThrowing?{kind:"toss",time:F%520,mood:"dizzy"}:{});for(let ct of U.garden.piles)if(!X.has(ct.id)){let Jt=h.make("poop");Jt.position.set(dt(ct.x),0,gt(ct.y)),Jt.castShadow=!0,u.add(Jt),X.set(ct.id,{mesh:Jt,born:F})}for(let[ct,Jt]of X){if(!U.garden.piles.some(_n=>_n.id===ct)){Jt.mesh.removeFromParent(),X.delete(ct);continue}let We=(F-Jt.born)/420;Jt.mesh.scale.setScalar(1.15*(We<1?Math.max(.01,1+Math.sin(We*9)*.25*(1-We))*Math.min(1,We*3):1))}Ct(U),U.garden.houseActive&&Math.random()<J*7&&m.hearts(dt(on.x),2.1,gt(on.y)+.7);for(let ct of U.gestures)ct.action==="hug"&&Math.random()<J*8&&m.hearts(dt(ct.pose.center.x),1.25,gt(ct.pose.center.y)),ct.action==="bonk"&&ct.pose.hit&&$+200<F&&($=F,m.burst(dt(ct.pose.target.x),1.2,gt(ct.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!i.matches&&Math.abs(G.x)<13&&Math.abs(G.z)<9&&Math.random()<J*5&&m.petal(G.x+(Math.random()-.3)*14,5,G.z+(Math.random()-.6)*9);let Oa=ot.find(ct=>ct.id===xt);if(y.update(F,U.time,G,U.farm.taken),A==="deep"&&C.update(J,F,U.time,G,d,at,i.matches),!Me){D.end();return}E.update(J,F,U.time,G,U.hunt,Oa),M.update(J,F,U.time,G,Oa,D,U.hunt,(ct,Jt)=>{if(!E.returned(ct,Jt))return!1;let We=M.list.find(_n=>_n.id===ct);return E.puff(dt(We.x),gt(We.y)),!0}),_.update(F,U.time,G,U.farm,new Map(ot.map(ct=>[ct.id,ct.name])),xt),b.update(F,G,U.beach,D),g.update(J,F,G,i.matches,d,at),u.fog.color.copy(g.air),u.background.copy(g.air),D.end()}function Ct(U){let{now:F,projectiles:J,players:ot}=U,xt=new Set;for(let vt of J){let Qt=(F-vt.started)/480;if(Qt<0||Qt>=1)continue;xt.add(vt);let Me=nt.get(vt);Me||(Me=h.make(vt.icon??Lr[vt.action].icon),Me.scale.setScalar(1.3),Me.castShadow=!0,u.add(Me),nt.set(vt,Me));let ve=ot.find(yn=>yn.id===vt.target)??vt.to,Ye=vt.from.x+(ve.x-vt.from.x)*Qt,nn=vt.from.y+(ve.y-vt.from.y)*Qt;Me.position.set(dt(Ye),.75+Math.sin(Qt*Math.PI)*1.35,gt(nn)),Me.rotation.set(Qt*9,Qt*6,0)}for(let[vt,Qt]of nt)if(!xt.has(vt)){Qt.removeFromParent(),nt.delete(vt);let Me=Rt.find(ve=>ve.player.id===vt.target);if(!Me||F-vt.started>900)continue;vt.action==="flower"?m.hearts(Me.x,1.1,Me.z,6):m.burst(Me.x,.9,Me.z,vt.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let Ut=(U,F,J)=>{F.inside&&S.place(U,F,J)};function Gt(U){S.begin();let{now:F,identity:J}=U;for(let{player:ot,x:xt,z:vt,height:Qt,hits:Me}of Rt){let ve=Ht(xt,Qt+1.52,vt);if(!ve.seen)continue;let Ye=U.speech.get(ot.id),nn=Ye?.expires>F;if(nn&&S.speech(ot.id,ve,Ye.value,ot.id===J,V.width),!ve.inside)continue;Me!==void 0&&S.place("hits"+ot.id,Ht(xt,Qt+1.95,vt),"\u{1F4A5} "+Me),S.name(ot,ve,ot.id===J);let yn=U.impacts.get(ot.id),Ln=U.reactions.get(ot.id),Ii=yn&&F-yn.started<1320?Lr[yn.action].impact:Ln?.expires>F?Ln.value:"";Ii&&S.mark(ot.id,ve,Ii,nn)}if(J){for(let[xt,vt]of Object.entries(Gn))Ut(xt,Ht(dt(vt.x),1.62,gt(vt.y)),vt.label);let ot=Rt.find(({player:xt})=>xt.id===J)?.player;if(ot&&A==="land")for(let xt of M.list)xt.root.visible&&Math.hypot(xt.x-ot.x,xt.y-ot.y)<(ot.bow?420:190)&&Ut(xt.id,Ht(dt(xt.x),Ci[xt.kind].tall+.3,gt(xt.y)),Ci[xt.kind].label+(U.hunt.left(xt)&&" "+U.hunt.left(xt)));if(A==="deep"&&ot){for(let xt of C.beasts)Math.hypot(xt.x-ot.x,xt.y-ot.y)<xt.reach+60&&Ut(xt.id,Ht(dt(xt.x),xt.high+(xt.id==="whale"?2.4:1),gt(xt.y)),xt.label);Math.hypot(Ai.x-ot.x,Ai.y-ot.y)<420&&Ut("chest",Ht(dt(Ai.x),1.35,gt(Ai.y)),"\u{1F381} R\u01B0\u01A1ng kho b\xE1u")}A==="land"&&b.rally&&Ut("ball",Ht(b.rally.x,b.rally.y,b.rally.z),b.rally.text),Ut("house",Ht(dt(on.x),3.35,gt(on.y)),"Nh\xE0 t\xECnh y\xEAu")}S.end()}function qt(U){if(L)return;let F=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,Oi.value=i.matches?0:U.now/1e3,it(U.rawDelta),q.paint(c,V,U),z){H.render(c,U);return}let J=U.players.find(Qt=>Qt.id===U.identity),ot=U.garden.visitors.includes(U.identity);lt(U);let xt=J?{x:dt(J.x),z:gt(J.y)}:ot?{x:dt(on.x),z:gt(on.doorY)}:null,vt=v.shot(J,U.fun?.seatView,d.aspect,U.now);vt?It(U.delta,vt):ie(U.delta,xt,ot||!!(J?.gesture&&J.gesture.kind)),J&&!vt?(Nt.set(xt.x,.7,xt.z).applyMatrix4(d.matrixWorldInverse),Lh.point.value.set(Nt.x/-Nt.z,Nt.y/-Nt.z,-Nt.z,.15)):Lh.point.value.w=0,m.update(U.delta),Gt(U),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(O++%il[o].every),c.render(u,d),_e.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:o,cpu:performance.now()-F}}let _e={stats:null,scene:u,library:s,resize:tt,render:qt,setTable:_t,table:H,preview:q.set,pick(U,F,J){let ot=Rt.filter(({player:Qt})=>Qt.id!==J&&Qt.online).sort((Qt,Me)=>Me.z-Qt.z);for(let{player:Qt,x:Me,z:ve,height:Ye}of ot){let nn=Ht(Me,Ye+1.5,ve),yn=Ht(Me,Ye,ve),Ln=(yn.y-nn.y)*.38+6;if(Math.abs(U-yn.x)<Ln&&F>nn.y-4&&F<yn.y+10)return{player:Qt}}let xt=Ht(dt(on.x),3,gt(on.y)),vt=Ht(dt(on.x),0,gt(on.doorY));if(Math.abs(U-vt.x)<(vt.y-xt.y)*.42&&F>xt.y&&F<vt.y+12)return{house:!0};for(let Qt of M.list){if(!Qt.root.visible)continue;let Me=Ci[Qt.kind].tall,ve=Ht(dt(Qt.x),Me,gt(Qt.y)),Ye=Ht(dt(Qt.x),0,gt(Qt.y));if(Math.abs(U-Ye.x)<(Ye.y-ve.y)*.42+10&&F>ve.y-6&&F<Ye.y+12)return{beast:Qt.id}}return ye.setFromCamera(new At(U/V.width*2-1,1-F/V.height*2),d),ye.ray.intersectPlane(jt,Nt)?{ground:{x:ki(Nt.x),y:_s(Nt.z)}}:{}},soil(){_.refresh()},work({kind:U,x:F,y:J,crop:ot}){let xt=dt(F),vt=gt(J);if(_.refresh(),U==="water")for(let Qt=0;Qt<3;Qt++)setTimeout(()=>m.burst(xt,.7,vt,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+Qt*170);else U==="harvest"?(m.burst(xt,.5,vt,["#ffe27a","#fff6d5","#a9dc6a"],12),m.confetti(xt,.8,vt,8)):U==="worm"?m.burst(xt,.4,vt,["#a8d86a","#86c24a"],6):U==="pick"?m.burst(xt,.4,vt,["#fff6d5","#ffe27a","#ffffff"],9):U==="sand"?m.burst(xt,.3,vt,["#f3dfae","#e6c98c","#fff3d0"],9):m.burst(xt,.25,vt,["#a97650","#8a5a3a","#c79a6c"],8)},sea({act:U,animal:F},J){if(!C||A!=="deep")return;U==="chest"&&(C.open(J),m.confetti(dt(Ai.x),1.2,gt(Ai.y),24));let ot=U==="pet"&&C.cheer(F);ot&&m.hearts(ot.x,ot.y+.8,ot.z,7)},cheerBeast(U,F){let J=M.cheer(U,F);J&&m.hearts(dt(J.x),Ci[J.kind].tall*.85,gt(J.y),7)},sight(U,F){let{x:J,y:ot,z:xt}=v.aimPoint(U,F);return Ht(J,ot,xt)},locate(U){let F=Rt.find(({player:J})=>J.id===U);return F&&Ht(F.x,F.height+.8,F.z)},clear(){for(let U of[rt,st,St])Lt(U,new Set);for(let U of wt.values())U.dispose();wt.clear();for(let{mesh:U}of X.values())U.removeFromParent();X.clear(),m.clear(),S.clear(),G.ready=!1}};async function Pt(){let U=[],F=[];u.traverse(J=>{J.isLight||J===u||!J.isObject3D||(U.push([J,J.visible,J.frustumCulled]),J.visible=!0,J.frustumCulled=!1,J.isInstancedMesh&&!J.count&&(F.push(J),J.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(u,d),new Promise(J=>{setTimeout(J,4e3)})]),c.setViewport(0,0,1,1),c.render(u,d),c.setViewport(0,0,V.width,V.height);for(let[J,ot,xt]of U)J.visible=ot,J.frustumCulled=xt;for(let J of F)J.count=0}function Ce(){let U=Object.entries(Ta).filter(([,{slot:ot}])=>ot==="top"||ot==="pants");U.push(["party",Ta.party]);let F=new zi(s,"corgi",{lite:!0}),J=()=>{let[ot,{slot:xt}]=U.pop();F.dress({[xt]:ot}),L||c.compileAsync(F.root,d,u),U.length?setTimeout(J,250):F.dispose()};setTimeout(J,1500)}return W=n.parentElement,tt(),await Pt(),Ce(),setTimeout(()=>{if(L)return;let{group:U}=R(),F=U.visible;U.visible=!0,c.compileAsync(U,d,u),U.visible=F},r?14e3:9e3),_e}var yg=({distance:n,aspect:t=1.6})=>({wide:n*.42*Math.max(1,t)+4.2,deep:n*.72+3.5,near:n*.3+5});function _g(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Ge(new an(2,2).rotateX(-Math.PI/2),new $e({map:new vi(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,n.add(r);let a=new Zt,o=0;return{begin(){o=0},tint(l){r.material.color.set(l)},add(l,c,h,u=.02){o<t&&r.setMatrixAt(o++,a.makeScale(h,1,h*.85).setPosition(l,u,c))},end(){r.count=o,r.instanceMatrix.needsUpdate=!0}}}function _b(n){let t=new Vs;Ed(t).position.set(-3,5,6);let i=new Nn(22,1,.1,40),s=new Map,r=new Map,a;return{set(o,l){l?s.set(o,Object.assign(l,{fresh:!0})):s.delete(o)},paint(o,l,c){for(let[h,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let f=h.id||u.animal,d=r.get(f);(!d||d.animal!==u.animal)&&(d?.dispose(),d=new zi(n,u.animal,{seed:1.2}),r.set(f,d),t.add(d.root));for(let y of r.values())y.root.visible=y===d;d.dress(u.outfit);let p=Object.hasOwn(Wo,u.outfit?.friend??"")?u.outfit.friend:void 0;a?.id!==p&&(a?.dispose(),a=p&&new qo(p,1),a&&t.add(a.root)),a&&(a.root.visible=!u.close,Object.assign(a,{x:.62,z:.5,floor:0,heading:-.2}),a.pose((u.live?c.now:1500)/1e3)),d.heading=u.turn?.(c.now)??.22;let x=u.live?1:40;for(let y=0;y<x;y++)d.update(u.live?c.delta:.03,u.live?c.now:1500,u.act?.(c.now)??{});let m=o.getPixelRatio(),g=Math.min(1/m,l.width/h.width,l.height/h.height),_=h.width*g,M=h.height*g;i.aspect=_/M,i.updateProjectionMatrix();let v=u.close?4.7:7;i.position.set(0,u.close?1.55:1.8,v),i.lookAt(0,u.close?1.42:1.16,0);let E=o.domElement;o.setViewport(0,0,_,M),o.setScissor(0,0,_,M),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,i);let b=h.getContext("2d");b.clearRect(0,0,h.width,h.height),b.drawImage(E,0,E.height-M*m,_*m,M*m,0,0,h.width,h.height),o.setScissorTest(!1),o.setViewport(0,0,l.width,l.height)}}}}export{yb as createView,xb as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

var Ld=0,nu=1,Dd=2;var Ys=1,Nd=2,Yr=3,vs=0,In=1,mn=2,Zs=0,Zr=1,iu=2,su=3,ru=4,Ud=5;var $s=100,Fd=101,Od=102,Bd=103,zd=104,kd=200,Hd=201,Gd=202,Vd=203,ou=204,au=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,$d=211,Jd=212,Kd=213,jd=214,fl=0,dl=1,pl=2,Rr=3,ml=4,gl=5,xl=6,yl=7,Zl=0,Qd=1,tp=2,Oi=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,pu=7,Wh="attached",ep="detached",mu=300,Qi=301,bs=302,ia=303,sa=304,Cr=1e3,Li=1001,_l=1002,Je=1003,$l=1004;var gu=1005;var en=1006,np=1007;var Js=1008;var Nn=1009,xu=1010,yu=1011,$r=1012,Jl=1013,Ei=1014,En=1015,wi=1016,Kl=1017,jl=1018,Ks=1020,_u=35902,Mu=35899,vu=1021,bu=1022,ri=1023,Ui=1026,Bi=1027,Ql=1028,tc=1029,Ss=1030,ec=1031;var nc=1033,ra=33776,oa=33777,aa=33778,la=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,ca=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,yc=37813,_c=37814,Mc=37815,vc=37816,bc=37817,Sc=37818,Ec=37819,wc=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,ha=36285,Lc=36286;var wo=2300,Ml=2301,hl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var ip=3200;var ua=0,sp=1,ts="",Ze="srgb",To="srgb-linear",Ao="linear",Ie="srgb";var ul=7680;var rp=519,op=512,ap=513,lp=514,Su=515,cp=516,hp=517,Eu=518,wu=519,Tu=35044,fa=35048;var Au="300 es",ni=2e3,Pr=2001;function b0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var S0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S0.Float16Array=Float16Array);function E0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=Ro("canvas");return i.style.display="block",i}var kf={},Ir=null;function Co(...i){let t="THREE."+i.shift();Ir?Ir("log",t,...i):console.log(t,...i)}function fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=fp(i);let t="THREE."+i.shift();if(Ir)Ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=fp(i);let t="THREE."+i.shift();if(Ir)Ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in kf||(kf[t]=!0,re(...i))}function dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pp={[fl]:fl,[pl]:xl,[ml]:ml,[Rr]:gl,[dl]:dl,[xl]:pl,[yl]:yl,[gl]:Rr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,vl=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function w0(i,t){return(i%t+t)%t}function ph(i,t,e){return(1-e)*i+e*t}function Dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new P,Hf=new Ne,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],w=s[2],b=s[5],y=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*m+a*M+l*b,r[6]=o*g+a*v+l*y,r[1]=c*x+h*_+f*w,r[4]=c*m+h*M+f*b,r[7]=c*g+h*v+f*y,r[2]=u*x+d*_+p*w,r[5]=u*m+d*M+p*b,r[8]=u*g+d*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new ue,Gf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:To,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[To]:{primaries:t,whitePoint:n,transfer:Ao,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Se=T0();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=Ro("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var R0=0,yh=new P,Cn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=en,o=Js,a=ri,l=Nn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=es(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=mu;Cn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,w=(g+1)/2,b=(h+u)/4,y=(f+x)/4,S=(p+m)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=y/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),fs.crossVectors(n,kn),fs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),fs.crossVectors(n,kn)),fs.normalize(),Pa.crossVectors(kn,fs),s[0]=fs.x,s[4]=Pa.x,s[8]=kn.x,s[1]=fs.y,s[5]=Pa.y,s[9]=kn.y,s[2]=fs.z,s[6]=Pa.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],v=n[11],w=n[15],b=s[0],y=s[4],S=s[8],L=s[12],T=s[1],C=s[5],U=s[9],I=s[13],z=s[2],V=s[6],O=s[10],k=s[14],B=s[3],N=s[7],W=s[11],et=s[15];return r[0]=o*b+a*T+l*z+c*B,r[4]=o*y+a*C+l*V+c*N,r[8]=o*S+a*U+l*O+c*W,r[12]=o*L+a*I+l*k+c*et,r[1]=h*b+f*T+u*z+d*B,r[5]=h*y+f*C+u*V+d*N,r[9]=h*S+f*U+u*O+d*W,r[13]=h*L+f*I+u*k+d*et,r[2]=p*b+x*T+m*z+g*B,r[6]=p*y+x*C+m*V+g*N,r[10]=p*S+x*U+m*O+g*W,r[14]=p*L+x*I+m*k+g*et,r[3]=_*b+M*T+v*z+w*B,r[7]=_*y+M*C+v*V+w*N,r[11]=_*S+M*U+v*O+w*W,r[15]=_*L+M*I+v*k+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*d-c*u,M=a*d-c*f,v=a*u-l*f,w=o*d-c*h,b=o*u-l*h,y=o*f-a*h;return e*(x*_-m*M+g*v)-n*(p*_-m*w+g*b)+s*(p*M-x*w+g*y)-r*(p*v-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,M=e*l-s*o,v=e*c-r*o,w=n*l-s*a,b=n*c-r*a,y=s*c-r*l,S=h*x-f*p,L=h*m-u*p,T=h*g-d*p,C=f*m-u*x,U=f*g-d*x,I=u*g-d*m,z=_*I-M*U+v*C+w*T-b*L+y*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(a*I-l*U+c*C)*V,t[1]=(s*U-n*I-r*C)*V,t[2]=(x*y-m*b+g*w)*V,t[3]=(u*b-f*y-d*w)*V,t[4]=(l*T-o*I-c*L)*V,t[5]=(e*I-s*T+r*L)*V,t[6]=(m*v-p*y-g*M)*V,t[7]=(h*y-u*v+d*M)*V,t[8]=(o*U-a*T+c*S)*V,t[9]=(n*T-e*U-r*S)*V,t[10]=(p*b-x*v+g*_)*V,t[11]=(f*v-h*b-d*_)*V,t[12]=(a*L-o*C-l*S)*V,t[13]=(e*C-n*L+s*S)*V,t[14]=(x*M-p*w-m*_)*V,t[15]=(h*w-f*M+u*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,x=o*h,m=o*f,g=a*f,_=l*c,M=l*h,v=l*f,w=n.x,b=n.y,y=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(u+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*y,s[9]=(m-_)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ni)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Pr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new P,gi=new Zt,C0=new P(0,0,0),P0=new P(1,1,1),fs=new P,Pa=new P,kn=new P,Wf=new Zt,Xf=new Ne,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,qf=new P,ur=new Ne,qi=new Zt,Ia=new P,co=new P,L0=new P,D0=new Ne,Yf=new P(1,0,0),Zf=new P(0,1,0),$f=new P(0,0,1),Jf={type:"added"},N0={type:"removed"},fr={type:"childadded",child:null},_h={type:"childremoved",child:null},Mh=!0,vh=!0,an=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Vn,n=new Ne,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ue}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(co,Ia,this.up):qi.lookAt(Ia,co,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(qi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),fr.child=t,this.dispatchEvent(fr),fr.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};an.DEFAULT_UP=new P(0,1,0);var ce=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=w0(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bh(o,r,t+1/3),this.g=bh(o,r,t),this.b=bh(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Se.workingToColorSpace(Sn.copy(this),t),Math.round(ve(Sn.r*255,0,255))*65536+Math.round(ve(Sn.g*255,0,255))*256+Math.round(ve(Sn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ze){Se.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Os),xi.s===0&&(xi.h=Os.h),Os.s===0&&(Os.h=xi.h);let n=ph(xi.h,Os.h,e),s=ph(xi.s,Os.s,e),r=ph(xi.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Xt;Xt.NAMES=xp;var Io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new P,Yi=new P,Sh=new P,Zi=new P,dr=new P,pr=new P,Kf=new P,Eh=new P,wh=new P,Th=new P,Ah=new Ee,Rh=new Ee,Ch=new Ee,Ur=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Yi.subVectors(n,e),Sh.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Yi),l=yi.dot(Sh),c=Yi.dot(Yi),h=Yi.dot(Sh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Yi.subVectors(t,e),yi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),yi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),Eh.subVectors(t,n);let l=dr.dot(Eh),c=pr.dot(Eh);if(l<=0&&c<=0)return e.copy(n);wh.subVectors(t,s);let h=dr.dot(wh),f=pr.dot(wh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(dr,o);Th.subVectors(t,r);let d=dr.dot(Th),p=pr.dot(Th);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(pr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Kf.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Kf,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ho),Da.subVectors(this.max,ho),mr.subVectors(t.a,ho),gr.subVectors(t.b,ho),xr.subVectors(t.c,ho),!Ph(F0,mr,gr,xr,Da)))return!1;ds.subVectors(gr,mr),ps.subVectors(xr,gr),Bs.subVectors(mr,xr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return Ph(e,mr,gr,xr,Da)?(Na.crossVectors(ds,ps),e=[Na.x,Na.y,Na.z],Ph(e,mr,gr,xr,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new P,new P,new P,new P,new P,new P,new P,new P],_i=new P,La=new Wn,mr=new P,gr=new P,xr=new P,ds=new P,ps=new P,Bs=new P,ho=new P,Da=new P,Na=new P,zs=new P,F0=[1,0,0,0,1,0,0,0,1];function Ph(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new P,Ua=new dt,O0=0,Be=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var Fr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new Wn,uo=new P,Ih=new P,Xn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);let e=uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Ih)),this.expandByPoint(uo.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z0=0,ei=new Zt,Lh=new an,yr=new P,Hn=new Wn,fo=new Wn,Pi=new P,Fa=new P,Oa=new P,Ce=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Hn.min),Oa.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors(Hn.min,fo.min),Oa.addVectors(Hn.max,fo.max),Hn.expandByPoint(Fa),Hn.expandByPoint(Oa)):(Hn.expandByPoint(fo.min),Hn.expandByPoint(fo.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),Pi.add(yr)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let h=new P,f=new P,u=new P,d=new dt,p=new dt,x=new dt,m=new P,g=new P;function _(L,T,C){c[L]=c[T]=c[C]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(U),a[L].add(m),a[T].add(m),a[C].add(m),l[L].add(g),l[T].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,T=M.length;L<T;++L){let C=M[L],U=C.start,I=C.count;for(let z=U,V=Math.min(t.count,U+I);z<V;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new P,w=new P,b=new P,y=new P;function S(L){b.fromBufferAttribute(s,L),y.copy(b);let T=a[L];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),w.crossVectors(y,T);let U=w.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,U)}for(let L=0,T=n.count;L<T;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Be(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new P,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.data.array)}},Dh=new P,k0=new P,H0=new ue,Rn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dh.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),s=this.coplanarPoint(Dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G0=0,Mi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Zr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zr=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,po=new P,Mr=new P,vr=new P,br=new dt,mo=new dt,yp=new Zt,Ba=new P,go=new P,za=new P,Qf=new dt,Nh=new dt,td=new dt,Do=class extends an{constructor(t=new zr){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lo(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Br(n,3,0,!1)),_r.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ka(Ba.set(-.5,-.5,0),vr,o,Mr,s,r),ka(go.set(.5,-.5,0),vr,o,Mr,s,r),ka(za.set(.5,.5,0),vr,o,Mr,s,r),Qf.set(0,0),Nh.set(1,0),td.set(1,1);let a=t.ray.intersectTriangle(Ba,go,za,!1,po);if(a===null&&(ka(go.set(-.5,.5,0),vr,o,Mr,s,r),Nh.set(0,1),a=t.ray.intersectTriangle(Ba,za,go,!1,po),a===null))return;let l=t.ray.origin.distanceTo(po);l<t.near||l>t.far||e.push({distance:l,point:po.clone(),uv:Ur.getInterpolation(po,Ba,go,za,Qf,Nh,td,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ka(i,t,e,n,s,r){br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*br.x-s*br.y,mo.y=s*br.x+r*br.y):mo.copy(br),i.copy(t),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(yp)}var Ji=new P,Uh=new P,Ha=new P,Ga=new P,Gs=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=Ga.dot(this.direction),l=-Ga.dot(Ha),c=Ga.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,S,L,T,C,U,I,z,V,O,k,B;if(v>=w&&v>=b?(L=l,U=f,V=p,B=g,l>=0?(y=c,S=h,T=u,C=d,I=x,z=m,O=_,k=M):(y=h,S=c,T=d,C=u,I=m,z=x,O=M,k=_)):w>=b?(L=c,U=u,V=x,B=_,c>=0?(y=h,S=l,T=d,C=f,I=m,z=p,O=M,k=g):(y=l,S=h,T=f,C=d,I=p,z=m,O=g,k=M)):(L=h,U=d,V=m,B=M,h>=0?(y=l,S=c,T=f,C=u,I=p,z=x,O=g,k=_):(y=c,S=l,T=u,C=f,I=x,z=p,O=_,k=g)),L===0)return null;let N=y/L,W=S/L,et=1/L,ut=T-N*U,bt=C-W*U,nt=I-N*V,pt=z-W*V,Pt=O-N*B,qt=k-W*B,Rt=Pt*pt-qt*nt,Dt=ut*qt-bt*Pt,xe=nt*bt-pt*ut;if(s){if(Rt<0||Dt<0||xe<0)return null}else if((Rt<0||Dt<0||xe<0)&&(Rt>0||Dt>0||xe>0))return null;let Ht=Rt+Dt+xe;if(Ht===0)return null;let ne=et*(Rt*U+Dt*V+xe*B);return(Ht>0?ne<0:ne>0)?null:this.at(ne/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new Zt,ks=new Gs,Va=new Xn,nd=new P,Wa=new P,Xa=new P,qa=new P,id=new P,sd=new P,rd=new P,Ya=new dt,Za=new dt,$a=new dt,Fh=new Ee,Ja=new Ee,od=new P,Ka=new P,vt=class extends an{constructor(t=new Ce,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ja.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Fh.fromBufferAttribute(o[c],e),a?Ja.addScaledVector(Fh,f):Ja.addScaledVector(Fh.sub(n),f))}n.add(Ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Va.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Va,nd)===null||ks.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),ks.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=ja(this,g,t,n,c,h,f,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=ja(this,o,t,n,c,h,f,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=v,y=v+1,S=v+2;s=ja(this,g,t,n,c,h,f,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;s=ja(this,o,t,n,c,h,f,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function V0(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vs,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Wa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,qa);let h=V0(i,t,e,n,Wa,Xa,qa,od);if(h){let f=new P;Ur.getBarycoord(od,Wa,Xa,qa,f),s&&(i.getVertexAttribute("uv",a,Ya),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",c,$a),h.uv=new dt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),r&&(i.getVertexAttribute("uv1",a,Ya),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",c,$a),h.uv1=new dt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),o&&(i.getVertexAttribute("normal",a,id),i.getVertexAttribute("normal",l,sd),i.getVertexAttribute("normal",c,rd),h.normal=new P().addScaledVector(id,f.x).addScaledVector(sd,f.y).addScaledVector(rd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Ur.getNormal(Wa,Xa,qa,u.normal),h.face=u,h.barycoord=f}return h}var xo=new Ee,ad=new Ee,ld=new Ee,cd=new Ee,yo=new Ee,Qa=new P,Oh=new Xn,hd=new Zt,Bh=new Gs,No=class extends vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oh.copy(this.boundingSphere),Oh.applyMatrix4(s),t.ray.intersectsSphere(Oh)!==!1&&(hd.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(hd),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,yo),n.x=yo.x,n.y=yo.y,n.z=yo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ad.fromBufferAttribute(s.attributes.skinIndex,t),ld.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(xo.copy(e),e.set(0,0,0,0)):(xo.set(e.x,e.y,e.z,1),e.set(0,0,0)),xo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ld.getComponent(r);if(o!==0){let a=ad.getComponent(r);cd.copy(xo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(cd,o)}}return e.isVector4&&(e.w=xo.w),e.applyMatrix4(this.bindMatrixInverse)}},kr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Je,h=Je,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new Zt,W0=new Zt,Uo=class i{constructor(t=[],e=[]){this.uuid=es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:W0;ud.multiplyMatrices(a,e[r]),ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vi(e,t,t,ri,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(re("Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Hr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new Zt,fd=new Zt,tl=[],dd=new Wn,X0=new Zt,_o=new vt,Mo=new Xn,Le=class extends vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),dd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Mo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),fd.multiplyMatrices(n,Sr),_o.matrixWorld=fd,_o.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Ql,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new Xn,q0=new dt(.5,.5),el=new P,ii=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-_).normalize(),s[1].setComponents(c+o,d+h,g+p,w+_).normalize(),s[2].setComponents(c+a,d+f,g+x,w+M).normalize(),s[3].setComponents(c-a,d-f,g-x,w-M).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,g-m,w-v).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-v).normalize(),e===ni)s[5].setComponents(c+l,d+u,g+m,w+v).normalize();else if(e===Pr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=q0.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new Zt,wl=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new P,Al=new P,md=new Zt,vo=new Gs,nl=new Xn,zh=new P,gd=new P,Fo=class extends an{constructor(t=new Ce,e=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new le(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;md.copy(s).invert(),vo.copy(t.ray).applyMatrix4(md);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),M=il(this,t,vo,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=il(this,t,vo,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=il(this,t,vo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=il(this,t,vo,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,s),Al.fromBufferAttribute(a,r),e.distanceSqToSegment(Tl,Al,zh,gd)>n)return;zh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Oo=class extends Cn{constructor(t=[],e=Qi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qn=class extends Cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Cn{constructor(t,e,n=Ei,s,r,o,a=Je,l=Je,c,h=Ui,f=1){if(h!==Ui&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Bo=class extends ji{constructor(t,e=Ei,n=Qi,s,r,o=Je,a=Je,l,c=Ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zo=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function p(x,m,g,_,M,v,w,b,y,S,L){let T=v/y,C=w/S,U=v/2,I=w/2,z=b/2,V=y+1,O=S+1,k=0,B=0,N=new P;for(let W=0;W<O;W++){let et=W*C-I;for(let ut=0;ut<V;ut++){let bt=ut*T-U;N[x]=bt*_,N[m]=et*M,N[g]=z,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[g]=b>0?1:-1,h.push(N.x,N.y,N.z),f.push(ut/y),f.push(1-W/S),k+=1}}for(let W=0;W<S;W++)for(let et=0;et<y;et++){let ut=u+et+V*W,bt=u+et+V*(W+1),nt=u+(et+1)+V*(W+1),pt=u+(et+1)+V*W;l.push(ut,bt,pt),l.push(bt,nt,pt),B+=6}a.addGroup(d,B,L),d+=B,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ln=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,x=s+1,m=new P,g=new P;for(let _=0;_<=p;_++){let M=0,v=0,w=0,b=0;if(_<=n){let L=_/n,T=L*Math.PI/2;v=-h-t*Math.cos(T),w=t*Math.sin(T),b=-t*Math.cos(T),M=L*f}else if(_<=n+r){let L=(_-n)/r;v=-h+L*e,w=t,b=0,M=f+L*u}else{let L=(_-n-r)/n,T=L*Math.PI/2;v=h+t*Math.sin(T),w=t*Math.cos(T),b=t*Math.sin(T),M=f+u+L*f}let y=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let L=0;L<=s;L++){let T=L/s,C=T*Math.PI*2,U=Math.sin(C),I=Math.cos(C);g.x=-w*I,g.y=v,g.z=w*U,a.push(g.x,g.y,g.z),m.set(-w*I,b,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,y)}if(_>0){let L=(_-1)*x;for(let T=0;T<s;T++){let C=L+T,U=L+T+1,I=_*x+T,z=_*x+T+1;o.push(C,U,I),o.push(U,z,I)}}}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bi=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function _(){let v=new P,w=new P,b=0,y=(e-t)/n;for(let S=0;S<=r;S++){let L=[],T=S/r,C=T*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,z=I*l+a,V=Math.sin(z),O=Math.cos(z);w.x=C*V,w.y=-T*n+m,w.z=C*O,f.push(w.x,w.y,w.z),v.set(V,y,O).normalize(),u.push(v.x,v.y,v.z),d.push(I,1-T),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let T=x[L][S],C=x[L+1][S],U=x[L+1][S+1],I=x[L][S+1];(t>0||L!==0)&&(h.push(T,C,I),b+=3),(e>0||L!==r-1)&&(h.push(C,U,I),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let w=p,b=new dt,y=new P,S=0,L=v===!0?t:e,T=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let U=0;U<=s;U++){let z=U/s*l+a,V=Math.cos(z),O=Math.sin(z);y.x=L*O,y.y=m*T,y.z=L*V,f.push(y.x,y.y,y.z),u.push(0,T,0),b.x=V*.5+.5,b.y=O*.5*T+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){let I=w+U,z=C+U;v===!0?h.push(z,z+1,I):h.push(z+1,z,I),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},De=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new P,v=new P,w=new P;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],w),l(M,v,w,_)}function l(_,M,v,w){let b=w+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let L=_.clone().lerp(v,S/b),T=M.clone().lerp(v,S/b),C=b-S;for(let U=0;U<=C;U++)U===0&&S===b?y[S][U]=L:y[S][U]=L.clone().lerp(T,U/C)}for(let S=0;S<b;S++)for(let L=0;L<2*(b-S)-1;L++){let T=Math.floor(L/2);L%2===0?(u(y[S][T+1]),u(y[S+1][T]),u(y[S][T])):(u(y[S][T+1]),u(y[S+1][T+1]),u(y[S+1][T]))}}function c(_){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],w=o[_+4],b=Math.max(M,v,w),y=Math.min(M,v,w);b>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new P,M=new P,v=new P,w=new P,b=new dt,y=new dt,S=new dt;for(let L=0,T=0;L<r.length;L+=9,T+=6){_.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),b.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),w.copy(_).add(M).add(v).divideScalar(3);let C=m(w);x(b,T+0,_,C),x(y,T+2,M,C),x(S,T+4,v,C)}}function x(_,M,v,w){w<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Zt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Vr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xd=new P,yd=new P,kh=new Ru,Hh=new Ru,Gh=new Ru,Wr=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),c=yd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),kh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Hh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Gh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(kh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _d(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Y0(i,t){let e=1-i;return e*e*t}function Z0(i,t){return 2*(1-i)*i*t}function $0(i,t){return i*i*t}function So(i,t,e,n){return Y0(i,t)+Z0(i,e)+$0(i,n)}function J0(i,t){let e=1-i;return e*e*e*t}function K0(i,t){let e=1-i;return 3*e*e*i*t}function j0(i,t){return 3*(1-i)*i*i*t}function Q0(i,t){return i*i*i*t}function Eo(i,t,e,n,s){return J0(i,t)+K0(i,e)+j0(i,n)+Q0(i,s)}var ko=class extends Yn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Yn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y),Eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Yn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Yn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y),So(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(_d(a,l.x,c.x,h.x,f.x),_d(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Wr,CubicBezierCurve:ko,CubicBezierCurve3:Pl,EllipseCurve:Vr,LineCurve:Ho,LineCurve3:Il,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Vo,SplineCurve:Wo}),Dl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xo=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Go(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ko(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Vr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pn=class extends Xo{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}};function tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_p(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return qo(r,o,e,a,l,c,0),o}function _p(i,t,e,n,s){let r;if(s===gg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Md(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Md(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(Zo(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):eg(i)){t.push(l.i,i.i,c.i),Zo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ig(Vs(i),t),qo(i,t,e,n,s,r,2)):o===2&&sg(i,t,e,n,s,r):qo(Vs(i),t,e,n,s,r,1);break}}}function eg(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&bo(s,a,r,l,o,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ng(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),g=$h(d,p,t,e,n),_=$h(x,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&bo(a,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&bo(a,h,l,f,c,u,v.x,v.y)&&$e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&bo(a,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&bo(a,h,l,f,c,u,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ig(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&vp(n,e,e.next,s)&&Yo(n,s)&&Yo(s,n)&&(t.push(n.i,e.i,s.i),Zo(e),Zo(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function sg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dg(o,a)){let l=bp(o,a);o=Vs(o,o.next),l=Vs(l,l.next),qo(o,t,e,n,s,r,0),qo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_p(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fg(c))}s.sort(og);for(let r=0;r<s.length;r++)e=ag(s[r],e);return e}function og(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ag(i,t){let e=lg(i,t);if(!e)return t;let n=bp(e,i);return Vs(n,n.next),Vs(e,e.next)}function lg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Yo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&cg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function cg(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function hg(i,t,e,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function bo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Mp(i,t,e,n,s,r,o,a)}function dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pg(i,t)&&(Yo(i,t)&&Yo(t,i)&&mg(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Xr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function vp(i,t,e,n){let s=rl($e(i,t,e)),r=rl($e(i,t,n)),o=rl($e(e,n,i)),a=rl($e(e,n,t));return!!(s!==r&&o!==a||s===0&&sl(i,e,t)||r===0&&sl(i,n,t)||o===0&&sl(e,i,n)||a===0&&sl(e,t,n))}function sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rl(i){return i>0?1:i<0?-1:0}function pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yo(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bp(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Md(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kh=class{static triangulate(t,e,n=2){return tg(t,e,n)}},Ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vd(t),bd(n,t);let o=t.length;e.forEach(vd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bd(n,e[l]);let a=Kh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Si=class i extends Ce{constructor(t=new Pn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:xg,M,v=!1,w,b,y,S;if(g){M=g.getSpacedPoints(h),v=!0,u=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ft),b=new P,y=new P,S=new P}u||(m=0,d=0,p=0,x=0);let L=a.extractPoints(c),T=L.shape,C=L.holes;!Ni.isClockWise(T)&&(T=T.reverse());for(let ft=0,Ct=C.length;ft<Ct;ft++){let q=C[ft];Ni.isClockWise(q)&&(C[ft]=q.reverse())}function I(ft){let q=10000000000000001e-36,lt=ft[0];for(let Q=1;Q<=ft.length;Q++){let yt=Q%ft.length,ht=ft[yt],St=ht.x-lt.x,zt=ht.y-lt.y,kt=St*St+zt*zt,H=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(lt.x),Math.abs(lt.y)),fe=q*H*H;if(kt<=fe){ft.splice(yt,1),Q--;continue}lt=ht}}I(T),C.forEach(I);let z=C.length,V=T;for(let ft=0;ft<z;ft++){let Ct=C[ft];T=T.concat(Ct)}function O(ft,Ct,q){return Ct||ae("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Ct,q)}let k=T.length;function B(ft,Ct,q){let lt,Q,yt,ht=ft.x-Ct.x,St=ft.y-Ct.y,zt=q.x-ft.x,kt=q.y-ft.y,H=ht*ht+St*St,fe=ht*kt-St*zt;if(Math.abs(fe)>Number.EPSILON){let te=Math.sqrt(H),ee=Math.sqrt(zt*zt+kt*kt),Et=Ct.x-St/te,Ae=Ct.y+ht/te,$t=q.x-kt/ee,oe=q.y+zt/ee,D=(($t-Et)*kt-(oe-Ae)*zt)/(ht*kt-St*zt);lt=Et+ht*D-ft.x,Q=Ae+St*D-ft.y;let A=lt*lt+Q*Q;if(A<=2)return new dt(lt,Q);yt=Math.sqrt(A/2)}else{let te=!1;ht>Number.EPSILON?zt>Number.EPSILON&&(te=!0):ht<-Number.EPSILON?zt<-Number.EPSILON&&(te=!0):Math.sign(St)===Math.sign(kt)&&(te=!0),te?(lt=-St,Q=ht,yt=Math.sqrt(H)):(lt=ht,Q=St,yt=Math.sqrt(H/2))}return new dt(lt/yt,Q/yt)}let N=[];for(let ft=0,Ct=V.length,q=Ct-1,lt=ft+1;ft<Ct;ft++,q++,lt++)q===Ct&&(q=0),lt===Ct&&(lt=0),N[ft]=B(V[ft],V[q],V[lt]);let W=[],et,ut=N.concat();for(let ft=0,Ct=z;ft<Ct;ft++){let q=C[ft];et=[];for(let lt=0,Q=q.length,yt=Q-1,ht=lt+1;lt<Q;lt++,yt++,ht++)yt===Q&&(yt=0),ht===Q&&(ht=0),et[lt]=B(q[lt],q[yt],q[ht]);W.push(et),ut=ut.concat(et)}let bt;if(m===0)bt=Ni.triangulateShape(V,C);else{let ft=[],Ct=[];for(let q=0;q<m;q++){let lt=q/m,Q=d*Math.cos(lt*Math.PI/2),yt=p*Math.sin(lt*Math.PI/2)+x;for(let ht=0,St=V.length;ht<St;ht++){let zt=O(V[ht],N[ht],yt);Dt(zt.x,zt.y,-Q),lt===0&&ft.push(zt)}for(let ht=0,St=z;ht<St;ht++){let zt=C[ht];et=W[ht];let kt=[];for(let H=0,fe=zt.length;H<fe;H++){let te=O(zt[H],et[H],yt);Dt(te.x,te.y,-Q),lt===0&&kt.push(te)}lt===0&&Ct.push(kt)}}bt=Ni.triangulateShape(ft,Ct)}let nt=bt.length,pt=p+x;for(let ft=0;ft<k;ft++){let Ct=u?O(T[ft],ut[ft],pt):T[ft];v?(y.copy(w.normals[0]).multiplyScalar(Ct.x),b.copy(w.binormals[0]).multiplyScalar(Ct.y),S.copy(M[0]).add(y).add(b),Dt(S.x,S.y,S.z)):Dt(Ct.x,Ct.y,0)}for(let ft=1;ft<=h;ft++)for(let Ct=0;Ct<k;Ct++){let q=u?O(T[Ct],ut[Ct],pt):T[Ct];v?(y.copy(w.normals[ft]).multiplyScalar(q.x),b.copy(w.binormals[ft]).multiplyScalar(q.y),S.copy(M[ft]).add(y).add(b),Dt(S.x,S.y,S.z)):Dt(q.x,q.y,f/h*ft)}for(let ft=m-1;ft>=0;ft--){let Ct=ft/m,q=d*Math.cos(Ct*Math.PI/2),lt=p*Math.sin(Ct*Math.PI/2)+x;for(let Q=0,yt=V.length;Q<yt;Q++){let ht=O(V[Q],N[Q],lt);Dt(ht.x,ht.y,f+q)}for(let Q=0,yt=C.length;Q<yt;Q++){let ht=C[Q];et=W[Q];for(let St=0,zt=ht.length;St<zt;St++){let kt=O(ht[St],et[St],lt);v?Dt(kt.x,kt.y+M[h-1].y,M[h-1].x+q):Dt(kt.x,kt.y,f+q)}}}Pt(),qt();function Pt(){let ft=s.length/3;if(u){let Ct=0,q=k*Ct;for(let lt=0;lt<nt;lt++){let Q=bt[lt];xe(Q[2]+q,Q[1]+q,Q[0]+q)}Ct=h+m*2,q=k*Ct;for(let lt=0;lt<nt;lt++){let Q=bt[lt];xe(Q[0]+q,Q[1]+q,Q[2]+q)}}else{for(let Ct=0;Ct<nt;Ct++){let q=bt[Ct];xe(q[2],q[1],q[0])}for(let Ct=0;Ct<nt;Ct++){let q=bt[Ct];xe(q[0]+k*h,q[1]+k*h,q[2]+k*h)}}n.addGroup(ft,s.length/3-ft,0)}function qt(){let ft=s.length/3,Ct=0;Rt(V,Ct),Ct+=V.length;for(let q=0,lt=C.length;q<lt;q++){let Q=C[q];Rt(Q,Ct),Ct+=Q.length}n.addGroup(ft,s.length/3-ft,1)}function Rt(ft,Ct){let q=ft.length;for(;--q>=0;){let lt=q,Q=q-1;Q<0&&(Q=ft.length-1);for(let yt=0,ht=h+m*2;yt<ht;yt++){let St=k*yt,zt=k*(yt+1),kt=Ct+lt+St,H=Ct+Q+St,fe=Ct+Q+zt,te=Ct+lt+zt;Ht(kt,H,fe,te)}}}function Dt(ft,Ct,q){l.push(ft),l.push(Ct),l.push(q)}function xe(ft,Ct,q){ne(ft),ne(Ct),ne(q);let lt=s.length/3,Q=_.generateTopUV(n,s,lt-3,lt-2,lt-1);de(Q[0]),de(Q[1]),de(Q[2])}function Ht(ft,Ct,q,lt){ne(ft),ne(Ct),ne(lt),ne(Ct),ne(q),ne(lt);let Q=s.length/3,yt=_.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);de(yt[0]),de(yt[1]),de(yt[3]),de(yt[1]),de(yt[2]),de(yt[3])}function ne(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function de(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ll[s.type]().fromJSON(s)),new i(n,t.options)}},xg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(u,1-p),new dt(x,1-g)]:[new dt(a,1-l),new dt(h,1-f),new dt(d,1-p),new dt(m,1-g)]}};function yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var si=class i extends Rl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let M=0;M<c;M++){let v=M*f-r;p.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;d.push(M,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ws=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new P,p=new dt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,v=_+n+1,w=_+n+2,b=_+1;a.push(M,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$o=class i extends Ce{constructor(t=new Pn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ni.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Ni.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+f,v=_[1]+f,w=_[2]+f;n.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _g(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _g(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var pe=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,v=o+M*a,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let L=S/e,T=s+L*r;f.x=-b*Math.cos(T),f.y=w,f.z=b*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(L+y,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],w=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&d.push(M,v,b),(g!==n-1||l<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ye=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Jo=class i extends Ce{constructor(t=new Vo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new dt,h=new P,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){h=t.getPointAt(M/e,h);let v=o.normals[M],w=o.binormals[M];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,S=Math.sin(y),L=-Math.cos(y);l.x=L*v.x+S*w.x,l.y=L*v.y+S*w.y,l.z=L*v.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),y=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(w,b,S),p.push(b,y,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sd(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Sp={clone:js,merge:wn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nl=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xs=class extends Mi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Zn=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xs=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,a=2*e-n;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=t,l=2*n-e;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[c+w]+M*o[l+w]+v*o[f+w];return r}},Ol=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Bl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*u+p*2,_=f[g],M=f[g+1],v=t*u+p*2,w=h[v],b=h[v+1],y=Eg(n,e,_,w,s);r[p]=Ep(y,x,M,b,m)}return r}};function Ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Eg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ep(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&E0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ml;var _s=class extends $n{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=wo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="color";var Hl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="number";var Gl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends $n{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=wo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qo=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new Zt,Td=new P,Ad=new P,ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new P,ll=new Ne,Ii=new P,ta=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ll,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(al,ll,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new P,Rd=new dt,Cd=new dt,pn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ea=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends ql{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wr=-90,Tr=1,qr=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(wr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new pn(wr,Tr,t,e);r.layers=this.layers,this.add(r);let o=new pn(wr,Tr,t,e);o.layers=this.layers,this.add(o);let a=new pn(wr,Tr,t,e);a.layers=this.layers,this.add(a);let l=new pn(wr,Tr,t,e);l.layers=this.layers,this.add(l);let c=new pn(wr,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",wg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",Tg="[^"+Pu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",Iu),Rg=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),Ig=new RegExp("^"+Ag+Rg+Cg+Pg+"$"),Lg=["material","materials","bones","map"],cl=["__proto__","constructor","prototype"],Qh=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(cl.includes(n)||cl.includes(e.objectIndex)||cl.includes(s)||cl.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Qh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var Pd=new Zt,qs=class{constructor(t,e,n=0,s=1/0){this.ray=new Gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(Id),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(Id),n}};function Id(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}var eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Lu(i,t,e,n){let s=Dg(n);switch(e){case vu:return i*t;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case ca:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dg(i){switch(i){case Nn:case xu:return{byteLength:1,components:1};case $r:case yu:case wi:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case Ei:case Jl:case En:return{byteLength:4,components:1};case _u:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zg(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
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
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ANISOTROPY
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Ox=`uniform sampler2D dfgLUT;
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
}`,Bx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform float backgroundBlurriness;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,fy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,xy=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:kg,alphahash_pars_fragment:Hg,alphamap_fragment:Gg,alphamap_pars_fragment:Vg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:Zg,batching_vertex:$g,begin_vertex:Jg,beginnormal_vertex:Kg,bsdfs:jg,iridescence_fragment:Qg,bumpmap_pars_fragment:tx,clipping_planes_fragment:ex,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ox,color_pars_vertex:ax,color_vertex:lx,common:cx,defaultnormal_vertex:hx,displacementmap_pars_vertex:ux,displacementmap_vertex:fx,emissivemap_fragment:dx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:xx,envmap_common_pars_fragment:yx,envmap_pars_fragment:_x,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Ix,envmap_vertex:vx,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Ex,fog_pars_fragment:wx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:Px,lights_toon_fragment:Lx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Fx,lights_physical_pars_fragment:Ox,lights_fragment_begin:Bx,lights_fragment_maps:zx,lights_fragment_end:kx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:qx,map_pars_fragment:Yx,map_particle_fragment:Zx,map_particle_pars_fragment:$x,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:jx,morphcolor_vertex:Qx,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:y1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:b1,shadowmap_vertex:S1,shadowmask_pars_fragment:E1,skinbase_vertex:w1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:P1,tonemapping_fragment:I1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:N1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:B1,background_vert:z1,background_frag:k1,backgroundCube_vert:H1,backgroundCube_frag:G1,cube_vert:V1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distance_vert:Y1,distance_frag:Z1,equirect_vert:$1,equirect_frag:J1,linedashed_vert:K1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:ty,meshlambert_vert:ey,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:fy,points_vert:dy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:xy,sprite_frag:yy},ma=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Zs});r.uniforms.tEquirect.value=e;let o=new vt(s,r),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=en),new qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new vt(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qi||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,t,e){return new ma(i,{minFilter:Js,generateMipmaps:t,type:wi,colorSpace:To,depthBuffer:e})}function Kr(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:In,blending:Zs,depthTest:!1,depthWrite:!1})}function Tp(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _y=256,Rp=256,My=512,Uu=class{constructor(t){this._cubeMapGenerator=new Oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Dc(6/r),16),_y),a=Math.min(2*o,Rp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bc(o,!1,!1),n.texture.minFilter=en);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(s),Rp),My);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vy(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ki={basic:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:wn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:wn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:wn([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:wn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:wn([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:wn([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:wn([Vt.common,Vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:wn([Vt.lights,Vt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ki.physical={uniforms:wn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Uc={r:0,b:0,g:0},by=new Zt,Zp=new ue;Zp.set(-1,0,0,0,1,0,0,0,1);function Sy(i,t,e,n,s,r){let o=new Xt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Qi||y===bs||y===ia||y===sa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Uu(i)),y.renderTarget=p.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let b=!1,y=x(w);y===null?M(o,a):y&&y.isColor&&(M(y,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new vt(new nn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=Se.getTransfer(y.colorSpace)!==Ie,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vt(new sn(2,2),new Dn({name:"BackgroundMaterial",uniforms:js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Se.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Uc,Cu(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:_,dispose:v}}function Ey(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,U,I,z,V){let O=!1,k=f(C,z,I,U);r!==k&&(r=k,c(r.object)),O=d(C,z,I,V),O&&p(C,z,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(C,U,I,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,U,I,z){let V=z.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let k=C.isInstancedMesh===!0?C.id:0,B=O[k];B===void 0&&(B={},O[k]=B);let N=B[I.id];N===void 0&&(N={},B[I.id]=N);let W=N[V];return W===void 0&&(W=u(l()),N[V]=W),W}function u(C){let U=[],I=[],z=[];for(let V=0;V<e;V++)U[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:z,object:C,attributes:{},index:null}}function d(C,U,I,z){let V=r.attributes,O=U.attributes,k=0,B=I.getAttributes();for(let N in B)if(B[N].location>=0){let et=V[N],ut=O[N];if(ut===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function p(C,U,I,z){let V={},O=U.attributes,k=0,B=I.getAttributes();for(let N in B)if(B[N].location>=0){let et=O[N];et===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));let ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),V[N]=ut,k++}r.attributes=V,r.attributesNum=k,r.index=z}function x(){let C=r.newAttributes;for(let U=0,I=C.length;U<I;U++)C[U]=0}function m(C){g(C,0)}function g(C,U){let I=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;I[C]=1,z[C]===0&&(i.enableVertexAttribArray(C),z[C]=1),V[C]!==U&&(i.vertexAttribDivisor(C,U),V[C]=U)}function _(){let C=r.newAttributes,U=r.enabledAttributes;for(let I=0,z=U.length;I<z;I++)U[I]!==C[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function M(C,U,I,z,V,O,k){k===!0?i.vertexAttribIPointer(C,U,I,V,O):i.vertexAttribPointer(C,U,I,z,V,O)}function v(C,U,I,z){x();let V=z.attributes,O=I.getAttributes(),k=U.defaultAttributeValues;for(let B in O){let N=O[B];if(N.location>=0){let W=V[B];if(W===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let et=W.normalized,ut=W.itemSize,bt=t.get(W);if(bt===void 0)continue;let nt=bt.buffer,pt=bt.type,Pt=bt.bytesPerElement,qt=pt===i.INT||pt===i.UNSIGNED_INT||W.gpuType===Jl;if(W.isInterleavedBufferAttribute){let Rt=W.data,Dt=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,xe=W.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let Ht=0;Ht<N.locationSize;Ht++)g(N.location+Ht,Rt.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Ht=0;Ht<N.locationSize;Ht++)m(N.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ht=0;Ht<N.locationSize;Ht++)M(N.location+Ht,ut/N.locationSize,pt,et,Dt*Pt,(xe+ut/N.locationSize*Ht)*Pt,qt)}else{if(W.isInstancedBufferAttribute){for(let Rt=0;Rt<N.locationSize;Rt++)g(N.location+Rt,W.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Rt=0;Rt<N.locationSize;Rt++)m(N.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Rt=0;Rt<N.locationSize;Rt++)M(N.location+Rt,ut/N.locationSize,pt,et,ut*Pt,ut/N.locationSize*Rt*Pt,qt)}}else if(k!==void 0){let et=k[B];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(N.location,et);break;case 3:i.vertexAttrib3fv(N.location,et);break;case 4:i.vertexAttrib4fv(N.location,et);break;default:i.vertexAttrib1fv(N.location,et)}}}}_()}function w(){L();for(let C in n){let U=n[C];for(let I in U){let z=U[I];for(let V in z){let O=z[V];for(let k in O)h(O[k].object),delete O[k];delete z[V]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let I in U){let z=U[I];for(let V in z){let O=z[V];for(let k in O)h(O[k].object),delete O[k];delete z[V]}}delete n[C.id]}function y(C){for(let U in n){let I=n[U];for(let z in I){let V=I[z];if(V[C.id]===void 0)continue;let O=V[C.id];for(let k in O)h(O[k].object),delete O[k];delete V[C.id]}}}function S(C){for(let U in n){let I=n[U],z=C.isInstancedMesh===!0?C.id:0,V=I[z];if(V!==void 0){for(let O in V){let k=V[O];for(let B in k)h(k[B].object),delete k[B];delete V[O]}delete I[z],Object.keys(I).length===0&&delete n[U]}}}function L(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function wy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ty(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ri&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Nn&&y!==En&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Ay(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,v=g.clippingState||null;l.value=v,v=h(p,u,M,d);for(let w=0;w!==M;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Cp=256,Ry=3,Cy=20,$p=256,Jp=16,Py=3,Iy=new P,Ly=new Xt,zc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ly));let m=new qr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cp,Dc(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===bs?this._setSize(t.image.length===0?Cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bc(t,!1,!1),n=Math.log2(t)-Ry;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=Ny());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Py)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($p*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Uy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dy(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function Ny(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function Uy(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function Fy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ia||d===sa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ma(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ia||d===sa,x=d===Qi||d===bs;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new zc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new zc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===ia?u.mapping=Qi:d===sa&&(u.mapping=bs),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Oy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function By(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?Or:Fr,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,L=0;S<_;S+=3){let T=y[S+0],C=y[S+1],U=y[S+2];w[L++]=T,w[L++]=C,w[L++]=C,w[L++]=U,w[L++]=U,w[L++]=T}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let L=y+0,T=y+1,C=y+2;w[S++]=L,w[S++]=T,w[S++]=T,w[S++]=C,w[S++]=C,w[S++]=L}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function zy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ky(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hy(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*f),y=new Po(b,v,w,f);y.type=En,y.needsUpdate=!0;let S=M*4;for(let T=0;T<f;T++){let C=m[T],U=g[T],I=_[T],z=v*w*4*T;for(let V=0;V<C.count;V++){let O=V*S;d===!0&&(s.fromBufferAttribute(C,V),b[z+O+0]=s.x,b[z+O+1]=s.y,b[z+O+2]=s.z,b[z+O+3]=0),p===!0&&(s.fromBufferAttribute(U,V),b[z+O+4]=s.x,b[z+O+5]=s.y,b[z+O+6]=s.z,b[z+O+7]=0),x===!0&&(s.fromBufferAttribute(I,V),b[z+O+8]=s.x,b[z+O+9]=s.y,b[z+O+10]=s.z,b[z+O+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new dt(v,w)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Vy={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Wy(i,t,e,n,s,r){let o=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ce;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let f=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),d=new ea(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1,w=performance.now();this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let S=0;S<M.length;S++){let L=M[S];L.setSize&&L.setSize(b,y)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let y=o.width,S=o.height;M.length>0&&a===null&&(a=new Gn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(y,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&M.some(T=>T.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ji(y,S),r===!0&&(c.format=Bi,c.type=Ks)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(y,S),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===Oi&&M.length===0)return!1;if(_=y,y!==null){let S=y.width,L=y.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let L=o,T=a;for(let C=0;C<M.length;C++){let U=M[C];U.enabled!==!1&&(U.render(b,T,L,S),U.needsSwap!==!1&&(L=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},Se.getTransfer(p)===Ie&&(f.defines.SRGB_TRANSFER="");let C=Vy[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(_),b.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Kp=new Cn,jp=new ji(1,1),Qp=new Bo(1),tm=new Po,em=new El,nm=new Oo,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Ip[t];e===void 0&&(e=new Int32Array(t),Ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function $y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),hn(e,n)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Dp.set(n),i.uniformMatrix3fv(this.addr,!1,Dp),hn(e,n)}}function Ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),hn(e,n)}}function jy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(jp):r=Kp,e.setTexture2D(t||r,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||em,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Qp):r=nm,e.setTextureCube(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tm,s)}function h_(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(i,t){i.uniform1fv(this.addr,t)}function f_(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function p_(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function m_(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g_(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x_(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function __(i,t){i.uniform2iv(this.addr,t)}function M_(i,t){i.uniform3iv(this.addr,t)}function v_(i,t){i.uniform4iv(this.addr,t)}function b_(i,t){i.uniform1uiv(this.addr,t)}function S_(i,t){i.uniform2uiv(this.addr,t)}function E_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function T_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(jp):o=Kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function A_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||em,r[o])}function R_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(Qp):o=nm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function C_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tm,r[o])}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return M_;case 35669:case 35673:return v_;case 5125:return b_;case 36294:return S_;case 36295:return E_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h_(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Up(i,t){i.seq.push(t),i.map[t.id]=t}function I_(i,t,e){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),o=Du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Up(e,c===void 0?new Fu(a,i,t):new Ou(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Bu(a),Up(e,f)),e=f}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);I_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L_=37297,D_=0;function N_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Op=new ue;function U_(i){Se._getMatrix(Op,Se.workingColorSpace,i);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Ao:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(t),a)}else return r}function F_(i,t){let e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function B_(i,t){let e=O_[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new P;function z_(){Se.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pa(i){return i!==""}function zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(V_,W_)}function W_(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Y_={[Ys]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[bs]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(e),f=j_(e),u=k_(e),d=H_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(x=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Oi?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=zu(o),o=zp(o,e),o=kp(o,e),a=zu(a),a=zp(a,e),a=kp(a,e),o=Hp(o),a=Hp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,v=Fp(s,s.VERTEX_SHADER,_),w=Fp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",z=C.trim(),V=U.trim(),O=I.trim(),k=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let N=Bp(s,v,"vertex"),W=Bp(s,w,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+N+`
`+W)}else z!==""?re("WebGLProgram: Program Info Log:",z):(V===""||O==="")&&(B=!1);B&&(T.diagnostics={runnable:k,programLog:z,vertexShader:{log:V,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(v),s.deleteShader(w),y=new Jr(s,p),S=G_(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,L_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var tM=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hu(t),e.set(t,n)),n}},Hu=class{constructor(t){this.id=tM++,this.code=t,this.usedTimes=0}};function eM(i){return i===Ss||i===ca||i===ha}function nM(i,t,e,n,s,r){let o=new Dr,a=new ku,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,L,T,C,U){let I=T.fog,z=C.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||V,O),B=u[y.type],N=n.precision;y.precision!==null&&(N=n.getMaxPrecision(y.precision),N!==y.precision&&re("WebGLProgram.getParameters:",y.precision,"not supported, using",N,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,et=W!==void 0?W.length:0,ut=0;z.morphAttributes.position!==void 0&&(ut=1),z.morphAttributes.normal!==void 0&&(ut=2),z.morphAttributes.color!==void 0&&(ut=3);let bt,nt,pt,Pt;if(B){let Tt=ki[B];bt=Tt.vertexShader,nt=Tt.fragmentShader}else{bt=y.vertexShader,nt=y.fragmentShader;let Tt=a.getVertexShaderStage(y),J=a.getFragmentShaderStage(y);a.update(y,Tt,J),pt=Tt.id,Pt=J.id}let qt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Ht=!!y.map,ne=!!y.matcap,de=!!k,ft=de&&k.isPMREMTexture===!0,Ct=!!y.aoMap,q=!!y.lightMap,lt=!!y.bumpMap&&y.wireframe===!1,Q=!!y.normalMap,yt=!!y.displacementMap,ht=!!y.emissiveMap,St=!!y.metalnessMap,zt=!!y.roughnessMap,kt=y.anisotropy>0,H=y.clearcoat>0,fe=y.diffuseRoughness>0,te=y.dispersion>0,ee=y.retroreflectivity>0,Et=y.iridescence>0,Ae=y.sheen>0,$t=y.transmission>0,oe=kt&&!!y.anisotropyMap,D=H&&!!y.clearcoatMap,A=H&&!!y.clearcoatNormalMap,K=H&&!!y.clearcoatRoughnessMap,_t=fe&&!!y.diffuseRoughnessMap,ct=Et&&!!y.iridescenceMap,It=Et&&!!y.iridescenceThicknessMap,Ut=Ae&&!!y.sheenColorMap,ot=Ae&&!!y.sheenRoughnessMap,at=!!y.specularMap,Lt=!!y.specularColorMap,G=!!y.specularIntensityMap,E=$t&&!!y.transmissionMap,F=$t&&!!y.thicknessMap,Y=!!y.gradientMap,Z=!!y.alphaMap,$=y.alphaTest>0,st=!!y.alphaHash,wt=!!y.extensions,rt=Oi;y.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Yt=ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Gt={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:bt,fragmentShader:nt,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:Pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:N,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:ne,envMap:de,envMapMode:de&&k.mapping,envMapPMREM:ft,envMapMaxLod:ft?Yt.length-1:null,envMapSize:ft?Yt[0].width:null,aoMap:Ct,lightMap:q,bumpMap:lt,normalMap:Q,displacementMap:yt,emissiveMap:ht,normalMapObjectSpace:Q&&y.normalMapType===sp,normalMapTangentSpace:Q&&y.normalMapType===ua,packedNormalMap:Q&&y.normalMapType===ua&&eM(y.normalMap.format),metalnessMap:St,roughnessMap:zt,anisotropy:kt,anisotropyMap:oe,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:fe,diffuseRoughnessMap:_t,dispersion:te,retroreflection:ee,iridescence:Et,iridescenceMap:ct,iridescenceThicknessMap:It,sheen:Ae,sheenColorMap:Ut,sheenRoughnessMap:ot,specularMap:at,specularColorMap:Lt,specularIntensityMap:G,transmission:$t,transmissionMap:E,thicknessMap:F,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Zr&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:$,alphaHash:st,combine:y.combine,mapUv:Ht&&d(y.map.channel),aoMapUv:Ct&&d(y.aoMap.channel),lightMapUv:q&&d(y.lightMap.channel),bumpMapUv:lt&&d(y.bumpMap.channel),normalMapUv:Q&&d(y.normalMap.channel),displacementMapUv:yt&&d(y.displacementMap.channel),emissiveMapUv:ht&&d(y.emissiveMap.channel),metalnessMapUv:St&&d(y.metalnessMap.channel),roughnessMapUv:zt&&d(y.roughnessMap.channel),anisotropyMapUv:oe&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(y.sheenRoughnessMap.channel),specularMapUv:at&&d(y.specularMap.channel),specularColorMapUv:Lt&&d(y.specularColorMap.channel),specularIntensityMapUv:G&&d(y.specularIntensityMap.channel),transmissionMapUv:E&&d(y.transmissionMap.channel),thicknessMapUv:F&&d(y.thicknessMap.channel),alphaMapUv:Z&&d(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Q||kt),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(Ht||Z),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ut,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&Se.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:ht&&y.emissiveMap.isVideoTexture===!0&&Se.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mn,flipSided:y.side===In,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:wt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&y.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=u[y.type],L;if(S){let T=ki[S];L=Sp.clone(T.uniforms)}else L=y.uniforms;return L}function M(y,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Q_(i,S,y,s),c.push(L),h.set(S,L)),L}function v(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function iM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,x,m,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(u,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,x,m,g){let _=a(u,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||sM),n.length>1&&n.sort(d||Vp),s.length>1&&s.sort(d||Vp)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function rM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wp,i.set(n,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function oM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function aM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lM=0;function cM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hM(i){let t=new oM,e=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Zt,o=new Zt;function a(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,w=0,b=0,y=0,S=0,L=0;c.sort(cM);for(let C=0,U=c.length;C<U;C++){let I=c[C],z=I.color,V=I.intensity,O=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*V,f+=z.g*V,u+=z.b*V;else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let N=I.shadow,W=e.get(I);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=k;let et=N.getViewportCount();for(let ut=0;ut<et;ut++)n.sunShadowMatrix[x+ut]=N.getMatrix(ut),n.sunShadowCascade[x+ut]=N._cascadeData[ut];x+=et,p++}n.sun[d]=B,d++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let N=I.shadow,W=e.get(I);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=B,m++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(z).multiplyScalar(V),B.distance=O,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[_]=B;let N=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,N.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=N.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=k,y++}_++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(z).multiplyScalar(V),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=B,M++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let N=I.shadow,W=e.get(I);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(V),B.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=S,n.version=lM++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Xp(i){let t=new hM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xp(i),t.set(s,[a])):r>=o.length?(a=new Xp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,pM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],mM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],qp=new Zt,da=new P,Nu=new P;function gM(i,t,e){let n=new ii,s=new dt,r=new dt,o=new Ee,a=new Xs,l=new Ul,c={},h=e.maxTextureSize,f={[vs]:In,[In]:vs,[mn]:mn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:fM,fragmentShader:dM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Nd&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Zs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=b.length;z<V;z++){let O=b[z],k=O.shadow;if(k===void 0){re("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Yr){if(O.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Gn(s.x,s.y,{format:Ss,type:wi,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new ji(s.x,s.y,En),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Je,k.map.depthTexture.magFilter=Je}else O.isPointLight?(k.map=new ma(s.x),k.map.depthTexture=new Bo(s.x,Ei)):(k.map=new Gn(s.x,s.y),k.map.depthTexture=new ji(s.x,s.y,Ei)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Ui,this.type===Ys?(k.map.depthTexture.compareFunction=N?Eu:Su,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Je,k.map.depthTexture.magFilter=Je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,S);let et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ut=0;ut<W;ut++){let bt=k.getCamera(ut);if(O.isPointLight){let nt=k.camera,pt=k.matrix,Pt=O.distance||nt.far;Pt!==nt.far&&(nt.far=Pt,nt.updateProjectionMatrix()),da.setFromMatrixPosition(O.matrixWorld),nt.position.copy(da),Nu.copy(nt.position),Nu.add(pM[ut]),nt.up.copy(mM[ut]),nt.lookAt(Nu),nt.updateMatrixWorld(),pt.makeTranslation(-da.x,-da.y,-da.z),qp.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qp,nt.coordinateSystem,nt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(k.map),i.clear());let nt=k.getViewport(ut);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(o)}n=k.getFrustum(ut),v(y,S,bt,O,et,this.type)}k.isPointLightShadow!==!0&&this.type===Yr&&_(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,T,C)};function _(b,y){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Gn(s.x,s.y,{format:Ss,type:wi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,S,d,x,null)}function M(b,y,S,L){let T=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=T.uuid,I=y.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let V=z[I];V===void 0&&(V=T.clone(),z[I]=V,y.addEventListener("dispose",w)),T=V}if(T.visible=y.visible,T.wireframe=y.wireframe,L===Yr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:f[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=S}return T}function v(b,y,S,L,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=t.update(b),V=b.material;if(Array.isArray(V)){let O=z.groups;for(let k=0,B=O.length;k<B;k++){let N=O[k],W=V[N.materialIndex];if(W&&W.visible){let et=M(b,W,L,C);b.onBeforeShadow(i,b,y,S,z,et,N),i.renderBufferDirect(S,null,z,et,b,N),b.onAfterShadow(i,b,y,S,z,et,N)}}}else if(V.visible){let O=M(b,V,L,C);b.onBeforeShadow(i,b,y,S,z,O,null),i.renderBufferDirect(S,null,z,O,b,null),b.onAfterShadow(i,b,y,S,z,O,null)}}let I=b.children;for(let z=0,V=I.length;z<V;z++)v(I[z],y,S,L,T,C)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let L=c[S],T=b.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function xM(i,t){function e(){let E=!1,F=new Ee,Y=null,Z=new Ee(0,0,0,0);return{setMask:function($){Y!==$&&!E&&(i.colorMask($,$,$,$),Y=$)},setLocked:function($){E=$},setClear:function($,st,wt,rt,Yt){Yt===!0&&($*=rt,st*=rt,wt*=rt),F.set($,st,wt,rt),Z.equals(F)===!1&&(i.clearColor($,st,wt,rt),Z.copy(F))},reset:function(){E=!1,Y=null,Z.set(-1,0,0,0)}}}function n(){let E=!1,F=!1,Y=null,Z=null,$=null;return{setReversed:function(st){if(F!==st){let wt=t.get("EXT_clip_control");st?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),F=st;let rt=$;$=null,this.setClear(rt)}},getReversed:function(){return F},setTest:function(st){st?Rt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(st){Y!==st&&!E&&(i.depthMask(st),Y=st)},setFunc:function(st){if(F&&(st=pp[st]),Z!==st){switch(st){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=st}},setLocked:function(st){E=st},setClear:function(st){$!==st&&($=st,F&&(st=1-st),i.clearDepth(st))},reset:function(){E=!1,Y=null,Z=null,$=null,F=!1}}}function s(){let E=!1,F=null,Y=null,Z=null,$=null,st=null,wt=null,rt=null,Yt=null;return{setTest:function(Gt){E||(Gt?Rt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Gt){F!==Gt&&!E&&(i.stencilMask(Gt),F=Gt)},setFunc:function(Gt,Tt,J){(Y!==Gt||Z!==Tt||$!==J)&&(i.stencilFunc(Gt,Tt,J),Y=Gt,Z=Tt,$=J)},setOp:function(Gt,Tt,J){(st!==Gt||wt!==Tt||rt!==J)&&(i.stencilOp(Gt,Tt,J),st=Gt,wt=Tt,rt=J)},setLocked:function(Gt){E=Gt},setClear:function(Gt){Yt!==Gt&&(i.clearStencil(Gt),Yt=Gt)},reset:function(){E=!1,F=null,Y=null,Z=null,$=null,st=null,wt=null,rt=null,Yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,b=null,y=null,S=new Xt(0,0,0),L=0,T=!1,C=null,U=null,I=null,z=null,V=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=B>=2);let W=null,et={},ut=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),nt=new Ee().fromArray(ut),pt=new Ee().fromArray(bt);function Pt(E,F,Y,Z){let $=new Uint8Array(4),st=i.createTexture();i.bindTexture(E,st),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<Y;wt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(F+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return st}let qt={};qt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Rt(i.DEPTH_TEST),o.setFunc(Rr),Q(!1),yt(nu),Rt(i.CULL_FACE),q(Zs);function Rt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Dt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function xe(E,F){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===F&&u[i.READ_FRAMEBUFFER]===F?!1:(i.bindFramebuffer(i.FRAMEBUFFER,F),u[i.DRAW_FRAMEBUFFER]=F,u[i.READ_FRAMEBUFFER]=F,!0):u[E]===F?!1:(i.bindFramebuffer(E,F),u[E]=F,!0)}function Ht(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function ne(E,F){let Y=p,Z=!1;if(E){Y=d.get(F),Y===void 0&&(Y=[],d.set(F,Y));let $=E.textures;if(Y.length!==$.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let st=0,wt=$.length;st<wt;st++)Y[st]=i.COLOR_ATTACHMENT0+st;Y.length=$.length,Z=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Z=!0);Z&&i.drawBuffers(Y)}function de(E){return x!==E?(i.useProgram(E),x=E,!0):!1}let ft={[$s]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};ft[Bd]=i.MIN,ft[zd]=i.MAX;let Ct={[kd]:i.ZERO,[Hd]:i.ONE,[Gd]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function q(E,F,Y,Z,$,st,wt,rt,Yt,Gt){if(E===Zs){m===!0&&(Dt(i.BLEND),m=!1);return}if(m===!1&&(Rt(i.BLEND),m=!0),E!==Ud){if(E!==g||Gt!==T){if((_!==$s||w!==$s)&&(i.blendEquation(i.FUNC_ADD),_=$s,w=$s),Gt)switch(E){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",E);break}else switch(E){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",E);break}M=null,v=null,b=null,y=null,S.set(0,0,0),L=0,g=E,T=Gt}return}$=$||F,st=st||Y,wt=wt||Z,(F!==_||$!==w)&&(i.blendEquationSeparate(ft[F],ft[$]),_=F,w=$),(Y!==M||Z!==v||st!==b||wt!==y)&&(i.blendFuncSeparate(Ct[Y],Ct[Z],Ct[st],Ct[wt]),M=Y,v=Z,b=st,y=wt),(rt.equals(S)===!1||Yt!==L)&&(i.blendColor(rt.r,rt.g,rt.b,Yt),S.copy(rt),L=Yt),g=E,T=!1}function lt(E,F){E.side===mn?Dt(i.CULL_FACE):Rt(i.CULL_FACE);let Y=E.side===In;F&&(Y=!Y),Q(Y),E.blending===Zr&&E.transparent===!1?q(Zs):q(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let Z=E.stencilWrite;a.setTest(Z),Z&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),St(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(E){C!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),C=E)}function yt(E){E!==Ld?(Rt(i.CULL_FACE),E!==U&&(E===nu?i.cullFace(i.BACK):E===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),U=E}function ht(E){E!==I&&(k&&i.lineWidth(E),I=E)}function St(E,F,Y){E?(Rt(i.POLYGON_OFFSET_FILL),(z!==F||V!==Y)&&(z=F,V=Y,o.getReversed()&&(F=-F,Y=-Y),i.polygonOffset(F,Y))):Dt(i.POLYGON_OFFSET_FILL)}function zt(E){E?Rt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function kt(E){E===void 0&&(E=i.TEXTURE0+O-1),W!==E&&(i.activeTexture(E),W=E)}function H(E,F,Y){Y===void 0&&(W===null?Y=i.TEXTURE0+O-1:Y=W);let Z=et[Y];Z===void 0&&(Z={type:void 0,texture:void 0},et[Y]=Z),(Z.type!==E||Z.texture!==F)&&(W!==Y&&(i.activeTexture(Y),W=Y),i.bindTexture(E,F||qt[E]),Z.type=E,Z.texture=F)}function fe(){let E=et[W];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(E){ae("WebGLState:",E)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(E){ae("WebGLState:",E)}}function Et(){try{i.texSubImage2D(...arguments)}catch(E){ae("WebGLState:",E)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(E){ae("WebGLState:",E)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(E){ae("WebGLState:",E)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(E){ae("WebGLState:",E)}}function D(){try{i.texStorage2D(...arguments)}catch(E){ae("WebGLState:",E)}}function A(){try{i.texStorage3D(...arguments)}catch(E){ae("WebGLState:",E)}}function K(){try{i.texImage2D(...arguments)}catch(E){ae("WebGLState:",E)}}function _t(){try{i.texImage3D(...arguments)}catch(E){ae("WebGLState:",E)}}function ct(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function It(E,F){f[E]!==F&&(i.pixelStorei(E,F),f[E]=F)}function Ut(E){nt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),nt.copy(E))}function ot(E){pt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),pt.copy(E))}function at(E,F){let Y=c.get(F);Y===void 0&&(Y=new WeakMap,c.set(F,Y));let Z=Y.get(E);Z===void 0&&(Z=i.getUniformBlockIndex(F,E.name),i.uniformBlockBinding(F,Z,Z),Y.set(E,Z))}function Lt(E,F,Y){let $=c.get(F).get(E);l[$]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,$,Y),l[$]=Y)}function G(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,et={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,b=null,y=null,S=new Xt(0,0,0),L=0,T=!1,C=null,U=null,I=null,z=null,V=null,nt.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Rt,disable:Dt,bindFramebuffer:xe,getBoundFramebuffer:Ht,drawBuffers:ne,useProgram:de,setBlending:q,setMaterial:lt,setFlipSided:Q,setCullFace:yt,setLineWidth:ht,setPolygonOffset:St,setScissorTest:zt,activeTexture:kt,bindTexture:H,unbindTexture:fe,compressedTexImage2D:te,compressedTexImage3D:ee,texImage2D:K,texImage3D:_t,pixelStorei:It,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:Lt,texStorage2D:D,texStorage3D:A,texSubImage2D:Et,texSubImage3D:Ae,compressedTexSubImage2D:$t,compressedTexSubImage3D:oe,scissor:Ut,viewport:ot,reset:G}}function yM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return m?new OffscreenCanvas(D,A):Ro("canvas")}function _(D,A,K){let _t=1,ct=oe(D);if((ct.width>K||ct.height>K)&&(_t=K/Math.max(ct.width,ct.height)),_t<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let It=Math.floor(_t*ct.width),Ut=Math.floor(_t*ct.height);u===void 0&&(u=g(It,Ut));let ot=A?g(It,Ut):u;return ot.width=It,ot.height=Ut,ot.getContext("2d").drawImage(D,0,0,It,Ut),re("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+It+"x"+Ut+")."),ot}else return"data"in D&&re("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function M(D){return D.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,A,K,_t,ct,It=!1){if(D!==null){if(i[D]!==void 0)return i[D];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ut;_t&&(Ut=t.get("EXT_texture_norm16"),Ut||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=A;if(A===i.RED&&(K===i.FLOAT&&(ot=i.R32F),K===i.HALF_FLOAT&&(ot=i.R16F),K===i.UNSIGNED_BYTE&&(ot=i.R8),K===i.UNSIGNED_SHORT&&Ut&&(ot=Ut.R16_EXT),K===i.SHORT&&Ut&&(ot=Ut.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.R8UI),K===i.UNSIGNED_SHORT&&(ot=i.R16UI),K===i.UNSIGNED_INT&&(ot=i.R32UI),K===i.BYTE&&(ot=i.R8I),K===i.SHORT&&(ot=i.R16I),K===i.INT&&(ot=i.R32I)),A===i.RG&&(K===i.FLOAT&&(ot=i.RG32F),K===i.HALF_FLOAT&&(ot=i.RG16F),K===i.UNSIGNED_BYTE&&(ot=i.RG8),K===i.UNSIGNED_SHORT&&Ut&&(ot=Ut.RG16_EXT),K===i.SHORT&&Ut&&(ot=Ut.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RG8UI),K===i.UNSIGNED_SHORT&&(ot=i.RG16UI),K===i.UNSIGNED_INT&&(ot=i.RG32UI),K===i.BYTE&&(ot=i.RG8I),K===i.SHORT&&(ot=i.RG16I),K===i.INT&&(ot=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),K===i.UNSIGNED_INT&&(ot=i.RGB32UI),K===i.BYTE&&(ot=i.RGB8I),K===i.SHORT&&(ot=i.RGB16I),K===i.INT&&(ot=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),K===i.UNSIGNED_INT&&(ot=i.RGBA32UI),K===i.BYTE&&(ot=i.RGBA8I),K===i.SHORT&&(ot=i.RGBA16I),K===i.INT&&(ot=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&Ut&&(ot=Ut.RGB16_EXT),K===i.SHORT&&Ut&&(ot=Ut.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),A===i.RGBA){let at=It?Ao:Se.getTransfer(ct);K===i.FLOAT&&(ot=i.RGBA32F),K===i.HALF_FLOAT&&(ot=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ot=at===Ie?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ut&&(ot=Ut.RGBA16_EXT),K===i.SHORT&&Ut&&(ot=Ut.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(D,A){let K;return D?A===null||A===Ei||A===Ks?K=i.DEPTH24_STENCIL8:A===En?K=i.DEPTH32F_STENCIL8:A===$r&&(K=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ei||A===Ks?K=i.DEPTH_COMPONENT24:A===En?K=i.DEPTH_COMPONENT32F:A===$r&&(K=i.DEPTH_COMPONENT16),K}function S(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function L(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),x.register(D,A,A)}function T(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function C(D){I(D.target)}function U(D){z(D.target)}function I(D){D.removeEventListener("dispose",C),T(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function z(D){D.removeEventListener("dispose",U),T(D),B(D)}function V(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):I(A))}p.clear(),f.clear()}function O(D){let A=n.get(D);if(A.__webglInit===void 0)return;let K=D.source,_t=d.get(K);if(_t){let ct=_t[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&k(D),Object.keys(_t).length===0&&d.delete(K)}n.remove(D)}function k(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let K=D.source,_t=d.get(K);delete _t[A.__cacheKey],o.memory.textures--}function B(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&I(K),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let It=0;It<A.__webglFramebuffer[ct].length;It++)i.deleteFramebuffer(A.__webglFramebuffer[ct][It]);else i.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[ct]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let _t=D.textures;for(let ct=0,It=_t.length;ct<It;ct++){let Ut=n.get(_t[ct]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(_t[ct])}n.remove(D)}let N=0;function W(){N=0}function et(){return N}function ut(D){N=D}function bt(){let D=N;return D>=s.maxTextures&&re("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function nt(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function pt(D,A){let K=n.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let _t=D.image;if(_t===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,D,A);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function Pt(D,A){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){q(K,D,A);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function qt(D,A){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){q(K,D,A);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function Rt(D,A){let K=n.get(D);if(D.version>0&&K.__version!==D.version){lt(K,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}let Dt={[Cr]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},xe={[Je]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[gu]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[np]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},Ht={[op]:i.NEVER,[wu]:i.ALWAYS,[ap]:i.LESS,[Su]:i.LEQUAL,[lp]:i.EQUAL,[Eu]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function ne(D,A){let K=A.magFilter,_t=A.minFilter;if(A.type===En&&A.format!==Ui&&A.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((K!==Je||_t!==Je&&_t!==$l)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Je,_t=_t!==Je&&_t!==en&&A.mipmaps.length>0?$l:Je),i.texParameteri(D,i.TEXTURE_WRAP_S,Dt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Dt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Dt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,xe[K]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,xe[_t]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==gu&&A.minFilter!==Js||A.type===En&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(D,A){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),L(A));let _t=A.source,ct=d.get(_t);ct===void 0&&(ct={},d.set(_t,ct));let It=nt(A);if(It!==D.__cacheKey){ct[It]===void 0&&(ct[It]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[It].usedTimes++;let Ut=ct[D.__cacheKey];Ut!==void 0&&(ct[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&k(A)),D.__cacheKey=It,D.__webglTexture=ct[It].texture}return K}function ft(D,A,K){return Math.floor(Math.floor(D/K)/A)}function Ct(D,A,K,_t){let It=D.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,_t,A.data);else{It.sort((G,E)=>G.start-E.start);let Ut=0;for(let G=1;G<It.length;G++){let E=It[Ut],F=It[G],Y=E.start+E.count,Z=ft(F.start,A.width,4),$=ft(E.start,A.width,4);F.start<=Y+1&&Z===$&&ft(F.start+F.count-1,A.width,4)===Z?E.count=Math.max(E.count,F.start+F.count-E.start):(++Ut,It[Ut]=F)}It.length=Ut+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let G=0,E=It.length;G<E;G++){let F=It[G],Y=Math.floor(F.start/4),Z=Math.ceil(F.count/4),$=Y%A.width,st=Math.floor(Y/A.width),wt=Z,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,st),e.texSubImage2D(i.TEXTURE_2D,0,$,st,wt,rt,K,_t,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function q(D,A,K){let _t=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=i.TEXTURE_3D);let ct=de(D,A),It=A.source;e.bindTexture(_t,D.__webglTexture,i.TEXTURE0+K);let Ut=n.get(It);if(It.version!==Ut.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let rt=Se.getPrimaries(Se.workingColorSpace),Yt=A.colorSpace===ts?null:Se.getPrimaries(A.colorSpace),Gt=A.colorSpace===ts||rt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=_(A.image,!1,s.maxTextureSize);at=$t(A,at);let Lt=r.convert(A.format,A.colorSpace),G=r.convert(A.type),E=b(A.internalFormat,Lt,G,A.normalized,A.colorSpace,A.isVideoTexture);ne(_t,A);let F,Y=A.mipmaps,Z=A.isVideoTexture!==!0,$=Ut.__version===void 0||ct===!0,st=It.dataReady,wt=S(A,at);if(A.isDepthTexture)E=y(A.format===Bi,A.type),$&&(Z?e.texStorage2D(i.TEXTURE_2D,1,E,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,E,at.width,at.height,0,Lt,G,null));else if(A.isDataTexture)if(Y.length>0){Z&&$&&e.texStorage2D(i.TEXTURE_2D,wt,E,Y[0].width,Y[0].height);for(let rt=0,Yt=Y.length;rt<Yt;rt++)F=Y[rt],Z?st&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,F.width,F.height,Lt,G,F.data):e.texImage2D(i.TEXTURE_2D,rt,E,F.width,F.height,0,Lt,G,F.data);A.generateMipmaps=!1}else Z?($&&e.texStorage2D(i.TEXTURE_2D,wt,E,at.width,at.height),st&&Ct(A,at,Lt,G)):e.texImage2D(i.TEXTURE_2D,0,E,at.width,at.height,0,Lt,G,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Z&&$&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,E,Y[0].width,Y[0].height,at.depth);for(let rt=0,Yt=Y.length;rt<Yt;rt++)if(F=Y[rt],A.format!==ri)if(Lt!==null)if(Z){if(st)if(A.layerUpdates.size>0){let Gt=Lu(F.width,F.height,A.format,A.type);for(let Tt of A.layerUpdates){let J=F.data.subarray(Tt*Gt/F.data.BYTES_PER_ELEMENT,(Tt+1)*Gt/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Tt,F.width,F.height,1,Lt,J)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,F.width,F.height,at.depth,Lt,F.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,E,F.width,F.height,at.depth,0,F.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,F.width,F.height,at.depth,Lt,G,F.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,E,F.width,F.height,at.depth,0,Lt,G,F.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Z&&$&&e.texStorage2D(i.TEXTURE_2D,wt,E,Y[0].width,Y[0].height);for(let rt=0,Yt=Y.length;rt<Yt;rt++)F=Y[rt],A.format!==ri?Lt!==null?Z?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,F.width,F.height,Lt,F.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,E,F.width,F.height,0,F.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?st&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,F.width,F.height,Lt,G,F.data):e.texImage2D(i.TEXTURE_2D,rt,E,F.width,F.height,0,Lt,G,F.data)}else if(A.isDataArrayTexture)if(Z){if($&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,E,at.width,at.height,at.depth),st)if(A.layerUpdates.size>0){let rt=Lu(at.width,at.height,A.format,A.type);for(let Yt of A.layerUpdates){let Gt=at.data.subarray(Yt*rt/at.data.BYTES_PER_ELEMENT,(Yt+1)*rt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,at.width,at.height,1,Lt,G,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Lt,G,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,at.width,at.height,at.depth,0,Lt,G,at.data);else if(A.isData3DTexture)Z?($&&e.texStorage3D(i.TEXTURE_3D,wt,E,at.width,at.height,at.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Lt,G,at.data)):e.texImage3D(i.TEXTURE_3D,0,E,at.width,at.height,at.depth,0,Lt,G,at.data);else if(A.isFramebufferTexture){if($)if(Z)e.texStorage2D(i.TEXTURE_2D,wt,E,at.width,at.height);else{let rt=at.width,Yt=at.height;for(let Gt=0;Gt<wt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,E,rt,Yt,0,Lt,G,null),rt>>=1,Yt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==rt){rt.appendChild(at),f.add(A),rt.onpaint=J=>{let At=J.changedElements;for(let me of f)At.includes(me.image)&&(me.needsUpdate=!0)},rt.requestPaint();return}let Yt;try{Yt=rt.getElementImageDefaultSize(at)}catch(J){if(J.name!=="InvalidStateError")throw J;rt.requestPaint();return}let Gt=Math.ceil(Yt.width),Tt=Math.ceil(Yt.height);if(Gt===0||Tt===0)return;($||D.__width!==Gt||D.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Gt,D.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Gt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Y.length>0){if(Z&&$){let rt=oe(Y[0]);e.texStorage2D(i.TEXTURE_2D,wt,E,rt.width,rt.height)}for(let rt=0,Yt=Y.length;rt<Yt;rt++)F=Y[rt],Z?st&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Lt,G,F):e.texImage2D(i.TEXTURE_2D,rt,E,Lt,G,F);A.generateMipmaps=!1}else if(Z){if($){let rt=oe(at);e.texStorage2D(i.TEXTURE_2D,wt,E,rt.width,rt.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,G,at)}else e.texImage2D(i.TEXTURE_2D,0,E,Lt,G,at);M(A)&&A.mipmapsAutoUpdate===!0&&v(_t),Ut.__version=It.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function lt(D,A,K){if(A.image.length!==6)return;let _t=de(D,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let It=n.get(ct);if(ct.version!==It.__version||_t===!0){e.activeTexture(i.TEXTURE0+K);let Ut=Se.getPrimaries(Se.workingColorSpace),ot=A.colorSpace===ts?null:Se.getPrimaries(A.colorSpace),at=A.colorSpace===ts||Ut===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Lt=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,E=[];for(let Tt=0;Tt<6;Tt++)!Lt&&!G?E[Tt]=_(A.image[Tt],!0,s.maxCubemapSize):E[Tt]=G?A.image[Tt].image:A.image[Tt],E[Tt]=$t(A,E[Tt]);let F=E[0],Y=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),$=b(A.internalFormat,Y,Z,A.normalized,A.colorSpace),st=A.isVideoTexture!==!0,wt=It.__version===void 0||_t===!0,rt=ct.dataReady,Yt=S(A,F);ne(i.TEXTURE_CUBE_MAP,A);let Gt;if(A.isDepthTexture){if($=y(A.format===Bi,A.type),wt)if(st)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$,F.width,F.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,$,F.width,F.height,0,Y,Z,null)}else if(Lt){st&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,$,F.width,F.height);for(let Tt=0;Tt<6;Tt++){Gt=E[Tt].mipmaps;for(let J=0;J<Gt.length;J++){let At=Gt[J];A.format!==ri?Y!==null?st?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J,0,0,At.width,At.height,Y,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J,$,At.width,At.height,0,At.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J,0,0,At.width,At.height,Y,Z,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J,$,At.width,At.height,0,Y,Z,At.data)}}}else{if(Gt=A.mipmaps,st&&wt){Gt.length>0&&Yt++;let Tt=oe(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,$,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(G){st?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,E[Tt].width,E[Tt].height,Y,Z,E[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,$,E[Tt].width,E[Tt].height,0,Y,Z,E[Tt].data);for(let J=0;J<Gt.length;J++){let me=Gt[J].image[Tt].image;st?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J+1,0,0,me.width,me.height,Y,Z,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J+1,$,me.width,me.height,0,Y,Z,me.data)}}else{st?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Y,Z,E[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,$,Y,Z,E[Tt]);for(let J=0;J<Gt.length;J++){let At=Gt[J];st?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J+1,0,0,Y,Z,At.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,J+1,$,Y,Z,At.image[Tt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),It.__version=ct.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Q(D,A,K,_t,ct,It){let Ut=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),at=b(K.internalFormat,Ut,ot,K.normalized,K.colorSpace),Lt=n.get(A),G=n.get(K);if(G.__renderTarget=A,!Lt.__hasExternalTextures){let E=Math.max(1,A.width>>It),F=Math.max(1,A.height>>It);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,It,at,E,F,A.depth,0,Ut,ot,null):e.texImage2D(ct,It,at,E,F,0,Ut,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ct,G.__webglTexture,0,ee(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ct,G.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(D,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let _t=A.depthTexture,ct=_t&&_t.isDepthTexture?_t.type:null,It=y(A.stencilBuffer,ct),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(A),It,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(A),It,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,It,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let _t=A.textures;for(let ct=0;ct<_t.length;ct++){let It=_t[ct],Ut=r.convert(It.format,It.colorSpace),ot=r.convert(It.type),at=b(It.internalFormat,Ut,ot,It.normalized,It.colorSpace);Et(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(A),at,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(D,A,K){let _t=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(A.depthTexture);ct.__renderTarget=A;let It=_t?A.depthTexture.image[0]:A.depthTexture.image;(!ct.__webglTexture||It.width!==A.width||It.height!==A.height)&&(It.width=A.width,It.height=A.height,A.depthTexture.needsUpdate=!0),_t?Rt(A.depthTexture,0):pt(A.depthTexture,0);let Ut=ct.__webglTexture,ot=ee(A),at=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Lt=A.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ui)Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,at,Ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,at,Ut,0);else if(A.depthTexture.format===Bi)Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,at,Ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,at,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(D){let A=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let _t=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",ct)};_t.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=_t}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)ht(A.__webglFramebuffer[_t],D,_t);else D.texture.mipmaps.length>0?ht(A.__webglFramebuffer[0],D,0):ht(A.__webglFramebuffer,D,0);else if(K){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=i.createRenderbuffer(),yt(A.__webglDepthbuffer[_t],D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,It)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),yt(A.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(D,A,K){let _t=n.get(D);A!==void 0&&Q(_t.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&St(D)}function kt(D){let A=D.texture,K=n.get(D),_t=n.get(A);D.addEventListener("dispose",U),L(D);let ct=D.textures,It=D.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=A.version,o.memory.textures++),It){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let at=0;at<A.mipmaps.length;at++)K.__webglFramebuffer[ot][at]=i.createFramebuffer()}else K.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)K.__webglFramebuffer[ot]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ot=0,at=ct.length;ot<at;ot++){let Lt=n.get(ct[ot]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Et(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<ct.length;ot++){let at=ct[ot];K.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let Lt=r.convert(at.format,at.colorSpace),G=r.convert(at.type),E=b(at.internalFormat,Lt,G,at.normalized,at.colorSpace,D.isXRRenderTarget===!0),F=ee(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,E,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),ne(i.TEXTURE_CUBE_MAP,A);for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Q(K.__webglFramebuffer[ot][at],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else Q(K.__webglFramebuffer[ot],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ot=0,at=ct.length;ot<at;ot++){let Lt=ct[ot],G=n.get(Lt),E=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(E=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,G.__webglTexture),ne(E,Lt),Q(K.__webglFramebuffer,D,Lt,i.COLOR_ATTACHMENT0+ot,E,0),M(Lt)&&v(E)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,_t.__webglTexture),ne(ot,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Q(K.__webglFramebuffer[at],D,A,i.COLOR_ATTACHMENT0,ot,at);else Q(K.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ot,0);M(A)?v(ot):A.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&St(D)}function H(D){let A=D.textures;for(let K=0,_t=A.length;K<_t;K++){let ct=A[K];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let It=w(D),Ut=n.get(ct).__webglTexture;e.bindTexture(It,Ut),v(It),e.unbindTexture()}}}let fe=[];function te(D){if(D.samples>0){if(Et(D)===!1){let A=D.textures,K=D.width,_t=D.height,ct=i.COLOR_BUFFER_BIT,It=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),ot=A.length>1;if(ot)for(let Lt=0;Lt<A.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<A.length;Lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let G=n.get(A[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,K,_t,0,0,K,_t,ct,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Lt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&fe.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Lt=0;Lt<A.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let G=n.get(A[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ee(D){return Math.min(s.maxSamples,D.samples)}function Et(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ae(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function $t(D,A){let K=D.colorSpace,_t=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==To&&K!==ts&&(Se.getTransfer(K)===Ie?(_t!==ri||ct!==Nn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",K)),A}function oe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=W,this.getTextureUnits=et,this.setTextureUnits=ut,this.setTexture2D=pt,this.setTexture2DArray=Pt,this.setTexture3D=qt,this.setTextureCube=Rt,this.rebindTextures=zt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Et,this.dispose=V}function _M(i,t){function e(n,s=ts){let r,o=Se.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===yu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===bu)return i.RGB;if(n===ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===ca||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c||n===Mc||n===vc||n===bc||n===Sc||n===Ec||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===ha||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:MM,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Gu,g={},_=e.getContextAttributes(),M=null,v=null,w=[],b=[],y=new dt,S=null,L=null,T=new pn;T.viewport=new Ee;let C=new pn;C.viewport=new Ee;let U=[T,C],I=new Yl,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let pt=w[nt];return pt===void 0&&(pt=new Nr,w[nt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(nt){let pt=w[nt];return pt===void 0&&(pt=new Nr,w[nt]=pt),pt.getGripSpace()},this.getHand=function(nt){let pt=w[nt];return pt===void 0&&(pt=new Nr,w[nt]=pt),pt.getHandSpace()};function O(nt){let pt=b.indexOf(nt.inputSource);if(pt===-1)return;let Pt=w[pt];Pt!==void 0&&(Pt.update(nt.inputSource,nt.frame,c||o),Pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let nt=0;nt<w.length;nt++){let pt=b[nt];pt!==null&&(b[nt]=null,w[nt].disconnect(pt))}z=null,V=null,m.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,v=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,qt=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=_.stencil?Bi:Ui,qt=_.stencil?Ks:Ei);let Dt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Gn(u.textureWidth,u.textureHeight,{format:ri,type:Nn,depthTexture:new ji(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(nt){for(let pt=0;pt<nt.removed.length;pt++){let Pt=nt.removed[pt],qt=b.indexOf(Pt);qt>=0&&(b[qt]=null,w[qt].disconnect(Pt))}for(let pt=0;pt<nt.added.length;pt++){let Pt=nt.added[pt],qt=b.indexOf(Pt);if(qt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=b.length){b.push(Pt),qt=Dt;break}else if(b[Dt]===null){b[Dt]=Pt,qt=Dt;break}if(qt===-1)break}let Rt=w[qt];Rt&&Rt.connect(Pt)}}function N(nt,pt){pt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(pt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let pt=nt.near,Pt=nt.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),I.near=C.near=T.near=pt,I.far=C.far=T.far=Pt,(z!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,V=I.far),I.layers.mask=nt.layers.mask|6,T.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let qt=nt.parent,Rt=I.cameras;N(I,qt);for(let Dt=0;Dt<Rt.length;Dt++)N(Rt[Dt],qt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),W(nt,I,qt)};function W(nt,pt,Pt){Pt===null?nt.matrix.copy(pt.matrixWorld):(nt.matrix.copy(Pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(pt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=vl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(nt){return g[nt]};let et=null;function ut(nt,pt){if(h=pt.getViewerPose(c||o),p=pt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let qt=!1;Pt.length!==I.cameras.length&&(I.cameras.length=0,qt=!0);for(let Ht=0;Ht<Pt.length;Ht++){let ne=Pt[Ht],de=null;if(d!==null)de=d.getViewport(ne);else{let Ct=f.getViewSubImage(u,ne);de=Ct.viewport,Ht===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(v))}let ft=U[Ht];ft===void 0&&(ft=new pn,ft.layers.enable(Ht),ft.viewport=new Ee,U[Ht]=ft),ft.matrix.fromArray(ne.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ne.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(de.x,de.y,de.width,de.height),Ht===0&&(I.matrix.copy(ft.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),qt===!0&&I.cameras.push(ft)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ht=f.getDepthInformation(Pt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Ht=0;Ht<Pt.length;Ht++){let ne=Pt[Ht].camera;if(ne){let de=g[ne];de||(de=new zo,g[ne]=de);let ft=f.getCameraImage(ne);de.sourceTexture=ft}}}}for(let Pt=0;Pt<w.length;Pt++){let qt=b[Pt],Rt=w[Pt];qt!==null&&Rt!==void 0&&Rt.update(qt,pt,c||o)}et&&et(nt,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let bt=new Yp;bt.setAnimationLoop(ut),this.setAnimationLoop=function(nt){et=nt},this.dispose=function(){}}},bM=new Zt,im=new ue;im.set(-1,0,0,0,1,0,0,0,1);function SM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(im),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function EM(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),v=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,y=v.length;b<y;b++){let S=v[b];if(Array.isArray(S))for(let L=0,T=S.length;L<T;L++)h(S[L],b,L,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,w){if(u(_,M,v,w)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let T=y[L],C=x(T,!0);f(T,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function u(_,M,v,w){let b=_.value,y=M+"_"+v;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],L=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(L=!0);return L}return d(b,w,y)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,w=16;for(let y=0,S=M.length;y<S;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,C=L.length;T<C;T++){let U=L[T],I=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(M[y])||Array.isArray(U.value),V=v;for(let k=0,B=I.length;k<B;k++){let N=I[k],W=x(N,z),et=v%w,ut=et%W.boundary,bt=et+ut;v+=ut,bt!==0&&w-bt<W.storage&&(v+=w-bt),k===0&&(V=v),v+=W.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((v-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let b=v%w;return b>0&&(v+=w-b),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):re("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function TM(){return zi===null&&(zi=new vi(wM,16,16,Ss,wi),zi.name="DFG_LUT",zi.minFilter=en,zi.magFilter=en,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var kc=class{constructor(t={}){let{canvas:e=up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([nc,ec,tc]),g=new Set([Nn,Ei,$r,Ks,Kl,jl]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,y=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,U=null,I=null,z=null,V=null;this._outputColorSpace=Ze;let O=0,k=0,B=null,N=-1,W=null,et=new Ee,ut=new Ee,bt=null,nt=new Xt(0),pt=0,Pt=e.width,qt=e.height,Rt=1,Dt=null,xe=null,Ht=new Ee(0,0,Pt,qt),ne=new Ee(0,0,Pt,qt),de=!1,ft=new ii,Ct=new wl,q=!1,lt=!1,Q=new Zt,yt=new P,ht=new Ee,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function kt(){return B===null?Rt:1}let H=n;function fe(R,X){return e.getContext(R,X)}let te,ee,Et,Ae,$t,oe,D,A,K,_t,ct,It,Ut,ot,at,Lt,G,E,F,Y,Z,$,st;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),H===null){let X="webgl2";if(H=fe(X,R),H===null)throw fe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(R){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ae("WebGLRenderer: "+R.message),R}function wt(){te=new Oy(H),te.init(),Z=new _M(H,te),ee=new Ty(H,te,t,Z),Et=new xM(H,te),ee.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),I=H.createFramebuffer(),z=H.createFramebuffer(),V=H.createFramebuffer(),Ae=new ky(H),$t=new iM,oe=new yM(H,te,Et,$t,ee,Z,Ae),D=new Fy(T),A=new zg(H),$=new Ey(H,A),K=new By(H,A,Ae,$),_t=new Gy(H,K,A,$,Ae),E=new Hy(H,ee,oe),at=new Ay($t),ct=new nM(T,D,te,ee,$,at),It=new SM(T,$t),Ut=new rM,ot=new uM(te),G=new Sy(T,D,Et,_t,p,l),Lt=new gM(T,_t,ee),st=new EM(H,Ae,ee,Et),F=new wy(H,te,Ae),Y=new zy(H,te,Ae),Ae.programs=ct.programs,T.capabilities=ee,T.extensions=te,T.properties=$t,T.renderLists=Ut,T.shadowMap=Lt,T.state=Et,T.info=Ae}x!==Nn&&(L=new Wy(x,e.width,e.height,a,s,r));let rt=new Vu(T,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(R){R===void 0||R===Rt||(Rt=R,this.setSize(Pt,qt,!1))},this.getSize=function(R){return R.set(Pt,qt)},this.setSize=function(R,X,it=!0){if(rt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=R,qt=X,e.width=Math.floor(R*Rt),e.height=Math.floor(X*Rt),it===!0&&(e.style.width=R+"px",e.style.height=X+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Pt*Rt,qt*Rt).floor()},this.setDrawingBufferSize=function(R,X,it){Pt=R,qt=X,Rt=it,e.width=Math.floor(R*it),e.height=Math.floor(X*it),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===Nn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,X,it,j){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,X,it,j),Et.viewport(et.copy(Ht).multiplyScalar(kt()).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,X,it,j){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,X,it,j),Et.scissor(ut.copy(ne).multiplyScalar(kt()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Et.setScissorTest(de=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){xe=R},this.getClearColor=function(R){return R.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,it=!0){let j=0;if(R){let tt=!1;if(B!==null){let Ft=B.texture.format;tt=m.has(Ft)}if(tt){let Ft=B.texture.type,Jt=g.has(Ft),Ot=G.getClearColor(),Wt=G.getClearAlpha(),se=Ot.r,he=Ot.g,be=Ot.b;Jt?(_[0]=se,_[1]=he,_[2]=be,_[3]=Wt,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=se,M[1]=he,M[2]=be,M[3]=Wt,H.clearBufferiv(H.COLOR,0,M))}else j|=H.COLOR_BUFFER_BIT}X&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),G.dispose(),Ut.dispose(),ot.dispose(),oe.dispose(),$t.dispose(),D.dispose(),_t.dispose(),K.dispose(),$.dispose(),st.dispose(),ct.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Qn),rt.removeEventListener("sessionend",lr),ti.stop()};function Yt(R){R.preventDefault(),Co("WebGLRenderer: Context Lost."),C=!0}function Gt(){Co("WebGLRenderer: Context Restored."),C=!1;let R=Ae.autoReset,X=Lt.enabled,it=Lt.autoUpdate,j=Lt.needsUpdate,tt=Lt.type;wt(),Ae.autoReset=R,Lt.enabled=X,Lt.autoUpdate=it,Lt.needsUpdate=j,Lt.type=tt}function Tt(R){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let X=R.target;X.removeEventListener("dispose",J),At(X)}function At(R){me(R),$t.remove(R)}function me(R){let X=$t.get(R).programs;X!==void 0&&(X.forEach(function(it){ct.releaseProgram(it)}),(R.isShaderMaterial||R.isNodeMaterial)&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,it,j,tt,Ft){X===null&&(X=St);let Jt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ot=_0(R,X,it,j,tt);Et.setMaterial(j,Jt);let Wt=it.index,se=1;if(j.wireframe===!0){if(Wt=K.getWireframeAttribute(it),Wt===void 0)return;se=2}let he=it.drawRange,be=it.attributes.position,jt=he.start*se,Me=(he.start+he.count)*se;Ft!==null&&(jt=Math.max(jt,Ft.start*se),Me=Math.min(Me,(Ft.start+Ft.count)*se)),Wt!==null?(jt=Math.max(jt,0),Me=Math.min(Me,Wt.count)):be!=null&&(jt=Math.max(jt,0),Me=Math.min(Me,be.count));let Ke=Me-jt;if(Ke<0||Ke===1/0)return;$.setup(tt,j,Ot,it,Wt);let ke,Oe=F;if(Wt!==null&&(ke=A.get(Wt),Oe=Y,Oe.setIndex(ke)),tt.isMesh)j.wireframe===!0?(Et.setLineWidth(j.wireframeLinewidth*kt()),Oe.setMode(H.LINES)):Oe.setMode(H.TRIANGLES);else if(tt.isLine){let Mn=j.linewidth;Mn===void 0&&(Mn=1),Et.setLineWidth(Mn*kt()),tt.isLineSegments?Oe.setMode(H.LINES):tt.isLineLoop?Oe.setMode(H.LINE_LOOP):Oe.setMode(H.LINE_STRIP)}else tt.isPoints?Oe.setMode(H.POINTS):tt.isSprite&&Oe.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Oe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Mn=tt._multiDrawStarts,Kt=tt._multiDrawCounts,Tn=tt._multiDrawCount,Pe=Wt?A.get(Wt).bytesPerElement:1,Us=$t.get(j).currentProgram.getUniforms();for(let vn=0;vn<Tn;vn++)Us.setValue(H,"_gl_DrawID",vn),Oe.render(Mn[vn]/Pe,Kt[vn])}else if(tt.isInstancedMesh)Oe.renderInstances(jt,Ke,tt.count);else if(it.isInstancedBufferGeometry){let Mn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Kt=Math.min(it.instanceCount,Mn);Oe.renderInstances(jt,Ke,Kt)}else Oe.render(jt,Ke)};function fn(R,X,it,j){U!==null&&R.isNodeMaterial&&U.setObject(j,R),q===!0&&at.setState(R,it,!1),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,lo(R,X,j),R.side=vs,R.needsUpdate=!0,lo(R,X,j),R.side=mn):lo(R,X,j)}this.compile=function(R,X,it=null){it===null&&(it=R),U!==null&&U.renderStart(R,X,it),b=ot.get(it),b.init(X),S.push(b),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),R!==it&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),lt=this.localClippingEnabled,q=at.init(this.clippingPlanes,lt),q===!0&&at.setGlobalState(this.clippingPlanes,X),U!==null&&Lt.render(b.state.shadowsArray,it,X);let j=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ft=tt.material;if(Ft)if(Array.isArray(Ft))for(let Jt=0;Jt<Ft.length;Jt++){let Ot=Ft[Jt];fn(Ot,it,X,tt),j.add(Ot)}else fn(Ft,it,X,tt),j.add(Ft)}),b=S.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(R,X,it=null){let j=this.compile(R,X,it);return new Promise(tt=>{function Ft(){if(j.forEach(function(Jt){let Wt=$t.get(Jt).currentProgram;(Wt===void 0||Wt.isReady())&&j.delete(Jt)}),j.size===0){tt(R);return}setTimeout(Ft,10)}te.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let _n=null;function Qe(R){_n&&_n(R)}function Qn(){ti.stop()}function lr(){ti.start()}let ti=new Yp;ti.setAnimationLoop(Qe),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(R){_n=R,rt.setAnimationLoop(R),R===null?ti.stop():ti.start()},rt.addEventListener("sessionstart",Qn),rt.addEventListener("sessionend",lr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(R,X);let it=rt.enabled===!0&&rt.isPresenting===!0,j=L!==null&&(B===null||it)&&L.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(X),X=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,X,B),b=ot.get(R,S.length),b.init(X),b.state.textureUnits=oe.getTextureUnits(),S.push(b),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ct.setFromArrayCamera(X):ft.setFromProjectionMatrix(Q,ni,X.reversedDepth),lt=this.localClippingEnabled,q=at.init(this.clippingPlanes,lt),w=Ut.get(R,y.length),w.init(),y.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Jt=T.xr.getDepthSensingMesh();Jt!==null&&zn(Jt,X,-1/0,T.sortObjects)}zn(R,X,0,T.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(Dt,xe),zt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,zt&&G.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),q===!0&&at.beginShadows();let tt=b.state.shadowsArray;if(Lt.render(tt,R,X),q===!0&&at.endShadows(),(j&&L.hasRenderPass())===!1){let Jt=w.opaque,Ot=w.transmissive;if(b.setupLights(),X.isArrayCamera){let Wt=X.cameras;if(Ot.length>0)for(let se=0,he=Wt.length;se<he;se++){let be=Wt[se];Df(Jt,Ot,R,be)}zt&&G.render(R);for(let se=0,he=Wt.length;se<he;se++){let be=Wt[se];ao(w,R,be,be.viewport)}}else Ot.length>0&&Df(Jt,Ot,R,X),zt&&G.render(R),ao(w,R,X)}B!==null&&k===0&&(oe.updateMultisampleRenderTarget(B),oe.updateRenderTargetMipmap(B)),j&&L.end(T),R.isScene===!0&&R.onAfterRender(T,R,X),$.resetDefaultState(),N=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],oe.setTextureUnits(b.state.textureUnits),q===!0&&at.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function zn(R,X,it,j){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Jt=X.isArrayCamera?Ct:ft;if(!R.frustumCulled||R.intersectsFrustum(Jt)){j&&ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);let Ot=_t.update(R),Wt=R.material;Wt.visible&&w.push(R,Ot,Wt,it,ht.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Jt=X.isArrayCamera?Ct:ft;if(!R.frustumCulled||R.intersectsFrustum(Jt)){let Ot=_t.update(R),Wt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ht.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),ht.copy(Ot.boundingSphere.center)),ht.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Wt)){let se=Ot.groups;for(let he=0,be=se.length;he<be;he++){let jt=se[he],Me=Wt[jt.materialIndex];Me&&Me.visible&&w.push(R,Ot,Me,it,ht.z,jt,X)}}else Wt.visible&&w.push(R,Ot,Wt,it,ht.z,null,X)}}}let Ft=R.children;for(let Jt=0,Ot=Ft.length;Jt<Ot;Jt++)zn(Ft[Jt],X,it,j)}function ao(R,X,it,j){let{opaque:tt,transmissive:Ft,transparent:Jt}=R;b.setupLightsView(it),q===!0&&at.setGlobalState(T.clippingPlanes,it),j&&Et.viewport(et.copy(j)),tt.length>0&&Ra(tt,X,it),Ft.length>0&&Ra(Ft,X,it),Jt.length>0&&Ra(Jt,X,it),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Df(R,X,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let jt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Gn(1,1,{generateMipmaps:!0,type:jt?wi:Nn,minFilter:Js,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Ft=b.state.transmissionRenderTarget[j.id],Jt=j.viewport||et;Ft.setSize(Jt.z*T.transmissionResolutionScale,Jt.w*T.transmissionResolutionScale);let Ot=T.getRenderTarget(),Wt=T.getActiveCubeFace(),se=T.getActiveMipmapLevel();T.setRenderTarget(Ft),T.getClearColor(nt),pt=T.getClearAlpha(),pt<1&&T.setClearColor(16777215,.5),T.clear(),zt&&G.render(it);let he=T.toneMapping;T.toneMapping=Oi;let be=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),q===!0&&at.setGlobalState(T.clippingPlanes,j),Ra(R,it,j),oe.updateMultisampleRenderTarget(Ft),oe.updateRenderTargetMipmap(Ft),te.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Me=0,Ke=X.length;Me<Ke;Me++){let ke=X[Me],{object:Oe,geometry:Mn,material:Kt,group:Tn}=ke;if(Kt.side===mn&&Oe.layers.test(j.layers)){let Pe=Kt.side;Kt.side=In,Kt.needsUpdate=!0,Nf(Oe,it,j,Mn,Kt,Tn),Kt.side=Pe,Kt.needsUpdate=!0,jt=!0}}jt===!0&&(oe.updateMultisampleRenderTarget(Ft),oe.updateRenderTargetMipmap(Ft))}T.setRenderTarget(Ot,Wt,se),T.setClearColor(nt,pt),be!==void 0&&(j.viewport=be),T.toneMapping=he}function Ra(R,X,it){let j=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Ft=R.length;tt<Ft;tt++){let Jt=R[tt],{object:Ot,geometry:Wt,group:se}=Jt,he=Jt.material;he.allowOverride===!0&&j!==null&&(he=j),Ot.layers.test(it.layers)&&Nf(Ot,X,it,Wt,he,se)}}function Nf(R,X,it,j,tt,Ft){U!==null&&tt.isNodeMaterial&&U.setObject(R,tt),R.onBeforeRender(T,X,it,j,tt,Ft),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(T,X,it,j,R,Ft),tt.transparent===!0&&tt.side===mn&&tt.forceSinglePass===!1?(tt.side=In,tt.needsUpdate=!0,T.renderBufferDirect(it,X,j,tt,R,Ft),tt.side=vs,tt.needsUpdate=!0,T.renderBufferDirect(it,X,j,tt,R,Ft),tt.side=mn):T.renderBufferDirect(it,X,j,tt,R,Ft),R.onAfterRender(T,X,it,j,tt,Ft)}function Uf(R){let X=0;for(let it of R)it.texture!==null&&X++;return X}function lo(R,X,it){X.isScene!==!0&&(X=St);let j=$t.get(R),tt=b.state.lights,Ft=b.state.shadowsArray,Jt=tt.state.version,Ot=ct.getParameters(R,tt.state,Ft,X,it,b.state.lightProbeGridArray),Wt=ct.getProgramCacheKey(Ot),se=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=D.get(R.envMap||j.environment,he),j.envMapRotation=j.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",J),se=new Map,j.programs=se,j.programVariants=new Map);let be=se.get(Wt);if(be!==void 0){if(j.currentProgram===be&&j.lightsStateVersion===Jt)return Of(R,Ot),be}else Ot.uniforms=ct.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,it,Ot),R.onBeforeCompile(Ot,T),be=ct.acquireProgram(Ot,Wt),se.set(Wt,be),j.uniforms=Ot.uniforms;let jt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(jt.clippingPlanes=at.uniform),Of(R,Ot),j.needsLights=v0(R),j.lightsStateVersion=Jt,j.needsLights&&(jt.ambientLightColor.value=tt.state.ambient,jt.sunLights.value=tt.state.sun,jt.sunLightShadows.value=tt.state.sunShadow,jt.directionalLights.value=tt.state.directional,jt.directionalLightShadows.value=tt.state.directionalShadow,jt.spotLights.value=tt.state.spot,jt.spotLightShadows.value=tt.state.spotShadow,jt.rectAreaLights.value=tt.state.rectArea,jt.ltc_1.value=tt.state.rectAreaLTC1,jt.ltc_2.value=tt.state.rectAreaLTC2,jt.pointLights.value=tt.state.point,jt.pointLightShadows.value=tt.state.pointShadow,jt.hemisphereLights.value=tt.state.hemi,jt.sunShadowMatrix.value=tt.state.sunShadowMatrix,jt.sunShadowCascade.value=tt.state.sunShadowCascade,jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,jt.spotLightMatrix.value=tt.state.spotLightMatrix,jt.spotLightMap.value=tt.state.spotLightMap,jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Uf(b.state.lightProbeGridArray),j.currentProgram=be,j.uniformsList=null,be}function y0(R,X,it,j,tt){let Ft=$t.get(R),Jt=Ft.currentProgram.id+","+j+","+tt,Ot=Ft.programVariants.get(Jt);return Ot===void 0?(Ot=lo(R,X,it),Ft.programVariants.set(Jt,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=j,Ft.toneMapping=tt),Ot}function Ff(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Of(R,X){let it=$t.get(R);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function _0(R,X,it,j,tt){X.isScene!==!0&&(X=St),oe.resetTextureUnits();let Ft=X.fog,Jt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Ot=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Se.workingColorSpace,Wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,se=D.get(j.envMap||Jt,Wt),he=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,be=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),jt=!!it.morphAttributes.position,Me=!!it.morphAttributes.normal,Ke=!!it.morphAttributes.color,ke=Oi;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ke=T.toneMapping);let Oe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Mn=Oe!==void 0?Oe.length:0,Kt=$t.get(j),Tn=b.state.lights;if(q===!0&&(lt===!0||R!==W)){let Ve=R===W&&j.id===N;at.setState(j,R,Ve)}let Pe=!1,Us=!1;j.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Tn.state.version||tt.isBatchedMesh&&Kt.batching===!1||!tt.isBatchedMesh&&Kt.batching===!0||tt.isBatchedMesh&&Kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Kt.instancing===!1||!tt.isInstancedMesh&&Kt.instancing===!0||tt.isSkinnedMesh&&Kt.skinning===!1||!tt.isSkinnedMesh&&Kt.skinning===!0||tt.isInstancedMesh&&Kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Kt.instancingMorph===!1&&tt.morphTexture!==null||Kt.envMap!==se||j.fog===!0&&Kt.fog!==Ft||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==at.numPlanes||Kt.numIntersection!==at.numIntersection)||Kt.vertexAlphas!==he||Kt.vertexTangents!==be||Kt.morphTargets!==jt||Kt.morphNormals!==Me||Kt.morphColors!==Ke||Kt.morphTargetsCount!==Mn||Kt.numLightProbeGrids!==Uf(b.state.lightProbeGridArray)?Pe=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==ke)&&(Us=!0):(Pe=!0,Kt.__version=j.version);let vn=Kt.currentProgram;(Pe===!0||Us===!0)&&(vn=Us===!0?y0(j,X,tt,Ot,ke):lo(j,X,tt),U&&j.isNodeMaterial&&U.onUpdateProgram(j,vn,Kt));let Ca=!1,us=!1,Fs=!1,Re=vn.getUniforms(),dn=Kt.uniforms;if(Et.useProgram(vn.program)&&(Ca=!0,us=!0,Fs=!0),j.id!==N&&(N=j.id,us=!0),Ca||W!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Re.setValue(H,"projectionMatrix",R.projectionMatrix),Re.setValue(H,"viewMatrix",R.matrixWorldInverse);let on=Re.map.cameraPosition;on!==void 0&&on.setValue(H,yt.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Re.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Re.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,us=!0,Fs=!0)}if(Kt.needsLights&&(Tn.state.sunShadowMap.length>0&&Re.setValue(H,"sunShadowMap",Tn.state.sunShadowMap,oe),Tn.state.directionalShadowMap.length>0&&Re.setValue(H,"directionalShadowMap",Tn.state.directionalShadowMap,oe),Tn.state.spotShadowMap.length>0&&Re.setValue(H,"spotShadowMap",Tn.state.spotShadowMap,oe),Tn.state.pointShadowMap.length>0&&Re.setValue(H,"pointShadowMap",Tn.state.pointShadowMap,oe)),tt.isSkinnedMesh){Re.setOptional(H,tt,"bindMatrix"),Re.setOptional(H,tt,"bindMatrixInverse");let Ve=tt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Re.setValue(H,"boneTexture",Ve.boneTexture,oe))}tt.isBatchedMesh&&(Re.setOptional(H,tt,"batchingTexture"),Re.setValue(H,"batchingTexture",tt._matricesTexture,oe),Re.setOptional(H,tt,"batchingIdTexture"),Re.setValue(H,"batchingIdTexture",tt._indirectTexture,oe),Re.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Re.setValue(H,"batchingColorTexture",tt._colorsTexture,oe));let mi=it.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&E.update(tt,it,vn),(us||Kt.receiveShadow!==tt.receiveShadow)&&(Kt.receiveShadow=tt.receiveShadow,Re.setValue(H,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(dn.envMapIntensity.value=X.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=TM()),us){if(Re.setValue(H,"toneMappingExposure",T.toneMappingExposure),Kt.needsLights&&M0(dn,Fs),Ft&&j.fog===!0&&It.refreshFogUniforms(dn,Ft),It.refreshMaterialUniforms(dn,j,Rt,qt,b.state.transmissionRenderTarget[R.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ve=v,on=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(Ve.textures[on]=Ci.texture,Ve.min[on]=Ci.boundingBox.min,Ve.max[on]=Ci.boundingBox.max,Ve.resolution[on]=Ci.resolution,Ve.intensity[on]=Ci.intensity,on++);for(let Ci in Ve)Ve[Ci].length=on;dn.probesSH.value=Ve.textures,dn.probesMin.value=Ve.min,dn.probesMax.value=Ve.max,dn.probesResolution.value=Ve.resolution,dn.probesIntensity.value=Ve.intensity}Jr.upload(H,Ff(Kt),dn,oe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Jr.upload(H,Ff(Kt),dn,oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Re.setValue(H,"center",tt.center),Re.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Re.setValue(H,"normalMatrix",tt.normalMatrix),Re.setValue(H,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Ve=j.uniformsGroups;for(let on=0,Ci=Ve.length;on<Ci;on++){let zf=Ve[on];st.update(zf,vn),st.bind(zf,vn)}}return vn}function M0(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function v0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,X,it){let j=$t.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$t.get(R.texture).__webglTexture=X,$t.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let it=$t.get(R);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,it=0){B=R,O=X,k=it;let j=null,tt=!1,Ft=!1;if(R){let Ot=$t.get(R);if(Ot.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,Ot.__webglFramebuffer),et.copy(R.viewport),ut.copy(R.scissor),bt=R.scissorTest,Et.viewport(et),Et.scissor(ut),Et.setScissorTest(bt),N=-1;return}else if(Ot.__webglFramebuffer===void 0)oe.setupRenderTarget(R);else if(Ot.__hasExternalTextures)oe.rebindTextures(R,$t.get(R.texture).__webglTexture,$t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(Ot.__boundDepthTexture!==he){if(he!==null&&$t.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ft=!0);let se=$t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[X])?j=se[X][it]:j=se[X],tt=!0):R.samples>0&&oe.useMultisampledRTT(R)===!1?j=$t.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?j=se[it]:j=se,et.copy(R.viewport),ut.copy(R.scissor),bt=R.scissorTest}else et.copy(Ht).multiplyScalar(Rt).round(),ut.copy(ne).multiplyScalar(Rt).round(),bt=de;if(it!==0&&(j=I),Et.bindFramebuffer(H.FRAMEBUFFER,j)&&Et.drawBuffers(R,j),Et.viewport(et),Et.scissor(ut),Et.setScissorTest(bt),tt){let Ot=$t.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,it)}else if(Ft){let Ot=X;for(let Wt=0;Wt<R.textures.length;Wt++){let se=$t.get(R.textures[Wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Wt,se.__webglTexture,it,Ot)}}else if(R!==null&&it!==0){let Ot=$t.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ot.__webglTexture,it)}N=-1};function Bf(R){let X=$t.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=ee.textureFormatReadable(R.format),X.__typeReadable=ee.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,it,j,tt,Ft,Jt,Ot=0){if(!(R&&R.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(Wt=Wt[Jt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let se=Et.getBoundFramebuffer(H.READ_FRAMEBUFFER);Et.bindFramebuffer(H.READ_FRAMEBUFFER,Wt);try{let he=R.textures[Ot],be=he.format,jt=he.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot);let Me=Bf(he);if(Me.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-j&&it>=0&&it<=R.height-tt&&H.readPixels(X,it,j,tt,Z.convert(be),Z.convert(jt),Ft)}finally{Et.bindFramebuffer(H.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(R,X,it,j,tt,Ft,Jt,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(Wt=Wt[Jt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(X>=0&&X<=R.width-j&&it>=0&&it<=R.height-tt){let se=Et.getBoundFramebuffer(H.READ_FRAMEBUFFER);Et.bindFramebuffer(H.READ_FRAMEBUFFER,Wt);let he=R.textures[Ot],be=he.format,jt=he.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot);let Me=Bf(he);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ke),H.bufferData(H.PIXEL_PACK_BUFFER,Ft.byteLength,H.STREAM_READ),H.readPixels(X,it,j,tt,Z.convert(be),Z.convert(jt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(H.READ_FRAMEBUFFER,se);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await dp(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ke),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ft),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ke),H.deleteSync(ke),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,it=0){let j=Math.pow(2,-it),tt=Math.floor(R.image.width*j),Ft=Math.floor(R.image.height*j),Jt=X!==null?X.x:0,Ot=X!==null?X.y:0;oe.setTexture2D(R,0),Et.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,it,0,0,Jt,Ot,tt,Ft),Et.unbindTexture()},this.copyTextureToTexture=function(R,X,it=null,j=null,tt=0,Ft=0){let Jt,Ot,Wt,se,he,be,jt,Me,Ke,ke=R.isCompressedTexture?R.mipmaps[Ft]:R.image;if(it!==null)Jt=it.max.x-it.min.x,Ot=it.max.y-it.min.y,Wt=it.isBox3?it.max.z-it.min.z:1,se=it.min.x,he=it.min.y,be=it.isBox3?it.min.z:0;else{let Re=Math.pow(2,-tt);Jt=Math.floor(R.width*Re),Ot=Math.floor(R.height*Re),R.isDataArrayTexture?Wt=ke.depth:R.isData3DTexture?Wt=Math.floor(ke.depth*Re):Wt=1,se=0,he=0,be=0}j!==null?(jt=j.x,Me=j.y,Ke=j.z):(jt=0,Me=0,Ke=0);let Oe=Z.convert(X.format),Mn=Z.convert(X.type),Kt;X.isData3DTexture?(oe.setTexture3D(X,0),Kt=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(oe.setTexture2DArray(X,0),Kt=H.TEXTURE_2D_ARRAY):(oe.setTexture2D(X,0),Kt=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Tn=Et.getParameter(H.UNPACK_ROW_LENGTH),Pe=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),Us=Et.getParameter(H.UNPACK_SKIP_PIXELS),vn=Et.getParameter(H.UNPACK_SKIP_ROWS),Ca=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,se),Et.pixelStorei(H.UNPACK_SKIP_ROWS,he),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,be);let us=R.isDataArrayTexture||R.isData3DTexture,Fs=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Re=$t.get(R),dn=$t.get(X),mi=$t.get(Re.__renderTarget),Ve=$t.get(dn.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,mi.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let on=0;on<Wt;on++)us&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(R).__webglTexture,tt,be+on),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(X).__webglTexture,Ft,Ke+on)),H.blitFramebuffer(se,he,se+Jt,he+Ot,jt,Me,jt+Jt,Me+Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||$t.has(R)){let Re=$t.get(R),dn=$t.get(X);Et.bindFramebuffer(H.READ_FRAMEBUFFER,z),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let mi=0;mi<Wt;mi++)us?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Re.__webglTexture,tt,be+mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,tt),Fs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,Ft,Ke+mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,Ft),tt!==0?H.blitFramebuffer(se,he,se+Jt,he+Ot,jt,Me,jt+Jt,Me+Ot,H.COLOR_BUFFER_BIT,H.NEAREST):Fs?H.copyTexSubImage3D(Kt,Ft,jt,Me,Ke+mi,se,he,Jt,Ot):H.copyTexSubImage2D(Kt,Ft,jt,Me,se,he,Jt,Ot);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Kt,Ft,jt,Me,Ke,Jt,Ot,Wt,Oe,Mn,ke.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Kt,Ft,jt,Me,Ke,ke.width,ke.height,Wt,Oe,ke.data):H.texSubImage3D(Kt,Ft,jt,Me,Ke,Jt,Ot,Wt,Oe,Mn,ke):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ft,jt,Me,Jt,Ot,Oe,Mn,ke.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ft,jt,Me,ke.width,ke.height,Oe,ke.data):H.texSubImage2D(H.TEXTURE_2D,Ft,jt,Me,Jt,Ot,Oe,Mn,ke);Et.pixelStorei(H.UNPACK_ROW_LENGTH,Tn),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Us),Et.pixelStorei(H.UNPACK_SKIP_ROWS,vn),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,Ca),Ft===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Kt),Et.unbindTexture()},this.initRenderTarget=function(R){$t.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){O=0,k=0,B=null,Et.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Ue={left:-1100,right:3320,top:-800,bottom:2350},Qr={left:-1100,right:2e3,top:-800,bottom:1400},Ln={left:348,right:350,top:680,bottom:590},AM=38,Vc=28,Fe=14;var xn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},rm=["squirrel","duck","rabbit","cat","corgi"],ws=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],ze={x:226,y:322,rx:101,ry:73},qe={x:-620,y:420,rx:190,ry:118},RM=[ze,qe],Xe={x:305,y:156,doorY:218};var om=1250;var tr={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var Wu=(i,t)=>Math.hypot((t.x-i.x)/i.rx,(t.y-i.y)/i.ry),CM=i=>Wu(ze,i)<=Wu(qe,i)?ze:qe;function Xu(i){if(!PM(i)){let s=CM(i),r=s===qe?.68:.42;return{x:s.x+(i.x-s.x)*r,y:s.y+(i.y-s.y)*r}}let{x:t,y:e}=i,n=Math.hypot(t-Te.x,e-Te.y)||1;return i.ride==="boat"?{x:t+(i.facing||1)*78,y:e+34,sea:!0}:qu(i)?e>rn.bottom-60?{x:t,y:e+95,sea:!0}:{x:rn.x+(t<rn.x?-115:115),y:e+12,sea:!0}:n<=Te.r?{x:Te.x+(t-Te.x)/n*(Te.r+65),y:Te.y+(e-Te.y)/n*(Te.r+65),sea:!0}:{x:t,y:ns(t)+68,sea:!0}}var PM=i=>i.y>1600&&(i.ride==="boat"||!ss(i)&&(qu(i)?i.y>ns(i.x)+20:i.y<ns(i.x)&&ns(i.x)-i.y<95||Math.hypot(i.x-Te.x,i.y-Te.y)>Te.r-60&&Math.hypot(i.x-Te.x,i.y-Te.y)<=Te.r));var IM=(i,t,[e,n],[s,r])=>{let o=s-e,a=r-n,l=Math.min(1,Math.max(0,((i-e)*o+(t-n)*a)/(o*o+a*a)));return Math.sqrt((i-e-o*l)**2+(t-n-a*l)**2)},LM=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],DM=i=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,n],s)=>{let[r,o]=t[s];return[[r*.75+e*.25,o*.75+n*.25],[r*.25+e*.75,o*.25+n*.75]]}),t.at(-1)],i),NM=LM.map(DM),UM=NM.map(i=>({steps:i.slice(1).map((t,e)=>[i[e],t]),left:Math.min(...i.map(([t])=>t)),right:Math.max(...i.map(([t])=>t)),top:Math.min(...i.map(([,t])=>t)),bottom:Math.max(...i.map(([,t])=>t))}));function Es(i,t,e=1/0){let n=e;for(let{steps:s,left:r,right:o,top:a,bottom:l}of UM)if(!(Math.max(r-i,i-o,a-t,t-l)>=n))for(let[c,h]of s)n=Math.min(n,IM(i,t,c,h));return n}var oi=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([i,t])=>({x:i,y:t})),Yc=(i,t)=>({x:oi[i].x+(t%3-1)*62,y:oi[i].y+(t<3?-31:31)}),Hi={x:860,y:1230},is={base:1740,waves:[[28,230],[9,97]]},ns=i=>is.base+is.waves.reduce((t,[e,n])=>t+Math.sin(i/n)*e,0),Qs=1430,Te={x:1240,y:2110,r:120},rn={x:640,half:30,top:1640,bottom:1905},qu=({x:i,y:t})=>Math.abs(i-rn.x)<rn.half&&t>rn.top&&t<rn.bottom;function ss(i){return i.y>is.base-40&&i.y>ns(i.x)&&!qu(i)&&Math.hypot(i.x-Te.x,i.y-Te.y)>Te.r}var ci={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var am=Object.values(ci).flatMap(({yard:i})=>i?[i]:[]),Ti={x:2680,y:1200,rx:500,ry:158,half:46};function Ts(i){let t=1+Math.sin(i*3)*.045,e=1+Math.cos(i*4)*.07;return{x:Ti.x+Math.sin(i)*Ti.rx*t,y:Ti.y-Math.cos(i)*Ti.ry*e}}var sm=Array.from({length:160},(i,t)=>({turn:t/160*Math.PI*2,...Ts(t/160*Math.PI*2)}));function Yu({x:i,y:t}){let e=sm[0],n=1/0;for(let s of sm){let r=Math.hypot(s.x-i,s.y-t);r<n&&(n=r,e=s)}return{turn:e.turn,off:n}}var FM=(i,t)=>Math.hypot((i-Ti.x)/(Ti.rx+90),(t-Ti.y)/(Ti.ry+80))<1,ai={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"}};function As({x:i,y:t}){return i>-40&&i<940&&t>-40&&t<600?"village":t>Qs?"beach":i>2040?"park":i<0?t>700?"mushroom":"maple":i>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var un={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var lm=(i,t,e)=>i>un.wall[0]-e&&i<un.wall[2]+e&&t>un.wall[1]-e&&t<un.wall[3]+e;function li(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zc=(()=>{let i=li(77),t=[];for(let n=Qr.top+40;n<Qr.bottom-20;n+=86)for(let s=Qr.left+40;s<Qr.right-20;s+=90){let r=Math.round(s+(i()-.5)*52),o=Math.round(n+(i()-.5)*50),a=i(),l=.85+i()*.4,c=i()*6.28,h=As({x:r,y:o}),{tree:f}=ai[h];r>-70&&r<970&&o>-70&&o<630||h==="farm"&&(o<1150||a>.4)||a>(h==="savanna"?.42:.8)||Es(r,o)<52||Wu(qe,{x:r,y:o})<1.3||Math.abs(r-Hi.x)<190&&o>Hi.y-110||lm(r,o,50)||Object.values(ai).some(u=>u.r&&Math.hypot(r-u.x,o-u.y)<u.r+20)||t.push({x:r,y:o,size:l,turn:c,kind:f??"leafy"})}let e=li(78);for(let n=Ue.top+40;n<Qs-20;n+=88)for(let s=Qr.right+20;s<Ue.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),o=Math.round(n+(e()-.5)*46),a=e(),l=.8+e()*.35,c=e()*6.28,h=o<-330||r>3270||r<2110;a>(h?.7:.3)||Es(r,o,60)<52||FM(r,o)||o>Qs-40||am.some(([f,u,d,p])=>r>f-46&&r<d+46&&o>u-46&&o<p+70)||t.push({x:r,y:o,size:l,turn:c,kind:"leafy"})}for(let n=Ue.left+60;n<Ue.right-60;n+=135){let s=Math.round(n+(e()-.5)*90),r=Math.round(1475+e()*150),o=.85+e()*.35,a=e()*6.28;e()>.72||Es(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:o,turn:a,kind:"palm"})}return t})(),qc=80,Xc=new Map,OM=13;for(let i of Zc){let t=Math.floor(i.x/qc)+","+Math.floor(i.y/qc);Xc.has(t)||Xc.set(t,[]),Xc.get(t).push(i)}function BM(i,t){let e=OM+Fe,n=Math.floor(i/qc),s=Math.floor(t/qc);for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)for(let a of Xc.get(n+r+","+(s+o))??[])if(Math.hypot(i-a.x,t-a.y)<e)return!0;return!1}var Wc=(i,t)=>Math.abs(i-t)<AM-Fe/2;function zM(i,t){let e=Vc,n=900-Vc,s=Vc,r=560-Vc;return i<e-Fe||i>n+Fe||t<s-Fe||t>r+Fe?!1:Math.abs(i-e)<Fe?!Wc(t,Ln.left):Math.abs(i-n)<Fe?!Wc(t,Ln.right):Math.abs(t-s)<Fe?!Wc(i,Ln.top):Math.abs(t-r)<Fe?!Wc(i,Ln.bottom):!1}function cm(i,t){if(i<Ue.left+Fe||i>Ue.right-Fe||t<Ue.top+Fe||t>Ue.bottom-Fe||zM(i,t))return!1;if(i>Qr.right){for(let[e,n,s,r]of am)if(i>e-Fe&&i<s+Fe&&t>n-Fe&&t<r+Fe)return!1}for(let e of RM)if(((i-e.x)/(e.rx+Fe))**2+((t-e.y)/(e.ry+Fe))**2<1)return!1;return i<0||i>900||t<0||t>560?!BM(i,t)&&!(Math.abs(i-Hi.x)<66+Fe&&Math.abs(t-Hi.y)<46+Fe)&&!lm(i,t,Fe):Math.abs(i-Xe.x)<55+Fe&&t>Xe.y-55-Fe&&t<Xe.y+36+Fe||ws.some(([e,n])=>Math.hypot(i-e,t-n)<24+Fe)?!1:!Object.values(xn).some(e=>Math.hypot(i-e.x,t-e.y)<43+Fe)}var hm={swim:.62,bike:1.8,boat:1.45};var Un={x:174,y:444};var to={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:!0},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:!0},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:!0},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:!0},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:!0},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:!0},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18}};var Zu;function um(i="/models.bin"){return Zu??=fetch(i).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(kM).catch(t=>{throw Zu=void 0,t}),Zu}function kM(i){let t=new DataView(i).getUint32(4,!0),{unit:e,meshes:n,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),r=Math.ceil((8+t)/4)*4,o={};for(let a of n){let l=new Ce,c=new Int16Array(i,r+a.p,a.v*3);if(l.setAttribute("position",new Be(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new Be(new Int8Array(i,r+a.n,a.v*3),3,!0)),l.setIndex(new Be(new Uint16Array(i,r+a.x,a.i),1)),a.j!==void 0&&(l.setAttribute("skinIndex",new Be(new Uint8Array(i,r+a.j,a.v*4),4)),l.setAttribute("skinWeight",new Be(new Uint8Array(i,r+a.w,a.v*4),4,!0))),a.c!==void 0){let h=new Uint8Array(i,r+a.c,a.v*3);l.setAttribute("color",new Be(Float32Array.from(h,f=>f<10?f/255/12.92:((f/255+.055)/1.055)**2.4),3))}o[a.name]=l}return{...s,geometry:o}}var er;function HM(){if(er)return er;let i=64,t=new Uint8Array(i*4),e=(n,s,r)=>{let o=Math.min(1,Math.max(0,(r-n)/(s-n)));return o*o*(3-2*o)};for(let n=0;n<i;n++){let s=n/(i-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),n*4,n*4+4)}return er=new vi(t,i,1),er.minFilter=er.magFilter=en,er.needsUpdate=!0,er}var ga=i=>Number(i).toFixed(4),Ju=i=>"vec3("+i.map(ga).join(",")+")",Ku=i=>Ju(new Xt(i).toArray());function ie({color:i="#ffffff",vertexColors:t=!1,paint:e="",rim:n=.22,sway:s=0,key:r="",...o}={}){let a=new xs({color:i,vertexColors:t,gradientMap:HM(),...o});return a.onBeforeCompile=l=>{l.uniforms.uTime=Rs,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${ga(s)};
        transformed.z += cos(bend * .8) * lift * ${ga(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${ga(n)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>[e,n,s,r].join("|"),a}var Rs={value:0},$u=new WeakMap;function Ai(i){if(!$u.has(i)){let t=i.clone();t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,$u.set(i,t)}return $u.get(i)}var hi={repeated:new Xs,boned:new Xs};function fm(i){return`diffuseColor.rgb = ${Ku(i.coat)};`+i.paint.map(([t,e,n,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Ku(n)}, blob(${r?"p":"m"}, ${Ju(t)}, ${Ju(e)}, ${ga(s)}));`).join(`
`)}var je=(i,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Ku(i)}, ${t});`,dm={vest:je("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+je("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+je("#4f8f45","smoothstep(.1,.5,s)")+je("#ff7d7a","smoothstep(.5,.485,p.y)")+je("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:je("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+je("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+je("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:je("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+je("#3f6fb5","smoothstep(.76,.78,p.y)")+je("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:je("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+je("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+je("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:je("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+je("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+je("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+je("#e9fbff","smoothstep(.12,.07,wave)")+je("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+je("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+je("#6b4226","smoothstep(.36,.31,d)")+je("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);"};function Cs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=pm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=pm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Be(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var GM=new Float64Array(1),$S=new Int32Array(GM.buffer);var Qt=(i,t,e,n,s=1,r=1,o=1,a=14)=>new pe(i,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,n),Vi=(i,t,e,n=0,s=0,r=0,o=18)=>new we(i,t,e,o).translate(n,s,r),Ri=(i,t,e=0,n=0,s=0,r=18)=>new De(i,t,r).translate(e,n,s),nr=(i,t,e=0,n=0,s=0)=>new ye(i,t,8,28).rotateX(Math.PI/2).translate(e,n,s),Gi=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),ju=(i,t=.03)=>{let e=new Pn;e.moveTo(...i[0]);for(let n of i.slice(1))n.length===2?e.lineTo(...n):e.quadraticCurveTo(...n);return new Si(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-t/2)},gm=(i,t,e,n,s=0)=>ju([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(i,i,i).rotateY(s).translate(t,e,n),xa=(i,t=1.32)=>[1,-1].map(e=>[new ln(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),i]),Qu={beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(i,t)=>{i.rotation.z=Math.sin(t*3.1)*.07,i.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(i,t)=>{i.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(i=>[[Qt(.075,i*.24,.37,.19,1,1,.6),"#ffffff"],[Qt(.045,i*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new ye(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[Vi(.32,.29,.17,0,.07,0,24),"#ffc93c"],[nr(.3,.035,0,0,0),"#ffe07a"],...Gi(6,i=>[Ri(.085,.22,Math.sin(i)*.28,.24,Math.cos(i)*.28,8),"#ffc93c"]),...Gi(6,(i,t)=>[Qt(.042,Math.sin(i)*.28,.36,Math.cos(i)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...Gi(6,(i,t)=>[Qt(.04,Math.sin(i+.52)*.32,.06,Math.cos(i+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[Vi(.56,.58,.045,0,0,0,28),"#5a4bb0"],[Ri(.36,.5,0,.25,0,20),"#6c5bd0"],[Ri(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[nr(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([i,t,e])=>[new si(.05).translate(i,t,e),"#ffe27a"]),[Qt(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[Ri(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((i,t)=>[nr(.23-t*.062,.024,0,i,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...Gi(7,(i,t)=>[Qt(.055,Math.cos(i)*.05,.57+t%3*.035,Math.sin(i)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[Vi(.3,.29,.24,0,.1,0,22),"#ffffff"],...Gi(6,i=>[Qt(.2,Math.sin(i)*.2,.32,Math.cos(i)*.2),"#fdfbf5"]),[Qt(.23,0,.42,0),"#ffffff"],[nr(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[Vi(.66,.7,.035,0,0,0,30),"#f2d58a"],[new ye(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new pe(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[nr(.372,.045,0,.06,0),"#ff6f8f"],[Qt(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...Gi(5,i=>[Qt(.05,.33+Math.cos(i)*.07,.16+Math.sin(i)*.07,.2,1,1,.6,7),"#fff6e8"]),[Qt(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([i,[t,e,n,s=t]])=>["plush"+i,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,o)=>{r.rotation.z=.06+Math.sin(o*2.6)*.05},pieces:()=>[...i==="lion"?Gi(10,r=>[Qt(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[Qt(.23,0,.16,0,1,.92,.95),t],[Qt(.15,0,.15,.12,1,1,.7),e],[Qt(.22,0,.5,.02),t],[Qt(.1,0,.44,.18,1.15,.8,.8,10),i==="pig"?"#ff8fab":e],[Qt(.03,0,.47,.26,1.3,.9,1,7),i==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[Qt(.075,r*.16,.5+n*.5+.14,0,1,i==="bunny"?2.6:i==="koala"?1.3:1,.6,9),s],[Qt(i==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[Qt(.012,r*.08,.555,i==="panda"?.222:.206,1,1,1,5),"#ffffff"],[Qt(.085,r*.23,.2,.08,1,1,1,9),s],[Qt(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...Gi(6,(i,t)=>[new pe(.4,6,9,i,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new we(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[Vi(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[Qt(.045,0,0,0,1,1,1,8),"#ff6b5e"],[Qt(.17,.17,0,0,1,.1,.32),"#ffd54a"],[Qt(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(i,t,e)=>{i.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let i=[[nr(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let o=r/5*Math.PI*2;i.push([Qt(.05,n+Math.cos(o)*.055*Math.cos(e),.04+Math.sin(o)*.055,s-Math.cos(o)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}i.push([Qt(.036,n*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return i}}},$c=(i,t,e,n=.05)=>new we(t,e,n,22).rotateX(Math.PI/2).scale(1,.88,1).rotateY(i*.34).translate(i*.24,1.27,.615),tf={shades:()=>[[$c(1,.165,.145),"#2d2b38"],[$c(-1,.165,.145),"#2d2b38"],...xa("#2d2b38"),[new ln(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(i=>[Qt(.045,i*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[$c(1,.18,.15),"#ff8f3a"],[$c(-1,.18,.15),"#ff8f3a"],...[1,-1].map(i=>[new ye(.17,.028,7,24).scale(1,.88,1).rotateY(i*.34).translate(i*.24,1.27,.63),"#fff6e8"]),...xa("#fff6e8"),[new ln(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(i=>[Qt(.045,i*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(i=>[[new ye(.15,.034,9,24).rotateY(i*.3).translate(i*.24,1.28,.61),"#6cb84e"],[Qt(.14,i*.24,1.28,.56,1,1,.62),"#ffffff"],[Qt(.065,i*.2,1.25,.645,1,1,.4),"#33303a"],[Qt(.02,i*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...xa("#6cb84e"),[new ln(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(i=>[[gm(.175,i*.25,1.28,.62,i*.32),"#ff4d7a"],[Qt(.035,i*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...xa("#ff8fae"),[new ln(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[Qt(.12,0,1.165,.69),"#ff3b3b"],[Qt(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(i=>Gi(5,(t,e)=>[Qt(.13,i*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(i=>[[Qt(.1,i*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[Qt(.075,i*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[Qt(.045,i*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[Qt(.03,i*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new we(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[Qt(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new ye(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new ye(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new we(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[Qt(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[Vi(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[Qt(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new ln(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...xa("#3b3a46",1.3)]},mm=(i,t,e,n)=>[[ju(t.map(s=>s.map((r,o)=>o%2?r:r*i))),e],...n],ef={angel:{at:[0,.74,-.36],moving:[1,-1].map(i=>({at:[i*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>Gi(4,(e,n)=>[Qt(.1+(3-t)*.018,i*(.12+n*.13),.16+n*.07-t*.13-n*t*.035,-.01*t,1.5,.62,.35,9),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=i*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(i=>({at:[i*.04,0,0],pieces:()=>[...mm(i,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...mm(i,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[Qt(.1,i*.5,.4,0,1,1,.4,10),"#fff0a6"],[Qt(.055,i*.66,.27,0,1,1,.6,8),"#ffffff"],[Qt(.07,i*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=i*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[Qt(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new ye(.41,.05,9,30).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([i,t,e])=>[Qt(e,i,t,-.2+(i*i+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new ye(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[Qt(.2,0,.3,.55),"#ffd54a"],[Ri(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(i=>[[Qt(.035,i*.1,.36,.71,1,1,.7,8),"#33303a"],[Qt(.13,i*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[Ri(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[Qt(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[Qt(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[Qt(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[Ri(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[Vi(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[ju([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[gm(.1,0,-.36,-.03),"#ffd94a"]],move:(i,t,e)=>{i.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(i=>[[Vi(.12,.12,.4,i*.15,0,0,16),"#eef1f6"],[Ri(.12,.18,i*.15,.29,0,16),"#ff5d4d"],[Vi(.07,.1,.09,i*.15,-.24,0,12),"#7d8495"],[nr(.122,.018,i*.15,.08,0),"#5fb3f0"],[Qt(.04,i*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new nn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(i=>({at:[i*.15,-.3,0],pieces:()=>[[Ri(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[Ri(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,n)=>{t.scale.set(1,.35+n*.9+Math.sin(e*40+i)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([i,t,e,n])=>({at:[0,0,0],pieces:()=>[[Qt(.19,i,t,-.12,1,1.18,1,14),e],[Ri(.04,.05,i,t-.24,-.12,7),e],[Qt(.045,i-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[Vi(.007,.007,Math.hypot(i,t-.25),0,Math.hypot(i,t-.25)/2,0,4).rotateZ(-Math.atan2(i,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,o)=>{s.rotation.z=Math.sin(r*1.4+n)*.07,s.rotation.x=-o*.3+Math.cos(r*1.1+n)*.05}}))}};var nf=new Map,ya=(i,t)=>(nf.has(i)||nf.set(i,t()),nf.get(i)),sf=()=>ya("plain",()=>ie({vertexColors:!0,rim:.2})),VM=()=>ya("face",()=>new He({vertexColors:!0})),Jc=new Map;function eo(i,t){if(Jc.has(i))return Jc.get(i);let e=t().map(([n,s])=>{let r=n.index?n.toNonIndexed():n,o=new Xt(s).toArray(),a=new Float32Array(r.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set(o,l);return r.setAttribute("color",new Be(a,3)),r.deleteAttribute("uv"),r});return Jc.set(i,Cs(e)),Jc.get(i)}var rf=(i,t,e,n,s=1,r=1,o=1,a=14)=>new pe(i,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,n);function WM(i){return eo("scarf-"+i.scarf+!!i.bell,()=>{let t=new ye(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(i.bell)return[[t.scale(1,.8,1).translate(0,.16,0),i.scarf],[rf(.085,0,.77,.33),"#ffce45"],[rf(.02,0,.745,.41),"#8a5a2b"]];let e=n=>new De(.095,.2,10).scale(1,1,.5).rotateZ(n*.45).translate(n*.075,.7,.33);return[[t,i.scarf],[rf(.07,0,.81,.32),i.scarf],[e(1),i.scarf],[e(-1),i.scarf]]})}var XM={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},of=new Map;function qM(i,{index:t,attributes:e}){if(!of.has(i)){let n=new Ce().setIndex(t);for(let[s,r]of Object.entries(e))n.setAttribute(s,r);of.set(i,n)}return of.get(i)}var ym=Math.PI*2,_m=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],xm=()=>Object.fromEntries(_m.map(i=>[i,[0,0,0]])),ui=class{constructor(t,e,{lite:n=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new ce,this.body=new ce,this.root.add(this.body),this.bones={};let o=[];for(let[a,l]of Object.entries(t.bones)){let c=new kr,h=t.bones[l.parent];c.position.fromArray(l.at.map((f,u)=>f-(h?.at[u]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[a]=c,o.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new Uo(o),this.coat=ya("coat-"+this.animal,()=>ie({paint:fm(r),rim:.3})),this.skin=this.wear(this.animal+(n?"-lite":""),this.coat),this.shade(),this.scarf=this.pin("chest",WM(r),sf()),this.faces={};for(let a of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+a],VM());l.visible=a==="calm",l.castShadow=!1,this.faces[a]=l}this.hand=new ce,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=xm(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let n=new No(this.library.geometry[t],e);return n.bind(this.skeleton,new Zt),n.frustumCulled=!1,this.body.add(n),n}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=qM(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=hi.boned,this.shadow=t}pin(t,e,n){let s=new vt(e,n);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=["hat","eyes","top","pants","back"].map(n=>t[n]??"").join();if(e!==this.outfitKey){this.outfitKey=e;for(let n of Object.values(this.garments))n.removeFromParent();this.garments={},this.moving=[];for(let n of["top","pants"]){let s=t[n];to[s]&&(this.garments[n]=this.wear(this.animal+"-"+n,ya("cloth-"+s,()=>ie({color:to[s].color,paint:dm[s],rim:.18}))))}Qu[t.hat]&&(this.garments.hat=this.attach("head","hat-"+t.hat,Qu[t.hat])),ef[t.back]&&(this.garments.back=this.attach("chest","back-"+t.back,ef[t.back])),tf[t.eyes]&&(this.garments.eyes=this.pin("head",eo("eyes-"+t.eyes,tf[t.eyes]),sf()))}}attach(t,e,{prop:n,pieces:s,at:r,turn:o=[0,0,0],size:a=1,move:l,moving:c=[]}){let h=new ce;h.position.fromArray(r).sub(new P(...this.library.bones[t].at)),h.rotation.set(...o),h.scale.setScalar(a);let f=(u,d=[0,0,0])=>{let p=new vt(u,sf());return p.position.fromArray(d),p.castShadow=!0,h.add(p),p};return n&&f(this.library.geometry["prop-"+n]),s&&f(eo(e,s)),c.forEach((u,d)=>{let p=f(eo(e+d,u.pieces),u.at);this.moving.push(x=>u.move(p,x,this.pace))}),l&&this.moving.push(u=>l(h,u,this.pace)),this.bones[t].add(h),h}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,n]of Object.entries(this.faces))n.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let n=e.userData.solid??=e.material;e.material=t?n:ya(n.uuid+"-faded",()=>{let s=ie({color:"#ffffff"});return s.copy(n),s.onBeforeCompile=n.onBeforeCompile,s.customProgramCacheKey=n.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,n={}){let r={target:xm(),lift:0,squash:1,lean:0,spin:0,mood:n.mood,rate:20},o=n.speed??0;this.pace=(this.pace??0)+(o-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let a=XM[this.animal];this.phase=(this.phase+t*a.rate*(.45+.55*o)*(o>.02?1:0))%(ym*8),o>.02?this.walk(r,a,o):this.idle(r,e,n.kind?0:1),n.kind&&YM[n.kind]?.(r,n.time??e,this,n),this.settle(r,t,e)}walk({target:t},e,n){let s=Math.sin(this.phase),r=arguments[0],o=.35+.65*n;if(e.hop){let a=Math.max(0,s);r.lift=a*e.bounce*o,r.squash=1+a*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*o,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*o,t.legR[0]=-s*e.leg*o,t.armL[0]=-s*.75*o,t.armR[0]=s*.75*o,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*o,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*o,t.hips[1]=s*.12*o,t.hips[0]=.09*n;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,n){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!n)return;let o=r%9,a=Math.sin(Math.min(1,Math.max(0,(o-5.4)/2.4))*Math.PI);if(o<5.4||o>7.8)return;let l=Math.min(1,a*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,n){let s=1-Math.exp(-e*t.rate);for(let u of _m){let d=this.pose[u],p=t.target[u];for(let x=0;x<3;x++)d[x]+=(p[x]-d[x])*s;this.bones[u].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let o=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=o,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let a=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(a,this.squash,a);let l=this.spring,c=Math.min(e,.033);if(c>0){let u=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-u*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-o/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let f=(n+this.seed*977)%4300;this.mood(t.mood??(f<120||f>260&&f<350?"sleepy":"calm"))}dispose(){this.hold(null),this.root.removeFromParent(),this.skeleton.dispose()}},af=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},YM={wave({target:i},t){i.armR=[-.55,0,1.45+Math.sin(t/75)*.4],i.head[2]=-.14,arguments[0].mood??="happy"},sit(i,t){let{target:e}=i;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,i.lift=-.14},ride(i,t,e,n){let{target:s}=i,r=n.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,i.lift=0,i.rate=30,n.quick&&(i.mood??="happy")},whee(i,t,e,n){let{target:s}=i,r=n.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],n.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,i.mood??=r?"happy":void 0,i.lift=-.1},aim(i,t,e,n){let{target:s}=i,r=n.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,i.rate=24},row(i,t,e,n){let{target:s}=i,r=Math.sin(n.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,i.rate=18},perch(i,t){let{target:e}=i;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,i.lift=Math.abs(Math.sin(t/210))*.02,i.mood??="happy"},swim(i,t,e,n){let{target:s}=i,r=t/(n.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=n.quick?.5:.08,s.head[0]=n.quick?-.5:-.06,i.lift=Math.sin(t/480)*.05,i.rate=14},fish(i,t){let{target:e}=i,n=Math.min(1,t/520),s=n<1?Math.sin(n*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.hips[0]=.5*e,i.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],i.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],i.target.head[0]=-.1*e,i.squash=1-.1*e,i.mood="happy"},pour(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.armR=[-1.5+e*.2,0,.1],i.target.armL[2]=-.3,i.target.hips[0]=.16*e,i.mood="happy"},carry({target:i}){i.armR=[-1.15,0,.1]},haul({target:i}){i.armR[2]=.15,i.hips[2]+=-.07},hug(i,t){let{target:e}=i;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,i.mood??="love",i.squash=1+Math.sin(t/170)*.035},bonk(i,t,e,n){let s=n.depth??0;i.target.armR=[-2.75+s*1.7,0,.1],i.target.armL=[-1.1,0,.2],i.target.hips[0]=-.12+s*.3,i.mood??="happy",i.rate=34},bonked(i,t,e,n){let s=n.depth??0;i.squash=1-s*.24,i.target.armL[2]=-.9*s,i.target.armR[2]=.9*s,i.target.head[0]=.3*s,i.mood="dizzy",i.rate=34},toss(i,t){let e=t/420,n=Math.sin(Math.min(1,e)*Math.PI);i.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],i.target.hips[1]=.35-Math.min(1,e)*.6,i.lift=n*.06,i.rate=30},splat(i,t){let e=Math.max(0,1-t/900);i.target.head[2]=Math.sin(t/55)*.26*e,i.target.armL[2]=-.8*e,i.target.armR[2]=.8*e,i.squash=1-e*.12,i.mood="dizzy",i.rate=30},smitten(i,t){let e=Math.max(0,1-t/1250);i.lift=Math.abs(Math.sin(t/130))*.24*e,i.target.armL=[-.4*e,0,-1.4*e],i.target.armR=[-.4*e,0,1.4*e],i.mood="love"},squat(i,t){let e=af(t/180)*(1-af((t-1060)/180));i.target.legL=[-1*e,0,-.4*e],i.target.legR=[-1*e,0,.4*e],i.target.hips[0]=.3*e,i.target.armL[0]=i.target.armR[0]=-.9*e,i.target.head[2]=Math.sin(t/38)*.06*e,i.lift=-.13*e,i.squash=1-.1*e,i.mood=t<1e3?"sleepy":"happy"},cheer(i,t,e){let n=Math.abs(Math.sin(t/190));i.lift=n*.42,i.squash=1+n*.08-(n<.2?.12:0),i.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],i.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],i.target.legL[2]=-.25*n,i.target.legR[2]=.25*n,i.spin=af(t%2280/900)*ym,i.mood="happy",i.rate=30},hold(i,t){i.target.armL=[-1.25,0,.35],i.target.armR=[-1.25,0,-.35],i.target.head[0]=.12+Math.sin(t/900)*.04},write(i,t){i.target.armL=[-1.1,0,.3],i.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],i.target.head[0]=.28},deal(i,t){i.target.armL=[-1.2,0,.3],i.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],i.rate=30},slam(i,t){let e=Math.min(1,t/650),n=Math.sin(Math.min(1,e/.55)*Math.PI);i.target.armR=[e<.4?-2.9:-1.1,0,-.1],i.lift=n*.3,i.squash=e>.5&&e<.72?.86:1,i.target.hips[0]=e>.4?.22:-.1,i.mood="happy",i.rate=30},draw(i,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);i.target.armR=[-.9-e*.7,0,-.2],i.target.hips[0]=e*.2},shake(i,t){i.target.armL=[-1.7,0,.5],i.target.armR=[-1.7,0,-.5],i.target.armL[0]+=Math.sin(t/48)*.35,i.target.armR[0]+=Math.sin(t/48)*.35,i.target.hips[2]=Math.sin(t/96)*.1,i.mood="happy",i.rate=34},think({target:i},t){i.armR=[-2.05,0,-.7],i.head[2]=.13+Math.sin(t/600)*.04,i.head[0]=.06}};var _a=new P;function fi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_a.copy(t),_a[n]=0,_a.normalize();let c=.5*o/(o+a),h=1-_a.angleTo(i)/l;return Math.sign(_a[e])===1?h*c:a/(o+a)+c+c*(1-h)}var no=class i extends nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new P,m=.5/o;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=fi(x,c,"z","y",r,n),d[_+1]=1-fi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-fi(x,c,"z","y",r,n),d[_+1]=1-fi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-fi(x,c,"x","z",r,t),d[_+1]=fi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-fi(x,c,"x","z",r,t),d[_+1]=1-fi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-fi(x,c,"x","y",r,t),d[_+1]=1-fi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=fi(x,c,"x","y",r,t),d[_+1]=1-fi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ge=40,mt=i=>(i-900/2)/ge,gt=i=>(i-560/2)/ge,as=i=>i*ge+900/2,ls=i=>i*ge+560/2,Ma=.66,Mm=.4;function Kc(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function va(i,t,e){let n=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:i.x+Math.cos(n)*58,y:i.y+Math.sin(n)*54,heading:Math.atan2(-Math.cos(n),-Math.sin(n))}}var Wi={width:40,depth:30},jc=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function ZM(i,t){i.beginPath(),i.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[n,s]=t[e],[r,o]=t[e+1];i.quadraticCurveTo(n,s,e===t.length-2?r:(n+r)/2,e===t.length-2?o:(s+o)/2)}t.length===2&&i.lineTo(...t[1])}function vm(i=1){let t=document.createElement("canvas");t.width=2048*i,t.height=1536*i;let e=t.getContext("2d"),n=t.width/(Wi.width*ge);e.scale(n,n),e.translate(-as(-Wi.width/2),-ls(-Wi.depth/2));let s=as(-Wi.width/2),r=ls(-Wi.depth/2),o=Wi.width*ge,a=Wi.depth*ge,l=Kc(11);e.fillStyle="#a5d46a",e.fillRect(s,r,o,a);for(let u=0;u<520;u++){let d=s+l()*o,p=r+l()*a,x=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,x),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-x,p-x,x*2,x*2)}e.lineCap=e.lineJoin="round";for(let u=0;u<6200;u++){let d=s+l()*o,p=r+l()*a,x=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-x*.6,d+(l()-.5)*4,p-x),e.stroke()}for(let[u,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=u,e.lineWidth=d;for(let p of jc)ZM(e,p),e.stroke()}let c=[...Object.values(xn).map(({x:u,y:d})=>[u,d,88]),[Xe.x,Xe.doorY+8,34],[Un.x,Un.y+10,62]];for(let[u,d,p]of c)for(let[x,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(u,d,p+x,(p+x)*.92,0,0,Math.PI*2),e.fill();for(let u=0;u<700;u++){let d=jc[Math.floor(l()*jc.length)],p=Math.floor(l()*(d.length-1)),x=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*x+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*x+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[u,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(ze.x,ze.y,ze.rx+u,ze.ry+u,0,0,Math.PI*2),e.fill();let h=(u,d,p,x,m=.3)=>{e.save(),e.translate(u+p*.28,d-x*.3),e.scale(p,x);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[u,d]of ws)h(u,d,58,48,.36);for(let u of Object.values(xn))h(u.x,u.y,62,56,.34);h(Xe.x,Xe.y,94,74,.4),h(Un.x,Un.y-12,70,40,.36);for(let u=0;u<420;u++){let[d,p]=ws[Math.floor(l()*ws.length)],x=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(x,m,2.6,1.6,l()*3,0,7),e.fill()}let f=new qn(t);return f.colorSpace=Ze,f.anisotropy=4,f}function lf(i,t){return Math.hypot((i-ze.x)/(ze.rx+26),(t-ze.y)/(ze.ry+26))<1||Object.values(xn).some(e=>Math.hypot(e.x-i,e.y-t)<94)||Math.abs(i-Xe.x)<72&&Math.abs(t-Xe.y)<78||Math.hypot(i-Un.x,t-Un.y)<72?!1:!jc.some(e=>e.some((n,s)=>{if(!s)return!1;let r=e[s-1],o=n[0]-r[0],a=n[1]-r[1],l=Math.min(1,Math.max(0,((i-r[0])*o+(t-r[1])*a)/(o*o+a*a)));return Math.hypot(i-r[0]-o*l,t-r[1]-a*l)<38}))}var Mt=(i,t,e,n=0,s=0,r=0,o=.05,a=2)=>new no(i,t,e,a,Math.min(o,i/2.01,t/2.01,e/2.01)).translate(n,s,r),xt=(i,t,e,n=0,s=0,r=0,o=20)=>new we(i,t,e,o).translate(n,s,r),Bt=(i,t=0,e=0,n=0,s=12)=>new pe(i,s,Math.ceil(s*.7)).translate(t,e,n);function Nt(i){return Cs(i.map(([t,e])=>{let n=t.index?t.toNonIndexed():t,s=new Xt(e).toArray(),r=new Float32Array(n.attributes.position.count*3);for(let o=0;o<r.length;o+=3)r.set(s,o);return n.setAttribute("color",new Be(r,3)),n.deleteAttribute("uv"),n}))}var Qc={point:{value:new Ee(0,0,0,0)}};function Jn(i){let t=i.onBeforeCompile;i.onBeforeCompile=n=>{t(n),n.uniforms.uFocus=Qc.point,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=i.customProgramCacheKey;return i.customProgramCacheKey=()=>e()+"|see",i}function di(i,t,e){let n=new Le(i,Ai(t),e.length),s=new Zt,r=new Ne,o=new P(0,1,0);return e.forEach(({x:a,y:l=0,z:c,turn:h=0,size:f=1,tall:u=f,color:d},p)=>{n.setMatrixAt(p,s.compose(new P(a,l,c),r.setFromAxisAngle(o,h),new P(f,u,f))),d&&n.setColorAt(p,new Xt(d))}),n.computeBoundingSphere(),n}function cf(i){let t=new Dn({uniforms:{uTime:Rs},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(i.rx/ge).toFixed(3)}, ${(i.ry/ge).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new bi(1,56).rotateX(-Math.PI/2).scale(i.rx/ge,1,i.ry/ge),n=new vt(e,t);return n.position.set(mt(i.x),.035,gt(i.y)),n}function ir(i,{width:t=256,height:e=72,ink:n="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,t,e),a.fillStyle=n,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(i,t/2,e/2+2,t-12);let l=new qn(o);return l.colorSpace=Ze,new He({map:l})}function $M(i){let t=xn[i].color,e=new Xt(t),n="#"+e.clone().lerp(new Xt("#ffffff"),.3).getHexString(),s=[[xt(.98,1,.1,0,.6,0,36),"#c98f5b"],[xt(.88,.88,.03,0,.66,0,36),t],[xt(.68,.68,.012,0,.68,0,36),n],[xt(.64,.64,.014,0,.681,0,36),t],[xt(.12,.17,.56,0,.3,0),"#a87148"],[xt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(i==="baucua"&&s.push([xt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new pe(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[Bt(.05,0,r+.28,0),"#f3c45b"]),i==="loto"&&(s.push([Mt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[Mt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[xt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((o,a)=>s.push([Bt(.065,Math.cos(a*1.26)*.085,r+.22,-.15+Math.sin(a*1.26)*.085,10),o]))),i==="blackjack"||i==="tienlen"){s.push([Mt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[Mt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let o=0;o<4;o++)s.push([Mt(.2,.01,.28).rotateY((o-1.5)*-.3).translate(.05+o*.16,r+.012+o*.008,.06+Math.abs(o-1.5)*.05),o%2?"#fffdf5":"#fff5dd"])}return Nt(s)}var JM=i=>Nt([[xt(.25,.22,.08,0,.26,0),"#b77d50"],[new pe(.24,16,8).scale(1,.28,1).translate(0,.31,0),i],...[0,1,2].map(t=>[xt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function KM(i,t,e,n,s,r){let o=new Pn([new dt(-i/2,0),new dt(i/2,0),new dt(0,t)]);return new Si(o,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(n,s,r-(e-.16)/2)}function jM(i){let t=new ce,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let f=(l+.5)/5;e.push([Mt(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-f*1.32),1.32+f*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let n=new vt(Nt([[Mt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[Mt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[KM(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[Mt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[Mt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[Mt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[Mt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[Mt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[Bt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[Mt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[Mt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[Bt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[Bt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[Mt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),ie({vertexColors:!0})),s=new He({color:"#9fd8e0"}),r=new vt(Nt([-.76,.76].map(l=>[Mt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),o=new vt(Nt([-.76,.76].flatMap(l=>[[Mt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[Mt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),ie({vertexColors:!0})),a=new vt(i.geometry["prop-heart"],ie({vertexColors:!0,rim:.4}));return a.scale.setScalar(1.35),a.position.set(0,1.5,.92),t.add(n,r,o,a),t.position.set(mt(Xe.x),0,gt(Xe.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:a}}function QM(i){let t=new ce,e=[];for(let a=0;a<8;a++){let l=-1.05+a*.3,c=a%2?"#fff6e2":"#ef7a63";e.push([Mt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[Bt(.15,l,2.11,.62,10),c])}let n=i.geometry["prop-fish"],s=new vt(Nt([[Mt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[Mt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(a=>[Mt(.46,.5,.05,a,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(a=>[[xt(.05,.055,2.32,a,1.16,.55,9),"#96633f"],[xt(.05,.055,2.5,a,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(a=>[Mt(.7,.16,.46,a,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(a=>[Mt(.6,.05,.36,a,.95,.32,.02),"#eefaff"])]),ie({vertexColors:!0}));t.add(s);let r=ie({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([a,l],c)=>{let h=new vt(n,r);h.position.set(a,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let o=new vt(new sn(1.15,.32),ir("QU\u1EA6Y H\xC0NG"));return o.position.set(0,.42,.655),t.add(o),t.position.set(mt(Un.x),0,gt(Un.y)-.55),t}function tv(i){return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},i}function bm(i,{detail:t=1}={}){let e=new ce,n=Kc(5),s=new vt(new sn(Wi.width,Wi.depth).rotateX(-Math.PI/2),tv(new Zn({map:vm(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=ie({vertexColors:!0}),o=Jn(ie({vertexColors:!0,sway:.022,rim:.34})),a=Jn(ie({vertexColors:!0})),l=t<1?new Proxy(i.geometry,{get:(B,N)=>B[N+"-far"]??B[N]}):i.geometry,c=ws.map(([B,N],W)=>({x:mt(B),z:gt(N),turn:n()*6,size:(N>380?.62:.78)+n()*.12,pink:W%3!==1}));e.add(di(l["prop-trunk"],a,c),di(l["prop-sakura"],o,c.filter(B=>B.pink)),di(l["prop-leafy"],o,c.filter(B=>!B.pink)));let h=c.filter(B=>!B.pink).flatMap(B=>Array.from({length:7},()=>{let N=n()*6.28,W=n();return{x:B.x+Math.cos(N)*B.size*(1.05-W*.3),y:B.size*(1.5+W),z:B.z+Math.sin(N)*B.size*(1.05-W*.3),size:.1}}));e.add(di(Bt(1,0,0,0,9),Jn(ie({color:"#ec5b4d"})),h));let f=[],u=[];for(let B=0;B<34;B++){let N=B%2?1:-1;f.push(B<22?{x:-11.6+B*1.12,z:-7.35-n()*.5,turn:n()*6,size:.8+n()*.5}:{x:N*(11.9+n()*.5),z:-6+(B-22)*1.05,turn:n()*6,size:.8+n()*.5})}for(let B=0;B<30;B++){let N=B/30*Math.PI*2;u.push({x:mt(ze.x+Math.cos(N)*(ze.rx+7)),z:gt(ze.y+Math.sin(N)*(ze.ry+7)),turn:n()*6,size:.38+n()*.3})}let d=({x:B,z:N})=>Math.hypot(B-mt(Ln.top),N+7)>2&&Math.hypot(B-11.5,N-gt(Ln.right))>2&&Math.hypot(B+11.5,N-gt(Ln.left))>2;e.add(di(l["prop-bush"],o,f.filter(d)),di(l["prop-rock"],r,u));let p=(B,N,W,et,ut)=>new nn(B,N,W).translate(et,ut,0),x=Nt([[xt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[Bt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,_=(B,N,W,et)=>{let ut=Math.max(1,Math.round((N-B)/g));for(let bt=0;bt<ut;bt++){let nt=B+(N-B)*bt/ut;m.push(et?{x:W,z:nt+g,turn:et}:{x:nt,z:W})}},M=1.05;for(let[B,N]of[["top",-6.3],["bottom",6.3]]){let W=mt(Ln[B]);_(-10.55,W-M,N,0),_(W+M,10.55,N,0)}for(let[B,N]of[["left",-10.55],["right",10.55]]){let W=gt(Ln[B]);_(-6.3,W-M,N,Math.PI/2),_(W+M,6.3,N,Math.PI/2)}e.add(di(x,r,m));let v=Cs([-.05,0,.05].map((B,N)=>new De(.022,.17+N%2*.07,3).translate(B,.09,N%2*.03))),w=Array.from({length:5},(B,N)=>[new pe(.052,5,2).scale(1,.45,1).translate(Math.cos(N*1.257)*.06,.2,Math.sin(N*1.257)*.06),"#ffffff"]),b=Nt([...w,[Bt(.036,0,.215,0,4),"#ffc845"],[xt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),y=[],S=[];for(;y.length<620*t;){let B=n()*960-30,N=n()*600-20;lf(B,N)&&y.push({x:mt(B),z:gt(N),turn:n()*6,size:.8+n()*.7,color:n()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let B=30+n()*840,N=30+n()*500;if(!lf(B,N))continue;let W=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(n()*4)];for(let et=0;et<3;et++)S.push({x:mt(B+n()*26),z:gt(N+n()*20),turn:n()*6,size:.8+n()*.5,color:W})}e.add(di(v,ie({sway:.35,rim:.1}),y),di(b,ie({vertexColors:!0,sway:.16,rim:.1}),S));let L=cf(ze);e.add(L);let T=Nt([[new we(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[Bt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[Bt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(di(T,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([B,N,W],et)=>({x:mt(ze.x+B),y:.05,z:gt(ze.y+N),size:W,turn:et*2}))));let C=Nt([...[0,1,2].map(B=>[xt(.012,.018,.7+B*.12,(B-1)*.1,.35,B%2*.08,5),"#6fa650"]),...[0,1,2].map(B=>[new ln(.04,.13,3,7).translate((B-1)*.1,.72+B*.1,B%2*.08),"#9b6a45"])]);e.add(di(C,ie({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([B,N],W)=>({x:mt(ze.x+B),z:gt(ze.y+N),turn:W,size:1}))));let U=[0,1,2].map(B=>{let N=new vt(l["prop-fish"],r);return N.scale.setScalar(1.05-B*.15),e.add(N),N}),I=[];for(let[B,N]of Object.entries(xn)){let W=new vt($M(B),r);W.position.set(mt(N.x),0,gt(N.y)),e.add(W);for(let et=0;et<N.capacity;et++){let ut=va(N,et,N.capacity);I.push({x:mt(ut.x),z:gt(ut.y),color:N.color})}}e.add(di(JM("#fff1dc"),r,I.map(({color:B,...N})=>N)));let z=jM(i);e.add(z.group,QM(i));let V=new vt(Nt([[Mt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[Mt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[Mt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[Mt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(B=>[[Mt(.09,.42,.46,B,.21,0,.03),"#96633f"],[Mt(.09,.66,.08,B,.72,-.31,.03),"#96633f"]])]),r);V.position.set(mt(415),0,gt(80));let O=new vt(Nt([[xt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[xt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[xt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[xt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);O.position.set(mt(448),0,gt(78));let k=new vt(new pe(.14,12,9).translate(0,2.12,0),new He({color:"#ffe9a3"}));return k.position.copy(O.position),e.add(V,O,k),e.traverse(B=>{B.isMesh&&(B.matrixAutoUpdate=U.includes(B)||B===z.heart,B.updateMatrix())}),{group:e,update(B,N){U.forEach((et,ut)=>{let bt=B/(4200+ut*900)+ut*2.1,nt=.42+ut*.16;et.position.set(mt(ze.x)+Math.cos(bt)*ze.rx/ge*nt,-.1,gt(ze.y)+Math.sin(bt)*ze.ry/ge*nt),et.rotation.y=-bt+Math.sin(B/160+ut)*.12});let W=N.houseActive?1.35+Math.abs(Math.sin(B/170))*.35:1.35+Math.sin(B/900)*.04;z.heart.scale.setScalar(W),z.glass.color.set(N.houseActive||N.visitors.length?"#ffd978":"#9fd8e0")}}}var io=1e3,Fn={left:Ue.left-io,top:Ue.top-io,width:Ue.right-Ue.left+io*2,height:Ue.bottom-Ue.top+io*2},ev=(i,t)=>oi.some(e=>Math.abs(i-e.x)<122&&Math.abs(t-e.y)<92)||Math.abs(i-Hi.x)<100&&Math.abs(t-Hi.y)<84,nv=(i,t,e=1.16)=>Math.hypot((i-qe.x)/qe.rx,(t-qe.y)/qe.ry)<e,iv=(i,t)=>i>-14&&i<914&&t>-14&&t<574;function sv(i){let t=i<1?16:12,e=Math.ceil(Fn.width/t),n=Math.ceil(Fn.height/t),s=new Uint8Array(e*n*4),r=Object.fromEntries(Object.entries(ai).map(([f,{color:u}])=>[f,new Xt(u).convertLinearToSRGB().toArray()])),o=Object.values(ai).filter(({r:f})=>f),a=(f,u,d)=>{let p=Math.min(1,Math.max(0,(d-f)/(u-f)));return p*p*(3-2*p)},l=li(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let f=0;f<n;f++)for(let u=0;u<e;u++){let d=Fn.left+(u+.5)*t,p=Fn.top+(f+.5)*t,x=[0,0,0],m=(f*e+u)*4,g=Math.sin(p/130)*46,_=Math.sin(d/150)*46;for(let[w,b]of c)r[As({x:d+w+g,y:p+b+_})].forEach((y,S)=>{x[S]+=y/c.length});let M=(.97+l()*.05)*255,v=.8*Math.max(0,...o.map(w=>1-a(w.r*.5,w.r+24,Math.hypot(d-w.x,p-w.y))));for(let w=0;w<3;w++)s[m+w]=Math.min(255,x[w]*M*(1+v*.05)+v*[13,13,4][w]);s[m+3]=Math.min(255,Es(d,p,128)*2)}let h=new vi(s,e,n);return h.magFilter=h.minFilter=en,h.needsUpdate=!0,h}function rv(){let i=li(5),t=new Uint8Array(256*256*4);for(let n=0;n<t.length;n+=4)t.fill(i()*256,n,n+4);let e=new vi(t,256,256);return e.wrapS=e.wrapT=Cr,e.magFilter=e.minFilter=en,e.needsUpdate=!0,e}function ov(i){let t=new Zn({color:"#ffffff"}),e={value:sv(i)},n={value:rv()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=n,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${ge}. + vec2(${900/2}., ${560/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${Fn.left}., ${Fn.top}.)) / vec2(${Fn.width}., ${Fn.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${qe.x}., ${qe.y}.)) / vec2(${qe.rx}., ${qe.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${Qs-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${is.base}.${is.waves.map(([f,u])=>` + sin(at.x / ${u}.) * ${f}.`).join("")}), distance(at, vec2(${Te.x}., ${Te.y}.)) - ${Te.r}.);
        float dry = smoothstep(${Qs-40}., ${Qs+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,o,a]=[mt(Fn.left),mt(Fn.left+Fn.width),gt(Fn.top),gt(Fn.top+Fn.height)],l={x:11.2,z:6.9},c=new vt(Cs([[s,r,o,-l.z],[s,r,l.z,a],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,f,u,d])=>new sn(f-h,d-u).rotateX(-Math.PI/2).translate((h+f)/2,0,(u+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function av(){let i=li(31),t=[],e=ai.beach.tree;for(let n=Ue.top-560;n<Ue.bottom+380;n+=84)for(let s=Ue.left-620;s<Ue.right+620;s+=92){if(s>Ue.left+10&&s<Ue.right-10&&n>Ue.top+10&&n<Ue.bottom-10)continue;let r={x:s+(i()-.5)*60,y:n+(i()-.5)*54,size:1+i()*.5,turn:i()*6.28},o=ai[As(r)].tree??"leafy";(o!==e||r.y<ns(r.x)-90)&&t.push({...r,kind:o})}return t}var lv=()=>Nt([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([i,t,e,n],s)=>{let r=(s-2)*.035,o=[];for(let a=0;a<e;a+=.55)o.push([new we(n*.93,n,.53,7,1,a+.55<e).translate(i+r*a,a+.27,t),s%2?"#8cc65a":"#7ab84e"],[new we(n*1.12,n*1.12,.05,7,1,!0).translate(i+r*a,a+.53,t),"#c5e08a"]);for(let a=0;a<7;a++){let l=a*2.4+s,c=e*(.52+a*.075),h=.24+a%3*.07;o.push([new pe(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(i+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),a%2?"#6fb34b":"#9bd062"])}return o})),cv=()=>Nt([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([i,t,e,n],s)=>[[new we(n*.9,n,e,4,1,!0).translate(i,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let o=r*1.7+s,a=e*(.55+r*.13);return[new si(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-o).translate(i+Math.cos(o)*.3,a,t+Math.sin(o)*.3),r%2?"#6fb34b":"#9bd062"]})])),hv=()=>Nt([[new we(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,n)=>[new si(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(n/7*6.283).translate(.92,2.62,0),n%2?"#58b26a":"#6cc77a"])]),uv=8.5;function pi(i,t,e,{tall:n=2.6,wide:s=1.4,far:r=!1}={}){let o=(m,g,_,M)=>{let v=new Le(m,Ai(g),M);return v.customDepthMaterial=hi.repeated,v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!_,v},a=i.map(([m,g,_])=>o(m,g,_,e)),l=r?i.map(([m,g,,_])=>o(_??m,g,!1,e*3)):[],c=new Zt,h=new Ne,f=new P(0,1,0),u=new P,d=new P,p=new Xt,x=new Xn;return{meshes:[...a,...l],refill(m){let g=0,_=0;for(let M of typeof t=="function"?t(m):t){let v=mt(M.x),w=gt(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||w<m.z-m.deep||w>m.z+m.near)continue;x.center.set(v,n*b*.5,w),x.radius=Math.max(n*.5,s)*b+m.slack;let y=m.frustum.intersectsSphere(x),S=!r||Math.hypot(v-m.x,w-m.z)<uv;if(!(!y&&!(r&&S&&a[0].castShadow))&&!(S?g>=e:_>=e*3)){c.compose(u.set(v,0,w),h.setFromAxisAngle(f,M.turn??0),d.setScalar(b));for(let L of S?a:l)L.setMatrixAt(S?g:_,c),M.color&&L.setColorAt(g,p.set(M.color));S?g++:_++}}for(let M of a)M.count=g;for(let M of l)M.count=_;for(let M of[...a,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,M.count*3),M.instanceColor.needsUpdate=!0))}}}function fv(){let t=Ue.left-io,e=Ue.right+io,n=is.base-70,s=Ue.bottom+1500,r=new Dn({uniforms:{uTime:Rs,uAir:{value:new Xt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${ge}. + vec2(${900/2}., ${560/2}.);
        float line = at.y - (${is.base}.${is.waves.map(([a,l])=>` + sin(at.x / ${l}.) * ${a}.`).join("")});
        float tide = min(line, distance(at, vec2(${Te.x}., ${Te.y}.)) - ${Te.r}.);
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
      }`}),o=new vt(new sn((e-t)/ge,(s-n)/ge).rotateX(-Math.PI/2).translate(mt((t+e)/2),.02,gt((n+s)/2)),r);return o.renderOrder=1,o}var dv=()=>{let i=[],t=0,e=0;for(let n=0;n<8;n++){let s=n*.035;i.push([new we(.13-n*.007,.15-n*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),n%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let n=0;n<8;n++){let s=n/8*6.283;for(let r=0;r<4;r++)i.push([new pe(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(n+r)%2?"#58b26a":"#6cc77a"])}for(let[n,s]of[[.14,.1],[-.12,.12],[.02,-.15]])i.push([Bt(.11,t+n,e-.08,s,8),"#8a5a3a"]);return Nt(i)},pv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},mv=[un.wall,...Object.values(ci).flatMap(({yard:i})=>i?[i]:[])],gv=(i,t)=>mv.some(([e,n,s,r])=>i>e-24&&i<s+24&&t>n-24&&t<r+40),xv=[];function Sm(i,t,e,n){let r=new Map,o=(l,c)=>{let h=l*4096+c,f=r.get(h);return f||(f=[...a(l,c)],r.set(h,f.length?f:xv)),f};function*a(l,c){let h=li(l*73856093^c*19349663^e*1e3),f=(l+h())*44,u=(c+h())*44,d=As({x:f,y:u}),p=pv[d];if(!p||iv(f,u)||h()>e*p.many*t||Es(f,u,40)<31||nv(f,u)||ev(f,u)||d==="park"&&(gv(f,u)||Yu({x:f,y:u}).off<70))return;let x=p[i],m=new Xt(x[Math.floor(h()*x.length)]);for(let g=i==="bloom"?3:2;g;g--)yield{x:f+(h()-.5)*30,y:u+(h()-.5)*26,turn:h()*6,size:n*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),f=Math.min(12,l.near),u=Math.floor(as(l.x-c)/44),d=Math.ceil(as(l.x+c)/44),p=Math.floor(ls(l.z-h)/44),x=Math.ceil(ls(l.z+f)/44);for(let m=p;m<=x;m++)for(let g=u;g<=d;g++)yield*o(g,m)}}var Em={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},wm={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function yv(i){let t=[],e=(rn.bottom-rn.top)/ge;for(let s=0;s*.32<e;s++)t.push([Mt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([xt(.07,.08,.9,r,.1,s,8),"#96633f"],[Bt(.085,r,.56,s,7),"#e8b679"]);let n=new vt(Nt(t),i);return n.position.set(mt(rn.x),0,gt(rn.top)),n.castShadow=n.receiveShadow=!0,n}function _v({x:i,y:t,turn:e,text:n}){let s=new ce;s.add(new vt(Nt([...[-1.12,1.12].flatMap(o=>[[xt(.13,.16,2.3,o,1.15,0,10),"#b77d4f"],[Bt(.2,o,2.36,0,10),"#e8b679"],[xt(.2,.24,.16,o,.08,0,10),"#96633f"]]),[Mt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[Mt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(o,a)=>[Bt(.12+a%3*.03,-1.15+a*.165,2.2+Math.sin(a/14*Math.PI)*.22,a%2*.08-.04,8),a%4===1?"#ffb3cb":a%4===3?"#ffe07a":"#7dbf58"])]),ie({vertexColors:!0})));let r=ir(n,{width:384,height:88,font:"bold 46px system-ui"});for(let o of[0,Math.PI]){let a=new vt(new sn(1.76,.4),r);a.position.set(0,1.68,o?-.05:.09),a.rotation.y=o,s.add(a)}return s.position.set(mt(i),0,gt(t)),s.rotation.y=e,s}function Tm(i,t,e,{detail:n=1}={}){let s=new ce,r=n<1?new Proxy(i.geometry,{get:(N,W)=>N[W+"-far"]??N[W]}):i.geometry,o=Jn(ie({vertexColors:!0})),a=Jn(ie({vertexColors:!0})),l=ie({vertexColors:!0}),c=Jn(ie({vertexColors:!0,sway:.02,rim:.3})),h=Jn(ie({vertexColors:!0,sway:.035,rim:.2})),f=[...Zc,...av()],u=N=>f.filter(W=>W.kind===N),d=xt(.16,.24,.9,0,.4,0,9),p=Cs([-.06,0,.06].map((N,W)=>new De(.026,.2+W%2*.1,3).translate(N,.1,W%2*.03))),x=Nt([...Array.from({length:5},(N,W)=>[new pe(.056,5,2).scale(1,.45,1).translate(Math.cos(W*1.257)*.065,.22,Math.sin(W*1.257)*.065),"#ffffff"]),[Bt(.038,0,.235,0,4),"#ffc845"],[xt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],_=[],M=li(23);for(let{x:N,y:W,r:et}of Object.values(ai))if(et)for(let ut=0;ut<16;ut++){let bt=M()*6.28,nt=et+8+M()*46,pt={x:N+Math.cos(bt)*nt,y:W+Math.sin(bt)*nt*.96,turn:M()*6,size:.5+M()*.6};Es(pt.x,pt.y)>46&&(ut%3?g:m).push(pt)}for(let N=0;N<40;N++){let W=Ue.left+60+M()*(Ue.right-Ue.left-120);m.push({x:W,y:ns(W)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let N=0;N<22;N++){let W=N/22*6.283+M()*.2;m.push({x:Te.x+Math.cos(W)*(Te.r+6),y:Te.y+Math.sin(W)*(Te.r+4),turn:M()*6,size:.45+M()*.5})}for(let N=0;N<34;N++){let W=N/34*6.283;m.push({x:qe.x+Math.cos(W)*(qe.rx+14),y:qe.y+Math.sin(W)*(qe.ry+12),turn:M()*6,size:.5+M()*.45})}for(let N of u("shroom"))for(let W=0;W<3;W++){let et=M()*6.28;_.push({x:N.x+Math.cos(et)*40,y:N.y+Math.sin(et)*36,turn:et,size:.9+M()*1.3})}let v=N=>i.geometry[N+"-far"],w={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],o,!0,v("prop-trunk")],y=[pi([[d,S(),!0,d],[r["prop-pine"],c,!0,v("prop-pine")]],u("pine"),60,w),pi([[lv(),h,!0,cv()]],u("bamboo"),50,{...w,tall:4}),pi([b,[r["prop-maple"],c,!0,v("prop-maple")]],u("maple"),60,w),pi([[r["prop-shroom"],a,!0,v("prop-shroom")]],u("shroom"),50,w),pi([[r["prop-acacia"],c,!0,v("prop-acacia")]],u("acacia"),40,w),pi([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],u("leafy"),50,w),pi([[dv(),c,!0,hv()]],[...u("palm"),{x:Te.x-34,y:Te.y-30,size:1.15,turn:1},{x:Te.x+38,y:Te.y-14,size:.95,turn:4}],30,w),pi([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),pi([[v("prop-bush"),ie({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),pi([[r["prop-morel"],l,!1]],_,60,{tall:.8,wide:.4}),pi([[p,ie({sway:.3,rim:.1}),!1]],Sm("tuft",n,.5,1.05),900,{tall:.3,wide:.2}),pi([[x,ie({vertexColors:!0,sway:.16,rim:.1}),!1]],Sm("bloom",n,.13,1),320,{tall:.3,wide:.2})];function S(){return Jn(ie({color:"#94694c"}))}for(let{meshes:N}of y)s.add(...N);let L=fv();s.add(ov(n),cf(qe),L,yv(l));let T=[{x:Ln.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:Ln.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:Ln.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:Ln.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let N of T)s.add(_v(N));let C=[0,1,2,3].map(N=>{let W=new vt(r["prop-fish"],l);return W.scale.setScalar(1.5-N*.2),W.visible=!1,s.add(W),W});t.add(s);let U={x:1e9,z:1e9},I=new ii,z=new Zt,V=1.7,O=[],k=new Xt(Em.village),B=new Xt;return{group:s,update(N,W,et,ut,bt,nt){let pt={x:et.x,z:et.z,...nt,tilt:et.tilt??0,slack:V};et.reach&&Object.assign(pt,{wide:et.reach,deep:et.reach,near:et.reach});let Pt=Math.hypot(pt.x-U.x,pt.z-U.z);if((!O.length&&(Pt>1.3||Math.abs(pt.wide-U.wide)>.8||Math.abs(pt.tilt-U.tilt)>.06)||Pt>4)&&(Object.assign(U,pt),pt.frustum=I.setFromProjectionMatrix(z.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse)),O=y.map(Dt=>()=>Dt.refill(pt)),Pt>4||et.filming)){for(let Dt of O)Dt();O=[]}for(let Dt of O.splice(0,3))Dt();let qt=As({x:as(et.x),y:ls(et.z)});if(k.lerp(B.set(Em[qt]),1-Math.exp(-N*1.4)),t.fog.color.copy(k),t.background.copy(k),L.material.uniforms.uAir.value.copy(k),L.visible=et.z>20||et.reach>40,!ut&&wm[qt]&&Math.random()<N*(qt==="maple"?9:5)){let Dt=wm[qt],xe=Dt[Math.floor(Math.random()*Dt.length)],Ht=et.x+(Math.random()-.4)*16,ne=et.z+(Math.random()-.6)*10;qt==="mushroom"?e.add("puff",Ht,.3+Math.random()*1.6,ne,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:xe}):e.add("flake",Ht,5,ne,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:xe})}Math.abs(et.x-mt(qe.x))<20&&C.forEach((Dt,xe)=>{let Ht=W/(5200+xe*1100)+xe*1.7,ne=.3+xe*.15;Dt.position.set(mt(qe.x)+Math.cos(Ht)*qe.rx/ge*ne,-.12,gt(qe.y)+Math.sin(Ht)*qe.ry/ge*ne),Dt.rotation.y=-Ht});let Rt=Math.abs(et.x-mt(qe.x))<20;for(let Dt of C)Dt.visible=Rt}}}var sr=6e4,th={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:sr},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*sr},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*sr},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*sr},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*sr},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*sr},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*sr}},hf={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12}},Mv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([i,[t,e]])=>["meat-"+i,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),AE={...th,...hf,...Mv};var Ps=6;function uf(i,t){if(!i)return null;let{grow:e}=th[i.crop],n=i.pest?e*i.pest:e,s=Math.min(n,i.growth+Math.max(0,Math.min(t,i.wetUntil)-i.at)),r=s>=e,o=!!i.pest&&s>=n;return{growth:s,share:s/e,ripe:r,worm:o,dry:!r&&t>=i.wetUntil,left:e-s}}function Am(i,t,e){if(!i)return e?"sow":null;let n=uf(i,t);return n.ripe?e?"harvest":null:n.worm?"worm":n.dry?"water":null}var Ye={net:330,left:190,right:470,top:1520,bottom:1645};var Rm=({x:i,y:t},e=0)=>i>Ye.left-e&&i<Ye.right+e&&t>Ye.top-e&&t<Ye.bottom+e;var PE=5*6e4;var Kn={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},ba=Object.entries(Kn).flatMap(([i,{region:t,count:e}])=>Array.from({length:e},(n,s)=>({id:i+"-"+s,kind:i,region:t})));var ff=9e3,Cm=(i,t,e)=>li(i*7919+t*104729+e*31)();function Pm(i,t){let{region:e,kind:n}=ba[i],s=ai[e],r=Cm(i,t,1)*Math.PI*2,o=Math.sqrt(Cm(i,t,2))*(s.r-(Kn[n].big?55:20));return{x:s.x+Math.cos(r)*o,y:s.y+Math.sin(r)*o}}function eh(i,t){let e=t+i*2371,n=Math.floor(e/ff),s=e-n*ff,r=Pm(i,n),o=Pm(i,n+1),a=Math.hypot(o.x-r.x,o.y-r.y),l=Kn[ba[i].kind].pace,c=Math.min(ff*.8,a/l*1e3),h=Math.min(1,s/c),f=h<1;return{x:r.x+(o.x-r.x)*h,y:r.y+(o.y-r.y)*h,vx:(o.x-r.x)/(a||1),vy:(o.y-r.y)/(a||1),speed:f?a/c*1e3:0}}var vv=15e4,df=(()=>{let i=li(4711),t=[];for(let[e,{region:n}]of Object.entries(hf)){if(!n)continue;let s=ai[n];for(let r=0,o=0;o<(n==="beach"?5:9)&&r<400;r++){let a=i()*Math.PI*2,l=60+i()*400,c=Math.round(s.x+Math.cos(a)*l),h=Math.round(s.y+Math.sin(a)*l);n==="beach"&&(h<1450||ss({x:c,y:h})||Rm({x:c,y:h},20)||Math.abs(c-rn.x)<50)||!cm(c,h)||t.some(f=>Math.hypot(f.x-c,f.y-h)<70)||(t.push({x:c,y:h,kind:e,region:n}),o++)}}return t})();function Im(i,t){let e=Math.floor((t+i*13007)/vv);return{cycle:e,kind:li(i*599+e*8191)()<.09?"crystal":df[i].kind}}var cs=(i,t,e,n,s=.16,r=.7,o="#6fb84d")=>[new pe(1,7,5).scale(s,.025,s*.38).translate(s*.8,0,0).rotateZ(r).rotateY(n).translate(i,t,e),o],On=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),bv={carrot:[()=>On(7,(i,t)=>cs(0,.04,0,i,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new De(.1,.26,9).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[Bt(.1,0,.15,0,9),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>[...On(9,(i,t)=>cs(0,.08,0,i,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a"))],()=>On(5,i=>[new De(.075,.15,8).rotateX(Math.PI).translate(Math.cos(i)*.22,.12,Math.sin(i)*.22),"#f0455a"]).concat(On(5,i=>[Bt(.05,Math.cos(i)*.22,.2,Math.sin(i)*.22,6).scale(1,1,1),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[xt(.02,.03,.8,0,.4,0,6),"#b98350"],...On(12,(i,t)=>cs(0,.16+t*.05,0,i*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>On(6,(i,t)=>[Bt(.095,Math.cos(i)*.17,.24+t%3*.19,Math.sin(i)*.17,9),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]]],corn:[()=>[[xt(.035,.05,1.15,0,.57,0,7),"#7cbb52"],...On(8,(i,t)=>cs(0,.15+t*.11,0,i*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[Bt(.05,0,1.18,0,6),"#f3d98b"]],()=>[0,2.6].flatMap((i,t)=>[[new ln(.075,.17,4,9).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(i),"#ffd447"],[new ln(.07,.08,3,7).rotateZ(-.3).translate(.085,.47+t*.2,0).rotateY(i),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]]],sunflower:[()=>[[xt(.03,.045,1.15,0,.57,0,7),"#6fae4a"],...On(5,(i,t)=>cs(0,.25+t*.15,0,i*2,.24,.3))],()=>[[new we(.15,.13,.08,14).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...On(12,i=>[new pe(1,6,4).scale(.12,.05,.03).translate(.21,0,0).rotateZ(i).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]]],pumpkin:[()=>[...On(7,(i,t)=>cs(Math.cos(i)*.15,.1,Math.sin(i)*.15,i,.2,.3,t%2?"#5c9f48":"#78b95a")),[new ye(.3,.02,5,18).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...On(7,i=>[new pe(.17,9,7).scale(1,1.05,1).translate(Math.cos(i)*.13,.2,Math.sin(i)*.13),i>3?"#f58a2e":"#ff9b3d"]),[xt(.025,.045,.14,0,.43,0,6),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>[...On(8,(i,t)=>cs(Math.cos(i)*.2,.08,Math.sin(i)*.2,i,.19,.25,t%2?"#4f9c4a":"#6cb65a"))],()=>[[new pe(.27,16,12).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...On(7,i=>[new ye(.262,.022,5,20,Math.PI).rotateY(i/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]]},pf={};function Sv(i){if(pf[i])return pf[i];let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.fillStyle="#fffdf6",e.strokeStyle="#8b6a4c",e.lineWidth=5,e.beginPath(),e.arc(48,46,38,0,7),e.fill(),e.stroke(),e.font="46px system-ui",e.textAlign="center",e.textBaseline="middle",e.fillText(i,48,50);let n=new qn(t);return n.colorSpace=Ze,pf[i]=new zr({map:n,depthTest:!1,transparent:!0})}function Ev(){let i=new ce,t=ie({vertexColors:!0}),e=(s,r,o)=>{let a=new Pn([new dt(-s/2,0),new dt(s/2,0),new dt(s*.34,r*.62),new dt(0,r),new dt(-s*.34,r*.62)]);return new Si(a,{depth:o,bevelEnabled:!1}).translate(0,0,-o/2)};i.add(new vt(Nt([[Mt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[Mt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[Mt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[Mt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[Mt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[Mt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[Mt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[Mt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[Mt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[Mt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[xt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new pe(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new ye(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,o])=>[new we(.3,.3,.56,14).rotateZ(1.57).translate(s,r,o),"#f0cc6a"])]),t));let n=new vt(Nt([...On(4,s=>[Mt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[Bt(.13,0,0,.03,9),"#b98350"]]),t);return n.position.set(2.05,2.75,.5),i.add(n),i.position.set(mt(Hi.x),0,gt(Hi.y)),{group:i,mill:n}}var wv=()=>Nt([[xt(.045,.05,1.5,0,.75,0,7),"#a97a50"],[xt(.035,.035,1.2,0,0,0,7).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[Mt(.5,.56,.26,0,.86,0,.1),"#5f9fd0"],[Mt(.44,.2,.22,0,1.05,0,.08).translate(-.34,-.03,0),"#5f9fd0"],[Mt(.44,.2,.22,0,1.05,0,.08).translate(.34,-.03,0),"#5f9fd0"],[Bt(.24,0,1.4,0,12),"#f4d9a0"],[xt(.42,.44,.04,0,1.55,0,16),"#dcae5c"],[xt(.16,.24,.24,0,1.68,0,12),"#e7bd6c"],[Bt(.032,.09,1.43,.22,6),"#4a3a33"],[Bt(.032,-.09,1.43,.22,6),"#4a3a33"],[new De(.035,.13,6).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[Mt(.13,.13,.03,.12,.8,.14,.02),"#ffd35e"]]);function Lm(i,t){let e=new ce,n=ie({vertexColors:!0}),s=ie({vertexColors:!0,sway:.04}),r=Nt([[Mt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(T=>[Mt(1.22,.07,.16,0,.12,T,.035,1),"#ffffff"])]),o=Nt([[Mt(5.5,.05,3.9,0,.005,0,.02),"#d9b878"],...[-1,1].flatMap(T=>[[Mt(5.6,.1,.1,0,.06,T*1.93,.04),"#b98350"],[Mt(.1,.1,3.9,T*2.76,.06,0,.04),"#b98350"]])]),a=new Le(r,ie(),oi.length*Ps),l=new Le(o,Ai(n),oi.length);a.receiveShadow=l.receiveShadow=!0;let c=new Zt,h=new Ne,f=new P(0,1,0),u=new Xt,d=(T,C,U,I,z,V,O)=>T.setMatrixAt(C,c.compose(new P(U,I,z),h.setFromAxisAngle(f,V),new P(O,O,O)));oi.forEach((T,C)=>{d(l,C,mt(T.x),0,gt(T.y),0,1);for(let U=0;U<Ps;U++){let I=Yc(C,U);d(a,C*Ps+U,mt(I.x),0,gt(I.y),0,1),a.setColorAt(C*Ps+U,u.set("#b98a62"))}}),a.computeBoundingSphere(),l.computeBoundingSphere(),e.add(l,a);let p={};for(let[T,[C,U,I]]of Object.entries(bv)){let z=oi.length*Ps*I.length;p[T]={places:I,meshes:[new Le(Nt(C()),s,z),new Le(Nt(U()),s,z)]};for(let V of p[T].meshes)V.count=0,V.frustumCulled=!1,V.castShadow=!0,V.customDepthMaterial=hi.repeated,e.add(V)}let x=new Le(Nt([[xt(.02,.025,.14,0,.07,0,5),"#8ccb62"],cs(0,.13,0,.3,.1,.4,"#93d468"),cs(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);x.count=0,x.frustumCulled=!1;let m=Nt([[xt(.04,.05,.8,0,.4,0,7),"#96633f"],[Mt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),g=oi.map(({x:T,y:C})=>{let U=new ce,I=new vt(new sn(1.26,.32));return I.position.set(0,.86,.04),U.add(new vt(m,n),I),U.position.set(mt(T-88),0,gt(C-82)),U.visible=!1,U.face=I,e.add(U),U}),{group:_,mill:M}=Ev();e.add(x,_);for(let[T,C,U]of[[590,830,.3],[296,838,-.2]]){let I=new vt(wv(),n);I.position.set(mt(T),0,gt(C)),I.rotation.y=U,T===590&&(I.position.x+=1.6),I.castShadow=!0,e.add(I)}_.traverse(T=>{T.isMesh&&(T.castShadow=!0)});let v={pinecone:i.geometry["prop-pinecone"],mushroom:i.geometry["prop-morel"],bamboo:Nt([[new De(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new De(.14,.22,9).translate(0,.11,0),"#a5764c"],[new De(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:Nt([[new pe(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new pe(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[xt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:Nt([...[-1.1,-.55,0,.55,1.1].map((T,C)=>[new De(.09,.3-Math.abs(C-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(T).translate(0,.16,0),C%2?"#f0683a":"#e44c35"]),[xt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:Nt([...[-2,-1,0,1,2].map(T=>[new pe(1,8,6).scale(.055,.19-Math.abs(T)*.018,.07).translate(0,.15,0).rotateZ(T*-.36).translate(0,.03,0),T%2?"#ffb7a3":"#ffe1d2"]),[Bt(.07,0,.05,0,8),"#ff9d86"]]),starfish:Nt([...[0,1,2,3,4].map(T=>[new De(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(T*1.2566),T%2?"#ff9a4d":"#ff8438"]),[Bt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(T=>[Bt(.018,Math.sin(T*-1.2566)*.13,Math.cos(T*1.2566)*.13,.045,5),"#fff0d8"])].map(([T,C])=>[T.translate(0,.24,0),C])),crystal:Nt([[new si(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new si(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new si(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]])},w=ie({vertexColors:!0,rim:.6}),b=df.map(T=>{let C=new vt(v[T.kind],w);return C.position.set(mt(T.x),0,gt(T.y)),C.castShadow=!0,e.add(C),C}),y=new Map;t.add(e);let S=0;function L(T,C,U){let I=0,z=Object.fromEntries(Object.keys(p).map(O=>[O,0])),V=new Set;for(let O=0;O<oi.length*Ps;O++)a.setColorAt(O,u.set("#c79d70"));g.forEach(O=>{O.visible=!1});for(let{id:O,field:k,beds:B}of T.fields){g[k].visible=!0;let N=O===U;B.forEach((W,et)=>{let ut=Yc(k,et),bt=mt(ut.x),nt=gt(ut.y),pt=k*Ps+et;if(!W){a.setColorAt(pt,u.set(N?"#b98358":"#c0946a"));return}let Pt=uf(W,C),{places:qt,meshes:Rt}=p[W.crop];a.setColorAt(pt,u.set(W.fed?Pt.dry?"#8a5f45":"#67442f":Pt.dry?"#b07b50":"#83593e")),qt.forEach(([ne,de],ft)=>{let Ct=pt*1.3+ft*2.1;if(Pt.share<.16){I<220&&d(x,I++,bt+ne,.14,nt+de,Ct,.7+Pt.share*4);return}let q=.38+.62*Math.min(1,Pt.share*1.08),lt=z[W.crop]++;d(Rt[0],lt,bt+ne,.13,nt+de,W.crop==="sunflower"?0:Ct,q),d(Rt[1],lt,bt+ne,.13,nt+de,W.crop==="sunflower"?0:Ct,q*Math.min(1,Math.max(.001,(Pt.share-.55)/.42)))});let Dt=Am(W,C,N),xe={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:th[W.crop].icon}[Dt];if(!xe)return;V.add(pt);let Ht=y.get(pt);Ht||(Ht=new Do,Ht.renderOrder=4,y.set(pt,Ht),e.add(Ht)),Ht.material=Sv(xe),Ht.visible=!0,Ht.position.set(bt,1.25,nt)})}for(let[O,k]of y)V.has(O)||(k.visible=!1);for(let[O,{meshes:k}]of Object.entries(p))for(let B of k)B.count=z[O],B.instanceMatrix.needsUpdate=!0;x.count=I,x.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0}return{refresh(){S=0},update(T,C,U,I,z,V){M.rotation.z=T/1400;let O=U.z>4&&U.z<34&&U.x>-24&&U.x<24;if(O&&T-S>400){S=T,L(I,C,V);for(let{id:k,field:B}of I.fields){let N=k===V?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":z.get(k)??"",{face:W}=g[B];W.text!==N&&(W.text=N,W.material.map?.dispose(),W.material.dispose(),W.material=ir(N,{width:320,height:80,font:"bold 38px system-ui"}))}}if(O){for(let[k,B]of y)if(B.visible){let N=.52+Math.sin(T/260+k)*.035;B.scale.set(N,N,1)}}b.forEach((k,B)=>{let{x:N,z:W}=k.position;if(Math.abs(N-U.x)>17||Math.abs(W-U.z)>20){k.visible=!1;return}let{cycle:et,kind:ut}=Im(B,C);k.visible=I.taken[B]!==et,k.geometry=v[ut],k.position.y=.06+Math.abs(Math.sin(T/420+B))*.09,k.rotation.y=T/1300+B,k.scale.setScalar(ut==="crystal"?1.5:1.35)})}}}var Tv=900;var Dm=i=>i/Tv*1e3;function Nm(i,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...eh(i,t),speed:0,gone:!0};let n=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!n||t<n.start||t>=n.back)return eh(i,t);let s=t<n.end,r=s?n.to:eh(i,n.back),o=s?n:n.to,a=s?n.start:n.end,l=s?n.end:n.back,c=(t-a)/(l-a),h=Math.hypot(r.x-o.x,r.y-o.y);return{x:o.x+(r.x-o.x)*c,y:o.y+(r.y-o.y)*c,vx:(r.x-o.x)/(h||1),vy:(r.y-o.y)/(h||1),speed:h/(l-a)*1e3,scared:s}}var Av={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},Um=(i,t,e,n)=>new pe(i,12,9).translate(t,e,n);function Fm(i,t){let e=Jn(ie({vertexColors:!0,rim:.3})),n=ba.map(({id:s,kind:r},o)=>{let a=Av[r],l=new ce,c=T=>i.geometry["beast-"+r+"-"+T],h=(T,C)=>{let U=new vt(c(T),e);return U.castShadow=!0,C.add(U),U},f=h("body",l),u=h("head",l);u.position.set(...a.neck);let[d,p,x,m]=a.eyes,[g,_,M]=a.blush,v=new vt(eo("eyes-"+r,()=>[1,-1].flatMap(T=>[[Um(m,T*d,p,x).scale(1,1,1),"#33262b"],[Um(m*.36,T*d-m*.25,p+m*.42,x+m*.78),"#ffffff"],[new pe(1,10,6).scale(m*1.1,m*.65,m*.5).translate(T*g,_,M),"#ff9d94"]])),e);u.add(v);let[w,b,y,S]=a.legs,L=(r==="monkey"?[[1,y],[-1,y]]:[[1,y],[-1,y],[1,S],[-1,S]]).map(([T,C])=>{let U=h("leg",l);return U.position.set(T*w,b,C),U});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:o,root:l,body:f,head:u,legs:L,heading:o,phase:0,happy:0,look:0}});return{list:n,cheer(s,r){let o=n.find(a=>a.id===s);return o&&(o.happy=r+2200),o},update(s,r,o,a,l,c,h,f){for(let u of n){let d=Nm(u.index,o,h.beasts[u.id]),p=mt(d.x),x=gt(d.y),{root:m,head:g,legs:_,kind:M}=u;if(u.x=d.x,u.y=d.y,m.visible=!d.gone&&Math.abs(p-a.x)<20&&Math.abs(x-a.z)<24,f(u.id,o)&&m.visible&&(u.born=r),!m.visible)continue;let{tall:v,big:w}=Kn[M],b=d.speed>0,y=r<u.happy,S=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,L=b?Math.atan2(d.vx,d.vy):y&&l?Math.atan2(l.x-d.x,l.y-d.y):u.heading;u.heading+=Math.atan2(Math.sin(L-u.heading),Math.cos(L-u.heading))*(1-Math.exp(-s*(w?3.5:7))),u.phase+=s*(b?d.speed/(w?9:6.5):0);let T=Math.sin(u.phase),C=r/1e3+u.index*1.7;_.forEach((B,N)=>{B.rotation.x+=((b?T*(N===0||N===3?.5:-.5):0)-B.rotation.x)*Math.min(1,s*12)});let U=y?Math.abs(Math.sin(r/150))*(w?.12:.3):b?Math.abs(T)*.04:0;m.position.set(p,U,x),m.rotation.set(0,u.heading,b?T*.025:0);let I=(r-(u.born??-9999))/420,z=u.size??=m.scale.x;m.scale.setScalar(z*(I<1?Math.max(.05,I*(2-I)):1));let V=1+Math.sin(C*2)*.012;u.body.scale.set(V,V,1);let O=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-u.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-u.heading)))):Math.sin(C*.6)*.25;u.look+=(O-u.look)*Math.min(1,s*4);let k=!b&&!S&&Math.sin(C*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=u.look,g.rotation.x+=((y?-.18+Math.sin(r/110)*.12:k+Math.sin(C*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=y?Math.sin(r/130)*.1:0,c.add(p,x,w?1.25:v>1.2?.62:.5)}}}}var nh={puff:130,heart:48,flake:180};function ih(i,t){let e=new sn(.11,.07),n={puff:new Le(new pe(.1,9,7),ie({rim:.1}),nh.puff),heart:new Le(i.geometry["prop-heart"],new He({vertexColors:!0}),nh.heart),flake:new Le(e,new He({side:mn}),nh.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(n))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(fa),t.add(d);let r=new Zt,o=new Ne,a=new Vn,l=new P,c=new P,h=new Xt;function f(d,p,x,m,{vx:g=0,vy:_=0,vz:M=0,life:v=1,size:w=1,color:b="#ffffff",gravity:y=0,drag:S=0,grow:L=0}={}){s[d].length>=nh[d]&&s[d].shift(),s[d].push({x:p,y:x,z:m,vx:g,vy:_,vz:M,life:v,age:0,size:w,color:b,gravity:y,drag:S,grow:L,spin:Math.random()*6})}let u=d=>(Math.random()-.5)*2*d;return{add:f,dust(d,p){f("puff",d+u(.06),.06,p+u(.06),{vx:u(.25),vy:.35,vz:u(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(d,p,x,m,g=9){for(let _=0;_<g;_++)f("puff",d,p,x,{vx:u(1.7),vy:.5+Math.random()*1.6,vz:u(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[_%m.length],gravity:3.4})},hearts(d,p,x,m=1){for(let g=0;g<m;g++)f("heart",d+u(.45),p+Math.random()*.3,x+u(.3),{vx:u(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,x,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let _=0;_<m;_++)f("flake",d+u(.7),p+Math.random()*.4,x+u(.5),{vx:u(.9),vy:1.5+Math.random()*1.6,vz:u(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,x){f("flake",d,p,x,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,x]of Object.entries(s)){let m=n[p];if(m.visible=x.length>0,!!m.visible){for(let g=x.length-1;g>=0;g--){let _=x[g];if(_.age+=d,_.age>=_.life||_.y<-.05){x.splice(g,1);continue}_.vy-=_.gravity*d;let M=Math.exp(-_.drag*d);_.vx*=M,_.vz*=M,_.drag&&(_.vy*=M),_.x+=_.vx*d,_.y+=_.vy*d,_.z+=_.vz*d}x.forEach((g,_)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?a.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?a.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):a.set(0,0,0),m.setMatrixAt(_,r.compose(l.set(g.x,g.y,g.z),o.setFromEuler(a),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(_,h.set(g.color))}),m.count=x.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,x.length*g.itemSize),g.needsUpdate=!0)}}}}}var Ge=(i,t,e,n,s,r)=>{i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fillStyle=r,i.fill()};function so(i,t,e){i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()}function rr(i,t,e,n){i.beginPath(),i.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)i.bezierCurveTo(...t.slice(s,s+3).flat());i.lineCap="round",i.lineWidth=e,i.strokeStyle=n,i.stroke()}var sw=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function Om(i,t,e,n,s){i.save(),i.translate(e,n),i.scale(s/48,s/48);let r="#443d32",o="#e6b954",a="#c95d47",l="#59845d";if(t==="bau")rr(i,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),Ge(i,5,-16,4,2,l),Ge(i,0,-6,7,7,"#b3974e"),Ge(i,0,7,11,10,"#cfab54"),Ge(i,-2,-7,4,5,"#e4c572"),Ge(i,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])rr(i,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,a);Ge(i,c*13,-7,5,5,a),so(i,[[c*17,-7],[c*18,-16],[c*12,-10]],a),so(i,[[c*13,-9],[c*10,-15],[c*10,-8]],a)}Ge(i,0,2,12,8,a),Ge(i,-2,0,7,4,"#df8060");for(let c of[-4,4])Ge(i,c,-5,1.6,1.8,r)}else if(t==="tom"){rr(i,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])Ge(i,c,h,1.2,2.5,"#b9654f");so(i,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],a),Ge(i,-10,-7,5,4,"#e69578"),Ge(i,-12,-8,1.2,1.2,r),rr(i,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,a)}else if(t==="ca")so(i,[[-8,0],[-18,-8],[-17,8]],"#458579"),so(i,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),Ge(i,2,0,13,8,"#75a894"),Ge(i,6,2,7,4,"#b5cba3"),Ge(i,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])Ge(i,c,-3+c/4,3,7,l);Ge(i,-1,3,11,8,"#cb8954"),Ge(i,-4,1,6,4,"#e0ae65"),Ge(i,8,-5,6,7,"#edc680"),Ge(i,8,-12,5,2.7,a),so(i,[[13,-6],[19,-4],[13,-2]],o),Ge(i,10,-7,1.2,1.2,r);for(let c of[-3,3])rr(i,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])rr(i,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),rr(i,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),Ge(i,c*9,-3,5,3,"#bc885b");Ge(i,0,3,8,11,"#c39764"),Ge(i,0,9,5,4,"#ebd0a0");for(let c of[-3,3])Ge(i,c,1,1.3,1.6,r);Ge(i,0,8,2,1.6,r)}i.restore()}var mf=760,Sa=390;var Rv={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},Bm={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},sh;function zm(i){if(sh)return sh;let t=ie({vertexColors:!0}),e=new Map,n=new vt(Nt([[xt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[xt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[Bt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new vt(Nt([[xt(.075,.04,.8,0,.4,0,9),"#b98350"],[Bt(.076,0,.8,0,9),"#cb9762"]]),t),r=new vt(Nt([[xt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[xt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[xt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[xt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new ye(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),o=new vt(Nt([[xt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[xt(.2,.2,.035,0,.2,0,12),"#b98048"],[new ye(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[Bt(.08,.07,.24,.03,8),"#f2503f"],[Bt(.075,-.07,.24,.05,8),"#ff9b3d"],[Bt(.07,0,.25,-.07,8),"#8fcb61"]]),t),a=new vt(Nt([...[0,1,2,3,4].map(f=>[new pe(.09,9,7).scale(1,.5,1).translate(Math.cos(f*1.257)*.1,0,Math.sin(f*1.257)*.1),"#ff9dbb"]),[Bt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new vt(Nt([[xt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new De(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new vt(Nt([[Mt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(f=>[Mt(.07,.012,.15,f,.012,0,.004),"#e88b72"])]),t),h=new vt(Nt([[new ye(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new ye(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[xt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(f=>[Bt(.04,.2,f*.455,0,7),"#ffd35e"])]),t);return sh={paint:t,rod:n,bow:h,club:s,can:r,blossom:a,pen:l,ticket:c,make(f){if(f==="\u{1F9FA}")return o.clone();if(f==="\u{1F338}"||f==="flower")return a.clone();let u={slipper:"slipper",poop:"poop"}[f]??Rv[f];if(u)return new vt(i.geometry["prop-"+u],t);let d=Bm[f]?f:"\u{1F420}";if(!e.has(d)){let[p,x]=Bm[d];e.set(d,ie({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${x}), smoothstep(.36, .66, pale));`}))}return new vt(i.geometry["prop-fish"],e.get(d))}},sh}var Is={carry:i=>(i.rotation.set(1.15,.3,0),i.position.set(.02,.04,.2),i.scale.setScalar(1.45),i),haul:i=>(i.rotation.set(0,0,-.2),i.position.set(.06,-.34,0),i.scale.setScalar(1.35),i),rod:i=>(i.rotation.set(2.18,0,0),i.position.set(-.06,0,0),i),can:i=>(i.rotation.set(1.3,0,0),i.position.set(-.05,-.02,.12),i.scale.setScalar(1.35),i),club:i=>(i.rotation.set(2.5,0,0),i),bow:i=>(i.setRotationFromMatrix(new Zt().makeBasis(new P(0,-1,0),new P(0,0,1),new P(-1,0,0))),i.position.set(0,.6,.02),i.scale.setScalar(1.3),i),pen:i=>(i.rotation.set(.9,0,.4),i.position.set(-.05,-.02,.08),i)};var Cv=["\u2660","\u2663","\u2666","\u2665"],Pv=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],Ls=.62;function rh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new qn(n);return s.colorSpace=Ze,s.anisotropy=4,s}function Iv(){let i=new Pn,t=.29,e=.41,n=.045;i.moveTo(-t+n,-e),i.lineTo(t-n,-e),i.quadraticCurveTo(t,-e,t,-e+n),i.lineTo(t,e-n),i.quadraticCurveTo(t,e,t-n,e),i.lineTo(-t+n,e),i.quadraticCurveTo(-t,e,-t,e-n),i.lineTo(-t,-e+n),i.quadraticCurveTo(-t,-e,-t+n,-e);let s=new $o(i,4),r=s.attributes.uv,o=s.attributes.position;for(let f=0;f<r.count;f++)r.setXY(f,(o.getX(f)+t)/(2*t),(o.getY(f)+e)/(2*e));let a=s.clone().rotateY(Math.PI),l=(f,u)=>{f.fillStyle=u,f.fillRect(0,0,128,180)},c=new He({map:rh(128,180,f=>{l(f,"#fff6df"),f.fillStyle="#d9606b",f.beginPath(),f.roundRect(9,9,110,162,12),f.fill(),f.fillStyle="#f2a0a4";for(let u=0;u<6;u++)for(let d=0;d<4;d++)f.beginPath(),f.arc(26+d*25,27+u*25,6,0,7),f.fill();f.fillStyle="#fff6df",f.beginPath(),f.arc(64,90,25,0,7),f.fill(),f.fillStyle="#d9606b",f.font="34px system-ui",f.textAlign="center",f.fillText("\u273F",64,102)})}),h=new Map;return f=>{if(f!==void 0&&!h.has(f)){let x=Pv[Math.floor(f/4)],m=Cv[f%4];h.set(f,new He({map:rh(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=f%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(x,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let u=new ce,d=new vt(s,f===void 0?c:h.get(f)),p=new vt(a,c);return d.position.z=.004,u.add(d,p),u}}function km({library:i,items:t,contactShadows:e,lights:n}){let s=new gs;n(s).position.set(-4,7,7);let o=new pn(30,mf/Sa,.5,60);o.position.set(0,4.9,10.4),o.lookAt(0,.62,0),o.updateMatrixWorld();let a=e(s,12),l=ih(i,s),c=Iv(),h=new ce,f=new ce;s.add(h,f);let u=ie({vertexColors:!0}),d=new Le(Nt([[new pe(.62,26,10).scale(1,.16,1),"#ffffff"]]),ie({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,x=new Map,m=[],g=new qs,_=new P,M=new Zt,v,w=[],b,y=new Map,S=1,L=new P,T=1,C=!1,U="",I=[],z,V,O=[],k="",B=0,N,W;function et(q,lt,Q){return g.setFromCamera(new dt(q/mf*2-1,1-lt/Sa*2),o),g.ray.intersectPlane(new Rn(new P(0,1,0),-Q),new P)}function ut(){if(h.clear(),!v)return;let q=xn[v].color,lt=et(380,120,Ls),Q=et(380,{baucua:338,loto:252}[v]??304,Ls);L=lt.clone().lerp(Q,.5);let yt=(Q.z-lt.z)/2,ht=L.clone().project(o),St=et(v==="baucua"?606:590,(1-ht.y)/2*Sa,Ls).x,zt=new Xt(q),kt="#"+zt.clone().lerp(new Xt("#fff"),.28).getHexString(),H=new vt(Nt([[xt(1,1.01,.14,0,0,0,64),"#b77a4a"],[xt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[xt(.94,.94,.02,0,.075,0,64),kt],[xt(.925,.925,.022,0,.076,0,64),q],[xt(.8,.8,.024,0,.0765,0,64),kt],[xt(.79,.79,.026,0,.0768,0,64),q],[xt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),u);H.scale.set(St,1,yt),H.position.set(L.x,Ls-.09,L.z),h.add(H);let fe=et(380,96,0),te=et(380,378,0),ee=new vt(Nt([[xt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[xt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[xt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[xt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),u),Et=fe.z+(te.z-fe.z)/2,Ae=new P(0,0,Et).project(o);if(ee.scale.set(et(738,(1-Ae.y)/2*Sa,0).x,1,(te.z-fe.z)/2),ee.position.z=Et,h.add(ee),T=Math.min(1.25,St/3),v==="baucua"){N??=new ui(i,"panda",{seed:8}),N.dress({hat:"cone",top:"vest"});let $t=et(380,122,0);N.root.position.set($t.x,.12,$t.z),N.root.scale.setScalar(S*.96),s.add(N.root);let oe=et(380,158,Ls),D=new vt(Nt([[xt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[xt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),u);D.position.copy(oe),h.add(D),W=new vt(Nt([[new pe(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new ye(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[Bt(.09,0,.53,0),"#f4c65f"]]),u),W.userData.home=oe,h.add(W)}else N?.root.removeFromParent(),W=null}function bt(){o.updateMatrixWorld();let q=et(380,318,0),lt=q.clone().applyMatrix4(o.matrixWorldInverse).z;S=.275*2*-lt*Math.tan(o.fov/2*Math.PI/180)/1.9,y=new Map(w.map(Q=>{let yt=et(Q.x,Q.y,0),ht=Q.y>300;return[Q.id,{x:yt.x,z:yt.z,heading:ht?Q.x>380?-.75:.75:Math.atan2(-yt.x*.75,3.4-yt.z*.4)}]})),ut(),U=k="",z=void 0}let nt=q=>(x.has(q)||x.set(q,{}),x.get(q));function pt(){x.clear();for(let q of m)q.mesh?.removeFromParent();m.length=0,f.clear(),I=[],O=[],V=null,U=k="",z=void 0}function Pt(q,lt,Q){(v!==q||b?.round!==Q?.round)&&pt();let yt=q+JSON.stringify(lt.map(({id:St,x:zt,y:kt})=>[St,zt,kt])),ht=yt!==Pt.layout;if(Pt.layout=yt,v=q,w=lt,b=Q,!v){for(let St of p.values())St.dispose();p.clear(),l.clear();return}ht&&bt()}function qt(q,lt){if(!w.some(yt=>yt.id===q.id))return;let Q=nt(q.id);if((q.kind==="slam"||q.kind==="draw")&&(Q.motion={start:lt,kind:q.kind}),q.kind==="draw"&&m.push({icon:"card",target:q.id,at:lt,duration:420,arc:.8}),q.kind==="mark"&&(Q.writing=lt+850),q.kind==="emoji"&&(Q.emoji={value:q.value,until:lt+2450,since:lt}),q.kind==="deal"){let yt=Math.min(13,q.count);Q.dealing=lt+650+yt*q.targets.length*27;for(let ht=0;ht<yt;ht++)q.targets.forEach((St,zt)=>m.push({icon:"card",id:q.id,target:St,at:lt+130+(ht*q.targets.length+zt)*27,duration:370,arc:.55}))}q.kind==="kinh"&&(Q.cheering=lt+1350,Q.since=lt,q.targets.forEach((yt,ht)=>m.push({icon:"poop",id:q.id,target:yt,at:lt+410+ht*410,duration:450,arc:1.3,hit:"poop"}))),q.kind==="prank"&&Object.hasOwn(tr,q.action)&&(Q.toss=lt,m.push({icon:q.action,id:q.id,target:q.target,at:lt+120,duration:470,arc:1.4,hit:q.action}))}function Rt(q){let lt=v==="tienlen"&&b?.last?.cards||[],Q=lt.join();if(Q!==U){U=Q;for(let kt of I)kt.mesh.removeFromParent();let yt=y.get(b?.last?.id)??{x:0,z:3},ht=1.4*T*Math.min(1,2/o.aspect),St=et(380,228,Ls),zt=Math.min(.5*ht,4.4*T/Math.max(1,lt.length));I=lt.map((kt,H)=>{let fe=c(kt),te=H-(lt.length-1)/2;return f.add(fe),{mesh:fe,from:yt,size:ht,x:St.x+te*zt,z:St.z+Math.abs(te)*.015,tilt:-te*.035,order:H,at:q+H*28}})}for(let yt of I){let ht=Math.min(1,Math.max(0,(q-yt.at)/330)),St=1-(1-ht)**3;yt.mesh.position.set(yt.from.x+(yt.x-yt.from.x)*St,Ls+.26*yt.size+yt.order*.006+Math.sin(St*Math.PI)*.9,yt.from.z+(yt.z-yt.from.z)*St),yt.mesh.rotation.set(-.72,(1-St)*5,yt.tilt),yt.mesh.scale.setScalar((.5+St*.5)*yt.size)}}function Dt(q){let lt=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(lt!==z&&(z=lt,V?.mesh.removeFromParent(),V=null,lt!==void 0)){let ht=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],St=rh(256,128,kt=>{kt.fillStyle=ht[lt%5],kt.fillRect(0,0,256,128);for(let H of[64,192])kt.fillStyle="#fffaf0",kt.beginPath(),kt.arc(H,64,37,0,7),kt.fill(),kt.fillStyle="#3a3340",kt.font="bold 44px system-ui",kt.textAlign="center",kt.fillText(lt,H,80)}),zt=new vt(new pe(.46,28,18).rotateY(Math.PI),new xs({map:St,gradientMap:u.gradientMap}));f.add(zt),V={mesh:zt,born:q,map:St}}if(!V)return;let Q=(q-V.born)/700,yt=Q<1?Math.abs(Math.cos(Q*Math.PI*2.5))*(1-Q)*1.5:0;V.mesh.position.set(L.x,Ls+.46+yt,L.z+.1),V.mesh.rotation.set(-.32,Q<1?(1-Q)*7:Math.sin(q/900)*.16,0)}function xe(q,lt){if(v!=="baucua")return;let Q=b?.phase==="shake",yt=b?.phase==="result"&&b.dice,ht=W.userData.home,St=Q&&!C?Math.sin(q/48):0,zt=yt?b.round+b.dice.join():"";if(zt!==k){k=zt,B=q;for(let fe of O)fe.removeFromParent();O=[],yt&&(O=b.dice.map((fe,te)=>{let ee=ne.get(fe)??rh(128,128,$t=>{$t.fillStyle="#fff8e8",$t.fillRect(0,0,128,128),Om($t,fe,64,66,118)});ne.set(fe,ee);let Et=new xs({map:ee,gradientMap:u.gradientMap}),Ae=new vt(Ht,Et);return Ae.userData={x:ht.x+(te-1)*.78,z:ht.z+.12},f.add(Ae),Ae}))}let kt=Math.min(1,(q-B)/420),H=yt?1-(1-kt)**3:0;W.position.set(ht.x+St*.14+H*1.7,ht.y+.08+Math.abs(St)*.16+Math.sin(H*Math.PI)*.8,ht.z-H*.25),W.rotation.set(0,0,St*.16-H*.3),O.forEach((fe,te)=>{let ee=Math.max(0,1-(q-B-120-te*90)/520);fe.position.set(fe.userData.x,ht.y+.36+Math.abs(Math.sin(ee*7))*ee*.8,fe.userData.z),fe.rotation.set(-.26+ee*9,(te-1)*-.1+ee*7,0),fe.scale.setScalar(1.12)}),N.heading=0,N.update(lt,q,Q?{kind:"shake",time:q}:yt?{mood:"happy"}:{})}let Ht=new no(.56,.56,.56,3,.09),ne=new Map;function de(q){for(let lt=m.length-1;lt>=0;lt--){let Q=m[lt];if(q<Q.at)continue;let yt=y.get(Q.id)??{x:L.x-1.3,z:L.z},ht=y.get(Q.target),St=(q-Q.at)/Q.duration;if(!ht||St>=1){Q.mesh?.removeFromParent(),m.splice(lt,1),ht&&Q.hit&&(nt(Q.target).impact={value:Q.hit,since:q,until:q+1050},Q.hit==="flower"?l.hearts(ht.x,1.7*S,ht.z,7):l.burst(ht.x,1.4*S,ht.z,Q.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}Q.mesh||(Q.mesh=Q.icon==="card"?c():t.make(Q.icon),Q.mesh.scale.setScalar(Q.icon==="card"?.72:2.1),f.add(Q.mesh));let zt=St*St*(3-2*St);Q.mesh.position.set(yt.x+(ht.x-yt.x)*zt,.95+Math.sin(St*Math.PI)*Q.arc,yt.z+(ht.z-yt.z)*zt),Q.icon==="card"?Q.mesh.rotation.set(-1.3,0,St*6):Q.mesh.rotation.set(St*8,St*5,0)}}function ft(q,lt){if(q.fanCount===lt||(q.fanCount=lt,q.fan?.removeFromParent(),q.fan=null,!lt))return;let Q=new ce;for(let yt=0;yt<lt;yt++){let ht=c(),St=yt-(lt-1)/2;ht.position.set(St*.14,-Math.abs(St)*.02,yt*.008),ht.rotation.z=-St*.17,Q.add(ht)}Q.scale.setScalar(.8),Q.position.set(0,.55,.72),Q.rotation.x=-.15,Q.rotation.y=Math.PI,q.body.add(Q),q.fan=Q}function Ct(q,lt){let Q=new Set;a.begin(),v==="baucua"&&a.add(N.root.position.x,N.root.position.z,.8);let yt=0;for(let ht of w){let St=y.get(ht.id),zt=nt(ht.id);if(!St)continue;Q.add(ht.id);let kt=p.get(ht.id);kt&&kt.animal!==ht.animal&&(kt.dispose(),p.delete(ht.id),kt=null),kt||(kt=new ui(i,ht.animal),s.add(kt.root),p.set(ht.id,kt)),kt.root.position.set(St.x,.12,St.z),kt.root.scale.setScalar(S),kt.heading=St.heading,kt.dress(ht.outfit),kt.fade(ht.online);let H=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(ht.id),fe=b?.status==="playing",te=fe&&b.hands?.[ht.id],ee={};zt.impact?.until>q?ee={kind:zt.impact.value==="flower"?"smitten":"splat",time:q-zt.impact.since}:H&&!C?ee={kind:"cheer",time:q}:zt.cheering>q?ee={kind:"cheer",time:q-zt.since}:zt.toss&&q-zt.toss<430?ee={kind:"toss",time:q-zt.toss}:zt.motion&&q-zt.motion.start<650?ee={kind:zt.motion.kind,time:q-zt.motion.start}:zt.dealing>q?ee={kind:"deal",time:q}:zt.writing>q?ee={kind:"write",time:q}:zt.emoji?.until>q?ee=zt.emoji.value==="\u{1F44B}"?{kind:"wave",time:q}:zt.emoji.value==="\u{1F389}"?{kind:"cheer",time:q-zt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[zt.emoji.value]??"happy"}:fe&&b.turn===ht.id?ee={kind:te?"hold":"think",time:q}:te?ee={kind:"hold",time:q}:b?.status==="finished"&&b.winners?.length&&(ee={mood:"sleepy"});let Et=ee.kind==="write"?"pen":"";kt.gear!==Et&&(kt.gear=Et,kt.hold(Et?Is.pen(t.pen.clone()):null)),ft(kt,ee.kind==="hold"?Math.min(5,te):0),kt.update(lt,q,ee),H&&Math.random()<lt*12&&l.confetti(St.x,2.1*S,St.z,2),a.add(St.x,St.z,.82*S+.1,.015);let Ae=fe&&b.turn===ht.id,$t=Ae?1.06+Math.sin(q/240)*.04:1;d.setMatrixAt(yt,M.makeScale($t*S,1,$t*S).setPosition(St.x,.06,St.z)),d.setColorAt(yt++,new Xt(Ae?"#ffcf5c":"#f3e2bf")),ht.symbol=zt.cheering>q?"\u{1F389} Kinh!":zt.impact?.until>q?tr[zt.impact.value].impact:zt.emoji?.until>q?zt.emoji.value:H?"\u{1F3C6}":""}d.count=yt,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),a.end();for(let[ht,St]of p)Q.has(ht)||(St.dispose(),p.delete(ht))}return{update:Pt,effect:qt,resize(q){Math.abs(q-o.aspect)<.005||(o.aspect=q,o.updateProjectionMatrix(),v&&bt())},render(q,lt){if(!v)return;let{now:Q,delta:yt}=lt;C=lt.still,Ct(Q,yt),Rt(Q),Dt(Q),xe(Q,yt),de(Q),l.update(yt),lt.marks?.(w.map(ht=>{let St=y.get(ht.id);return!ht.symbol||!St?null:(_.set(St.x,2.3*S,St.z).project(o),{id:ht.id,text:ht.symbol,x:(_.x+1)*50,y:Math.max(4,(1-_.y)*50)})}).filter(Boolean)),q.setClearColor(0,0),q.render(s,o)}}}function Hm(i){let t=new Map,e=0;function n(o,a){let l=t.get(o);if(!l){let c=document.createElement("div");c.className="tag "+a,i.append(c),l={element:c,text:null},t.set(o,l)}return l.frame=e,l}let s=(o,a)=>{o.text!==a&&(o.text=a,o.element.textContent=a)},r=(o,a,l)=>{let c="translate3d("+a.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";o.spot!==c&&(o.element.style.transform=o.spot=c)};return{begin(){e++},name(o,a,l){let c=n("n"+o.id,"tag-name"+(l?" own":""));s(c,o.name),r(c,a.x,a.y),c.online!==o.online&&(c.online=o.online,c.element.style.opacity=o.online?"":".55")},speech(o,a,l,c,h){let f=n("s"+o,"tag-speech"+(c?" own":""));s(f,l),r(f,Math.max(88,Math.min(h-88,a.x)),Math.max(74,a.y-24))},mark(o,a,l,c){let h=n("m"+o,"tag-mark");s(h,l),r(h,a.x+(c?58:0),a.y-20)},place(o,a,l){let c=n("p"+o,"tag-place");s(c,l),r(c,a.x,a.y)},end(){for(let[o,a]of t)a.frame!==e&&(a.element.remove(),t.delete(o))},clear(){for(let{element:o}of t.values())o.remove();t.clear()}}}var Gm={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var ro=.3,Vm=.52,Bn=(i,t,e=.03,n=7)=>{let s=new P(...i),r=new P(...t);return new we(e,e,s.distanceTo(r),n).applyQuaternion(new Ne().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Wm=(i,t=.62)=>[[Bt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,i),"#6b4a35"]],Lv=Nt([[new ye(ro,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new ye(ro-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(i=>[new we(.009,.009,ro*1.9,4).rotateX(i*Math.PI/4),"#e8e4d8"]),[Bt(.05,0,0,0,7),"#c9c4b6"]]),Dv=Nt([[Bn([-.1,0,0],[.1,0,0],.02),"#8a8794"],[Bn([.1,0,0],[.1,.13,0],.017),"#8a8794"],[Bn([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[Mt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[Mt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),qm={};function Nv(i){let{frame:t,trim:e}=Gm[i],n=i==="tandem"?.2:0,s=-Vm-n,r=Vm,o=[[Bn([0,.3,s],[0,.62,s+.3],.03),t],[Bn([0,.3,0],[0,.58,-.18],.034),t],[Bn([0,.3,0],[0,.72,r-.16],.036),t],[Bn([0,.58,-.18],[0,.7,r-.17],.03),t],[Bn([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(a=>[Bn([a,.3,r],[a*.5,.84,r-.2],.022),"#d8d4c8"]),[Bn([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[Bn([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(a=>[Bt(.04,a,.95,r-.32,8),e]),...Wm(-.18),...n?[...Wm(-.62,.6),[Bn([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[Bn([0,.6,-.3],[0,.84,-.4],.02),t]]:[[Mt(.26,.06,.36,0,.56,-.56,.03),e],[Bn([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(a=>[new ye(ro+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,a),e]),[Bt(.055,0,.84,r-.1,8),"#fff6c8"]];return i==="basket"&&(o.push([xt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[xt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((a,l)=>o.push([Bt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),a]))),n&&o.push([Bt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),qm[i]??={body:Nt(o),back:s,front:r}}var Xm;function Ym(i){Xm??=ie({vertexColors:!0});let{body:t,back:e,front:n}=qm[i]??Nv(i),s=new ce,r=l=>{let c=new vt(l,Xm);return c.castShadow=!0,s.add(c),c};r(t);let o=[n,e].map(l=>{let c=r(Lv);return c.position.set(0,ro,l),c}),a=r(Dv);return a.position.set(0,.3,0),{id:i,root:s,spin:0,roll(l){this.spin+=l/ro;for(let c of o)c.rotation.x=this.spin;a.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var hs={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Ds={x:2590,r:1.75,low:.9,from:-212,to:-160},Uv=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(i,t)=>{let e=t/12*Math.PI*2;return[Ds.x-Math.sin(e)*Ds.r*40,Ds.from+(Ds.to-Ds.from)*t/12,Ds.low+Ds.r-Math.cos(e)*Ds.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],Zm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],oh=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},gf;function xf(){if(gf)return gf;let i=Uv.map(([u,d,p,x])=>({p:[u/40,p,d/40],up:x??[0,1,0]})),t=i.length,e=[];for(let u=0;u<t;u++){let[d,p,x,m]=[-1,0,1,2].map(g=>i[(u+g+t)%t]);for(let g=0;g<40;g++){let _=g/40,M=_*_,v=M*_;e.push({p:p.p.map((w,b)=>.5*(2*p.p[b]+(x.p[b]-d.p[b])*_+(2*d.p[b]-5*p.p[b]+4*x.p[b]-m.p[b])*M+(3*p.p[b]-d.p[b]-3*x.p[b]+m.p[b])*v)),up:p.up.map((w,b)=>w+(x.up[b]-w)*_)})}}let n=0;e.forEach((u,d)=>{u.s=n;let p=e[(d+1)%e.length];n+=Math.hypot(...p.p.map((x,m)=>x-u.p[m]))});let s=1200,r=[];for(let u=0,d=0;u<s;u++){let p=u/s*n;for(;d<e.length-1&&e[d+1].s<=p;)d++;let x=e[d],m=e[(d+1)%e.length],g=(p-x.s)/((d+1<e.length?m.s:n)-x.s);r.push({p:x.p.map((_,M)=>_+(m.p[M]-_)*g),up:x.up.map((_,M)=>_+(m.up[M]-_)*g)})}let o=u=>r[(u+s)%s];r.forEach((u,d)=>{u.t=oh(o(d+2).p.map((p,x)=>p-o(d-2).p[x]))});let a=r.map((u,d)=>{let p=o(d+14).t.map((x,m)=>x-o(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((u,d)=>{let p=Math.max(0,u.up[1]),x=u.up.map((g,_)=>g+a[d][_]*.75*p),m=oh(Zm(u.t,x));u.u=Zm(m,u.t)});let l=r.reduce((u,{p:d},p)=>d[1]>r[u].p[1]?p:u,0),c=r[l].p[1],h=[0],f=n/s;for(let u=0;u<s;u++){let d=u*f,p=n-d,x=u<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[u].p[1]-(u-l)/s*.8)));x=Math.min(x,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[u]+f/x)}return gf={length:n,count:s,samples:r,times:h,duration:h[s]*1e3}}var $m=()=>xf();function yf(i){let{times:t,count:e,length:n}=xf(),s=i/1e3;if(s<=0)return 0;if(s>=t[e])return n;let r=0,o=e;for(;o-r>1;){let a=r+o>>1;t[a]<=s?r=a:o=a}return(r+(s-t[r])/(t[o]-t[r]))/e*n}function Jm(i){let{length:t,count:e,samples:n}=xf(),s=(i%t+t)%t/t*e,r=Math.floor(s),o=s-r,a=n[r%e],l=n[(r+1)%e],c=h=>a[h].map((f,u)=>f+(l[h][u]-f)*o);return{p:c("p"),t:oh(c("t")),u:oh(c("u"))}}var Km=1.28,jm=i=>({car:Math.floor(i/2),side:i%2?-1:1}),Xi=Array.from({length:6},(i,t)=>({x:2424+t*38.5,y:622,targetY:335}));var Tw=5*6e4,_f=(i,t)=>{let e=Ts(i),n=Ts(i+.01),s=Math.hypot(n.x-e.x,n.y-e.y);return{x:e.x+(n.y-e.y)/s*t,y:e.y-(n.x-e.x)/s*t}},Qm=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([i,t])=>_f(i,t)),ah=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([i,t])=>({..._f(i,t),r:25}));var Aw=Array.from({length:6},(i,t)=>_f(-.05-Math.floor(t/2)*.075,t%2?-17:17));var Rw=hm.bike;var Ns=8,Fv=45e3,or={x:3060,y:480,r:5.4,hub:6.7};function t0(i){let t=Math.max(0,Math.min(1,i/Fv)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var Mf=(i,t)=>{let e=t+i/Ns*Math.PI*2;return{x:Math.sin(e)*or.r,h:or.hub-Math.cos(e)*or.r}},e0=i=>[0,1,Ns-1][Math.floor(i/2)],jn={left:2562,top:712,right:2918,bottom:888};var Cw=Array.from({length:6},(i,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((jn.left+jn.right)/2+Math.cos(e)*125),y:Math.round((jn.top+jn.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var n0=Array.from({length:15},(i,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var i0=[-34,0,34].map(i=>({x:ci.toss.x+i,y:ci.toss.y-18}));var vf=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],lh=(i,t,e=.05,n=6)=>{let s=new P(...i),r=new P(...t);return new we(e,e,s.distanceTo(r),n).applyQuaternion(new Ne().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Ov={t:[0,0,1],u:[0,1,0]};function Bv(i){let{r:t,hub:e}=or,n=new ce,s=new ce,r=mt(or.x),o=gt(or.y);n.position.set(r,0,o);let a=[];for(let f of[-1,1]){for(let u of[-1,1])a.push([lh([u*2.6,0,f*.95],[0,e,f*.7],.12,8),"#fff6e8"],[xt(.32,.38,.16,u*2.6,.08,f*.95,10),"#e9e2cf"]);a.push([lh([-1.35,e*.48,f*.83],[1.35,e*.48,f*.83],.06),"#ff8fae"])}a.push([Mt(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[Mt(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new vt(Nt(a),i),c=[[xt(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[Bt(.34,0,0,.86,12),"#ff6f91"]];for(let f of[-.55,.55]){c.push([new ye(t,.075,6,56).translate(0,0,f),"#ff6f91"],[new ye(t*.62,.05,5,40).translate(0,0,f),"#7fd0e8"]);for(let u=0;u<Ns;u++){let d=u/Ns*Math.PI*2;c.push([lh([0,0,f],[Math.sin(d)*t,-Math.cos(d)*t,f],.045),"#fff6e8"],[Bt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,f*1.12,7),vf[u%6]])}}for(let f=0;f<Ns;f++){let u=f/Ns*Math.PI*2;c.push([lh([Math.sin(u)*t,-Math.cos(u)*t,-.6],[Math.sin(u)*t,-Math.cos(u)*t,.6],.05),"#8a8794"])}s.add(new vt(Nt(c),i)),s.position.y=e;let h=Array.from({length:Ns},(f,u)=>{let d=vf[u%6],p=new vt(Nt([[new we(.62,.5,.5,14).translate(0,-.98,0),d],[new ye(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[xt(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(x=>[xt(.03,.03,.85,Math.cos(x*1.571+.785)*.55,-.32,Math.sin(x*1.571+.785)*.55,5),"#fff6e8"]),[new De(.8,.42,14).translate(0,.28,0),d],[Bt(.09,0,.52,0,7),"#ffd35e"]]),i);return n.add(p),p});return n.add(l,s),n.traverse(f=>{f.castShadow=f.isMesh}),{group:n,spin:s,cars:h,x:r,z:o}}function zv(i,t){let e=new vt(Nt([[Mt(.86,.2,1.1,0,.22,0,.1),t],[new ln(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new ln(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(n=>[new ln(.1,.95,4,8).rotateX(Math.PI/2).translate(n*.46,.16,0),"#4b4550"]),[Mt(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[Mt(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(n=>[Bt(.085,n*.25,.38,.56,8),"#fff2a8"]),[new ye(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[xt(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[Bt(.07,0,1.9,-.5,7),"#ffd35e"]]),i);return e.castShadow=!0,e}var yn={x:ci.toss.x,y:465,top:.78};function kv(i){let t=mt(yn.x),e=gt(yn.y),n=[[Mt(3.1,.1,1.7,t,yn.top-.05,e,.04),"#fff1cf"],[Mt(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,o)=>[Mt(.25,.7,1.57,t-1.25+o*.5,.35,e,.03),"#fff6e8"])];n0.forEach((r,o)=>{let a=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][o%3];n.push([xt(.095,.105,.22,a,yn.top+.11,l,10),c],[xt(.036,.09,.1,a,yn.top+.27,l,10),c],[xt(.036,.036,.12,a,yn.top+.37,l,8),c],[xt(.044,.044,.04,a,yn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])n.push([xt(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);n.push([Mt(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)n.push([Mt(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[Bt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,o)=>{let a=t-1.25+o*.5,l=1.76,c=e-.93;n.push([Bt(.15,a,l+.13,c,10),r],[Bt(.14,a,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[Bt(.055,a+h*.1,l+.48,c,7),r],[Bt(.02,a+h*.05,l+.39,c+.145,5),"#33303a"]]),[Bt(.045,a,l+.33,c+.14,7),"#fff6e8"])});let s=new vt(Nt(n),i);return s.castShadow=s.receiveShadow=!0,s}function s0(i,t){let e=new ce,n=Bv(i),s=kv(i),r=vf.map(b=>zv(i,b)),o=(jn.right-jn.left)/ge,a=(jn.bottom-jn.top)/ge,l={x:mt((jn.left+jn.right)/2),z:gt((jn.top+jn.bottom)/2)},c=[[Mt(o+.5,.05,a+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let b=0;b<9;b++)for(let y=0;y<4;y++)(b+y)%2&&c.push([Mt(o/9,.052,a/4,l.x+(b-4)*o/9,.012,l.z+(y-1.5)*a/4,.01),"#6b7a99"]);let h=new vt(Nt(c),i);h.receiveShadow=!0;let f=new Le(new ye(.135,.026,7,20).rotateX(Math.PI/2),i.clone(),40),u=new Xt;f.material.vertexColors=!1;for(let b=0;b<40;b++)f.setColorAt(b,u.set(["#ff5d7a","#ffb52e","#4fb0ea"][b%3]));f.count=0,f.frustumCulled=!1,f.castShadow=!0,f.customDepthMaterial=hi.repeated,e.add(n.group,s,h,f,...r);let d=new Zt,p=new Ne,x=new Vn,m=new P(1,1,1),g=new P,_=new WeakSet,M=0,v=[],w=({x:b,y},S)=>g.set(mt(yn.x)+b,S,gt(yn.y)-y);return{group:e,karts:r,moving:[n.spin,...n.cars,...r,f],get cars(){return v},aimPoint:b=>w(b,yn.top+.36).clone(),seat(b,y){if(b.fun?.kind==="wheel"&&b.fun.seat!==void 0){let{x:L,h:T}=Mf(e0(b.fun.seat),M);return{rails:Ov,position:new P(n.x+L+(b.fun.seat%2?.24:-.24),T-.72,n.z)}}let S=b.fun?.kind==="karts"&&v.find(({id:L})=>L===b.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new P(mt(S.x)-Math.sin(S.a)*.12,.3,gt(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(b,y,S,L){let{kind:T}=b.fun,C=Math.max(1,1.75/S);if(T==="wheel"){let{position:U}=this.seat(b);if(!y)return{eye:new P(n.x,7,n.z+21*C),look:new P(n.x,6.2,n.z),fov:38,reach:26,far:!0};let I=-2.05+Math.sin(L/9e3)*.75;return{eye:U.clone().add(new P(0,.95,.3)),look:U.clone().add(new P(Math.sin(I)*20,-3.4-U.y*.28,Math.cos(I)*-20+8)),fov:52,reach:66,far:!0}}if(T==="karts")return{eye:new P(l.x,10.4*C,l.z+8.6*C),look:new P(l.x,0,l.z+.35),fov:34,reach:17};if(T==="toss")return{eye:new P(mt(yn.x)+.1,3.35,gt(yn.y)+3.7*Math.max(1,1.2/S)),look:new P(mt(yn.x),.98,gt(yn.y)-.12),fov:32}},update(b,y,S){let{state:L,fair:T}=y;M=L.wheel.phase==="run"?t0(S-L.wheel.startedAt):0,n.spin.rotation.z=M,n.cars.forEach((U,I)=>{let{x:z,h:V}=Mf(I,M);U.position.set(z,V,0),U.rotation.z=Math.sin(b/900+I)*.035}),{cars:v}=T,r.forEach((U,I)=>{let z=v.find(({spot:O})=>O===I),V=!z;U.position.set(V?l.x-2.6+I*1.04:mt(z.x),.02,V?l.z-a/2+.75:gt(z.y)),U.rotation.y=V?0:z.a,U.visible=!V||!v.length});for(let U of T.bumps)_.has(U)||(_.add(U),t.burst(mt(U.x),.5,gt(U.y),["#ffe27a","#ffffff","#ff9d6b"],8));let C=0;for(let[U,{thrown:I}]of Object.entries(L.toss))I.forEach((z,V)=>{if(C>=36||T.rings.some(k=>k.id===U&&k.index===V))return;let O=z.bottle<0&&(Math.abs(z.x)>1.5||Math.abs(z.y)>.8);f.setMatrixAt(C++,d.compose(w(z,z.bottle>=0?yn.top+.25:O?.04:yn.top+.03),p.setFromEuler(x.set(z.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:U,hit:I,started:z,caught:V}of T.rings){let O=Math.min(1,(b-z)/520),k=i0[U],B=w(I,yn.top+(V?.3:.04)).clone(),N=g.set(mt(k.x),.85,gt(k.y)-.4).lerp(B,O);N.y+=Math.sin(O*Math.PI)*.85,f.setMatrixAt(C++,d.compose(N,p.setFromEuler(x.set(Math.sin(O*9)*.25*(1-O),O*9,0)),m))}f.count=C,f.instanceMatrix.needsUpdate=!0}}}var Af=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function Hv([i,t,e,n],s){let r=[],o=(a,l,c,h)=>{let f=Math.hypot(c-a,h-l),u=Math.max(1,Math.round(f/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<u;p++){let x=a+(c-a)*(p+.5)/u,m=l+(h-l)*(p+.5)/u;if(s&&Math.abs(m-n)<2&&Math.abs(x-s.x)<s.half)continue;let g=f/u/ge;for(let _ of[.22,.46])r.push([new nn(g,.07,.05).rotateY(d).translate(mt(x),_,gt(m)),"#fff6e8"]);r.push([new nn(.12,.66,.08).rotateY(d).translate(mt(x),.33,gt(m)),Af[p%5]],[Bt(.075,mt(x),.7,gt(m),6),"#fff6e8"])}};return o(i,t,e,t),o(i,n,e,n),o(i,t,i,n),o(e,t,e,n),Nt(r)}function wa({label:i,icon:t,x:e,y:n},s){let r=new ce,o=t+" "+i,a=new vt(Nt([[xt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[xt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[Mt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...Af.map((c,h)=>[Bt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new vt(new sn(1.84,.4),ir(o,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),a.castShadow=!0,r.add(a,l),r.position.set(mt(e),0,gt(n)),r}function Gv(i){let e=(c,h,f,u)=>{let d=[],p=[],x=[],m=new Xt;for(let _=0;_<=120;_++){let M=_/120*Math.PI*2,v=Ts(M),w=Ts(M+.01),b=Math.hypot(w.x-v.x,w.y-v.y),y=(w.y-v.y)/b,S=-(w.x-v.x)/b;for(let L of[c,h])d.push(mt(v.x+y*L),f,gt(v.y+S*L)),m.set(u[_%u.length]).toArray(p,p.length);_<120&&x.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}let g=new Ce;return g.setAttribute("position",new le(d,3)),g.setAttribute("color",new le(p,3)),g.setIndex(x),g.computeVertexNormals(),g},n=new ce,s=new Zn({vertexColors:!0,side:mn}),{half:r}=Ti,o=c=>{let h=new vt(c,s);h.receiveShadow=!0,n.add(h)};o(e(-r,r,.012,["#e9bd90","#e6b888"])),o(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),o(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let a=Ts(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new nn(.17,.012,.165).translate(mt(a.x)+h*.17,.024,gt(a.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return n.add(new vt(Nt(l),i)),n}var hh=900/2/ge,uh=560/2/ge,Ef=i=>new P(i[0]-hh,i[1],i[2]-uh),Vv=new Zt,bf=new P,ch=new P,Ea=new P;function wf(i,{t,u:e}){ch.set(...t),Ea.set(...e),bf.crossVectors(Ea,ch).normalize(),Ea.crossVectors(ch,bf),i.quaternion.setFromRotationMatrix(Vv.makeBasis(bf,Ea,ch))}function r0(i,t,e,n,s,r){let o=[],a=[],l=[],c=[],h=Math.floor(i.length/t);for(let u=0;u<h;u++){let{p:d,t:p,u:x}=i[u*t],m=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],g=s(d,m,x);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,v=m.map((b,y)=>b*Math.cos(M)+x[y]*Math.sin(M));o.push(g[0]+v[0]*n-hh,g[1]+v[1]*n,g[2]+v[2]*n-uh),a.push(...v);let w=(u+1)%h;l.push(u*e+_,u*e+(_+1)%e,w*e+_,u*e+(_+1)%e,w*e+(_+1)%e,w*e+_)}}let f=new Ce;return f.setAttribute("position",new le(o,3)),f.setAttribute("normal",new le(a,3)),f.setIndex(l),[f,r]}var Sf=.27;function Wv(i){let t=new ce,{samples:e,length:n}=$m(),s=e.length/n,r=(M,v,w,b,y)=>M.map((S,L)=>S+v[L]*b+w[L]*y),o=[...[-Sf,Sf].map(M=>r0(e,3,5,.05,(v,w,b)=>r(v,w,b,M,0),"#ff6f91")),r0(e,4,5,.075,(M,v,w)=>r(M,v,w,0,-.2),"#ffd35e")],a=new Zt,l=new an;for(let M=0;M<n;M+=.62){let v=e[Math.floor(M*s)%e.length];wf(l,v),l.position.copy(Ef(v.p)),l.updateMatrix(),o.push([new nn(Sf*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<n;M+=2.1){let{p:v,u:w}=e[Math.floor(M*s)%e.length],b=v[1]-.22;w[1]<.55||b<.5||e.some(({p:y})=>y[1]<v[1]-.8&&Math.hypot(y[0]-v[0],y[2]-v[2])<.5)||c.push([xt(.07,.1,b,v[0]-hh,b/2,v[2]-uh,7),"#8fd8f5"],[xt(.2,.24,.1,v[0]-hh,.05,v[2]-uh,9),"#e9e2cf"])}let h=new vt(Nt(o),i),f=new vt(Nt(c),i);h.castShadow=f.castShadow=!0;let u=mt(2730),d=gt(97),p=[];for(let M=0;M<12;M++)p.push([Mt(.5,.07,2,u-2.75+M*.5,2.75,d-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[Bt(.25,u-2.75+M*.5,2.72,d+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let x=new vt(Nt([[Mt(6.4,.62,.8,u,.31,d+.12,.06),"#f3d79b"],[Mt(6.4,.1,.86,u,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[xt(.06,.07,2.7,u+M,1.35,d+.3,8),"#fff6e8"],[xt(.06,.07,2.7,u+M,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[Mt(1.6,.2*(3-M),.3,u-.25,.1*(3-M),d+.68+M*.28,.03),"#dba872"])]),i);x.castShadow=x.receiveShadow=!0,t.add(h,f,x);let m=Nt([[Mt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[Mt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[Mt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[Mt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[xt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new ye(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=Nt([[Bt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new De(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[Bt(.07,M*.17,.42,.92,8),"#2f2a3a"],[Bt(.025,M*.17-.02,.45,.98,6),"#ffffff"],[Bt(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[Bt(.045,0,.33,.96,7),"#ff7a93"]]),_=[0,1,2].map(M=>{let v=new ce,w=b=>{let y=new vt(b,i);y.castShadow=!0,v.add(y)};return w(m),M||w(g),t.add(v),v});return{group:t,cars:_,matrix:a}}var Tf=1.35,oo=.85;function Xv(i){let t=new ce,n=Nt([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,x)=>[new we(oo*(1-x/10),oo*(1-x/10),.05,30).rotateX(Math.PI/2).translate(0,Tf,-.03+x*.006),p]),[new we(oo+.06,oo+.06,.12,30).rotateX(Math.PI/2).translate(0,Tf,-.09),"#e3c07f"],...[-1,1].map(p=>[xt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[xt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Le(n,Ai(i),Xi.length),r=new Zt;Xi.forEach(({x:p,targetY:x},m)=>s.setMatrixAt(m,r.setPosition(mt(p),0,gt(x)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=hi.repeated;let[o,a,l,c]=ci.archery.yard,h=(o+l)/2,f=new vt(Nt([...Array.from({length:5},(p,x)=>[Mt(1.25,1.1,.7,mt(o+24+x*48),.55,gt(a+12),.2,1),x%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,x)=>[Mt(1.25,.8,.6,mt(o+48+x*48),1.45,gt(a+10),.2,1),"#e3bb5f"]),[Mt((l-o)/ge,.1,.3,mt(h),.86,gt(c+6),.04),"#dba872"],...[o+8,h,l-8].map(p=>[xt(.06,.07,.84,mt(p),.42,gt(c+6),8),"#96633f"]),...Xi.map(({x:p},x)=>[new bi(.36,20).rotateX(-Math.PI/2).translate(mt(p),.014,gt(622)),Af[x%5]])]),i);f.castShadow=f.receiveShadow=!0;let u=new vt(Nt([[xt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[Bt(.07,0,2.62,0,7),"#ff5d4d"]]),i),d=new vt(new De(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Zn({color:"#ff8f3a",side:mn}));return u.position.set(mt(o-6),0,gt(470)),d.position.set(mt(o-6),2.4,gt(470)),t.add(s,f,u,d),{group:t,ribbon:d}}var Rf=()=>Nt([[xt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new De(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(i=>[new nn(.006,.09,.16).translate(0,.045,-.32).rotateZ(i*2.094),i?"#fff6e8":"#ff5d4d"])]);function o0(i,t,e){let n=new ce,s=ie({vertexColors:!0});for(let{yard:C}of Object.values(ci))if(C){let U=new vt(Hv(C),s);U.castShadow=!0,n.add(U)}for(let C of Object.values(ci))n.add(wa({...C,x:C.sign?.[0]??C.x-74,y:C.sign?.[1]??C.y-14},s));let r=Wv(s),o=Xv(s),a=s0(s,e);n.add(Gv(s),r.group,o.group,a.group);let l=new Le(new bi(1,22).rotateX(-Math.PI/2),new Zn({color:"#7a5335"}),ah.length),c=new Le(new bi(1,14).rotateX(-Math.PI/2),new He({color:"#a97650"}),ah.length),h=new Zt;ah.forEach(({x:C,y:U,r:I},z)=>{l.setMatrixAt(z,h.makeScale(I/ge*1.1,1,I/ge*.86).setPosition(mt(C),.02,gt(U))),c.setMatrixAt(z,h.makeScale(I/ge*.5,1,I/ge*.26).setPosition(mt(C)-.1,.026,gt(U)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let f=new Si(new Pn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([C,U])=>new dt(C,U))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),u=new He({color:"#ffd52e"}),d=Qm.map(({x:C,y:U})=>{let I=new vt(f,u);return I.position.set(mt(C),.7,gt(U)),I.moves=!0,n.add(I),I});n.add(l,c);let p=Rf(),x=new Le(p,Ai(s),48);x.count=0,x.frustumCulled=!1,n.add(x);let m=new Set([...a.moving,...r.cars,o.ribbon,...d]);n.traverse(C=>{!m.has(C)&&!m.has(C.parent)&&(C.matrixAutoUpdate=!1,C.updateMatrix())}),t.add(n);let g=new Zt,_=new Ne,M=new P(1,1,1),v=new P,w=new P,b=new P(0,0,1),y=null,S=0,L=(C,U,I)=>v.set(mt(Xi[C].x)+U*oo,Tf+I*oo,gt(Xi[C].targetY)+.04),T=C=>Jm(S+1.6-C*Km);return{group:n,orient:wf,speed:0,get cars(){return a.cars},aimPoint:({kind:C,lane:U},I)=>C==="toss"?a.aimPoint(I):L(U,I.x,I.y).clone(),seat(C){if(C.fun?.kind!=="coaster"||C.fun.seat===void 0)return a.seat(C);let{car:U,side:I}=jm(C.fun.seat),z=T(U),{p:V,t:O,u:k}=z,B=[k[1]*O[2]-k[2]*O[1],k[2]*O[0]-k[0]*O[2],k[0]*O[1]-k[1]*O[0]];return{rails:z,position:Ef(V.map((N,W)=>N+B[W]*I*.25+k[W]*.22-O[W]*.12))}},shot(C,U,I,z){if(!C?.fun)return null;if(["wheel","karts","toss"].includes(C.fun.kind))return a.shot(C,U,I,z);if(C.fun.kind==="archery"){let W=mt(C.x),et=gt(C.y);return{eye:new P(W+.66,1.95,et+2.5),look:new P(mt(Xi[C.fun.lane].x)+.12,1.15,gt(Xi[C.fun.lane].targetY)),fov:25}}let V=this.seat(C);if(!V)return null;let{t:O,u:k}=V.rails,B=w.set(...O),N=new P(...k);return U?{eye:V.position.clone().addScaledVector(N,1.08).addScaledVector(B,.16),look:V.position.clone().addScaledVector(B,6).addScaledVector(N,.5),up:N,fov:62,reach:26,quick:!0}:{eye:V.position.clone().add(new P(0,4.4,10.5)),look:V.position.clone(),fov:34,reach:20}},update(C,U,I,z){if(y=I?.state,n.visible=U.x>24&&U.z<44,!n.visible||!y)return;a.update(C,I,z),S=y.coaster.phase==="run"?yf(z-y.coaster.startedAt):0,this.speed=y.coaster.phase==="run"?(yf(z-y.coaster.startedAt+200)-S)*5:0,r.cars.forEach((k,B)=>{let N=T(B);k.position.copy(Ef(N.p)).addScaledVector(Ea.set(...N.u),.02),wf(k,N)});let V=I.own?.wind??Math.sin(C/5e3)*.5;o.ribbon.rotation.set(0,V<0?0:Math.PI,0),o.ribbon.scale.set(.35+Math.abs(V)*.8,1,1),o.ribbon.rotation.y+=Math.sin(C/130)*.12,d.forEach((k,B)=>{k.visible=z>=y.race.taken[B],k.rotation.y=C/420+B,k.position.y=.7+Math.sin(C/260+B)*.08});let O=0;for(let{lane:k,hits:B}of Object.values(y.archery))B.forEach(({x:N,y:W},et)=>{if(O>=40||I.flights.some(bt=>bt.lane===k&&bt.index===et))return;let ut=L(k,N,W);Math.hypot(N,W)>1.05&&(ut.z-=1.1,ut.y=Math.min(ut.y,.5)),x.setMatrixAt(O++,g.compose(ut.add(w.set(0,0,.24)),_.setFromUnitVectors(b,w.set(.05*(et-2),-.12,-1).normalize()),M))});for(let{lane:k,hit:B,started:N}of I.flights){let W=Math.min(1,(C-N)/380),et=L(k,B.x,B.y).clone(),ut=w.set(mt(Xi[k].x),1.05,gt(Xi[k].y)-.5).clone(),bt=ut.clone().lerp(et,W);bt.y+=Math.sin(W*Math.PI)*.35,x.setMatrixAt(O++,g.compose(bt,_.setFromUnitVectors(b,et.sub(ut).normalize()),M))}x.count=O,x.instanceMatrix.needsUpdate=!0}}}var Ta=(i,t,e=.03,n=6)=>{let s=new P(...i),r=new P(...t);return new we(e,e,s.distanceTo(r),n).applyQuaternion(new Ne().setFromUnitVectors(new P(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function a0(i,t,e,n=0){let o=[],a=[];for(let c=0;c<=14;c++){let h=c/14*2-1,f=(i+n)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,u=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+n)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let x=Math.PI+p/9*Math.PI;o.push(Math.cos(x)*f,u+e+Math.sin(x)*d,h*(t+n))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let f=c*10+h,u=f+9+1;a.push(f,u,f+1,f+1,u,u+1)}let l=new Ce;return l.setAttribute("position",new le(o,3)),l.setIndex(n<0?a.reverse():a),l.computeVertexNormals(),l}var qv=(i,t,e,n)=>{let s=[];for(let r of[1,-1])for(let o=0;o<20;o++){let a=(o/20*2-1)*r;s.push(new P(r*(i*Math.pow(Math.max(0,1-Math.abs(a)**2.6),.62)+.015),Math.max(0,Math.abs(a)-.35)**2*.42+e,a*t))}return new Jo(new Wr(s,!0),60,n,6,!0)},l0,c0,Yv=()=>(l0??=Nt([[a0(.62,1.35,.42),"#f2f7fa"],[a0(.62,1.35,.42,-.05),"#c98f5e"],[qv(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((i,t)=>[Mt(t===2?.86:1.08,.06,.26,0,.3,i,.025),"#e8b679"]),[Bt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(i=>[xt(.05,.05,.1,i*.62,.46,-.1,8),"#8a8794"])]),c0??=Nt([[Ta([-.35,0,0],[1.25,0,0],.028),"#dba872"],[Mt(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:l0,oarShape:c0}),fh=ie({vertexColors:!0,side:mn});function Pf(){let{boatShape:i,oarShape:t}=Yv(),e=new ce,n=new vt(i,fh);n.castShadow=!0;let s=[1,-1].map(o=>{let a=new ce,l=new vt(t,fh);return o<0&&(l.rotation.y=Math.PI),a.position.set(o*.6,.5,-.1),a.add(l),e.add(a),{holder:a,k:o}});e.add(n);let r=0;return{root:e,id:"boat",roll(o){r+=o*2.6},get stroke(){return r},row(o){for(let{holder:a,k:l}of s)a.rotation.y=l*Math.sin(r)*.55,a.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(o/760)*.035,e.rotation.x=Math.sin(o/990)*.025},dispose(){e.removeFromParent()}}}var ar={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},If=-.02,Cf="#edd49c",h0="#dcbd80";function Zv(i){let t=(n,s,r,o)=>[[xt(o*.86,o,r,n,r/2,s,12),Cf],[xt(o,o*.9,.07,n,r+.02,s,12),h0],...i>3?[[new De(o*.95,.24,12).translate(n,r+.17,s),"#f4e0b0"]]:[]],e=[[new pe(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+i*.04,.12,.5+i*.03),h0],[Mt(.62,.26,.5,0,.2,0,.06),Cf]];return i>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),i>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[Mt(.5,.16,.12,0,.42,.2,.03),Cf]),i>3&&e.push(...t(0,0,.82,.2),[Mt(.17,.24,.03,0,.16,.265,.02),"#a98654"]),i>4&&e.push([xt(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[Mt(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(n=>[Bt(.05,n,.84,.2,7),"#ffb7a3"]),[Bt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),Nt(e)}function u0(i,t){let e=new ce,n=_=>mt(_),s=_=>gt(_),r=1.75,o=(_,M,v,w)=>[Mt(Math.abs(v-_)/ge+.07,.02,Math.abs(w-M)/ge+.07,n((_+v)/2),.018,s((M+w)/2),.005),"#ffffff"],a=s(Ye.top),l=s(Ye.bottom),c=n(Ye.net),h=[o(Ye.left,Ye.top,Ye.right,Ye.top),o(Ye.left,Ye.bottom,Ye.right,Ye.bottom),o(Ye.left,Ye.top,Ye.left,Ye.bottom),o(Ye.right,Ye.top,Ye.right,Ye.bottom),...[a-.25,l+.25].flatMap(_=>[[xt(.06,.075,r,c,r/2,_,9),"#5fb3f0"],[Bt(.09,c,r+.02,_,8),"#ffd35e"]]),[Ta([c,r-.06,a-.25],[c,r-.06,l+.25],.028),"#ffffff"],[Ta([c,r-.62,a-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let _=1;_<16;_++){let M=a-.25+(l-a+.5)*_/16;h.push([Ta([c,r-.62,M],[c,r-.06,M],.009,4),"#ffffff"])}for(let _=1;_<4;_++)h.push([Ta([c,r-.06-_*.14,a-.25],[c,r-.06-_*.14,l+.25],.009,4),"#ffffff"]);let f=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[_,M,v]of f){h.push([xt(.035,.04,2,n(_),1,s(M),7),"#fff6e8"],[Bt(.06,n(_),2.06,s(M),7),v],[Mt(.74,.03,1.5,n(_)+.72,.03,s(M)+.2,.01),v],[Mt(.74,.034,.22,n(_)+.72,.034,s(M)+.55,.01),"#fff6e8"],[Mt(.74,.034,.22,n(_)+.72,.034,s(M)-.1,.01),"#fff6e8"]);for(let w=0;w<8;w++)h.push([new pe(1.15,5,5,w*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(n(_),1.42,s(M)),w%2?"#fff6e8":v])}let u=new vt(Nt(h),Jn(ie({vertexColors:!0,side:mn})));u.castShadow=u.receiveShadow=!0;let d=[-1,1].map(_=>{let M=Pf();return M.root.position.set(n(rn.x+_*58),If,s(rn.bottom-70+_*12)),M.root.rotation.y=_*.2,M});e.add(u,wa({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:rn.x-62,y:rn.top-24},ie({vertexColors:!0})),...d.map(({root:_})=>_)),i.add(e);let p=[],x=new Map,m=new vt(Nt([[Bt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(_=>[new ye(.198,.013,5,24).rotateY(_*1.05),_?"#5fb3f0":"#ffb52e"])]),fh);m.castShadow=!0;let g=new vt(new Ws(.42,.52,26).rotateX(-Math.PI/2),new He({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return i.add(m,g),{update(_,M,v,w){let b=M.z>18;e.visible=b;for(let C of d)b&&C.row(_);let y=new Set;if(b)for(let{id:C,x:U,y:I,stage:z}of v.castles){y.add(C);let V=x.get(C);V||(V={mesh:new vt(void 0,fh),stage:0},V.mesh.position.set(n(U),0,s(I)),V.mesh.castShadow=V.mesh.receiveShadow=!0,i.add(V.mesh),x.set(C,V)),V.stage!==z&&(V.stage=z,V.at=_,V.mesh.geometry=p[z]??=Zv(z),z===5&&t.confetti(n(U),1.2,s(I),14));let O=Math.min(1,(_-V.at)/300);V.mesh.scale.set(1.15,1.15*(.6+.4*O+Math.sin(O*Math.PI)*.15),1.15)}for(let[C,{mesh:U}]of x)y.has(C)||(U.removeFromParent(),x.delete(C));let S=v.now;if(m.visible=g.visible=!!(b&&S),!m.visible)return;m.position.set(n(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(_/260*!S.resting,0,_/340*!S.resting),w.add(n(S.x),s(S.y),.24);let{to:L,rally:T}=v.ball;g.visible=!S.resting,g.position.set(n(L.x),.03,s(L.y)),g.scale.setScalar(1+S.high*.16),this.rally=T>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+T}:null},rally:null}}function $v(i){let[t,e,n,s]=un.wall,r=(n-t)/ge,o=(s-e)/ge,a=mt((t+n)/2),l=gt((e+s)/2),c=u=>u%2?"#b77d4f":"#a56c41",h=[];for(let u=0;u<7;u++){let d=.14+u*.27,p=u>2;h.push([xt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l-o/2),c(u)]);for(let x of[-1,1])h.push([xt(.135,.135,o+.3,0,0,0,8).rotateX(Math.PI/2).translate(a+x*r/2,d+.02,l),c(u+1)]);p||h.push([xt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l+o/2),c(u)])}h.push([Mt(r+.4,.1,.5,a,.86,l+o/2+.06,.04),"#e3b374"],[Mt(r,.06,o,a,.05,l,.02),"#7d5a3c"]);for(let u of[-1,1])for(let d=0;d<(u>0?3:5);d++)h.push([new nn(r+.9,.07,.42).rotateX(u*.62).translate(a,2.72-d*.235,l+u*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([xt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(a,2.86,l),"#3f7449"]),h.push([xt(.24,.2,.5,a-r/2-.45,.25,l+o/2+.15,12),"#b98048"],[xt(.25,.25,.05,a-r/2-.45,.42,l+o/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((u,d)=>[xt(.015,.015,.5,a-r/2-.45+u,.62,l+o/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((u,d)=>[Bt(.045,a-r/2-.45+u,.88,l+o/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((u,d)=>[new we(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(a+r/2+.62,.5-d*.001,l+o/2+.1+d*.012),u]));let f=new vt(Nt(h),i);return f.castShadow=f.receiveShadow=!0,f}var Jv=()=>Nt([[Bt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[Bt(.13,-.12,.32,.05,9),"#e58f70"],[xt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[Bt(.065,.41,.47,.03,7),"#fff6e4"],[Bt(.065,.43,.4,-.03,7),"#fff6e4"]]);function f0(i,t,e,n){let s=ie({vertexColors:!0}),r=new ce,o=$v(s),a=wa({label:un.label,icon:un.icon,x:un.wall[0]-62,y:un.y-8},s),l=new ui(i,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(mt((un.wall[0]+un.wall[2])/2)+.55,.5,gt(un.wall[3])-.5),r.add(o,a,l.root);let c=(S,L,T)=>{let C=new Le(S,Ai(L),T);return C.customDepthMaterial=hi.repeated,C.count=0,C.frustumCulled=!1,C.instanceMatrix.setUsage(fa),t.add(C),C},h=c(Rf(),s,16),f=c(Jv(),s,24),u=c(new bi(.075,12).rotateX(-Math.PI/2),new He({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new Ws(.3,.38,24).rotateX(-Math.PI/2),new He({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);u.renderOrder=6,f.castShadow=h.castShadow=!0,t.add(r);let p=new Zt,x=new Ne,m=new P,g=new P(1,1,1),_=new P(0,1,0),M=new P(0,0,1),v=new P,w=new Set,b=new Map;return{update(S,L,T,C,U,I){r.visible=Math.hypot(C.x-mt(un.x),C.z-gt(un.y))<24,r.visible&&l.update(S,L,I&&Math.hypot(I.x-un.x,I.y-un.y)<130?{kind:"wave",time:L}:{});let z=0;for(let{from:O,way:k,far:B,time:N,beast:W,x:et,y:ut,down:bt,safe:nt}of U.flights){let pt=(T-N)/Dm(B),Pt=N+":"+O.x;if(pt>=1&&!w.has(Pt)){w.add(Pt);let qt=mt(et??O.x+k.x*B),Rt=gt(ut??O.y+k.y*B);W?nt?n.hearts(qt,1.4,Rt,4):n.burst(qt,.9,Rt,["#ffffff","#fff6d5","#ffe27a"],bt?6:9):n.dust(qt,Rt),bt&&y(qt,Rt,1.4)}if(!(pt<0||pt>=1)&&(v.set(k.x,.12-pt*.24,k.y).normalize(),h.setMatrixAt(z++,p.compose(m.set(mt(O.x+k.x*B*pt),.78+Math.sin(pt*Math.PI)*.12,gt(O.y+k.y*B*pt)),x.setFromUnitVectors(M,v),g)),z>=16))break}h.count=z,h.instanceMatrix.needsUpdate=!0,w.size>60&&w.clear();for(let[O,{back:k}]of Object.entries(U.beasts))k>T&&b.set(O,k);z=0;let V=0;for(let{x:O,y:k,born:B,until:N,owner:W,free:et,kind:ut}of U.meat){if(T<B||z>=24)continue;let bt=mt(O),nt=gt(k),pt=Math.min(1,(T-B)/350),Pt=pt*(N-T<8e3&&Math.sin(L/90)>.3?.6:1)*(Kn[ut].big?1.35:.95);Math.abs(bt-C.x)>20||Math.abs(nt-C.z)>22||(f.setMatrixAt(z++,p.compose(m.set(bt,.12+Math.abs(Math.sin(L/380+O))*.12+Math.sin(pt*Math.PI)*.7,nt),x.setFromAxisAngle(_,L/900+O),g.setScalar(Math.max(.01,Pt)))),(W===U.own||T>=et)&&d.setMatrixAt(V++,p.compose(m.set(bt,.03,nt),x.identity(),g.setScalar(1+Math.sin(L/220)*.08))))}if(g.setScalar(1),f.count=z,f.instanceMatrix.needsUpdate=!0,d.count=V,d.instanceMatrix.needsUpdate=!0,z=0,U.aim&&I)for(let O=34+L/9%20;O<U.aim.far&&z<22;O+=20)u.setMatrixAt(z++,p.compose(m.set(mt(I.x+U.aim.x*O),.05,gt(I.y+U.aim.y*O)),x.identity(),g.setScalar(1.25-O/800)));g.setScalar(1),u.count=z,u.instanceMatrix.needsUpdate=!0},returned(S,L){return L>=b.get(S)?(b.delete(S),!0):!1},puff:y};function y(S,L,T=1){for(let C=0;C<16;C++){let U=C/16*Math.PI*2,I=.5+Math.random()*.7;n.add("puff",S+Math.cos(U)*.25,.3+Math.random()*.8,L+Math.sin(U)*.25,{vx:Math.cos(U)*I,vy:.35+Math.random()*.5,vz:Math.sin(U)*I,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*T,color:C%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function d0({last:i,start:t=0}){let e=Math.min(i,Math.max(0,t)),n=[],s=0,r=null,o=0,a=12,l=0,c=90,h=!1,f=u=>(e=u,n=[],o=s,e);return{get level(){return e},step(u){if(!(u>0)||u>1){n=[];return}if(s+=u,n.push(u),n.length<45)return;let d=n.sort((x,m)=>x-m).slice(0,41),p=d.reduce((x,m)=>x+m,0)/d.length;if(n=[],p>.02){if(o=s,h)return h=!1,a=Math.min(600,a*4),f(e+1);if(s<l)return;if(e<i)return r??={level:e,pace:p},f(Math.min(i,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:x}=r;return r=null,l=s+c,c=Math.min(1200,c*3),f(x)}r=null;return}if(p>.0182){o=s;return}if(r=null,h&&s-o>6&&(h=!1),e>0&&s-o>a)return h=!0,f(e-1)}}}var Aa=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],p0={get(){try{let i=localStorage.getItem("vuon/quality");return i===null?NaN:Number(i)}catch{return NaN}},set(i){try{localStorage.setItem("vuon/quality",String(i))}catch{}}},m0=.69;function Kv(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function Lf(i){i.add(new Qo("#fffaf4","#bcd99a",1.55));let t=new na("#fff3df",1.9);return i.add(t,t.target),t}async function jv({canvas:i,overlay:t,stage:e,still:n}){let s=await um(),r=matchMedia("(pointer: coarse)").matches,o=p0.get(),a=Aa[o]?o:r?1:0,l=d0({last:Aa.length-1,start:a}),c=new kc({canvas:i,antialias:a<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=Ze,c.shadowMap.enabled=!0,c.shadowMap.type=Ys,c.info.autoReset=!1;let h=zm(s),f=new gs;f.background=new Xt("#bfe6f5"),f.fog=new Io("#cdebd9",24,46);let u=Lf(f);u.castShadow=!0,Object.assign(u.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),u.shadow.bias=-6e-4,u.shadow.normalBias=.03,u.shadow.radius=5,u.shadow.intensity=.55;let d=new pn(30,1.6,.5,120),p=bm(s,{detail:r?.6:1});f.add(p.group);let x=ih(s,f),m=Tm(s,f,x,{detail:r?.6:1}),g=Lm(s,f),_=Fm(s,f),M=o0(s,f,x),v=f0(s,f,h,x),w=u0(f,x),b=Hm(t),y=new ui(s,"panda",{seed:3,lite:!0});y.root.scale.setScalar(Ma),y.root.position.set(mt(Un.x),.4,gt(Un.y)-.72),y.dress({hat:"cone"}),f.add(y.root);let S=x0(f,72),L=km({library:s,items:h,contactShadows:x0,lights:Lf}),T=Qv(s),C={width:900,height:560},U=i.parentElement,I=!1,z=!1,V=0,O={x:0,z:0,distance:17,ready:!1},k=new Map,B=new Map,N=new Map,W=new Map,et=new Map,ut=new Map,bt=new P,nt=new qs,pt=new Rn(new P(0,1,0),0),Pt=new ii,qt=new Zt,Rt=new Wn(new P(-16,-1,-12),new P(16,6,12)),Dt=[],xe=0,Ht=g0(O);i.addEventListener("webglcontextlost",G=>{G.preventDefault(),z=!0}),i.addEventListener("webglcontextrestored",()=>{z=!1});function ne(){let{ratio:G,shadow:E,pixels:F}=Aa[a];c.setPixelRatio(Math.min(devicePixelRatio||1,G,Math.sqrt(F*1e6/(C.width*C.height)))),c.setSize(C.width,C.height,!1),u.castShadow=E>0,E&&u.shadow.mapSize.x!==E&&(u.shadow.mapSize.set(E,E),u.shadow.map?.dispose(),u.shadow.map=null)}function de(){let G=i.getBoundingClientRect();!G.width||!G.height||(C={width:G.width,height:G.height},d.aspect=C.width/C.height,d.updateProjectionMatrix(),L.resize(C.width/C.height),ne())}function ft(G){document.hidden||l.step(G)===void 0||({level:a}=l,p0.set(a),ne())}function Ct(G){G!==I&&(I=G,G?e.prepend(i):U.prepend(i),i.classList.toggle("at-table",G),b.clear(),de())}function q(G,E,F,Y,Z){let $=G.get(E);return $&&$.animal!==F&&($.dispose(),G.delete(E),$=null),$||($=new ui(s,F,Y),$.root.scale.setScalar(Z),f.add($.root),G.set(E,$)),$}function lt(G,E){for(let[F,Y]of G)E.has(F)||(Y.dispose(),G.delete(F))}let Q=new P,yt=new P(0,1,0),ht=new P(0,1,0);function St(G,E,F){O.filming&&(Object.assign(f.fog,{near:24,far:46}),Object.assign(O,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let Y=C.height>520,Z=E?Y?15:11.2:20,$=F?Z*.7:Z,st=E?E.x:Math.sin(Rs.value*.07)*1.4,wt=E?E.z-.3:-.4,Yt=!O.ready||n.matches||Math.hypot(st-O.x,wt-O.z)>9?1:1-Math.exp(-G*5.5);O.x+=(st-O.x)*Yt,O.z+=(wt-O.z)*Yt,O.distance+=($-O.distance)*(O.ready?1-Math.exp(-G*3):1),O.ready=!0,O.aspect=d.aspect,d.position.set(O.x,.5+Math.sin(m0)*O.distance,O.z+Math.cos(m0)*O.distance),d.lookAt(O.x,.5,O.z),d.updateMatrixWorld(),kt()}function zt(G,E){let F=O.filming?1-Math.exp(-G*(E.quick?26:9)):1;O.filming=!0,d.position.lerp(E.eye,F),Q.lerp(E.look,F),yt.lerp(E.up??ht,F).normalize(),d.up.copy(yt),d.lookAt(Q),d.up.set(0,1,0),Object.assign(f.fog,E.far?{near:48,far:118}:{near:24,far:46}),d.fov!==E.fov&&(d.fov=E.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let Y=E.reach?E.eye:E.look;Object.assign(O,{x:Y.x,z:Y.z,reach:E.reach,tilt:Math.atan2(Q.x-d.position.x,Q.z-d.position.z)+d.position.y*.1}),E.reach||(O.x=E.eye.x,O.z=E.eye.z-5),kt()}function kt(){let G=.021484375,E=Math.round(O.x/G)*G,F=Math.round(O.z/G)*G;u.target.position.set(E,0,F),u.position.set(E-6,13,F+6.5),u.target.updateMatrixWorld()}function H(G,E,F){bt.set(G,E,F).project(d);let Y=(bt.x+1)/2*C.width,Z=(1-bt.y)/2*C.height;return{x:Y,y:Z,seen:bt.z<1,inside:bt.z<1&&Y>-140&&Y<C.width+140&&Z>-20&&Z<C.height+90}}function fe(G,E){let{now:F}=E,Y=G.gesture;if(Y)return Y;let Z=F-E.poops.get(G.id);if(Z<om)return{kind:"squat",time:Z};let $=E.impacts.get(G.id);if($&&F-$.started<1320)return{kind:$.action==="flower"?"smitten":"splat",time:F-$.started};let st=E.works.get(G.id);if(st&&F-st.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[st.kind]??"dig",time:F-st.started,heading:Math.atan2(st.x-G.x,st.y-G.y)};for(let Yt of E.projectiles)if(Yt.id===G.id&&F-Yt.started<460&&F>=Yt.started)return{kind:"toss",time:F-Yt.started};if(G.fishing)return{kind:"fish",time:F-G.fishingSince};if(G.seat)return{kind:"sit",time:F};if(G.fun?.kind==="coaster")return{kind:"whee",time:F,quick:E.fun?.state?.coaster.phase==="run"&&M.speed>3.4};if(G.fun?.kind==="wheel")return{kind:"whee",time:F};if(G.fun?.kind==="karts")return{kind:"whee",time:F,driving:!0};if(G.fun?.kind==="toss")return{kind:G.id===E.identity&&E.fun?.pull===1?"aim":"free",time:F,heading:Math.PI};if(G.fun?.kind==="archery")return{kind:"aim",time:F,pull:G.id===E.identity?E.fun?.pull:.5,heading:Math.PI};if(G.behind)return{kind:"perch",time:F};if(G.ride==="boat")return{kind:"row",time:F,stroke:ut.get(G.id)?.stroke??0};if(G.ride&&!ss(G))return{kind:"ride",time:F,turn:(ut.get(G.id)?.spin??0)*.45,quick:G.speed>.6};let wt=G.id===E.identity&&E.hunt.aim;if(G.bow&&(wt||!G.speed))return{kind:"aim",time:F,pull:wt?1:.1,still:!0,heading:wt?Math.atan2(wt.x,wt.y):void 0};if(ss(G))return{kind:"swim",time:F,quick:G.speed>.1};let rt=E.reactions.get(G.id);return rt?.expires>F&&!G.speed?rt.value==="\u{1F44B}"?{kind:"wave",time:F}:rt.value==="\u{1F389}"?{kind:"cheer",time:2400-(rt.expires-F)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[rt.value]??"happy"}:G.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(G.carrying)?"haul":"carry",time:F}:{}}function te(G,E,F){let Y=E.kind==="fish"?"rod":E.kind==="bonk"?"club":E.kind==="pour"?"can":E.kind==="aim"&&F.fun?.kind!=="toss"||F.bow?"bow":E.kind==="carry"||E.kind==="haul"?F.carrying:"";G.gear!==Y&&(G.gear=Y,G.hold(Y?Y==="rod"?Is.rod(h.rod.clone()):Y==="club"?Is.club(h.club.clone()):Y==="can"?Is.can(h.can.clone()):Y==="bow"?Is.bow(h.bow.clone()):Is[E.kind](h.make(Y)):null))}let ee=new Gr({color:"#fdfdf0",transparent:!0,opacity:.85}),Et=new pe(.075,10,8),Ae=new Zn({color:"#f0604f"});function $t(G,E,F){let Y=et.get(E.id);if(!Y){let J=new Ce;J.setAttribute("position",new Be(new Float32Array(42),3)),Y={rope:new Fo(J,ee),bob:new vt(Et,Ae)},Y.rope.frustumCulled=!1,f.add(Y.rope,Y.bob),et.set(E.id,Y)}let Z=Math.min(1,Math.max(0,(F-E.fishingSince-260)/420));G.root.updateWorldMatrix(!1,!0);let $=G.held.localToWorld(new P(0,1.24,0)),st=Xu(E),wt=mt(st.x),rt=gt(st.y),Yt=Math.sin(F/260)*.02+(Math.sin(F/900)>.8?Math.sin(F/45)*.03:0),Gt=new P($.x+(wt-$.x)*Z,$.y+(.06+Yt-$.y)*Z+Math.sin(Z*Math.PI)*.5,$.z+(rt-$.z)*Z),Tt=Y.rope.geometry.attributes.position;for(let J=0;J<14;J++){let At=J/13;Tt.setXYZ(J,$.x+(Gt.x-$.x)*At,$.y+(Gt.y-$.y)*At-Math.sin(At*Math.PI)*.22*Z,$.z+(Gt.z-$.z)*At)}Tt.needsUpdate=!0,Y.bob.position.copy(Gt)}function oe(G,E,F,Y){let Z=ut.get(E.id);Z?.id!==E.ride&&(Z?.dispose(),Z=Ym(E.ride),Z.root.scale.setScalar(.92),f.add(Z.root),ut.set(E.id,Z),Z.at={x:F,z:Y});let $=Math.hypot(F-Z.at.x,Y-Z.at.z),st=Math.max(-.22,Math.min(.22,Math.sin(G.heading-G.turn)*.5));Z.at={x:F,z:Y},$<3&&Z.roll($),Z.root.position.set(F,0,Y),Z.root.rotation.set(0,G.turn,-st,"YXZ"),G.root.position.set(F-Math.sin(G.turn)*hs.driver.back,hs.driver.up,Y-Math.cos(G.turn)*hs.driver.back)}function D(G,E,F,Y,Z){let $=ut.get(E.id);$?.id!=="boat"&&($?.dispose(),$=Pf(),f.add($.root),ut.set(E.id,$),$.at={x:F,z:Y});let st=Math.hypot(F-$.at.x,Y-$.at.z);$.at={x:F,z:Y},st<3&&$.roll(st),$.turn=E.fishing?$.turn??G.turn:G.turn,$.root.position.set(F,If+Math.sin(Z/700)*.03,Y),$.root.rotation.y=$.turn,$.row(Z),G.root.position.set(F+Math.sin($.turn)*ar.driver.front,ar.driver.up+Math.sin(Z/700)*.03,Y+Math.cos($.turn)*ar.driver.front),E.speed>.4&&($.wake??0)<Z&&($.wake=Z+150,x.burst(F-Math.sin($.turn)*1.3,.05,Y-Math.cos($.turn)*1.3,["#ffffff","#c8f0ff"],2))}function A(G){let E=k.get(G.id),F=k.get(G.behind),Y=Dt.find(wt=>wt.player===G);if(!F)return;let Z=ut.get(G.behind);if(Z?.id==="boat"){E.heading=E.turn=Z.turn+Math.PI,E.root.position.set(Z.at.x+Math.sin(Z.turn)*ar.passenger.front,ar.passenger.up,Z.at.z+Math.cos(Z.turn)*ar.passenger.front),Object.assign(Y,{x:E.root.position.x,z:E.root.position.z,height:0});return}let{x:$,z:st}=Z?.at??{x:Y.x,z:Y.z};E.heading=E.turn=F.turn,E.root.position.set($-Math.sin(F.turn)*hs.passenger.back,hs.passenger.up,st-Math.cos(F.turn)*hs.passenger.back),Object.assign(Y,{x:E.root.position.x,z:E.root.position.z,height:hs.passenger.up})}function K(G){let{now:E,delta:F,players:Y,identity:Z}=G,$=O.reach??0,st=(J,At,me=0)=>Math.abs(J-O.x)<Math.max($,Ht.wide)+me&&At>O.z-Math.max($,Ht.deep)-me&&At<O.z+Math.max($,Ht.near)+me;Ht=g0(O),Pt.setFromProjectionMatrix(qt.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),p.group.visible=!O.ready||Pt.intersectsBox(Rt),p.group.visible&&p.update(E,G.garden),M.update(E,O,G.fun,G.time),S.begin();let wt=new Set,rt=new Set,Yt=new Set;Dt=[];for(let J of Y){wt.add(J.id);let At=q(k,J.id,J.animal,{lite:r&&J.id!==Z},Ma);At.simplify(Aa[a].simple>(J.id===Z?1:0)||r&&J.id!==Z);let me=J.seat&&va(xn[J.seat.kind],J.seat.index,xn[J.seat.kind].capacity),fn=mt(me?me.x:J.x),_n=gt(me?me.y:J.y),Qe=fe(J,G),Qn=Qe.kind==="swim",lr=me?.24:Qn?-.5:0;if(J.fishing){let ao=Xu(J);At.heading=Math.atan2(ao.x-J.x,ao.y-J.y)}else me?At.heading=me.heading:Qe.heading!==void 0?At.heading=Qe.heading:J.fun?.kind==="race"&&!J.fun.free?At.heading=Math.PI/2:J.speed>.02?At.heading=Math.atan2(J.vx,J.vy):(Qe.kind==="wave"||Qe.mood)&&(At.heading*=.9);let ti=J.id===Z||st(fn,_n,2);te(At,Qe,J),At.dress(J.outfit),At.fade(J.online);let zn=M.seat(J);if(At.root.position.set(fn,lr,_n),zn?(At.root.position.copy(zn.position),M.orient(At.root,zn.rails),At.heading=At.turn=0):At.root.quaternion.identity(),At.root.visible=ti&&!(zn&&J.id===Z&&G.fun?.seatView),ti?At.update(F,E,{...Qe,speed:me||["fish","row","ride","perch","swim","whee","aim"].includes(Qe.kind)?0:J.speed}):At.turn=At.heading,Qe.kind==="ride"&&(Yt.add(J.id),oe(At,J,fn,_n)),J.ride==="boat"&&(Yt.add(J.id),D(At,J,fn,_n,E)),Yt.has(J.id)&&(ut.get(J.id).root.visible=ti),!ti){Dt.push({player:J,x:fn,z:_n,height:lr});continue}if(zn){Dt.push({player:J,x:zn.position.x,z:zn.position.z,height:zn.position.y,hits:zn.hits});continue}!Qn&&!ss(J)?S.add(fn,_n,Qe.kind==="ride"?.7:.46-At.lift*.2):Qn&&J.speed>.1&&(At.dustAt??0)<E&&(At.dustAt=E+170,x.burst(fn,.1,_n,["#ffffff","#c8f0ff"],3)),J.fishing&&(rt.add(J.id),$t(At,J,E)),!Qn&&!J.behind&&J.ride!=="boat"&&J.speed>.5&&(At.dustAt??0)<E&&(At.dustAt=E+190,x.dust(fn,_n)),Dt.push({player:J,x:fn,z:_n,height:Qe.kind==="ride"?hs.driver.up:lr})}for(let{player:J}of Dt)J.behind&&A(J);for(let[J,At]of ut)Yt.has(J)||(At.dispose(),ut.delete(J));for(let[J,At]of et)rt.has(J)||(At.rope.removeFromParent(),At.rope.geometry.dispose(),At.bob.removeFromParent(),et.delete(J));for(let[J,At]of Object.entries(G.bots))for(let{id:me,index:fn}of At){let _n=J+me,Qe=va(xn[J],fn,xn[J].capacity);wt.add(_n);let Qn=q(k,_n,rm[Number(me.split("-").at(-1))],{lite:!0},Ma);Qn.heading=Qe.heading,Qn.root.position.set(mt(Qe.x),.24,gt(Qe.y)),(Qn.root.visible=st(mt(Qe.x),gt(Qe.y),2))&&(Qn.update(F,E,{kind:"sit",time:E}),S.add(mt(Qe.x),gt(Qe.y),.4))}for(let J of M.cars)if(J.bot&&st(mt(J.x),gt(J.y),3)){wt.add(J.id);let At=q(k,J.id,J.animal,{lite:!0},Ma),me=M.seat({id:J.id,fun:{kind:"karts"}});At.root.position.copy(me.position),M.orient(At.root,me.rails),At.heading=At.turn=0,At.update(F,E,{kind:"whee",time:E,driving:!0}),Dt.push({player:{id:J.id,name:J.name,bot:!0},x:me.position.x,z:me.position.z,height:me.position.y,hits:J.hits})}lt(k,wt);let Gt=new Set;for(let J of G.children){Gt.add(J.id);let At=q(B,J.id,J.animal,{lite:!0},Mm);if(J.speed>.02&&(At.heading=Math.atan2(J.vx,J.vy)),At.root.position.set(mt(J.x),0,gt(J.y)),!(At.root.visible=st(mt(J.x),gt(J.y),2))){At.turn=At.heading;continue}At.update(F,E,J.following===null?{kind:"think",time:E,speed:J.speed}:{speed:J.speed,mood:J.speed?"happy":void 0}),S.add(mt(J.x),gt(J.y),.28)}lt(B,Gt),y.root.visible=st(y.root.position.x,y.root.position.z,2),y.root.visible&&y.update(F,E,G.marketThrowing?{kind:"toss",time:E%520,mood:"dizzy"}:{});for(let J of G.garden.piles)if(!N.has(J.id)){let At=h.make("poop");At.position.set(mt(J.x),0,gt(J.y)),At.castShadow=!0,f.add(At),N.set(J.id,{mesh:At,born:E})}for(let[J,At]of N){if(!G.garden.piles.some(fn=>fn.id===J)){At.mesh.removeFromParent(),N.delete(J);continue}let me=(E-At.born)/420;At.mesh.scale.setScalar(1.15*(me<1?Math.max(.01,1+Math.sin(me*9)*.25*(1-me))*Math.min(1,me*3):1))}_t(G),G.garden.houseActive&&Math.random()<F*7&&x.hearts(mt(Xe.x),2.1,gt(Xe.y)+.7);for(let J of G.gestures)J.action==="hug"&&Math.random()<F*8&&x.hearts(mt(J.pose.center.x),1.25,gt(J.pose.center.y)),J.action==="bonk"&&J.pose.hit&&xe+200<E&&(xe=E,x.burst(mt(J.pose.target.x),1.2,gt(J.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!n.matches&&Math.abs(O.x)<13&&Math.abs(O.z)<9&&Math.random()<F*5&&x.petal(O.x+(Math.random()-.3)*14,5,O.z+(Math.random()-.6)*9);let Tt=Y.find(J=>J.id===Z);v.update(F,E,G.time,O,G.hunt,Tt),_.update(F,E,G.time,O,Tt,S,G.hunt,(J,At)=>{if(!v.returned(J,At))return!1;let me=_.list.find(fn=>fn.id===J);return v.puff(mt(me.x),gt(me.y)),!0}),g.update(E,G.time,O,G.farm,new Map(Y.map(J=>[J.id,J.name])),Z),w.update(E,O,G.beach,S),m.update(F,E,O,n.matches,d,Ht),S.end()}function _t(G){let{now:E,projectiles:F,players:Y}=G,Z=new Set;for(let $ of F){let st=(E-$.started)/480;if(st<0||st>=1)continue;Z.add($);let wt=W.get($);wt||(wt=h.make($.icon??tr[$.action].icon),wt.scale.setScalar(1.3),wt.castShadow=!0,f.add(wt),W.set($,wt));let rt=Y.find(Tt=>Tt.id===$.target)??$.to,Yt=$.from.x+(rt.x-$.from.x)*st,Gt=$.from.y+(rt.y-$.from.y)*st;wt.position.set(mt(Yt),.75+Math.sin(st*Math.PI)*1.35,gt(Gt)),wt.rotation.set(st*9,st*6,0)}for(let[$,st]of W)if(!Z.has($)){st.removeFromParent(),W.delete($);let wt=Dt.find(rt=>rt.player.id===$.target);if(!wt||E-$.started>900)continue;$.action==="flower"?x.hearts(wt.x,1.1,wt.z,6):x.burst(wt.x,.9,wt.z,$.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let ct=(G,E,F)=>{E.inside&&b.place(G,E,F)};function It(G){b.begin();let{now:E,identity:F}=G;for(let{player:Y,x:Z,z:$,height:st,hits:wt}of Dt){let rt=H(Z,st+1.52,$);if(!rt.seen)continue;let Yt=G.speech.get(Y.id),Gt=Yt?.expires>E;if(Gt&&b.speech(Y.id,rt,Yt.value,Y.id===F,C.width),!rt.inside)continue;wt!==void 0&&b.place("hits"+Y.id,H(Z,st+1.95,$),"\u{1F4A5} "+wt),b.name(Y,rt,Y.id===F);let Tt=G.impacts.get(Y.id),J=G.reactions.get(Y.id),At=Tt&&E-Tt.started<1320?tr[Tt.action].impact:J?.expires>E?J.value:"";At&&b.mark(Y.id,rt,At,Gt)}if(F){for(let[Z,$]of Object.entries(xn))ct(Z,H(mt($.x),1.62,gt($.y)),$.label);let Y=Dt.find(({player:Z})=>Z.id===F)?.player;if(Y)for(let Z of _.list)Z.root.visible&&Math.hypot(Z.x-Y.x,Z.y-Y.y)<(Y.bow?420:190)&&ct(Z.id,H(mt(Z.x),Kn[Z.kind].tall+.3,gt(Z.y)),Kn[Z.kind].label+(G.hunt.left(Z)&&" "+G.hunt.left(Z)));w.rally&&ct("ball",H(w.rally.x,w.rally.y,w.rally.z),w.rally.text),ct("house",H(mt(Xe.x),3.35,gt(Xe.y)),"Nh\xE0 t\xECnh y\xEAu")}b.end()}function Ut(G){if(z)return;let E=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,Rs.value=n.matches?0:G.now/1e3,ft(G.rawDelta),T.paint(c,C,G),I){L.render(c,G);return}let F=G.players.find(st=>st.id===G.identity),Y=G.garden.visitors.includes(G.identity);K(G);let Z=F?{x:mt(F.x),z:gt(F.y)}:Y?{x:mt(Xe.x),z:gt(Xe.doorY)}:null,$=M.shot(F,G.fun?.seatView,d.aspect,G.now);$?zt(G.delta,$):St(G.delta,Z,Y||!!(F?.gesture&&F.gesture.kind)),F&&!$?(bt.set(Z.x,.7,Z.z).applyMatrix4(d.matrixWorldInverse),Qc.point.value.set(bt.x/-bt.z,bt.y/-bt.z,-bt.z,.15)):Qc.point.value.w=0,x.update(G.delta),It(G),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(V++%Aa[a].every),c.render(f,d),ot.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:a,cpu:performance.now()-E}}let ot={stats:null,scene:f,library:s,resize:de,render:Ut,setTable:Ct,table:L,preview:T.set,pick(G,E,F){let Y=Dt.filter(({player:st})=>st.id!==F&&st.online).sort((st,wt)=>wt.z-st.z);for(let{player:st,x:wt,z:rt,height:Yt}of Y){let Gt=H(wt,Yt+1.5,rt),Tt=H(wt,Yt,rt),J=(Tt.y-Gt.y)*.38+6;if(Math.abs(G-Tt.x)<J&&E>Gt.y-4&&E<Tt.y+10)return{player:st}}let Z=H(mt(Xe.x),3,gt(Xe.y)),$=H(mt(Xe.x),0,gt(Xe.doorY));if(Math.abs(G-$.x)<($.y-Z.y)*.42&&E>Z.y&&E<$.y+12)return{house:!0};for(let st of _.list){if(!st.root.visible)continue;let wt=Kn[st.kind].tall,rt=H(mt(st.x),wt,gt(st.y)),Yt=H(mt(st.x),0,gt(st.y));if(Math.abs(G-Yt.x)<(Yt.y-rt.y)*.42+10&&E>rt.y-6&&E<Yt.y+12)return{beast:st.id}}return nt.setFromCamera(new dt(G/C.width*2-1,1-E/C.height*2),d),nt.ray.intersectPlane(pt,bt)?{ground:{x:as(bt.x),y:ls(bt.z)}}:{}},soil(){g.refresh()},work({kind:G,x:E,y:F,crop:Y}){let Z=mt(E),$=gt(F);if(g.refresh(),G==="water")for(let st=0;st<3;st++)setTimeout(()=>x.burst(Z,.7,$,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+st*170);else G==="harvest"?(x.burst(Z,.5,$,["#ffe27a","#fff6d5","#a9dc6a"],12),x.confetti(Z,.8,$,8)):G==="worm"?x.burst(Z,.4,$,["#a8d86a","#86c24a"],6):G==="pick"?x.burst(Z,.4,$,["#fff6d5","#ffe27a","#ffffff"],9):G==="sand"?x.burst(Z,.3,$,["#f3dfae","#e6c98c","#fff3d0"],9):x.burst(Z,.25,$,["#a97650","#8a5a3a","#c79a6c"],8)},cheerBeast(G,E){let F=_.cheer(G,E);F&&x.hearts(mt(F.x),Kn[F.kind].tall*.85,gt(F.y),7)},sight(G,E){let{x:F,y:Y,z:Z}=M.aimPoint(G,E);return H(F,Y,Z)},locate(G){let E=Dt.find(({player:F})=>F.id===G);return E&&H(E.x,E.height+.8,E.z)},clear(){for(let G of[k,B])lt(G,new Set);for(let G of ut.values())G.dispose();ut.clear();for(let{mesh:G}of N.values())G.removeFromParent();N.clear(),x.clear(),b.clear(),O.ready=!1}};async function at(){let G=[],E=[];f.traverse(F=>{F.isLight||F===f||!F.isObject3D||(G.push([F,F.visible,F.frustumCulled]),F.visible=!0,F.frustumCulled=!1,F.isInstancedMesh&&!F.count&&(E.push(F),F.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(f,d),new Promise(F=>{setTimeout(F,4e3)})]),c.setViewport(0,0,1,1),c.render(f,d),c.setViewport(0,0,C.width,C.height);for(let[F,Y,Z]of G)F.visible=Y,F.frustumCulled=Z;for(let F of E)F.count=0}function Lt(){let G=Object.entries(to).filter(([,{slot:Y}])=>Y==="top"||Y==="pants"),E=new ui(s,"corgi",{lite:!0}),F=()=>{let[Y,{slot:Z}]=G.pop();E.dress({[Z]:Y}),z||c.compileAsync(E.root,d,f),G.length?setTimeout(F,250):E.dispose()};setTimeout(F,1500)}return U=i.parentElement,de(),await at(),Lt(),ot}var g0=({distance:i,aspect:t=1.6})=>({wide:i*.42*Math.max(1,t)+4.2,deep:i*.72+3.5,near:i*.3+5});function x0(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Le(new sn(2,2).rotateX(-Math.PI/2),new He({map:new qn(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,i.add(r);let o=new Zt,a=0;return{begin(){a=0},add(l,c,h,f=.02){a<t&&r.setMatrixAt(a++,o.makeScale(h,1,h*.85).setPosition(l,f,c))},end(){r.count=a,r.instanceMatrix.needsUpdate=!0}}}function Qv(i){let t=new gs;Lf(t).position.set(-3,5,6);let n=new pn(22,1,.1,40),s=new Map,r=new Map;return{set(o,a){a?s.set(o,Object.assign(a,{fresh:!0})):s.delete(o)},paint(o,a,l){for(let[c,h]of s){if(!h.live&&!h.fresh||h.when?.()===!1)continue;h.fresh=!1;let f=c.id||h.animal,u=r.get(f);(!u||u.animal!==h.animal)&&(u?.dispose(),u=new ui(i,h.animal,{seed:1.2}),r.set(f,u),t.add(u.root));for(let w of r.values())w.root.visible=w===u;u.dress(h.outfit),u.heading=h.turn?.(l.now)??.22;let d=h.live?1:40;for(let w=0;w<d;w++)u.update(h.live?l.delta:.03,h.live?l.now:1500,h.act?.(l.now)??{});let p=o.getPixelRatio(),x=Math.min(1/p,a.width/c.width,a.height/c.height),m=c.width*x,g=c.height*x;n.aspect=m/g,n.updateProjectionMatrix();let _=h.close?4.7:7;n.position.set(0,h.close?1.55:1.8,_),n.lookAt(0,h.close?1.42:1.16,0);let M=o.domElement;o.setViewport(0,0,m,g),o.setScissor(0,0,m,g),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,n);let v=c.getContext("2d");v.clearRect(0,0,c.width,c.height),v.drawImage(M,0,M.height-g*p,m*p,g*p,0,0,c.width,c.height),o.setScissorTest(!1),o.setViewport(0,0,a.width,a.height)}}}}export{jv as createView,Kv as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

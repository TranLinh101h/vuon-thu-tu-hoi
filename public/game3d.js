var Td=0,Zh=1,Ad=2;var Bs=1,Rd=2,Br=3,ds=0,An=1,fn=2,zs=0,zr=1,$h=2,Jh=3,Kh=4,Cd=5;var ks=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Ud=201,Fd=202,Od=203,jh=204,Qh=205,Bd=206,zd=207,kd=208,Hd=209,Gd=210,Vd=211,Wd=212,Xd=213,qd=214,tl=0,el=1,nl=2,_r=3,il=4,sl=5,rl=6,ol=7,Ol=0,Yd=1,Zd=2,Ci=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,ou=7,Fh="attached",$d="detached",au=300,Xi=301,ps=302,qo=303,Yo=304,Mr=1e3,Si=1001,al=1002,$e=1003,Bl=1004;var lu=1005;var Qe=1006,Jd=1007;var Hs=1008;var In=1009,cu=1010,hu=1011,kr=1012,zl=1013,mi=1014,Mn=1015,gi=1016,kl=1017,Hl=1018,Gs=1020,uu=35902,fu=35899,du=1021,pu=1022,Kn=1023,Ti=1026,Pi=1027,Gl=1028,Vl=1029,ms=1030,Wl=1031;var Xl=1033,Zo=33776,$o=33777,Jo=33778,Ko=33779,ql=35840,Yl=35841,Zl=35842,$l=35843,Jl=36196,Kl=37492,jl=37496,Ql=37488,tc=37489,jo=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,yc=36495,_c=36283,Mc=36284,Qo=36285,vc=36286;var po=2300,ll=2301,ja=2302,Oh=2303,Bh=2400,zh=2401,kh=2402;var Kd=3200;var ta=0,jd=1,qi="",Ye="srgb",mo="srgb-linear",go="linear",Pe="srgb";var Qa=7680;var Qd=519,tp=512,ep=513,np=514,mu=515,ip=516,sp=517,gu=518,xu=519,yu=35044,ea=35048;var _u="300 es",$n=2e3,vr=2001;function m0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var g0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(g0.Float16Array=Float16Array);function x0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rp(){let i=xo("canvas");return i.style.display="block",i}var Nf={},br=null;function yo(...i){let t="THREE."+i.shift();br?br("log",t,...i):console.log(t,...i)}function op(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=op(i);let t="THREE."+i.shift();if(br)br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=op(i);let t="THREE."+i.shift();if(br)br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ei(...i){let t=i.join(" ");t in Nf||(Nf[t]=!0,ee(...i))}function ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lp={[tl]:tl,[nl]:rl,[il]:il,[_r]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:_r},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,cl=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function y0(i,t){return(i%t+t)%t}function oh(i,t,e){return(1-e)*i+e*t}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new L,Uf=new De,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],T=s[2],b=s[5],x=s[8];return r[0]=o*y+a*_+l*T,r[3]=o*m+a*M+l*b,r[6]=o*g+a*v+l*x,r[1]=c*y+u*_+d*T,r[4]=c*m+u*M+d*b,r[7]=c*g+u*v+d*x,r[2]=h*y+f*_+p*T,r[5]=h*m+f*M+p*b,r[8]=h*g+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new ce,Ff=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mo]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Me=_0();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=xo("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M0=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var v0=0,hh=new L,wn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Qe,o=Hs,a=Kn,l=In,c=i.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Yi(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=au;wn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,T=(g+1)/2,b=(u+h)/4,x=(d+y)/4,S=(p+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_o=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,y,m)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,y=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;e[0]=h+y*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;e[0]=h-y*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,y=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*u,e[4]=y-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-y*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,S0)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ss.crossVectors(n,Fn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ss.crossVectors(n,Fn)),ss.normalize(),ya.crossVectors(Fn,ss),s[0]=ss.x,s[4]=ya.x,s[8]=Fn.x,s[1]=ss.y,s[5]=ya.y,s[9]=Fn.y,s[2]=ss.z,s[6]=ya.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],M=n[7],v=n[11],T=n[15],b=s[0],x=s[4],S=s[8],P=s[12],E=s[1],R=s[5],U=s[9],I=s[13],B=s[2],G=s[6],W=s[10],k=s[14],C=s[3],F=s[7],X=s[11],ot=s[15];return r[0]=o*b+a*E+l*B+c*C,r[4]=o*x+a*R+l*G+c*F,r[8]=o*S+a*U+l*W+c*X,r[12]=o*P+a*I+l*k+c*ot,r[1]=u*b+d*E+h*B+f*C,r[5]=u*x+d*R+h*G+f*F,r[9]=u*S+d*U+h*W+f*X,r[13]=u*P+d*I+h*k+f*ot,r[2]=p*b+y*E+m*B+g*C,r[6]=p*x+y*R+m*G+g*F,r[10]=p*S+y*U+m*W+g*X,r[14]=p*P+y*I+m*k+g*ot,r[3]=_*b+M*E+v*B+T*C,r[7]=_*x+M*R+v*G+T*F,r[11]=_*S+M*U+v*W+T*X,r[15]=_*P+M*I+v*k+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],_=l*f-c*h,M=a*f-c*d,v=a*h-l*d,T=o*f-c*u,b=o*h-l*u,x=o*d-a*u;return e*(y*_-m*M+g*v)-n*(p*_-m*T+g*b)+s*(p*M-y*T+g*x)-r*(p*v-y*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],_=e*a-n*o,M=e*l-s*o,v=e*c-r*o,T=n*l-s*a,b=n*c-r*a,x=s*c-r*l,S=u*y-d*p,P=u*m-h*p,E=u*g-f*p,R=d*m-h*y,U=d*g-f*y,I=h*g-f*m,B=_*I-M*U+v*R+T*E-b*P+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return t[0]=(a*I-l*U+c*R)*G,t[1]=(s*U-n*I-r*R)*G,t[2]=(y*x-m*b+g*T)*G,t[3]=(h*b-d*x-f*T)*G,t[4]=(l*E-o*I-c*P)*G,t[5]=(e*I-s*E+r*P)*G,t[6]=(m*v-p*x-g*M)*G,t[7]=(u*x-h*v+f*M)*G,t[8]=(o*U-a*E+c*S)*G,t[9]=(n*E-e*U-r*S)*G,t[10]=(p*b-y*v+g*_)*G,t[11]=(d*v-u*b-f*_)*G,t[12]=(a*P-o*R-l*S)*G,t[13]=(e*R-n*P+s*S)*G,t[14]=(y*M-p*T-m*_)*G,t[15]=(u*T-d*M+h*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,y=o*u,m=o*d,g=a*d,_=l*c,M=l*u,v=l*d,T=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(f+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(h+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,u=1/a,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===$n)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===$n)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new L,oi=new Xt,b0=new L(0,0,0),S0=new L(1,1,1),ss=new L,ya=new L,Fn=new L,Bf=new Xt,zf=new De,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E0=0,kf=new L,nr=new De,Bi=new Xt,_a=new L,jr=new L,w0=new L,T0=new De,Hf=new L(1,0,0),Gf=new L(0,1,0),Vf=new L(0,0,1),Wf={type:"added"},A0={type:"removed"},ir={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,rn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new zn,n=new De,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ce}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(jr,_a,this.up):Bi.lookAt(_a,jr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Bi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),ir.child=t,this.dispatchEvent(ir),ir.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};rn.DEFAULT_UP=new L(0,1,0);var oe=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=y0(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Me.workingToColorSpace(_n.copy(this),t),Math.round(ye(_n.r*255,0,255))*65536+Math.round(ye(_n.g*255,0,255))*256+Math.round(ye(_n.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ye){Me.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Cs),ai.s===0&&(ai.h=Cs.h),Cs.s===0&&(Cs.h=ai.h);let n=oh(ai.h,Cs.h,e),s=oh(ai.s,Cs.s,e),r=oh(ai.l,Cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Gt;Gt.NAMES=up;var Mo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new L,zi=new L,mh=new L,ki=new L,sr=new L,rr=new L,Xf=new L,gh=new L,xh=new L,yh=new L,_h=new ve,Mh=new ve,vh=new ve,Tr=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),zi.subVectors(n,e),mh.subVectors(t,e);let o=li.dot(li),a=li.dot(zi),l=li.dot(mh),c=zi.dot(zi),u=zi.dot(mh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _h.setScalar(0),Mh.setScalar(0),vh.setScalar(0),_h.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),zi.subVectors(t,e),li.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),gh.subVectors(t,n);let l=sr.dot(gh),c=rr.dot(gh);if(l<=0&&c<=0)return e.copy(n);xh.subVectors(t,s);let u=sr.dot(xh),d=rr.dot(xh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(sr,o);yh.subVectors(t,r);let f=sr.dot(yh),p=rr.dot(yh);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(rr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Xf.subVectors(r,s),a=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(Xf,a);let g=1/(m+y+h);return o=y*g,a=h*g,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),va.subVectors(this.max,Qr),or.subVectors(t.a,Qr),ar.subVectors(t.b,Qr),lr.subVectors(t.c,Qr),!bh(C0,or,ar,lr,va)))return!1;rs.subVectors(ar,or),os.subVectors(lr,ar),Ps.subVectors(or,lr);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ps.z,Ps.y,rs.z,0,-rs.x,os.z,0,-os.x,Ps.z,0,-Ps.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ps.y,Ps.x,0];return bh(e,or,ar,lr,va)?(ba.crossVectors(rs,os),e=[ba.x,ba.y,ba.z],bh(e,or,ar,lr,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],ci=new L,Ma=new hi,or=new L,ar=new L,lr=new L,rs=new L,os=new L,Ps=new L,Qr=new L,va=new L,ba=new L,Is=new L,C0=[1,0,0,0,1,0,0,0,1];function bh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var je=new L,Sa=new gt,P0=0,Oe=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}};var Ar=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},I0=new hi,to=new L,Sh=new L,kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):I0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Sh)),this.expandByPoint(to.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L0=0,Zn=new Xt,Eh=new rn,cr=new L,On=new hi,eo=new hi,vi=new L,Ea=new L,wa=new L,Re=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m0(t)?Rr:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,On.min),wa.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(wa)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ea.addVectors(On.min,eo.min),wa.addVectors(On.max,eo.max),On.expandByPoint(Ea),On.expandByPoint(wa)):(On.expandByPoint(eo.min),On.expandByPoint(eo.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vi.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),vi.add(cr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let u=new L,d=new L,h=new L,f=new gt,p=new gt,y=new gt,m=new L,g=new L;function _(P,E,R){c[P]=c[E]=c[R]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),y.fromBufferAttribute(r,R),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(U),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(U),a[P].add(m),a[E].add(m),a[R].add(m),l[P].add(g),l[E].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,E=M.length;P<E;++P){let R=M[P],U=R.start,I=R.count;for(let B=U,G=Math.min(t.count,U+I);B<G;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new L,T=new L,b=new L,x=new L;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let E=a[P];v.copy(E),v.sub(b.multiplyScalar(b.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),T.crossVectors(x,E);let U=T.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,E=n.count;P<E;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Oe(h,u,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new L,Cr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.data.array)}},wh=new L,D0=new L,N0=new ce,En=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N0.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U0=0,ui=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=zr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Qh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pr=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,no=new L,ur=new L,fr=new L,dr=new gt,io=new gt,fp=new Xt,Ta=new L,so=new L,Aa=new L,Yf=new gt,Th=new gt,Zf=new gt,bo=class extends rn{constructor(t=new Pr){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Cr(n,3,0,!1)),hr.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ra(Ta.set(-.5,-.5,0),fr,o,ur,s,r),Ra(so.set(.5,-.5,0),fr,o,ur,s,r),Ra(Aa.set(.5,.5,0),fr,o,ur,s,r),Yf.set(0,0),Th.set(1,0),Zf.set(1,1);let a=t.ray.intersectTriangle(Ta,so,Aa,!1,no);if(a===null&&(Ra(so.set(-.5,.5,0),fr,o,ur,s,r),Th.set(0,1),a=t.ray.intersectTriangle(Ta,Aa,so,!1,no),a===null))return;let l=t.ray.origin.distanceTo(no);l<t.near||l>t.far||e.push({distance:l,point:no.clone(),uv:Tr.getInterpolation(no,Ta,so,Aa,Yf,Th,Zf,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ra(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(io.x=r*dr.x-s*dr.y,io.y=s*dr.x+r*dr.y):io.copy(dr),i.copy(t),i.x+=io.x,i.y+=io.y,i.applyMatrix4(fp)}var Gi=new L,Ah=new L,Ca=new L,Pa=new L,Ns=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=Pa.dot(this.direction),l=-Pa.dot(Ca),c=Pa.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ah).addScaledVector(Ca,h),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(u),x,S,P,E,R,U,I,B,G,W,k,C;if(v>=T&&v>=b?(P=l,U=d,G=p,C=g,l>=0?(x=c,S=u,E=h,R=f,I=y,B=m,W=_,k=M):(x=u,S=c,E=f,R=h,I=m,B=y,W=M,k=_)):T>=b?(P=c,U=h,G=y,C=_,c>=0?(x=u,S=l,E=f,R=d,I=m,B=p,W=M,k=g):(x=l,S=u,E=d,R=f,I=p,B=m,W=g,k=M)):(P=u,U=f,G=m,C=M,u>=0?(x=l,S=c,E=d,R=h,I=p,B=y,W=g,k=_):(x=c,S=l,E=h,R=d,I=y,B=p,W=_,k=g)),P===0)return null;let F=x/P,X=S/P,ot=1/P,pt=E-F*U,Pt=R-X*U,j=I-F*G,mt=B-X*G,At=W-F*C,Ht=k-X*C,yt=At*mt-Ht*j,Vt=pt*Ht-Pt*At,Se=j*Pt-mt*pt;if(s){if(yt<0||Vt<0||Se<0)return null}else if((yt<0||Vt<0||Se<0)&&(yt>0||Vt>0||Se>0))return null;let Wt=yt+Vt+Se;if(Wt===0)return null;let ae=ot*(yt*U+Vt*G+Se*C);return(Wt>0?ae<0:ae>0)?null:this.at(ae/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new Xt,Ls=new Ns,Ia=new kn,Jf=new L,La=new L,Da=new L,Na=new L,Kf=new L,jf=new L,Qf=new L,Ua=new gt,Fa=new gt,Oa=new gt,Rh=new ve,Ba=new ve,td=new L,za=new L,Et=class extends rn{constructor(t=new Re,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ba.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Rh.fromBufferAttribute(o[c],e),a?Ba.addScaledVector(Rh,d):Ba.addScaledVector(Rh.sub(n),d))}n.add(Ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Ia.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ia,Jf)===null||Ls.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&($f.copy(r).invert(),Ls.copy(t.ray).applyMatrix4($f),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=M;v<T;v+=3){let b=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);s=ka(this,g,t,n,c,u,d,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=ka(this,o,t,n,c,u,d,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=M;v<T;v+=3){let b=v,x=v+1,S=v+2;s=ka(this,g,t,n,c,u,d,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=m,M=m+1,v=m+2;s=ka(this,o,t,n,c,u,d,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function F0(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ds,a),l===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,La),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Na);let u=F0(i,t,e,n,La,Da,Na,td);if(u){let d=new L;Tr.getBarycoord(td,La,Da,Na,d),s&&(i.getVertexAttribute("uv",a,Ua),i.getVertexAttribute("uv",l,Fa),i.getVertexAttribute("uv",c,Oa),u.uv=new gt().addScaledVector(Ua,d.x).addScaledVector(Fa,d.y).addScaledVector(Oa,d.z)),r&&(i.getVertexAttribute("uv1",a,Ua),i.getVertexAttribute("uv1",l,Fa),i.getVertexAttribute("uv1",c,Oa),u.uv1=new gt().addScaledVector(Ua,d.x).addScaledVector(Fa,d.y).addScaledVector(Oa,d.z)),o&&(i.getVertexAttribute("normal",a,Kf),i.getVertexAttribute("normal",l,jf),i.getVertexAttribute("normal",c,Qf),u.normal=new L().addScaledVector(Kf,d.x).addScaledVector(jf,d.y).addScaledVector(Qf,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new L,materialIndex:0};Tr.getNormal(La,Da,Na,h.normal),u.face=h,u.barycoord=d}return u}var ro=new ve,ed=new ve,nd=new ve,id=new ve,oo=new ve,Ha=new L,Ch=new kn,sd=new Xt,Ph=new Ns,So=class extends Et{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(s),t.ray.intersectsSphere(Ch)!==!1&&(sd.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(sd),!(this.boundingBox!==null&&Ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ph)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(oo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,oo),n.x=oo.x,n.y=oo.y,n.z=oo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$d?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ed.fromBufferAttribute(s.attributes.skinIndex,t),nd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ro.copy(e),e.set(0,0,0,0)):(ro.set(e.x,e.y,e.z,1),e.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=nd.getComponent(r);if(o!==0){let a=ed.getComponent(r);id.copy(ro).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(id,o)}}return e.isVector4&&(e.w=ro.w),e.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},fi=class extends wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,u=$e,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new Xt,O0=new Xt,Eo=class i{constructor(t=[],e=[]){this.uuid=Yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:O0;rd.multiplyMatrices(a,e[r]),rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fi(e,t,t,Kn,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(ee("Skeleton: No bone found with UUID:",r),o=new Ir),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Lr=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Xt,od=new Xt,Ga=[],ad=new hi,B0=new Xt,ao=new Et,lo=new kn,Ie=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),ad.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),lo.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),od.multiplyMatrices(n,pr),ao.matrixWorld=od,ao.raycast(t,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(s*this.count),s,this.count,Gl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new kn,z0=new gt(.5,.5),Va=new L,Ri=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,g-p,T-_).normalize(),s[1].setComponents(c+o,f+u,g+p,T+_).normalize(),s[2].setComponents(c+a,f+d,g+y,T+M).normalize(),s[3].setComponents(c-a,f-d,g-y,T-M).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,f-h,g-m,T-v).normalize();else if(s[4].setComponents(c-l,f-h,g-m,T-v).normalize(),e===$n)s[5].setComponents(c+l,f+h,g+m,T+v).normalize();else if(e===vr)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=z0.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new Xt,dl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pl=new L,ml=new L,cd=new Xt,co=new Ns,Wa=new kn,Ih=new L,hd=new L,wo=class extends rn{constructor(t=new Re,e=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pl.fromBufferAttribute(e,s-1),ml.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new re(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;cd.copy(s).invert(),co.copy(t.ray).applyMatrix4(cd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=c){let g=u.getX(y),_=u.getX(y+1),M=Xa(this,t,co,l,g,_,y);M&&e.push(M)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(f),g=Xa(this,t,co,l,y,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=c){let g=Xa(this,t,co,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=Xa(this,t,co,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(pl.fromBufferAttribute(a,s),ml.fromBufferAttribute(a,r),e.distanceSqToSegment(pl,ml,Ih,hd)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ih);if(!(c<t.near||c>t.far))return{distance:c,point:hd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var To=class extends wn{constructor(t=[],e=Xi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hn=class extends wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends wn{constructor(t,e,n=mi,s,r,o,a=$e,l=$e,c,u=Ti,d=1){if(u!==Ti&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ao=class extends Wi{constructor(t,e=mi,n=Xi,s,r,o=$e,a=$e,l,c=Ti){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function p(y,m,g,_,M,v,T,b,x,S,P){let E=v/x,R=T/S,U=v/2,I=T/2,B=b/2,G=x+1,W=S+1,k=0,C=0,F=new L;for(let X=0;X<W;X++){let ot=X*R-I;for(let pt=0;pt<G;pt++){let Pt=pt*E-U;F[y]=Pt*_,F[m]=ot*M,F[g]=B,c.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[g]=b>0?1:-1,u.push(F.x,F.y,F.z),d.push(pt/x),d.push(1-X/S),k+=1}}for(let X=0;X<S;X++)for(let ot=0;ot<x;ot++){let pt=h+ot+G*X,Pt=h+ot+G*(X+1),j=h+(ot+1)+G*(X+1),mt=h+(ot+1)+G*X;l.push(pt,Pt,mt),l.push(Pt,j,mt),C+=6}a.addGroup(f,C,P),f+=C,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},on=class i extends Re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=n*2+r,y=s+1,m=new L,g=new L;for(let _=0;_<=p;_++){let M=0,v=0,T=0,b=0;if(_<=n){let P=_/n,E=P*Math.PI/2;v=-u-t*Math.cos(E),T=t*Math.sin(E),b=-t*Math.cos(E),M=P*d}else if(_<=n+r){let P=(_-n)/r;v=-u+P*e,T=t,b=0,M=d+P*h}else{let P=(_-n-r)/n,E=P*Math.PI/2;v=u+t*Math.sin(E),T=t*Math.cos(E),b=t*Math.sin(E),M=d+h+P*d}let x=Math.max(0,Math.min(1,M/f)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let P=0;P<=s;P++){let E=P/s,R=E*Math.PI*2,U=Math.sin(R),I=Math.cos(R);g.x=-T*I,g.y=v,g.z=T*U,a.push(g.x,g.y,g.z),m.set(-T*I,b,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+S,x)}if(_>0){let P=(_-1)*y;for(let E=0;E<s;E++){let R=P+E,U=P+E+1,I=_*y+E,B=_*y+E+1;o.push(R,U,I),o.push(U,B,I)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},di=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],m=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function _(){let v=new L,T=new L,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],E=S/r,R=E*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,B=I*l+a,G=Math.sin(B),W=Math.cos(B);T.x=R*G,T.y=-E*n+m,T.z=R*W,d.push(T.x,T.y,T.z),v.set(G,x,W).normalize(),h.push(v.x,v.y,v.z),f.push(I,1-E),P.push(p++)}y.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let E=y[P][S],R=y[P+1][S],U=y[P+1][S+1],I=y[P][S+1];(t>0||P!==0)&&(u.push(E,R,I),b+=3),(e>0||P!==r-1)&&(u.push(R,U,I),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let T=p,b=new gt,x=new L,S=0,P=v===!0?t:e,E=v===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*E,0),h.push(0,E,0),f.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let B=U/s*l+a,G=Math.cos(B),W=Math.sin(B);x.x=P*W,x.y=m*E,x.z=P*G,d.push(x.x,x.y,x.z),h.push(0,E,0),b.x=G*.5+.5,b.y=W*.5*E+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let I=T+U,B=R+U;v===!0?u.push(B,B+1,I):u.push(B+1,B,I),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Le=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,v=new L,T=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],T),l(M,v,T,_)}function l(_,M,v,T){let b=T+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=_.clone().lerp(v,S/b),E=M.clone().lerp(v,S/b),R=b-S;for(let U=0;U<=R;U++)U===0&&S===b?x[S][U]=P:x[S][U]=P.clone().lerp(E,U/R)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let E=Math.floor(P/2);P%2===0?(h(x[S][E+1]),h(x[S+1][E]),h(x[S][E])):(h(x[S][E+1]),h(x[S+1][E+1]),h(x[S+1][E]))}}function c(_){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(v,1-T)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],T=o[_+4],b=Math.max(M,v,T),x=Math.min(M,v,T);b>.9&&x<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new L,M=new L,v=new L,T=new L,b=new gt,x=new gt,S=new gt;for(let P=0,E=0;P<r.length;P+=9,E+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),b.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),T.copy(_).add(M).add(v).divideScalar(3);let R=m(T);y(b,E+0,_,R),y(x,E+2,M,R),y(S,E+4,v,R)}}function y(_,M,v,T){T<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Xt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends Nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ud=new L,fd=new L,Lh=new Mu,Dh=new Mu,Nh=new Mu,Ur=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),c=fd);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Lh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),Dh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),Nh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Dh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Nh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Lh.calc(l),Dh.calc(l),Nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function k0(i,t){let e=1-i;return e*e*t}function H0(i,t){return 2*(1-i)*i*t}function G0(i,t){return i*i*t}function uo(i,t,e,n){return k0(i,t)+H0(i,e)+G0(i,n)}function V0(i,t){let e=1-i;return e*e*e*t}function W0(i,t){let e=1-i;return 3*e*e*i*t}function X0(i,t){return 3*(1-i)*i*i*t}function q0(i,t){return i*i*i*t}function fo(i,t,e,n,s){return V0(i,t)+W0(i,e)+X0(i,n)+q0(i,s)}var Co=class extends Gn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends Gn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Gn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Gn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Gn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Gn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y),uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(dd(a,l.x,c.x,u.x,d.x),dd(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:Ur,CubicBezierCurve:Co,CubicBezierCurve3:yl,EllipseCurve:Nr,LineCurve:Po,LineCurve3:_l,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Do}),vl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},No=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Po(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Io(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Co(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Nr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends No{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new No().fromJSON(s))}return this}};function Y0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=j0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,d=l;for(let h=e;h<s;h+=e){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Uo(r,o,e,a,l,c,0),o}function dp(i,t,e,n,s){let r;if(s===cg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(Oo(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ig(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$0(i,n,s,r):Z0(i)){t.push(l.i,i.i,c.i),Oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=J0(Us(i),t),Uo(i,t,e,n,s,r,2)):o===2&&K0(i,t,e,n,s,r):Uo(Us(i),t,e,n,s,r,1);break}}}function Z0(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ho(s,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),y=Math.max(a,l,c),m=Math.max(u,d,h),g=Hh(f,p,t,e,n),_=Hh(y,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ho(a,u,l,d,c,h,M.x,M.y)&&Ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ho(a,u,l,d,c,h,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ho(a,u,l,d,c,h,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ho(a,u,l,d,c,h,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function J0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fr(n,s)&&mp(n,e,e.next,s)&&Fo(n,s)&&Fo(s,n)&&(t.push(n.i,e.i,s.i),Oo(e),Oo(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function K0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&og(o,a)){let l=gp(o,a);o=Us(o,o.next),l=Us(l,l.next),Uo(o,t,e,n,s,r,0),Uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function j0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=dp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rg(c))}s.sort(Q0);for(let r=0;r<s.length;r++)e=tg(s[r],e);return e}function Q0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tg(i,t){let e=eg(i,t);if(!e)return t;let n=gp(e,i);return Us(n,n.next),Us(e,e.next)}function eg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,e))return e;do{if(Fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Fo(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&ng(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function ng(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function ig(i,t,e,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sg(s)}function sg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ho(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pp(i,t,e,n,s,r,o,a)}function og(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ag(i,t)&&(Fo(i,t)&&Fo(t,i)&&lg(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Fr(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function mp(i,t,e,n){let s=Ya(Ze(i,t,e)),r=Ya(Ze(i,t,n)),o=Ya(Ze(e,n,i)),a=Ya(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function lg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gp(i,t){let e=Gh(i.i,i.x,i.y),n=Gh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=Gh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vh=class{static triangulate(t,e,n=2){return Y0(t,e,n)}},wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gd(n,e[l]);let a=Vh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pi=class i extends Re{constructor(t=new Tn([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:hg,M,v=!1,T,b,x,S;if(g){M=g.getSpacedPoints(u),v=!0,h=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,ct),b=new L,x=new L,S=new L}h||(m=0,f=0,p=0,y=0);let P=a.extractPoints(c),E=P.shape,R=P.holes;!wi.isClockWise(E)&&(E=E.reverse());for(let ct=0,Rt=R.length;ct<Rt;ct++){let $=R[ct];wi.isClockWise($)&&(R[ct]=$.reverse())}function I(ct){let $=10000000000000001e-36,lt=ct[0];for(let it=1;it<=ct.length;it++){let _t=it%ct.length,ht=ct[_t],wt=ht.x-lt.x,Ct=ht.y-lt.y,Bt=wt*wt+Ct*Ct,V=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(lt.x),Math.abs(lt.y)),he=$*V*V;if(Bt<=he){ct.splice(_t,1),it--;continue}lt=ht}}I(E),R.forEach(I);let B=R.length,G=E;for(let ct=0;ct<B;ct++){let Rt=R[ct];E=E.concat(Rt)}function W(ct,Rt,$){return Rt||se("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(Rt,$)}let k=E.length;function C(ct,Rt,$){let lt,it,_t,ht=ct.x-Rt.x,wt=ct.y-Rt.y,Ct=$.x-ct.x,Bt=$.y-ct.y,V=ht*ht+wt*wt,he=ht*Bt-wt*Ct;if(Math.abs(he)>Number.EPSILON){let Kt=Math.sqrt(V),jt=Math.sqrt(Ct*Ct+Bt*Bt),Tt=Rt.x-wt/Kt,we=Rt.y+ht/Kt,qt=$.x-Bt/jt,ne=$.y+Ct/jt,D=((qt-Tt)*Bt-(ne-we)*Ct)/(ht*Bt-wt*Ct);lt=Tt+ht*D-ct.x,it=we+wt*D-ct.y;let w=lt*lt+it*it;if(w<=2)return new gt(lt,it);_t=Math.sqrt(w/2)}else{let Kt=!1;ht>Number.EPSILON?Ct>Number.EPSILON&&(Kt=!0):ht<-Number.EPSILON?Ct<-Number.EPSILON&&(Kt=!0):Math.sign(wt)===Math.sign(Bt)&&(Kt=!0),Kt?(lt=-wt,it=ht,_t=Math.sqrt(V)):(lt=ht,it=wt,_t=Math.sqrt(V/2))}return new gt(lt/_t,it/_t)}let F=[];for(let ct=0,Rt=G.length,$=Rt-1,lt=ct+1;ct<Rt;ct++,$++,lt++)$===Rt&&($=0),lt===Rt&&(lt=0),F[ct]=C(G[ct],G[$],G[lt]);let X=[],ot,pt=F.concat();for(let ct=0,Rt=B;ct<Rt;ct++){let $=R[ct];ot=[];for(let lt=0,it=$.length,_t=it-1,ht=lt+1;lt<it;lt++,_t++,ht++)_t===it&&(_t=0),ht===it&&(ht=0),ot[lt]=C($[lt],$[_t],$[ht]);X.push(ot),pt=pt.concat(ot)}let Pt;if(m===0)Pt=wi.triangulateShape(G,R);else{let ct=[],Rt=[];for(let $=0;$<m;$++){let lt=$/m,it=f*Math.cos(lt*Math.PI/2),_t=p*Math.sin(lt*Math.PI/2)+y;for(let ht=0,wt=G.length;ht<wt;ht++){let Ct=W(G[ht],F[ht],_t);Vt(Ct.x,Ct.y,-it),lt===0&&ct.push(Ct)}for(let ht=0,wt=B;ht<wt;ht++){let Ct=R[ht];ot=X[ht];let Bt=[];for(let V=0,he=Ct.length;V<he;V++){let Kt=W(Ct[V],ot[V],_t);Vt(Kt.x,Kt.y,-it),lt===0&&Bt.push(Kt)}lt===0&&Rt.push(Bt)}}Pt=wi.triangulateShape(ct,Rt)}let j=Pt.length,mt=p+y;for(let ct=0;ct<k;ct++){let Rt=h?W(E[ct],pt[ct],mt):E[ct];v?(x.copy(T.normals[0]).multiplyScalar(Rt.x),b.copy(T.binormals[0]).multiplyScalar(Rt.y),S.copy(M[0]).add(x).add(b),Vt(S.x,S.y,S.z)):Vt(Rt.x,Rt.y,0)}for(let ct=1;ct<=u;ct++)for(let Rt=0;Rt<k;Rt++){let $=h?W(E[Rt],pt[Rt],mt):E[Rt];v?(x.copy(T.normals[ct]).multiplyScalar($.x),b.copy(T.binormals[ct]).multiplyScalar($.y),S.copy(M[ct]).add(x).add(b),Vt(S.x,S.y,S.z)):Vt($.x,$.y,d/u*ct)}for(let ct=m-1;ct>=0;ct--){let Rt=ct/m,$=f*Math.cos(Rt*Math.PI/2),lt=p*Math.sin(Rt*Math.PI/2)+y;for(let it=0,_t=G.length;it<_t;it++){let ht=W(G[it],F[it],lt);Vt(ht.x,ht.y,d+$)}for(let it=0,_t=R.length;it<_t;it++){let ht=R[it];ot=X[it];for(let wt=0,Ct=ht.length;wt<Ct;wt++){let Bt=W(ht[wt],ot[wt],lt);v?Vt(Bt.x,Bt.y+M[u-1].y,M[u-1].x+$):Vt(Bt.x,Bt.y,d+$)}}}At(),Ht();function At(){let ct=s.length/3;if(h){let Rt=0,$=k*Rt;for(let lt=0;lt<j;lt++){let it=Pt[lt];Se(it[2]+$,it[1]+$,it[0]+$)}Rt=u+m*2,$=k*Rt;for(let lt=0;lt<j;lt++){let it=Pt[lt];Se(it[0]+$,it[1]+$,it[2]+$)}}else{for(let Rt=0;Rt<j;Rt++){let $=Pt[Rt];Se($[2],$[1],$[0])}for(let Rt=0;Rt<j;Rt++){let $=Pt[Rt];Se($[0]+k*u,$[1]+k*u,$[2]+k*u)}}n.addGroup(ct,s.length/3-ct,0)}function Ht(){let ct=s.length/3,Rt=0;yt(G,Rt),Rt+=G.length;for(let $=0,lt=R.length;$<lt;$++){let it=R[$];yt(it,Rt),Rt+=it.length}n.addGroup(ct,s.length/3-ct,1)}function yt(ct,Rt){let $=ct.length;for(;--$>=0;){let lt=$,it=$-1;it<0&&(it=ct.length-1);for(let _t=0,ht=u+m*2;_t<ht;_t++){let wt=k*_t,Ct=k*(_t+1),Bt=Rt+lt+wt,V=Rt+it+wt,he=Rt+it+Ct,Kt=Rt+lt+Ct;Wt(Bt,V,he,Kt)}}}function Vt(ct,Rt,$){l.push(ct),l.push(Rt),l.push($)}function Se(ct,Rt,$){ae(ct),ae(Rt),ae($);let lt=s.length/3,it=_.generateTopUV(n,s,lt-3,lt-2,lt-1);pe(it[0]),pe(it[1]),pe(it[2])}function Wt(ct,Rt,$,lt){ae(ct),ae(Rt),ae(lt),ae(Rt),ae($),ae(lt);let it=s.length/3,_t=_.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);pe(_t[0]),pe(_t[1]),pe(_t[3]),pe(_t[1]),pe(_t[2]),pe(_t[3])}function ae(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function pe(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ug(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ml[s.type]().fromJSON(s)),new i(n,t.options)}},hg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-d),new gt(h,1-p),new gt(y,1-g)]:[new gt(a,1-l),new gt(u,1-d),new gt(f,1-p),new gt(m,1-g)]}};function ug(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jn=class i extends gl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},en=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let _=g*h-o;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-_,0),y.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),T=_+1+c*(g+1),b=_+1+c*g;f.push(M,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fs=class i extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new L,p=new gt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,v=_+n+1,T=_+n+2,b=_+1;a.push(M,v,b),a.push(v,T,b)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Bo=class i extends Re{constructor(t=new Tn([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(u){let d=s.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];wi.isClockWise(_)===!0&&(p[m]=_.reverse())}let y=wi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],M=_[0]+d,v=_[1]+d,T=_[2]+d;n.push(M,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function fg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ue=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new L,h=new L,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,v=o+M*a,T=t*Math.cos(v),b=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,E=s+P*r;d.x=-b*Math.cos(E),d.y=T,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+x,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],v=u[g][_],T=u[g+1][_],b=u[g+1][_+1];(g!==0||o>0)&&f.push(M,v,b),(g!==n-1||l<Math.PI)&&f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var me=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new L,f=new L,p=new L;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zo=class i extends Re{constructor(t=new Lo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new gt,u=new L,d=[],h=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){u=t.getPointAt(M/e,u);let v=o.normals[M],T=o.binormals[M];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+S*T.x,l.y=P*v.y+S*T.y,l.z=P*v.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(T,b,S),p.push(b,x,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xd(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var xp={clone:Vs,merge:vn},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cs=class extends ui{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Vn=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,l=2*n-e;break;case kh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,_=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,M=(-1-f)*m+(1.5+f)*y+.5*p,v=f*m-f*y;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+_*o[c+T]+M*o[l+T]+v*o[d+T];return r}},Tl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Al=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=f*h+p*2,_=d[g],M=d[g+1],v=t*h+p*2,T=u[v],b=u[v+1],x=xg(n,e,_,T,s);r[p]=yp(x,y,M,b,m)}return r}};function yp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=yp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[h+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=ll;var us=class extends Wn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=po;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=po;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_p=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Go=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new Xt,Md=new L,vd=new L,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$a=new L,Ja=new De,bi=new L,Vo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,Ja,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ja,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose($a,Ja,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ja,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new L,bd=new gt,Sd=new gt,un=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,bd,Sd),e.subVectors(Sd,bd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wo=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends Ul{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,xr=1,Or=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new un(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new un(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new un(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new un(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new un(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",yg=new RegExp("["+bu+"]","g"),Su="[^"+bu+"]",_g="[^"+bu.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Su),vg=/(WCOD+)?/.source.replace("WCOD",_g),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),Eg=new RegExp("^"+Mg+vg+bg+Sg+"$"),wg=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=Eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Xh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var Ed=new Xt,Os=class{constructor(t,e,n=0,s=1/0){this.ray=new Ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(wd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(wd),n}};function wd(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)qh(r[o],t,e,!0)}}var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Eu(i,t,e,n){let s=Tg(n);switch(e){case du:return i*t;case Gl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case pu:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:case $l:return Math.max(i,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Kl:case Ql:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:case jo:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(i){switch(i){case In:case cu:return{byteLength:1,components:1};case kr:case hu:case gi:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case mi:case zl:case Mn:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lg(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,Yg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nx=`#define PI 3.141592653589793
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
} // validated`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ex=`#ifdef USE_ANISOTROPY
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
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Ix=`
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ny=`#define STANDARD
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
}`,iy=`#define STANDARD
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
}`,sy=`#define TOON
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
}`,ry=`#define TOON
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
}`,oy=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 color;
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
}`,hy=`uniform float rotation;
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
}`,uy=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Dg,alphahash_pars_fragment:Ng,alphamap_fragment:Ug,alphamap_pars_fragment:Fg,alphatest_fragment:Og,alphatest_pars_fragment:Bg,aomap_fragment:zg,aomap_pars_fragment:kg,batching_pars_vertex:Hg,batching_vertex:Gg,begin_vertex:Vg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Qg,color_pars_vertex:tx,color_vertex:ex,common:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:sx,displacementmap_vertex:rx,emissivemap_fragment:ox,emissivemap_pars_fragment:ax,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:hx,envmap_common_pars_fragment:ux,envmap_pars_fragment:fx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Ex,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:xx,fog_pars_fragment:yx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:Mx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:bx,lights_pars_begin:Sx,lights_toon_fragment:wx,lights_toon_pars_fragment:Tx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Ix,lights_fragment_maps:Lx,lights_fragment_end:Dx,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Bx,map_fragment:zx,map_pars_fragment:kx,map_particle_fragment:Hx,map_particle_pars_fragment:Gx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Wx,morphinstance_vertex:Xx,morphcolor_vertex:qx,morphnormal_vertex:Yx,morphtarget_pars_vertex:Zx,morphtarget_vertex:$x,normal_fragment_begin:Jx,normal_fragment_maps:Kx,normal_pars_fragment:jx,normal_pars_vertex:Qx,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:y1,skinning_pars_vertex:_1,skinning_vertex:M1,skinnormal_vertex:v1,specularmap_fragment:b1,specularmap_pars_fragment:S1,tonemapping_fragment:E1,tonemapping_pars_fragment:w1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:P1,worldpos_vertex:I1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:O1,depth_vert:B1,depth_frag:z1,distance_vert:k1,distance_frag:H1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:Z1,meshlambert_frag:$1,meshmatcap_vert:J1,meshmatcap_frag:K1,meshnormal_vert:j1,meshnormal_frag:Q1,meshphong_vert:ty,meshphong_frag:ey,meshphysical_vert:ny,meshphysical_frag:iy,meshtoon_vert:sy,meshtoon_frag:ry,points_vert:oy,points_frag:ay,shadow_vert:ly,shadow_frag:cy,sprite_vert:hy,sprite_frag:uy},sa=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:zs});r.uniforms.tEquirect.value=e;let o=new Et(s,r),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=Qe),new Or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Et(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,t,e){return new sa(i,{minFilter:Hs,generateMipmaps:t,type:gi,colorSpace:mo,depthBuffer:e})}function Gr(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:An,blending:zs,depthTest:!1,depthWrite:!1})}function Mp(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,bp=256,dy=512,Au=class{constructor(t){this._cubeMapGenerator=new Tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(bc(6/r),16),fy),a=Math.min(2*o,bp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ac(o,!1,!1),n.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=py());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bc(s),bp),dy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function py(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Li={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Li.physical={uniforms:vn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Ec={r:0,b:0,g:0},my=new Xt,Gp=new ce;Gp.set(-1,0,0,0,1,0,0,0,1);function gy(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Xi||x===ps||x===qo||x===Yo)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=t.get(b)}return b}function m(T){let b=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Au(i)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let b=!1,x=y(T);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new Et(new tn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Vs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Et(new en(2,2),new Pn({name:"BackgroundMaterial",uniforms:Vs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,b){T.getRGB(Ec,vu(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:g,addToRenderList:_,dispose:v}}function xy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(R,U,I,B,G){let W=!1,k=d(R,B,I,U);r!==k&&(r=k,c(r.object)),W=f(R,B,I,G),W&&p(R,B,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(R,U,I,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,U,I,B){let G=B.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let k=R.isInstancedMesh===!0?R.id:0,C=W[k];C===void 0&&(C={},W[k]=C);let F=C[I.id];F===void 0&&(F={},C[I.id]=F);let X=F[G];return X===void 0&&(X=h(l()),F[G]=X),X}function h(R){let U=[],I=[],B=[];for(let G=0;G<e;G++)U[G]=0,I[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:B,object:R,attributes:{},index:null}}function f(R,U,I,B){let G=r.attributes,W=U.attributes,k=0,C=I.getAttributes();for(let F in C)if(C[F].location>=0){let ot=G[F],pt=W[F];if(pt===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function p(R,U,I,B){let G={},W=U.attributes,k=0,C=I.getAttributes();for(let F in C)if(C[F].location>=0){let ot=W[F];ot===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(ot=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(ot=R.instanceColor));let pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),G[F]=pt,k++}r.attributes=G,r.attributesNum=k,r.index=B}function y(){let R=r.newAttributes;for(let U=0,I=R.length;U<I;U++)R[U]=0}function m(R){g(R,0)}function g(R,U){let I=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;I[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),G[R]!==U&&(i.vertexAttribDivisor(R,U),G[R]=U)}function _(){let R=r.newAttributes,U=r.enabledAttributes;for(let I=0,B=U.length;I<B;I++)U[I]!==R[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function M(R,U,I,B,G,W,k){k===!0?i.vertexAttribIPointer(R,U,I,G,W):i.vertexAttribPointer(R,U,I,B,G,W)}function v(R,U,I,B){y();let G=B.attributes,W=I.getAttributes(),k=U.defaultAttributeValues;for(let C in W){let F=W[C];if(F.location>=0){let X=G[C];if(X===void 0&&(C==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),C==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let ot=X.normalized,pt=X.itemSize,Pt=t.get(X);if(Pt===void 0)continue;let j=Pt.buffer,mt=Pt.type,At=Pt.bytesPerElement,Ht=mt===i.INT||mt===i.UNSIGNED_INT||X.gpuType===zl;if(X.isInterleavedBufferAttribute){let yt=X.data,Vt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Se=X.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Wt=0;Wt<F.locationSize;Wt++)g(F.location+Wt,yt.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Wt=0;Wt<F.locationSize;Wt++)m(F.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Wt=0;Wt<F.locationSize;Wt++)M(F.location+Wt,pt/F.locationSize,mt,ot,Vt*At,(Se+pt/F.locationSize*Wt)*At,Ht)}else{if(X.isInstancedBufferAttribute){for(let yt=0;yt<F.locationSize;yt++)g(F.location+yt,X.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let yt=0;yt<F.locationSize;yt++)m(F.location+yt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let yt=0;yt<F.locationSize;yt++)M(F.location+yt,pt/F.locationSize,mt,ot,pt*At,pt/F.locationSize*yt*At,Ht)}}else if(k!==void 0){let ot=k[C];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(F.location,ot);break;case 3:i.vertexAttrib3fv(F.location,ot);break;case 4:i.vertexAttrib4fv(F.location,ot);break;default:i.vertexAttrib1fv(F.location,ot)}}}}_()}function T(){P();for(let R in n){let U=n[R];for(let I in U){let B=U[I];for(let G in B){let W=B[G];for(let k in W)u(W[k].object),delete W[k];delete B[G]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let I in U){let B=U[I];for(let G in B){let W=B[G];for(let k in W)u(W[k].object),delete W[k];delete B[G]}}delete n[R.id]}function x(R){for(let U in n){let I=n[U];for(let B in I){let G=I[B];if(G[R.id]===void 0)continue;let W=G[R.id];for(let k in W)u(W[k].object),delete W[k];delete G[R.id]}}}function S(R){for(let U in n){let I=n[U],B=R.isInstancedMesh===!0?R.id:0,G=I[B];if(G!==void 0){for(let W in G){let k=G[W];for(let C in k)u(k[C].object),delete k[C];delete G[W]}delete I[B],Object.keys(I).length===0&&delete n[U]}}}function P(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function yy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _y(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==Mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:b}}function My(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,v=g.clippingState||null;l.value=v,v=u(p,h,M,f);for(let T=0;T!==M;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==y;++M,v+=4)o.copy(d[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Sp=256,vy=3,by=20,Vp=256,Wp=16,Sy=3,Ey=new L,wy=new Gt,Rc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ey}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(wy));let m=new Or(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sp,bc(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===ps?this._setSize(t.image.length===0?Sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),n=Math.log2(t)-vy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=Ay());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ry());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ty(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function Ay(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function Ry(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function Cy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===qo||f===Yo)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new sa(p.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===qo||f===Yo,y=f===Xi||f===ps;if(p||y){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Rc(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Rc(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===qo?h.mapping=Xi:f===Yo&&(h.mapping=ps),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Py(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Iy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,M=m.count>=65535?Rr:Ar,v=new M(Math.ceil(_/3)*6,1),T=v.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,P=0;S<_;S+=3){let E=x[S+0],R=x[S+1],U=x[S+2];T[P++]=E,T[P++]=R,T[P++]=R,T[P++]=U,T[P++]=U,T[P++]=E}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,E=x+1,R=x+2;T[S++]=P,T[S++]=E,T[S++]=E,T[S++]=R,T[S++]=R,T[S++]=P}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ly(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ny(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*T*4*d),x=new _o(b,v,T,d);x.type=Mn,x.needsUpdate=!0;let S=M*4;for(let E=0;E<d;E++){let R=m[E],U=g[E],I=_[E],B=v*T*4*E;for(let G=0;G<R.count;G++){let W=G*S;f===!0&&(s.fromBufferAttribute(R,G),b[B+W+0]=s.x,b[B+W+1]=s.y,b[B+W+2]=s.z,b[B+W+3]=0),p===!0&&(s.fromBufferAttribute(U,G),b[B+W+4]=s.x,b[B+W+5]=s.y,b[B+W+6]=s.z,b[B+W+7]=0),y===!0&&(s.fromBufferAttribute(I,G),b[B+W+8]=s.x,b[B+W+9]=s.y,b[B+W+10]=s.z,b[B+W+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new gt(v,T)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Uy(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Fy={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function Oy(i,t,e,n,s,r){let o=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Re;u.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Et(u,d),f=new Wo(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,M=[],v=!1,T=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new Bn(x,S,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(x,S,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Wi(x,S),r===!0&&(c.format=Pi,c.type=Gs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(x,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Ci&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ci,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let P=o,E=a;for(let R=0;R<M.length;R++){let U=M[R];U.enabled!==!1&&(U.render(b,E,P,S),U.needsSwap!==!1&&(P=E,E=E===a?l:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,d.defines={},Me.getTransfer(p)===Pe&&(d.defines.SRGB_TRANSFER="");let R=Fy[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(_),b.render(h,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Xp=new wn,qp=new Wi(1,1),Yp=new Ao(1),Zp=new _o,$p=new fl,Jp=new To,Ep=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pc(i,t){let e=wp[t];e===void 0&&(e=new Int32Array(t),wp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),ln(e,n)}}function Vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),ln(e,n)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),ln(e,n)}}function Xy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Ic(i){return i.version===0&&(i.compareFunction=xu,i.needsUpdate=!0),i}function Qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(qp):r=Xp,e.setTexture2D(t||r,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$p,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Yp):r=Jp,e.setTextureCube(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zp,s)}function i_(i){switch(i){case 5126:return By;case 35664:return zy;case 35665:return ky;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return $y;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,t){i.uniform1fv(this.addr,t)}function r_(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function o_(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function a_(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function x_(i,t){i.uniform3uiv(this.addr,t)}function y_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ic(qp):o=Xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$p,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ic(Yp):o=Jp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function b_(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zp,r[o])}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return b_}}var Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function E_(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(e,c===void 0?new Ru(a,i,t):new Cu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Pu(a),Cp(e,d)),e=d}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);E_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w_=37297,T_=0;function A_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new ce;function R_(i){Me._getMatrix(Ip,Me.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(t),a)}else return r}function C_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P_={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[iu]:"ACESFilmic",[ru]:"AgX",[ou]:"Neutral",[su]:"Custom"};function I_(i,t){let e=P_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new L;function L_(){Me.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ia(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(F_,O_)}function O_(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(B_,z_)}function z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var k_={[Bs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function H_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[ps]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=H_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=V_(e),d=X_(e),h=D_(e),f=N_(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(y=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ci?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=Iu(o),o=Dp(o,e),o=Np(o,e),a=Iu(a),a=Dp(a,e),a=Np(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,M=g+m+a,v=Pp(s,s.VERTEX_SHADER,_),T=Pp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(T)||"",B=R.trim(),G=U.trim(),W=I.trim(),k=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let F=Lp(s,v,"vertex"),X=Lp(s,T,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+F+`
`+X)}else B!==""?ee("WebGLProgram: Program Info Log:",B):(G===""||W==="")&&(C=!1);C&&(E.diagnostics={runnable:k,programLog:B,vertexShader:{log:G,prefix:y},fragmentShader:{log:W,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new Hr(s,p),S=U_(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,w_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Y_=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Du(t),e.set(t,n)),n}},Du=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function Z_(i){return i===ms||i===jo||i===Qo}function $_(i,t,e,n,s,r){let o=new Er,a=new Lu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,E,R,U){let I=E.fog,B=R.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||G,W),C=h[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ot=X!==void 0?X.length:0,pt=0;B.morphAttributes.position!==void 0&&(pt=1),B.morphAttributes.normal!==void 0&&(pt=2),B.morphAttributes.color!==void 0&&(pt=3);let Pt,j,mt,At;if(C){let Lt=Li[C];Pt=Lt.vertexShader,j=Lt.fragmentShader}else{Pt=x.vertexShader,j=x.fragmentShader;let Lt=a.getVertexShaderStage(x),fe=a.getFragmentShaderStage(x);a.update(x,Lt,fe),mt=Lt.id,At=fe.id}let Ht=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Vt=R.isInstancedMesh===!0,Se=R.isBatchedMesh===!0,Wt=!!x.map,ae=!!x.matcap,pe=!!k,ct=pe&&k.isPMREMTexture===!0,Rt=!!x.aoMap,$=!!x.lightMap,lt=!!x.bumpMap&&x.wireframe===!1,it=!!x.normalMap,_t=!!x.displacementMap,ht=!!x.emissiveMap,wt=!!x.metalnessMap,Ct=!!x.roughnessMap,Bt=x.anisotropy>0,V=x.clearcoat>0,he=x.diffuseRoughness>0,Kt=x.dispersion>0,jt=x.retroreflectivity>0,Tt=x.iridescence>0,we=x.sheen>0,qt=x.transmission>0,ne=Bt&&!!x.anisotropyMap,D=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,tt=V&&!!x.clearcoatRoughnessMap,vt=he&&!!x.diffuseRoughnessMap,ut=Tt&&!!x.iridescenceMap,O=Tt&&!!x.iridescenceThicknessMap,H=we&&!!x.sheenColorMap,z=we&&!!x.sheenRoughnessMap,Y=!!x.specularMap,Q=!!x.specularColorMap,K=!!x.specularIntensityMap,N=qt&&!!x.transmissionMap,J=qt&&!!x.thicknessMap,at=!!x.gradientMap,dt=!!x.alphaMap,Z=x.alphaTest>0,rt=!!x.alphaHash,It=!!x.extensions,ft=Ci;x.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ie=ct?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ot={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:j,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:Se,batchingColor:Se&&R._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&R.instanceColor!==null,instancingMorph:Vt&&R.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:ae,envMap:pe,envMapMode:pe&&k.mapping,envMapPMREM:ct,envMapMaxLod:ct?ie.length-1:null,envMapSize:ct?ie[0].width:null,aoMap:Rt,lightMap:$,bumpMap:lt,normalMap:it,displacementMap:_t,emissiveMap:ht,normalMapObjectSpace:it&&x.normalMapType===jd,normalMapTangentSpace:it&&x.normalMapType===ta,packedNormalMap:it&&x.normalMapType===ta&&Z_(x.normalMap.format),metalnessMap:wt,roughnessMap:Ct,anisotropy:Bt,anisotropyMap:ne,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:tt,diffuseRoughness:he,diffuseRoughnessMap:vt,dispersion:Kt,retroreflection:jt,iridescence:Tt,iridescenceMap:ut,iridescenceThicknessMap:O,sheen:we,sheenColorMap:H,sheenRoughnessMap:z,specularMap:Y,specularColorMap:Q,specularIntensityMap:K,transmission:qt,transmissionMap:N,thicknessMap:J,gradientMap:at,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:Z,alphaHash:rt,combine:x.combine,mapUv:Wt&&f(x.map.channel),aoMapUv:Rt&&f(x.aoMap.channel),lightMapUv:$&&f(x.lightMap.channel),bumpMapUv:lt&&f(x.bumpMap.channel),normalMapUv:it&&f(x.normalMap.channel),displacementMapUv:_t&&f(x.displacementMap.channel),emissiveMapUv:ht&&f(x.emissiveMap.channel),metalnessMapUv:wt&&f(x.metalnessMap.channel),roughnessMapUv:Ct&&f(x.roughnessMap.channel),anisotropyMapUv:ne&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:O&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:H&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(x.sheenRoughnessMap.channel),specularMapUv:Y&&f(x.specularMap.channel),specularColorMapUv:Q&&f(x.specularColorMap.channel),specularIntensityMapUv:K&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(it||Bt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Wt||dt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:It&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&x.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=h[x.type],P;if(S){let E=Li[S];P=xp.clone(E.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new q_(i,S,x,s),c.push(P),u.set(S,P)),P}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:b}}function J_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,y,m,g){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=o(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=m,_.group=g),t++,_}function l(h,f,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(h,f,p,y,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,f,p,y,m,g){let _=a(h,f,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||K_),n.length>1&&n.sort(f||Op),s.length>1&&s.sort(f||Op)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function j_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function tM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eM=0;function nM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iM(i){let t=new Q_,e=tM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Xt,o=new Xt;function a(c){let u=0,d=0,h=0,f=0,p=0,y=0,m=0,g=0,_=0,M=0,v=0,T=0,b=0,x=0,S=0,P=0;c.sort(nM);for(let R=0,U=c.length;R<U;R++){let I=c[R],B=I.color,G=I.intensity,W=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*G,d+=B.g*G,h+=B.b*G;else if(I.isSunLight){let C=t.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,X=e.get(I);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=k;let ot=F.getViewportCount();for(let pt=0;pt<ot;pt++)n.sunShadowMatrix[y+pt]=F.getMatrix(pt),n.sunShadowCascade[y+pt]=F._cascadeData[pt];y+=ot,p++}n.sun[f]=C,f++}else if(I.isDirectionalLight){let C=t.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,X=e.get(I);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=C,m++}else if(I.isSpotLight){let C=t.get(I);C.position.setFromMatrixPosition(I.matrixWorld),C.color.copy(B).multiplyScalar(G),C.distance=W,C.coneCos=Math.cos(I.angle),C.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),C.decay=I.decay,n.spot[_]=C;let F=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,F.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=F.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=k,x++}_++}else if(I.isRectAreaLight){let C=t.get(I);C.color.copy(B).multiplyScalar(G),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=C,M++}else if(I.isPointLight){let C=t.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),C.distance=I.distance,C.decay=I.decay,I.castShadow){let F=I.shadow,X=e.get(I);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,X.shadowCameraNear=F.camera.near,X.shadowCameraFar=F.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=C,g++}else if(I.isHemisphereLight){let C=t.get(I);C.skyColor.copy(I.color).multiplyScalar(G),C.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[v]=C,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=S,n.version=eM++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function zp(i){let t=new iM(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zp(i),t.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oM=`uniform sampler2D shadow_pass;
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
}`,aM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],lM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],kp=new Xt,na=new L,Tu=new L;function cM(i,t,e){let n=new Ri,s=new gt,r=new gt,o=new ve,a=new Sl,l=new El,c={},u=e.maxTextureSize,d={[ds]:An,[An]:ds,[fn]:fn},h=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:rM,fragmentShader:oM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Rd&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(zs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=b.length;B<G;B++){let W=b[B],k=W.shadow;if(k===void 0){ee("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let C=k.getFrameExtents();s.multiply(C),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/C.x),s.x=r.x*C.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/C.y),s.y=r.y*C.y,k.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Br){if(W.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Bn(s.x,s.y,{format:ms,type:gi,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Wi(s.x,s.y,Mn),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Ti,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else W.isPointLight?(k.map=new sa(s.x),k.map.depthTexture=new Ao(s.x,mi)):(k.map=new Bn(s.x,s.y),k.map.depthTexture=new Wi(s.x,s.y,mi)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Ti,this.type===Bs?(k.map.depthTexture.compareFunction=F?gu:mu,k.map.depthTexture.minFilter=Qe,k.map.depthTexture.magFilter=Qe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,S);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let pt=0;pt<X;pt++){let Pt=k.getCamera(pt);if(W.isPointLight){let j=k.camera,mt=k.matrix,At=W.distance||j.far;At!==j.far&&(j.far=At,j.updateProjectionMatrix()),na.setFromMatrixPosition(W.matrixWorld),j.position.copy(na),Tu.copy(j.position),Tu.add(aM[pt]),j.up.copy(lM[pt]),j.lookAt(Tu),j.updateMatrixWorld(),mt.makeTranslation(-na.x,-na.y,-na.z),kp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kp,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(pt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(o)}n=k.getFrustum(pt),v(x,S,Pt,W,ot,this.type)}k.isPointLightShadow!==!0&&this.type===Br&&_(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,E,R)};function _(b,x){let S=t.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:ms,type:gi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function M(b,x,S,P){let E=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)E=R;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=E.uuid,I=x.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let G=B[I];G===void 0&&(G=E.clone(),B[I]=G,x.addEventListener("dispose",T)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,P===Br?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=S}return E}function v(b,x,S,P,E,R){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),G=b.material;if(Array.isArray(G)){let W=B.groups;for(let k=0,C=W.length;k<C;k++){let F=W[k],X=G[F.materialIndex];if(X&&X.visible){let ot=M(b,X,P,R);b.onBeforeShadow(i,b,x,S,B,ot,F),i.renderBufferDirect(S,null,B,ot,b,F),b.onAfterShadow(i,b,x,S,B,ot,F)}}}else if(G.visible){let W=M(b,G,P,R);b.onBeforeShadow(i,b,x,S,B,W,null),i.renderBufferDirect(S,null,B,W,b,null),b.onAfterShadow(i,b,x,S,B,W,null)}}let I=b.children;for(let B=0,G=I.length;B<G;B++)v(I[B],x,S,P,E,R)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let P=c[S],E=b.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function hM(i,t){function e(){let N=!1,J=new ve,at=null,dt=new ve(0,0,0,0);return{setMask:function(Z){at!==Z&&!N&&(i.colorMask(Z,Z,Z,Z),at=Z)},setLocked:function(Z){N=Z},setClear:function(Z,rt,It,ft,ie){ie===!0&&(Z*=ft,rt*=ft,It*=ft),J.set(Z,rt,It,ft),dt.equals(J)===!1&&(i.clearColor(Z,rt,It,ft),dt.copy(J))},reset:function(){N=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,at=null,dt=null,Z=null;return{setReversed:function(rt){if(J!==rt){let It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),J=rt;let ft=Z;Z=null,this.setClear(ft)}},getReversed:function(){return J},setTest:function(rt){rt?yt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(rt){at!==rt&&!N&&(i.depthMask(rt),at=rt)},setFunc:function(rt){if(J&&(rt=lp[rt]),dt!==rt){switch(rt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=rt}},setLocked:function(rt){N=rt},setClear:function(rt){Z!==rt&&(Z=rt,J&&(rt=1-rt),i.clearDepth(rt))},reset:function(){N=!1,at=null,dt=null,Z=null,J=!1}}}function s(){let N=!1,J=null,at=null,dt=null,Z=null,rt=null,It=null,ft=null,ie=null;return{setTest:function(Ot){N||(Ot?yt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!N&&(i.stencilMask(Ot),J=Ot)},setFunc:function(Ot,Lt,fe){(at!==Ot||dt!==Lt||Z!==fe)&&(i.stencilFunc(Ot,Lt,fe),at=Ot,dt=Lt,Z=fe)},setOp:function(Ot,Lt,fe){(rt!==Ot||It!==Lt||ft!==fe)&&(i.stencilOp(Ot,Lt,fe),rt=Ot,It=Lt,ft=fe)},setLocked:function(Ot){N=Ot},setClear:function(Ot){ie!==Ot&&(i.clearStencil(Ot),ie=Ot)},reset:function(){N=!1,J=null,at=null,dt=null,Z=null,rt=null,It=null,ft=null,ie=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,T=null,b=null,x=null,S=new Gt(0,0,0),P=0,E=!1,R=null,U=null,I=null,B=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,C=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=C>=1):F.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=C>=2);let X=null,ot={},pt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),j=new ve().fromArray(pt),mt=new ve().fromArray(Pt);function At(N,J,at,dt){let Z=new Uint8Array(4),rt=i.createTexture();i.bindTexture(N,rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<at;It++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(J+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return rt}let Ht={};Ht[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(_r),it(!1),_t(Zh),yt(i.CULL_FACE),$(zs);function yt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Vt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Se(N,J){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[N]===J?!1:(i.bindFramebuffer(N,J),h[N]=J,!0)}function Wt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function ae(N,J){let at=p,dt=!1;if(N){at=f.get(J),at===void 0&&(at=[],f.set(J,at));let Z=N.textures;if(at.length!==Z.length||at[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,It=Z.length;rt<It;rt++)at[rt]=i.COLOR_ATTACHMENT0+rt;at.length=Z.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function pe(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let ct={[ks]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};ct[Ld]=i.MIN,ct[Dd]=i.MAX;let Rt={[Nd]:i.ZERO,[Ud]:i.ONE,[Fd]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Qh]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(N,J,at,dt,Z,rt,It,ft,ie,Ot){if(N===zs){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),N!==Cd){if(N!==g||Ot!==E){if((_!==ks||T!==ks)&&(i.blendEquation(i.FUNC_ADD),_=ks,T=ks),Ot)switch(N){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",N);break}else switch(N){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",N);break}M=null,v=null,b=null,x=null,S.set(0,0,0),P=0,g=N,E=Ot}return}Z=Z||J,rt=rt||at,It=It||dt,(J!==_||Z!==T)&&(i.blendEquationSeparate(ct[J],ct[Z]),_=J,T=Z),(at!==M||dt!==v||rt!==b||It!==x)&&(i.blendFuncSeparate(Rt[at],Rt[dt],Rt[rt],Rt[It]),M=at,v=dt,b=rt,x=It),(ft.equals(S)===!1||ie!==P)&&(i.blendColor(ft.r,ft.g,ft.b,ie),S.copy(ft),P=ie),g=N,E=!1}function lt(N,J){N.side===fn?Vt(i.CULL_FACE):yt(i.CULL_FACE);let at=N.side===An;J&&(at=!at),it(at),N.blending===zr&&N.transparent===!1?$(zs):$(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let dt=N.stencilWrite;a.setTest(dt),dt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function _t(N){N!==Td?(yt(i.CULL_FACE),N!==U&&(N===Zh?i.cullFace(i.BACK):N===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),U=N}function ht(N){N!==I&&(k&&i.lineWidth(N),I=N)}function wt(N,J,at){N?(yt(i.POLYGON_OFFSET_FILL),(B!==J||G!==at)&&(B=J,G=at,o.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):Vt(i.POLYGON_OFFSET_FILL)}function Ct(N){N?yt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Bt(N){N===void 0&&(N=i.TEXTURE0+W-1),X!==N&&(i.activeTexture(N),X=N)}function V(N,J,at){at===void 0&&(X===null?at=i.TEXTURE0+W-1:at=X);let dt=ot[at];dt===void 0&&(dt={type:void 0,texture:void 0},ot[at]=dt),(dt.type!==N||dt.texture!==J)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(N,J||Ht[N]),dt.type=N,dt.texture=J)}function he(){let N=ot[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function D(){try{i.texStorage2D(...arguments)}catch(N){se("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){se("WebGLState:",N)}}function tt(){try{i.texImage2D(...arguments)}catch(N){se("WebGLState:",N)}}function vt(){try{i.texImage3D(...arguments)}catch(N){se("WebGLState:",N)}}function ut(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function O(N,J){d[N]!==J&&(i.pixelStorei(N,J),d[N]=J)}function H(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function z(N){mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Y(N,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let dt=at.get(N);dt===void 0&&(dt=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,dt,dt),at.set(N,dt))}function Q(N,J,at){let Z=c.get(J).get(N);l[Z]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Z,at),l[Z]=at)}function K(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,ot={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,T=null,b=null,x=null,S=new Gt(0,0,0),P=0,E=!1,R=null,U=null,I=null,B=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Vt,bindFramebuffer:Se,getBoundFramebuffer:Wt,drawBuffers:ae,useProgram:pe,setBlending:$,setMaterial:lt,setFlipSided:it,setCullFace:_t,setLineWidth:ht,setPolygonOffset:wt,setScissorTest:Ct,activeTexture:Bt,bindTexture:V,unbindTexture:he,compressedTexImage2D:Kt,compressedTexImage3D:jt,texImage2D:tt,texImage3D:vt,pixelStorei:O,getParameter:ut,updateUBOMapping:Y,uniformBlockBinding:Q,texStorage2D:D,texStorage3D:w,texSubImage2D:Tt,texSubImage3D:we,compressedTexSubImage2D:qt,compressedTexSubImage3D:ne,scissor:H,viewport:z,reset:K}}function uM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):xo("canvas")}function _(D,w,tt){let vt=1,ut=ne(D);if((ut.width>tt||ut.height>tt)&&(vt=tt/Math.max(ut.width,ut.height)),vt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let O=Math.floor(vt*ut.width),H=Math.floor(vt*ut.height);h===void 0&&(h=g(O,H));let z=w?g(O,H):h;return z.width=O,z.height=H,z.getContext("2d").drawImage(D,0,0,O,H),ee("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+O+"x"+H+")."),z}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function M(D){return D.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,w,tt,vt,ut,O=!1){if(D!==null){if(i[D]!==void 0)return i[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let H;vt&&(H=t.get("EXT_texture_norm16"),H||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=w;if(w===i.RED&&(tt===i.FLOAT&&(z=i.R32F),tt===i.HALF_FLOAT&&(z=i.R16F),tt===i.UNSIGNED_BYTE&&(z=i.R8),tt===i.UNSIGNED_SHORT&&H&&(z=H.R16_EXT),tt===i.SHORT&&H&&(z=H.R16_SNORM_EXT)),w===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(z=i.R8UI),tt===i.UNSIGNED_SHORT&&(z=i.R16UI),tt===i.UNSIGNED_INT&&(z=i.R32UI),tt===i.BYTE&&(z=i.R8I),tt===i.SHORT&&(z=i.R16I),tt===i.INT&&(z=i.R32I)),w===i.RG&&(tt===i.FLOAT&&(z=i.RG32F),tt===i.HALF_FLOAT&&(z=i.RG16F),tt===i.UNSIGNED_BYTE&&(z=i.RG8),tt===i.UNSIGNED_SHORT&&H&&(z=H.RG16_EXT),tt===i.SHORT&&H&&(z=H.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(z=i.RG8UI),tt===i.UNSIGNED_SHORT&&(z=i.RG16UI),tt===i.UNSIGNED_INT&&(z=i.RG32UI),tt===i.BYTE&&(z=i.RG8I),tt===i.SHORT&&(z=i.RG16I),tt===i.INT&&(z=i.RG32I)),w===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(z=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(z=i.RGB16UI),tt===i.UNSIGNED_INT&&(z=i.RGB32UI),tt===i.BYTE&&(z=i.RGB8I),tt===i.SHORT&&(z=i.RGB16I),tt===i.INT&&(z=i.RGB32I)),w===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),tt===i.UNSIGNED_INT&&(z=i.RGBA32UI),tt===i.BYTE&&(z=i.RGBA8I),tt===i.SHORT&&(z=i.RGBA16I),tt===i.INT&&(z=i.RGBA32I)),w===i.RGB&&(tt===i.UNSIGNED_SHORT&&H&&(z=H.RGB16_EXT),tt===i.SHORT&&H&&(z=H.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),w===i.RGBA){let Y=O?go:Me.getTransfer(ut);tt===i.FLOAT&&(z=i.RGBA32F),tt===i.HALF_FLOAT&&(z=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(z=Y===Pe?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&H&&(z=H.RGBA16_EXT),tt===i.SHORT&&H&&(z=H.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function x(D,w){let tt;return D?w===null||w===mi||w===Gs?tt=i.DEPTH24_STENCIL8:w===Mn?tt=i.DEPTH32F_STENCIL8:w===kr&&(tt=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mi||w===Gs?tt=i.DEPTH_COMPONENT24:w===Mn?tt=i.DEPTH_COMPONENT32F:w===kr&&(tt=i.DEPTH_COMPONENT16),tt}function S(D,w){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==$e&&D.minFilter!==Qe?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function P(D){let w=new WeakRef(D);n.get(D).__ref=w,p.add(w),y.register(D,w,w)}function E(D){let w=n.get(D).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function R(D){I(D.target)}function U(D){B(D.target)}function I(D){D.removeEventListener("dispose",R),E(D),W(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function B(D){D.removeEventListener("dispose",U),E(D),C(D)}function G(){for(let D of p){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):I(w))}p.clear(),d.clear()}function W(D){let w=n.get(D);if(w.__webglInit===void 0)return;let tt=D.source,vt=f.get(tt);if(vt){let ut=vt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&k(D),Object.keys(vt).length===0&&f.delete(tt)}n.remove(D)}function k(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let tt=D.source,vt=f.get(tt);delete vt[w.__cacheKey],o.memory.textures--}function C(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let tt=D.depthTexture;if(tt&&tt.renderTarget===D&&I(tt),D.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let O=0;O<w.__webglFramebuffer[ut].length;O++)i.deleteFramebuffer(w.__webglFramebuffer[ut][O]);else i.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let vt=D.textures;for(let ut=0,O=vt.length;ut<O;ut++){let H=n.get(vt[ut]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(vt[ut])}n.remove(D)}let F=0;function X(){F=0}function ot(){return F}function pt(D){F=D}function Pt(){let D=F;return D>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function j(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function mt(D,w){let tt=n.get(D);if(D.isVideoTexture&&we(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){let vt=D.image;if(vt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{$(tt,D,w);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+w)}function At(D,w){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){$(tt,D,w);return}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+w)}function Ht(D,w){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){$(tt,D,w);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+w)}function yt(D,w){let tt=n.get(D);if(D.version>0&&tt.__version!==D.version){lt(tt,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+w)}let Vt={[Mr]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},Se={[$e]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[lu]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Jd]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},Wt={[tp]:i.NEVER,[xu]:i.ALWAYS,[ep]:i.LESS,[mu]:i.LEQUAL,[np]:i.EQUAL,[gu]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function ae(D,w){let tt=w.magFilter,vt=w.minFilter;if(w.type===Mn&&w.format!==Ti&&w.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((tt!==$e||vt!==$e&&vt!==Bl)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=$e,vt=vt!==$e&&vt!==Qe&&w.mipmaps.length>0?Bl:$e),i.texParameteri(D,i.TEXTURE_WRAP_S,Vt[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Vt[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Vt[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Se[tt]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Se[vt]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==lu&&w.minFilter!==Hs||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pe(D,w){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",R),P(w));let vt=w.source,ut=f.get(vt);ut===void 0&&(ut={},f.set(vt,ut));let O=j(w);if(O!==D.__cacheKey){ut[O]===void 0&&(ut[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ut[O].usedTimes++;let H=ut[D.__cacheKey];H!==void 0&&(ut[D.__cacheKey].usedTimes--,H.usedTimes===0&&k(w)),D.__cacheKey=O,D.__webglTexture=ut[O].texture}return tt}function ct(D,w,tt){return Math.floor(Math.floor(D/tt)/w)}function Rt(D,w,tt,vt){let O=D.updateRanges;if(O.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,tt,vt,w.data);else{O.sort((K,N)=>K.start-N.start);let H=0;for(let K=1;K<O.length;K++){let N=O[H],J=O[K],at=N.start+N.count,dt=ct(J.start,w.width,4),Z=ct(N.start,w.width,4);J.start<=at+1&&dt===Z&&ct(J.start+J.count-1,w.width,4)===dt?N.count=Math.max(N.count,J.start+J.count-N.start):(++H,O[H]=J)}O.length=H+1;let z=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),Q=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let K=0,N=O.length;K<N;K++){let J=O[K],at=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Z=at%w.width,rt=Math.floor(at/w.width),It=dt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(i.TEXTURE_2D,0,Z,rt,It,ft,tt,vt,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function $(D,w,tt){let vt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(vt=i.TEXTURE_3D);let ut=pe(D,w),O=w.source;e.bindTexture(vt,D.__webglTexture,i.TEXTURE0+tt);let H=n.get(O);if(O.version!==H.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=Me.getPrimaries(Me.workingColorSpace),ie=w.colorSpace===qi?null:Me.getPrimaries(w.colorSpace),Ot=w.colorSpace===qi||ft===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Y=_(w.image,!1,s.maxTextureSize);Y=qt(w,Y);let Q=r.convert(w.format,w.colorSpace),K=r.convert(w.type),N=b(w.internalFormat,Q,K,w.normalized,w.colorSpace,w.isVideoTexture);ae(vt,w);let J,at=w.mipmaps,dt=w.isVideoTexture!==!0,Z=H.__version===void 0||ut===!0,rt=O.dataReady,It=S(w,Y);if(w.isDepthTexture)N=x(w.format===Pi,w.type),Z&&(dt?e.texStorage2D(i.TEXTURE_2D,1,N,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,N,Y.width,Y.height,0,Q,K,null));else if(w.isDataTexture)if(at.length>0){dt&&Z&&e.texStorage2D(i.TEXTURE_2D,It,N,at[0].width,at[0].height);for(let ft=0,ie=at.length;ft<ie;ft++)J=at[ft],dt?rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,J.width,J.height,Q,K,J.data):e.texImage2D(i.TEXTURE_2D,ft,N,J.width,J.height,0,Q,K,J.data);w.generateMipmaps=!1}else dt?(Z&&e.texStorage2D(i.TEXTURE_2D,It,N,Y.width,Y.height),rt&&Rt(w,Y,Q,K)):e.texImage2D(i.TEXTURE_2D,0,N,Y.width,Y.height,0,Q,K,Y.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,at[0].width,at[0].height,Y.depth);for(let ft=0,ie=at.length;ft<ie;ft++)if(J=at[ft],w.format!==Kn)if(Q!==null)if(dt){if(rt)if(w.layerUpdates.size>0){let Ot=Eu(J.width,J.height,w.format,w.type);for(let Lt of w.layerUpdates){let fe=J.data.subarray(Lt*Ot/J.data.BYTES_PER_ELEMENT,(Lt+1)*Ot/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Lt,J.width,J.height,1,Q,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,Y.depth,Q,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,N,J.width,J.height,Y.depth,0,J.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,Y.depth,Q,K,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,N,J.width,J.height,Y.depth,0,Q,K,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&Z&&e.texStorage2D(i.TEXTURE_2D,It,N,at[0].width,at[0].height);for(let ft=0,ie=at.length;ft<ie;ft++)J=at[ft],w.format!==Kn?Q!==null?dt?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,J.width,J.height,Q,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,N,J.width,J.height,0,J.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,J.width,J.height,Q,K,J.data):e.texImage2D(i.TEXTURE_2D,ft,N,J.width,J.height,0,Q,K,J.data)}else if(w.isDataArrayTexture)if(dt){if(Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,Y.width,Y.height,Y.depth),rt)if(w.layerUpdates.size>0){let ft=Eu(Y.width,Y.height,w.format,w.type);for(let ie of w.layerUpdates){let Ot=Y.data.subarray(ie*ft/Y.data.BYTES_PER_ELEMENT,(ie+1)*ft/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,Y.width,Y.height,1,Q,K,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Q,K,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Y.width,Y.height,Y.depth,0,Q,K,Y.data);else if(w.isData3DTexture)dt?(Z&&e.texStorage3D(i.TEXTURE_3D,It,N,Y.width,Y.height,Y.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Q,K,Y.data)):e.texImage3D(i.TEXTURE_3D,0,N,Y.width,Y.height,Y.depth,0,Q,K,Y.data);else if(w.isFramebufferTexture){if(Z)if(dt)e.texStorage2D(i.TEXTURE_2D,It,N,Y.width,Y.height);else{let ft=Y.width,ie=Y.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,N,ft,ie,0,Q,K,null),ft>>=1,ie>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ft){ft.appendChild(Y),d.add(w),ft.onpaint=fe=>{let Ce=fe.changedElements;for(let Cn of d)Ce.includes(Cn.image)&&(Cn.needsUpdate=!0)},ft.requestPaint();return}let ie;try{ie=ft.getElementImageDefaultSize(Y)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ft.requestPaint();return}let Ot=Math.ceil(ie.width),Lt=Math.ceil(ie.height);if(Ot===0||Lt===0)return;(Z||D.__width!==Ot||D.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ot,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(dt&&Z){let ft=ne(at[0]);e.texStorage2D(i.TEXTURE_2D,It,N,ft.width,ft.height)}for(let ft=0,ie=at.length;ft<ie;ft++)J=at[ft],dt?rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Q,K,J):e.texImage2D(i.TEXTURE_2D,ft,N,Q,K,J);w.generateMipmaps=!1}else if(dt){if(Z){let ft=ne(Y);e.texStorage2D(i.TEXTURE_2D,It,N,ft.width,ft.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,K,Y)}else e.texImage2D(i.TEXTURE_2D,0,N,Q,K,Y);M(w)&&w.mipmapsAutoUpdate===!0&&v(vt),H.__version=O.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function lt(D,w,tt){if(w.image.length!==6)return;let vt=pe(D,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+tt);let O=n.get(ut);if(ut.version!==O.__version||vt===!0){e.activeTexture(i.TEXTURE0+tt);let H=Me.getPrimaries(Me.workingColorSpace),z=w.colorSpace===qi?null:Me.getPrimaries(w.colorSpace),Y=w.colorSpace===qi||H===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Q=w.isCompressedTexture||w.image[0].isCompressedTexture,K=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Lt=0;Lt<6;Lt++)!Q&&!K?N[Lt]=_(w.image[Lt],!0,s.maxCubemapSize):N[Lt]=K?w.image[Lt].image:w.image[Lt],N[Lt]=qt(w,N[Lt]);let J=N[0],at=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),Z=b(w.internalFormat,at,dt,w.normalized,w.colorSpace),rt=w.isVideoTexture!==!0,It=O.__version===void 0||vt===!0,ft=ut.dataReady,ie=S(w,J);ae(i.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(Z=x(w.format===Pi,w.type),It)if(rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,J.width,J.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Z,J.width,J.height,0,at,dt,null)}else if(Q){rt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Z,J.width,J.height);for(let Lt=0;Lt<6;Lt++){Ot=N[Lt].mipmaps;for(let fe=0;fe<Ot.length;fe++){let Ce=Ot[fe];w.format!==Kn?at!==null?rt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,0,0,Ce.width,Ce.height,at,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,Z,Ce.width,Ce.height,0,Ce.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,0,0,Ce.width,Ce.height,at,dt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,Z,Ce.width,Ce.height,0,at,dt,Ce.data)}}}else{if(Ot=w.mipmaps,rt&&It){Ot.length>0&&ie++;let Lt=ne(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Z,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(K){rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,N[Lt].width,N[Lt].height,at,dt,N[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Z,N[Lt].width,N[Lt].height,0,at,dt,N[Lt].data);for(let fe=0;fe<Ot.length;fe++){let Cn=Ot[fe].image[Lt].image;rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,0,0,Cn.width,Cn.height,at,dt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,Z,Cn.width,Cn.height,0,at,dt,Cn.data)}}else{rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,at,dt,N[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Z,at,dt,N[Lt]);for(let fe=0;fe<Ot.length;fe++){let Ce=Ot[fe];rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,0,0,at,dt,Ce.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,Z,at,dt,Ce.image[Lt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),O.__version=ut.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function it(D,w,tt,vt,ut,O){let H=r.convert(tt.format,tt.colorSpace),z=r.convert(tt.type),Y=b(tt.internalFormat,H,z,tt.normalized,tt.colorSpace),Q=n.get(w),K=n.get(tt);if(K.__renderTarget=w,!Q.__hasExternalTextures){let N=Math.max(1,w.width>>O),J=Math.max(1,w.height>>O);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,O,Y,N,J,w.depth,0,H,z,null):e.texImage2D(ut,O,Y,N,J,0,H,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ut,K.__webglTexture,0,jt(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ut,K.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(D,w,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let vt=w.depthTexture,ut=vt&&vt.isDepthTexture?vt.type:null,O=x(w.stencilBuffer,ut),H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(w),O,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(w),O,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,O,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,D)}else{let vt=w.textures;for(let ut=0;ut<vt.length;ut++){let O=vt[ut],H=r.convert(O.format,O.colorSpace),z=r.convert(O.type),Y=b(O.internalFormat,H,z,O.normalized,O.colorSpace);Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(w),Y,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(w),Y,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Y,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(D,w,tt){let vt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let O=vt?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||O.width!==w.width||O.height!==w.height)&&(O.width=w.width,O.height=w.height,w.depthTexture.needsUpdate=!0),vt?yt(w.depthTexture,0):mt(w.depthTexture,0);let H=ut.__webglTexture,z=jt(w),Y=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,Q=w.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ti)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,H,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,H,0);else if(w.depthTexture.format===Pi)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,H,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(D){let w=n.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let vt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),vt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,vt.removeEventListener("dispose",ut)};vt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=vt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(tt)for(let vt=0;vt<6;vt++)ht(w.__webglFramebuffer[vt],D,vt);else D.texture.mipmaps.length>0?ht(w.__webglFramebuffer[0],D,0):ht(w.__webglFramebuffer,D,0);else if(tt){w.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[vt]),w.__webglDepthbuffer[vt]===void 0)w.__webglDepthbuffer[vt]=i.createRenderbuffer(),_t(w.__webglDepthbuffer[vt],D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=w.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,O)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),_t(w.__webglDepthbuffer,D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(D,w,tt){let vt=n.get(D);w!==void 0&&it(vt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&wt(D)}function Bt(D){let w=D.texture,tt=n.get(D),vt=n.get(w);D.addEventListener("dispose",U),P(D);let ut=D.textures,O=D.isWebGLCubeRenderTarget===!0,H=ut.length>1;if(H||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=w.version,o.memory.textures++),O){tt.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps.length>0){tt.__webglFramebuffer[z]=[];for(let Y=0;Y<w.mipmaps.length;Y++)tt.__webglFramebuffer[z][Y]=i.createFramebuffer()}else tt.__webglFramebuffer[z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)tt.__webglFramebuffer[z]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(H)for(let z=0,Y=ut.length;z<Y;z++){let Q=n.get(ut[z]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Tt(D)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let z=0;z<ut.length;z++){let Y=ut[z];tt.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[z]);let Q=r.convert(Y.format,Y.colorSpace),K=r.convert(Y.type),N=b(Y.internalFormat,Q,K,Y.normalized,Y.colorSpace,D.isXRRenderTarget===!0),J=jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,tt.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(tt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)it(tt.__webglFramebuffer[z][Y],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y);else it(tt.__webglFramebuffer[z],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(H){for(let z=0,Y=ut.length;z<Y;z++){let Q=ut[z],K=n.get(Q),N=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(N=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,K.__webglTexture),ae(N,Q),it(tt.__webglFramebuffer,D,Q,i.COLOR_ATTACHMENT0+z,N,0),M(Q)&&v(N)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,vt.__webglTexture),ae(z,w),w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)it(tt.__webglFramebuffer[Y],D,w,i.COLOR_ATTACHMENT0,z,Y);else it(tt.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,z,0);M(w)?v(z):w.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&wt(D)}function V(D){let w=D.textures;for(let tt=0,vt=w.length;tt<vt;tt++){let ut=w[tt];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let O=T(D),H=n.get(ut).__webglTexture;e.bindTexture(O,H),v(O),e.unbindTexture()}}}let he=[];function Kt(D){if(D.samples>0){if(Tt(D)===!1){let w=D.textures,tt=D.width,vt=D.height,ut=i.COLOR_BUFFER_BIT,O=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(D),z=w.length>1;if(z)for(let Q=0;Q<w.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let Q=0;Q<w.length;Q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let K=n.get(w[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,tt,vt,0,0,tt,vt,ut,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Q),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&he.push(O),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let Q=0;Q<w.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let K=n.get(w[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function jt(D){return Math.min(s.maxSamples,D.samples)}function Tt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(D){let w=o.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function qt(D,w){let tt=D.colorSpace,vt=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==mo&&tt!==qi&&(Me.getTransfer(tt)===Pe?(vt!==Kn||ut!==In)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",tt)),w}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=X,this.getTextureUnits=ot,this.setTextureUnits=pt,this.setTexture2D=mt,this.setTexture2DArray=At,this.setTexture3D=Ht,this.setTextureCube=yt,this.rebindTextures=Ct,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Tt,this.dispose=G}function fM(i,t){function e(n,s=qi){let r,o=Me.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Zo||n===$o||n===Jo||n===Ko)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===jo||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===Mc||n===Qo||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pM=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:dM,fragmentShader:pM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Nu,g={},_=e.getContextAttributes(),M=null,v=null,T=[],b=[],x=new gt,S=null,P=null,E=new un;E.viewport=new ve;let R=new un;R.viewport=new ve;let U=[E,R],I=new Fl,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=T[j];return mt===void 0&&(mt=new wr,T[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=T[j];return mt===void 0&&(mt=new wr,T[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=T[j];return mt===void 0&&(mt=new wr,T[j]=mt),mt.getHandSpace()};function W(j){let mt=b.indexOf(j.inputSource);if(mt===-1)return;let At=T[mt];At!==void 0&&(At.update(j.inputSource,j.frame,c||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",C);for(let j=0;j<T.length;j++){let mt=b[j];mt!==null&&(b[j]=null,T[j].disconnect(mt))}B=null,G=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(M),f=null,h=null,d=null,s=null,v=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ht=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?Pi:Ti,Ht=_.stencil?Gs:mi);let Vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new Bn(h.textureWidth,h.textureHeight,{format:Kn,type:In,depthTexture:new Wi(h.textureWidth,h.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Bn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(j){for(let mt=0;mt<j.removed.length;mt++){let At=j.removed[mt],Ht=b.indexOf(At);Ht>=0&&(b[Ht]=null,T[Ht].disconnect(At))}for(let mt=0;mt<j.added.length;mt++){let At=j.added[mt],Ht=b.indexOf(At);if(Ht===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=b.length){b.push(At),Ht=Vt;break}else if(b[Vt]===null){b[Vt]=At,Ht=Vt;break}if(Ht===-1)break}let yt=T[Ht];yt&&yt.connect(At)}}function F(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,At=j.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),I.near=R.near=E.near=mt,I.far=R.far=E.far=At,(B!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,G=I.far),I.layers.mask=j.layers.mask|6,E.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Ht=j.parent,yt=I.cameras;F(I,Ht);for(let Vt=0;Vt<yt.length;Vt++)F(yt[Vt],Ht);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),X(j,I,Ht)};function X(j,mt,At){At===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=cl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let ot=null;function pt(j,mt){if(u=mt.getViewerPose(c||o),p=mt,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ht=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ht=!0);for(let Wt=0;Wt<At.length;Wt++){let ae=At[Wt],pe=null;if(f!==null)pe=f.getViewport(ae);else{let Rt=d.getViewSubImage(h,ae);pe=Rt.viewport,Wt===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let ct=U[Wt];ct===void 0&&(ct=new un,ct.layers.enable(Wt),ct.viewport=new ve,U[Wt]=ct),ct.matrix.fromArray(ae.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ae.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(pe.x,pe.y,pe.width,pe.height),Wt===0&&(I.matrix.copy(ct.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ht===!0&&I.cameras.push(ct)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Wt=d.getDepthInformation(At[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<At.length;Wt++){let ae=At[Wt].camera;if(ae){let pe=g[ae];pe||(pe=new Ro,g[ae]=pe);let ct=d.getCameraImage(ae);pe.sourceTexture=ct}}}}for(let At=0;At<T.length;At++){let Ht=b[At],yt=T[At];Ht!==null&&yt!==void 0&&yt.update(Ht,mt,c||o)}ot&&ot(j,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Pt=new Hp;Pt.setAnimationLoop(pt),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}},mM=new Xt,Kp=new ce;Kp.set(-1,0,0,0,1,0,0,0,1);function gM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(mM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xM(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(_,T);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let P=0,E=S.length;P<E;P++)u(S[P],b,P,T);else u(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,v,T){if(h(_,M,v,T)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let E=x[P],R=y(E,!0);d(E,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function d(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function h(_,M,v,T){let b=_.value,x=M+"_"+v;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(P=!0);return P}return f(b,T,x)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let T=M[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,T=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,R=P.length;E<R;E++){let U=P[E],I=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(M[x])||Array.isArray(U.value),G=v;for(let k=0,C=I.length;k<C;k++){let F=I[k],X=y(F,B),ot=v%T,pt=ot%X.boundary,Pt=ot+pt;v+=pt,Pt!==0&&T-Pt<X.storage&&(v+=T-Pt),k===0&&(G=v),v+=X.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((v-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let b=v%T;return b>0&&(v+=T-b),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function _M(){return Ii===null&&(Ii=new fi(yM,16,16,ms,gi),Ii.name="DFG_LUT",Ii.minFilter=Qe,Ii.magFilter=Qe,Ii.wrapS=Si,Ii.wrapT=Si,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Cc=class{constructor(t={}){let{canvas:e=rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([Xl,Wl,Vl]),g=new Set([In,mi,kr,Gs,kl,Hl]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,U=null,I=null,B=null,G=null;this._outputColorSpace=Ye;let W=0,k=0,C=null,F=-1,X=null,ot=new ve,pt=new ve,Pt=null,j=new Gt(0),mt=0,At=e.width,Ht=e.height,yt=1,Vt=null,Se=null,Wt=new ve(0,0,At,Ht),ae=new ve(0,0,At,Ht),pe=!1,ct=new Ri,Rt=new dl,$=!1,lt=!1,it=new Xt,_t=new L,ht=new ve,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Bt(){return C===null?yt:1}let V=n;function he(A,q){return e.getContext(A,q)}let Kt,jt,Tt,we,qt,ne,D,w,tt,vt,ut,O,H,z,Y,Q,K,N,J,at,dt,Z,rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),V===null){let q="webgl2";if(V=he(q,A),V===null)throw he(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),se("WebGLRenderer: "+A.message),A}function It(){Kt=new Py(V),Kt.init(),dt=new fM(V,Kt),jt=new _y(V,Kt,t,dt),Tt=new hM(V,Kt),jt.reversedDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),I=V.createFramebuffer(),B=V.createFramebuffer(),G=V.createFramebuffer(),we=new Dy(V),qt=new J_,ne=new uM(V,Kt,Tt,qt,jt,dt,we),D=new Cy(E),w=new Lg(V),Z=new xy(V,w),tt=new Iy(V,w,we,Z),vt=new Uy(V,tt,w,Z,we),N=new Ny(V,jt,ne),Y=new My(qt),ut=new $_(E,D,Kt,jt,Z,Y),O=new gM(E,qt),H=new j_,z=new sM(Kt),K=new gy(E,D,Tt,vt,p,l),Q=new cM(E,vt,jt),rt=new xM(V,we,jt,Tt),J=new yy(V,Kt,we),at=new Ly(V,Kt,we),we.programs=ut.programs,E.capabilities=jt,E.extensions=Kt,E.properties=qt,E.renderLists=H,E.shadowMap=Q,E.state=Tt,E.info=we}y!==In&&(P=new Oy(y,e.width,e.height,a,s,r));let ft=new Uu(E,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A===void 0||A===yt||(yt=A,this.setSize(At,Ht,!1))},this.getSize=function(A){return A.set(At,Ht)},this.setSize=function(A,q,st=!0){if(ft.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Ht=q,e.width=Math.floor(A*yt),e.height=Math.floor(q*yt),st===!0&&(e.style.width=A+"px",e.style.height=q+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(At*yt,Ht*yt).floor()},this.setDrawingBufferSize=function(A,q,st){At=A,Ht=q,yt=st,e.width=Math.floor(A*st),e.height=Math.floor(q*st),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===In){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ot)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,q,st,et){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,q,st,et),Tt.viewport(ot.copy(Wt).multiplyScalar(Bt()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,q,st,et){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,q,st,et),Tt.scissor(pt.copy(ae).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){Tt.setScissorTest(pe=A)},this.setOpaqueSort=function(A){Vt=A},this.setTransparentSort=function(A){Se=A},this.getClearColor=function(A){return A.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,st=!0){let et=0;if(A){let nt=!1;if(C!==null){let Nt=C.texture.format;nt=m.has(Nt)}if(nt){let Nt=C.texture.type,Yt=g.has(Nt),Ut=K.getClearColor(),kt=K.getClearAlpha(),te=Ut.r,le=Ut.g,_e=Ut.b;Yt?(_[0]=te,_[1]=le,_[2]=_e,_[3]=kt,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=te,M[1]=le,M[2]=_e,M[3]=kt,V.clearBufferiv(V.COLOR,0,M))}else et|=V.COLOR_BUFFER_BIT}q&&(et|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&V.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),P!==null&&P.dispose(),K.dispose(),H.dispose(),z.dispose(),ne.dispose(),qt.dispose(),D.dispose(),vt.dispose(),tt.dispose(),Z.dispose(),rt.dispose(),ut.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ef),ft.removeEventListener("sessionend",wf),Ts.stop()};function ie(A){A.preventDefault(),yo("WebGLRenderer: Context Lost."),R=!0}function Ot(){yo("WebGLRenderer: Context Restored."),R=!1;let A=we.autoReset,q=Q.enabled,st=Q.autoUpdate,et=Q.needsUpdate,nt=Q.type;It(),we.autoReset=A,Q.enabled=q,Q.autoUpdate=st,Q.needsUpdate=et,Q.type=nt}function Lt(A){se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let q=A.target;q.removeEventListener("dispose",fe),Ce(q)}function Ce(A){Cn(A),qt.remove(A)}function Cn(A){let q=qt.get(A).programs;q!==void 0&&(q.forEach(function(st){ut.releaseProgram(st)}),(A.isShaderMaterial||A.isNodeMaterial)&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,st,et,nt,Nt){q===null&&(q=wt);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ut=f0(A,q,st,et,nt);Tt.setMaterial(et,Yt);let kt=st.index,te=1;if(et.wireframe===!0){if(kt=tt.getWireframeAttribute(st),kt===void 0)return;te=2}let le=st.drawRange,_e=st.attributes.position,$t=le.start*te,xe=(le.start+le.count)*te;Nt!==null&&($t=Math.max($t,Nt.start*te),xe=Math.min(xe,(Nt.start+Nt.count)*te)),kt!==null?($t=Math.max($t,0),xe=Math.min(xe,kt.count)):_e!=null&&($t=Math.max($t,0),xe=Math.min(xe,_e.count));let Je=xe-$t;if(Je<0||Je===1/0)return;Z.setup(nt,et,Ut,st,kt);let ze,Fe=J;if(kt!==null&&(ze=w.get(kt),Fe=at,Fe.setIndex(ze)),nt.isMesh)et.wireframe===!0?(Tt.setLineWidth(et.wireframeLinewidth*Bt()),Fe.setMode(V.LINES)):Fe.setMode(V.TRIANGLES);else if(nt.isLine){let gn=et.linewidth;gn===void 0&&(gn=1),Tt.setLineWidth(gn*Bt()),nt.isLineSegments?Fe.setMode(V.LINES):nt.isLineLoop?Fe.setMode(V.LINE_LOOP):Fe.setMode(V.LINE_STRIP)}else nt.isPoints?Fe.setMode(V.POINTS):nt.isSprite&&Fe.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let gn=nt._multiDrawStarts,Zt=nt._multiDrawCounts,bn=nt._multiDrawCount,Ae=kt?w.get(kt).bytesPerElement:1,As=qt.get(et).currentProgram.getUniforms();for(let xn=0;xn<bn;xn++)As.setValue(V,"_gl_DrawID",xn),Fe.render(gn[xn]/Ae,Zt[xn])}else if(nt.isInstancedMesh)Fe.renderInstances($t,Je,nt.count);else if(st.isInstancedBufferGeometry){let gn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Zt=Math.min(st.instanceCount,gn);Fe.renderInstances($t,Je,Zt)}else Fe.render($t,Je)};function Sf(A,q,st,et){U!==null&&A.isNodeMaterial&&U.setObject(et,A),$===!0&&Y.setState(A,st,!1),A.transparent===!0&&A.side===fn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Kr(A,q,et),A.side=ds,A.needsUpdate=!0,Kr(A,q,et),A.side=fn):Kr(A,q,et)}this.compile=function(A,q,st=null){st===null&&(st=A),U!==null&&U.renderStart(A,q,st),b=z.get(st),b.init(q),S.push(b),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),A!==st&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),lt=this.localClippingEnabled,$=Y.init(this.clippingPlanes,lt),$===!0&&Y.setGlobalState(this.clippingPlanes,q),U!==null&&Q.render(b.state.shadowsArray,st,q);let et=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Nt=nt.material;if(Nt)if(Array.isArray(Nt))for(let Yt=0;Yt<Nt.length;Yt++){let Ut=Nt[Yt];Sf(Ut,st,q,nt),et.add(Ut)}else Sf(Nt,st,q,nt),et.add(Nt)}),b=S.pop(),U!==null&&U.renderEnd(),et},this.compileAsync=function(A,q,st=null){let et=this.compile(A,q,st);return new Promise(nt=>{function Nt(){if(et.forEach(function(Yt){let kt=qt.get(Yt).currentProgram;(kt===void 0||kt.isReady())&&et.delete(Yt)}),et.size===0){nt(A);return}setTimeout(Nt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ih=null;function h0(A){ih&&ih(A)}function Ef(){Ts.stop()}function wf(){Ts.start()}let Ts=new Hp;Ts.setAnimationLoop(h0),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(A){ih=A,ft.setAnimationLoop(A),A===null?Ts.stop():Ts.start()},ft.addEventListener("sessionstart",Ef),ft.addEventListener("sessionend",wf),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(A,q);let st=ft.enabled===!0&&ft.isPresenting===!0,et=P!==null&&(C===null||st)&&P.begin(E,C);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(q),q=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,q,C),b=z.get(A,S.length),b.init(q),b.state.textureUnits=ne.getTextureUnits(),S.push(b),it.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Rt.setFromArrayCamera(q):ct.setFromProjectionMatrix(it,$n,q.reversedDepth),lt=this.localClippingEnabled,$=Y.init(this.clippingPlanes,lt),T=H.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Yt=E.xr.getDepthSensingMesh();Yt!==null&&sh(Yt,q,-1/0,E.sortObjects)}sh(A,q,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(Vt,Se),Ct=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ct&&K.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),$===!0&&Y.beginShadows();let nt=b.state.shadowsArray;if(Q.render(nt,A,q),$===!0&&Y.endShadows(),(et&&P.hasRenderPass())===!1){let Yt=T.opaque,Ut=T.transmissive;if(b.setupLights(),q.isArrayCamera){let kt=q.cameras;if(Ut.length>0)for(let te=0,le=kt.length;te<le;te++){let _e=kt[te];Af(Yt,Ut,A,_e)}Ct&&K.render(A);for(let te=0,le=kt.length;te<le;te++){let _e=kt[te];Tf(T,A,_e,_e.viewport)}}else Ut.length>0&&Af(Yt,Ut,A,q),Ct&&K.render(A),Tf(T,A,q)}C!==null&&k===0&&(ne.updateMultisampleRenderTarget(C),ne.updateRenderTargetMipmap(C)),et&&P.end(E),A.isScene===!0&&A.onAfterRender(E,A,q),Z.resetDefaultState(),F=-1,X=null,S.pop(),S.length>0?(b=S[S.length-1],ne.setTextureUnits(b.state.textureUnits),$===!0&&Y.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function sh(A,q,st,et){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Yt=q.isArrayCamera?Rt:ct;if(!A.frustumCulled||A.intersectsFrustum(Yt)){et&&ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(it);let Ut=vt.update(A),kt=A.material;kt.visible&&T.push(A,Ut,kt,st,ht.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let Yt=q.isArrayCamera?Rt:ct;if(!A.frustumCulled||A.intersectsFrustum(Yt)){let Ut=vt.update(A),kt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ht.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ht.copy(Ut.boundingSphere.center)),ht.applyMatrix4(A.matrixWorld).applyMatrix4(it)),Array.isArray(kt)){let te=Ut.groups;for(let le=0,_e=te.length;le<_e;le++){let $t=te[le],xe=kt[$t.materialIndex];xe&&xe.visible&&T.push(A,Ut,xe,st,ht.z,$t,q)}}else kt.visible&&T.push(A,Ut,kt,st,ht.z,null,q)}}}let Nt=A.children;for(let Yt=0,Ut=Nt.length;Yt<Ut;Yt++)sh(Nt[Yt],q,st,et)}function Tf(A,q,st,et){let{opaque:nt,transmissive:Nt,transparent:Yt}=A;b.setupLightsView(st),$===!0&&Y.setGlobalState(E.clippingPlanes,st),et&&Tt.viewport(ot.copy(et)),nt.length>0&&ga(nt,q,st),Nt.length>0&&ga(Nt,q,st),Yt.length>0&&ga(Yt,q,st),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Af(A,q,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let $t=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new Bn(1,1,{generateMipmaps:!0,type:$t?gi:In,minFilter:Hs,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Nt=b.state.transmissionRenderTarget[et.id],Yt=et.viewport||ot;Nt.setSize(Yt.z*E.transmissionResolutionScale,Yt.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),kt=E.getActiveCubeFace(),te=E.getActiveMipmapLevel();E.setRenderTarget(Nt),E.getClearColor(j),mt=E.getClearAlpha(),mt<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&K.render(st);let le=E.toneMapping;E.toneMapping=Ci;let _e=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),$===!0&&Y.setGlobalState(E.clippingPlanes,et),ga(A,st,et),ne.updateMultisampleRenderTarget(Nt),ne.updateRenderTargetMipmap(Nt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let xe=0,Je=q.length;xe<Je;xe++){let ze=q[xe],{object:Fe,geometry:gn,material:Zt,group:bn}=ze;if(Zt.side===fn&&Fe.layers.test(et.layers)){let Ae=Zt.side;Zt.side=An,Zt.needsUpdate=!0,Rf(Fe,st,et,gn,Zt,bn),Zt.side=Ae,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(ne.updateMultisampleRenderTarget(Nt),ne.updateRenderTargetMipmap(Nt))}E.setRenderTarget(Ut,kt,te),E.setClearColor(j,mt),_e!==void 0&&(et.viewport=_e),E.toneMapping=le}function ga(A,q,st){let et=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Nt=A.length;nt<Nt;nt++){let Yt=A[nt],{object:Ut,geometry:kt,group:te}=Yt,le=Yt.material;le.allowOverride===!0&&et!==null&&(le=et),Ut.layers.test(st.layers)&&Rf(Ut,q,st,kt,le,te)}}function Rf(A,q,st,et,nt,Nt){U!==null&&nt.isNodeMaterial&&U.setObject(A,nt),A.onBeforeRender(E,q,st,et,nt,Nt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(E,q,st,et,A,Nt),nt.transparent===!0&&nt.side===fn&&nt.forceSinglePass===!1?(nt.side=An,nt.needsUpdate=!0,E.renderBufferDirect(st,q,et,nt,A,Nt),nt.side=ds,nt.needsUpdate=!0,E.renderBufferDirect(st,q,et,nt,A,Nt),nt.side=fn):E.renderBufferDirect(st,q,et,nt,A,Nt),A.onAfterRender(E,q,st,et,nt,Nt)}function Cf(A){let q=0;for(let st of A)st.texture!==null&&q++;return q}function Kr(A,q,st){q.isScene!==!0&&(q=wt);let et=qt.get(A),nt=b.state.lights,Nt=b.state.shadowsArray,Yt=nt.state.version,Ut=ut.getParameters(A,nt.state,Nt,q,st,b.state.lightProbeGridArray),kt=ut.getProgramCacheKey(Ut),te=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;let le=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=D.get(A.envMap||et.environment,le),et.envMapRotation=et.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",fe),te=new Map,et.programs=te,et.programVariants=new Map);let _e=te.get(kt);if(_e!==void 0){if(et.currentProgram===_e&&et.lightsStateVersion===Yt)return If(A,Ut),_e}else Ut.uniforms=ut.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,st,Ut),A.onBeforeCompile(Ut,E),_e=ut.acquireProgram(Ut,kt),te.set(kt,_e),et.uniforms=Ut.uniforms;let $t=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=Y.uniform),If(A,Ut),et.needsLights=p0(A),et.lightsStateVersion=Yt,et.needsLights&&($t.ambientLightColor.value=nt.state.ambient,$t.sunLights.value=nt.state.sun,$t.sunLightShadows.value=nt.state.sunShadow,$t.directionalLights.value=nt.state.directional,$t.directionalLightShadows.value=nt.state.directionalShadow,$t.spotLights.value=nt.state.spot,$t.spotLightShadows.value=nt.state.spotShadow,$t.rectAreaLights.value=nt.state.rectArea,$t.ltc_1.value=nt.state.rectAreaLTC1,$t.ltc_2.value=nt.state.rectAreaLTC2,$t.pointLights.value=nt.state.point,$t.pointLightShadows.value=nt.state.pointShadow,$t.hemisphereLights.value=nt.state.hemi,$t.sunShadowMatrix.value=nt.state.sunShadowMatrix,$t.sunShadowCascade.value=nt.state.sunShadowCascade,$t.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,$t.spotLightMatrix.value=nt.state.spotLightMatrix,$t.spotLightMap.value=nt.state.spotLightMap,$t.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Cf(b.state.lightProbeGridArray),et.currentProgram=_e,et.uniformsList=null,_e}function u0(A,q,st,et,nt){let Nt=qt.get(A),Yt=Nt.currentProgram.id+","+et+","+nt,Ut=Nt.programVariants.get(Yt);return Ut===void 0?(Ut=Kr(A,q,st),Nt.programVariants.set(Yt,Ut)):(Nt.currentProgram=Ut,Nt.uniformsList=null,Nt.outputColorSpace=et,Nt.toneMapping=nt),Ut}function Pf(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Hr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function If(A,q){let st=qt.get(A);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function f0(A,q,st,et,nt){q.isScene!==!0&&(q=wt),ne.resetTextureUnits();let Nt=q.fog,Yt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,Ut=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Me.workingColorSpace,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,te=D.get(et.envMap||Yt,kt),le=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,_e=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),$t=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,Je=!!st.morphAttributes.color,ze=Ci;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=E.toneMapping);let Fe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,gn=Fe!==void 0?Fe.length:0,Zt=qt.get(et),bn=b.state.lights;if($===!0&&(lt===!0||A!==X)){let Ge=A===X&&et.id===F;Y.setState(et,A,Ge)}let Ae=!1,As=!1;et.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==bn.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==te||et.fog===!0&&Zt.fog!==Nt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Y.numPlanes||Zt.numIntersection!==Y.numIntersection)||Zt.vertexAlphas!==le||Zt.vertexTangents!==_e||Zt.morphTargets!==$t||Zt.morphNormals!==xe||Zt.morphColors!==Je||Zt.morphTargetsCount!==gn||Zt.numLightProbeGrids!==Cf(b.state.lightProbeGridArray)?Ae=!0:(Zt.outputColorSpace!==Ut||Zt.toneMapping!==ze)&&(As=!0):(Ae=!0,Zt.__version=et.version);let xn=Zt.currentProgram;(Ae===!0||As===!0)&&(xn=As===!0?u0(et,q,nt,Ut,ze):Kr(et,q,nt),U&&et.isNodeMaterial&&U.onUpdateProgram(et,xn,Zt));let xa=!1,is=!1,Rs=!1,Te=xn.getUniforms(),hn=Zt.uniforms;if(Tt.useProgram(xn.program)&&(xa=!0,is=!0,Rs=!0),et.id!==F&&(F=et.id,is=!0),xa||X!==A){Tt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(V,"projectionMatrix",A.projectionMatrix),Te.setValue(V,"viewMatrix",A.matrixWorldInverse);let sn=Te.map.cameraPosition;sn!==void 0&&sn.setValue(V,_t.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&Te.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Te.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,is=!0,Rs=!0)}if(Zt.needsLights&&(bn.state.sunShadowMap.length>0&&Te.setValue(V,"sunShadowMap",bn.state.sunShadowMap,ne),bn.state.directionalShadowMap.length>0&&Te.setValue(V,"directionalShadowMap",bn.state.directionalShadowMap,ne),bn.state.spotShadowMap.length>0&&Te.setValue(V,"spotShadowMap",bn.state.spotShadowMap,ne),bn.state.pointShadowMap.length>0&&Te.setValue(V,"pointShadowMap",bn.state.pointShadowMap,ne)),nt.isSkinnedMesh){Te.setOptional(V,nt,"bindMatrix"),Te.setOptional(V,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Te.setValue(V,"boneTexture",Ge.boneTexture,ne))}nt.isBatchedMesh&&(Te.setOptional(V,nt,"batchingTexture"),Te.setValue(V,"batchingTexture",nt._matricesTexture,ne),Te.setOptional(V,nt,"batchingIdTexture"),Te.setValue(V,"batchingIdTexture",nt._indirectTexture,ne),Te.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Te.setValue(V,"batchingColorTexture",nt._colorsTexture,ne));let ri=st.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&N.update(nt,st,xn),(is||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,Te.setValue(V,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(hn.envMapIntensity.value=q.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=_M()),is){if(Te.setValue(V,"toneMappingExposure",E.toneMappingExposure),Zt.needsLights&&d0(hn,Rs),Nt&&et.fog===!0&&O.refreshFogUniforms(hn,Nt),O.refreshMaterialUniforms(hn,et,yt,Ht,b.state.transmissionRenderTarget[A.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ge=v,sn=0;for(let Mi of b.state.lightProbeGridArray)Mi.texture!==null&&(Ge.textures[sn]=Mi.texture,Ge.min[sn]=Mi.boundingBox.min,Ge.max[sn]=Mi.boundingBox.max,Ge.resolution[sn]=Mi.resolution,Ge.intensity[sn]=Mi.intensity,sn++);for(let Mi in Ge)Ge[Mi].length=sn;hn.probesSH.value=Ge.textures,hn.probesMin.value=Ge.min,hn.probesMax.value=Ge.max,hn.probesResolution.value=Ge.resolution,hn.probesIntensity.value=Ge.intensity}Hr.upload(V,Pf(Zt),hn,ne)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Hr.upload(V,Pf(Zt),hn,ne),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Te.setValue(V,"center",nt.center),Te.setValue(V,"modelViewMatrix",nt.modelViewMatrix),Te.setValue(V,"normalMatrix",nt.normalMatrix),Te.setValue(V,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Ge=et.uniformsGroups;for(let sn=0,Mi=Ge.length;sn<Mi;sn++){let Df=Ge[sn];rt.update(Df,xn),rt.bind(Df,xn)}}return xn}function d0(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function p0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,q,st){let et=qt.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=q,qt.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let st=qt.get(A);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,st=0){C=A,W=q,k=st;let et=null,nt=!1,Nt=!1;if(A){let Ut=qt.get(A);if(Ut.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(V.FRAMEBUFFER,Ut.__webglFramebuffer),ot.copy(A.viewport),pt.copy(A.scissor),Pt=A.scissorTest,Tt.viewport(ot),Tt.scissor(pt),Tt.setScissorTest(Pt),F=-1;return}else if(Ut.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(Ut.__hasExternalTextures)ne.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let le=A.depthTexture;if(Ut.__boundDepthTexture!==le){if(le!==null&&qt.has(le)&&(A.width!==le.image.width||A.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Nt=!0);let te=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[q])?et=te[q][st]:et=te[q],nt=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?et=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?et=te[st]:et=te,ot.copy(A.viewport),pt.copy(A.scissor),Pt=A.scissorTest}else ot.copy(Wt).multiplyScalar(yt).round(),pt.copy(ae).multiplyScalar(yt).round(),Pt=pe;if(st!==0&&(et=I),Tt.bindFramebuffer(V.FRAMEBUFFER,et)&&Tt.drawBuffers(A,et),Tt.viewport(ot),Tt.scissor(pt),Tt.setScissorTest(Pt),nt){let Ut=qt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ut.__webglTexture,st)}else if(Nt){let Ut=q;for(let kt=0;kt<A.textures.length;kt++){let te=qt.get(A.textures[kt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+kt,te.__webglTexture,st,Ut)}}else if(A!==null&&st!==0){let Ut=qt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,st)}F=-1};function Lf(A){let q=qt.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=jt.textureFormatReadable(A.format),q.__typeReadable=jt.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,st,et,nt,Nt,Yt,Ut=0){if(!(A&&A.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt]),Array.isArray(kt)&&(kt=kt[0]),kt){let te=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,kt);try{let le=A.textures[Ut],_e=le.format,$t=le.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let xe=Lf(le);if(xe.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-et&&st>=0&&st<=A.height-nt&&V.readPixels(q,st,et,nt,dt.convert(_e),dt.convert($t),Nt)}finally{Tt.bindFramebuffer(V.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(A,q,st,et,nt,Nt,Yt,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(q>=0&&q<=A.width-et&&st>=0&&st<=A.height-nt){let te=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,kt);let le=A.textures[Ut],_e=le.format,$t=le.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let xe=Lf(le);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.bufferData(V.PIXEL_PACK_BUFFER,Nt.byteLength,V.STREAM_READ),V.readPixels(q,st,et,nt,dt.convert(_e),dt.convert($t),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(V.READ_FRAMEBUFFER,te);let ze=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ap(V,ze,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Nt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Je),V.deleteSync(ze),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,st=0){let et=Math.pow(2,-st),nt=Math.floor(A.image.width*et),Nt=Math.floor(A.image.height*et),Yt=q!==null?q.x:0,Ut=q!==null?q.y:0;ne.setTexture2D(A,0),Tt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,st,0,0,Yt,Ut,nt,Nt),Tt.unbindTexture()},this.copyTextureToTexture=function(A,q,st=null,et=null,nt=0,Nt=0){let Yt,Ut,kt,te,le,_e,$t,xe,Je,ze=A.isCompressedTexture?A.mipmaps[Nt]:A.image;if(st!==null)Yt=st.max.x-st.min.x,Ut=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,te=st.min.x,le=st.min.y,_e=st.isBox3?st.min.z:0;else{let Te=Math.pow(2,-nt);Yt=Math.floor(A.width*Te),Ut=Math.floor(A.height*Te),A.isDataArrayTexture?kt=ze.depth:A.isData3DTexture?kt=Math.floor(ze.depth*Te):kt=1,te=0,le=0,_e=0}et!==null?($t=et.x,xe=et.y,Je=et.z):($t=0,xe=0,Je=0);let Fe=dt.convert(q.format),gn=dt.convert(q.type),Zt;q.isData3DTexture?(ne.setTexture3D(q,0),Zt=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ne.setTexture2DArray(q,0),Zt=V.TEXTURE_2D_ARRAY):(ne.setTexture2D(q,0),Zt=V.TEXTURE_2D),Tt.activeTexture(V.TEXTURE0),Tt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Tt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Tt.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let bn=Tt.getParameter(V.UNPACK_ROW_LENGTH),Ae=Tt.getParameter(V.UNPACK_IMAGE_HEIGHT),As=Tt.getParameter(V.UNPACK_SKIP_PIXELS),xn=Tt.getParameter(V.UNPACK_SKIP_ROWS),xa=Tt.getParameter(V.UNPACK_SKIP_IMAGES);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,ze.width),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze.height),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,te),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,le),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,_e);let is=A.isDataArrayTexture||A.isData3DTexture,Rs=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let Te=qt.get(A),hn=qt.get(q),ri=qt.get(Te.__renderTarget),Ge=qt.get(hn.__renderTarget);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,ri.__webglFramebuffer),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let sn=0;sn<kt;sn++)is&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,nt,_e+sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(q).__webglTexture,Nt,Je+sn)),V.blitFramebuffer(te,le,te+Yt,le+Ut,$t,xe,$t+Yt,xe+Ut,V.DEPTH_BUFFER_BIT,V.NEAREST);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||qt.has(A)){let Te=qt.get(A),hn=qt.get(q);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,B),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,G);for(let ri=0;ri<kt;ri++)is?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Te.__webglTexture,nt,_e+ri):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,nt),Rs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hn.__webglTexture,Nt,Je+ri):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hn.__webglTexture,Nt),nt!==0?V.blitFramebuffer(te,le,te+Yt,le+Ut,$t,xe,$t+Yt,xe+Ut,V.COLOR_BUFFER_BIT,V.NEAREST):Rs?V.copyTexSubImage3D(Zt,Nt,$t,xe,Je+ri,te,le,Yt,Ut):V.copyTexSubImage2D(Zt,Nt,$t,xe,te,le,Yt,Ut);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Rs?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Zt,Nt,$t,xe,Je,Yt,Ut,kt,Fe,gn,ze.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,Nt,$t,xe,Je,ze.width,ze.height,kt,Fe,ze.data):V.texSubImage3D(Zt,Nt,$t,xe,Je,Yt,Ut,kt,Fe,gn,ze):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Nt,$t,xe,Yt,Ut,Fe,gn,ze.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Nt,$t,xe,ze.width,ze.height,Fe,ze.data):V.texSubImage2D(V.TEXTURE_2D,Nt,$t,xe,Yt,Ut,Fe,gn,ze);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,bn),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,As),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,xn),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,xa),Nt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(Zt),Tt.unbindTexture()},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),Tt.unbindTexture()},this.resetState=function(){W=0,k=0,C=null,Tt.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ne={left:-1100,right:3320,top:-800,bottom:2350},Wr={left:-1100,right:2e3,top:-800,bottom:1400},Rn={left:348,right:350,top:680,bottom:590},MM=38,Lc=28,Ue=14;var pn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},Qp=["squirrel","duck","rabbit","cat","corgi"],xs=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],Be={x:226,y:322,rx:101,ry:73},Xe={x:-620,y:420,rx:190,ry:118},vM=[Be,Xe],We={x:305,y:156,doorY:218};var tm=1250;var Xs={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var Fu=(i,t)=>Math.hypot((t.x-i.x)/i.rx,(t.y-i.y)/i.ry),bM=i=>Fu(Be,i)<=Fu(Xe,i)?Be:Xe;function Ou(i){if(!SM(i)){let s=bM(i),r=s===Xe?.68:.42;return{x:s.x+(i.x-s.x)*r,y:s.y+(i.y-s.y)*r}}let{x:t,y:e}=i,n=Math.hypot(t-Ee.x,e-Ee.y)||1;return i.ride==="boat"?{x:t+(i.facing||1)*78,y:e+34,sea:!0}:Bu(i)?e>nn.bottom-60?{x:t,y:e+95,sea:!0}:{x:nn.x+(t<nn.x?-115:115),y:e+12,sea:!0}:n<=Ee.r?{x:Ee.x+(t-Ee.x)/n*(Ee.r+65),y:Ee.y+(e-Ee.y)/n*(Ee.r+65),sea:!0}:{x:t,y:Zi(t)+68,sea:!0}}var SM=i=>i.y>1600&&(i.ride==="boat"||!Ji(i)&&(Bu(i)?i.y>Zi(i.x)+20:i.y<Zi(i.x)&&Zi(i.x)-i.y<95||Math.hypot(i.x-Ee.x,i.y-Ee.y)>Ee.r-60&&Math.hypot(i.x-Ee.x,i.y-Ee.y)<=Ee.r));var EM=(i,t,[e,n],[s,r])=>{let o=s-e,a=r-n,l=Math.min(1,Math.max(0,((i-e)*o+(t-n)*a)/(o*o+a*a)));return Math.sqrt((i-e-o*l)**2+(t-n-a*l)**2)},wM=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],TM=i=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,n],s)=>{let[r,o]=t[s];return[[r*.75+e*.25,o*.75+n*.25],[r*.25+e*.75,o*.25+n*.75]]}),t.at(-1)],i),AM=wM.map(TM),RM=AM.map(i=>({steps:i.slice(1).map((t,e)=>[i[e],t]),left:Math.min(...i.map(([t])=>t)),right:Math.max(...i.map(([t])=>t)),top:Math.min(...i.map(([,t])=>t)),bottom:Math.max(...i.map(([,t])=>t))}));function gs(i,t,e=1/0){let n=e;for(let{steps:s,left:r,right:o,top:a,bottom:l}of RM)if(!(Math.max(r-i,i-o,a-t,t-l)>=n))for(let[c,u]of s)n=Math.min(n,EM(i,t,c,u));return n}var jn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([i,t])=>({x:i,y:t})),Fc=(i,t)=>({x:jn[i].x+(t%3-1)*62,y:jn[i].y+(t<3?-31:31)}),Di={x:860,y:1230},$i={base:1740,waves:[[28,230],[9,97]]},Zi=i=>$i.base+$i.waves.reduce((t,[e,n])=>t+Math.sin(i/n)*e,0),Ws=1430,Ee={x:1240,y:2110,r:120},nn={x:640,half:30,top:1640,bottom:1905},Bu=({x:i,y:t})=>Math.abs(i-nn.x)<nn.half&&t>nn.top&&t<nn.bottom;function Ji(i){return i.y>$i.base-40&&i.y>Zi(i.x)&&!Bu(i)&&Math.hypot(i.x-Ee.x,i.y-Ee.y)>Ee.r}var ei={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var em=Object.values(ei).flatMap(({yard:i})=>i?[i]:[]),xi={x:2680,y:1200,rx:500,ry:158,half:46};function ys(i){let t=1+Math.sin(i*3)*.045,e=1+Math.cos(i*4)*.07;return{x:xi.x+Math.sin(i)*xi.rx*t,y:xi.y-Math.cos(i)*xi.ry*e}}var jp=Array.from({length:160},(i,t)=>({turn:t/160*Math.PI*2,...ys(t/160*Math.PI*2)}));function zu({x:i,y:t}){let e=jp[0],n=1/0;for(let s of jp){let r=Math.hypot(s.x-i,s.y-t);r<n&&(n=r,e=s)}return{turn:e.turn,off:n}}var CM=(i,t)=>Math.hypot((i-xi.x)/(xi.rx+90),(t-xi.y)/(xi.ry+80))<1,Qn={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"}};function _s({x:i,y:t}){return i>-40&&i<940&&t>-40&&t<600?"village":t>Ws?"beach":i>2040?"park":i<0?t>700?"mushroom":"maple":i>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var cn={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var nm=(i,t,e)=>i>cn.wall[0]-e&&i<cn.wall[2]+e&&t>cn.wall[1]-e&&t<cn.wall[3]+e;function ti(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Oc=(()=>{let i=ti(77),t=[];for(let n=Wr.top+40;n<Wr.bottom-20;n+=86)for(let s=Wr.left+40;s<Wr.right-20;s+=90){let r=Math.round(s+(i()-.5)*52),o=Math.round(n+(i()-.5)*50),a=i(),l=.85+i()*.4,c=i()*6.28,u=_s({x:r,y:o}),{tree:d}=Qn[u];r>-70&&r<970&&o>-70&&o<630||u==="farm"&&(o<1150||a>.4)||a>(u==="savanna"?.42:.8)||gs(r,o)<52||Fu(Xe,{x:r,y:o})<1.3||Math.abs(r-Di.x)<190&&o>Di.y-110||nm(r,o,50)||Object.values(Qn).some(h=>h.r&&Math.hypot(r-h.x,o-h.y)<h.r+20)||t.push({x:r,y:o,size:l,turn:c,kind:d??"leafy"})}let e=ti(78);for(let n=Ne.top+40;n<Ws-20;n+=88)for(let s=Wr.right+20;s<Ne.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),o=Math.round(n+(e()-.5)*46),a=e(),l=.8+e()*.35,c=e()*6.28,u=o<-330||r>3270||r<2110;a>(u?.7:.3)||gs(r,o,60)<52||CM(r,o)||o>Ws-40||em.some(([d,h,f,p])=>r>d-46&&r<f+46&&o>h-46&&o<p+70)||t.push({x:r,y:o,size:l,turn:c,kind:"leafy"})}for(let n=Ne.left+60;n<Ne.right-60;n+=135){let s=Math.round(n+(e()-.5)*90),r=Math.round(1475+e()*150),o=.85+e()*.35,a=e()*6.28;e()>.72||gs(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:o,turn:a,kind:"palm"})}return t})(),Uc=80,Nc=new Map,PM=13;for(let i of Oc){let t=Math.floor(i.x/Uc)+","+Math.floor(i.y/Uc);Nc.has(t)||Nc.set(t,[]),Nc.get(t).push(i)}function IM(i,t){let e=PM+Ue,n=Math.floor(i/Uc),s=Math.floor(t/Uc);for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)for(let a of Nc.get(n+r+","+(s+o))??[])if(Math.hypot(i-a.x,t-a.y)<e)return!0;return!1}var Dc=(i,t)=>Math.abs(i-t)<MM-Ue/2;function LM(i,t){let e=Lc,n=900-Lc,s=Lc,r=560-Lc;return i<e-Ue||i>n+Ue||t<s-Ue||t>r+Ue?!1:Math.abs(i-e)<Ue?!Dc(t,Rn.left):Math.abs(i-n)<Ue?!Dc(t,Rn.right):Math.abs(t-s)<Ue?!Dc(i,Rn.top):Math.abs(t-r)<Ue?!Dc(i,Rn.bottom):!1}function im(i,t){if(i<Ne.left+Ue||i>Ne.right-Ue||t<Ne.top+Ue||t>Ne.bottom-Ue||LM(i,t))return!1;if(i>Wr.right){for(let[e,n,s,r]of em)if(i>e-Ue&&i<s+Ue&&t>n-Ue&&t<r+Ue)return!1}for(let e of vM)if(((i-e.x)/(e.rx+Ue))**2+((t-e.y)/(e.ry+Ue))**2<1)return!1;return i<0||i>900||t<0||t>560?!IM(i,t)&&!(Math.abs(i-Di.x)<66+Ue&&Math.abs(t-Di.y)<46+Ue)&&!nm(i,t,Ue):Math.abs(i-We.x)<55+Ue&&t>We.y-55-Ue&&t<We.y+36+Ue||xs.some(([e,n])=>Math.hypot(i-e,t-n)<24+Ue)?!1:!Object.values(pn).some(e=>Math.hypot(i-e.x,t-e.y)<43+Ue)}var sm={swim:.62,bike:1.8,boat:1.45};var Ln={x:174,y:444};var Bc={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:!0},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:!0},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:!0},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:!0},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:!0},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:!0},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18}};var ku;function rm(i="/models.bin"){return ku??=fetch(i).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(DM).catch(t=>{throw ku=void 0,t}),ku}function DM(i){let t=new DataView(i).getUint32(4,!0),{unit:e,meshes:n,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),r=Math.ceil((8+t)/4)*4,o={};for(let a of n){let l=new Re,c=new Int16Array(i,r+a.p,a.v*3);if(l.setAttribute("position",new Oe(Float32Array.from(c,u=>u/e),3)),l.setAttribute("normal",new Oe(new Int8Array(i,r+a.n,a.v*3),3,!0)),l.setIndex(new Oe(new Uint16Array(i,r+a.x,a.i),1)),a.j!==void 0&&(l.setAttribute("skinIndex",new Oe(new Uint8Array(i,r+a.j,a.v*4),4)),l.setAttribute("skinWeight",new Oe(new Uint8Array(i,r+a.w,a.v*4),4,!0))),a.c!==void 0){let u=new Uint8Array(i,r+a.c,a.v*3);l.setAttribute("color",new Oe(Float32Array.from(u,d=>d<10?d/255/12.92:((d/255+.055)/1.055)**2.4),3))}o[a.name]=l}return{...s,geometry:o}}var qs;function NM(){if(qs)return qs;let i=64,t=new Uint8Array(i*4),e=(n,s,r)=>{let o=Math.min(1,Math.max(0,(r-n)/(s-n)));return o*o*(3-2*o)};for(let n=0;n<i;n++){let s=n/(i-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),n*4,n*4+4)}return qs=new fi(t,i,1),qs.minFilter=qs.magFilter=Qe,qs.needsUpdate=!0,qs}var ra=i=>Number(i).toFixed(4),Hu=i=>"vec3("+i.map(ra).join(",")+")",Gu=i=>Hu(new Gt(i).toArray());function Qt({color:i="#ffffff",vertexColors:t=!1,paint:e="",rim:n=.22,sway:s=0,key:r="",...o}={}){let a=new cs({color:i,vertexColors:t,gradientMap:NM(),...o});return a.onBeforeCompile=l=>{l.uniforms.uTime=Ms,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${ra(s)};
        transformed.z += cos(bend * .8) * lift * ${ra(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${ra(n)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>[e,n,s,r].join("|"),a}var Ms={value:0};function om(i){return`diffuseColor.rgb = ${Gu(i.coat)};`+i.paint.map(([t,e,n,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Gu(n)}, blob(${r?"p":"m"}, ${Hu(t)}, ${Hu(e)}, ${ra(s)}));`).join(`
`)}var Ke=(i,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Gu(i)}, ${t});`,am={vest:Ke("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Ke("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+Ke("#4f8f45","smoothstep(.1,.5,s)")+Ke("#ff7d7a","smoothstep(.5,.485,p.y)")+Ke("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:Ke("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+Ke("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Ke("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:Ke("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+Ke("#3f6fb5","smoothstep(.76,.78,p.y)")+Ke("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:Ke("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+Ke("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+Ke("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:Ke("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+Ke("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+Ke("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+Ke("#e9fbff","smoothstep(.12,.07,wave)")+Ke("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+Ke("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+Ke("#6b4226","smoothstep(.36,.31,d)")+Ke("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);"};function Ys(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=lm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][h]);let p=lm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function lm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let y=u.getComponent(h,p);a.setComponent(h+d,p,y)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var UM=new Float64Array(1),kS=new Int32Array(UM.buffer);var Jt=(i,t,e,n,s=1,r=1,o=1,a=14)=>new ue(i,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,n),Ui=(i,t,e,n=0,s=0,r=0,o=18)=>new be(i,t,e,o).translate(n,s,r),yi=(i,t,e=0,n=0,s=0,r=18)=>new Le(i,t,r).translate(e,n,s),Zs=(i,t,e=0,n=0,s=0)=>new me(i,t,8,28).rotateX(Math.PI/2).translate(e,n,s),Ni=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),Vu=(i,t=.03)=>{let e=new Tn;e.moveTo(...i[0]);for(let n of i.slice(1))n.length===2?e.lineTo(...n):e.quadraticCurveTo(...n);return new pi(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-t/2)},hm=(i,t,e,n,s=0)=>Vu([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(i,i,i).rotateY(s).translate(t,e,n),oa=(i,t=1.32)=>[1,-1].map(e=>[new on(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),i]),Wu={beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(i,t)=>{i.rotation.z=Math.sin(t*3.1)*.07,i.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(i,t)=>{i.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(i=>[[Jt(.075,i*.24,.37,.19,1,1,.6),"#ffffff"],[Jt(.045,i*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new me(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[Ui(.32,.29,.17,0,.07,0,24),"#ffc93c"],[Zs(.3,.035,0,0,0),"#ffe07a"],...Ni(6,i=>[yi(.085,.22,Math.sin(i)*.28,.24,Math.cos(i)*.28,8),"#ffc93c"]),...Ni(6,(i,t)=>[Jt(.042,Math.sin(i)*.28,.36,Math.cos(i)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...Ni(6,(i,t)=>[Jt(.04,Math.sin(i+.52)*.32,.06,Math.cos(i+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[Ui(.56,.58,.045,0,0,0,28),"#5a4bb0"],[yi(.36,.5,0,.25,0,20),"#6c5bd0"],[yi(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[Zs(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([i,t,e])=>[new Jn(.05).translate(i,t,e),"#ffe27a"]),[Jt(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[yi(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((i,t)=>[Zs(.23-t*.062,.024,0,i,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...Ni(7,(i,t)=>[Jt(.055,Math.cos(i)*.05,.57+t%3*.035,Math.sin(i)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[Ui(.3,.29,.24,0,.1,0,22),"#ffffff"],...Ni(6,i=>[Jt(.2,Math.sin(i)*.2,.32,Math.cos(i)*.2),"#fdfbf5"]),[Jt(.23,0,.42,0),"#ffffff"],[Zs(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[Ui(.66,.7,.035,0,0,0,30),"#f2d58a"],[new me(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new ue(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[Zs(.372,.045,0,.06,0),"#ff6f8f"],[Jt(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...Ni(5,i=>[Jt(.05,.33+Math.cos(i)*.07,.16+Math.sin(i)*.07,.2,1,1,.6,7),"#fff6e8"]),[Jt(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([i,[t,e,n,s=t]])=>["plush"+i,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,o)=>{r.rotation.z=.06+Math.sin(o*2.6)*.05},pieces:()=>[...i==="lion"?Ni(10,r=>[Jt(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[Jt(.23,0,.16,0,1,.92,.95),t],[Jt(.15,0,.15,.12,1,1,.7),e],[Jt(.22,0,.5,.02),t],[Jt(.1,0,.44,.18,1.15,.8,.8,10),i==="pig"?"#ff8fab":e],[Jt(.03,0,.47,.26,1.3,.9,1,7),i==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[Jt(.075,r*.16,.5+n*.5+.14,0,1,i==="bunny"?2.6:i==="koala"?1.3:1,.6,9),s],[Jt(i==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[Jt(.012,r*.08,.555,i==="panda"?.222:.206,1,1,1,5),"#ffffff"],[Jt(.085,r*.23,.2,.08,1,1,1,9),s],[Jt(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...Ni(6,(i,t)=>[new ue(.4,6,9,i,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new be(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[Ui(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[Jt(.045,0,0,0,1,1,1,8),"#ff6b5e"],[Jt(.17,.17,0,0,1,.1,.32),"#ffd54a"],[Jt(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(i,t,e)=>{i.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let i=[[Zs(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let o=r/5*Math.PI*2;i.push([Jt(.05,n+Math.cos(o)*.055*Math.cos(e),.04+Math.sin(o)*.055,s-Math.cos(o)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}i.push([Jt(.036,n*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return i}}},zc=(i,t,e,n=.05)=>new be(t,e,n,22).rotateX(Math.PI/2).scale(1,.88,1).rotateY(i*.34).translate(i*.24,1.27,.615),Xu={shades:()=>[[zc(1,.165,.145),"#2d2b38"],[zc(-1,.165,.145),"#2d2b38"],...oa("#2d2b38"),[new on(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(i=>[Jt(.045,i*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[zc(1,.18,.15),"#ff8f3a"],[zc(-1,.18,.15),"#ff8f3a"],...[1,-1].map(i=>[new me(.17,.028,7,24).scale(1,.88,1).rotateY(i*.34).translate(i*.24,1.27,.63),"#fff6e8"]),...oa("#fff6e8"),[new on(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(i=>[Jt(.045,i*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(i=>[[new me(.15,.034,9,24).rotateY(i*.3).translate(i*.24,1.28,.61),"#6cb84e"],[Jt(.14,i*.24,1.28,.56,1,1,.62),"#ffffff"],[Jt(.065,i*.2,1.25,.645,1,1,.4),"#33303a"],[Jt(.02,i*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...oa("#6cb84e"),[new on(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(i=>[[hm(.175,i*.25,1.28,.62,i*.32),"#ff4d7a"],[Jt(.035,i*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...oa("#ff8fae"),[new on(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[Jt(.12,0,1.165,.69),"#ff3b3b"],[Jt(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(i=>Ni(5,(t,e)=>[Jt(.13,i*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(i=>[[Jt(.1,i*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[Jt(.075,i*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[Jt(.045,i*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[Jt(.03,i*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new be(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[Jt(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new me(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new me(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new be(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[Jt(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[Ui(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[Jt(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new on(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...oa("#3b3a46",1.3)]},cm=(i,t,e,n)=>[[Vu(t.map(s=>s.map((r,o)=>o%2?r:r*i))),e],...n],qu={angel:{at:[0,.74,-.36],moving:[1,-1].map(i=>({at:[i*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>Ni(4,(e,n)=>[Jt(.1+(3-t)*.018,i*(.12+n*.13),.16+n*.07-t*.13-n*t*.035,-.01*t,1.5,.62,.35,9),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=i*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(i=>({at:[i*.04,0,0],pieces:()=>[...cm(i,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...cm(i,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[Jt(.1,i*.5,.4,0,1,1,.4,10),"#fff0a6"],[Jt(.055,i*.66,.27,0,1,1,.6,8),"#ffffff"],[Jt(.07,i*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=i*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[Jt(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new me(.41,.05,9,30).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([i,t,e])=>[Jt(e,i,t,-.2+(i*i+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new me(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[Jt(.2,0,.3,.55),"#ffd54a"],[yi(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(i=>[[Jt(.035,i*.1,.36,.71,1,1,.7,8),"#33303a"],[Jt(.13,i*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[yi(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[Jt(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[Jt(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[Jt(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[yi(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[Ui(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[Vu([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[hm(.1,0,-.36,-.03),"#ffd94a"]],move:(i,t,e)=>{i.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(i=>[[Ui(.12,.12,.4,i*.15,0,0,16),"#eef1f6"],[yi(.12,.18,i*.15,.29,0,16),"#ff5d4d"],[Ui(.07,.1,.09,i*.15,-.24,0,12),"#7d8495"],[Zs(.122,.018,i*.15,.08,0),"#5fb3f0"],[Jt(.04,i*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new tn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(i=>({at:[i*.15,-.3,0],pieces:()=>[[yi(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[yi(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,n)=>{t.scale.set(1,.35+n*.9+Math.sin(e*40+i)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([i,t,e,n])=>({at:[0,0,0],pieces:()=>[[Jt(.19,i,t,-.12,1,1.18,1,14),e],[yi(.04,.05,i,t-.24,-.12,7),e],[Jt(.045,i-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[Ui(.007,.007,Math.hypot(i,t-.25),0,Math.hypot(i,t-.25)/2,0,4).rotateZ(-Math.atan2(i,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,o)=>{s.rotation.z=Math.sin(r*1.4+n)*.07,s.rotation.x=-o*.3+Math.cos(r*1.1+n)*.05}}))}};var Yu=new Map,aa=(i,t)=>(Yu.has(i)||Yu.set(i,t()),Yu.get(i)),Zu=()=>aa("plain",()=>Qt({vertexColors:!0,rim:.2})),FM=()=>aa("face",()=>new ke({vertexColors:!0})),kc=new Map;function Xr(i,t){if(kc.has(i))return kc.get(i);let e=t().map(([n,s])=>{let r=n.index?n.toNonIndexed():n,o=new Gt(s).toArray(),a=new Float32Array(r.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set(o,l);return r.setAttribute("color",new Oe(a,3)),r.deleteAttribute("uv"),r});return kc.set(i,Ys(e)),kc.get(i)}var $u=(i,t,e,n,s=1,r=1,o=1,a=14)=>new ue(i,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,n);function OM(i){return Xr("scarf-"+i.scarf+!!i.bell,()=>{let t=new me(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(i.bell)return[[t.scale(1,.8,1).translate(0,.16,0),i.scarf],[$u(.085,0,.77,.33),"#ffce45"],[$u(.02,0,.745,.41),"#8a5a2b"]];let e=n=>new Le(.095,.2,10).scale(1,1,.5).rotateZ(n*.45).translate(n*.075,.7,.33);return[[t,i.scarf],[$u(.07,0,.81,.32),i.scarf],[e(1),i.scarf],[e(-1),i.scarf]]})}var BM={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},fm=Math.PI*2,dm=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],um=()=>Object.fromEntries(dm.map(i=>[i,[0,0,0]])),_i=class{constructor(t,e,{lite:n=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new oe,this.body=new oe,this.root.add(this.body),this.bones={};let o=[];for(let[a,l]of Object.entries(t.bones)){let c=new Ir,u=t.bones[l.parent];c.position.fromArray(l.at.map((d,h)=>d-(u?.at[h]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[a]=c,o.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new Eo(o),this.coat=aa("coat-"+this.animal,()=>Qt({paint:om(r),rim:.3})),this.skin=this.wear(this.animal+(n?"-lite":""),this.coat),this.scarf=this.pin("chest",OM(r),Zu()),this.faces={};for(let a of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+a],FM());l.visible=a==="calm",l.castShadow=!1,this.faces[a]=l}this.hand=new oe,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=um(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let n=new So(this.library.geometry[t],e);return n.bind(this.skeleton,new Xt),n.frustumCulled=!1,n.castShadow=!0,this.body.add(n),n}pin(t,e,n){let s=new Et(e,n);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=["hat","eyes","top","pants","back"].map(n=>t[n]??"").join();if(e!==this.outfitKey){this.outfitKey=e;for(let n of Object.values(this.garments))n.removeFromParent();this.garments={},this.moving=[];for(let n of["top","pants"]){let s=t[n];Bc[s]&&(this.garments[n]=this.wear(this.animal+"-"+n,aa("cloth-"+s,()=>Qt({color:Bc[s].color,paint:am[s],rim:.18}))))}Wu[t.hat]&&(this.garments.hat=this.attach("head","hat-"+t.hat,Wu[t.hat])),qu[t.back]&&(this.garments.back=this.attach("chest","back-"+t.back,qu[t.back])),Xu[t.eyes]&&(this.garments.eyes=this.pin("head",Xr("eyes-"+t.eyes,Xu[t.eyes]),Zu()))}}attach(t,e,{prop:n,pieces:s,at:r,turn:o=[0,0,0],size:a=1,move:l,moving:c=[]}){let u=new oe;u.position.fromArray(r).sub(new L(...this.library.bones[t].at)),u.rotation.set(...o),u.scale.setScalar(a);let d=(h,f=[0,0,0])=>{let p=new Et(h,Zu());return p.position.fromArray(f),p.castShadow=!0,u.add(p),p};return n&&d(this.library.geometry["prop-"+n]),s&&d(Xr(e,s)),c.forEach((h,f)=>{let p=d(Xr(e+f,h.pieces),h.at);this.moving.push(y=>h.move(p,y,this.pace))}),l&&this.moving.push(h=>l(u,h,this.pace)),this.bones[t].add(u),u}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,n]of Object.entries(this.faces))n.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh){let n=e.userData.solid??=e.material;e.material=t?n:aa(n.uuid+"-faded",()=>{let s=Qt({color:"#ffffff"});return s.copy(n),s.onBeforeCompile=n.onBeforeCompile,s.customProgramCacheKey=n.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,n={}){let r={target:um(),lift:0,squash:1,lean:0,spin:0,mood:n.mood,rate:20},o=n.speed??0;this.pace=(this.pace??0)+(o-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let a=BM[this.animal];this.phase=(this.phase+t*a.rate*(.45+.55*o)*(o>.02?1:0))%(fm*8),o>.02?this.walk(r,a,o):this.idle(r,e,n.kind?0:1),n.kind&&zM[n.kind]?.(r,n.time??e,this,n),this.settle(r,t,e)}walk({target:t},e,n){let s=Math.sin(this.phase),r=arguments[0],o=.35+.65*n;if(e.hop){let a=Math.max(0,s);r.lift=a*e.bounce*o,r.squash=1+a*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*o,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*o,t.legR[0]=-s*e.leg*o,t.armL[0]=-s*.75*o,t.armR[0]=s*.75*o,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*o,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*o,t.hips[1]=s*.12*o,t.hips[0]=.09*n;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,n){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!n)return;let o=r%9,a=Math.sin(Math.min(1,Math.max(0,(o-5.4)/2.4))*Math.PI);if(o<5.4||o>7.8)return;let l=Math.min(1,a*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,n){let s=1-Math.exp(-e*t.rate);for(let h of dm){let f=this.pose[h],p=t.target[h];for(let y=0;y<3;y++)f[y]+=(p[y]-f[y])*s;this.bones[h].rotation.set(...f)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let o=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=o,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let a=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(a,this.squash,a);let l=this.spring,c=Math.min(e,.033);if(c>0){let h=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-h*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-o/c*7)*c,l.tail+=l.tailV*c}let u=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=u,this.bones.earR.rotation.x+=u,this.bones.earL.rotation.z-=u*.3,this.bones.earR.rotation.z+=u*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=u*.6;let d=(n+this.seed*977)%4300;this.mood(t.mood??(d<120||d>260&&d<350?"sleepy":"calm"))}dispose(){this.hold(null),this.root.removeFromParent(),this.skeleton.dispose()}},Ju=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},zM={wave({target:i},t){i.armR=[-.55,0,1.45+Math.sin(t/75)*.4],i.head[2]=-.14,arguments[0].mood??="happy"},sit(i,t){let{target:e}=i;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,i.lift=-.14},ride(i,t,e,n){let{target:s}=i,r=n.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,i.lift=0,i.rate=30,n.quick&&(i.mood??="happy")},whee(i,t,e,n){let{target:s}=i,r=n.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],n.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,i.mood??=r?"happy":void 0,i.lift=-.1},aim(i,t,e,n){let{target:s}=i,r=n.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,i.rate=24},row(i,t,e,n){let{target:s}=i,r=Math.sin(n.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,i.rate=18},perch(i,t){let{target:e}=i;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,i.lift=Math.abs(Math.sin(t/210))*.02,i.mood??="happy"},swim(i,t,e,n){let{target:s}=i,r=t/(n.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=n.quick?.5:.08,s.head[0]=n.quick?-.5:-.06,i.lift=Math.sin(t/480)*.05,i.rate=14},fish(i,t){let{target:e}=i,n=Math.min(1,t/520),s=n<1?Math.sin(n*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.hips[0]=.5*e,i.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],i.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],i.target.head[0]=-.1*e,i.squash=1-.1*e,i.mood="happy"},pour(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.armR=[-1.5+e*.2,0,.1],i.target.armL[2]=-.3,i.target.hips[0]=.16*e,i.mood="happy"},carry({target:i}){i.armR=[-1.15,0,.1]},haul({target:i}){i.armR[2]=.15,i.hips[2]+=-.07},hug(i,t){let{target:e}=i;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,i.mood??="love",i.squash=1+Math.sin(t/170)*.035},bonk(i,t,e,n){let s=n.depth??0;i.target.armR=[-2.75+s*1.7,0,.1],i.target.armL=[-1.1,0,.2],i.target.hips[0]=-.12+s*.3,i.mood??="happy",i.rate=34},bonked(i,t,e,n){let s=n.depth??0;i.squash=1-s*.24,i.target.armL[2]=-.9*s,i.target.armR[2]=.9*s,i.target.head[0]=.3*s,i.mood="dizzy",i.rate=34},toss(i,t){let e=t/420,n=Math.sin(Math.min(1,e)*Math.PI);i.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],i.target.hips[1]=.35-Math.min(1,e)*.6,i.lift=n*.06,i.rate=30},splat(i,t){let e=Math.max(0,1-t/900);i.target.head[2]=Math.sin(t/55)*.26*e,i.target.armL[2]=-.8*e,i.target.armR[2]=.8*e,i.squash=1-e*.12,i.mood="dizzy",i.rate=30},smitten(i,t){let e=Math.max(0,1-t/1250);i.lift=Math.abs(Math.sin(t/130))*.24*e,i.target.armL=[-.4*e,0,-1.4*e],i.target.armR=[-.4*e,0,1.4*e],i.mood="love"},squat(i,t){let e=Ju(t/180)*(1-Ju((t-1060)/180));i.target.legL=[-1*e,0,-.4*e],i.target.legR=[-1*e,0,.4*e],i.target.hips[0]=.3*e,i.target.armL[0]=i.target.armR[0]=-.9*e,i.target.head[2]=Math.sin(t/38)*.06*e,i.lift=-.13*e,i.squash=1-.1*e,i.mood=t<1e3?"sleepy":"happy"},cheer(i,t,e){let n=Math.abs(Math.sin(t/190));i.lift=n*.42,i.squash=1+n*.08-(n<.2?.12:0),i.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],i.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],i.target.legL[2]=-.25*n,i.target.legR[2]=.25*n,i.spin=Ju(t%2280/900)*fm,i.mood="happy",i.rate=30},hold(i,t){i.target.armL=[-1.25,0,.35],i.target.armR=[-1.25,0,-.35],i.target.head[0]=.12+Math.sin(t/900)*.04},write(i,t){i.target.armL=[-1.1,0,.3],i.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],i.target.head[0]=.28},deal(i,t){i.target.armL=[-1.2,0,.3],i.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],i.rate=30},slam(i,t){let e=Math.min(1,t/650),n=Math.sin(Math.min(1,e/.55)*Math.PI);i.target.armR=[e<.4?-2.9:-1.1,0,-.1],i.lift=n*.3,i.squash=e>.5&&e<.72?.86:1,i.target.hips[0]=e>.4?.22:-.1,i.mood="happy",i.rate=30},draw(i,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);i.target.armR=[-.9-e*.7,0,-.2],i.target.hips[0]=e*.2},shake(i,t){i.target.armL=[-1.7,0,.5],i.target.armR=[-1.7,0,-.5],i.target.armL[0]+=Math.sin(t/48)*.35,i.target.armR[0]+=Math.sin(t/48)*.35,i.target.hips[2]=Math.sin(t/96)*.1,i.mood="happy",i.rate=34},think({target:i},t){i.armR=[-2.05,0,-.7],i.head[2]=.13+Math.sin(t/600)*.04,i.head[0]=.06}};var la=new L;function ni(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;la.copy(t),la[n]=0,la.normalize();let c=.5*o/(o+a),u=1-la.angleTo(i)/l;return Math.sign(la[e])===1?u*c:a/(o+a)+c+c*(1-u)}var qr=class i extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new L,m=.5/o;for(let g=0,_=0;g<d.length;g+=3,_+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),f[_+0]=ni(y,c,"z","y",r,n),f[_+1]=1-ni(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[_+0]=1-ni(y,c,"z","y",r,n),f[_+1]=1-ni(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[_+0]=1-ni(y,c,"x","z",r,t),f[_+1]=ni(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[_+0]=1-ni(y,c,"x","z",r,t),f[_+1]=1-ni(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[_+0]=1-ni(y,c,"x","y",r,t),f[_+1]=1-ni(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[_+0]=ni(y,c,"x","y",r,t),f[_+1]=1-ni(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var de=40,Mt=i=>(i-900/2)/de,bt=i=>(i-560/2)/de,Qi=i=>i*de+900/2,ts=i=>i*de+560/2,ca=.66,pm=.4;function Hc(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ha(i,t,e){let n=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:i.x+Math.cos(n)*58,y:i.y+Math.sin(n)*54,heading:Math.atan2(-Math.cos(n),-Math.sin(n))}}var Fi={width:40,depth:30},Gc=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function kM(i,t){i.beginPath(),i.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[n,s]=t[e],[r,o]=t[e+1];i.quadraticCurveTo(n,s,e===t.length-2?r:(n+r)/2,e===t.length-2?o:(s+o)/2)}t.length===2&&i.lineTo(...t[1])}function mm(i=1){let t=document.createElement("canvas");t.width=2048*i,t.height=1536*i;let e=t.getContext("2d"),n=t.width/(Fi.width*de);e.scale(n,n),e.translate(-Qi(-Fi.width/2),-ts(-Fi.depth/2));let s=Qi(-Fi.width/2),r=ts(-Fi.depth/2),o=Fi.width*de,a=Fi.depth*de,l=Hc(11);e.fillStyle="#a5d46a",e.fillRect(s,r,o,a);for(let h=0;h<520;h++){let f=s+l()*o,p=r+l()*a,y=24+l()*80,m=e.createRadialGradient(f,p,0,f,p,y),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(f-y,p-y,y*2,y*2)}e.lineCap=e.lineJoin="round";for(let h=0;h<6200;h++){let f=s+l()*o,p=r+l()*a,y=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(f,p-y*.6,f+(l()-.5)*4,p-y),e.stroke()}for(let[h,f]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=h,e.lineWidth=f;for(let p of Gc)kM(e,p),e.stroke()}let c=[...Object.values(pn).map(({x:h,y:f})=>[h,f,88]),[We.x,We.doorY+8,34],[Ln.x,Ln.y+10,62]];for(let[h,f,p]of c)for(let[y,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(h,f,p+y,(p+y)*.92,0,0,Math.PI*2),e.fill();for(let h=0;h<700;h++){let f=Gc[Math.floor(l()*Gc.length)],p=Math.floor(l()*(f.length-1)),y=l(),m=f[p][0]+(f[p+1][0]-f[p][0])*y+(l()-.5)*34,g=f[p][1]+(f[p+1][1]-f[p][1])*y+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[h,f]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=f,e.beginPath(),e.ellipse(Be.x,Be.y,Be.rx+h,Be.ry+h,0,0,Math.PI*2),e.fill();let u=(h,f,p,y,m=.3)=>{e.save(),e.translate(h+p*.28,f-y*.3),e.scale(p,y);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[h,f]of xs)u(h,f,58,48,.36);for(let h of Object.values(pn))u(h.x,h.y,62,56,.34);u(We.x,We.y,94,74,.4),u(Ln.x,Ln.y-12,70,40,.36);for(let h=0;h<420;h++){let[f,p]=xs[Math.floor(l()*xs.length)],y=f+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(y,m,2.6,1.6,l()*3,0,7),e.fill()}let d=new Hn(t);return d.colorSpace=Ye,d.anisotropy=4,d}function Ku(i,t){return Math.hypot((i-Be.x)/(Be.rx+26),(t-Be.y)/(Be.ry+26))<1||Object.values(pn).some(e=>Math.hypot(e.x-i,e.y-t)<94)||Math.abs(i-We.x)<72&&Math.abs(t-We.y)<78||Math.hypot(i-Ln.x,t-Ln.y)<72?!1:!Gc.some(e=>e.some((n,s)=>{if(!s)return!1;let r=e[s-1],o=n[0]-r[0],a=n[1]-r[1],l=Math.min(1,Math.max(0,((i-r[0])*o+(t-r[1])*a)/(o*o+a*a)));return Math.hypot(i-r[0]-o*l,t-r[1]-a*l)<38}))}var St=(i,t,e,n=0,s=0,r=0,o=.05,a=2)=>new qr(i,t,e,a,Math.min(o,i/2.01,t/2.01,e/2.01)).translate(n,s,r),xt=(i,t,e,n=0,s=0,r=0,o=20)=>new be(i,t,e,o).translate(n,s,r),Ft=(i,t=0,e=0,n=0,s=12)=>new ue(i,s,Math.ceil(s*.7)).translate(t,e,n);function Dt(i){return Ys(i.map(([t,e])=>{let n=t.index?t.toNonIndexed():t,s=new Gt(e).toArray(),r=new Float32Array(n.attributes.position.count*3);for(let o=0;o<r.length;o+=3)r.set(s,o);return n.setAttribute("color",new Oe(r,3)),n.deleteAttribute("uv"),n}))}var Vc={point:{value:new ve(0,0,0,0)}};function Xn(i){let t=i.onBeforeCompile;i.onBeforeCompile=n=>{t(n),n.uniforms.uFocus=Vc.point,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=i.customProgramCacheKey;return i.customProgramCacheKey=()=>e()+"|see",i}function ii(i,t,e){let n=new Ie(i,t,e.length),s=new Xt,r=new De,o=new L(0,1,0);return e.forEach(({x:a,y:l=0,z:c,turn:u=0,size:d=1,tall:h=d,color:f},p)=>{n.setMatrixAt(p,s.compose(new L(a,l,c),r.setFromAxisAngle(o,u),new L(d,h,d))),f&&n.setColorAt(p,new Gt(f))}),n.computeBoundingSphere(),n}function ju(i){let t=new Pn({uniforms:{uTime:Ms},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(i.rx/de).toFixed(3)}, ${(i.ry/de).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new di(1,56).rotateX(-Math.PI/2).scale(i.rx/de,1,i.ry/de),n=new Et(e,t);return n.position.set(Mt(i.x),.035,bt(i.y)),n}function $s(i,{width:t=256,height:e=72,ink:n="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,t,e),a.fillStyle=n,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(i,t/2,e/2+2,t-12);let l=new Hn(o);return l.colorSpace=Ye,new ke({map:l})}function HM(i){let t=pn[i].color,e=new Gt(t),n="#"+e.clone().lerp(new Gt("#ffffff"),.3).getHexString(),s=[[xt(.98,1,.1,0,.6,0,36),"#c98f5b"],[xt(.88,.88,.03,0,.66,0,36),t],[xt(.68,.68,.012,0,.68,0,36),n],[xt(.64,.64,.014,0,.681,0,36),t],[xt(.12,.17,.56,0,.3,0),"#a87148"],[xt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(i==="baucua"&&s.push([xt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new ue(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[Ft(.05,0,r+.28,0),"#f3c45b"]),i==="loto"&&(s.push([St(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[St(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[xt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((o,a)=>s.push([Ft(.065,Math.cos(a*1.26)*.085,r+.22,-.15+Math.sin(a*1.26)*.085,10),o]))),i==="blackjack"||i==="tienlen"){s.push([St(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[St(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let o=0;o<4;o++)s.push([St(.2,.01,.28).rotateY((o-1.5)*-.3).translate(.05+o*.16,r+.012+o*.008,.06+Math.abs(o-1.5)*.05),o%2?"#fffdf5":"#fff5dd"])}return Dt(s)}var GM=i=>Dt([[xt(.25,.22,.08,0,.26,0),"#b77d50"],[new ue(.24,16,8).scale(1,.28,1).translate(0,.31,0),i],...[0,1,2].map(t=>[xt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function VM(i,t,e,n,s,r){let o=new Tn([new gt(-i/2,0),new gt(i/2,0),new gt(0,t)]);return new pi(o,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(n,s,r-(e-.16)/2)}function WM(i){let t=new oe,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let u=0;u<6;u++){let d=(l+.5)/5;e.push([St(.38,.07,.34,0,0,0,.035).rotateZ(-c*.72).translate(c*(1.42-d*1.32),1.32+d*1.18,-.86+(u+.5)*.32+l%2*.06),(l+u)%3?"#f07f97":"#f79bae"])}let n=new Et(Dt([[St(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[St(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[VM(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[St(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[St(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[St(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[St(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[St(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[Ft(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[St(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[St(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,u)=>[[Ft(.085,l+c,.61,.9,8),u%2?"#ffd35e":"#ff9ab5"],[Ft(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[St(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),Qt({vertexColors:!0})),s=new ke({color:"#9fd8e0"}),r=new Et(Dt([-.76,.76].map(l=>[St(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),o=new Et(Dt([-.76,.76].flatMap(l=>[[St(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[St(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),Qt({vertexColors:!0})),a=new Et(i.geometry["prop-heart"],Qt({vertexColors:!0,rim:.4}));return a.scale.setScalar(1.35),a.position.set(0,1.5,.92),t.add(n,r,o,a),t.position.set(Mt(We.x),0,bt(We.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:a}}function XM(i){let t=new oe,e=[];for(let a=0;a<8;a++){let l=-1.05+a*.3,c=a%2?"#fff6e2":"#ef7a63";e.push([St(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[Ft(.15,l,2.11,.62,10),c])}let n=i.geometry["prop-fish"],s=new Et(Dt([[St(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[St(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(a=>[St(.46,.5,.05,a,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(a=>[[xt(.05,.055,2.32,a,1.16,.55,9),"#96633f"],[xt(.05,.055,2.5,a,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(a=>[St(.7,.16,.46,a,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(a=>[St(.6,.05,.36,a,.95,.32,.02),"#eefaff"])]),Qt({vertexColors:!0}));t.add(s);let r=Qt({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([a,l],c)=>{let u=new Et(n,r);u.position.set(a,.98,l),u.rotation.set(0,1.2+c,Math.PI/2-.2),u.scale.setScalar(.8),t.add(u)});let o=new Et(new en(1.15,.32),$s("QU\u1EA6Y H\xC0NG"));return o.position.set(0,.42,.655),t.add(o),t.position.set(Mt(Ln.x),0,bt(Ln.y)-.55),t}function qM(i){return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},i}function gm(i,{detail:t=1}={}){let e=new oe,n=Hc(5),s=new Et(new en(Fi.width,Fi.depth).rotateX(-Math.PI/2),qM(new Vn({map:mm(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=Qt({vertexColors:!0}),o=Xn(Qt({vertexColors:!0,sway:.022,rim:.34})),a=Xn(Qt({vertexColors:!0})),l=t<1?new Proxy(i.geometry,{get:(C,F)=>C[F+"-far"]??C[F]}):i.geometry,c=xs.map(([C,F],X)=>({x:Mt(C),z:bt(F),turn:n()*6,size:(F>380?.62:.78)+n()*.12,pink:X%3!==1}));e.add(ii(l["prop-trunk"],a,c),ii(l["prop-sakura"],o,c.filter(C=>C.pink)),ii(l["prop-leafy"],o,c.filter(C=>!C.pink)));let u=c.filter(C=>!C.pink).flatMap(C=>Array.from({length:7},()=>{let F=n()*6.28,X=n();return{x:C.x+Math.cos(F)*C.size*(1.05-X*.3),y:C.size*(1.5+X),z:C.z+Math.sin(F)*C.size*(1.05-X*.3),size:.1}}));e.add(ii(Ft(1,0,0,0,9),Xn(Qt({color:"#ec5b4d"})),u));let d=[],h=[];for(let C=0;C<34;C++){let F=C%2?1:-1;d.push(C<22?{x:-11.6+C*1.12,z:-7.35-n()*.5,turn:n()*6,size:.8+n()*.5}:{x:F*(11.9+n()*.5),z:-6+(C-22)*1.05,turn:n()*6,size:.8+n()*.5})}for(let C=0;C<30;C++){let F=C/30*Math.PI*2;h.push({x:Mt(Be.x+Math.cos(F)*(Be.rx+7)),z:bt(Be.y+Math.sin(F)*(Be.ry+7)),turn:n()*6,size:.38+n()*.3})}let f=({x:C,z:F})=>Math.hypot(C-Mt(Rn.top),F+7)>2&&Math.hypot(C-11.5,F-bt(Rn.right))>2&&Math.hypot(C+11.5,F-bt(Rn.left))>2;e.add(ii(l["prop-bush"],o,d.filter(f)),ii(l["prop-rock"],r,h));let p=(C,F,X,ot,pt)=>new tn(C,F,X).translate(ot,pt,0),y=Dt([[xt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[Ft(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,_=(C,F,X,ot)=>{let pt=Math.max(1,Math.round((F-C)/g));for(let Pt=0;Pt<pt;Pt++){let j=C+(F-C)*Pt/pt;m.push(ot?{x:X,z:j+g,turn:ot}:{x:j,z:X})}},M=1.05;for(let[C,F]of[["top",-6.3],["bottom",6.3]]){let X=Mt(Rn[C]);_(-10.55,X-M,F,0),_(X+M,10.55,F,0)}for(let[C,F]of[["left",-10.55],["right",10.55]]){let X=bt(Rn[C]);_(-6.3,X-M,F,Math.PI/2),_(X+M,6.3,F,Math.PI/2)}e.add(ii(y,r,m));let v=Ys([-.05,0,.05].map((C,F)=>new Le(.022,.17+F%2*.07,3).translate(C,.09,F%2*.03))),T=Array.from({length:5},(C,F)=>[new ue(.052,6,3).scale(1,.45,1).translate(Math.cos(F*1.257)*.06,.2,Math.sin(F*1.257)*.06),"#ffffff"]),b=Dt([...T,[Ft(.036,0,.215,0,5),"#ffc845"],[xt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),x=[],S=[];for(;x.length<620*t;){let C=n()*960-30,F=n()*600-20;Ku(C,F)&&x.push({x:Mt(C),z:bt(F),turn:n()*6,size:.8+n()*.7,color:n()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let C=30+n()*840,F=30+n()*500;if(!Ku(C,F))continue;let X=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(n()*4)];for(let ot=0;ot<3;ot++)S.push({x:Mt(C+n()*26),z:bt(F+n()*20),turn:n()*6,size:.8+n()*.5,color:X})}e.add(ii(v,Qt({sway:.35,rim:.1}),x),ii(b,Qt({vertexColors:!0,sway:.16,rim:.1}),S));let P=ju(Be);e.add(P);let E=Dt([[new be(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[Ft(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[Ft(.045,.05,.1,0,7),"#ffe07a"]]);e.add(ii(E,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([C,F,X],ot)=>({x:Mt(Be.x+C),y:.05,z:bt(Be.y+F),size:X,turn:ot*2}))));let R=Dt([...[0,1,2].map(C=>[xt(.012,.018,.7+C*.12,(C-1)*.1,.35,C%2*.08,5),"#6fa650"]),...[0,1,2].map(C=>[new on(.04,.13,3,7).translate((C-1)*.1,.72+C*.1,C%2*.08),"#9b6a45"])]);e.add(ii(R,Qt({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([C,F],X)=>({x:Mt(Be.x+C),z:bt(Be.y+F),turn:X,size:1}))));let U=[0,1,2].map(C=>{let F=new Et(l["prop-fish"],r);return F.scale.setScalar(1.05-C*.15),e.add(F),F}),I=[];for(let[C,F]of Object.entries(pn)){let X=new Et(HM(C),r);X.position.set(Mt(F.x),0,bt(F.y)),e.add(X);for(let ot=0;ot<F.capacity;ot++){let pt=ha(F,ot,F.capacity);I.push({x:Mt(pt.x),z:bt(pt.y),color:F.color})}}e.add(ii(GM("#fff1dc"),r,I.map(({color:C,...F})=>F)));let B=WM(i);e.add(B.group,XM(i));let G=new Et(Dt([[St(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[St(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[St(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[St(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(C=>[[St(.09,.42,.46,C,.21,0,.03),"#96633f"],[St(.09,.66,.08,C,.72,-.31,.03),"#96633f"]])]),r);G.position.set(Mt(415),0,bt(80));let W=new Et(Dt([[xt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[xt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[xt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[xt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);W.position.set(Mt(448),0,bt(78));let k=new Et(new ue(.14,12,9).translate(0,2.12,0),new ke({color:"#ffe9a3"}));return k.position.copy(W.position),e.add(G,W,k),e.traverse(C=>{C.isMesh&&(C.matrixAutoUpdate=U.includes(C)||C===B.heart,C.updateMatrix())}),{group:e,update(C,F){U.forEach((ot,pt)=>{let Pt=C/(4200+pt*900)+pt*2.1,j=.42+pt*.16;ot.position.set(Mt(Be.x)+Math.cos(Pt)*Be.rx/de*j,-.1,bt(Be.y)+Math.sin(Pt)*Be.ry/de*j),ot.rotation.y=-Pt+Math.sin(C/160+pt)*.12});let X=F.houseActive?1.35+Math.abs(Math.sin(C/170))*.35:1.35+Math.sin(C/900)*.04;B.heart.scale.setScalar(X),B.glass.color.set(F.houseActive||F.visitors.length?"#ffd978":"#9fd8e0")}}}var Yr=1e3,Dn={left:Ne.left-Yr,top:Ne.top-Yr,width:Ne.right-Ne.left+Yr*2,height:Ne.bottom-Ne.top+Yr*2},YM=(i,t)=>jn.some(e=>Math.abs(i-e.x)<122&&Math.abs(t-e.y)<92)||Math.abs(i-Di.x)<100&&Math.abs(t-Di.y)<84,ZM=(i,t,e=1.16)=>Math.hypot((i-Xe.x)/Xe.rx,(t-Xe.y)/Xe.ry)<e,$M=(i,t)=>i>-14&&i<914&&t>-14&&t<574;function JM(i){let t=i<1?16:12,e=Math.ceil(Dn.width/t),n=Math.ceil(Dn.height/t),s=new Uint8Array(e*n*4),r=Object.fromEntries(Object.entries(Qn).map(([c,{color:u}])=>[c,new Gt(u).convertLinearToSRGB().toArray()])),o=ti(9),a=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let c=0;c<n;c++)for(let u=0;u<e;u++){let d=Dn.left+(u+.5)*t,h=Dn.top+(c+.5)*t,f=[0,0,0],p=(c*e+u)*4,y=Math.sin(h/130)*46,m=Math.sin(d/150)*46;for(let[_,M]of a)r[_s({x:d+_+y,y:h+M+m})].forEach((v,T)=>{f[T]+=v/a.length});let g=(.97+o()*.05)*255;for(let _=0;_<3;_++)s[p+_]=Math.min(255,f[_]*g);s[p+3]=Math.min(255,gs(d,h,128)*2)}let l=new fi(s,e,n);return l.magFilter=l.minFilter=Qe,l.needsUpdate=!0,l}function KM(){let i=ti(5),t=new Uint8Array(256*256*4);for(let n=0;n<t.length;n+=4)t.fill(i()*256,n,n+4);let e=new fi(t,256,256);return e.wrapS=e.wrapT=Mr,e.magFilter=e.minFilter=Qe,e.needsUpdate=!0,e}function jM(i){let t=new Vn({color:"#ffffff"}),e={value:JM(i)},n={value:KM()},s=Object.values(Qn).filter(({r:o})=>o).map(({x:o,y:a,r:l})=>`clear = max(clear, 1. - smoothstep(${(l*.5).toFixed(1)}, ${(l+24).toFixed(1)}, distance(at, vec2(${o.toFixed(1)}, ${a.toFixed(1)})) + wobble * 16.));`).join(`
`);t.onBeforeCompile=o=>{o.uniforms.uLand=e,o.uniforms.uNoise=n,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${de}. + vec2(${900/2}., ${560/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${Dn.left}., ${Dn.top}.)) / vec2(${Dn.width}., ${Dn.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float clear = 0.;
      ${s}
      grass = mix(grass, grass * 1.05 + vec3(.05, .05, .015), clear * .8);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${Xe.x}., ${Xe.y}.)) / vec2(${Xe.rx}., ${Xe.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${Ws-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${$i.base}.${$i.waves.map(([a,l])=>` + sin(at.x / ${l}.) * ${a}.`).join("")}), distance(at, vec2(${Ee.x}., ${Ee.y}.)) - ${Ee.r}.);
        float dry = smoothstep(${Ws-40}., ${Ws+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let r=new Et(new en(Dn.width/de,Dn.height/de).rotateX(-Math.PI/2).translate(Mt(Dn.left+Dn.width/2),0,bt(Dn.top+Dn.height/2)),t);return r.position.y=-.02,r.receiveShadow=!0,r}function QM(){let i=ti(31),t=[],e=Qn.beach.tree;for(let n=Ne.top-560;n<Ne.bottom+380;n+=84)for(let s=Ne.left-620;s<Ne.right+620;s+=92){if(s>Ne.left+10&&s<Ne.right-10&&n>Ne.top+10&&n<Ne.bottom-10)continue;let r={x:s+(i()-.5)*60,y:n+(i()-.5)*54,size:1+i()*.5,turn:i()*6.28},o=Qn[_s(r)].tree??"leafy";(o!==e||r.y<Zi(r.x)-90)&&t.push({...r,kind:o})}return t}var tv=()=>Dt([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([i,t,e,n],s)=>{let r=(s-2)*.035,o=[];for(let a=0;a<e;a+=.55)o.push([new be(n*.93,n,.53,7,1,a+.55<e).translate(i+r*a,a+.27,t),s%2?"#8cc65a":"#7ab84e"],[new be(n*1.12,n*1.12,.05,7,1,!0).translate(i+r*a,a+.53,t),"#c5e08a"]);for(let a=0;a<7;a++){let l=a*2.4+s,c=e*(.52+a*.075),u=.24+a%3*.07;o.push([new ue(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(i+r*c+Math.cos(l)*u,c,t+Math.sin(l)*u),a%2?"#6fb34b":"#9bd062"])}return o})),ev=()=>Dt([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([i,t,e,n],s)=>[[new be(n*.9,n,e,4,1,!0).translate(i,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let o=r*1.7+s,a=e*(.55+r*.13);return[new Jn(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-o).translate(i+Math.cos(o)*.3,a,t+Math.sin(o)*.3),r%2?"#6fb34b":"#9bd062"]})])),nv=()=>Dt([[new be(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,n)=>[new Jn(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(n/7*6.283).translate(.92,2.62,0),n%2?"#58b26a":"#6cc77a"])]),iv=8.5;function si(i,t,e,{tall:n=2.6,wide:s=1.4,far:r=!1}={}){let o=(m,g,_,M)=>{let v=new Ie(m,g,M);return v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!_,v},a=i.map(([m,g,_])=>o(m,g,_,e)),l=r?i.map(([m,g,,_])=>o(_??m,g,!1,e*3)):[],c=new Xt,u=new De,d=new L(0,1,0),h=new L,f=new L,p=new Gt,y=new kn;return{meshes:[...a,...l],refill(m){let g=0,_=0;for(let M of typeof t=="function"?t(m):t){let v=Mt(M.x),T=bt(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||T<m.z-m.deep||T>m.z+m.near)continue;y.center.set(v,n*b*.5,T),y.radius=Math.max(n*.5,s)*b+m.slack;let x=m.frustum.intersectsSphere(y),S=!r||Math.hypot(v-m.x,T-m.z)<iv;if(!(!x&&!(r&&S&&a[0].castShadow))&&!(S?g>=e:_>=e*3)){c.compose(h.set(v,0,T),u.setFromAxisAngle(d,M.turn??0),f.setScalar(b));for(let P of S?a:l)P.setMatrixAt(S?g:_,c),M.color&&P.setColorAt(g,p.set(M.color));S?g++:_++}}for(let M of a)M.count=g;for(let M of l)M.count=_;for(let M of[...a,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0))}}}function sv(){let t=Ne.left-Yr,e=Ne.right+Yr,n=$i.base-70,s=Ne.bottom+1500,r=new Pn({uniforms:{uTime:Ms,uAir:{value:new Gt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${de}. + vec2(${900/2}., ${560/2}.);
        float line = at.y - (${$i.base}.${$i.waves.map(([a,l])=>` + sin(at.x / ${l}.) * ${a}.`).join("")});
        float tide = min(line, distance(at, vec2(${Ee.x}., ${Ee.y}.)) - ${Ee.r}.);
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
      }`}),o=new Et(new en((e-t)/de,(s-n)/de).rotateX(-Math.PI/2).translate(Mt((t+e)/2),.02,bt((n+s)/2)),r);return o.renderOrder=1,o}var rv=()=>{let i=[],t=0,e=0;for(let n=0;n<8;n++){let s=n*.035;i.push([new be(.13-n*.007,.15-n*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),n%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let n=0;n<8;n++){let s=n/8*6.283;for(let r=0;r<4;r++)i.push([new ue(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(n+r)%2?"#58b26a":"#6cc77a"])}for(let[n,s]of[[.14,.1],[-.12,.12],[.02,-.15]])i.push([Ft(.11,t+n,e-.08,s,8),"#8a5a3a"]);return Dt(i)},ov={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},av=[cn.wall,...Object.values(ei).flatMap(({yard:i})=>i?[i]:[])],lv=(i,t)=>av.some(([e,n,s,r])=>i>e-24&&i<s+24&&t>n-24&&t<r+40);function xm(i,t,e,n){return function*(r){let o=Math.min(16,r.wide),a=Math.min(18,r.deep),l=Math.min(12,r.near),c=Math.floor(Qi(r.x-o)/44),u=Math.ceil(Qi(r.x+o)/44),d=Math.floor(ts(r.z-a)/44),h=Math.ceil(ts(r.z+l)/44);for(let f=d;f<=h;f++)for(let p=c;p<=u;p++){let y=ti(p*73856093^f*19349663^e*1e3),m=(p+y())*44,g=(f+y())*44,_=_s({x:m,y:g}),M=ov[_];if(!M||$M(m,g)||y()>e*M.many*t||gs(m,g,40)<31||ZM(m,g)||YM(m,g)||_==="park"&&(lv(m,g)||zu({x:m,y:g}).off<70))continue;let v=M[i],T=v[Math.floor(y()*v.length)];for(let b=i==="bloom"?3:2;b;b--)yield{x:m+(y()-.5)*30,y:g+(y()-.5)*26,turn:y()*6,size:n*(.8+y()*.6),color:T}}}}var ym={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},_m={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function cv(i){let t=[],e=(nn.bottom-nn.top)/de;for(let s=0;s*.32<e;s++)t.push([St(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([xt(.07,.08,.9,r,.1,s,8),"#96633f"],[Ft(.085,r,.56,s,7),"#e8b679"]);let n=new Et(Dt(t),i);return n.position.set(Mt(nn.x),0,bt(nn.top)),n.castShadow=n.receiveShadow=!0,n}function hv({x:i,y:t,turn:e,text:n}){let s=new oe;s.add(new Et(Dt([...[-1.12,1.12].flatMap(o=>[[xt(.13,.16,2.3,o,1.15,0,10),"#b77d4f"],[Ft(.2,o,2.36,0,10),"#e8b679"],[xt(.2,.24,.16,o,.08,0,10),"#96633f"]]),[St(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[St(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(o,a)=>[Ft(.12+a%3*.03,-1.15+a*.165,2.2+Math.sin(a/14*Math.PI)*.22,a%2*.08-.04,8),a%4===1?"#ffb3cb":a%4===3?"#ffe07a":"#7dbf58"])]),Qt({vertexColors:!0})));let r=$s(n,{width:384,height:88,font:"bold 46px system-ui"});for(let o of[0,Math.PI]){let a=new Et(new en(1.76,.4),r);a.position.set(0,1.68,o?-.05:.09),a.rotation.y=o,s.add(a)}return s.position.set(Mt(i),0,bt(t)),s.rotation.y=e,s}function Mm(i,t,e,{detail:n=1}={}){let s=new oe,r=n<1?new Proxy(i.geometry,{get:(C,F)=>C[F+"-far"]??C[F]}):i.geometry,o=Xn(Qt({vertexColors:!0})),a=Xn(Qt({vertexColors:!0})),l=Qt({vertexColors:!0}),c=Xn(Qt({vertexColors:!0,sway:.02,rim:.3})),u=Xn(Qt({vertexColors:!0,sway:.035,rim:.2})),d=[...Oc,...QM()],h=C=>d.filter(F=>F.kind===C),f=xt(.16,.24,.9,0,.4,0,9),p=Ys([-.06,0,.06].map((C,F)=>new Le(.026,.2+F%2*.1,3).translate(C,.1,F%2*.03))),y=Dt([...Array.from({length:5},(C,F)=>[new ue(.056,6,3).scale(1,.45,1).translate(Math.cos(F*1.257)*.065,.22,Math.sin(F*1.257)*.065),"#ffffff"]),[Ft(.038,0,.235,0,5),"#ffc845"],[xt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],_=[],M=ti(23);for(let{x:C,y:F,r:X}of Object.values(Qn))if(X)for(let ot=0;ot<16;ot++){let pt=M()*6.28,Pt=X+8+M()*46,j={x:C+Math.cos(pt)*Pt,y:F+Math.sin(pt)*Pt*.96,turn:M()*6,size:.5+M()*.6};gs(j.x,j.y)>46&&(ot%3?g:m).push(j)}for(let C=0;C<40;C++){let F=Ne.left+60+M()*(Ne.right-Ne.left-120);m.push({x:F,y:Zi(F)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let C=0;C<22;C++){let F=C/22*6.283+M()*.2;m.push({x:Ee.x+Math.cos(F)*(Ee.r+6),y:Ee.y+Math.sin(F)*(Ee.r+4),turn:M()*6,size:.45+M()*.5})}for(let C=0;C<34;C++){let F=C/34*6.283;m.push({x:Xe.x+Math.cos(F)*(Xe.rx+14),y:Xe.y+Math.sin(F)*(Xe.ry+12),turn:M()*6,size:.5+M()*.45})}for(let C of h("shroom"))for(let F=0;F<3;F++){let X=M()*6.28;_.push({x:C.x+Math.cos(X)*40,y:C.y+Math.sin(X)*36,turn:X,size:.9+M()*1.3})}let v=C=>i.geometry[C+"-far"],T={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],o,!0,v("prop-trunk")],x=[si([[f,S(),!0,f],[r["prop-pine"],c,!0,v("prop-pine")]],h("pine"),60,T),si([[tv(),u,!0,ev()]],h("bamboo"),50,{...T,tall:4}),si([b,[r["prop-maple"],c,!0,v("prop-maple")]],h("maple"),60,T),si([[r["prop-shroom"],a,!0,v("prop-shroom")]],h("shroom"),50,T),si([[r["prop-acacia"],c,!0,v("prop-acacia")]],h("acacia"),40,T),si([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],h("leafy"),50,T),si([[rv(),c,!0,nv()]],[...h("palm"),{x:Ee.x-34,y:Ee.y-30,size:1.15,turn:1},{x:Ee.x+38,y:Ee.y-14,size:.95,turn:4}],30,T),si([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),si([[v("prop-bush"),Qt({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),si([[r["prop-morel"],l,!1]],_,60,{tall:.8,wide:.4}),si([[p,Qt({sway:.3,rim:.1}),!1]],xm("tuft",n,.5,1.05),900,{tall:.3,wide:.2}),si([[y,Qt({vertexColors:!0,sway:.16,rim:.1}),!1]],xm("bloom",n,.13,1),320,{tall:.3,wide:.2})];function S(){return Xn(Qt({color:"#94694c"}))}for(let{meshes:C}of x)s.add(...C);let P=sv();s.add(jM(n),ju(Xe),P,cv(l));let E=[{x:Rn.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:Rn.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:Rn.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:Rn.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let C of E)s.add(hv(C));let R=[0,1,2,3].map(C=>{let F=new Et(r["prop-fish"],l);return F.scale.setScalar(1.5-C*.2),F.visible=!1,s.add(F),F});t.add(s);let U={x:1e9,z:1e9},I=new Ri,B=new Xt,G=1.7,W=new Gt(ym.village),k=new Gt;return{group:s,update(C,F,X,ot,pt){let Pt={x:X.x,z:X.z,wide:X.distance*.42*Math.max(1,X.aspect)+4.2,deep:X.distance*.72+3.5,near:X.distance*.3+5,tilt:X.tilt??0,slack:G};if(X.reach&&Object.assign(Pt,{wide:X.reach,deep:X.reach,near:X.reach}),Math.hypot(Pt.x-U.x,Pt.z-U.z)>1.6||Math.abs(Pt.wide-U.wide)>.8||Math.abs(Pt.tilt-U.tilt)>.06){Object.assign(U,Pt),Pt.frustum=I.setFromProjectionMatrix(B.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse));for(let At of x)At.refill(Pt)}let j=_s({x:Qi(X.x),y:ts(X.z)});if(W.lerp(k.set(ym[j]),1-Math.exp(-C*1.4)),t.fog.color.copy(W),t.background.copy(W),P.material.uniforms.uAir.value.copy(W),P.visible=X.z>20||X.reach>40,!ot&&_m[j]&&Math.random()<C*(j==="maple"?9:5)){let At=_m[j],Ht=At[Math.floor(Math.random()*At.length)],yt=X.x+(Math.random()-.4)*16,Vt=X.z+(Math.random()-.6)*10;j==="mushroom"?e.add("puff",yt,.3+Math.random()*1.6,Vt,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:Ht}):e.add("flake",yt,5,Vt,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:Ht})}Math.abs(X.x-Mt(Xe.x))<20&&R.forEach((At,Ht)=>{let yt=F/(5200+Ht*1100)+Ht*1.7,Vt=.3+Ht*.15;At.position.set(Mt(Xe.x)+Math.cos(yt)*Xe.rx/de*Vt,-.12,bt(Xe.y)+Math.sin(yt)*Xe.ry/de*Vt),At.rotation.y=-yt});let mt=Math.abs(X.x-Mt(Xe.x))<20;for(let At of R)At.visible=mt}}}var Js=6e4,Wc={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:Js},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*Js},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*Js},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*Js},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*Js},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*Js},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*Js}},Qu={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12}},uv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([i,[t,e]])=>["meat-"+i,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),yE={...Wc,...Qu,...uv};var vs=6;function tf(i,t){if(!i)return null;let{grow:e}=Wc[i.crop],n=i.pest?e*i.pest:e,s=Math.min(n,i.growth+Math.max(0,Math.min(t,i.wetUntil)-i.at)),r=s>=e,o=!!i.pest&&s>=n;return{growth:s,share:s/e,ripe:r,worm:o,dry:!r&&t>=i.wetUntil,left:e-s}}function vm(i,t,e){if(!i)return e?"sow":null;let n=tf(i,t);return n.ripe?e?"harvest":null:n.worm?"worm":n.dry?"water":null}var qe={net:330,left:190,right:470,top:1520,bottom:1645};var bm=({x:i,y:t},e=0)=>i>qe.left-e&&i<qe.right+e&&t>qe.top-e&&t<qe.bottom+e;var vE=5*6e4;var qn={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},ua=Object.entries(qn).flatMap(([i,{region:t,count:e}])=>Array.from({length:e},(n,s)=>({id:i+"-"+s,kind:i,region:t})));var ef=9e3,Sm=(i,t,e)=>ti(i*7919+t*104729+e*31)();function Em(i,t){let{region:e,kind:n}=ua[i],s=Qn[e],r=Sm(i,t,1)*Math.PI*2,o=Math.sqrt(Sm(i,t,2))*(s.r-(qn[n].big?55:20));return{x:s.x+Math.cos(r)*o,y:s.y+Math.sin(r)*o}}function Xc(i,t){let e=t+i*2371,n=Math.floor(e/ef),s=e-n*ef,r=Em(i,n),o=Em(i,n+1),a=Math.hypot(o.x-r.x,o.y-r.y),l=qn[ua[i].kind].pace,c=Math.min(ef*.8,a/l*1e3),u=Math.min(1,s/c),d=u<1;return{x:r.x+(o.x-r.x)*u,y:r.y+(o.y-r.y)*u,vx:(o.x-r.x)/(a||1),vy:(o.y-r.y)/(a||1),speed:d?a/c*1e3:0}}var fv=15e4,nf=(()=>{let i=ti(4711),t=[];for(let[e,{region:n}]of Object.entries(Qu)){if(!n)continue;let s=Qn[n];for(let r=0,o=0;o<(n==="beach"?5:9)&&r<400;r++){let a=i()*Math.PI*2,l=60+i()*400,c=Math.round(s.x+Math.cos(a)*l),u=Math.round(s.y+Math.sin(a)*l);n==="beach"&&(u<1450||Ji({x:c,y:u})||bm({x:c,y:u},20)||Math.abs(c-nn.x)<50)||!im(c,u)||t.some(d=>Math.hypot(d.x-c,d.y-u)<70)||(t.push({x:c,y:u,kind:e,region:n}),o++)}}return t})();function wm(i,t){let e=Math.floor((t+i*13007)/fv);return{cycle:e,kind:ti(i*599+e*8191)()<.09?"crystal":nf[i].kind}}var es=(i,t,e,n,s=.16,r=.7,o="#6fb84d")=>[new ue(1,7,5).scale(s,.025,s*.38).translate(s*.8,0,0).rotateZ(r).rotateY(n).translate(i,t,e),o],Nn=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),dv={carrot:[()=>Nn(7,(i,t)=>es(0,.04,0,i,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new Le(.1,.26,9).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[Ft(.1,0,.15,0,9),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>[...Nn(9,(i,t)=>es(0,.08,0,i,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a"))],()=>Nn(5,i=>[new Le(.075,.15,8).rotateX(Math.PI).translate(Math.cos(i)*.22,.12,Math.sin(i)*.22),"#f0455a"]).concat(Nn(5,i=>[Ft(.05,Math.cos(i)*.22,.2,Math.sin(i)*.22,6).scale(1,1,1),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[xt(.02,.03,.8,0,.4,0,6),"#b98350"],...Nn(12,(i,t)=>es(0,.16+t*.05,0,i*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>Nn(6,(i,t)=>[Ft(.095,Math.cos(i)*.17,.24+t%3*.19,Math.sin(i)*.17,9),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]]],corn:[()=>[[xt(.035,.05,1.15,0,.57,0,7),"#7cbb52"],...Nn(8,(i,t)=>es(0,.15+t*.11,0,i*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[Ft(.05,0,1.18,0,6),"#f3d98b"]],()=>[0,2.6].flatMap((i,t)=>[[new on(.075,.17,4,9).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(i),"#ffd447"],[new on(.07,.08,3,7).rotateZ(-.3).translate(.085,.47+t*.2,0).rotateY(i),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]]],sunflower:[()=>[[xt(.03,.045,1.15,0,.57,0,7),"#6fae4a"],...Nn(5,(i,t)=>es(0,.25+t*.15,0,i*2,.24,.3))],()=>[[new be(.15,.13,.08,14).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...Nn(12,i=>[new ue(1,6,4).scale(.12,.05,.03).translate(.21,0,0).rotateZ(i).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]]],pumpkin:[()=>[...Nn(7,(i,t)=>es(Math.cos(i)*.15,.1,Math.sin(i)*.15,i,.2,.3,t%2?"#5c9f48":"#78b95a")),[new me(.3,.02,5,18).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...Nn(7,i=>[new ue(.17,9,7).scale(1,1.05,1).translate(Math.cos(i)*.13,.2,Math.sin(i)*.13),i>3?"#f58a2e":"#ff9b3d"]),[xt(.025,.045,.14,0,.43,0,6),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>[...Nn(8,(i,t)=>es(Math.cos(i)*.2,.08,Math.sin(i)*.2,i,.19,.25,t%2?"#4f9c4a":"#6cb65a"))],()=>[[new ue(.27,16,12).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...Nn(7,i=>[new me(.262,.022,5,20,Math.PI).rotateY(i/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]]},sf={};function pv(i){if(sf[i])return sf[i];let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.fillStyle="#fffdf6",e.strokeStyle="#8b6a4c",e.lineWidth=5,e.beginPath(),e.arc(48,46,38,0,7),e.fill(),e.stroke(),e.font="46px system-ui",e.textAlign="center",e.textBaseline="middle",e.fillText(i,48,50);let n=new Hn(t);return n.colorSpace=Ye,sf[i]=new Pr({map:n,depthTest:!1,transparent:!0})}function mv(){let i=new oe,t=Qt({vertexColors:!0}),e=(s,r,o)=>{let a=new Tn([new gt(-s/2,0),new gt(s/2,0),new gt(s*.34,r*.62),new gt(0,r),new gt(-s*.34,r*.62)]);return new pi(a,{depth:o,bevelEnabled:!1}).translate(0,0,-o/2)};i.add(new Et(Dt([[St(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[St(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[St(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[St(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[St(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[St(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[St(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[St(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[St(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[St(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[xt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new ue(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new me(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,o])=>[new be(.3,.3,.56,14).rotateZ(1.57).translate(s,r,o),"#f0cc6a"])]),t));let n=new Et(Dt([...Nn(4,s=>[St(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[Ft(.13,0,0,.03,9),"#b98350"]]),t);return n.position.set(2.05,2.75,.5),i.add(n),i.position.set(Mt(Di.x),0,bt(Di.y)),{group:i,mill:n}}var gv=()=>Dt([[xt(.045,.05,1.5,0,.75,0,7),"#a97a50"],[xt(.035,.035,1.2,0,0,0,7).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[St(.5,.56,.26,0,.86,0,.1),"#5f9fd0"],[St(.44,.2,.22,0,1.05,0,.08).translate(-.34,-.03,0),"#5f9fd0"],[St(.44,.2,.22,0,1.05,0,.08).translate(.34,-.03,0),"#5f9fd0"],[Ft(.24,0,1.4,0,12),"#f4d9a0"],[xt(.42,.44,.04,0,1.55,0,16),"#dcae5c"],[xt(.16,.24,.24,0,1.68,0,12),"#e7bd6c"],[Ft(.032,.09,1.43,.22,6),"#4a3a33"],[Ft(.032,-.09,1.43,.22,6),"#4a3a33"],[new Le(.035,.13,6).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[St(.13,.13,.03,.12,.8,.14,.02),"#ffd35e"]]);function Tm(i,t){let e=new oe,n=Qt({vertexColors:!0}),s=Qt({vertexColors:!0,sway:.04}),r=Dt([[St(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(E=>[St(1.22,.07,.16,0,.12,E,.035,1),"#ffffff"])]),o=Dt([[St(5.5,.05,3.9,0,.005,0,.02),"#d9b878"],...[-1,1].flatMap(E=>[[St(5.6,.1,.1,0,.06,E*1.93,.04),"#b98350"],[St(.1,.1,3.9,E*2.76,.06,0,.04),"#b98350"]])]),a=new Ie(r,Qt(),jn.length*vs),l=new Ie(o,n,jn.length);a.receiveShadow=l.receiveShadow=!0;let c=new Xt,u=new De,d=new L(0,1,0),h=new Gt,f=(E,R,U,I,B,G,W)=>E.setMatrixAt(R,c.compose(new L(U,I,B),u.setFromAxisAngle(d,G),new L(W,W,W)));jn.forEach((E,R)=>{f(l,R,Mt(E.x),0,bt(E.y),0,1);for(let U=0;U<vs;U++){let I=Fc(R,U);f(a,R*vs+U,Mt(I.x),0,bt(I.y),0,1),a.setColorAt(R*vs+U,h.set("#b98a62"))}}),a.computeBoundingSphere(),l.computeBoundingSphere(),e.add(l,a);let p={};for(let[E,[R,U,I]]of Object.entries(dv)){let B=jn.length*vs*I.length;p[E]={places:I,meshes:[new Ie(Dt(R()),s,B),new Ie(Dt(U()),s,B)]};for(let G of p[E].meshes)G.count=0,G.frustumCulled=!1,G.castShadow=!0,e.add(G)}let y=new Ie(Dt([[xt(.02,.025,.14,0,.07,0,5),"#8ccb62"],es(0,.13,0,.3,.1,.4,"#93d468"),es(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);y.count=0,y.frustumCulled=!1;let m=Dt([[xt(.04,.05,.8,0,.4,0,7),"#96633f"],[St(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),g=jn.map(({x:E,y:R})=>{let U=new oe,I=new Et(new en(1.26,.32));return I.position.set(0,.86,.04),U.add(new Et(m,n),I),U.position.set(Mt(E-88),0,bt(R-82)),U.visible=!1,U.face=I,e.add(U),U}),{group:_,mill:M}=mv();e.add(y,_);for(let[E,R,U]of[[590,830,.3],[296,838,-.2]]){let I=new Et(gv(),n);I.position.set(Mt(E),0,bt(R)),I.rotation.y=U,E===590&&(I.position.x+=1.6),I.castShadow=!0,e.add(I)}_.traverse(E=>{E.isMesh&&(E.castShadow=!0)});let v={pinecone:i.geometry["prop-pinecone"],mushroom:i.geometry["prop-morel"],bamboo:Dt([[new Le(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new Le(.14,.22,9).translate(0,.11,0),"#a5764c"],[new Le(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:Dt([[new ue(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new ue(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[xt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:Dt([...[-1.1,-.55,0,.55,1.1].map((E,R)=>[new Le(.09,.3-Math.abs(R-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(E).translate(0,.16,0),R%2?"#f0683a":"#e44c35"]),[xt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:Dt([...[-2,-1,0,1,2].map(E=>[new ue(1,8,6).scale(.055,.19-Math.abs(E)*.018,.07).translate(0,.15,0).rotateZ(E*-.36).translate(0,.03,0),E%2?"#ffb7a3":"#ffe1d2"]),[Ft(.07,0,.05,0,8),"#ff9d86"]]),starfish:Dt([...[0,1,2,3,4].map(E=>[new Le(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(E*1.2566),E%2?"#ff9a4d":"#ff8438"]),[Ft(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(E=>[Ft(.018,Math.sin(E*-1.2566)*.13,Math.cos(E*1.2566)*.13,.045,5),"#fff0d8"])].map(([E,R])=>[E.translate(0,.24,0),R])),crystal:Dt([[new Jn(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new Jn(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new Jn(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]])},T=Qt({vertexColors:!0,rim:.6}),b=nf.map(E=>{let R=new Et(v[E.kind],T);return R.position.set(Mt(E.x),0,bt(E.y)),R.castShadow=!0,e.add(R),R}),x=new Map;t.add(e);let S=0;function P(E,R,U){let I=0,B=Object.fromEntries(Object.keys(p).map(W=>[W,0])),G=new Set;for(let W=0;W<jn.length*vs;W++)a.setColorAt(W,h.set("#c79d70"));g.forEach(W=>{W.visible=!1});for(let{id:W,field:k,beds:C}of E.fields){g[k].visible=!0;let F=W===U;C.forEach((X,ot)=>{let pt=Fc(k,ot),Pt=Mt(pt.x),j=bt(pt.y),mt=k*vs+ot;if(!X){a.setColorAt(mt,h.set(F?"#b98358":"#c0946a"));return}let At=tf(X,R),{places:Ht,meshes:yt}=p[X.crop];a.setColorAt(mt,h.set(X.fed?At.dry?"#8a5f45":"#67442f":At.dry?"#b07b50":"#83593e")),Ht.forEach(([ae,pe],ct)=>{let Rt=mt*1.3+ct*2.1;if(At.share<.16){I<220&&f(y,I++,Pt+ae,.14,j+pe,Rt,.7+At.share*4);return}let $=.38+.62*Math.min(1,At.share*1.08),lt=B[X.crop]++;f(yt[0],lt,Pt+ae,.13,j+pe,X.crop==="sunflower"?0:Rt,$),f(yt[1],lt,Pt+ae,.13,j+pe,X.crop==="sunflower"?0:Rt,$*Math.min(1,Math.max(.001,(At.share-.55)/.42)))});let Vt=vm(X,R,F),Se={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:Wc[X.crop].icon}[Vt];if(!Se)return;G.add(mt);let Wt=x.get(mt);Wt||(Wt=new bo,Wt.renderOrder=4,x.set(mt,Wt),e.add(Wt)),Wt.material=pv(Se),Wt.visible=!0,Wt.position.set(Pt,1.25,j)})}for(let[W,k]of x)G.has(W)||(k.visible=!1);for(let[W,{meshes:k}]of Object.entries(p))for(let C of k)C.count=B[W],C.instanceMatrix.needsUpdate=!0;y.count=I,y.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0}return{refresh(){S=0},update(E,R,U,I,B,G){M.rotation.z=E/1400;let W=U.z>4&&U.z<34&&U.x>-24&&U.x<24;if(W&&E-S>400){S=E,P(I,R,G);for(let{id:k,field:C}of I.fields){let F=k===G?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":B.get(k)??"",{face:X}=g[C];X.text!==F&&(X.text=F,X.material.map?.dispose(),X.material.dispose(),X.material=$s(F,{width:320,height:80,font:"bold 38px system-ui"}))}}if(W){for(let[k,C]of x)if(C.visible){let F=.52+Math.sin(E/260+k)*.035;C.scale.set(F,F,1)}}b.forEach((k,C)=>{let{x:F,z:X}=k.position;if(Math.abs(F-U.x)>17||Math.abs(X-U.z)>20){k.visible=!1;return}let{cycle:ot,kind:pt}=wm(C,R);k.visible=I.taken[C]!==ot,k.geometry=v[pt],k.position.y=.06+Math.abs(Math.sin(E/420+C))*.09,k.rotation.y=E/1300+C,k.scale.setScalar(pt==="crystal"?1.5:1.35)})}}}var xv=900;var Am=i=>i/xv*1e3;function Rm(i,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...Xc(i,t),speed:0,gone:!0};let n=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!n||t<n.start||t>=n.back)return Xc(i,t);let s=t<n.end,r=s?n.to:Xc(i,n.back),o=s?n:n.to,a=s?n.start:n.end,l=s?n.end:n.back,c=(t-a)/(l-a),u=Math.hypot(r.x-o.x,r.y-o.y);return{x:o.x+(r.x-o.x)*c,y:o.y+(r.y-o.y)*c,vx:(r.x-o.x)/(u||1),vy:(r.y-o.y)/(u||1),speed:u/(l-a)*1e3,scared:s}}var yv={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},Cm=(i,t,e,n)=>new ue(i,12,9).translate(t,e,n);function Pm(i,t){let e=Xn(Qt({vertexColors:!0,rim:.3})),n=ua.map(({id:s,kind:r},o)=>{let a=yv[r],l=new oe,c=E=>i.geometry["beast-"+r+"-"+E],u=(E,R)=>{let U=new Et(c(E),e);return U.castShadow=!0,R.add(U),U},d=u("body",l),h=u("head",l);h.position.set(...a.neck);let[f,p,y,m]=a.eyes,[g,_,M]=a.blush,v=new Et(Xr("eyes-"+r,()=>[1,-1].flatMap(E=>[[Cm(m,E*f,p,y).scale(1,1,1),"#33262b"],[Cm(m*.36,E*f-m*.25,p+m*.42,y+m*.78),"#ffffff"],[new ue(1,10,6).scale(m*1.1,m*.65,m*.5).translate(E*g,_,M),"#ff9d94"]])),e);h.add(v);let[T,b,x,S]=a.legs,P=(r==="monkey"?[[1,x],[-1,x]]:[[1,x],[-1,x],[1,S],[-1,S]]).map(([E,R])=>{let U=u("leg",l);return U.position.set(E*T,b,R),U});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:o,root:l,body:d,head:h,legs:P,heading:o,phase:0,happy:0,look:0}});return{list:n,cheer(s,r){let o=n.find(a=>a.id===s);return o&&(o.happy=r+2200),o},update(s,r,o,a,l,c,u,d){for(let h of n){let f=Rm(h.index,o,u.beasts[h.id]),p=Mt(f.x),y=bt(f.y),{root:m,head:g,legs:_,kind:M}=h;if(h.x=f.x,h.y=f.y,m.visible=!f.gone&&Math.abs(p-a.x)<20&&Math.abs(y-a.z)<24,d(h.id,o)&&m.visible&&(h.born=r),!m.visible)continue;let{tall:v,big:T}=qn[M],b=f.speed>0,x=r<h.happy,S=l&&Math.hypot(l.x-f.x,l.y-f.y)<170,P=b?Math.atan2(f.vx,f.vy):x&&l?Math.atan2(l.x-f.x,l.y-f.y):h.heading;h.heading+=Math.atan2(Math.sin(P-h.heading),Math.cos(P-h.heading))*(1-Math.exp(-s*(T?3.5:7))),h.phase+=s*(b?f.speed/(T?9:6.5):0);let E=Math.sin(h.phase),R=r/1e3+h.index*1.7;_.forEach((C,F)=>{C.rotation.x+=((b?E*(F===0||F===3?.5:-.5):0)-C.rotation.x)*Math.min(1,s*12)});let U=x?Math.abs(Math.sin(r/150))*(T?.12:.3):b?Math.abs(E)*.04:0;m.position.set(p,U,y),m.rotation.set(0,h.heading,b?E*.025:0);let I=(r-(h.born??-9999))/420,B=h.size??=m.scale.x;m.scale.setScalar(B*(I<1?Math.max(.05,I*(2-I)):1));let G=1+Math.sin(R*2)*.012;h.body.scale.set(G,G,1);let W=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-f.x,l.y-f.y)-h.heading),Math.cos(Math.atan2(l.x-f.x,l.y-f.y)-h.heading)))):Math.sin(R*.6)*.25;h.look+=(W-h.look)*Math.min(1,s*4);let k=!b&&!S&&Math.sin(R*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=h.look,g.rotation.x+=((x?-.18+Math.sin(r/110)*.12:k+Math.sin(R*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=x?Math.sin(r/130)*.1:0,c.add(p,y,T?1.25:v>1.2?.62:.5)}}}}var qc={puff:130,heart:48,flake:180};function Yc(i,t){let e=new en(.11,.07),n={puff:new Ie(new ue(.1,9,7),Qt({rim:.1}),qc.puff),heart:new Ie(i.geometry["prop-heart"],new ke({vertexColors:!0}),qc.heart),flake:new Ie(e,new ke({side:fn}),qc.flake)},s={puff:[],heart:[],flake:[]};for(let f of Object.values(n))f.count=0,f.frustumCulled=!1,f.instanceMatrix.setUsage(ea),t.add(f);let r=new Xt,o=new De,a=new zn,l=new L,c=new L,u=new Gt;function d(f,p,y,m,{vx:g=0,vy:_=0,vz:M=0,life:v=1,size:T=1,color:b="#ffffff",gravity:x=0,drag:S=0,grow:P=0}={}){s[f].length>=qc[f]&&s[f].shift(),s[f].push({x:p,y,z:m,vx:g,vy:_,vz:M,life:v,age:0,size:T,color:b,gravity:x,drag:S,grow:P,spin:Math.random()*6})}let h=f=>(Math.random()-.5)*2*f;return{add:d,dust(f,p){d("puff",f+h(.06),.06,p+h(.06),{vx:h(.25),vy:.35,vz:h(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(f,p,y,m,g=9){for(let _=0;_<g;_++)d("puff",f,p,y,{vx:h(1.7),vy:.5+Math.random()*1.6,vz:h(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[_%m.length],gravity:3.4})},hearts(f,p,y,m=1){for(let g=0;g<m;g++)d("heart",f+h(.45),p+Math.random()*.3,y+h(.3),{vx:h(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(f,p,y,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let _=0;_<m;_++)d("flake",f+h(.7),p+Math.random()*.4,y+h(.5),{vx:h(.9),vy:1.5+Math.random()*1.6,vz:h(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(f,p,y){d("flake",f,p,y,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let f of Object.values(s))f.length=0},update(f){for(let[p,y]of Object.entries(s)){let m=n[p];for(let g=y.length-1;g>=0;g--){let _=y[g];if(_.age+=f,_.age>=_.life||_.y<-.05){y.splice(g,1);continue}_.vy-=_.gravity*f;let M=Math.exp(-_.drag*f);_.vx*=M,_.vz*=M,_.drag&&(_.vy*=M),_.x+=_.vx*f,_.y+=_.vy*f,_.z+=_.vz*f}y.forEach((g,_)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?a.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?a.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):a.set(0,0,0),m.setMatrixAt(_,r.compose(l.set(g.x,g.y,g.z),o.setFromEuler(a),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(_,u.set(g.color))}),m.count=y.length,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}}}}var He=(i,t,e,n,s,r)=>{i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fillStyle=r,i.fill()};function Zr(i,t,e){i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()}function Ks(i,t,e,n){i.beginPath(),i.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)i.bezierCurveTo(...t.slice(s,s+3).flat());i.lineCap="round",i.lineWidth=e,i.strokeStyle=n,i.stroke()}var $E=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function Im(i,t,e,n,s){i.save(),i.translate(e,n),i.scale(s/48,s/48);let r="#443d32",o="#e6b954",a="#c95d47",l="#59845d";if(t==="bau")Ks(i,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),He(i,5,-16,4,2,l),He(i,0,-6,7,7,"#b3974e"),He(i,0,7,11,10,"#cfab54"),He(i,-2,-7,4,5,"#e4c572"),He(i,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let u of[1,6,10])Ks(i,[[c*7,4],[c*12,3],[c*15,u],[c*17,u+3]],2,a);He(i,c*13,-7,5,5,a),Zr(i,[[c*17,-7],[c*18,-16],[c*12,-10]],a),Zr(i,[[c*13,-9],[c*10,-15],[c*10,-8]],a)}He(i,0,2,12,8,a),He(i,-2,0,7,4,"#df8060");for(let c of[-4,4])He(i,c,-5,1.6,1.8,r)}else if(t==="tom"){Ks(i,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,u]of[[0,-7],[6,-5],[10,0],[11,5]])He(i,c,u,1.2,2.5,"#b9654f");Zr(i,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],a),He(i,-10,-7,5,4,"#e69578"),He(i,-12,-8,1.2,1.2,r),Ks(i,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,a)}else if(t==="ca")Zr(i,[[-8,0],[-18,-8],[-17,8]],"#458579"),Zr(i,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),He(i,2,0,13,8,"#75a894"),He(i,6,2,7,4,"#b5cba3"),He(i,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])He(i,c,-3+c/4,3,7,l);He(i,-1,3,11,8,"#cb8954"),He(i,-4,1,6,4,"#e0ae65"),He(i,8,-5,6,7,"#edc680"),He(i,8,-12,5,2.7,a),Zr(i,[[13,-6],[19,-4],[13,-2]],o),He(i,10,-7,1.2,1.2,r);for(let c of[-3,3])Ks(i,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])Ks(i,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),Ks(i,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),He(i,c*9,-3,5,3,"#bc885b");He(i,0,3,8,11,"#c39764"),He(i,0,9,5,4,"#ebd0a0");for(let c of[-3,3])He(i,c,1,1.3,1.6,r);He(i,0,8,2,1.6,r)}i.restore()}var rf=760,fa=390;var _v={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},Lm={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},Zc;function Dm(i){if(Zc)return Zc;let t=Qt({vertexColors:!0}),e=new Map,n=new Et(Dt([[xt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[xt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[Ft(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new Et(Dt([[xt(.075,.04,.8,0,.4,0,9),"#b98350"],[Ft(.076,0,.8,0,9),"#cb9762"]]),t),r=new Et(Dt([[xt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[xt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[xt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[xt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new me(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),o=new Et(Dt([[xt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[xt(.2,.2,.035,0,.2,0,12),"#b98048"],[new me(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[Ft(.08,.07,.24,.03,8),"#f2503f"],[Ft(.075,-.07,.24,.05,8),"#ff9b3d"],[Ft(.07,0,.25,-.07,8),"#8fcb61"]]),t),a=new Et(Dt([...[0,1,2,3,4].map(d=>[new ue(.09,9,7).scale(1,.5,1).translate(Math.cos(d*1.257)*.1,0,Math.sin(d*1.257)*.1),"#ff9dbb"]),[Ft(.065,0,.03,0,9),"#ffd75e"]]),t),l=new Et(Dt([[xt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new Le(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new Et(Dt([[St(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(d=>[St(.07,.012,.15,d,.012,0,.004),"#e88b72"])]),t),u=new Et(Dt([[new me(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new me(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[xt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(d=>[Ft(.04,.2,d*.455,0,7),"#ffd35e"])]),t);return Zc={paint:t,rod:n,bow:u,club:s,can:r,blossom:a,pen:l,ticket:c,make(d){if(d==="\u{1F9FA}")return o.clone();if(d==="\u{1F338}"||d==="flower")return a.clone();let h={slipper:"slipper",poop:"poop"}[d]??_v[d];if(h)return new Et(i.geometry["prop-"+h],t);let f=Lm[d]?d:"\u{1F420}";if(!e.has(f)){let[p,y]=Lm[f];e.set(f,Qt({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${y}), smoothstep(.36, .66, pale));`}))}return new Et(i.geometry["prop-fish"],e.get(f))}},Zc}var bs={carry:i=>(i.rotation.set(1.15,.3,0),i.position.set(.02,.04,.2),i.scale.setScalar(1.45),i),haul:i=>(i.rotation.set(0,0,-.2),i.position.set(.06,-.34,0),i.scale.setScalar(1.35),i),rod:i=>(i.rotation.set(2.18,0,0),i.position.set(-.06,0,0),i),can:i=>(i.rotation.set(1.3,0,0),i.position.set(-.05,-.02,.12),i.scale.setScalar(1.35),i),club:i=>(i.rotation.set(2.5,0,0),i),bow:i=>(i.setRotationFromMatrix(new Xt().makeBasis(new L(0,-1,0),new L(0,0,1),new L(-1,0,0))),i.position.set(0,.6,.02),i.scale.setScalar(1.3),i),pen:i=>(i.rotation.set(.9,0,.4),i.position.set(-.05,-.02,.08),i)};var Mv=["\u2660","\u2663","\u2666","\u2665"],vv=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],Ss=.62;function $c(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Hn(n);return s.colorSpace=Ye,s.anisotropy=4,s}function bv(){let i=new Tn,t=.29,e=.41,n=.045;i.moveTo(-t+n,-e),i.lineTo(t-n,-e),i.quadraticCurveTo(t,-e,t,-e+n),i.lineTo(t,e-n),i.quadraticCurveTo(t,e,t-n,e),i.lineTo(-t+n,e),i.quadraticCurveTo(-t,e,-t,e-n),i.lineTo(-t,-e+n),i.quadraticCurveTo(-t,-e,-t+n,-e);let s=new Bo(i,4),r=s.attributes.uv,o=s.attributes.position;for(let d=0;d<r.count;d++)r.setXY(d,(o.getX(d)+t)/(2*t),(o.getY(d)+e)/(2*e));let a=s.clone().rotateY(Math.PI),l=(d,h)=>{d.fillStyle=h,d.fillRect(0,0,128,180)},c=new ke({map:$c(128,180,d=>{l(d,"#fff6df"),d.fillStyle="#d9606b",d.beginPath(),d.roundRect(9,9,110,162,12),d.fill(),d.fillStyle="#f2a0a4";for(let h=0;h<6;h++)for(let f=0;f<4;f++)d.beginPath(),d.arc(26+f*25,27+h*25,6,0,7),d.fill();d.fillStyle="#fff6df",d.beginPath(),d.arc(64,90,25,0,7),d.fill(),d.fillStyle="#d9606b",d.font="34px system-ui",d.textAlign="center",d.fillText("\u273F",64,102)})}),u=new Map;return d=>{if(d!==void 0&&!u.has(d)){let y=vv[Math.floor(d/4)],m=Mv[d%4];u.set(d,new ke({map:$c(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=d%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(y,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let h=new oe,f=new Et(s,d===void 0?c:u.get(d)),p=new Et(a,c);return f.position.z=.004,h.add(f,p),h}}function Nm({library:i,items:t,contactShadows:e,lights:n}){let s=new ls;n(s).position.set(-4,7,7);let o=new un(30,rf/fa,.5,60);o.position.set(0,4.9,10.4),o.lookAt(0,.62,0),o.updateMatrixWorld();let a=e(s,12),l=Yc(i,s),c=bv(),u=new oe,d=new oe;s.add(u,d);let h=Qt({vertexColors:!0}),f=new Ie(Dt([[new ue(.62,26,10).scale(1,.16,1),"#ffffff"]]),Qt({rim:.1}),8);f.frustumCulled=!1,s.add(f);let p=new Map,y=new Map,m=[],g=new Os,_=new L,M=new Xt,v,T=[],b,x=new Map,S=1,P=new L,E=1,R=!1,U="",I=[],B,G,W=[],k="",C=0,F,X;function ot($,lt,it){return g.setFromCamera(new gt($/rf*2-1,1-lt/fa*2),o),g.ray.intersectPlane(new En(new L(0,1,0),-it),new L)}function pt(){if(u.clear(),!v)return;let $=pn[v].color,lt=ot(380,120,Ss),it=ot(380,{baucua:338,loto:252}[v]??304,Ss);P=lt.clone().lerp(it,.5);let _t=(it.z-lt.z)/2,ht=P.clone().project(o),wt=ot(v==="baucua"?606:590,(1-ht.y)/2*fa,Ss).x,Ct=new Gt($),Bt="#"+Ct.clone().lerp(new Gt("#fff"),.28).getHexString(),V=new Et(Dt([[xt(1,1.01,.14,0,0,0,64),"#b77a4a"],[xt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[xt(.94,.94,.02,0,.075,0,64),Bt],[xt(.925,.925,.022,0,.076,0,64),$],[xt(.8,.8,.024,0,.0765,0,64),Bt],[xt(.79,.79,.026,0,.0768,0,64),$],[xt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),h);V.scale.set(wt,1,_t),V.position.set(P.x,Ss-.09,P.z),u.add(V);let he=ot(380,96,0),Kt=ot(380,378,0),jt=new Et(Dt([[xt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[xt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[xt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[xt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),h),Tt=he.z+(Kt.z-he.z)/2,we=new L(0,0,Tt).project(o);if(jt.scale.set(ot(738,(1-we.y)/2*fa,0).x,1,(Kt.z-he.z)/2),jt.position.z=Tt,u.add(jt),E=Math.min(1.25,wt/3),v==="baucua"){F??=new _i(i,"panda",{seed:8}),F.dress({hat:"cone",top:"vest"});let qt=ot(380,122,0);F.root.position.set(qt.x,.12,qt.z),F.root.scale.setScalar(S*.96),s.add(F.root);let ne=ot(380,158,Ss),D=new Et(Dt([[xt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[xt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),h);D.position.copy(ne),u.add(D),X=new Et(Dt([[new ue(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new me(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[Ft(.09,0,.53,0),"#f4c65f"]]),h),X.userData.home=ne,u.add(X)}else F?.root.removeFromParent(),X=null}function Pt(){o.updateMatrixWorld();let $=ot(380,318,0),lt=$.clone().applyMatrix4(o.matrixWorldInverse).z;S=.275*2*-lt*Math.tan(o.fov/2*Math.PI/180)/1.9,x=new Map(T.map(it=>{let _t=ot(it.x,it.y,0),ht=it.y>300;return[it.id,{x:_t.x,z:_t.z,heading:ht?it.x>380?-.75:.75:Math.atan2(-_t.x*.75,3.4-_t.z*.4)}]})),pt(),U=k="",B=void 0}let j=$=>(y.has($)||y.set($,{}),y.get($));function mt(){y.clear();for(let $ of m)$.mesh?.removeFromParent();m.length=0,d.clear(),I=[],W=[],G=null,U=k="",B=void 0}function At($,lt,it){(v!==$||b?.round!==it?.round)&&mt();let _t=$+JSON.stringify(lt.map(({id:wt,x:Ct,y:Bt})=>[wt,Ct,Bt])),ht=_t!==At.layout;if(At.layout=_t,v=$,T=lt,b=it,!v){for(let wt of p.values())wt.dispose();p.clear(),l.clear();return}ht&&Pt()}function Ht($,lt){if(!T.some(_t=>_t.id===$.id))return;let it=j($.id);if(($.kind==="slam"||$.kind==="draw")&&(it.motion={start:lt,kind:$.kind}),$.kind==="draw"&&m.push({icon:"card",target:$.id,at:lt,duration:420,arc:.8}),$.kind==="mark"&&(it.writing=lt+850),$.kind==="emoji"&&(it.emoji={value:$.value,until:lt+2450,since:lt}),$.kind==="deal"){let _t=Math.min(13,$.count);it.dealing=lt+650+_t*$.targets.length*27;for(let ht=0;ht<_t;ht++)$.targets.forEach((wt,Ct)=>m.push({icon:"card",id:$.id,target:wt,at:lt+130+(ht*$.targets.length+Ct)*27,duration:370,arc:.55}))}$.kind==="kinh"&&(it.cheering=lt+1350,it.since=lt,$.targets.forEach((_t,ht)=>m.push({icon:"poop",id:$.id,target:_t,at:lt+410+ht*410,duration:450,arc:1.3,hit:"poop"}))),$.kind==="prank"&&Object.hasOwn(Xs,$.action)&&(it.toss=lt,m.push({icon:$.action,id:$.id,target:$.target,at:lt+120,duration:470,arc:1.4,hit:$.action}))}function yt($){let lt=v==="tienlen"&&b?.last?.cards||[],it=lt.join();if(it!==U){U=it;for(let Bt of I)Bt.mesh.removeFromParent();let _t=x.get(b?.last?.id)??{x:0,z:3},ht=1.4*E*Math.min(1,2/o.aspect),wt=ot(380,228,Ss),Ct=Math.min(.5*ht,4.4*E/Math.max(1,lt.length));I=lt.map((Bt,V)=>{let he=c(Bt),Kt=V-(lt.length-1)/2;return d.add(he),{mesh:he,from:_t,size:ht,x:wt.x+Kt*Ct,z:wt.z+Math.abs(Kt)*.015,tilt:-Kt*.035,order:V,at:$+V*28}})}for(let _t of I){let ht=Math.min(1,Math.max(0,($-_t.at)/330)),wt=1-(1-ht)**3;_t.mesh.position.set(_t.from.x+(_t.x-_t.from.x)*wt,Ss+.26*_t.size+_t.order*.006+Math.sin(wt*Math.PI)*.9,_t.from.z+(_t.z-_t.from.z)*wt),_t.mesh.rotation.set(-.72,(1-wt)*5,_t.tilt),_t.mesh.scale.setScalar((.5+wt*.5)*_t.size)}}function Vt($){let lt=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(lt!==B&&(B=lt,G?.mesh.removeFromParent(),G=null,lt!==void 0)){let ht=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],wt=$c(256,128,Bt=>{Bt.fillStyle=ht[lt%5],Bt.fillRect(0,0,256,128);for(let V of[64,192])Bt.fillStyle="#fffaf0",Bt.beginPath(),Bt.arc(V,64,37,0,7),Bt.fill(),Bt.fillStyle="#3a3340",Bt.font="bold 44px system-ui",Bt.textAlign="center",Bt.fillText(lt,V,80)}),Ct=new Et(new ue(.46,28,18).rotateY(Math.PI),new cs({map:wt,gradientMap:h.gradientMap}));d.add(Ct),G={mesh:Ct,born:$,map:wt}}if(!G)return;let it=($-G.born)/700,_t=it<1?Math.abs(Math.cos(it*Math.PI*2.5))*(1-it)*1.5:0;G.mesh.position.set(P.x,Ss+.46+_t,P.z+.1),G.mesh.rotation.set(-.32,it<1?(1-it)*7:Math.sin($/900)*.16,0)}function Se($,lt){if(v!=="baucua")return;let it=b?.phase==="shake",_t=b?.phase==="result"&&b.dice,ht=X.userData.home,wt=it&&!R?Math.sin($/48):0,Ct=_t?b.round+b.dice.join():"";if(Ct!==k){k=Ct,C=$;for(let he of W)he.removeFromParent();W=[],_t&&(W=b.dice.map((he,Kt)=>{let jt=ae.get(he)??$c(128,128,qt=>{qt.fillStyle="#fff8e8",qt.fillRect(0,0,128,128),Im(qt,he,64,66,118)});ae.set(he,jt);let Tt=new cs({map:jt,gradientMap:h.gradientMap}),we=new Et(Wt,Tt);return we.userData={x:ht.x+(Kt-1)*.78,z:ht.z+.12},d.add(we),we}))}let Bt=Math.min(1,($-C)/420),V=_t?1-(1-Bt)**3:0;X.position.set(ht.x+wt*.14+V*1.7,ht.y+.08+Math.abs(wt)*.16+Math.sin(V*Math.PI)*.8,ht.z-V*.25),X.rotation.set(0,0,wt*.16-V*.3),W.forEach((he,Kt)=>{let jt=Math.max(0,1-($-C-120-Kt*90)/520);he.position.set(he.userData.x,ht.y+.36+Math.abs(Math.sin(jt*7))*jt*.8,he.userData.z),he.rotation.set(-.26+jt*9,(Kt-1)*-.1+jt*7,0),he.scale.setScalar(1.12)}),F.heading=0,F.update(lt,$,it?{kind:"shake",time:$}:_t?{mood:"happy"}:{})}let Wt=new qr(.56,.56,.56,3,.09),ae=new Map;function pe($){for(let lt=m.length-1;lt>=0;lt--){let it=m[lt];if($<it.at)continue;let _t=x.get(it.id)??{x:P.x-1.3,z:P.z},ht=x.get(it.target),wt=($-it.at)/it.duration;if(!ht||wt>=1){it.mesh?.removeFromParent(),m.splice(lt,1),ht&&it.hit&&(j(it.target).impact={value:it.hit,since:$,until:$+1050},it.hit==="flower"?l.hearts(ht.x,1.7*S,ht.z,7):l.burst(ht.x,1.4*S,ht.z,it.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}it.mesh||(it.mesh=it.icon==="card"?c():t.make(it.icon),it.mesh.scale.setScalar(it.icon==="card"?.72:2.1),d.add(it.mesh));let Ct=wt*wt*(3-2*wt);it.mesh.position.set(_t.x+(ht.x-_t.x)*Ct,.95+Math.sin(wt*Math.PI)*it.arc,_t.z+(ht.z-_t.z)*Ct),it.icon==="card"?it.mesh.rotation.set(-1.3,0,wt*6):it.mesh.rotation.set(wt*8,wt*5,0)}}function ct($,lt){if($.fanCount===lt||($.fanCount=lt,$.fan?.removeFromParent(),$.fan=null,!lt))return;let it=new oe;for(let _t=0;_t<lt;_t++){let ht=c(),wt=_t-(lt-1)/2;ht.position.set(wt*.14,-Math.abs(wt)*.02,_t*.008),ht.rotation.z=-wt*.17,it.add(ht)}it.scale.setScalar(.8),it.position.set(0,.55,.72),it.rotation.x=-.15,it.rotation.y=Math.PI,$.body.add(it),$.fan=it}function Rt($,lt){let it=new Set;a.begin(),v==="baucua"&&a.add(F.root.position.x,F.root.position.z,.8);let _t=0;for(let ht of T){let wt=x.get(ht.id),Ct=j(ht.id);if(!wt)continue;it.add(ht.id);let Bt=p.get(ht.id);Bt&&Bt.animal!==ht.animal&&(Bt.dispose(),p.delete(ht.id),Bt=null),Bt||(Bt=new _i(i,ht.animal),s.add(Bt.root),p.set(ht.id,Bt)),Bt.root.position.set(wt.x,.12,wt.z),Bt.root.scale.setScalar(S),Bt.heading=wt.heading,Bt.dress(ht.outfit),Bt.fade(ht.online);let V=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(ht.id),he=b?.status==="playing",Kt=he&&b.hands?.[ht.id],jt={};Ct.impact?.until>$?jt={kind:Ct.impact.value==="flower"?"smitten":"splat",time:$-Ct.impact.since}:V&&!R?jt={kind:"cheer",time:$}:Ct.cheering>$?jt={kind:"cheer",time:$-Ct.since}:Ct.toss&&$-Ct.toss<430?jt={kind:"toss",time:$-Ct.toss}:Ct.motion&&$-Ct.motion.start<650?jt={kind:Ct.motion.kind,time:$-Ct.motion.start}:Ct.dealing>$?jt={kind:"deal",time:$}:Ct.writing>$?jt={kind:"write",time:$}:Ct.emoji?.until>$?jt=Ct.emoji.value==="\u{1F44B}"?{kind:"wave",time:$}:Ct.emoji.value==="\u{1F389}"?{kind:"cheer",time:$-Ct.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Ct.emoji.value]??"happy"}:he&&b.turn===ht.id?jt={kind:Kt?"hold":"think",time:$}:Kt?jt={kind:"hold",time:$}:b?.status==="finished"&&b.winners?.length&&(jt={mood:"sleepy"});let Tt=jt.kind==="write"?"pen":"";Bt.gear!==Tt&&(Bt.gear=Tt,Bt.hold(Tt?bs.pen(t.pen.clone()):null)),ct(Bt,jt.kind==="hold"?Math.min(5,Kt):0),Bt.update(lt,$,jt),V&&Math.random()<lt*12&&l.confetti(wt.x,2.1*S,wt.z,2),a.add(wt.x,wt.z,.82*S+.1,.015);let we=he&&b.turn===ht.id,qt=we?1.06+Math.sin($/240)*.04:1;f.setMatrixAt(_t,M.makeScale(qt*S,1,qt*S).setPosition(wt.x,.06,wt.z)),f.setColorAt(_t++,new Gt(we?"#ffcf5c":"#f3e2bf")),ht.symbol=Ct.cheering>$?"\u{1F389} Kinh!":Ct.impact?.until>$?Xs[Ct.impact.value].impact:Ct.emoji?.until>$?Ct.emoji.value:V?"\u{1F3C6}":""}f.count=_t,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),a.end();for(let[ht,wt]of p)it.has(ht)||(wt.dispose(),p.delete(ht))}return{update:At,effect:Ht,resize($){Math.abs($-o.aspect)<.005||(o.aspect=$,o.updateProjectionMatrix(),v&&Pt())},render($,lt){if(!v)return;let{now:it,delta:_t}=lt;R=lt.still,Rt(it,_t),yt(it),Vt(it),Se(it,_t),pe(it),l.update(_t),lt.marks?.(T.map(ht=>{let wt=x.get(ht.id);return!ht.symbol||!wt?null:(_.set(wt.x,2.3*S,wt.z).project(o),{id:ht.id,text:ht.symbol,x:(_.x+1)*50,y:Math.max(4,(1-_.y)*50)})}).filter(Boolean)),$.setClearColor(0,0),$.render(s,o)}}}function Um(i){let t=new Map,e=0;function n(o,a){let l=t.get(o);if(!l){let c=document.createElement("div");c.className="tag "+a,i.append(c),l={element:c,text:null},t.set(o,l)}return l.frame=e,l}let s=(o,a)=>{o.text!==a&&(o.text=a,o.element.textContent=a)},r=(o,a,l)=>{o.element.style.transform="translate3d("+a.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)"};return{begin(){e++},name(o,a,l){let c=n("n"+o.id,"tag-name"+(l?" own":""));s(c,o.name),r(c,a.x,a.y),c.element.style.opacity=o.online?"":".55"},speech(o,a,l,c,u){let d=n("s"+o,"tag-speech"+(c?" own":""));s(d,l),r(d,Math.max(88,Math.min(u-88,a.x)),Math.max(74,a.y-24))},mark(o,a,l,c){let u=n("m"+o,"tag-mark");s(u,l),r(u,a.x+(c?58:0),a.y-20)},place(o,a,l){let c=n("p"+o,"tag-place");s(c,l),r(c,a.x,a.y)},end(){for(let[o,a]of t)a.frame!==e&&(a.element.remove(),t.delete(o))},clear(){for(let{element:o}of t.values())o.remove();t.clear()}}}var Fm={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var $r=.3,Om=.52,Un=(i,t,e=.03,n=7)=>{let s=new L(...i),r=new L(...t);return new be(e,e,s.distanceTo(r),n).applyQuaternion(new De().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Bm=(i,t=.62)=>[[Ft(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,i),"#6b4a35"]],Sv=Dt([[new me($r,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new me($r-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(i=>[new be(.009,.009,$r*1.9,4).rotateX(i*Math.PI/4),"#e8e4d8"]),[Ft(.05,0,0,0,7),"#c9c4b6"]]),Ev=Dt([[Un([-.1,0,0],[.1,0,0],.02),"#8a8794"],[Un([.1,0,0],[.1,.13,0],.017),"#8a8794"],[Un([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[St(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[St(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),km={};function wv(i){let{frame:t,trim:e}=Fm[i],n=i==="tandem"?.2:0,s=-Om-n,r=Om,o=[[Un([0,.3,s],[0,.62,s+.3],.03),t],[Un([0,.3,0],[0,.58,-.18],.034),t],[Un([0,.3,0],[0,.72,r-.16],.036),t],[Un([0,.58,-.18],[0,.7,r-.17],.03),t],[Un([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(a=>[Un([a,.3,r],[a*.5,.84,r-.2],.022),"#d8d4c8"]),[Un([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[Un([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(a=>[Ft(.04,a,.95,r-.32,8),e]),...Bm(-.18),...n?[...Bm(-.62,.6),[Un([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[Un([0,.6,-.3],[0,.84,-.4],.02),t]]:[[St(.26,.06,.36,0,.56,-.56,.03),e],[Un([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(a=>[new me($r+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,a),e]),[Ft(.055,0,.84,r-.1,8),"#fff6c8"]];return i==="basket"&&(o.push([xt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[xt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((a,l)=>o.push([Ft(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),a]))),n&&o.push([Ft(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),km[i]??={body:Dt(o),back:s,front:r}}var zm;function Hm(i){zm??=Qt({vertexColors:!0});let{body:t,back:e,front:n}=km[i]??wv(i),s=new oe,r=l=>{let c=new Et(l,zm);return c.castShadow=!0,s.add(c),c};r(t);let o=[n,e].map(l=>{let c=r(Sv);return c.position.set(0,$r,l),c}),a=r(Ev);return a.position.set(0,.3,0),{id:i,root:s,spin:0,roll(l){this.spin+=l/$r;for(let c of o)c.rotation.x=this.spin;a.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var ns={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Es={x:2590,r:1.75,low:.9,from:-212,to:-160},Tv=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(i,t)=>{let e=t/12*Math.PI*2;return[Es.x-Math.sin(e)*Es.r*40,Es.from+(Es.to-Es.from)*t/12,Es.low+Es.r-Math.cos(e)*Es.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],Gm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Jc=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},of;function af(){if(of)return of;let i=Tv.map(([h,f,p,y])=>({p:[h/40,p,f/40],up:y??[0,1,0]})),t=i.length,e=[];for(let h=0;h<t;h++){let[f,p,y,m]=[-1,0,1,2].map(g=>i[(h+g+t)%t]);for(let g=0;g<40;g++){let _=g/40,M=_*_,v=M*_;e.push({p:p.p.map((T,b)=>.5*(2*p.p[b]+(y.p[b]-f.p[b])*_+(2*f.p[b]-5*p.p[b]+4*y.p[b]-m.p[b])*M+(3*p.p[b]-f.p[b]-3*y.p[b]+m.p[b])*v)),up:p.up.map((T,b)=>T+(y.up[b]-T)*_)})}}let n=0;e.forEach((h,f)=>{h.s=n;let p=e[(f+1)%e.length];n+=Math.hypot(...p.p.map((y,m)=>y-h.p[m]))});let s=1200,r=[];for(let h=0,f=0;h<s;h++){let p=h/s*n;for(;f<e.length-1&&e[f+1].s<=p;)f++;let y=e[f],m=e[(f+1)%e.length],g=(p-y.s)/((f+1<e.length?m.s:n)-y.s);r.push({p:y.p.map((_,M)=>_+(m.p[M]-_)*g),up:y.up.map((_,M)=>_+(m.up[M]-_)*g)})}let o=h=>r[(h+s)%s];r.forEach((h,f)=>{h.t=Jc(o(f+2).p.map((p,y)=>p-o(f-2).p[y]))});let a=r.map((h,f)=>{let p=o(f+14).t.map((y,m)=>y-o(f-14).t[m]);return[p[0],0,p[2]]});r.forEach((h,f)=>{let p=Math.max(0,h.up[1]),y=h.up.map((g,_)=>g+a[f][_]*.75*p),m=Jc(Gm(h.t,y));h.u=Gm(m,h.t)});let l=r.reduce((h,{p:f},p)=>f[1]>r[h].p[1]?p:h,0),c=r[l].p[1],u=[0],d=n/s;for(let h=0;h<s;h++){let f=h*d,p=n-f,y=h<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[h].p[1]-(h-l)/s*.8)));y=Math.min(y,.35+Math.sqrt(2*1.1*f),.3+Math.sqrt(2*1.7*p)),u.push(u[h]+d/y)}return of={length:n,count:s,samples:r,times:u,duration:u[s]*1e3}}var Vm=()=>af();function lf(i){let{times:t,count:e,length:n}=af(),s=i/1e3;if(s<=0)return 0;if(s>=t[e])return n;let r=0,o=e;for(;o-r>1;){let a=r+o>>1;t[a]<=s?r=a:o=a}return(r+(s-t[r])/(t[o]-t[r]))/e*n}function Wm(i){let{length:t,count:e,samples:n}=af(),s=(i%t+t)%t/t*e,r=Math.floor(s),o=s-r,a=n[r%e],l=n[(r+1)%e],c=u=>a[u].map((d,h)=>d+(l[u][h]-d)*o);return{p:c("p"),t:Jc(c("t")),u:Jc(c("u"))}}var Xm=1.28,qm=i=>({car:Math.floor(i/2),side:i%2?-1:1}),Oi=Array.from({length:6},(i,t)=>({x:2424+t*38.5,y:622,targetY:335}));var xw=5*6e4,cf=(i,t)=>{let e=ys(i),n=ys(i+.01),s=Math.hypot(n.x-e.x,n.y-e.y);return{x:e.x+(n.y-e.y)/s*t,y:e.y-(n.x-e.x)/s*t}},Ym=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([i,t])=>cf(i,t)),Kc=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([i,t])=>({...cf(i,t),r:25}));var yw=Array.from({length:6},(i,t)=>cf(-.05-Math.floor(t/2)*.075,t%2?-17:17));var _w=sm.bike;var ws=8,Av=45e3,js={x:3060,y:480,r:5.4,hub:6.7};function Zm(i){let t=Math.max(0,Math.min(1,i/Av)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var hf=(i,t)=>{let e=t+i/ws*Math.PI*2;return{x:Math.sin(e)*js.r,h:js.hub-Math.cos(e)*js.r}},$m=i=>[0,1,ws-1][Math.floor(i/2)],Yn={left:2562,top:712,right:2918,bottom:888};var Mw=Array.from({length:6},(i,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((Yn.left+Yn.right)/2+Math.cos(e)*125),y:Math.round((Yn.top+Yn.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var Jm=Array.from({length:15},(i,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var Km=[-34,0,34].map(i=>({x:ei.toss.x+i,y:ei.toss.y-18}));var uf=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],jc=(i,t,e=.05,n=6)=>{let s=new L(...i),r=new L(...t);return new be(e,e,s.distanceTo(r),n).applyQuaternion(new De().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Rv={t:[0,0,1],u:[0,1,0]};function Cv(i){let{r:t,hub:e}=js,n=new oe,s=new oe,r=Mt(js.x),o=bt(js.y);n.position.set(r,0,o);let a=[];for(let d of[-1,1]){for(let h of[-1,1])a.push([jc([h*2.6,0,d*.95],[0,e,d*.7],.12,8),"#fff6e8"],[xt(.32,.38,.16,h*2.6,.08,d*.95,10),"#e9e2cf"]);a.push([jc([-1.35,e*.48,d*.83],[1.35,e*.48,d*.83],.06),"#ff8fae"])}a.push([St(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[St(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new Et(Dt(a),i),c=[[xt(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[Ft(.34,0,0,.86,12),"#ff6f91"]];for(let d of[-.55,.55]){c.push([new me(t,.075,6,56).translate(0,0,d),"#ff6f91"],[new me(t*.62,.05,5,40).translate(0,0,d),"#7fd0e8"]);for(let h=0;h<ws;h++){let f=h/ws*Math.PI*2;c.push([jc([0,0,d],[Math.sin(f)*t,-Math.cos(f)*t,d],.045),"#fff6e8"],[Ft(.1,Math.sin(f+.39)*t,-Math.cos(f+.39)*t,d*1.12,7),uf[h%6]])}}for(let d=0;d<ws;d++){let h=d/ws*Math.PI*2;c.push([jc([Math.sin(h)*t,-Math.cos(h)*t,-.6],[Math.sin(h)*t,-Math.cos(h)*t,.6],.05),"#8a8794"])}s.add(new Et(Dt(c),i)),s.position.y=e;let u=Array.from({length:ws},(d,h)=>{let f=uf[h%6],p=new Et(Dt([[new be(.62,.5,.5,14).translate(0,-.98,0),f],[new me(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[xt(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(y=>[xt(.03,.03,.85,Math.cos(y*1.571+.785)*.55,-.32,Math.sin(y*1.571+.785)*.55,5),"#fff6e8"]),[new Le(.8,.42,14).translate(0,.28,0),f],[Ft(.09,0,.52,0,7),"#ffd35e"]]),i);return n.add(p),p});return n.add(l,s),n.traverse(d=>{d.castShadow=d.isMesh}),{group:n,spin:s,cars:u,x:r,z:o}}function Pv(i,t){let e=new Et(Dt([[St(.86,.2,1.1,0,.22,0,.1),t],[new on(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new on(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(n=>[new on(.1,.95,4,8).rotateX(Math.PI/2).translate(n*.46,.16,0),"#4b4550"]),[St(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[St(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(n=>[Ft(.085,n*.25,.38,.56,8),"#fff2a8"]),[new me(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[xt(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[Ft(.07,0,1.9,-.5,7),"#ffd35e"]]),i);return e.castShadow=!0,e}var mn={x:ei.toss.x,y:465,top:.78};function Iv(i){let t=Mt(mn.x),e=bt(mn.y),n=[[St(3.1,.1,1.7,t,mn.top-.05,e,.04),"#fff1cf"],[St(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,o)=>[St(.25,.7,1.57,t-1.25+o*.5,.35,e,.03),"#fff6e8"])];Jm.forEach((r,o)=>{let a=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][o%3];n.push([xt(.095,.105,.22,a,mn.top+.11,l,10),c],[xt(.036,.09,.1,a,mn.top+.27,l,10),c],[xt(.036,.036,.12,a,mn.top+.37,l,8),c],[xt(.044,.044,.04,a,mn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])n.push([xt(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);n.push([St(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)n.push([St(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[Ft(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,o)=>{let a=t-1.25+o*.5,l=1.76,c=e-.93;n.push([Ft(.15,a,l+.13,c,10),r],[Ft(.14,a,l+.36,c+.02,10),r],...[-1,1].flatMap(u=>[[Ft(.055,a+u*.1,l+.48,c,7),r],[Ft(.02,a+u*.05,l+.39,c+.145,5),"#33303a"]]),[Ft(.045,a,l+.33,c+.14,7),"#fff6e8"])});let s=new Et(Dt(n),i);return s.castShadow=s.receiveShadow=!0,s}function jm(i,t){let e=new oe,n=Cv(i),s=Iv(i),r=uf.map(b=>Pv(i,b)),o=(Yn.right-Yn.left)/de,a=(Yn.bottom-Yn.top)/de,l={x:Mt((Yn.left+Yn.right)/2),z:bt((Yn.top+Yn.bottom)/2)},c=[[St(o+.5,.05,a+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let b=0;b<9;b++)for(let x=0;x<4;x++)(b+x)%2&&c.push([St(o/9,.052,a/4,l.x+(b-4)*o/9,.012,l.z+(x-1.5)*a/4,.01),"#6b7a99"]);let u=new Et(Dt(c),i);u.receiveShadow=!0;let d=new Ie(new me(.135,.026,7,20).rotateX(Math.PI/2),i.clone(),40),h=new Gt;d.material.vertexColors=!1;for(let b=0;b<40;b++)d.setColorAt(b,h.set(["#ff5d7a","#ffb52e","#4fb0ea"][b%3]));d.count=0,d.frustumCulled=!1,d.castShadow=!0,e.add(n.group,s,u,d,...r);let f=new Xt,p=new De,y=new zn,m=new L(1,1,1),g=new L,_=new WeakSet,M=0,v=[],T=({x:b,y:x},S)=>g.set(Mt(mn.x)+b,S,bt(mn.y)-x);return{group:e,karts:r,moving:[n.spin,...n.cars,...r,d],get cars(){return v},aimPoint:b=>T(b,mn.top+.36).clone(),seat(b,x){if(b.fun?.kind==="wheel"&&b.fun.seat!==void 0){let{x:P,h:E}=hf($m(b.fun.seat),M);return{rails:Rv,position:new L(n.x+P+(b.fun.seat%2?.24:-.24),E-.72,n.z)}}let S=b.fun?.kind==="karts"&&v.find(({id:P})=>P===b.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new L(Mt(S.x)-Math.sin(S.a)*.12,.3,bt(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(b,x,S,P){let{kind:E}=b.fun,R=Math.max(1,1.75/S);if(E==="wheel"){let{position:U}=this.seat(b);if(!x)return{eye:new L(n.x,7,n.z+21*R),look:new L(n.x,6.2,n.z),fov:38,reach:26,far:!0};let I=-2.05+Math.sin(P/9e3)*.75;return{eye:U.clone().add(new L(0,.95,.3)),look:U.clone().add(new L(Math.sin(I)*20,-3.4-U.y*.28,Math.cos(I)*-20+8)),fov:52,reach:66,far:!0}}if(E==="karts")return{eye:new L(l.x,10.4*R,l.z+8.6*R),look:new L(l.x,0,l.z+.35),fov:34,reach:17};if(E==="toss")return{eye:new L(Mt(mn.x)+.1,3.35,bt(mn.y)+3.7*Math.max(1,1.2/S)),look:new L(Mt(mn.x),.98,bt(mn.y)-.12),fov:32}},update(b,x,S){let{state:P,fair:E}=x;M=P.wheel.phase==="run"?Zm(S-P.wheel.startedAt):0,n.spin.rotation.z=M,n.cars.forEach((U,I)=>{let{x:B,h:G}=hf(I,M);U.position.set(B,G,0),U.rotation.z=Math.sin(b/900+I)*.035}),{cars:v}=E,r.forEach((U,I)=>{let B=v.find(({spot:W})=>W===I),G=!B;U.position.set(G?l.x-2.6+I*1.04:Mt(B.x),.02,G?l.z-a/2+.75:bt(B.y)),U.rotation.y=G?0:B.a,U.visible=!G||!v.length});for(let U of E.bumps)_.has(U)||(_.add(U),t.burst(Mt(U.x),.5,bt(U.y),["#ffe27a","#ffffff","#ff9d6b"],8));let R=0;for(let[U,{thrown:I}]of Object.entries(P.toss))I.forEach((B,G)=>{if(R>=36||E.rings.some(k=>k.id===U&&k.index===G))return;let W=B.bottle<0&&(Math.abs(B.x)>1.5||Math.abs(B.y)>.8);d.setMatrixAt(R++,f.compose(T(B,B.bottle>=0?mn.top+.25:W?.04:mn.top+.03),p.setFromEuler(y.set(B.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:U,hit:I,started:B,caught:G}of E.rings){let W=Math.min(1,(b-B)/520),k=Km[U],C=T(I,mn.top+(G?.3:.04)).clone(),F=g.set(Mt(k.x),.85,bt(k.y)-.4).lerp(C,W);F.y+=Math.sin(W*Math.PI)*.85,d.setMatrixAt(R++,f.compose(F,p.setFromEuler(y.set(Math.sin(W*9)*.25*(1-W),W*9,0)),m))}d.count=R,d.instanceMatrix.needsUpdate=!0}}}var xf=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function Lv([i,t,e,n],s){let r=[],o=(a,l,c,u)=>{let d=Math.hypot(c-a,u-l),h=Math.max(1,Math.round(d/46)),f=Math.abs(u-l)>1?Math.PI/2:0;for(let p=0;p<h;p++){let y=a+(c-a)*(p+.5)/h,m=l+(u-l)*(p+.5)/h;if(s&&Math.abs(m-n)<2&&Math.abs(y-s.x)<s.half)continue;let g=d/h/de;for(let _ of[.22,.46])r.push([new tn(g,.07,.05).rotateY(f).translate(Mt(y),_,bt(m)),"#fff6e8"]);r.push([new tn(.12,.66,.08).rotateY(f).translate(Mt(y),.33,bt(m)),xf[p%5]],[Ft(.075,Mt(y),.7,bt(m),6),"#fff6e8"])}};return o(i,t,e,t),o(i,n,e,n),o(i,t,i,n),o(e,t,e,n),Dt(r)}function pa({label:i,icon:t,x:e,y:n},s){let r=new oe,o=t+" "+i,a=new Et(Dt([[xt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[xt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[St(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...xf.map((c,u)=>[Ft(.09,-.8+u*.4,1.74,0,8),c])]),s),l=new Et(new en(1.84,.4),$s(o,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),a.castShadow=!0,r.add(a,l),r.position.set(Mt(e),0,bt(n)),r}function Dv(i){let e=(c,u,d,h)=>{let f=[],p=[],y=[],m=new Gt;for(let _=0;_<=120;_++){let M=_/120*Math.PI*2,v=ys(M),T=ys(M+.01),b=Math.hypot(T.x-v.x,T.y-v.y),x=(T.y-v.y)/b,S=-(T.x-v.x)/b;for(let P of[c,u])f.push(Mt(v.x+x*P),d,bt(v.y+S*P)),m.set(h[_%h.length]).toArray(p,p.length);_<120&&y.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}let g=new Re;return g.setAttribute("position",new re(f,3)),g.setAttribute("color",new re(p,3)),g.setIndex(y),g.computeVertexNormals(),g},n=new oe,s=new Vn({vertexColors:!0,side:fn}),{half:r}=xi,o=c=>{let u=new Et(c,s);u.receiveShadow=!0,n.add(u)};o(e(-r,r,.012,["#e9bd90","#e6b888"])),o(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),o(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let a=ys(0),l=[];for(let c=0;c<14;c++)for(let u=0;u<2;u++)l.push([new tn(.17,.012,.165).translate(Mt(a.x)+u*.17,.024,bt(a.y)+(c-6.5)*.165),(c+u)%2?"#3a3542":"#ffffff"]);return n.add(new Et(Dt(l),i)),n}var th=900/2/de,eh=560/2/de,pf=i=>new L(i[0]-th,i[1],i[2]-eh),Nv=new Xt,ff=new L,Qc=new L,da=new L;function mf(i,{t,u:e}){Qc.set(...t),da.set(...e),ff.crossVectors(da,Qc).normalize(),da.crossVectors(Qc,ff),i.quaternion.setFromRotationMatrix(Nv.makeBasis(ff,da,Qc))}function Qm(i,t,e,n,s,r){let o=[],a=[],l=[],c=[],u=Math.floor(i.length/t);for(let h=0;h<u;h++){let{p:f,t:p,u:y}=i[h*t],m=[y[1]*p[2]-y[2]*p[1],y[2]*p[0]-y[0]*p[2],y[0]*p[1]-y[1]*p[0]],g=s(f,m,y);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,v=m.map((b,x)=>b*Math.cos(M)+y[x]*Math.sin(M));o.push(g[0]+v[0]*n-th,g[1]+v[1]*n,g[2]+v[2]*n-eh),a.push(...v);let T=(h+1)%u;l.push(h*e+_,h*e+(_+1)%e,T*e+_,h*e+(_+1)%e,T*e+(_+1)%e,T*e+_)}}let d=new Re;return d.setAttribute("position",new re(o,3)),d.setAttribute("normal",new re(a,3)),d.setIndex(l),[d,r]}var df=.27;function Uv(i){let t=new oe,{samples:e,length:n}=Vm(),s=e.length/n,r=(M,v,T,b,x)=>M.map((S,P)=>S+v[P]*b+T[P]*x),o=[...[-df,df].map(M=>Qm(e,3,5,.05,(v,T,b)=>r(v,T,b,M,0),"#ff6f91")),Qm(e,4,5,.075,(M,v,T)=>r(M,v,T,0,-.2),"#ffd35e")],a=new Xt,l=new rn;for(let M=0;M<n;M+=.62){let v=e[Math.floor(M*s)%e.length];mf(l,v),l.position.copy(pf(v.p)),l.updateMatrix(),o.push([new tn(df*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<n;M+=2.1){let{p:v,u:T}=e[Math.floor(M*s)%e.length],b=v[1]-.22;T[1]<.55||b<.5||e.some(({p:x})=>x[1]<v[1]-.8&&Math.hypot(x[0]-v[0],x[2]-v[2])<.5)||c.push([xt(.07,.1,b,v[0]-th,b/2,v[2]-eh,7),"#8fd8f5"],[xt(.2,.24,.1,v[0]-th,.05,v[2]-eh,9),"#e9e2cf"])}let u=new Et(Dt(o),i),d=new Et(Dt(c),i);u.castShadow=d.castShadow=!0;let h=Mt(2730),f=bt(97),p=[];for(let M=0;M<12;M++)p.push([St(.5,.07,2,h-2.75+M*.5,2.75,f-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[Ft(.25,h-2.75+M*.5,2.72,f+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let y=new Et(Dt([[St(6.4,.62,.8,h,.31,f+.12,.06),"#f3d79b"],[St(6.4,.1,.86,h,.64,f+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[xt(.06,.07,2.7,h+M,1.35,f+.3,8),"#fff6e8"],[xt(.06,.07,2.7,h+M,1.35,f-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[St(1.6,.2*(3-M),.3,h-.25,.1*(3-M),f+.68+M*.28,.03),"#dba872"])]),i);y.castShadow=y.receiveShadow=!0,t.add(u,d,y);let m=Dt([[St(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[St(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[St(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[St(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[xt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new me(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=Dt([[Ft(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new Le(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[Ft(.07,M*.17,.42,.92,8),"#2f2a3a"],[Ft(.025,M*.17-.02,.45,.98,6),"#ffffff"],[Ft(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[Ft(.045,0,.33,.96,7),"#ff7a93"]]),_=[0,1,2].map(M=>{let v=new oe,T=b=>{let x=new Et(b,i);x.castShadow=!0,v.add(x)};return T(m),M||T(g),t.add(v),v});return{group:t,cars:_,matrix:a}}var gf=1.35,Jr=.85;function Fv(i){let t=new oe,n=Dt([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,y)=>[new be(Jr*(1-y/10),Jr*(1-y/10),.05,30).rotateX(Math.PI/2).translate(0,gf,-.03+y*.006),p]),[new be(Jr+.06,Jr+.06,.12,30).rotateX(Math.PI/2).translate(0,gf,-.09),"#e3c07f"],...[-1,1].map(p=>[xt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[xt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Ie(n,i,Oi.length),r=new Xt;Oi.forEach(({x:p,targetY:y},m)=>s.setMatrixAt(m,r.setPosition(Mt(p),0,bt(y)))),s.computeBoundingSphere(),s.castShadow=!0;let[o,a,l,c]=ei.archery.yard,u=(o+l)/2,d=new Et(Dt([...Array.from({length:5},(p,y)=>[St(1.25,1.1,.7,Mt(o+24+y*48),.55,bt(a+12),.2,1),y%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,y)=>[St(1.25,.8,.6,Mt(o+48+y*48),1.45,bt(a+10),.2,1),"#e3bb5f"]),[St((l-o)/de,.1,.3,Mt(u),.86,bt(c+6),.04),"#dba872"],...[o+8,u,l-8].map(p=>[xt(.06,.07,.84,Mt(p),.42,bt(c+6),8),"#96633f"]),...Oi.map(({x:p},y)=>[new di(.36,20).rotateX(-Math.PI/2).translate(Mt(p),.014,bt(622)),xf[y%5]])]),i);d.castShadow=d.receiveShadow=!0;let h=new Et(Dt([[xt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[Ft(.07,0,2.62,0,7),"#ff5d4d"]]),i),f=new Et(new Le(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Vn({color:"#ff8f3a",side:fn}));return h.position.set(Mt(o-6),0,bt(470)),f.position.set(Mt(o-6),2.4,bt(470)),t.add(s,d,h,f),{group:t,ribbon:f}}var yf=()=>Dt([[xt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new Le(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(i=>[new tn(.006,.09,.16).translate(0,.045,-.32).rotateZ(i*2.094),i?"#fff6e8":"#ff5d4d"])]);function t0(i,t,e){let n=new oe,s=Qt({vertexColors:!0});for(let{yard:R}of Object.values(ei))if(R){let U=new Et(Lv(R),s);U.castShadow=!0,n.add(U)}for(let R of Object.values(ei))n.add(pa({...R,x:R.sign?.[0]??R.x-74,y:R.sign?.[1]??R.y-14},s));let r=Uv(s),o=Fv(s),a=jm(s,e);n.add(Dv(s),r.group,o.group,a.group);let l=new Ie(new di(1,22).rotateX(-Math.PI/2),new Vn({color:"#7a5335"}),Kc.length),c=new Ie(new di(1,14).rotateX(-Math.PI/2),new ke({color:"#a97650"}),Kc.length),u=new Xt;Kc.forEach(({x:R,y:U,r:I},B)=>{l.setMatrixAt(B,u.makeScale(I/de*1.1,1,I/de*.86).setPosition(Mt(R),.02,bt(U))),c.setMatrixAt(B,u.makeScale(I/de*.5,1,I/de*.26).setPosition(Mt(R)-.1,.026,bt(U)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let d=new pi(new Tn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([R,U])=>new gt(R,U))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),h=new ke({color:"#ffd52e"}),f=Ym.map(({x:R,y:U})=>{let I=new Et(d,h);return I.position.set(Mt(R),.7,bt(U)),I.moves=!0,n.add(I),I});n.add(l,c);let p=yf(),y=new Ie(p,s,48);y.count=0,y.frustumCulled=!1,n.add(y);let m=new Set([...a.moving,...r.cars,o.ribbon,...f]);n.traverse(R=>{!m.has(R)&&!m.has(R.parent)&&(R.matrixAutoUpdate=!1,R.updateMatrix())}),t.add(n);let g=new Xt,_=new De,M=new L(1,1,1),v=new L,T=new L,b=new L(0,0,1),x=null,S=0,P=(R,U,I)=>v.set(Mt(Oi[R].x)+U*Jr,gf+I*Jr,bt(Oi[R].targetY)+.04),E=R=>Wm(S+1.6-R*Xm);return{group:n,orient:mf,speed:0,get cars(){return a.cars},aimPoint:({kind:R,lane:U},I)=>R==="toss"?a.aimPoint(I):P(U,I.x,I.y).clone(),seat(R){if(R.fun?.kind!=="coaster"||R.fun.seat===void 0)return a.seat(R);let{car:U,side:I}=qm(R.fun.seat),B=E(U),{p:G,t:W,u:k}=B,C=[k[1]*W[2]-k[2]*W[1],k[2]*W[0]-k[0]*W[2],k[0]*W[1]-k[1]*W[0]];return{rails:B,position:pf(G.map((F,X)=>F+C[X]*I*.25+k[X]*.22-W[X]*.12))}},shot(R,U,I,B){if(!R?.fun)return null;if(["wheel","karts","toss"].includes(R.fun.kind))return a.shot(R,U,I,B);if(R.fun.kind==="archery"){let X=Mt(R.x),ot=bt(R.y);return{eye:new L(X+.66,1.95,ot+2.5),look:new L(Mt(Oi[R.fun.lane].x)+.12,1.15,bt(Oi[R.fun.lane].targetY)),fov:25}}let G=this.seat(R);if(!G)return null;let{t:W,u:k}=G.rails,C=T.set(...W),F=new L(...k);return U?{eye:G.position.clone().addScaledVector(F,1.08).addScaledVector(C,.16),look:G.position.clone().addScaledVector(C,6).addScaledVector(F,.5),up:F,fov:62,reach:26,quick:!0}:{eye:G.position.clone().add(new L(0,4.4,10.5)),look:G.position.clone(),fov:34,reach:20}},update(R,U,I,B){if(x=I?.state,n.visible=U.x>24&&U.z<44,!n.visible||!x)return;a.update(R,I,B),S=x.coaster.phase==="run"?lf(B-x.coaster.startedAt):0,this.speed=x.coaster.phase==="run"?(lf(B-x.coaster.startedAt+200)-S)*5:0,r.cars.forEach((k,C)=>{let F=E(C);k.position.copy(pf(F.p)).addScaledVector(da.set(...F.u),.02),mf(k,F)});let G=I.own?.wind??Math.sin(R/5e3)*.5;o.ribbon.rotation.set(0,G<0?0:Math.PI,0),o.ribbon.scale.set(.35+Math.abs(G)*.8,1,1),o.ribbon.rotation.y+=Math.sin(R/130)*.12,f.forEach((k,C)=>{k.visible=B>=x.race.taken[C],k.rotation.y=R/420+C,k.position.y=.7+Math.sin(R/260+C)*.08});let W=0;for(let{lane:k,hits:C}of Object.values(x.archery))C.forEach(({x:F,y:X},ot)=>{if(W>=40||I.flights.some(Pt=>Pt.lane===k&&Pt.index===ot))return;let pt=P(k,F,X);Math.hypot(F,X)>1.05&&(pt.z-=1.1,pt.y=Math.min(pt.y,.5)),y.setMatrixAt(W++,g.compose(pt.add(T.set(0,0,.24)),_.setFromUnitVectors(b,T.set(.05*(ot-2),-.12,-1).normalize()),M))});for(let{lane:k,hit:C,started:F}of I.flights){let X=Math.min(1,(R-F)/380),ot=P(k,C.x,C.y).clone(),pt=T.set(Mt(Oi[k].x),1.05,bt(Oi[k].y)-.5).clone(),Pt=pt.clone().lerp(ot,X);Pt.y+=Math.sin(X*Math.PI)*.35,y.setMatrixAt(W++,g.compose(Pt,_.setFromUnitVectors(b,ot.sub(pt).normalize()),M))}y.count=W,y.instanceMatrix.needsUpdate=!0}}}var ma=(i,t,e=.03,n=6)=>{let s=new L(...i),r=new L(...t);return new be(e,e,s.distanceTo(r),n).applyQuaternion(new De().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function e0(i,t,e,n=0){let o=[],a=[];for(let c=0;c<=14;c++){let u=c/14*2-1,d=(i+n)*Math.pow(Math.max(0,1-Math.abs(u)**2.6),.62)+.015,h=Math.max(0,Math.abs(u)-.35)**2*.42,f=(e+n)*(1-Math.abs(u)**4*.75);for(let p=0;p<=9;p++){let y=Math.PI+p/9*Math.PI;o.push(Math.cos(y)*d,h+e+Math.sin(y)*f,u*(t+n))}}for(let c=0;c<14;c++)for(let u=0;u<9;u++){let d=c*10+u,h=d+9+1;a.push(d,h,d+1,d+1,h,h+1)}let l=new Re;return l.setAttribute("position",new re(o,3)),l.setIndex(n<0?a.reverse():a),l.computeVertexNormals(),l}var Ov=(i,t,e,n)=>{let s=[];for(let r of[1,-1])for(let o=0;o<20;o++){let a=(o/20*2-1)*r;s.push(new L(r*(i*Math.pow(Math.max(0,1-Math.abs(a)**2.6),.62)+.015),Math.max(0,Math.abs(a)-.35)**2*.42+e,a*t))}return new zo(new Ur(s,!0),60,n,6,!0)},n0,i0,Bv=()=>(n0??=Dt([[e0(.62,1.35,.42),"#f2f7fa"],[e0(.62,1.35,.42,-.05),"#c98f5e"],[Ov(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((i,t)=>[St(t===2?.86:1.08,.06,.26,0,.3,i,.025),"#e8b679"]),[Ft(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(i=>[xt(.05,.05,.1,i*.62,.46,-.1,8),"#8a8794"])]),i0??=Dt([[ma([-.35,0,0],[1.25,0,0],.028),"#dba872"],[St(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:n0,oarShape:i0}),nh=Qt({vertexColors:!0,side:fn});function Mf(){let{boatShape:i,oarShape:t}=Bv(),e=new oe,n=new Et(i,nh);n.castShadow=!0;let s=[1,-1].map(o=>{let a=new oe,l=new Et(t,nh);return o<0&&(l.rotation.y=Math.PI),a.position.set(o*.6,.5,-.1),a.add(l),e.add(a),{holder:a,k:o}});e.add(n);let r=0;return{root:e,id:"boat",roll(o){r+=o*2.6},get stroke(){return r},row(o){for(let{holder:a,k:l}of s)a.rotation.y=l*Math.sin(r)*.55,a.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(o/760)*.035,e.rotation.x=Math.sin(o/990)*.025},dispose(){e.removeFromParent()}}}var Qs={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},vf=-.02,_f="#edd49c",s0="#dcbd80";function zv(i){let t=(n,s,r,o)=>[[xt(o*.86,o,r,n,r/2,s,12),_f],[xt(o,o*.9,.07,n,r+.02,s,12),s0],...i>3?[[new Le(o*.95,.24,12).translate(n,r+.17,s),"#f4e0b0"]]:[]],e=[[new ue(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+i*.04,.12,.5+i*.03),s0],[St(.62,.26,.5,0,.2,0,.06),_f]];return i>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),i>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[St(.5,.16,.12,0,.42,.2,.03),_f]),i>3&&e.push(...t(0,0,.82,.2),[St(.17,.24,.03,0,.16,.265,.02),"#a98654"]),i>4&&e.push([xt(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[St(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(n=>[Ft(.05,n,.84,.2,7),"#ffb7a3"]),[Ft(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),Dt(e)}function r0(i,t){let e=new oe,n=_=>Mt(_),s=_=>bt(_),r=1.75,o=(_,M,v,T)=>[St(Math.abs(v-_)/de+.07,.02,Math.abs(T-M)/de+.07,n((_+v)/2),.018,s((M+T)/2),.005),"#ffffff"],a=s(qe.top),l=s(qe.bottom),c=n(qe.net),u=[o(qe.left,qe.top,qe.right,qe.top),o(qe.left,qe.bottom,qe.right,qe.bottom),o(qe.left,qe.top,qe.left,qe.bottom),o(qe.right,qe.top,qe.right,qe.bottom),...[a-.25,l+.25].flatMap(_=>[[xt(.06,.075,r,c,r/2,_,9),"#5fb3f0"],[Ft(.09,c,r+.02,_,8),"#ffd35e"]]),[ma([c,r-.06,a-.25],[c,r-.06,l+.25],.028),"#ffffff"],[ma([c,r-.62,a-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let _=1;_<16;_++){let M=a-.25+(l-a+.5)*_/16;u.push([ma([c,r-.62,M],[c,r-.06,M],.009,4),"#ffffff"])}for(let _=1;_<4;_++)u.push([ma([c,r-.06-_*.14,a-.25],[c,r-.06-_*.14,l+.25],.009,4),"#ffffff"]);let d=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[_,M,v]of d){u.push([xt(.035,.04,2,n(_),1,s(M),7),"#fff6e8"],[Ft(.06,n(_),2.06,s(M),7),v],[St(.74,.03,1.5,n(_)+.72,.03,s(M)+.2,.01),v],[St(.74,.034,.22,n(_)+.72,.034,s(M)+.55,.01),"#fff6e8"],[St(.74,.034,.22,n(_)+.72,.034,s(M)-.1,.01),"#fff6e8"]);for(let T=0;T<8;T++)u.push([new ue(1.15,5,5,T*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(n(_),1.42,s(M)),T%2?"#fff6e8":v])}let h=new Et(Dt(u),Xn(Qt({vertexColors:!0,side:fn})));h.castShadow=h.receiveShadow=!0;let f=[-1,1].map(_=>{let M=Mf();return M.root.position.set(n(nn.x+_*58),vf,s(nn.bottom-70+_*12)),M.root.rotation.y=_*.2,M});e.add(h,pa({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:nn.x-62,y:nn.top-24},Qt({vertexColors:!0})),...f.map(({root:_})=>_)),i.add(e);let p=[],y=new Map,m=new Et(Dt([[Ft(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(_=>[new me(.198,.013,5,24).rotateY(_*1.05),_?"#5fb3f0":"#ffb52e"])]),nh);m.castShadow=!0;let g=new Et(new Fs(.42,.52,26).rotateX(-Math.PI/2),new ke({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return i.add(m,g),{update(_,M,v,T){let b=M.z>18;e.visible=b;for(let R of f)b&&R.row(_);let x=new Set;if(b)for(let{id:R,x:U,y:I,stage:B}of v.castles){x.add(R);let G=y.get(R);G||(G={mesh:new Et(void 0,nh),stage:0},G.mesh.position.set(n(U),0,s(I)),G.mesh.castShadow=G.mesh.receiveShadow=!0,i.add(G.mesh),y.set(R,G)),G.stage!==B&&(G.stage=B,G.at=_,G.mesh.geometry=p[B]??=zv(B),B===5&&t.confetti(n(U),1.2,s(I),14));let W=Math.min(1,(_-G.at)/300);G.mesh.scale.set(1.15,1.15*(.6+.4*W+Math.sin(W*Math.PI)*.15),1.15)}for(let[R,{mesh:U}]of y)x.has(R)||(U.removeFromParent(),y.delete(R));let S=v.now;if(m.visible=g.visible=!!(b&&S),!m.visible)return;m.position.set(n(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(_/260*!S.resting,0,_/340*!S.resting),T.add(n(S.x),s(S.y),.24);let{to:P,rally:E}=v.ball;g.visible=!S.resting,g.position.set(n(P.x),.03,s(P.y)),g.scale.setScalar(1+S.high*.16),this.rally=E>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+E}:null},rally:null}}function kv(i){let[t,e,n,s]=cn.wall,r=(n-t)/de,o=(s-e)/de,a=Mt((t+n)/2),l=bt((e+s)/2),c=h=>h%2?"#b77d4f":"#a56c41",u=[];for(let h=0;h<7;h++){let f=.14+h*.27,p=h>2;u.push([xt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,f,l-o/2),c(h)]);for(let y of[-1,1])u.push([xt(.135,.135,o+.3,0,0,0,8).rotateX(Math.PI/2).translate(a+y*r/2,f+.02,l),c(h+1)]);p||u.push([xt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,f,l+o/2),c(h)])}u.push([St(r+.4,.1,.5,a,.86,l+o/2+.06,.04),"#e3b374"],[St(r,.06,o,a,.05,l,.02),"#7d5a3c"]);for(let h of[-1,1])for(let f=0;f<(h>0?3:5);f++)u.push([new tn(r+.9,.07,.42).rotateX(h*.62).translate(a,2.72-f*.235,l+h*(.16+f*.31)),f%2?"#4f8f5b":"#5fa56a"]);u.push([xt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(a,2.86,l),"#3f7449"]),u.push([xt(.24,.2,.5,a-r/2-.45,.25,l+o/2+.15,12),"#b98048"],[xt(.25,.25,.05,a-r/2-.45,.42,l+o/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((h,f)=>[xt(.015,.015,.5,a-r/2-.45+h,.62,l+o/2+.15+f%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((h,f)=>[Ft(.045,a-r/2-.45+h,.88,l+o/2+.15+f%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][f]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((h,f)=>[new be(.42-f*.1,.42-f*.1,.06,20).rotateX(Math.PI/2-.2).translate(a+r/2+.62,.5-f*.001,l+o/2+.1+f*.012),h]));let d=new Et(Dt(u),i);return d.castShadow=d.receiveShadow=!0,d}var Hv=()=>Dt([[Ft(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[Ft(.13,-.12,.32,.05,9),"#e58f70"],[xt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[Ft(.065,.41,.47,.03,7),"#fff6e4"],[Ft(.065,.43,.4,-.03,7),"#fff6e4"]]);function o0(i,t,e,n){let s=Qt({vertexColors:!0}),r=new oe,o=kv(s),a=pa({label:cn.label,icon:cn.icon,x:cn.wall[0]-62,y:cn.y-8},s),l=new _i(i,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(Mt((cn.wall[0]+cn.wall[2])/2)+.55,.5,bt(cn.wall[3])-.5),r.add(o,a,l.root);let c=(S,P,E)=>{let R=new Ie(S,P,E);return R.count=0,R.frustumCulled=!1,R.instanceMatrix.setUsage(ea),t.add(R),R},u=c(yf(),s,16),d=c(Hv(),s,24),h=c(new di(.075,12).rotateX(-Math.PI/2),new ke({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),f=c(new Fs(.3,.38,24).rotateX(-Math.PI/2),new ke({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);h.renderOrder=6,d.castShadow=u.castShadow=!0,t.add(r);let p=new Xt,y=new De,m=new L,g=new L(1,1,1),_=new L(0,1,0),M=new L(0,0,1),v=new L,T=new Set,b=new Map;return{update(S,P,E,R,U,I){r.visible=Math.hypot(R.x-Mt(cn.x),R.z-bt(cn.y))<24,r.visible&&l.update(S,P,I&&Math.hypot(I.x-cn.x,I.y-cn.y)<130?{kind:"wave",time:P}:{});let B=0;for(let{from:W,way:k,far:C,time:F,beast:X,x:ot,y:pt,down:Pt,safe:j}of U.flights){let mt=(E-F)/Am(C),At=F+":"+W.x;if(mt>=1&&!T.has(At)){T.add(At);let Ht=Mt(ot??W.x+k.x*C),yt=bt(pt??W.y+k.y*C);X?j?n.hearts(Ht,1.4,yt,4):n.burst(Ht,.9,yt,["#ffffff","#fff6d5","#ffe27a"],Pt?6:9):n.dust(Ht,yt),Pt&&x(Ht,yt,1.4)}if(!(mt<0||mt>=1)&&(v.set(k.x,.12-mt*.24,k.y).normalize(),u.setMatrixAt(B++,p.compose(m.set(Mt(W.x+k.x*C*mt),.78+Math.sin(mt*Math.PI)*.12,bt(W.y+k.y*C*mt)),y.setFromUnitVectors(M,v),g)),B>=16))break}u.count=B,u.instanceMatrix.needsUpdate=!0,T.size>60&&T.clear();for(let[W,{back:k}]of Object.entries(U.beasts))k>E&&b.set(W,k);B=0;let G=0;for(let{x:W,y:k,born:C,until:F,owner:X,free:ot,kind:pt}of U.meat){if(E<C||B>=24)continue;let Pt=Mt(W),j=bt(k),mt=Math.min(1,(E-C)/350),At=mt*(F-E<8e3&&Math.sin(P/90)>.3?.6:1)*(qn[pt].big?1.35:.95);Math.abs(Pt-R.x)>20||Math.abs(j-R.z)>22||(d.setMatrixAt(B++,p.compose(m.set(Pt,.12+Math.abs(Math.sin(P/380+W))*.12+Math.sin(mt*Math.PI)*.7,j),y.setFromAxisAngle(_,P/900+W),g.setScalar(Math.max(.01,At)))),(X===U.own||E>=ot)&&f.setMatrixAt(G++,p.compose(m.set(Pt,.03,j),y.identity(),g.setScalar(1+Math.sin(P/220)*.08))))}if(g.setScalar(1),d.count=B,d.instanceMatrix.needsUpdate=!0,f.count=G,f.instanceMatrix.needsUpdate=!0,B=0,U.aim&&I)for(let W=34+P/9%20;W<U.aim.far&&B<22;W+=20)h.setMatrixAt(B++,p.compose(m.set(Mt(I.x+U.aim.x*W),.05,bt(I.y+U.aim.y*W)),y.identity(),g.setScalar(1.25-W/800)));g.setScalar(1),h.count=B,h.instanceMatrix.needsUpdate=!0},returned(S,P){return P>=b.get(S)?(b.delete(S),!0):!1},puff:x};function x(S,P,E=1){for(let R=0;R<16;R++){let U=R/16*Math.PI*2,I=.5+Math.random()*.7;n.add("puff",S+Math.cos(U)*.25,.3+Math.random()*.8,P+Math.sin(U)*.25,{vx:Math.cos(U)*I,vy:.35+Math.random()*.5,vz:Math.sin(U)*I,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*E,color:R%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}var a0=[{ratio:2,shadow:1536,pixels:3.2},{ratio:1.5,shadow:1024,pixels:1.9},{ratio:1.15,shadow:1024,pixels:1.2},{ratio:1,shadow:512,pixels:.8},{ratio:.8,shadow:0,pixels:.55}],l0=.69;function Gv(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function bf(i){i.add(new Go("#fffaf4","#bcd99a",1.55));let t=new Xo("#fff3df",1.9);return i.add(t,t.target),t}async function Vv({canvas:i,overlay:t,stage:e,still:n}){let s=await rm(),r=new Cc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});r.outputColorSpace=Ye,r.shadowMap.enabled=!0,r.shadowMap.type=Bs,r.info.autoReset=!1;let o=Dm(s),a=new ls;a.background=new Gt("#bfe6f5"),a.fog=new Mo("#cdebd9",24,46);let l=bf(a);l.castShadow=!0,Object.assign(l.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.intensity=.55;let c=new un(30,1.6,.5,120),u=matchMedia("(pointer: coarse)").matches,d=gm(s,{detail:u?.6:1});a.add(d.group);let h=Yc(s,a),f=Mm(s,a,h,{detail:u?.6:1}),p=Tm(s,a),y=Pm(s,a),m=t0(s,a,h),g=o0(s,a,o,h),_=r0(a,h),M=Um(t),v=new _i(s,"panda",{seed:3,lite:!0});v.root.scale.setScalar(ca),v.root.position.set(Mt(Ln.x),.4,bt(Ln.y)-.72),v.dress({hat:"cone"}),a.add(v.root);let T=c0(a,72),b=Nm({library:s,items:o,contactShadows:c0,lights:bf}),x=Wv(s),S=u?1:0,P={width:900,height:560},E=i.parentElement,R=!1,U=0,I=0,B=!1,G=0,W=!1,k=0,C={x:0,z:0,distance:17,ready:!1},F=new Map,X=new Map,ot=new Map,pt=new Map,Pt=new Map,j=new Map,mt=new L,At=new Os,Ht=new En(new L(0,1,0),0),yt=[],Vt=0;i.addEventListener("webglcontextlost",O=>{O.preventDefault(),B=!0}),i.addEventListener("webglcontextrestored",()=>{B=!1});function Se(){let{ratio:O,shadow:H,pixels:z}=a0[S];r.setPixelRatio(Math.min(devicePixelRatio||1,O,Math.sqrt(z*1e6/(P.width*P.height)))),r.setSize(P.width,P.height,!1),l.castShadow=H>0,H&&l.shadow.mapSize.x!==H&&(l.shadow.mapSize.set(H,H),l.shadow.map?.dispose(),l.shadow.map=null)}function Wt(){let O=i.getBoundingClientRect();!O.width||!O.height||(P={width:O.width,height:O.height},c.aspect=P.width/P.height,c.updateProjectionMatrix(),b.resize(P.width/P.height),Se())}function ae(O){if(W||O<=0||O>.25||document.hidden||(U+=O,I++,I<60))return;let H=U/I;U=I=0,G&&H>G*.94?(S--,W=!0,Se()):H>.0215&&S<a0.length-1?(G=H,S++,Se()):G=0}function pe(O){O!==R&&(R=O,O?e.prepend(i):E.prepend(i),i.classList.toggle("at-table",O),M.clear(),Wt())}function ct(O,H,z,Y,Q){let K=O.get(H);return K&&K.animal!==z&&(K.dispose(),O.delete(H),K=null),K||(K=new _i(s,z,Y),K.root.scale.setScalar(Q),a.add(K.root),O.set(H,K)),K}function Rt(O,H){for(let[z,Y]of O)H.has(z)||(Y.dispose(),O.delete(z))}let $=new L,lt=new L(0,1,0),it=new L(0,1,0);function _t(O,H,z){C.filming&&(Object.assign(a.fog,{near:24,far:46}),Object.assign(C,{filming:!1,ready:!1,reach:void 0,tilt:0}),c.fov=30,c.updateProjectionMatrix());let Y=P.height>520,Q=H?Y?15:11.2:20,K=z?Q*.7:Q,N=H?H.x:Math.sin(Ms.value*.07)*1.4,J=H?H.z-.3:-.4,dt=!C.ready||n.matches||Math.hypot(N-C.x,J-C.z)>9?1:1-Math.exp(-O*5.5);C.x+=(N-C.x)*dt,C.z+=(J-C.z)*dt,C.distance+=(K-C.distance)*(C.ready?1-Math.exp(-O*3):1),C.ready=!0,C.aspect=c.aspect,c.position.set(C.x,.5+Math.sin(l0)*C.distance,C.z+Math.cos(l0)*C.distance),c.lookAt(C.x,.5,C.z),c.updateMatrixWorld(),wt()}function ht(O,H){let z=C.filming?1-Math.exp(-O*(H.quick?26:9)):1;C.filming=!0,c.position.lerp(H.eye,z),$.lerp(H.look,z),lt.lerp(H.up??it,z).normalize(),c.up.copy(lt),c.lookAt($),c.up.set(0,1,0),Object.assign(a.fog,H.far?{near:48,far:118}:{near:24,far:46}),c.fov!==H.fov&&(c.fov=H.fov,c.updateProjectionMatrix()),c.updateMatrixWorld();let Y=H.reach?H.eye:H.look;Object.assign(C,{x:Y.x,z:Y.z,reach:H.reach,tilt:Math.atan2($.x-c.position.x,$.z-c.position.z)+c.position.y*.1}),H.reach||(C.x=H.eye.x,C.z=H.eye.z-5),wt()}function wt(){let O=.021484375,H=Math.round(C.x/O)*O,z=Math.round(C.z/O)*O;l.target.position.set(H,0,z),l.position.set(H-6,13,z+6.5),l.target.updateMatrixWorld()}function Ct(O,H,z){return mt.set(O,H,z).project(c),{x:(mt.x+1)/2*P.width,y:(1-mt.y)/2*P.height,seen:mt.z<1}}function Bt(O,H){let{now:z}=H,Y=O.gesture;if(Y)return Y;let Q=z-H.poops.get(O.id);if(Q<tm)return{kind:"squat",time:Q};let K=H.impacts.get(O.id);if(K&&z-K.started<1320)return{kind:K.action==="flower"?"smitten":"splat",time:z-K.started};let N=H.works.get(O.id);if(N&&z-N.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[N.kind]??"dig",time:z-N.started,heading:Math.atan2(N.x-O.x,N.y-O.y)};for(let dt of H.projectiles)if(dt.id===O.id&&z-dt.started<460&&z>=dt.started)return{kind:"toss",time:z-dt.started};if(O.fishing)return{kind:"fish",time:z-O.fishingSince};if(O.seat)return{kind:"sit",time:z};if(O.fun?.kind==="coaster")return{kind:"whee",time:z,quick:H.fun?.state?.coaster.phase==="run"&&m.speed>3.4};if(O.fun?.kind==="wheel")return{kind:"whee",time:z};if(O.fun?.kind==="karts")return{kind:"whee",time:z,driving:!0};if(O.fun?.kind==="toss")return{kind:O.id===H.identity&&H.fun?.pull===1?"aim":"free",time:z,heading:Math.PI};if(O.fun?.kind==="archery")return{kind:"aim",time:z,pull:O.id===H.identity?H.fun?.pull:.5,heading:Math.PI};if(O.behind)return{kind:"perch",time:z};if(O.ride==="boat")return{kind:"row",time:z,stroke:j.get(O.id)?.stroke??0};if(O.ride&&!Ji(O))return{kind:"ride",time:z,turn:(j.get(O.id)?.spin??0)*.45,quick:O.speed>.6};let J=O.id===H.identity&&H.hunt.aim;if(O.bow&&(J||!O.speed))return{kind:"aim",time:z,pull:J?1:.1,still:!0,heading:J?Math.atan2(J.x,J.y):void 0};if(Ji(O))return{kind:"swim",time:z,quick:O.speed>.1};let at=H.reactions.get(O.id);return at?.expires>z&&!O.speed?at.value==="\u{1F44B}"?{kind:"wave",time:z}:at.value==="\u{1F389}"?{kind:"cheer",time:2400-(at.expires-z)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[at.value]??"happy"}:O.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(O.carrying)?"haul":"carry",time:z}:{}}function V(O,H,z){let Y=H.kind==="fish"?"rod":H.kind==="bonk"?"club":H.kind==="pour"?"can":H.kind==="aim"&&z.fun?.kind!=="toss"||z.bow?"bow":H.kind==="carry"||H.kind==="haul"?z.carrying:"";O.gear!==Y&&(O.gear=Y,O.hold(Y?Y==="rod"?bs.rod(o.rod.clone()):Y==="club"?bs.club(o.club.clone()):Y==="can"?bs.can(o.can.clone()):Y==="bow"?bs.bow(o.bow.clone()):bs[H.kind](o.make(Y)):null))}let he=new Dr({color:"#fdfdf0",transparent:!0,opacity:.85}),Kt=new ue(.075,10,8),jt=new Vn({color:"#f0604f"});function Tt(O,H,z){let Y=Pt.get(H.id);if(!Y){let It=new Re;It.setAttribute("position",new Oe(new Float32Array(42),3)),Y={rope:new wo(It,he),bob:new Et(Kt,jt)},Y.rope.frustumCulled=!1,a.add(Y.rope,Y.bob),Pt.set(H.id,Y)}let Q=Math.min(1,Math.max(0,(z-H.fishingSince-260)/420));O.root.updateWorldMatrix(!1,!0);let K=O.held.localToWorld(new L(0,1.24,0)),N=Ou(H),J=Mt(N.x),at=bt(N.y),dt=Math.sin(z/260)*.02+(Math.sin(z/900)>.8?Math.sin(z/45)*.03:0),Z=new L(K.x+(J-K.x)*Q,K.y+(.06+dt-K.y)*Q+Math.sin(Q*Math.PI)*.5,K.z+(at-K.z)*Q),rt=Y.rope.geometry.attributes.position;for(let It=0;It<14;It++){let ft=It/13;rt.setXYZ(It,K.x+(Z.x-K.x)*ft,K.y+(Z.y-K.y)*ft-Math.sin(ft*Math.PI)*.22*Q,K.z+(Z.z-K.z)*ft)}rt.needsUpdate=!0,Y.bob.position.copy(Z)}function we(O,H,z,Y){let Q=j.get(H.id);Q?.id!==H.ride&&(Q?.dispose(),Q=Hm(H.ride),Q.root.scale.setScalar(.92),a.add(Q.root),j.set(H.id,Q),Q.at={x:z,z:Y});let K=Math.hypot(z-Q.at.x,Y-Q.at.z),N=Math.max(-.22,Math.min(.22,Math.sin(O.heading-O.turn)*.5));Q.at={x:z,z:Y},K<3&&Q.roll(K),Q.root.position.set(z,0,Y),Q.root.rotation.set(0,O.turn,-N,"YXZ"),O.root.position.set(z-Math.sin(O.turn)*ns.driver.back,ns.driver.up,Y-Math.cos(O.turn)*ns.driver.back)}function qt(O,H,z,Y,Q){let K=j.get(H.id);K?.id!=="boat"&&(K?.dispose(),K=Mf(),a.add(K.root),j.set(H.id,K),K.at={x:z,z:Y});let N=Math.hypot(z-K.at.x,Y-K.at.z);K.at={x:z,z:Y},N<3&&K.roll(N),K.turn=H.fishing?K.turn??O.turn:O.turn,K.root.position.set(z,vf+Math.sin(Q/700)*.03,Y),K.root.rotation.y=K.turn,K.row(Q),O.root.position.set(z+Math.sin(K.turn)*Qs.driver.front,Qs.driver.up+Math.sin(Q/700)*.03,Y+Math.cos(K.turn)*Qs.driver.front),H.speed>.4&&(K.wake??0)<Q&&(K.wake=Q+150,h.burst(z-Math.sin(K.turn)*1.3,.05,Y-Math.cos(K.turn)*1.3,["#ffffff","#c8f0ff"],2))}function ne(O){let H=F.get(O.id),z=F.get(O.behind),Y=yt.find(J=>J.player===O);if(!z)return;let Q=j.get(O.behind);if(Q?.id==="boat"){H.heading=H.turn=Q.turn+Math.PI,H.root.position.set(Q.at.x+Math.sin(Q.turn)*Qs.passenger.front,Qs.passenger.up,Q.at.z+Math.cos(Q.turn)*Qs.passenger.front),Object.assign(Y,{x:H.root.position.x,z:H.root.position.z,height:0});return}let{x:K,z:N}=Q?.at??{x:Y.x,z:Y.z};H.heading=H.turn=z.turn,H.root.position.set(K-Math.sin(z.turn)*ns.passenger.back,ns.passenger.up,N-Math.cos(z.turn)*ns.passenger.back),Object.assign(Y,{x:H.root.position.x,z:H.root.position.z,height:ns.passenger.up})}function D(O){let{now:H,delta:z,players:Y,identity:Q}=O;d.update(H,O.garden),m.update(H,C,O.fun,O.time),T.begin();let K=new Set,N=new Set,J=new Set;yt=[];for(let Z of Y){K.add(Z.id);let rt=ct(F,Z.id,Z.animal,{lite:u&&Z.id!==Q},ca),It=Z.seat&&ha(pn[Z.seat.kind],Z.seat.index,pn[Z.seat.kind].capacity),ft=Mt(It?It.x:Z.x),ie=bt(It?It.y:Z.y),Ot=Bt(Z,O),Lt=Ot.kind==="swim",fe=It?.24:Lt?-.5:0;if(Z.fishing){let Cn=Ou(Z);rt.heading=Math.atan2(Cn.x-Z.x,Cn.y-Z.y)}else It?rt.heading=It.heading:Ot.heading!==void 0?rt.heading=Ot.heading:Z.fun?.kind==="race"&&!Z.fun.free?rt.heading=Math.PI/2:Z.speed>.02?rt.heading=Math.atan2(Z.vx,Z.vy):(Ot.kind==="wave"||Ot.mood)&&(rt.heading*=.9);V(rt,Ot,Z),rt.dress(Z.outfit),rt.fade(Z.online);let Ce=m.seat(Z);if(rt.root.position.set(ft,fe,ie),Ce?(rt.root.position.copy(Ce.position),m.orient(rt.root,Ce.rails),rt.heading=rt.turn=0):rt.root.quaternion.identity(),rt.root.visible=!(Ce&&Z.id===Q&&O.fun?.seatView),rt.update(z,H,{...Ot,speed:It||["fish","row","ride","perch","swim","whee","aim"].includes(Ot.kind)?0:Z.speed}),Ot.kind==="ride"&&(J.add(Z.id),we(rt,Z,ft,ie)),Z.ride==="boat"&&(J.add(Z.id),qt(rt,Z,ft,ie,H)),Ce){yt.push({player:Z,x:Ce.position.x,z:Ce.position.z,height:Ce.position.y,hits:Ce.hits});continue}!Lt&&!Ji(Z)?T.add(ft,ie,Ot.kind==="ride"?.7:.46-rt.lift*.2):Lt&&Z.speed>.1&&(rt.dustAt??0)<H&&(rt.dustAt=H+170,h.burst(ft,.1,ie,["#ffffff","#c8f0ff"],3)),Z.fishing&&(N.add(Z.id),Tt(rt,Z,H)),!Lt&&!Z.behind&&Z.ride!=="boat"&&Z.speed>.5&&(rt.dustAt??0)<H&&(rt.dustAt=H+190,h.dust(ft,ie)),yt.push({player:Z,x:ft,z:ie,height:Ot.kind==="ride"?ns.driver.up:fe})}for(let{player:Z}of yt)Z.behind&&ne(Z);for(let[Z,rt]of j)J.has(Z)||(rt.dispose(),j.delete(Z));for(let[Z,rt]of Pt)N.has(Z)||(rt.rope.removeFromParent(),rt.rope.geometry.dispose(),rt.bob.removeFromParent(),Pt.delete(Z));for(let[Z,rt]of Object.entries(O.bots))for(let{id:It,index:ft}of rt){let ie=Z+It,Ot=ha(pn[Z],ft,pn[Z].capacity);K.add(ie);let Lt=ct(F,ie,Qp[Number(It.split("-").at(-1))],{lite:!0},ca);Lt.heading=Ot.heading,Lt.root.position.set(Mt(Ot.x),.24,bt(Ot.y)),Lt.update(z,H,{kind:"sit",time:H}),T.add(Mt(Ot.x),bt(Ot.y),.4)}for(let Z of m.cars)if(Z.bot){K.add(Z.id);let rt=ct(F,Z.id,Z.animal,{lite:!0},ca),It=m.seat({id:Z.id,fun:{kind:"karts"}});rt.root.position.copy(It.position),m.orient(rt.root,It.rails),rt.heading=rt.turn=0,rt.update(z,H,{kind:"whee",time:H,driving:!0}),yt.push({player:{id:Z.id,name:Z.name,bot:!0},x:It.position.x,z:It.position.z,height:It.position.y,hits:Z.hits})}Rt(F,K);let at=new Set;for(let Z of O.children){at.add(Z.id);let rt=ct(X,Z.id,Z.animal,{lite:!0},pm);Z.speed>.02&&(rt.heading=Math.atan2(Z.vx,Z.vy)),rt.root.position.set(Mt(Z.x),0,bt(Z.y)),rt.update(z,H,Z.following===null?{kind:"think",time:H,speed:Z.speed}:{speed:Z.speed,mood:Z.speed?"happy":void 0}),T.add(Mt(Z.x),bt(Z.y),.28)}Rt(X,at),v.update(z,H,O.marketThrowing?{kind:"toss",time:H%520,mood:"dizzy"}:{});for(let Z of O.garden.piles)if(!ot.has(Z.id)){let rt=o.make("poop");rt.position.set(Mt(Z.x),0,bt(Z.y)),rt.castShadow=!0,a.add(rt),ot.set(Z.id,{mesh:rt,born:H})}for(let[Z,rt]of ot){if(!O.garden.piles.some(ft=>ft.id===Z)){rt.mesh.removeFromParent(),ot.delete(Z);continue}let It=(H-rt.born)/420;rt.mesh.scale.setScalar(1.15*(It<1?Math.max(.01,1+Math.sin(It*9)*.25*(1-It))*Math.min(1,It*3):1))}w(O),O.garden.houseActive&&Math.random()<z*7&&h.hearts(Mt(We.x),2.1,bt(We.y)+.7);for(let Z of O.gestures)Z.action==="hug"&&Math.random()<z*8&&h.hearts(Mt(Z.pose.center.x),1.25,bt(Z.pose.center.y)),Z.action==="bonk"&&Z.pose.hit&&Vt+200<H&&(Vt=H,h.burst(Mt(Z.pose.target.x),1.2,bt(Z.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!n.matches&&Math.abs(C.x)<13&&Math.abs(C.z)<9&&Math.random()<z*5&&h.petal(C.x+(Math.random()-.3)*14,5,C.z+(Math.random()-.6)*9);let dt=Y.find(Z=>Z.id===Q);g.update(z,H,O.time,C,O.hunt,dt),y.update(z,H,O.time,C,dt,T,O.hunt,(Z,rt)=>{if(!g.returned(Z,rt))return!1;let It=y.list.find(ft=>ft.id===Z);return g.puff(Mt(It.x),bt(It.y)),!0}),p.update(H,O.time,C,O.farm,new Map(Y.map(Z=>[Z.id,Z.name])),Q),_.update(H,C,O.beach,T),f.update(z,H,C,n.matches,c),T.end()}function w(O){let{now:H,projectiles:z,players:Y}=O,Q=new Set;for(let K of z){let N=(H-K.started)/480;if(N<0||N>=1)continue;Q.add(K);let J=pt.get(K);J||(J=o.make(K.icon??Xs[K.action].icon),J.scale.setScalar(1.3),J.castShadow=!0,a.add(J),pt.set(K,J));let at=Y.find(rt=>rt.id===K.target)??K.to,dt=K.from.x+(at.x-K.from.x)*N,Z=K.from.y+(at.y-K.from.y)*N;J.position.set(Mt(dt),.75+Math.sin(N*Math.PI)*1.35,bt(Z)),J.rotation.set(N*9,N*6,0)}for(let[K,N]of pt)if(!Q.has(K)){N.removeFromParent(),pt.delete(K);let J=yt.find(at=>at.player.id===K.target);if(!J||H-K.started>900)continue;K.action==="flower"?h.hearts(J.x,1.1,J.z,6):h.burst(J.x,.9,J.z,K.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}function tt(O){M.begin();let{now:H,identity:z}=O;for(let{player:Y,x:Q,z:K,height:N,hits:J}of yt){let at=Ct(Q,N+1.52,K);if(!at.seen)continue;J!==void 0&&M.place("hits"+Y.id,Ct(Q,N+1.95,K),"\u{1F4A5} "+J),M.name(Y,at,Y.id===z);let dt=O.impacts.get(Y.id),Z=O.speech.get(Y.id),rt=O.reactions.get(Y.id);Z?.expires>H&&M.speech(Y.id,at,Z.value,Y.id===z,P.width);let It=dt&&H-dt.started<1320?Xs[dt.action].impact:rt?.expires>H?rt.value:"";It&&M.mark(Y.id,at,It,Z?.expires>H)}if(z){for(let[Q,K]of Object.entries(pn))M.place(Q,Ct(Mt(K.x),1.62,bt(K.y)),K.label);let Y=yt.find(({player:Q})=>Q.id===z)?.player;if(Y)for(let Q of y.list)Q.root.visible&&Math.hypot(Q.x-Y.x,Q.y-Y.y)<(Y.bow?420:190)&&M.place(Q.id,Ct(Mt(Q.x),qn[Q.kind].tall+.3,bt(Q.y)),qn[Q.kind].label+(O.hunt.left(Q)&&" "+O.hunt.left(Q)));_.rally&&M.place("ball",Ct(_.rally.x,_.rally.y,_.rally.z),_.rally.text),M.place("house",Ct(Mt(We.x),3.35,bt(We.y)),"Nh\xE0 t\xECnh y\xEAu")}M.end()}function vt(O){if(B)return;let H=performance.now();if(r.info.reset(),r.shadowMap.autoUpdate=!0,Ms.value=n.matches?0:O.now/1e3,ae(O.rawDelta),x.paint(r,P,O),R){b.render(r,O);return}let z=O.players.find(N=>N.id===O.identity),Y=O.garden.visitors.includes(O.identity);D(O);let Q=z?{x:Mt(z.x),z:bt(z.y)}:Y?{x:Mt(We.x),z:bt(We.doorY)}:null,K=m.shot(z,O.fun?.seatView,c.aspect,O.now);K?ht(O.delta,K):_t(O.delta,Q,Y||!!(z?.gesture&&z.gesture.kind)),z&&!K?(mt.set(Q.x,.7,Q.z).applyMatrix4(c.matrixWorldInverse),Vc.point.value.set(mt.x/-mt.z,mt.y/-mt.z,-mt.z,.15)):Vc.point.value.w=0,h.update(O.delta),tt(O),r.setClearAlpha(1),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=S===0||!(k++%2),r.render(a,c),ut.stats={calls:r.info.render.calls,triangles:r.info.render.triangles,level:S,cpu:performance.now()-H}}let ut={stats:null,scene:a,library:s,resize:Wt,render:vt,setTable:pe,table:b,preview:x.set,pick(O,H,z){let Y=yt.filter(({player:N})=>N.id!==z&&N.online).sort((N,J)=>J.z-N.z);for(let{player:N,x:J,z:at,height:dt}of Y){let Z=Ct(J,dt+1.5,at),rt=Ct(J,dt,at),It=(rt.y-Z.y)*.38+6;if(Math.abs(O-rt.x)<It&&H>Z.y-4&&H<rt.y+10)return{player:N}}let Q=Ct(Mt(We.x),3,bt(We.y)),K=Ct(Mt(We.x),0,bt(We.doorY));if(Math.abs(O-K.x)<(K.y-Q.y)*.42&&H>Q.y&&H<K.y+12)return{house:!0};for(let N of y.list){if(!N.root.visible)continue;let J=qn[N.kind].tall,at=Ct(Mt(N.x),J,bt(N.y)),dt=Ct(Mt(N.x),0,bt(N.y));if(Math.abs(O-dt.x)<(dt.y-at.y)*.42+10&&H>at.y-6&&H<dt.y+12)return{beast:N.id}}return At.setFromCamera(new gt(O/P.width*2-1,1-H/P.height*2),c),At.ray.intersectPlane(Ht,mt)?{ground:{x:Qi(mt.x),y:ts(mt.z)}}:{}},soil(){p.refresh()},work({kind:O,x:H,y:z,crop:Y}){let Q=Mt(H),K=bt(z);if(p.refresh(),O==="water")for(let N=0;N<3;N++)setTimeout(()=>h.burst(Q,.7,K,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+N*170);else O==="harvest"?(h.burst(Q,.5,K,["#ffe27a","#fff6d5","#a9dc6a"],12),h.confetti(Q,.8,K,8)):O==="worm"?h.burst(Q,.4,K,["#a8d86a","#86c24a"],6):O==="pick"?h.burst(Q,.4,K,["#fff6d5","#ffe27a","#ffffff"],9):O==="sand"?h.burst(Q,.3,K,["#f3dfae","#e6c98c","#fff3d0"],9):h.burst(Q,.25,K,["#a97650","#8a5a3a","#c79a6c"],8)},cheerBeast(O,H){let z=y.cheer(O,H);z&&h.hearts(Mt(z.x),qn[z.kind].tall*.85,bt(z.y),7)},sight(O,H){let{x:z,y:Y,z:Q}=m.aimPoint(O,H);return Ct(z,Y,Q)},locate(O){let H=yt.find(({player:z})=>z.id===O);return H&&Ct(H.x,H.height+.8,H.z)},clear(){for(let O of[F,X])Rt(O,new Set);for(let O of j.values())O.dispose();j.clear();for(let{mesh:O}of ot.values())O.removeFromParent();ot.clear(),h.clear(),M.clear(),C.ready=!1}};return E=i.parentElement,Wt(),r.compile(a,c),ut}function c0(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ie(new en(2,2).rotateX(-Math.PI/2),new ke({map:new Hn(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,i.add(r);let o=new Xt,a=0;return{begin(){a=0},add(l,c,u,d=.02){a<t&&r.setMatrixAt(a++,o.makeScale(u,1,u*.85).setPosition(l,d,c))},end(){r.count=a,r.instanceMatrix.needsUpdate=!0}}}function Wv(i){let t=new ls;bf(t).position.set(-3,5,6);let n=new un(22,1,.1,40),s=new Map,r=new Map;return{set(o,a){a?s.set(o,Object.assign(a,{fresh:!0})):s.delete(o)},paint(o,a,l){for(let[c,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let d=c.id||u.animal,h=r.get(d);(!h||h.animal!==u.animal)&&(h?.dispose(),h=new _i(i,u.animal,{seed:1.2}),r.set(d,h),t.add(h.root));for(let T of r.values())T.root.visible=T===h;h.dress(u.outfit),h.heading=u.turn?.(l.now)??.22;let f=u.live?1:40;for(let T=0;T<f;T++)h.update(u.live?l.delta:.03,u.live?l.now:1500,u.act?.(l.now)??{});let p=o.getPixelRatio(),y=Math.min(1/p,a.width/c.width,a.height/c.height),m=c.width*y,g=c.height*y;n.aspect=m/g,n.updateProjectionMatrix();let _=u.close?4.7:7;n.position.set(0,u.close?1.55:1.8,_),n.lookAt(0,u.close?1.42:1.16,0);let M=o.domElement;o.setViewport(0,0,m,g),o.setScissor(0,0,m,g),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,n);let v=c.getContext("2d");v.clearRect(0,0,c.width,c.height),v.drawImage(M,0,M.height-g*p,m*p,g*p,0,0,c.width,c.height),o.setScissorTest(!1),o.setViewport(0,0,a.width,a.height)}}}}export{Vv as createView,Gv as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

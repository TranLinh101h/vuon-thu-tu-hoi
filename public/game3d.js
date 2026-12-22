var cd=0,Oh=1,hd=2;var Rs=1,ud=2,Ar=3,rs=0,bn=1,Sn=2,Cs=0,Rr=1,Bh=2,zh=3,kh=4,fd=5;var Ps=100,dd=101,pd=102,md=103,gd=104,xd=200,_d=201,yd=202,vd=203,Hh=204,Gh=205,Md=206,bd=207,Sd=208,Ed=209,wd=210,Td=211,Ad=212,Rd=213,Cd=214,zo=0,ko=1,Ho=2,cr=3,Go=4,Vo=5,Wo=6,Xo=7,Sl=0,Pd=1,Id=2,bi=0,Vh=1,Wh=2,Xh=3,qh=4,Yh=5,Zh=6,$h=7,Eh="attached",Ld="detached",Jh=300,Oi=301,as=302,Na=303,Ua=304,hr=1e3,gi=1001,qo=1002,qe=1003,El=1004;var Kh=1005;var Je=1006,Dd=1007;var Is=1008;var An=1009,jh=1010,Qh=1011,Cr=1012,wl=1013,li=1014,pn=1015,ci=1016,Tl=1017,Al=1018,Ls=1020,tu=35902,eu=35899,nu=1021,iu=1022,Vn=1023,yi=1026,Si=1027,Rl=1028,Cl=1029,os=1030,Pl=1031;var Il=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,ka=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,$l=37815,Jl=37816,Kl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Ha=36285,oc=36286;var ia=2300,Yo=2301,Oo=2302,wh=2303,Th=2400,Ah=2401,Rh=2402;var Nd=3200;var Ga=0,Ud=1,Bi="",We="srgb",sa="srgb-linear",ra="linear",we="srgb";var Bo=7680;var Fd=519,Od=512,Bd=513,zd=514,su=515,kd=516,Hd=517,ru=518,au=519,ou=35044,Va=35048;var lu="300 es",Gn=2e3,ur=2001;function Gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Vm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vm.Float16Array=Float16Array);function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){let i=aa("canvas");return i.style.display="block",i}var xf={},fr=null;function oa(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function Vd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Vd(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Vd(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in xf||(xf[t]=!0,Qt(...i))}function Wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xd={[zo]:zo,[Ho]:Wo,[Go]:Go,[cr]:Vo,[ko]:ko,[Wo]:Ho,[Xo]:Xo,[Vo]:cr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yc=Math.PI/180,Zo=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Xm(i,t){return(i%t+t)%t}function Zc(i,t,e){return(1-e)*i+e*t}function lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+_*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new D,_f=new He,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],v=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*M+l*b,r[6]=a*g+o*v+l*x,r[1]=c*_+u*y+d*A,r[4]=c*m+u*M+d*b,r[7]=c*g+u*v+d*x,r[2]=h*_+f*y+p*A,r[5]=h*m+f*M+p*b,r[8]=h*g+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new ae,yf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:we,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ye=qm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=aa("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Zm=0,jc=new D,vn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=Je,a=Is,o=Vn,l=An,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=zi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Jh;vn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,A=(g+1)/2,b=(u+h)/4,x=(d+_)/4,S=(p+m)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;e[0]=h+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;e[0]=h-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,_=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*u,e[4]=_-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($m,t,Jm)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ji.crossVectors(n,Ln),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ji.crossVectors(n,Ln)),Ji.normalize(),no.crossVectors(Ln,Ji),s[0]=Ji.x,s[4]=no.x,s[8]=Ln.x,s[1]=Ji.y,s[5]=no.y,s[9]=Ln.y,s[2]=Ji.z,s[6]=no.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],M=n[7],v=n[11],A=n[15],b=s[0],x=s[4],S=s[8],R=s[12],w=s[1],P=s[5],F=s[9],N=s[13],H=s[2],G=s[6],Y=s[10],B=s[14],I=s[3],L=s[7],V=s[11],ot=s[15];return r[0]=a*b+o*w+l*H+c*I,r[4]=a*x+o*P+l*G+c*L,r[8]=a*S+o*F+l*Y+c*V,r[12]=a*R+o*N+l*B+c*ot,r[1]=u*b+d*w+h*H+f*I,r[5]=u*x+d*P+h*G+f*L,r[9]=u*S+d*F+h*Y+f*V,r[13]=u*R+d*N+h*B+f*ot,r[2]=p*b+_*w+m*H+g*I,r[6]=p*x+_*P+m*G+g*L,r[10]=p*S+_*F+m*Y+g*V,r[14]=p*R+_*N+m*B+g*ot,r[3]=y*b+M*w+v*H+A*I,r[7]=y*x+M*P+v*G+A*L,r[11]=y*S+M*F+v*Y+A*V,r[15]=y*R+M*N+v*B+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*f-c*h,M=o*f-c*d,v=o*h-l*d,A=a*f-c*u,b=a*h-l*u,x=a*d-o*u;return e*(_*y-m*M+g*v)-n*(p*y-m*A+g*b)+s*(p*M-_*A+g*x)-r*(p*v-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,A=n*l-s*o,b=n*c-r*o,x=s*c-r*l,S=u*_-d*p,R=u*m-h*p,w=u*g-f*p,P=d*m-h*_,F=d*g-f*_,N=h*g-f*m,H=y*N-M*F+v*P+A*w-b*R+x*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return t[0]=(o*N-l*F+c*P)*G,t[1]=(s*F-n*N-r*P)*G,t[2]=(_*x-m*b+g*A)*G,t[3]=(h*b-d*x-f*A)*G,t[4]=(l*w-a*N-c*R)*G,t[5]=(e*N-s*w+r*R)*G,t[6]=(m*v-p*x-g*M)*G,t[7]=(u*x-h*v+f*M)*G,t[8]=(a*F-o*w+c*S)*G,t[9]=(n*w-e*F-r*S)*G,t[10]=(p*b-_*v+g*y)*G,t[11]=(d*v-u*b-f*y)*G,t[12]=(o*R-a*P-l*S)*G,t[13]=(e*P-n*R+s*S)*G,t[14]=(_*M-p*A-m*y)*G,t[15]=(u*A-d*M+h*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,_=a*u,m=a*d,g=o*d,y=l*c,M=l*u,v=l*d,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(f+v)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(h+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,u=1/o,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Gn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new D,jn=new Vt,$m=new D(0,0,0),Jm=new D(1,1,1),Ji=new D,no=new D,Ln=new D,Mf=new Vt,bf=new He,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,Sf=new D,qs=new He,Ci=new Vt,io=new D,Gr=new D,jm=new D,Qm=new He,Ef=new D(1,0,0),wf=new D(0,1,0),Tf=new D(0,0,1),Af={type:"added"},t0={type:"removed"},Ys={type:"childadded",child:null},Qc={type:"childremoved",child:null},th=!0,eh=!0,en=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ni,n=new He,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ae}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Gr,io,this.up):Ci.lookAt(io,Gr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=t}};en.DEFAULT_UP=new D(0,1,0);var he=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Xm(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nh(a,r,t+1/3),this.g=nh(a,r,t),this.b=nh(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ye.workingToColorSpace(dn.copy(this),t),Math.round(me(dn.r*255,0,255))*65536+Math.round(me(dn.g*255,0,255))*256+Math.round(me(dn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=We){ye.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(vs),Qn.s===0&&(Qn.h=vs.h),vs.s===0&&(vs.h=Qn.h);let n=Zc(Qn.h,vs.h,e),s=Zc(Qn.s,vs.s,e),r=Zc(Qn.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Bt;Bt.NAMES=Zd;var ca=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ts=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new D,Pi=new D,ih=new D,Ii=new D,Zs=new D,$s=new D,Rf=new D,sh=new D,rh=new D,ah=new D,oh=new ve,lh=new ve,ch=new ve,gr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Pi.subVectors(n,e),ih.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Pi),l=ti.dot(ih),c=Pi.dot(Pi),u=Pi.dot(ih),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(lh,r.y),a.addScaledVector(ch,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Pi.subVectors(t,e),ti.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),$s.subVectors(r,n),sh.subVectors(t,n);let l=Zs.dot(sh),c=$s.dot(sh);if(l<=0&&c<=0)return e.copy(n);rh.subVectors(t,s);let u=Zs.dot(rh),d=$s.dot(rh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Zs,a);ah.subVectors(t,r);let f=Zs.dot(ah),p=$s.dot(ah);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector($s,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Rf.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(Rf,o);let g=1/(m+_+h);return a=_*g,o=h*g,e.copy(n).addScaledVector(Zs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),ro.subVectors(this.max,Vr),Js.subVectors(t.a,Vr),Ks.subVectors(t.b,Vr),js.subVectors(t.c,Vr),!hh(n0,Js,Ks,js,ro)))return!1;Ki.subVectors(Ks,Js),ji.subVectors(js,Ks),Ms.subVectors(Js,js);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Ms.z,Ms.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Ms.z,0,-Ms.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Ms.y,Ms.x,0];return hh(e,Js,Ks,js,ro)?(ao.crossVectors(Ki,ji),e=[ao.x,ao.y,ao.z],hh(e,Js,Ks,js,ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new D,new D,new D,new D,new D,new D,new D,new D],ei=new D,so=new ii,Js=new D,Ks=new D,js=new D,Ki=new D,ji=new D,Ms=new D,Vr=new D,ro=new D,ao=new D,bs=new D,n0=[1,0,0,0,1,0,0,0,1];function hh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $e=new D,oo=new ft,i0=0,De=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.array)}};var xr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _r=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=new ii,Wr=new D,uh=new D,Un=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(uh)),this.expandByPoint(Wr.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r0=0,Hn=new Vt,fh=new en,Qs=new D,Dn=new ii,Xr=new ii,pi=new D,lo=new D,co=new D,Re=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,Dn.min),co.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(lo.addVectors(Dn.min,Xr.min),co.addVectors(Dn.max,Xr.max),Dn.expandByPoint(lo),Dn.expandByPoint(co)):(Dn.expandByPoint(Xr.min),Dn.expandByPoint(Xr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pi.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(t,c),pi.add(Qs)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let u=new D,d=new D,h=new D,f=new ft,p=new ft,_=new ft,m=new D,g=new D;function y(R,w,P){c[R]=c[w]=c[P]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(F),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),o[R].add(m),o[w].add(m),o[P].add(m),l[R].add(g),l[w].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let P=M[R],F=P.start,N=P.count;for(let H=F,G=Math.min(t.count,F+N);H<G;H+=3)y(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new D,A=new D,b=new D,x=new D;function S(R){b.fromBufferAttribute(s,R),x.copy(b);let w=o[R];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,w);let F=A.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,w=n.count;R<w;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new De(h,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new D,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.data.array)}},dh=new D,a0=new D,o0=new ae,yn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(a0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l0=0,si=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Rr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vr=class extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr,qr=new D,er=new D,nr=new D,ir=new ft,Yr=new ft,$d=new Vt,ho=new D,Zr=new D,uo=new D,Pf=new ft,ph=new ft,If=new ft,ua=class extends en{constructor(t=new vr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new yr(n,3,0,!1)),tr.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=tr,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),$d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fo(ho.set(-.5,-.5,0),nr,a,er,s,r),fo(Zr.set(.5,-.5,0),nr,a,er,s,r),fo(uo.set(.5,.5,0),nr,a,er,s,r),Pf.set(0,0),ph.set(1,0),If.set(1,1);let o=t.ray.intersectTriangle(ho,Zr,uo,!1,qr);if(o===null&&(fo(Zr.set(-.5,.5,0),nr,a,er,s,r),ph.set(0,1),o=t.ray.intersectTriangle(ho,uo,Zr,!1,qr),o===null))return;let l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:gr.getInterpolation(qr,ho,Zr,uo,Pf,ph,If,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function fo(i,t,e,n,s,r){ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*ir.x-s*ir.y,Yr.y=s*ir.x+r*ir.y):Yr.copy(ir),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4($d)}var Di=new D,mh=new D,po=new D,mo=new D,ws=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mh.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mh).addScaledVector(po,h),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),A=Math.abs(c),b=Math.abs(u),x,S,R,w,P,F,N,H,G,Y,B,I;if(v>=A&&v>=b?(R=l,F=d,G=p,I=g,l>=0?(x=c,S=u,w=h,P=f,N=_,H=m,Y=y,B=M):(x=u,S=c,w=f,P=h,N=m,H=_,Y=M,B=y)):A>=b?(R=c,F=h,G=_,I=y,c>=0?(x=u,S=l,w=f,P=d,N=m,H=p,Y=M,B=g):(x=l,S=u,w=d,P=f,N=p,H=m,Y=g,B=M)):(R=u,F=f,G=m,I=M,u>=0?(x=l,S=c,w=d,P=h,N=p,H=_,Y=g,B=y):(x=c,S=l,w=h,P=d,N=_,H=p,Y=y,B=g)),R===0)return null;let L=x/R,V=S/R,ot=1/R,mt=w-L*F,At=P-V*F,K=N-L*G,_t=H-V*G,St=Y-L*I,Lt=B-V*I,yt=St*_t-Lt*K,zt=mt*Lt-At*St,Me=K*At-_t*mt;if(s){if(yt<0||zt<0||Me<0)return null}else if((yt<0||zt<0||Me<0)&&(yt>0||zt>0||Me>0))return null;let Ht=yt+zt+Me;if(Ht===0)return null;let se=ot*(yt*F+zt*G+Me*I);return(Ht>0?se<0:se>0)?null:this.at(se/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lf=new Vt,Ss=new ws,go=new Un,Df=new D,xo=new D,_o=new D,yo=new D,Nf=new D,Uf=new D,Ff=new D,vo=new ft,Mo=new ft,bo=new ft,gh=new ve,So=new ve,Of=new D,Eo=new D,Rt=class extends en{constructor(t=new Re,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){So.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(gh.fromBufferAttribute(a[c],e),o?So.addScaledVector(gh,d):So.addScaledVector(gh.sub(n),d))}n.add(So)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(go.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(go,Df)===null||Ss.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let b=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=wo(this,g,t,n,c,u,d,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=wo(this,a,t,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let b=v,x=v+1,S=v+2;s=wo(this,g,t,n,c,u,d,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,M=m+1,v=m+2;s=wo(this,a,t,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function c0(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function wo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xo),i.getVertexAttribute("position",l,_o),i.getVertexAttribute("position",c,yo);let u=c0(i,t,e,n,xo,_o,yo,Of);if(u){let d=new D;gr.getBarycoord(Of,xo,_o,yo,d),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,Mo),i.getVertexAttribute("uv",c,bo),u.uv=new ft().addScaledVector(vo,d.x).addScaledVector(Mo,d.y).addScaledVector(bo,d.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,Mo),i.getVertexAttribute("uv1",c,bo),u.uv1=new ft().addScaledVector(vo,d.x).addScaledVector(Mo,d.y).addScaledVector(bo,d.z)),a&&(i.getVertexAttribute("normal",o,Nf),i.getVertexAttribute("normal",l,Uf),i.getVertexAttribute("normal",c,Ff),u.normal=new D().addScaledVector(Nf,d.x).addScaledVector(Uf,d.y).addScaledVector(Ff,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};gr.getNormal(xo,_o,yo,h.normal),u.face=h,u.barycoord=d}return u}var $r=new ve,Bf=new ve,zf=new ve,kf=new ve,Jr=new ve,To=new D,xh=new Un,Hf=new Vt,_h=new ws,fa=class extends Rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),t.ray.intersectsSphere(xh)!==!1&&(Hf.copy(s).invert(),_h.copy(t.ray).applyMatrix4(Hf),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_h)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Jr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Jr),n.x=Jr.x,n.y=Jr.y,n.z=Jr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Bf.fromBufferAttribute(s.attributes.skinIndex,t),zf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?($r.copy(e),e.set(0,0,0,0)):($r.set(e.x,e.y,e.z,1),e.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zf.getComponent(r);if(a!==0){let o=Bf.getComponent(r);kf.copy($r).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(kf,a)}}return e.isVector4&&(e.w=$r.w),e.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,u=qe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gf=new Vt,h0=new Vt,da=class i{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:h0;Gf.multiplyMatrices(o,e[r]),Gf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ri(e,t,t,Vn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Qt("Skeleton: No bone found with UUID:",r),a=new Mr),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},br=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Vt,Vf=new Vt,Ao=[],Wf=new ii,u0=new Vt,Kr=new Rt,jr=new Un,Ce=class extends Rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Wf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),jr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Vf.multiplyMatrices(n,sr),Kr.matrixWorld=Vf,Kr.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Rl,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Un,f0=new ft(.5,.5),Ro=new D,Mi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,g-p,A-y).normalize(),s[1].setComponents(c+a,f+u,g+p,A+y).normalize(),s[2].setComponents(c+o,f+d,g+_,A+M).normalize(),s[3].setComponents(c-o,f-d,g-_,A-M).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,f-h,g-m,A-v).normalize();else if(s[4].setComponents(c-l,f-h,g-m,A-v).normalize(),e===Gn)s[5].setComponents(c+l,f+h,g+m,A+v).normalize();else if(e===ur)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=f0.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xf=new Vt,jo=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Xf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sr=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new D,tl=new D,qf=new Vt,Qr=new ws,Co=new Un,yh=new D,Yf=new D,pa=class extends en{constructor(t=new Re,e=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qo.fromBufferAttribute(e,s-1),tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(tl);t.setAttribute("lineDistance",new le(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;qf.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(qf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),M=Po(this,t,Qr,l,g,y,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=Po(this,t,Qr,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=Po(this,t,Qr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Po(this,t,Qr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Po(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,tl,yh,Yf)>n)return;yh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yh);if(!(c<t.near||c>t.far))return{distance:c,point:Yf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ma=class extends vn{constructor(t=[],e=Oi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends vn{constructor(t,e,n=li,s,r,a,o=qe,l=qe,c,u=yi,d=1){if(u!==yi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends Ui{constructor(t,e=li,n=Oi,s,r,a=qe,o=qe,l,c=yi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xa=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function p(_,m,g,y,M,v,A,b,x,S,R){let w=v/x,P=A/S,F=v/2,N=A/2,H=b/2,G=x+1,Y=S+1,B=0,I=0,L=new D;for(let V=0;V<Y;V++){let ot=V*P-N;for(let mt=0;mt<G;mt++){let At=mt*w-F;L[_]=At*y,L[m]=ot*M,L[g]=H,c.push(L.x,L.y,L.z),L[_]=0,L[m]=0,L[g]=b>0?1:-1,u.push(L.x,L.y,L.z),d.push(mt/x),d.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let ot=0;ot<x;ot++){let mt=h+ot+G*V,At=h+ot+G*(V+1),K=h+(ot+1)+G*(V+1),_t=h+(ot+1)+G*V;l.push(mt,At,_t),l.push(At,K,_t),I+=6}o.addGroup(f,I,R),f+=I,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wn=class i extends Re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=n*2+r,_=s+1,m=new D,g=new D;for(let y=0;y<=p;y++){let M=0,v=0,A=0,b=0;if(y<=n){let R=y/n,w=R*Math.PI/2;v=-u-t*Math.cos(w),A=t*Math.sin(w),b=-t*Math.cos(w),M=R*d}else if(y<=n+r){let R=(y-n)/r;v=-u+R*e,A=t,b=0,M=d+R*h}else{let R=(y-n-r)/n,w=R*Math.PI/2;v=u+t*Math.sin(w),A=t*Math.cos(w),b=t*Math.sin(w),M=d+h+R*d}let x=Math.max(0,Math.min(1,M/f)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let R=0;R<=s;R++){let w=R/s,P=w*Math.PI*2,F=Math.sin(P),N=Math.cos(P);g.x=-A*N,g.y=v,g.z=A*F,o.push(g.x,g.y,g.z),m.set(-A*N,b,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+S,x)}if(y>0){let R=(y-1)*_;for(let w=0;w<s;w++){let P=R+w,F=R+w+1,N=y*_+w,H=y*_+w+1;a.push(P,F,N),a.push(F,H,N)}}}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ai=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function y(){let v=new D,A=new D,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],w=S/r,P=w*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,H=N*l+o,G=Math.sin(H),Y=Math.cos(H);A.x=P*G,A.y=-w*n+m,A.z=P*Y,d.push(A.x,A.y,A.z),v.set(G,x,Y).normalize(),h.push(v.x,v.y,v.z),f.push(N,1-w),R.push(p++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let w=_[R][S],P=_[R+1][S],F=_[R+1][S+1],N=_[R][S+1];(t>0||R!==0)&&(u.push(w,P,N),b+=3),(e>0||R!==r-1)&&(u.push(P,F,N),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let A=p,b=new ft,x=new D,S=0,R=v===!0?t:e,w=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*w,0),h.push(0,w,0),f.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let H=F/s*l+o,G=Math.cos(H),Y=Math.sin(H);x.x=R*Y,x.y=m*w,x.z=R*G,d.push(x.x,x.y,x.z),h.push(0,w,0),b.x=G*.5+.5,b.y=Y*.5*w+.5,f.push(b.x,b.y),p++}for(let F=0;F<s;F++){let N=A+F,H=P+F;v===!0?u.push(H,H+1,N):u.push(H+1,H,N),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ze=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new D,v=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],A),l(M,v,A,y)}function l(y,M,v,A){let b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let R=y.clone().lerp(v,S/b),w=M.clone().lerp(v,S/b),P=b-S;for(let F=0;F<=P;F++)F===0&&S===b?x[S][F]=R:x[S][F]=R.clone().lerp(w,F/P)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let w=Math.floor(R/2);R%2===0?(h(x[S][w+1]),h(x[S+1][w]),h(x[S][w])):(h(x[S][w+1]),h(x[S+1][w+1]),h(x[S+1][w]))}}function c(y){let M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(v,1-A)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],A=a[y+4],b=Math.max(M,v,A),x=Math.min(M,v,A);b>.9&&x<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new D,M=new D,v=new D,A=new D,b=new ft,x=new ft,S=new ft;for(let R=0,w=0;R<r.length;R+=9,w+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),A.copy(y).add(M).add(v).divideScalar(3);let P=m(A);_(b,w+0,y,P),_(x,w+2,M,P),_(S,w+4,v,P)}}function _(y,M,v,A){A<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Vt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends Er{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zf=new D,$f=new D,vh=new cu,Mh=new cu,bh=new cu,il=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($f.subVectors(s[0],s[1]).add(s[0]),c=$f);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),vh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),Mh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),bh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Mh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),bh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(vh.calc(l),Mh.calc(l),bh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function d0(i,t){let e=1-i;return e*e*t}function p0(i,t){return 2*(1-i)*i*t}function m0(i,t){return i*i*t}function ea(i,t,e,n){return d0(i,t)+p0(i,e)+m0(i,n)}function g0(i,t){let e=1-i;return e*e*e*t}function x0(i,t){let e=1-i;return 3*e*e*i*t}function _0(i,t){return 3*(1-i)*i*i*t}function y0(i,t){return i*i*i*t}function na(i,t,e,n,s){return g0(i,t)+x0(i,e)+_0(i,n)+y0(i,s)}var _a=class extends On{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends On{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y),na(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends On{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends On{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends On{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends On{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Jf(o,l.x,c.x,u.x,d.x),Jf(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:_a,CubicBezierCurve3:sl,EllipseCurve:Er,LineCurve:ya,LineCurve3:rl,QuadraticBezierCurve:va,QuadraticBezierCurve3:al,SplineCurve:Ma}),ol=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ch[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ba=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ya(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new va(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new _a(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Er(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mn=class extends ba{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ba().fromJSON(s))}return this}};function v0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=w0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<s;h+=e){let f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Sa(r,a,e,o,l,c,0),a}function Jd(i,t,e,n,s){let r;if(s===F0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Kf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Kf(a/n|0,i[a],i[a+1],r);return r&&wr(r,r.next)&&(wa(r),r=r.next),r}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&P0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?b0(i,n,s,r):M0(i)){t.push(l.i,i.i,c.i),wa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=S0(Ts(i),t),Sa(i,t,e,n,s,r,2)):a===2&&E0(i,t,e,n,s,r):Sa(Ts(i),t,e,n,s,r,1);break}}}function M0(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ta(s,o,r,l,a,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function b0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),_=Math.max(o,l,c),m=Math.max(u,d,h),g=Ph(f,p,t,e,n),y=Ph(_,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ta(o,u,l,d,c,h,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ta(o,u,l,d,c,h,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ta(o,u,l,d,c,h,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ta(o,u,l,d,c,h,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function S0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&jd(n,e,e.next,s)&&Ea(n,s)&&Ea(s,n)&&(t.push(n.i,e.i,s.i),wa(e),wa(e.next),e=i=s),e=e.next}while(e!==i);return Ts(e)}function E0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let l=Qd(a,o);a=Ts(a,a.next),l=Ts(l,l.next),Sa(a,t,e,n,s,r,0),Sa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L0(c))}s.sort(T0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function T0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function A0(i,t){let e=R0(i,t);if(!e)return t;let n=Qd(e,i);return Ts(n,n.next),Ts(e,e.next)}function R0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ea(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&C0(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function C0(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function P0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,I0(s)}function I0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ta(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Kd(i,t,e,n,s,r,a,o)}function D0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(Ea(i,t)&&Ea(t,i)&&U0(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||wr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function jd(i,t,e,n){let s=Lo(Xe(i,t,e)),r=Lo(Xe(i,t,n)),a=Lo(Xe(e,n,i)),o=Lo(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||a===0&&Io(e,i,n)||o===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ea(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function U0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qd(i,t){let e=Ih(i.i,i.x,i.y),n=Ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kf(i,t,e,n){let s=Ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Lh=class{static triangulate(t,e,n=2){return v0(t,e,n)}},_i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jf(t),Qf(n,t);let a=t.length;e.forEach(jf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qf(n,e[l]);let o=Lh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var oi=class i extends Re{constructor(t=new Mn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:O0,M,v=!1,A,b,x,S;if(g){M=g.getSpacedPoints(u),v=!0,h=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,ht),b=new D,x=new D,S=new D}h||(m=0,f=0,p=0,_=0);let R=o.extractPoints(c),w=R.shape,P=R.holes;!_i.isClockWise(w)&&(w=w.reverse());for(let ht=0,bt=P.length;ht<bt;ht++){let $=P[ht];_i.isClockWise($)&&(P[ht]=$.reverse())}function N(ht){let $=10000000000000001e-36,lt=ht[0];for(let et=1;et<=ht.length;et++){let gt=et%ht.length,ct=ht[gt],dt=ct.x-lt.x,Dt=ct.y-lt.y,Ut=dt*dt+Dt*Dt,k=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(lt.x),Math.abs(lt.y)),oe=$*k*k;if(Ut<=oe){ht.splice(gt,1),et--;continue}lt=ct}}N(w),P.forEach(N);let H=P.length,G=w;for(let ht=0;ht<H;ht++){let bt=P[ht];w=w.concat(bt)}function Y(ht,bt,$){return bt||ee("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(bt,$)}let B=w.length;function I(ht,bt,$){let lt,et,gt,ct=ht.x-bt.x,dt=ht.y-bt.y,Dt=$.x-ht.x,Ut=$.y-ht.y,k=ct*ct+dt*dt,oe=ct*Ut-dt*Dt;if(Math.abs(oe)>Number.EPSILON){let Jt=Math.sqrt(k),Kt=Math.sqrt(Dt*Dt+Ut*Ut),Mt=bt.x-dt/Jt,be=bt.y+ct/Jt,Wt=$.x-Ut/Kt,te=$.y+Dt/Kt,C=((Wt-Mt)*Ut-(te-be)*Dt)/(ct*Ut-dt*Dt);lt=Mt+ct*C-ht.x,et=be+dt*C-ht.y;let E=lt*lt+et*et;if(E<=2)return new ft(lt,et);gt=Math.sqrt(E/2)}else{let Jt=!1;ct>Number.EPSILON?Dt>Number.EPSILON&&(Jt=!0):ct<-Number.EPSILON?Dt<-Number.EPSILON&&(Jt=!0):Math.sign(dt)===Math.sign(Ut)&&(Jt=!0),Jt?(lt=-dt,et=ct,gt=Math.sqrt(k)):(lt=ct,et=dt,gt=Math.sqrt(k/2))}return new ft(lt/gt,et/gt)}let L=[];for(let ht=0,bt=G.length,$=bt-1,lt=ht+1;ht<bt;ht++,$++,lt++)$===bt&&($=0),lt===bt&&(lt=0),L[ht]=I(G[ht],G[$],G[lt]);let V=[],ot,mt=L.concat();for(let ht=0,bt=H;ht<bt;ht++){let $=P[ht];ot=[];for(let lt=0,et=$.length,gt=et-1,ct=lt+1;lt<et;lt++,gt++,ct++)gt===et&&(gt=0),ct===et&&(ct=0),ot[lt]=I($[lt],$[gt],$[ct]);V.push(ot),mt=mt.concat(ot)}let At;if(m===0)At=_i.triangulateShape(G,P);else{let ht=[],bt=[];for(let $=0;$<m;$++){let lt=$/m,et=f*Math.cos(lt*Math.PI/2),gt=p*Math.sin(lt*Math.PI/2)+_;for(let ct=0,dt=G.length;ct<dt;ct++){let Dt=Y(G[ct],L[ct],gt);zt(Dt.x,Dt.y,-et),lt===0&&ht.push(Dt)}for(let ct=0,dt=H;ct<dt;ct++){let Dt=P[ct];ot=V[ct];let Ut=[];for(let k=0,oe=Dt.length;k<oe;k++){let Jt=Y(Dt[k],ot[k],gt);zt(Jt.x,Jt.y,-et),lt===0&&Ut.push(Jt)}lt===0&&bt.push(Ut)}}At=_i.triangulateShape(ht,bt)}let K=At.length,_t=p+_;for(let ht=0;ht<B;ht++){let bt=h?Y(w[ht],mt[ht],_t):w[ht];v?(x.copy(A.normals[0]).multiplyScalar(bt.x),b.copy(A.binormals[0]).multiplyScalar(bt.y),S.copy(M[0]).add(x).add(b),zt(S.x,S.y,S.z)):zt(bt.x,bt.y,0)}for(let ht=1;ht<=u;ht++)for(let bt=0;bt<B;bt++){let $=h?Y(w[bt],mt[bt],_t):w[bt];v?(x.copy(A.normals[ht]).multiplyScalar($.x),b.copy(A.binormals[ht]).multiplyScalar($.y),S.copy(M[ht]).add(x).add(b),zt(S.x,S.y,S.z)):zt($.x,$.y,d/u*ht)}for(let ht=m-1;ht>=0;ht--){let bt=ht/m,$=f*Math.cos(bt*Math.PI/2),lt=p*Math.sin(bt*Math.PI/2)+_;for(let et=0,gt=G.length;et<gt;et++){let ct=Y(G[et],L[et],lt);zt(ct.x,ct.y,d+$)}for(let et=0,gt=P.length;et<gt;et++){let ct=P[et];ot=V[et];for(let dt=0,Dt=ct.length;dt<Dt;dt++){let Ut=Y(ct[dt],ot[dt],lt);v?zt(Ut.x,Ut.y+M[u-1].y,M[u-1].x+$):zt(Ut.x,Ut.y,d+$)}}}St(),Lt();function St(){let ht=s.length/3;if(h){let bt=0,$=B*bt;for(let lt=0;lt<K;lt++){let et=At[lt];Me(et[2]+$,et[1]+$,et[0]+$)}bt=u+m*2,$=B*bt;for(let lt=0;lt<K;lt++){let et=At[lt];Me(et[0]+$,et[1]+$,et[2]+$)}}else{for(let bt=0;bt<K;bt++){let $=At[bt];Me($[2],$[1],$[0])}for(let bt=0;bt<K;bt++){let $=At[bt];Me($[0]+B*u,$[1]+B*u,$[2]+B*u)}}n.addGroup(ht,s.length/3-ht,0)}function Lt(){let ht=s.length/3,bt=0;yt(G,bt),bt+=G.length;for(let $=0,lt=P.length;$<lt;$++){let et=P[$];yt(et,bt),bt+=et.length}n.addGroup(ht,s.length/3-ht,1)}function yt(ht,bt){let $=ht.length;for(;--$>=0;){let lt=$,et=$-1;et<0&&(et=ht.length-1);for(let gt=0,ct=u+m*2;gt<ct;gt++){let dt=B*gt,Dt=B*(gt+1),Ut=bt+lt+dt,k=bt+et+dt,oe=bt+et+Dt,Jt=bt+lt+Dt;Ht(Ut,k,oe,Jt)}}}function zt(ht,bt,$){l.push(ht),l.push(bt),l.push($)}function Me(ht,bt,$){se(ht),se(bt),se($);let lt=s.length/3,et=y.generateTopUV(n,s,lt-3,lt-2,lt-1);ce(et[0]),ce(et[1]),ce(et[2])}function Ht(ht,bt,$,lt){se(ht),se(bt),se(lt),se(bt),se($),se(lt);let et=s.length/3,gt=y.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ce(gt[0]),ce(gt[1]),ce(gt[3]),ce(gt[1]),ce(gt[2]),ce(gt[3])}function se(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ce(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return B0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ch[s.type]().fromJSON(s)),new i(n,t.options)}},O0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-d),new ft(h,1-p),new ft(_,1-g)]:[new ft(o,1-l),new ft(u,1-d),new ft(f,1-p),new ft(m,1-g)]}};function B0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fi=class i extends el{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},je=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*h-a;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),b=y+1+c*g;f.push(M,v,b),f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ta=class i extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new D,p=new ft;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,v=y+n+1,A=y+n+2,b=y+1;o.push(M,v,b),o.push(v,A,b)}}this.setIndex(o),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Aa=class i extends Re{constructor(t=new Mn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(a,2));function c(u){let d=s.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];_i.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=_i.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],M=y[0]+d,v=y[1]+d,A=y[2]+d;n.push(M,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return z0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function z0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var de=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,h=new D,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=a+M*o,A=t*Math.cos(v),b=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,w=s+R*r;d.x=-b*Math.cos(w),d.y=A,d.z=b*Math.sin(w),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(R+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=u[g][y+1],v=u[g][y],A=u[g+1][y],b=u[g+1][y+1];(g!==0||a>0)&&f.push(M,v,b),(g!==n-1||l<Math.PI)&&f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Te=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new D,f=new D,p=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(td(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var tp={clone:Ds,merge:mn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var es=class extends si{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Bn=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,o=2*e-n;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=t,l=2*n-e;break;case Rh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+y*a[c+A]+M*a[l+A]+v*a[d+A];return r}},fl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},dl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*h+p*2,y=d[g],M=d[g+1],v=t*h+p*2,A=u[v],b=u[v+1],x=W0(n,e,y,A,s);r[p]=ep(x,_,M,b,m)}return r}};function ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function V0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function W0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ep(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=V0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Do(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Do(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Do(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[h+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Yo;var is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ia;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var xl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ia;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new yl,vl=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pa=class extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sh=new Vt,id=new D,sd=new D,Ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},No=new D,Uo=new He,mi=new D,Ia=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Uo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(No,Uo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new D,rd=new ft,ad=new ft,on=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,rd,ad),e.subVectors(ad,rd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var La=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends Ml{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,Tr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new on(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new on(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new on(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new on(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new on(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",X0=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",q0="[^"+uu.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",fu),Z0=/(WCOD+)?/.source.replace("WCOD",q0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),K0=new RegExp("^"+Y0+Z0+$0+J0+"$"),j0=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],Nh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let e=K0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(n)||Fo.includes(e.objectIndex)||Fo.includes(s)||Fo.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Nh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var od=new Vt,As=class{constructor(t,e,n=0,s=1/0){this.ray=new ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return od.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(od),this}intersectObject(t,e=!0,n=[]){return Uh(t,this,n,e),n.sort(ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uh(t[s],this,n,e);return n.sort(ld),n}};function ld(i,t){return i.distance-t.distance}function Uh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Uh(r[a],t,e,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function du(i,t,e,n){let s=Q0(n);switch(e){case nu:return i*t;case Rl:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case ka:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(i){switch(i){case An:case jh:return{byteLength:1,components:1};case Cr:case Qh:case ci:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case li:case wl:case pn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rg(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`uniform sampler2D dfgLUT;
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:yg,bumpmap_pars_fragment:vg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:wg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Kg,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Vg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:$g,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ax,lightprobes_pars_fragment:ox,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:_x,morphcolor_vertex:yx,morphnormal_vertex:vx,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:Ex,normal_pars_fragment:wx,normal_pars_vertex:Tx,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:$x,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distance_vert:d_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:__,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:M_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:E_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},qa=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Cs});r.uniforms.tEquirect.value=e;let a=new Rt(s,r),o=e.minFilter;return e.minFilter===Is&&(e.minFilter=Je),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Rt(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,t,e){return new qa(i,{minFilter:Is,generateMipmaps:t,type:ci,colorSpace:sa,depthBuffer:e})}function Ir(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:bn,blending:Cs,depthTest:!1,depthWrite:!1})}function ip(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z_=256,rp=256,k_=512,gu=class{constructor(t){this._cubeMapGenerator=new fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lc(6/r),16),z_),o=Math.min(2*a,rp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dc(a,!1,!1),n.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=H_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lc(s),rp),k_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function H_(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},wi={basic:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:mn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:mn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:mn([Ft.points,Ft.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:mn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:mn([Ft.common,Ft.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:mn([Ft.sprite,Ft.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:mn([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:mn([Ft.lights,Ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};wi.physical={uniforms:mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var hc={r:0,b:0,g:0},G_=new Vt,wp=new ae;wp.set(-1,0,0,0,1,0,0,0,1);function V_(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Oi||x===as||x===Na||x===Ua)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new gu(i)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let b=!1,x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Rt(new Ke(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ds(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==we,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new je(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ds(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,b){A.getRGB(hc,hu(i)),e.buffers.color.setClear(hc.r,hc.g,hc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:y,dispose:v}}function W_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(P,F,N,H,G){let Y=!1,B=d(P,H,N,F);r!==B&&(r=B,c(r.object)),Y=f(P,H,N,G),Y&&p(P,H,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(P,F,N,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,F,N,H){let G=H.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let B=P.isInstancedMesh===!0?P.id:0,I=Y[B];I===void 0&&(I={},Y[B]=I);let L=I[N.id];L===void 0&&(L={},I[N.id]=L);let V=L[G];return V===void 0&&(V=h(l()),L[G]=V),V}function h(P){let F=[],N=[],H=[];for(let G=0;G<e;G++)F[G]=0,N[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:H,object:P,attributes:{},index:null}}function f(P,F,N,H){let G=r.attributes,Y=F.attributes,B=0,I=N.getAttributes();for(let L in I)if(I[L].location>=0){let ot=G[L],mt=Y[L];if(mt===void 0&&(L==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),L==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor)),ot===void 0||ot.attribute!==mt||mt&&ot.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==H}function p(P,F,N,H){let G={},Y=F.attributes,B=0,I=N.getAttributes();for(let L in I)if(I[L].location>=0){let ot=Y[L];ot===void 0&&(L==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),L==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor));let mt={};mt.attribute=ot,ot&&ot.data&&(mt.data=ot.data),G[L]=mt,B++}r.attributes=G,r.attributesNum=B,r.index=H}function _(){let P=r.newAttributes;for(let F=0,N=P.length;F<N;F++)P[F]=0}function m(P){g(P,0)}function g(P,F){let N=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;N[P]=1,H[P]===0&&(i.enableVertexAttribArray(P),H[P]=1),G[P]!==F&&(i.vertexAttribDivisor(P,F),G[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let N=0,H=F.length;N<H;N++)F[N]!==P[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function M(P,F,N,H,G,Y,B){B===!0?i.vertexAttribIPointer(P,F,N,G,Y):i.vertexAttribPointer(P,F,N,H,G,Y)}function v(P,F,N,H){_();let G=H.attributes,Y=N.getAttributes(),B=F.defaultAttributeValues;for(let I in Y){let L=Y[I];if(L.location>=0){let V=G[I];if(V===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let ot=V.normalized,mt=V.itemSize,At=t.get(V);if(At===void 0)continue;let K=At.buffer,_t=At.type,St=At.bytesPerElement,Lt=_t===i.INT||_t===i.UNSIGNED_INT||V.gpuType===wl;if(V.isInterleavedBufferAttribute){let yt=V.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Me=V.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ht=0;Ht<L.locationSize;Ht++)g(L.location+Ht,yt.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<L.locationSize;Ht++)m(L.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ht=0;Ht<L.locationSize;Ht++)M(L.location+Ht,mt/L.locationSize,_t,ot,zt*St,(Me+mt/L.locationSize*Ht)*St,Lt)}else{if(V.isInstancedBufferAttribute){for(let yt=0;yt<L.locationSize;yt++)g(L.location+yt,V.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let yt=0;yt<L.locationSize;yt++)m(L.location+yt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let yt=0;yt<L.locationSize;yt++)M(L.location+yt,mt/L.locationSize,_t,ot,mt*St,mt/L.locationSize*yt*St,Lt)}}else if(B!==void 0){let ot=B[I];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(L.location,ot);break;case 3:i.vertexAttrib3fv(L.location,ot);break;case 4:i.vertexAttrib4fv(L.location,ot);break;default:i.vertexAttrib1fv(L.location,ot)}}}}y()}function A(){R();for(let P in n){let F=n[P];for(let N in F){let H=F[N];for(let G in H){let Y=H[G];for(let B in Y)u(Y[B].object),delete Y[B];delete H[G]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let N in F){let H=F[N];for(let G in H){let Y=H[G];for(let B in Y)u(Y[B].object),delete Y[B];delete H[G]}}delete n[P.id]}function x(P){for(let F in n){let N=n[F];for(let H in N){let G=N[H];if(G[P.id]===void 0)continue;let Y=G[P.id];for(let B in Y)u(Y[B].object),delete Y[B];delete G[P.id]}}}function S(P){for(let F in n){let N=n[F],H=P.isInstancedMesh===!0?P.id:0,G=N[H];if(G!==void 0){for(let Y in G){let B=G[Y];for(let I in B)u(B[I].object),delete B[I];delete G[Y]}delete N[H],Object.keys(N).length===0&&delete n[F]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function X_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Vn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==An&&x!==pn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:A,samples:b}}function Y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=u(p,h,M,f);for(let A=0;A!==M;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var ap=256,Z_=3,$_=20,Tp=256,Ap=16,J_=3,K_=new D,j_=new Bt,pc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=K_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(j_));let m=new Tr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,lc(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===as?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=ty());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-J_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Tp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ey());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Q_(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function ty(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function ey(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function ny(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Na||f===Ua)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new qa(p.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Na||f===Ua,_=f===Oi||f===as;if(p||_){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new pc(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new pc(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Na?h.mapping=Oi:f===Ua&&(h.mapping=as),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function iy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,M=m.count>=65535?_r:xr,v=new M(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,R=0;S<y;S+=3){let w=x[S+0],P=x[S+1],F=x[S+2];A[R++]=w,A[R++]=P,A[R++]=P,A[R++]=F,A[R++]=F,A[R++]=w}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,w=x+1,P=x+2;A[S++]=R,A[S++]=w,A[S++]=w,A[S++]=P,A[S++]=P,A[S++]=R}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ry(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function oy(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*A*4*d),x=new la(b,v,A,d);x.type=pn,x.needsUpdate=!0;let S=M*4;for(let w=0;w<d;w++){let P=m[w],F=g[w],N=y[w],H=v*A*4*w;for(let G=0;G<P.count;G++){let Y=G*S;f===!0&&(s.fromBufferAttribute(P,G),b[H+Y+0]=s.x,b[H+Y+1]=s.y,b[H+Y+2]=s.z,b[H+Y+3]=0),p===!0&&(s.fromBufferAttribute(F,G),b[H+Y+4]=s.x,b[H+Y+5]=s.y,b[H+Y+6]=s.z,b[H+Y+7]=0),_===!0&&(s.fromBufferAttribute(N,G),b[H+Y+8]=s.x,b[H+Y+9]=s.y,b[H+Y+10]=s.z,b[H+Y+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ft(v,A)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ly(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var cy={[Vh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[qh]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function hy(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Re;u.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(u,d),f=new La(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,M=[],v=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let R=M[S];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new Nn(x,S,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(x,S,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ui(x,S),r===!0&&(c.format=Si,c.type=Ls)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<M.length;w++){let P=M[w];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===bi&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let R=a,w=o;for(let P=0;P<M.length;P++){let F=M[P];F.enabled!==!1&&(F.render(b,w,R,S),F.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},ye.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");let P=cy[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Rp=new vn,Cp=new Ui(1,1),Pp=new ga(1),Ip=new la,Lp=new Ko,Dp=new ma,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gc(i,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function my(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),sn(e,n)}}function gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),sn(e,n)}}function xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),sn(e,n)}}function _y(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function xc(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(Cp):r=Rp,e.setTexture2D(t||r,s)}function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lp,s)}function Ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(Pp):r=Dp,e.setTextureCube(t||r,s)}function Cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ip,s)}function Py(i){switch(i){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return My;case 5125:return by;case 36294:return Sy;case 36295:return Ey;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,t){i.uniform1fv(this.addr,t)}function Ly(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dy(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ny(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function Uy(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fy(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Oy(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function By(i,t){i.uniform1iv(this.addr,t)}function zy(i,t){i.uniform2iv(this.addr,t)}function ky(i,t){i.uniform3iv(this.addr,t)}function Hy(i,t){i.uniform4iv(this.addr,t)}function Gy(i,t){i.uniform1uiv(this.addr,t)}function Vy(i,t){i.uniform2uiv(this.addr,t)}function Wy(i,t){i.uniform3uiv(this.addr,t)}function Xy(i,t){i.uniform4uiv(this.addr,t)}function qy(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xc(Cp):a=Rp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yy(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lp,r[a])}function Zy(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xc(Pp):a=Dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $y(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ip,r[a])}function Jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return ky;case 35669:case 35673:return Hy;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}var xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Py(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function fp(i,t){i.seq.push(t),i.map[t.id]=t}function Ky(i,t,e){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fp(e,c===void 0?new xu(o,i,t):new _u(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new yu(o),fp(e,d)),e=d}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ky(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jy=37297,Qy=0;function t1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pp=new ae;function e1(i){ye._getMatrix(pp,ye.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t1(i.getShaderSource(t),o)}else return r}function n1(i,t){let e=e1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[Vh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[qh]:"ACESFilmic",[Zh]:"AgX",[$h]:"Neutral",[Yh]:"Custom"};function s1(i,t){let e=i1[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uc=new D;function r1(){ye.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function o1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xa(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(c1,h1)}function h1(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(u1,f1)}function f1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d1={[Rs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function p1(i){return d1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[as]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=p1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=g1(e),d=_1(e),h=a1(e),f=o1(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(_=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?fe.tonemapping_pars_fragment:"",e.toneMapping!==bi?s1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),a=vu(a),a=gp(a,e),a=xp(a,e),o=vu(o),o=gp(o,e),o=xp(o,e),a=_p(a),o=_p(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,M=g+m+o,v=dp(s,s.VERTEX_SHADER,y),A=dp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(A)||"",H=P.trim(),G=F.trim(),Y=N.trim(),B=!0,I=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,A);else{let L=mp(s,v,"vertex"),V=mp(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+L+`
`+V)}else H!==""?Qt("WebGLProgram: Program Info Log:",H):(G===""||Y==="")&&(I=!1);I&&(w.diagnostics={runnable:B,programLog:H,vertexShader:{log:G,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new Pr(s,p),S=l1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,jy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var v1=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}};function M1(i){return i===os||i===ka||i===Ha}function b1(i,t,e,n,s,r){let a=new pr,o=new Mu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,w,P,F){let N=w.fog,H=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||G,Y),I=h[x.type],L=n.precision;x.precision!==null&&(L=n.getMaxPrecision(x.precision),L!==x.precision&&Qt("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=V!==void 0?V.length:0,mt=0;H.morphAttributes.position!==void 0&&(mt=1),H.morphAttributes.normal!==void 0&&(mt=2),H.morphAttributes.color!==void 0&&(mt=3);let At,K,_t,St;if(I){let Ct=wi[I];At=Ct.vertexShader,K=Ct.fragmentShader}else{At=x.vertexShader,K=x.fragmentShader;let Ct=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,Ct,ue),_t=Ct.id,St=ue.id}let Lt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),zt=P.isInstancedMesh===!0,Me=P.isBatchedMesh===!0,Ht=!!x.map,se=!!x.matcap,ce=!!B,ht=ce&&B.isPMREMTexture===!0,bt=!!x.aoMap,$=!!x.lightMap,lt=!!x.bumpMap&&x.wireframe===!1,et=!!x.normalMap,gt=!!x.displacementMap,ct=!!x.emissiveMap,dt=!!x.metalnessMap,Dt=!!x.roughnessMap,Ut=x.anisotropy>0,k=x.clearcoat>0,oe=x.diffuseRoughness>0,Jt=x.dispersion>0,Kt=x.retroreflectivity>0,Mt=x.iridescence>0,be=x.sheen>0,Wt=x.transmission>0,te=Ut&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,E=k&&!!x.clearcoatNormalMap,j=k&&!!x.clearcoatRoughnessMap,O=oe&&!!x.diffuseRoughnessMap,z=Mt&&!!x.iridescenceMap,J=Mt&&!!x.iridescenceThicknessMap,st=be&&!!x.sheenColorMap,Z=be&&!!x.sheenRoughnessMap,W=!!x.specularMap,at=!!x.specularColorMap,pt=!!x.specularIntensityMap,U=Wt&&!!x.transmissionMap,nt=Wt&&!!x.thicknessMap,q=!!x.gradientMap,it=!!x.alphaMap,xt=x.alphaTest>0,vt=!!x.alphaHash,Gt=!!x.extensions,ut=bi;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ie=ht?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:K,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:Me,batchingColor:Me&&P._colorsTexture!==null,instancing:zt,instancingColor:zt&&P.instanceColor!==null,instancingMorph:zt&&P.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:se,envMap:ce,envMapMode:ce&&B.mapping,envMapPMREM:ht,envMapMaxLod:ht?ie.length-1:null,envMapSize:ht?ie[0].width:null,aoMap:bt,lightMap:$,bumpMap:lt,normalMap:et,displacementMap:gt,emissiveMap:ct,normalMapObjectSpace:et&&x.normalMapType===Ud,normalMapTangentSpace:et&&x.normalMapType===Ga,packedNormalMap:et&&x.normalMapType===Ga&&M1(x.normalMap.format),metalnessMap:dt,roughnessMap:Dt,anisotropy:Ut,anisotropyMap:te,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:oe,diffuseRoughnessMap:O,dispersion:Jt,retroreflection:Kt,iridescence:Mt,iridescenceMap:z,iridescenceThicknessMap:J,sheen:be,sheenColorMap:st,sheenRoughnessMap:Z,specularMap:W,specularColorMap:at,specularIntensityMap:pt,transmission:Wt,transmissionMap:U,thicknessMap:nt,gradientMap:q,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:vt,combine:x.combine,mapUv:Ht&&f(x.map.channel),aoMapUv:bt&&f(x.aoMap.channel),lightMapUv:$&&f(x.lightMap.channel),bumpMapUv:lt&&f(x.bumpMap.channel),normalMapUv:et&&f(x.normalMap.channel),displacementMapUv:gt&&f(x.displacementMap.channel),emissiveMapUv:ct&&f(x.emissiveMap.channel),metalnessMapUv:dt&&f(x.metalnessMap.channel),roughnessMapUv:Dt&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:st&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:W&&f(x.specularMap.channel),specularColorMapUv:at&&f(x.specularColorMap.channel),specularIntensityMapUv:pt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:it&&f(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(et||Ut),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(Ht||it),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=h[x.type],R;if(S){let w=wi[S];R=tp.clone(w.uniforms)}else R=x.uniforms;return R}function M(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new y1(i,S,x,s),c.push(R),u.set(S,R)),R}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:b}}function S1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,_,m,g){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=p,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(h,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,f,p,_,m,g){let y=o(h,f,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,f){e.length>1&&e.sort(h||E1),n.length>1&&n.sort(f||vp),s.length>1&&s.sort(f||vp)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function w1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Mp,i.set(n,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function A1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R1=0;function C1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P1(i){let t=new T1,e=A1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Vt,a=new Vt;function o(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,y=0,M=0,v=0,A=0,b=0,x=0,S=0,R=0;c.sort(C1);for(let P=0,F=c.length;P<F;P++){let N=c[P],H=N.color,G=N.intensity,Y=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===os?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*G,d+=H.g*G,h+=H.b*G;else if(N.isSunLight){let I=t.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let L=N.shadow,V=e.get(N);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=B;let ot=L.getViewportCount();for(let mt=0;mt<ot;mt++)n.sunShadowMatrix[_+mt]=L.getMatrix(mt),n.sunShadowCascade[_+mt]=L._cascadeData[mt];_+=ot,p++}n.sun[f]=I,f++}else if(N.isDirectionalLight){let I=t.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let L=N.shadow,V=e.get(N);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=I,m++}else if(N.isSpotLight){let I=t.get(N);I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(H).multiplyScalar(G),I.distance=Y,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,n.spot[y]=I;let L=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,L.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=L.matrix,N.castShadow){let V=e.get(N);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=B,x++}y++}else if(N.isRectAreaLight){let I=t.get(N);I.color.copy(H).multiplyScalar(G),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=I,M++}else if(N.isPointLight){let I=t.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){let L=N.shadow,V=e.get(N);V.shadowIntensity=L.intensity,V.shadowBias=L.bias,V.shadowNormalBias=L.normalBias,V.shadowRadius=L.radius,V.shadowMapSize=L.mapSize,V.shadowCameraNear=L.camera.near,V.shadowCameraFar=L.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=I,g++}else if(N.isHemisphereLight){let I=t.get(N);I.skyColor.copy(N.color).multiplyScalar(G),I.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[v]=I,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==M||w.hemiLength!==v||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=m,w.pointLength=g,w.spotLength=y,w.rectAreaLength=M,w.hemiLength=v,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=x,w.numSpotMaps=S,n.version=R1++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bp(i){let t=new P1(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bp(i),t.set(s,[o])):r>=a.length?(o=new bp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,N1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],U1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sp=new Vt,Wa=new D,mu=new D;function F1(i,t,e){let n=new Mi,s=new ft,r=new ft,a=new ve,o=new cl,l=new hl,c={},u=e.maxTextureSize,d={[rs]:bn,[bn]:rs,[Sn]:Sn},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===ud&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=b.length;H<G;H++){let Y=b[H],B=Y.shadow;if(B===void 0){Qt("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let I=B.getFrameExtents();s.multiply(I),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/I.x),s.x=r.x*I.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/I.y),s.y=r.y*I.y,B.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=L,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ar){if(Y.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Nn(s.x,s.y,{format:os,type:ci,minFilter:Je,magFilter:Je,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new Ui(s.x,s.y,pn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=yi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe}else Y.isPointLight?(B.map=new qa(s.x),B.map.depthTexture=new ga(s.x,li)):(B.map=new Nn(s.x,s.y),B.map.depthTexture=new Ui(s.x,s.y,li)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=yi,this.type===Rs?(B.map.depthTexture.compareFunction=L?ru:su,B.map.depthTexture.minFilter=Je,B.map.depthTexture.magFilter=Je):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,S);let ot=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let mt=0;mt<V;mt++){let At=B.getCamera(mt);if(Y.isPointLight){let K=B.camera,_t=B.matrix,St=Y.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Wa.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Wa),mu.copy(K.position),mu.add(N1[mt]),K.up.copy(U1[mt]),K.lookAt(mu),K.updateMatrixWorld(),_t.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Sp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Sp,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=B.getFrustum(mt),v(x,S,At,Y,ot,this.type)}B.isPointLightShadow!==!0&&this.type===Ar&&y(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,P)};function y(b,x){let S=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nn(s.x,s.y,{format:os,type:ci}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,R){let w=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=w.uuid,N=x.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let G=H[N];G===void 0&&(G=w.clone(),H[N]=G,x.addEventListener("dispose",A)),w=G}if(w.visible=x.visible,w.wireframe=x.wireframe,R===Ar?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=S}return w}function v(b,x,S,R,w,P){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Ar)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let H=t.update(b),G=b.material;if(Array.isArray(G)){let Y=H.groups;for(let B=0,I=Y.length;B<I;B++){let L=Y[B],V=G[L.materialIndex];if(V&&V.visible){let ot=M(b,V,R,P);b.onBeforeShadow(i,b,x,S,H,ot,L),i.renderBufferDirect(S,null,H,ot,b,L),b.onAfterShadow(i,b,x,S,H,ot,L)}}}else if(G.visible){let Y=M(b,G,R,P);b.onBeforeShadow(i,b,x,S,H,Y,null),i.renderBufferDirect(S,null,H,Y,b,null),b.onAfterShadow(i,b,x,S,H,Y,null)}}let N=b.children;for(let H=0,G=N.length;H<G;H++)v(N[H],x,S,R,w,P)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let R=c[S],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function O1(i,t){function e(){let U=!1,nt=new ve,q=null,it=new ve(0,0,0,0);return{setMask:function(xt){q!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){U=xt},setClear:function(xt,vt,Gt,ut,ie){ie===!0&&(xt*=ut,vt*=ut,Gt*=ut),nt.set(xt,vt,Gt,ut),it.equals(nt)===!1&&(i.clearColor(xt,vt,Gt,ut),it.copy(nt))},reset:function(){U=!1,q=null,it.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,q=null,it=null,xt=null;return{setReversed:function(vt){if(nt!==vt){let Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),nt=vt;let ut=xt;xt=null,this.setClear(ut)}},getReversed:function(){return nt},setTest:function(vt){vt?yt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(vt){q!==vt&&!U&&(i.depthMask(vt),q=vt)},setFunc:function(vt){if(nt&&(vt=Xd[vt]),it!==vt){switch(vt){case zo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=vt}},setLocked:function(vt){U=vt},setClear:function(vt){xt!==vt&&(xt=vt,nt&&(vt=1-vt),i.clearDepth(vt))},reset:function(){U=!1,q=null,it=null,xt=null,nt=!1}}}function s(){let U=!1,nt=null,q=null,it=null,xt=null,vt=null,Gt=null,ut=null,ie=null;return{setTest:function(Yt){U||(Yt?yt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!U&&(i.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,Ct,ue){(q!==Yt||it!==Ct||xt!==ue)&&(i.stencilFunc(Yt,Ct,ue),q=Yt,it=Ct,xt=ue)},setOp:function(Yt,Ct,ue){(vt!==Yt||Gt!==Ct||ut!==ue)&&(i.stencilOp(Yt,Ct,ue),vt=Yt,Gt=Ct,ut=ue)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ie!==Yt&&(i.clearStencil(Yt),ie=Yt)},reset:function(){U=!1,nt=null,q=null,it=null,xt=null,vt=null,Gt=null,ut=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,A=null,b=null,x=null,S=new Bt(0,0,0),R=0,w=!1,P=null,F=null,N=null,H=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,I=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=I>=1):L.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=I>=2);let V=null,ot={},mt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),K=new ve().fromArray(mt),_t=new ve().fromArray(At);function St(U,nt,q,it){let xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<q;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(nt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}let Lt={};Lt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(cr),et(!1),gt(Oh),yt(i.CULL_FACE),$(Cs);function yt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function zt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Me(U,nt){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===nt&&h[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),h[i.DRAW_FRAMEBUFFER]=nt,h[i.READ_FRAMEBUFFER]=nt,!0):h[U]===nt?!1:(i.bindFramebuffer(U,nt),h[U]=nt,!0)}function Ht(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function se(U,nt){let q=p,it=!1;if(U){q=f.get(nt),q===void 0&&(q=[],f.set(nt,q));let xt=U.textures;if(q.length!==xt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Gt=xt.length;vt<Gt;vt++)q[vt]=i.COLOR_ATTACHMENT0+vt;q.length=xt.length,it=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,it=!0);it&&i.drawBuffers(q)}function ce(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let ht={[Ps]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};ht[md]=i.MIN,ht[gd]=i.MAX;let bt={[xd]:i.ZERO,[_d]:i.ONE,[yd]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[Gh]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(U,nt,q,it,xt,vt,Gt,ut,ie,Yt){if(U===Cs){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),U!==fd){if(U!==g||Yt!==w){if((y!==Ps||A!==Ps)&&(i.blendEquation(i.FUNC_ADD),y=Ps,A=Ps),Yt)switch(U){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}M=null,v=null,b=null,x=null,S.set(0,0,0),R=0,g=U,w=Yt}return}xt=xt||nt,vt=vt||q,Gt=Gt||it,(nt!==y||xt!==A)&&(i.blendEquationSeparate(ht[nt],ht[xt]),y=nt,A=xt),(q!==M||it!==v||vt!==b||Gt!==x)&&(i.blendFuncSeparate(bt[q],bt[it],bt[vt],bt[Gt]),M=q,v=it,b=vt,x=Gt),(ut.equals(S)===!1||ie!==R)&&(i.blendColor(ut.r,ut.g,ut.b,ie),S.copy(ut),R=ie),g=U,w=!1}function lt(U,nt){U.side===Sn?zt(i.CULL_FACE):yt(i.CULL_FACE);let q=U.side===bn;nt&&(q=!q),et(q),U.blending===Rr&&U.transparent===!1?$(Cs):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let it=U.stencilWrite;o.setTest(it),it&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function gt(U){U!==cd?(yt(i.CULL_FACE),U!==F&&(U===Oh?i.cullFace(i.BACK):U===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),F=U}function ct(U){U!==N&&(B&&i.lineWidth(U),N=U)}function dt(U,nt,q){U?(yt(i.POLYGON_OFFSET_FILL),(H!==nt||G!==q)&&(H=nt,G=q,a.getReversed()&&(nt=-nt,q=-q),i.polygonOffset(nt,q))):zt(i.POLYGON_OFFSET_FILL)}function Dt(U){U?yt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function Ut(U){U===void 0&&(U=i.TEXTURE0+Y-1),V!==U&&(i.activeTexture(U),V=U)}function k(U,nt,q){q===void 0&&(V===null?q=i.TEXTURE0+Y-1:q=V);let it=ot[q];it===void 0&&(it={type:void 0,texture:void 0},ot[q]=it),(it.type!==U||it.texture!==nt)&&(V!==q&&(i.activeTexture(q),V=q),i.bindTexture(U,nt||Lt[U]),it.type=U,it.texture=nt)}function oe(){let U=ot[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function be(){try{i.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function j(){try{i.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function O(){try{i.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function z(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function J(U,nt){d[U]!==nt&&(i.pixelStorei(U,nt),d[U]=nt)}function st(U){K.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function Z(U){_t.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function W(U,nt){let q=c.get(nt);q===void 0&&(q=new WeakMap,c.set(nt,q));let it=q.get(U);it===void 0&&(it=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,it,it),q.set(U,it))}function at(U,nt,q){let xt=c.get(nt).get(U);l[xt]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,q),l[xt]=q)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},V=null,ot={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,A=null,b=null,x=null,S=new Bt(0,0,0),R=0,w=!1,P=null,F=null,N=null,H=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:zt,bindFramebuffer:Me,getBoundFramebuffer:Ht,drawBuffers:se,useProgram:ce,setBlending:$,setMaterial:lt,setFlipSided:et,setCullFace:gt,setLineWidth:ct,setPolygonOffset:dt,setScissorTest:Dt,activeTexture:Ut,bindTexture:k,unbindTexture:oe,compressedTexImage2D:Jt,compressedTexImage3D:Kt,texImage2D:j,texImage3D:O,pixelStorei:J,getParameter:z,updateUBOMapping:W,uniformBlockBinding:at,texStorage2D:C,texStorage3D:E,texSubImage2D:Mt,texSubImage3D:be,compressedTexSubImage2D:Wt,compressedTexSubImage3D:te,scissor:st,viewport:Z,reset:pt}}function B1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):aa("canvas")}function y(C,E,j){let O=1,z=te(C);if((z.width>j||z.height>j)&&(O=j/Math.max(z.width,z.height)),O<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(O*z.width),st=Math.floor(O*z.height);h===void 0&&(h=g(J,st));let Z=E?g(J,st):h;return Z.width=J,Z.height=st,Z.getContext("2d").drawImage(C,0,0,J,st),Qt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+J+"x"+st+")."),Z}else return"data"in C&&Qt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),C;return C}function M(C){return C.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,j,O,z,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;O&&(st=t.get("EXT_texture_norm16"),st||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(j===i.FLOAT&&(Z=i.R32F),j===i.HALF_FLOAT&&(Z=i.R16F),j===i.UNSIGNED_BYTE&&(Z=i.R8),j===i.UNSIGNED_SHORT&&st&&(Z=st.R16_EXT),j===i.SHORT&&st&&(Z=st.R16_SNORM_EXT)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(Z=i.R8UI),j===i.UNSIGNED_SHORT&&(Z=i.R16UI),j===i.UNSIGNED_INT&&(Z=i.R32UI),j===i.BYTE&&(Z=i.R8I),j===i.SHORT&&(Z=i.R16I),j===i.INT&&(Z=i.R32I)),E===i.RG&&(j===i.FLOAT&&(Z=i.RG32F),j===i.HALF_FLOAT&&(Z=i.RG16F),j===i.UNSIGNED_BYTE&&(Z=i.RG8),j===i.UNSIGNED_SHORT&&st&&(Z=st.RG16_EXT),j===i.SHORT&&st&&(Z=st.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(Z=i.RG8UI),j===i.UNSIGNED_SHORT&&(Z=i.RG16UI),j===i.UNSIGNED_INT&&(Z=i.RG32UI),j===i.BYTE&&(Z=i.RG8I),j===i.SHORT&&(Z=i.RG16I),j===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),j===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),j===i.UNSIGNED_INT&&(Z=i.RGB32UI),j===i.BYTE&&(Z=i.RGB8I),j===i.SHORT&&(Z=i.RGB16I),j===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),j===i.UNSIGNED_INT&&(Z=i.RGBA32UI),j===i.BYTE&&(Z=i.RGBA8I),j===i.SHORT&&(Z=i.RGBA16I),j===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_SHORT&&st&&(Z=st.RGB16_EXT),j===i.SHORT&&st&&(Z=st.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let W=J?ra:ye.getTransfer(z);j===i.FLOAT&&(Z=i.RGBA32F),j===i.HALF_FLOAT&&(Z=i.RGBA16F),j===i.UNSIGNED_BYTE&&(Z=W===we?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&st&&(Z=st.RGBA16_EXT),j===i.SHORT&&st&&(Z=st.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,E){let j;return C?E===null||E===li||E===Ls?j=i.DEPTH24_STENCIL8:E===pn?j=i.DEPTH32F_STENCIL8:E===Cr&&(j=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===li||E===Ls?j=i.DEPTH_COMPONENT24:E===pn?j=i.DEPTH_COMPONENT32F:E===Cr&&(j=i.DEPTH_COMPONENT16),j}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==Je?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function w(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function P(C){N(C.target)}function F(C){H(C.target)}function N(C){C.removeEventListener("dispose",P),w(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function H(C){C.removeEventListener("dispose",F),w(C),I(C)}function G(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):N(E))}p.clear(),d.clear()}function Y(C){let E=n.get(C);if(E.__webglInit===void 0)return;let j=C.source,O=f.get(j);if(O){let z=O[E.__cacheKey];z.usedTimes--,z.usedTimes===0&&B(C),Object.keys(O).length===0&&f.delete(j)}n.remove(C)}function B(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let j=C.source,O=f.get(j);delete O[E.__cacheKey],a.memory.textures--}function I(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&N(j),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(E.__webglFramebuffer[z]))for(let J=0;J<E.__webglFramebuffer[z].length;J++)i.deleteFramebuffer(E.__webglFramebuffer[z][J]);else i.deleteFramebuffer(E.__webglFramebuffer[z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[z])}else{if(Array.isArray(E.__webglFramebuffer))for(let z=0;z<E.__webglFramebuffer.length;z++)i.deleteFramebuffer(E.__webglFramebuffer[z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let z=0;z<E.__webglColorRenderbuffer.length;z++)E.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let O=C.textures;for(let z=0,J=O.length;z<J;z++){let st=n.get(O[z]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(O[z])}n.remove(C)}let L=0;function V(){L=0}function ot(){return L}function mt(C){L=C}function At(){let C=L;return C>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function K(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function _t(C,E){let j=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let O=C.image;if(O===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,C,E);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function St(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){$(j,C,E);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function Lt(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){$(j,C,E);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function yt(C,E){let j=n.get(C);if(C.version>0&&j.__version!==C.version){lt(j,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let zt={[hr]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},Me={[qe]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[Kh]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Dd]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},Ht={[Od]:i.NEVER,[au]:i.ALWAYS,[Bd]:i.LESS,[su]:i.LEQUAL,[zd]:i.EQUAL,[ru]:i.GEQUAL,[kd]:i.GREATER,[Hd]:i.NOTEQUAL};function se(C,E){let j=E.magFilter,O=E.minFilter;if(E.type===pn&&E.format!==yi&&E.format!==Si&&t.has("OES_texture_float_linear")===!1&&((j!==qe||O!==qe&&O!==El)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=qe,O=O!==qe&&O!==Je&&E.mipmaps.length>0?El:qe),i.texParameteri(C,i.TEXTURE_WRAP_S,zt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,zt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,zt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Me[j]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Me[O]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Kh&&E.minFilter!==Is||E.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(C,E){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let O=E.source,z=f.get(O);z===void 0&&(z={},f.set(O,z));let J=K(E);if(J!==C.__cacheKey){z[J]===void 0&&(z[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),z[J].usedTimes++;let st=z[C.__cacheKey];st!==void 0&&(z[C.__cacheKey].usedTimes--,st.usedTimes===0&&B(E)),C.__cacheKey=J,C.__webglTexture=z[J].texture}return j}function ht(C,E,j){return Math.floor(Math.floor(C/j)/E)}function bt(C,E,j,O){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,O,E.data);else{J.sort((pt,U)=>pt.start-U.start);let st=0;for(let pt=1;pt<J.length;pt++){let U=J[st],nt=J[pt],q=U.start+U.count,it=ht(nt.start,E.width,4),xt=ht(U.start,E.width,4);nt.start<=q+1&&it===xt&&ht(nt.start+nt.count-1,E.width,4)===it?U.count=Math.max(U.count,nt.start+nt.count-U.start):(++st,J[st]=nt)}J.length=st+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let pt=0,U=J.length;pt<U;pt++){let nt=J[pt],q=Math.floor(nt.start/4),it=Math.ceil(nt.count/4),xt=q%E.width,vt=Math.floor(q/E.width),Gt=it,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,xt,vt,Gt,ut,j,O,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function $(C,E,j){let O=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(O=i.TEXTURE_3D);let z=ce(C,E),J=E.source;e.bindTexture(O,C.__webglTexture,i.TEXTURE0+j);let st=n.get(J);if(J.version!==st.__version||z===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=ye.getPrimaries(ye.workingColorSpace),ie=E.colorSpace===Bi?null:ye.getPrimaries(E.colorSpace),Yt=E.colorSpace===Bi||ut===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let W=y(E.image,!1,s.maxTextureSize);W=Wt(E,W);let at=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),U=b(E.internalFormat,at,pt,E.normalized,E.colorSpace,E.isVideoTexture);se(O,E);let nt,q=E.mipmaps,it=E.isVideoTexture!==!0,xt=st.__version===void 0||z===!0,vt=J.dataReady,Gt=S(E,W);if(E.isDepthTexture)U=x(E.format===Si,E.type),xt&&(it?e.texStorage2D(i.TEXTURE_2D,1,U,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,U,W.width,W.height,0,at,pt,null));else if(E.isDataTexture)if(q.length>0){it&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,U,q[0].width,q[0].height);for(let ut=0,ie=q.length;ut<ie;ut++)nt=q[ut],it?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,at,pt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,at,pt,nt.data);E.generateMipmaps=!1}else it?(xt&&e.texStorage2D(i.TEXTURE_2D,Gt,U,W.width,W.height),vt&&bt(E,W,at,pt)):e.texImage2D(i.TEXTURE_2D,0,U,W.width,W.height,0,at,pt,W.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,U,q[0].width,q[0].height,W.depth);for(let ut=0,ie=q.length;ut<ie;ut++)if(nt=q[ut],E.format!==Vn)if(at!==null)if(it){if(vt)if(E.layerUpdates.size>0){let Yt=du(nt.width,nt.height,E.format,E.type);for(let Ct of E.layerUpdates){let ue=nt.data.subarray(Ct*Yt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Yt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ct,nt.width,nt.height,1,at,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,W.depth,at,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,W.depth,0,nt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,W.depth,at,pt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,W.depth,0,at,pt,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&xt&&e.texStorage2D(i.TEXTURE_2D,Gt,U,q[0].width,q[0].height);for(let ut=0,ie=q.length;ut<ie;ut++)nt=q[ut],E.format!==Vn?at!==null?it?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,at,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,nt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,at,pt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,at,pt,nt.data)}else if(E.isDataArrayTexture)if(it){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,U,W.width,W.height,W.depth),vt)if(E.layerUpdates.size>0){let ut=du(W.width,W.height,E.format,E.type);for(let ie of E.layerUpdates){let Yt=W.data.subarray(ie*ut/W.data.BYTES_PER_ELEMENT,(ie+1)*ut/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,W.width,W.height,1,at,pt,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,at,pt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,W.width,W.height,W.depth,0,at,pt,W.data);else if(E.isData3DTexture)it?(xt&&e.texStorage3D(i.TEXTURE_3D,Gt,U,W.width,W.height,W.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,at,pt,W.data)):e.texImage3D(i.TEXTURE_3D,0,U,W.width,W.height,W.depth,0,at,pt,W.data);else if(E.isFramebufferTexture){if(xt)if(it)e.texStorage2D(i.TEXTURE_2D,Gt,U,W.width,W.height);else{let ut=W.width,ie=W.height;for(let Yt=0;Yt<Gt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,U,ut,ie,0,at,pt,null),ut>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==ut){ut.appendChild(W),d.add(E),ut.onpaint=ue=>{let Ze=ue.changedElements;for(let Jn of d)Ze.includes(Jn.image)&&(Jn.needsUpdate=!0)},ut.requestPaint();return}let ie;try{ie=ut.getElementImageDefaultSize(W)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;ut.requestPaint();return}let Yt=Math.ceil(ie.width),Ct=Math.ceil(ie.height);if(Yt===0||Ct===0)return;(xt||C.__width!==Yt||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Yt,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Yt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(it&&xt){let ut=te(q[0]);e.texStorage2D(i.TEXTURE_2D,Gt,U,ut.width,ut.height)}for(let ut=0,ie=q.length;ut<ie;ut++)nt=q[ut],it?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at,pt,nt):e.texImage2D(i.TEXTURE_2D,ut,U,at,pt,nt);E.generateMipmaps=!1}else if(it){if(xt){let ut=te(W);e.texStorage2D(i.TEXTURE_2D,Gt,U,ut.width,ut.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,pt,W)}else e.texImage2D(i.TEXTURE_2D,0,U,at,pt,W);M(E)&&E.mipmapsAutoUpdate===!0&&v(O),st.__version=J.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function lt(C,E,j){if(E.image.length!==6)return;let O=ce(C,E),z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let J=n.get(z);if(z.version!==J.__version||O===!0){e.activeTexture(i.TEXTURE0+j);let st=ye.getPrimaries(ye.workingColorSpace),Z=E.colorSpace===Bi?null:ye.getPrimaries(E.colorSpace),W=E.colorSpace===Bi||st===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,pt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!at&&!pt?U[Ct]=y(E.image[Ct],!0,s.maxCubemapSize):U[Ct]=pt?E.image[Ct].image:E.image[Ct],U[Ct]=Wt(E,U[Ct]);let nt=U[0],q=r.convert(E.format,E.colorSpace),it=r.convert(E.type),xt=b(E.internalFormat,q,it,E.normalized,E.colorSpace),vt=E.isVideoTexture!==!0,Gt=J.__version===void 0||O===!0,ut=z.dataReady,ie=S(E,nt);se(i.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(xt=x(E.format===Si,E.type),Gt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,nt.width,nt.height,0,q,it,null)}else if(at){vt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){Yt=U[Ct].mipmaps;for(let ue=0;ue<Yt.length;ue++){let Ze=Yt[ue];E.format!==Vn?q!==null?vt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,0,0,Ze.width,Ze.height,q,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,xt,Ze.width,Ze.height,0,Ze.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,0,0,Ze.width,Ze.height,q,it,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,xt,Ze.width,Ze.height,0,q,it,Ze.data)}}}else{if(Yt=E.mipmaps,vt&&Gt){Yt.length>0&&ie++;let Ct=te(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(pt){vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,q,it,U[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,U[Ct].width,U[Ct].height,0,q,it,U[Ct].data);for(let ue=0;ue<Yt.length;ue++){let Jn=Yt[ue].image[Ct].image;vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,0,0,Jn.width,Jn.height,q,it,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,xt,Jn.width,Jn.height,0,q,it,Jn.data)}}else{vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,q,it,U[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,q,it,U[Ct]);for(let ue=0;ue<Yt.length;ue++){let Ze=Yt[ue];vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,0,0,q,it,Ze.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,xt,q,it,Ze.image[Ct])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),J.__version=z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function et(C,E,j,O,z,J){let st=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),W=b(j.internalFormat,st,Z,j.normalized,j.colorSpace),at=n.get(E),pt=n.get(j);if(pt.__renderTarget=E,!at.__hasExternalTextures){let U=Math.max(1,E.width>>J),nt=Math.max(1,E.height>>J);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,J,W,U,nt,E.depth,0,st,Z,null):e.texImage2D(z,J,W,U,nt,0,st,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,z,pt.__webglTexture,0,Kt(E)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,z,pt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let O=E.depthTexture,z=O&&O.isDepthTexture?O.type:null,J=x(E.stencilBuffer,z),st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(E),J,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(E),J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,C)}else{let O=E.textures;for(let z=0;z<O.length;z++){let J=O[z],st=r.convert(J.format,J.colorSpace),Z=r.convert(J.type),W=b(J.internalFormat,st,Z,J.normalized,J.colorSpace);Mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(E),W,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(E),W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(C,E,j){let O=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(E.depthTexture);z.__renderTarget=E;let J=O?E.depthTexture.image[0]:E.depthTexture.image;(!z.__webglTexture||J.width!==E.width||J.height!==E.height)&&(J.width=E.width,J.height=E.height,E.depthTexture.needsUpdate=!0),O?yt(E.depthTexture,0):_t(E.depthTexture,0);let st=z.__webglTexture,Z=Kt(E),W=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,at=E.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===yi)Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,W,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,W,st,0);else if(E.depthTexture.format===Si)Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,W,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,W,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(C){let E=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let O=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),O){let z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,O.removeEventListener("dispose",z)};O.addEventListener("dispose",z),E.__depthDisposeCallback=z}E.__boundDepthTexture=O}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let O=0;O<6;O++)ct(E.__webglFramebuffer[O],C,O);else C.texture.mipmaps.length>0?ct(E.__webglFramebuffer[0],C,0):ct(E.__webglFramebuffer,C,0);else if(j){E.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[O]),E.__webglDepthbuffer[O]===void 0)E.__webglDepthbuffer[O]=i.createRenderbuffer(),gt(E.__webglDepthbuffer[O],C,!1);else{let z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,J)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),gt(E.__webglDepthbuffer,C,!1);else{let z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(C,E,j){let O=n.get(C);E!==void 0&&et(O.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&dt(C)}function Ut(C){let E=C.texture,j=n.get(C),O=n.get(E);C.addEventListener("dispose",F),R(C);let z=C.textures,J=C.isWebGLCubeRenderTarget===!0,st=z.length>1;if(st||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=E.version,a.memory.textures++),J){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let W=0;W<E.mipmaps.length;W++)j.__webglFramebuffer[Z][W]=i.createFramebuffer()}else j.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)j.__webglFramebuffer[Z]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(st)for(let Z=0,W=z.length;Z<W;Z++){let at=n.get(z[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Z=0;Z<z.length;Z++){let W=z[Z];j.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Z]);let at=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),U=b(W.internalFormat,at,pt,W.normalized,W.colorSpace,C.isXRRenderTarget===!0),nt=Kt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,j.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)et(j.__webglFramebuffer[Z][W],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,W);else et(j.__webglFramebuffer[Z],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(st){for(let Z=0,W=z.length;Z<W;Z++){let at=z[Z],pt=n.get(at),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,pt.__webglTexture),se(U,at),et(j.__webglFramebuffer,C,at,i.COLOR_ATTACHMENT0+Z,U,0),M(at)&&v(U)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,O.__webglTexture),se(Z,E),E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)et(j.__webglFramebuffer[W],C,E,i.COLOR_ATTACHMENT0,Z,W);else et(j.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Z,0);M(E)?v(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&dt(C)}function k(C){let E=C.textures;for(let j=0,O=E.length;j<O;j++){let z=E[j];if(M(z)&&z.mipmapsAutoUpdate===!0){let J=A(C),st=n.get(z).__webglTexture;e.bindTexture(J,st),v(J),e.unbindTexture()}}}let oe=[];function Jt(C){if(C.samples>0){if(Mt(C)===!1){let E=C.textures,j=C.width,O=C.height,z=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(C),Z=E.length>1;if(Z)for(let at=0;at<E.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let at=0;at<E.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[at]);let pt=n.get(E[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,j,O,0,0,j,O,z,i.NEAREST),l===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&oe.push(J),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<E.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,st.__webglColorRenderbuffer[at]);let pt=n.get(E[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Kt(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Wt(C,E){let j=C.colorSpace,O=C.format,z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==sa&&j!==Bi&&(ye.getTransfer(j)===we?(O!==Vn||z!==An)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",j)),E}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=V,this.getTextureUnits=ot,this.setTextureUnits=mt,this.setTexture2D=_t,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=Dt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Mt,this.dispose=G}function z1(i,t){function e(n,s=Bi){let r,a=ye.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Vn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===ka||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Ha||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:k1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Su,g={},y=e.getContextAttributes(),M=null,v=null,A=[],b=[],x=new ft,S=null,R=null,w=new on;w.viewport=new ve;let P=new on;P.viewport=new ve;let F=[w,P],N=new bl,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=A[K];return _t===void 0&&(_t=new mr,A[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=A[K];return _t===void 0&&(_t=new mr,A[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=A[K];return _t===void 0&&(_t=new mr,A[K]=_t),_t.getHandSpace()};function Y(K){let _t=b.indexOf(K.inputSource);if(_t===-1)return;let St=A[_t];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",I);for(let K=0;K<A.length;K++){let _t=b[K];_t!==null&&(b[K]=null,A[K].disconnect(_t))}H=null,G=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(M),f=null,h=null,d=null,s=null,v=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Si:yi,Lt=y.stencil?Ls:li);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new Nn(h.textureWidth,h.textureHeight,{format:Vn,type:An,depthTexture:new Ui(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Nn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(K){for(let _t=0;_t<K.removed.length;_t++){let St=K.removed[_t],Lt=b.indexOf(St);Lt>=0&&(b[Lt]=null,A[Lt].disconnect(St))}for(let _t=0;_t<K.added.length;_t++){let St=K.added[_t],Lt=b.indexOf(St);if(Lt===-1){for(let zt=0;zt<A.length;zt++)if(zt>=b.length){b.push(St),Lt=zt;break}else if(b[zt]===null){b[zt]=St,Lt=zt;break}if(Lt===-1)break}let yt=A[Lt];yt&&yt.connect(St)}}function L(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=P.near=w.near=_t,N.far=P.far=w.far=St,(H!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,G=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Lt=K.parent,yt=N.cameras;L(N,Lt);for(let zt=0;zt<yt.length;zt++)L(yt[zt],Lt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),V(K,N,Lt)};function V(K,_t,St){St===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let ot=null;function mt(K,_t){if(u=_t.getViewerPose(c||a),p=_t,u!==null){let St=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Lt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Ht=0;Ht<St.length;Ht++){let se=St[Ht],ce=null;if(f!==null)ce=f.getViewport(se);else{let bt=d.getViewSubImage(h,se);ce=bt.viewport,Ht===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let ht=F[Ht];ht===void 0&&(ht=new on,ht.layers.enable(Ht),ht.viewport=new ve,F[Ht]=ht),ht.matrix.fromArray(se.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(se.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Ht===0&&(N.matrix.copy(ht.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(ht)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ht=d.getDepthInformation(St[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<St.length;Ht++){let se=St[Ht].camera;if(se){let ce=g[se];ce||(ce=new xa,g[se]=ce);let ht=d.getCameraImage(se);ce.sourceTexture=ht}}}}for(let St=0;St<A.length;St++){let Lt=b[St],yt=A[St];Lt!==null&&yt!==void 0&&yt.update(Lt,_t,c||a)}ot&&ot(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let At=new Ep;At.setAnimationLoop(mt),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}},G1=new Vt,Np=new ae;Np.set(-1,0,0,0,1,0,0,0,1);function V1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),v=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let R=0,w=S.length;R<w;R++)u(S[R],b,R,A);else u(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,v,A){if(h(y,M,v,A)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let w=x[R],P=_(w,!0);d(w,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function h(y,M,v,A){let b=y.value,x=M+"_"+v;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let S=A[x],R=!1;for(let w=0;w<b.length;w++)f(b[w],S,w)===!0&&(R=!0);return R}return f(b,A,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let A=M[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,A=16;for(let x=0,S=M.length;x<S;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,P=R.length;w<P;w++){let F=R[w],N=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(M[x])||Array.isArray(F.value),G=v;for(let B=0,I=N.length;B<I;B++){let L=N[B],V=_(L,H),ot=v%A,mt=ot%V.boundary,At=ot+mt;v+=mt,At!==0&&A-At<V.storage&&(v+=A-At),B===0&&(G=v),v+=V.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((v-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=v%A;return b>0&&(v+=A-b),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function q1(){return Ei===null&&(Ei=new ri(X1,16,16,os,ci),Ei.name="DFG_LUT",Ei.minFilter=Je,Ei.magFilter=Je,Ei.wrapS=gi,Ei.wrapT=gi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var mc=class{constructor(t={}){let{canvas:e=Gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Il,Pl,Cl]),g=new Set([An,li,Cr,Ls,Tl,Al]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,F=null,N=null,H=null,G=null;this._outputColorSpace=We;let Y=0,B=0,I=null,L=-1,V=null,ot=new ve,mt=new ve,At=null,K=new Bt(0),_t=0,St=e.width,Lt=e.height,yt=1,zt=null,Me=null,Ht=new ve(0,0,St,Lt),se=new ve(0,0,St,Lt),ce=!1,ht=new Mi,bt=new jo,$=!1,lt=!1,et=new Vt,gt=new D,ct=new ve,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Ut(){return I===null?yt:1}let k=n;function oe(T,X){return e.getContext(T,X)}let Jt,Kt,Mt,be,Wt,te,C,E,j,O,z,J,st,Z,W,at,pt,U,nt,q,it,xt,vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let X="webgl2";if(k=oe(X,T),k===null)throw oe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ee("WebGLRenderer: "+T.message),T}function Gt(){Jt=new iy(k),Jt.init(),it=new z1(k,Jt),Kt=new q_(k,Jt,t,it),Mt=new O1(k,Jt),Kt.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),N=k.createFramebuffer(),H=k.createFramebuffer(),G=k.createFramebuffer(),be=new ay(k),Wt=new S1,te=new B1(k,Jt,Mt,Wt,Kt,it,be),C=new ny(w),E=new rg(k),xt=new W_(k,E),j=new sy(k,E,be,xt),O=new ly(k,j,E,xt,be),U=new oy(k,Kt,te),W=new Y_(Wt),z=new b1(w,C,Jt,Kt,xt,W),J=new V1(w,Wt),st=new w1,Z=new I1(Jt),pt=new V_(w,C,Mt,O,p,l),at=new F1(w,O,Kt),vt=new W1(k,be,Kt,Mt),nt=new X_(k,Jt,be),q=new ry(k,Jt,be),be.programs=z.programs,w.capabilities=Kt,w.extensions=Jt,w.properties=Wt,w.renderLists=st,w.shadowMap=at,w.state=Mt,w.info=be}_!==An&&(R=new hy(_,e.width,e.height,o,s,r));let ut=new Eu(w,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T===void 0||T===yt||(yt=T,this.setSize(St,Lt,!1))},this.getSize=function(T){return T.set(St,Lt)},this.setSize=function(T,X,rt=!0){if(ut.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Lt=X,e.width=Math.floor(T*yt),e.height=Math.floor(X*yt),rt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(St*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(T,X,rt){St=T,Lt=X,yt=rt,e.width=Math.floor(T*rt),e.height=Math.floor(X*rt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(_===An){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,X,rt,Q){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,X,rt,Q),Mt.viewport(ot.copy(Ht).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,X,rt,Q){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,X,rt,Q),Mt.scissor(mt.copy(se).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){Mt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){zt=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,rt=!0){let Q=0;if(T){let tt=!1;if(I!==null){let Pt=I.texture.format;tt=m.has(Pt)}if(tt){let Pt=I.texture.type,Xt=g.has(Pt),It=pt.getClearColor(),Ot=pt.getClearAlpha(),jt=It.r,re=It.g,_e=It.b;Xt?(y[0]=jt,y[1]=re,y[2]=_e,y[3]=Ot,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=jt,M[1]=re,M[2]=_e,M[3]=Ot,k.clearBufferiv(k.COLOR,0,M))}else Q|=k.COLOR_BUFFER_BIT}X&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),pt.dispose(),st.dispose(),Z.dispose(),te.dispose(),Wt.dispose(),C.dispose(),O.dispose(),j.dispose(),xt.dispose(),vt.dispose(),z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",of),ut.removeEventListener("sessionend",lf),xs.stop()};function ie(T){T.preventDefault(),oa("WebGLRenderer: Context Lost."),P=!0}function Yt(){oa("WebGLRenderer: Context Restored."),P=!1;let T=be.autoReset,X=at.enabled,rt=at.autoUpdate,Q=at.needsUpdate,tt=at.type;Gt(),be.autoReset=T,at.enabled=X,at.autoUpdate=rt,at.needsUpdate=Q,at.type=tt}function Ct(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ue(T){let X=T.target;X.removeEventListener("dispose",ue),Ze(X)}function Ze(T){Jn(T),Wt.remove(T)}function Jn(T){let X=Wt.get(T).programs;X!==void 0&&(X.forEach(function(rt){z.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&z.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,rt,Q,tt,Pt){X===null&&(X=dt);let Xt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=zm(T,X,rt,Q,tt);Mt.setMaterial(Q,Xt);let Ot=rt.index,jt=1;if(Q.wireframe===!0){if(Ot=j.getWireframeAttribute(rt),Ot===void 0)return;jt=2}let re=rt.drawRange,_e=rt.attributes.position,Zt=re.start*jt,pe=(re.start+re.count)*jt;Pt!==null&&(Zt=Math.max(Zt,Pt.start*jt),pe=Math.min(pe,(Pt.start+Pt.count)*jt)),Ot!==null?(Zt=Math.max(Zt,0),pe=Math.min(pe,Ot.count)):_e!=null&&(Zt=Math.max(Zt,0),pe=Math.min(pe,_e.count));let Ye=pe-Zt;if(Ye<0||Ye===1/0)return;xt.setup(tt,Q,It,rt,Ot);let Ue,Le=nt;if(Ot!==null&&(Ue=E.get(Ot),Le=q,Le.setIndex(Ue)),tt.isMesh)Q.wireframe===!0?(Mt.setLineWidth(Q.wireframeLinewidth*Ut()),Le.setMode(k.LINES)):Le.setMode(k.TRIANGLES);else if(tt.isLine){let hn=Q.linewidth;hn===void 0&&(hn=1),Mt.setLineWidth(hn*Ut()),tt.isLineSegments?Le.setMode(k.LINES):tt.isLineLoop?Le.setMode(k.LINE_LOOP):Le.setMode(k.LINE_STRIP)}else tt.isPoints?Le.setMode(k.POINTS):tt.isSprite&&Le.setMode(k.TRIANGLES);if(tt.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Le.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let hn=tt._multiDrawStarts,qt=tt._multiDrawCounts,xn=tt._multiDrawCount,Ee=Ot?E.get(Ot).bytesPerElement:1,_s=Wt.get(Q).currentProgram.getUniforms();for(let un=0;un<xn;un++)_s.setValue(k,"_gl_DrawID",un),Le.render(hn[un]/Ee,qt[un])}else if(tt.isInstancedMesh)Le.renderInstances(Zt,Ye,tt.count);else if(rt.isInstancedBufferGeometry){let hn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,qt=Math.min(rt.instanceCount,hn);Le.renderInstances(Zt,Ye,qt)}else Le.render(Zt,Ye)};function af(T,X,rt,Q){F!==null&&T.isNodeMaterial&&F.setObject(Q,T),$===!0&&W.setState(T,rt,!1),T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Hr(T,X,Q),T.side=rs,T.needsUpdate=!0,Hr(T,X,Q),T.side=Sn):Hr(T,X,Q)}this.compile=function(T,X,rt=null){rt===null&&(rt=T),F!==null&&F.renderStart(T,X,rt),b=Z.get(rt),b.init(X),S.push(b),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),T!==rt&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),lt=this.localClippingEnabled,$=W.init(this.clippingPlanes,lt),$===!0&&W.setGlobalState(this.clippingPlanes,X),F!==null&&at.render(b.state.shadowsArray,rt,X);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let Xt=0;Xt<Pt.length;Xt++){let It=Pt[Xt];af(It,rt,X,tt),Q.add(It)}else af(Pt,rt,X,tt),Q.add(Pt)}),b=S.pop(),F!==null&&F.renderEnd(),Q},this.compileAsync=function(T,X,rt=null){let Q=this.compile(T,X,rt);return new Promise(tt=>{function Pt(){if(Q.forEach(function(Xt){let Ot=Wt.get(Xt).currentProgram;(Ot===void 0||Ot.isReady())&&Q.delete(Xt)}),Q.size===0){tt(T);return}setTimeout(Pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Xc=null;function Om(T){Xc&&Xc(T)}function of(){xs.stop()}function lf(){xs.start()}let xs=new Ep;xs.setAnimationLoop(Om),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){Xc=T,ut.setAnimationLoop(T),T===null?xs.stop():xs.start()},ut.addEventListener("sessionstart",of),ut.addEventListener("sessionend",lf),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,X);let rt=ut.enabled===!0&&ut.isPresenting===!0,Q=R!==null&&(I===null||rt)&&R.begin(w,I);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,X,I),b=Z.get(T,S.length),b.init(X),b.state.textureUnits=te.getTextureUnits(),S.push(b),et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?bt.setFromArrayCamera(X):ht.setFromProjectionMatrix(et,Gn,X.reversedDepth),lt=this.localClippingEnabled,$=W.init(this.clippingPlanes,lt),A=st.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Xt=w.xr.getDepthSensingMesh();Xt!==null&&qc(Xt,X,-1/0,w.sortObjects)}qc(T,X,0,w.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(zt,Me),Dt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Dt&&pt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),$===!0&&W.beginShadows();let tt=b.state.shadowsArray;if(at.render(tt,T,X),$===!0&&W.endShadows(),(Q&&R.hasRenderPass())===!1){let Xt=A.opaque,It=A.transmissive;if(b.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(It.length>0)for(let jt=0,re=Ot.length;jt<re;jt++){let _e=Ot[jt];hf(Xt,It,T,_e)}Dt&&pt.render(T);for(let jt=0,re=Ot.length;jt<re;jt++){let _e=Ot[jt];cf(A,T,_e,_e.viewport)}}else It.length>0&&hf(Xt,It,T,X),Dt&&pt.render(T),cf(A,T,X)}I!==null&&B===0&&(te.updateMultisampleRenderTarget(I),te.updateRenderTargetMipmap(I)),Q&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,X),xt.resetDefaultState(),L=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],te.setTextureUnits(b.state.textureUnits),$===!0&&W.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function qc(T,X,rt,Q){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Xt=X.isArrayCamera?bt:ht;if(!T.frustumCulled||T.intersectsFrustum(Xt)){Q&&ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);let It=O.update(T),Ot=T.material;Ot.visible&&A.push(T,It,Ot,rt,ct.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Xt=X.isArrayCamera?bt:ht;if(!T.frustumCulled||T.intersectsFrustum(Xt)){let It=O.update(T),Ot=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ct.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ct.copy(It.boundingSphere.center)),ct.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(Ot)){let jt=It.groups;for(let re=0,_e=jt.length;re<_e;re++){let Zt=jt[re],pe=Ot[Zt.materialIndex];pe&&pe.visible&&A.push(T,It,pe,rt,ct.z,Zt,X)}}else Ot.visible&&A.push(T,It,Ot,rt,ct.z,null,X)}}}let Pt=T.children;for(let Xt=0,It=Pt.length;Xt<It;Xt++)qc(Pt[Xt],X,rt,Q)}function cf(T,X,rt,Q){let{opaque:tt,transmissive:Pt,transparent:Xt}=T;b.setupLightsView(rt),$===!0&&W.setGlobalState(w.clippingPlanes,rt),Q&&Mt.viewport(ot.copy(Q)),tt.length>0&&to(tt,X,rt),Pt.length>0&&to(Pt,X,rt),Xt.length>0&&to(Xt,X,rt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function hf(T,X,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Zt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Nn(1,1,{generateMipmaps:!0,type:Zt?ci:An,minFilter:Is,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[Q.id],Xt=Q.viewport||ot;Pt.setSize(Xt.z*w.transmissionResolutionScale,Xt.w*w.transmissionResolutionScale);let It=w.getRenderTarget(),Ot=w.getActiveCubeFace(),jt=w.getActiveMipmapLevel();w.setRenderTarget(Pt),w.getClearColor(K),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),Dt&&pt.render(rt);let re=w.toneMapping;w.toneMapping=bi;let _e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),$===!0&&W.setGlobalState(w.clippingPlanes,Q),to(T,rt,Q),te.updateMultisampleRenderTarget(Pt),te.updateRenderTargetMipmap(Pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let pe=0,Ye=X.length;pe<Ye;pe++){let Ue=X[pe],{object:Le,geometry:hn,material:qt,group:xn}=Ue;if(qt.side===Sn&&Le.layers.test(Q.layers)){let Ee=qt.side;qt.side=bn,qt.needsUpdate=!0,uf(Le,rt,Q,hn,qt,xn),qt.side=Ee,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(te.updateMultisampleRenderTarget(Pt),te.updateRenderTargetMipmap(Pt))}w.setRenderTarget(It,Ot,jt),w.setClearColor(K,_t),_e!==void 0&&(Q.viewport=_e),w.toneMapping=re}function to(T,X,rt){let Q=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Pt=T.length;tt<Pt;tt++){let Xt=T[tt],{object:It,geometry:Ot,group:jt}=Xt,re=Xt.material;re.allowOverride===!0&&Q!==null&&(re=Q),It.layers.test(rt.layers)&&uf(It,X,rt,Ot,re,jt)}}function uf(T,X,rt,Q,tt,Pt){F!==null&&tt.isNodeMaterial&&F.setObject(T,tt),T.onBeforeRender(w,X,rt,Q,tt,Pt),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(w,X,rt,Q,T,Pt),tt.transparent===!0&&tt.side===Sn&&tt.forceSinglePass===!1?(tt.side=bn,tt.needsUpdate=!0,w.renderBufferDirect(rt,X,Q,tt,T,Pt),tt.side=rs,tt.needsUpdate=!0,w.renderBufferDirect(rt,X,Q,tt,T,Pt),tt.side=Sn):w.renderBufferDirect(rt,X,Q,tt,T,Pt),T.onAfterRender(w,X,rt,Q,tt,Pt)}function ff(T){let X=0;for(let rt of T)rt.texture!==null&&X++;return X}function Hr(T,X,rt){X.isScene!==!0&&(X=dt);let Q=Wt.get(T),tt=b.state.lights,Pt=b.state.shadowsArray,Xt=tt.state.version,It=z.getParameters(T,tt.state,Pt,X,rt,b.state.lightProbeGridArray),Ot=z.getProgramCacheKey(It),jt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let re=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=C.get(T.envMap||Q.environment,re),Q.envMapRotation=Q.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,jt===void 0&&(T.addEventListener("dispose",ue),jt=new Map,Q.programs=jt,Q.programVariants=new Map);let _e=jt.get(Ot);if(_e!==void 0){if(Q.currentProgram===_e&&Q.lightsStateVersion===Xt)return pf(T,It),_e}else It.uniforms=z.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,rt,It),T.onBeforeCompile(It,w),_e=z.acquireProgram(It,Ot),jt.set(Ot,_e),Q.uniforms=It.uniforms;let Zt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=W.uniform),pf(T,It),Q.needsLights=Hm(T),Q.lightsStateVersion=Xt,Q.needsLights&&(Zt.ambientLightColor.value=tt.state.ambient,Zt.sunLights.value=tt.state.sun,Zt.sunLightShadows.value=tt.state.sunShadow,Zt.directionalLights.value=tt.state.directional,Zt.directionalLightShadows.value=tt.state.directionalShadow,Zt.spotLights.value=tt.state.spot,Zt.spotLightShadows.value=tt.state.spotShadow,Zt.rectAreaLights.value=tt.state.rectArea,Zt.ltc_1.value=tt.state.rectAreaLTC1,Zt.ltc_2.value=tt.state.rectAreaLTC2,Zt.pointLights.value=tt.state.point,Zt.pointLightShadows.value=tt.state.pointShadow,Zt.hemisphereLights.value=tt.state.hemi,Zt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Zt.sunShadowCascade.value=tt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=tt.state.spotLightMatrix,Zt.spotLightMap.value=tt.state.spotLightMap,Zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=ff(b.state.lightProbeGridArray),Q.currentProgram=_e,Q.uniformsList=null,_e}function Bm(T,X,rt,Q,tt){let Pt=Wt.get(T),Xt=Pt.currentProgram.id+","+Q+","+tt,It=Pt.programVariants.get(Xt);return It===void 0?(It=Hr(T,X,rt),Pt.programVariants.set(Xt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=Q,Pt.toneMapping=tt),It}function df(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function pf(T,X){let rt=Wt.get(T);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function zm(T,X,rt,Q,tt){X.isScene!==!0&&(X=dt),te.resetTextureUnits();let Pt=X.fog,Xt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,It=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ye.workingColorSpace,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,jt=C.get(Q.envMap||Xt,Ot),re=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,_e=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Zt=!!rt.morphAttributes.position,pe=!!rt.morphAttributes.normal,Ye=!!rt.morphAttributes.color,Ue=bi;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ue=w.toneMapping);let Le=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,hn=Le!==void 0?Le.length:0,qt=Wt.get(Q),xn=b.state.lights;if($===!0&&(lt===!0||T!==V)){let Oe=T===V&&Q.id===L;W.setState(Q,T,Oe)}let Ee=!1,_s=!1;Q.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==xn.state.version||tt.isBatchedMesh&&qt.batching===!1||!tt.isBatchedMesh&&qt.batching===!0||tt.isBatchedMesh&&qt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&qt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&qt.instancing===!1||!tt.isInstancedMesh&&qt.instancing===!0||tt.isSkinnedMesh&&qt.skinning===!1||!tt.isSkinnedMesh&&qt.skinning===!0||tt.isInstancedMesh&&qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&qt.instancingMorph===!1&&tt.morphTexture!==null||qt.envMap!==jt||Q.fog===!0&&qt.fog!==Pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==W.numPlanes||qt.numIntersection!==W.numIntersection)||qt.vertexAlphas!==re||qt.vertexTangents!==_e||qt.morphTargets!==Zt||qt.morphNormals!==pe||qt.morphColors!==Ye||qt.morphTargetsCount!==hn||qt.numLightProbeGrids!==ff(b.state.lightProbeGridArray)?Ee=!0:(qt.outputColorSpace!==It||qt.toneMapping!==Ue)&&(_s=!0):(Ee=!0,qt.__version=Q.version);let un=qt.currentProgram;(Ee===!0||_s===!0)&&(un=_s===!0?Bm(Q,X,tt,It,Ue):Hr(Q,X,tt),F&&Q.isNodeMaterial&&F.onUpdateProgram(Q,un,qt));let eo=!1,$i=!1,ys=!1,Se=un.getUniforms(),an=qt.uniforms;if(Mt.useProgram(un.program)&&(eo=!0,$i=!0,ys=!0),Q.id!==L&&(L=Q.id,$i=!0),eo||V!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(k,"projectionMatrix",T.projectionMatrix),Se.setValue(k,"viewMatrix",T.matrixWorldInverse);let tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(k,gt.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Se.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,$i=!0,ys=!0)}if(qt.needsLights&&(xn.state.sunShadowMap.length>0&&Se.setValue(k,"sunShadowMap",xn.state.sunShadowMap,te),xn.state.directionalShadowMap.length>0&&Se.setValue(k,"directionalShadowMap",xn.state.directionalShadowMap,te),xn.state.spotShadowMap.length>0&&Se.setValue(k,"spotShadowMap",xn.state.spotShadowMap,te),xn.state.pointShadowMap.length>0&&Se.setValue(k,"pointShadowMap",xn.state.pointShadowMap,te)),tt.isSkinnedMesh){Se.setOptional(k,tt,"bindMatrix"),Se.setOptional(k,tt,"bindMatrixInverse");let Oe=tt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Se.setValue(k,"boneTexture",Oe.boneTexture,te))}tt.isBatchedMesh&&(Se.setOptional(k,tt,"batchingTexture"),Se.setValue(k,"batchingTexture",tt._matricesTexture,te),Se.setOptional(k,tt,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",tt._indirectTexture,te),Se.setOptional(k,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",tt._colorsTexture,te));let Kn=rt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&U.update(tt,rt,un),($i||qt.receiveShadow!==tt.receiveShadow)&&(qt.receiveShadow=tt.receiveShadow,Se.setValue(k,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(an.envMapIntensity.value=X.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=q1()),$i){if(Se.setValue(k,"toneMappingExposure",w.toneMappingExposure),qt.needsLights&&km(an,ys),Pt&&Q.fog===!0&&J.refreshFogUniforms(an,Pt),J.refreshMaterialUniforms(an,Q,yt,Lt,b.state.transmissionRenderTarget[T.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Oe=v,tn=0;for(let di of b.state.lightProbeGridArray)di.texture!==null&&(Oe.textures[tn]=di.texture,Oe.min[tn]=di.boundingBox.min,Oe.max[tn]=di.boundingBox.max,Oe.resolution[tn]=di.resolution,Oe.intensity[tn]=di.intensity,tn++);for(let di in Oe)Oe[di].length=tn;an.probesSH.value=Oe.textures,an.probesMin.value=Oe.min,an.probesMax.value=Oe.max,an.probesResolution.value=Oe.resolution,an.probesIntensity.value=Oe.intensity}Pr.upload(k,df(qt),an,te)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Pr.upload(k,df(qt),an,te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Se.setValue(k,"center",tt.center),Se.setValue(k,"modelViewMatrix",tt.modelViewMatrix),Se.setValue(k,"normalMatrix",tt.normalMatrix),Se.setValue(k,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Oe=Q.uniformsGroups;for(let tn=0,di=Oe.length;tn<di;tn++){let gf=Oe[tn];vt.update(gf,un),vt.bind(gf,un)}}return un}function km(T,X){T.ambientLightColor.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Hm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,X,rt){let Q=Wt.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Wt.get(T.texture).__webglTexture=X,Wt.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let rt=Wt.get(T);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,rt=0){I=T,Y=X,B=rt;let Q=null,tt=!1,Pt=!1;if(T){let It=Wt.get(T);if(It.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(k.FRAMEBUFFER,It.__webglFramebuffer),ot.copy(T.viewport),mt.copy(T.scissor),At=T.scissorTest,Mt.viewport(ot),Mt.scissor(mt),Mt.setScissorTest(At),L=-1;return}else if(It.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(It.__hasExternalTextures)te.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(It.__boundDepthTexture!==re){if(re!==null&&Wt.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let jt=Wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[X])?Q=jt[X][rt]:Q=jt[X],tt=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?Q=Wt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?Q=jt[rt]:Q=jt,ot.copy(T.viewport),mt.copy(T.scissor),At=T.scissorTest}else ot.copy(Ht).multiplyScalar(yt).round(),mt.copy(se).multiplyScalar(yt).round(),At=ce;if(rt!==0&&(Q=N),Mt.bindFramebuffer(k.FRAMEBUFFER,Q)&&Mt.drawBuffers(T,Q),Mt.viewport(ot),Mt.scissor(mt),Mt.setScissorTest(At),tt){let It=Wt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,rt)}else if(Pt){let It=X;for(let Ot=0;Ot<T.textures.length;Ot++){let jt=Wt.get(T.textures[Ot]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ot,jt.__webglTexture,rt,It)}}else if(T!==null&&rt!==0){let It=Wt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,rt)}L=-1};function mf(T){let X=Wt.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Kt.textureFormatReadable(T.format),X.__typeReadable=Kt.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,rt,Q,tt,Pt,Xt,It=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let jt=Mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,Ot);try{let re=T.textures[It],_e=re.format,Zt=re.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+It);let pe=mf(re);if(pe.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-Q&&rt>=0&&rt<=T.height-tt&&k.readPixels(X,rt,Q,tt,it.convert(_e),it.convert(Zt),Pt)}finally{Mt.bindFramebuffer(k.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(T,X,rt,Q,tt,Pt,Xt,It=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(X>=0&&X<=T.width-Q&&rt>=0&&rt<=T.height-tt){let jt=Mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,Ot);let re=T.textures[It],_e=re.format,Zt=re.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+It);let pe=mf(re);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ye),k.bufferData(k.PIXEL_PACK_BUFFER,Pt.byteLength,k.STREAM_READ),k.readPixels(X,rt,Q,tt,it.convert(_e),it.convert(Zt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(k.READ_FRAMEBUFFER,jt);let Ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wd(k,Ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ye),k.deleteSync(Ue),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,rt=0){let Q=Math.pow(2,-rt),tt=Math.floor(T.image.width*Q),Pt=Math.floor(T.image.height*Q),Xt=X!==null?X.x:0,It=X!==null?X.y:0;te.setTexture2D(T,0),Mt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Xt,It,tt,Pt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,X,rt=null,Q=null,tt=0,Pt=0){let Xt,It,Ot,jt,re,_e,Zt,pe,Ye,Ue=T.isCompressedTexture?T.mipmaps[Pt]:T.image;if(rt!==null)Xt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,jt=rt.min.x,re=rt.min.y,_e=rt.isBox3?rt.min.z:0;else{let Se=Math.pow(2,-tt);Xt=Math.floor(T.width*Se),It=Math.floor(T.height*Se),T.isDataArrayTexture?Ot=Ue.depth:T.isData3DTexture?Ot=Math.floor(Ue.depth*Se):Ot=1,jt=0,re=0,_e=0}Q!==null?(Zt=Q.x,pe=Q.y,Ye=Q.z):(Zt=0,pe=0,Ye=0);let Le=it.convert(X.format),hn=it.convert(X.type),qt;X.isData3DTexture?(te.setTexture3D(X,0),qt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(te.setTexture2DArray(X,0),qt=k.TEXTURE_2D_ARRAY):(te.setTexture2D(X,0),qt=k.TEXTURE_2D),Mt.activeTexture(k.TEXTURE0),Mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),Mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Mt.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let xn=Mt.getParameter(k.UNPACK_ROW_LENGTH),Ee=Mt.getParameter(k.UNPACK_IMAGE_HEIGHT),_s=Mt.getParameter(k.UNPACK_SKIP_PIXELS),un=Mt.getParameter(k.UNPACK_SKIP_ROWS),eo=Mt.getParameter(k.UNPACK_SKIP_IMAGES);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,Ue.width),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue.height),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,jt),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,re),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,_e);let $i=T.isDataArrayTexture||T.isData3DTexture,ys=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let Se=Wt.get(T),an=Wt.get(X),Kn=Wt.get(Se.__renderTarget),Oe=Wt.get(an.__renderTarget);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let tn=0;tn<Ot;tn++)$i&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,tt,_e+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(X).__webglTexture,Pt,Ye+tn)),k.blitFramebuffer(jt,re,jt+Xt,re+It,Zt,pe,Zt+Xt,pe+It,k.DEPTH_BUFFER_BIT,k.NEAREST);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||Wt.has(T)){let Se=Wt.get(T),an=Wt.get(X);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,H),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Kn=0;Kn<Ot;Kn++)$i?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.__webglTexture,tt,_e+Kn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,tt),ys?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,Pt,Ye+Kn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,Pt),tt!==0?k.blitFramebuffer(jt,re,jt+Xt,re+It,Zt,pe,Zt+Xt,pe+It,k.COLOR_BUFFER_BIT,k.NEAREST):ys?k.copyTexSubImage3D(qt,Pt,Zt,pe,Ye+Kn,jt,re,Xt,It):k.copyTexSubImage2D(qt,Pt,Zt,pe,jt,re,Xt,It);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ys?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(qt,Pt,Zt,pe,Ye,Xt,It,Ot,Le,hn,Ue.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(qt,Pt,Zt,pe,Ye,Ue.width,Ue.height,Ot,Le,Ue.data):k.texSubImage3D(qt,Pt,Zt,pe,Ye,Xt,It,Ot,Le,hn,Ue):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Pt,Zt,pe,Xt,It,Le,hn,Ue.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Pt,Zt,pe,Ue.width,Ue.height,Le,Ue.data):k.texSubImage2D(k.TEXTURE_2D,Pt,Zt,pe,Xt,It,Le,hn,Ue);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,xn),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,_s),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,un),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,eo),Pt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&k.generateMipmap(qt),Mt.unbindTexture()},this.initRenderTarget=function(T){Wt.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){Y=0,B=0,I=null,Mt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Ae={left:-1100,right:3320,top:-800,bottom:2350},Dr={left:-1100,right:2e3,top:-800,bottom:1400},En={left:348,right:350,top:680,bottom:590},Y1=38,_c=28,Ie=14;var cn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},Fp=["squirrel","duck","rabbit","cat","corgi"],ls=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],Ne={x:226,y:322,rx:101,ry:73},Ve={x:-620,y:420,rx:190,ry:118},Z1=[Ne,Ve],ke={x:305,y:156,doorY:218};var Op=1250;var Fs={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var wu=(i,t)=>Math.hypot((t.x-i.x)/i.rx,(t.y-i.y)/i.ry),bc=i=>wu(Ne,i)<=wu(Ve,i)?Ne:Ve;var $1=(i,t,[e,n],[s,r])=>{let a=s-e,o=r-n,l=Math.min(1,Math.max(0,((i-e)*a+(t-n)*o)/(a*a+o*o)));return Math.sqrt((i-e-a*l)**2+(t-n-o*l)**2)},J1=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],K1=i=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,n],s)=>{let[r,a]=t[s];return[[r*.75+e*.25,a*.75+n*.25],[r*.25+e*.75,a*.25+n*.75]]}),t.at(-1)],i),j1=J1.map(K1),Q1=j1.map(i=>({steps:i.slice(1).map((t,e)=>[i[e],t]),left:Math.min(...i.map(([t])=>t)),right:Math.max(...i.map(([t])=>t)),top:Math.min(...i.map(([,t])=>t)),bottom:Math.max(...i.map(([,t])=>t))}));function Ns(i,t,e=1/0){let n=e;for(let{steps:s,left:r,right:a,top:o,bottom:l}of Q1)if(!(Math.max(r-i,i-a,o-t,t-l)>=n))for(let[c,u]of s)n=Math.min(n,$1(i,t,c,u));return n}var Wn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([i,t])=>({x:i,y:t})),Sc=(i,t)=>({x:Wn[i].x+(t%3-1)*62,y:Wn[i].y+(t<3?-31:31)}),Ti={x:860,y:1230},Hi={base:1740,waves:[[28,230],[9,97]]},Ec=i=>Hi.base+Hi.waves.reduce((t,[e,n])=>t+Math.sin(i/n)*e,0),Us=1430,ln={x:1240,y:2110,r:120},ki={x:640,half:30,top:1640,bottom:1905},tv=({x:i,y:t})=>Math.abs(i-ki.x)<ki.half&&t>ki.top&&t<ki.bottom;function wc(i){return i.y>Hi.base-40&&i.y>Ec(i.x)&&!tv(i)&&Math.hypot(i.x-ln.x,i.y-ln.y)>ln.r}var Os={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var Bp=Object.values(Os).flatMap(({yard:i})=>i?[i]:[]),hi={x:2680,y:1200,rx:500,ry:158,half:46};function cs(i){let t=1+Math.sin(i*3)*.045,e=1+Math.cos(i*4)*.07;return{x:hi.x+Math.sin(i)*hi.rx*t,y:hi.y-Math.cos(i)*hi.ry*e}}var Up=Array.from({length:160},(i,t)=>({turn:t/160*Math.PI*2,...cs(t/160*Math.PI*2)}));function Tu({x:i,y:t}){let e=Up[0],n=1/0;for(let s of Up){let r=Math.hypot(s.x-i,s.y-t);r<n&&(n=r,e=s)}return{turn:e.turn,off:n}}var ev=(i,t)=>Math.hypot((i-hi.x)/(hi.rx+90),(t-hi.y)/(hi.ry+80))<1,Xn={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"}};function Bs({x:i,y:t}){return i>-40&&i<940&&t>-40&&t<600?"village":t>Us?"beach":i>2040?"park":i<0?t>700?"mushroom":"maple":i>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var rn={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var zp=(i,t,e)=>i>rn.wall[0]-e&&i<rn.wall[2]+e&&t>rn.wall[1]-e&&t<rn.wall[3]+e;function qn(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Tc=(()=>{let i=qn(77),t=[];for(let n=Dr.top+40;n<Dr.bottom-20;n+=86)for(let s=Dr.left+40;s<Dr.right-20;s+=90){let r=Math.round(s+(i()-.5)*52),a=Math.round(n+(i()-.5)*50),o=i(),l=.85+i()*.4,c=i()*6.28,u=Bs({x:r,y:a}),{tree:d}=Xn[u];r>-70&&r<970&&a>-70&&a<630||u==="farm"&&(a<1150||o>.4)||o>(u==="savanna"?.42:.8)||Ns(r,a)<52||wu(Ve,{x:r,y:a})<1.3||Math.abs(r-Ti.x)<190&&a>Ti.y-110||zp(r,a,50)||Object.values(Xn).some(h=>h.r&&Math.hypot(r-h.x,a-h.y)<h.r+20)||t.push({x:r,y:a,size:l,turn:c,kind:d??"leafy"})}let e=qn(78);for(let n=Ae.top+40;n<Us-20;n+=88)for(let s=Dr.right+20;s<Ae.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),a=Math.round(n+(e()-.5)*46),o=e(),l=.8+e()*.35,c=e()*6.28,u=a<-330||r>3270||r<2110;o>(u?.7:.3)||Ns(r,a,60)<52||ev(r,a)||a>Us-40||Bp.some(([d,h,f,p])=>r>d-46&&r<f+46&&a>h-46&&a<p+70)||t.push({x:r,y:a,size:l,turn:c,kind:"leafy"})}for(let n=Ae.left+60;n<Ae.right-60;n+=135){let s=Math.round(n+(e()-.5)*90),r=Math.round(1475+e()*150),a=.85+e()*.35,o=e()*6.28;e()>.72||Ns(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:a,turn:o,kind:"palm"})}return t})(),Mc=80,vc=new Map,nv=13;for(let i of Tc){let t=Math.floor(i.x/Mc)+","+Math.floor(i.y/Mc);vc.has(t)||vc.set(t,[]),vc.get(t).push(i)}function iv(i,t){let e=nv+Ie,n=Math.floor(i/Mc),s=Math.floor(t/Mc);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)for(let o of vc.get(n+r+","+(s+a))??[])if(Math.hypot(i-o.x,t-o.y)<e)return!0;return!1}var yc=(i,t)=>Math.abs(i-t)<Y1-Ie/2;function sv(i,t){let e=_c,n=900-_c,s=_c,r=560-_c;return i<e-Ie||i>n+Ie||t<s-Ie||t>r+Ie?!1:Math.abs(i-e)<Ie?!yc(t,En.left):Math.abs(i-n)<Ie?!yc(t,En.right):Math.abs(t-s)<Ie?!yc(i,En.top):Math.abs(t-r)<Ie?!yc(i,En.bottom):!1}function kp(i,t){if(i<Ae.left+Ie||i>Ae.right-Ie||t<Ae.top+Ie||t>Ae.bottom-Ie||sv(i,t))return!1;if(i>Dr.right){for(let[e,n,s,r]of Bp)if(i>e-Ie&&i<s+Ie&&t>n-Ie&&t<r+Ie)return!1}for(let e of Z1)if(((i-e.x)/(e.rx+Ie))**2+((t-e.y)/(e.ry+Ie))**2<1)return!1;return i<0||i>900||t<0||t>560?!iv(i,t)&&!(Math.abs(i-Ti.x)<66+Ie&&Math.abs(t-Ti.y)<46+Ie)&&!zp(i,t,Ie):Math.abs(i-ke.x)<55+Ie&&t>ke.y-55-Ie&&t<ke.y+36+Ie||ls.some(([e,n])=>Math.hypot(i-e,t-n)<24+Ie)?!1:!Object.values(cn).some(e=>Math.hypot(i-e.x,t-e.y)<43+Ie)}var Hp={swim:.62,bike:1.8,boat:1.45};var Rn={x:174,y:444};var Ac={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18}};var Au;function Gp(i="/models.bin"){return Au??=fetch(i).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(rv).catch(t=>{throw Au=void 0,t}),Au}function rv(i){let t=new DataView(i).getUint32(4,!0),{unit:e,meshes:n,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),r=Math.ceil((8+t)/4)*4,a={};for(let o of n){let l=new Re,c=new Int16Array(i,r+o.p,o.v*3);if(l.setAttribute("position",new De(Float32Array.from(c,u=>u/e),3)),l.setAttribute("normal",new De(new Int8Array(i,r+o.n,o.v*3),3,!0)),l.setIndex(new De(new Uint16Array(i,r+o.x,o.i),1)),o.j!==void 0&&(l.setAttribute("skinIndex",new De(new Uint8Array(i,r+o.j,o.v*4),4)),l.setAttribute("skinWeight",new De(new Uint8Array(i,r+o.w,o.v*4),4,!0))),o.c!==void 0){let u=new Uint8Array(i,r+o.c,o.v*3);l.setAttribute("color",new De(Float32Array.from(u,d=>d<10?d/255/12.92:((d/255+.055)/1.055)**2.4),3))}a[o.name]=l}return{...s,geometry:a}}var zs;function av(){if(zs)return zs;let i=64,t=new Uint8Array(i*4),e=(n,s,r)=>{let a=Math.min(1,Math.max(0,(r-n)/(s-n)));return a*a*(3-2*a)};for(let n=0;n<i;n++){let s=n/(i-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),n*4,n*4+4)}return zs=new ri(t,i,1),zs.minFilter=zs.magFilter=Je,zs.needsUpdate=!0,zs}var Ya=i=>Number(i).toFixed(4),Ru=i=>"vec3("+i.map(Ya).join(",")+")",Cu=i=>Ru(new Bt(i).toArray());function ne({color:i="#ffffff",vertexColors:t=!1,paint:e="",rim:n=.22,sway:s=0,key:r="",...a}={}){let o=new es({color:i,vertexColors:t,gradientMap:av(),...a});return o.onBeforeCompile=l=>{l.uniforms.uTime=hs,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${Ya(s)};
        transformed.z += cos(bend * .8) * lift * ${Ya(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${Ya(n)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>[e,n,s,r].join("|"),o}var hs={value:0};function Vp(i){return`diffuseColor.rgb = ${Cu(i.coat)};`+i.paint.map(([t,e,n,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Cu(n)}, blob(${r?"p":"m"}, ${Ru(t)}, ${Ru(e)}, ${Ya(s)}));`).join(`
`)}var Qe=(i,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Cu(i)}, ${t});`,Wp={vest:Qe("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Qe("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+Qe("#4f8f45","smoothstep(.1,.5,s)")+Qe("#ff7d7a","smoothstep(.5,.485,p.y)")+Qe("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:Qe("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+Qe("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Qe("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:Qe("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+Qe("#3f6fb5","smoothstep(.76,.78,p.y)")+Qe("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:Qe("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+Qe("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+Qe("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:Qe("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+Qe("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+Qe("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+Qe("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+Qe("#6b4226","smoothstep(.36,.31,d)")+Qe("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);"};function ks(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Xp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);let p=Xp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?pn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new De(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let _=u.getComponent(h,p);o.setComponent(h+d,p,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ov=new Float64Array(1),i2=new Int32Array(ov.buffer);var ge=(i,t,e,n,s=1,r=1,a=1,o=14)=>new de(i,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,n),Gi=(i,t,e,n=0,s=0,r=0,a=18)=>new Pe(i,t,e,a).translate(n,s,r),fs=(i,t,e=0,n=0,s=0,r=18)=>new ze(i,t,r).translate(e,n,s),Nr=(i,t,e=0,n=0,s=0)=>new Te(i,t,8,28).rotateX(Math.PI/2).translate(e,n,s),us=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),Pu=(i,t=.03)=>{let e=new Mn;e.moveTo(...i[0]);for(let n of i.slice(1))n.length===2?e.lineTo(...n):e.quadraticCurveTo(...n);return new oi(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-t/2)},Zp=(i,t,e,n,s=0)=>Pu([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(i,i,i).rotateY(s).translate(t,e,n),Rc=(i,t=1.32)=>[1,-1].map(e=>[new wn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),i]),Iu={beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(i,t)=>{i.rotation.z=Math.sin(t*3.1)*.07,i.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(i,t)=>{i.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(i=>[[ge(.075,i*.24,.37,.19,1,1,.6),"#ffffff"],[ge(.045,i*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new Te(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[Gi(.32,.29,.17,0,.07,0,24),"#ffc93c"],[Nr(.3,.035,0,0,0),"#ffe07a"],...us(6,i=>[fs(.085,.22,Math.sin(i)*.28,.24,Math.cos(i)*.28,8),"#ffc93c"]),...us(6,(i,t)=>[ge(.042,Math.sin(i)*.28,.36,Math.cos(i)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...us(6,(i,t)=>[ge(.04,Math.sin(i+.52)*.32,.06,Math.cos(i+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[Gi(.56,.58,.045,0,0,0,28),"#5a4bb0"],[fs(.36,.5,0,.25,0,20),"#6c5bd0"],[fs(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[Nr(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([i,t,e])=>[new Fi(.05).translate(i,t,e),"#ffe27a"]),[ge(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[fs(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((i,t)=>[Nr(.23-t*.062,.024,0,i,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...us(7,(i,t)=>[ge(.055,Math.cos(i)*.05,.57+t%3*.035,Math.sin(i)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[Gi(.3,.29,.24,0,.1,0,22),"#ffffff"],...us(6,i=>[ge(.2,Math.sin(i)*.2,.32,Math.cos(i)*.2),"#fdfbf5"]),[ge(.23,0,.42,0),"#ffffff"],[Nr(.297,.02,0,0,0),"#e2ded2"]]},propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...us(6,(i,t)=>[new de(.4,6,9,i,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new Pe(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[Gi(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[ge(.045,0,0,0,1,1,1,8),"#ff6b5e"],[ge(.17,.17,0,0,1,.1,.32),"#ffd54a"],[ge(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(i,t,e)=>{i.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let i=[[Nr(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let a=r/5*Math.PI*2;i.push([ge(.05,n+Math.cos(a)*.055*Math.cos(e),.04+Math.sin(a)*.055,s-Math.cos(a)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}i.push([ge(.036,n*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return i}}},qp=(i,t,e,n=.05)=>new Pe(t,e,n,22).rotateX(Math.PI/2).scale(1,.88,1).rotateY(i*.34).translate(i*.24,1.27,.615),Lu={shades:()=>[[qp(1,.165,.145),"#2d2b38"],[qp(-1,.165,.145),"#2d2b38"],...Rc("#2d2b38"),[new wn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(i=>[ge(.045,i*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],googly:()=>[...[1,-1].flatMap(i=>[[new Te(.15,.034,9,24).rotateY(i*.3).translate(i*.24,1.28,.61),"#6cb84e"],[ge(.14,i*.24,1.28,.56,1,1,.62),"#ffffff"],[ge(.065,i*.2,1.25,.645,1,1,.4),"#33303a"],[ge(.02,i*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...Rc("#6cb84e"),[new wn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(i=>[[Zp(.175,i*.25,1.28,.62,i*.32),"#ff4d7a"],[ge(.035,i*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...Rc("#ff8fae"),[new wn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[ge(.12,0,1.165,.69),"#ff3b3b"],[ge(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(i=>us(5,(t,e)=>[ge(.13,i*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(i=>[[ge(.1,i*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[ge(.075,i*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[ge(.045,i*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[ge(.03,i*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new Pe(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[ge(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new Te(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new Te(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new Pe(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[ge(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[Gi(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[ge(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new wn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...Rc("#3b3a46",1.3)]},Yp=(i,t,e,n)=>[[Pu(t.map(s=>s.map((r,a)=>a%2?r:r*i))),e],...n],Du={angel:{at:[0,.74,-.36],moving:[1,-1].map(i=>({at:[i*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>us(4,(e,n)=>[ge(.1+(3-t)*.018,i*(.12+n*.13),.16+n*.07-t*.13-n*t*.035,-.01*t,1.5,.62,.35,9),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=i*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(i=>({at:[i*.04,0,0],pieces:()=>[...Yp(i,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...Yp(i,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[ge(.1,i*.5,.4,0,1,1,.4,10),"#fff0a6"],[ge(.055,i*.66,.27,0,1,1,.6,8),"#ffffff"],[ge(.07,i*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=i*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[ge(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new Te(.41,.05,9,30).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([i,t,e])=>[ge(e,i,t,-.2+(i*i+t*t)*.7,1,1,.4,7),"#86c96f"])]},hero:{at:[0,.84,-.27],pieces:()=>[[Gi(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[Pu([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[Zp(.1,0,-.36,-.03),"#ffd94a"]],move:(i,t,e)=>{i.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(i=>[[Gi(.12,.12,.4,i*.15,0,0,16),"#eef1f6"],[fs(.12,.18,i*.15,.29,0,16),"#ff5d4d"],[Gi(.07,.1,.09,i*.15,-.24,0,12),"#7d8495"],[Nr(.122,.018,i*.15,.08,0),"#5fb3f0"],[ge(.04,i*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new Ke(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(i=>({at:[i*.15,-.3,0],pieces:()=>[[fs(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[fs(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,n)=>{t.scale.set(1,.35+n*.9+Math.sin(e*40+i)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([i,t,e,n])=>({at:[0,0,0],pieces:()=>[[ge(.19,i,t,-.12,1,1.18,1,14),e],[fs(.04,.05,i,t-.24,-.12,7),e],[ge(.045,i-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[Gi(.007,.007,Math.hypot(i,t-.25),0,Math.hypot(i,t-.25)/2,0,4).rotateZ(-Math.atan2(i,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,a)=>{s.rotation.z=Math.sin(r*1.4+n)*.07,s.rotation.x=-a*.3+Math.cos(r*1.1+n)*.05}}))}};var Nu=new Map,Za=(i,t)=>(Nu.has(i)||Nu.set(i,t()),Nu.get(i)),Uu=()=>Za("plain",()=>ne({vertexColors:!0,rim:.2})),lv=()=>Za("face",()=>new Ge({vertexColors:!0})),Cc=new Map;function Ur(i,t){if(Cc.has(i))return Cc.get(i);let e=t().map(([n,s])=>{let r=n.index?n.toNonIndexed():n,a=new Bt(s).toArray(),o=new Float32Array(r.attributes.position.count*3);for(let l=0;l<o.length;l+=3)o.set(a,l);return r.setAttribute("color",new De(o,3)),r.deleteAttribute("uv"),r});return Cc.set(i,ks(e)),Cc.get(i)}var Fu=(i,t,e,n,s=1,r=1,a=1,o=14)=>new de(i,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,n);function cv(i){return Ur("scarf-"+i.scarf+!!i.bell,()=>{let t=new Te(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(i.bell)return[[t.scale(1,.8,1).translate(0,.16,0),i.scarf],[Fu(.085,0,.77,.33),"#ffce45"],[Fu(.02,0,.745,.41),"#8a5a2b"]];let e=n=>new ze(.095,.2,10).scale(1,1,.5).rotateZ(n*.45).translate(n*.075,.7,.33);return[[t,i.scarf],[Fu(.07,0,.81,.32),i.scarf],[e(1),i.scarf],[e(-1),i.scarf]]})}var hv={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},Jp=Math.PI*2,Kp=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],$p=()=>Object.fromEntries(Kp.map(i=>[i,[0,0,0]])),ui=class{constructor(t,e,{lite:n=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new he,this.body=new he,this.root.add(this.body),this.bones={};let a=[];for(let[o,l]of Object.entries(t.bones)){let c=new Mr,u=t.bones[l.parent];c.position.fromArray(l.at.map((d,h)=>d-(u?.at[h]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[o]=c,a.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new da(a),this.coat=Za("coat-"+this.animal,()=>ne({paint:Vp(r),rim:.3})),this.skin=this.wear(this.animal+(n?"-lite":""),this.coat),this.scarf=this.pin("chest",cv(r),Uu()),this.faces={};for(let o of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+o],lv());l.visible=o==="calm",l.castShadow=!1,this.faces[o]=l}this.hand=new he,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=$p(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let n=new fa(this.library.geometry[t],e);return n.bind(this.skeleton,new Vt),n.frustumCulled=!1,n.castShadow=!0,this.body.add(n),n}pin(t,e,n){let s=new Rt(e,n);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=["hat","eyes","top","pants","back"].map(n=>t[n]??"").join();if(e!==this.outfitKey){this.outfitKey=e;for(let n of Object.values(this.garments))n.removeFromParent();this.garments={},this.moving=[];for(let n of["top","pants"]){let s=t[n];Ac[s]&&(this.garments[n]=this.wear(this.animal+"-"+n,Za("cloth-"+s,()=>ne({color:Ac[s].color,paint:Wp[s],rim:.18}))))}Iu[t.hat]&&(this.garments.hat=this.attach("head","hat-"+t.hat,Iu[t.hat])),Du[t.back]&&(this.garments.back=this.attach("chest","back-"+t.back,Du[t.back])),Lu[t.eyes]&&(this.garments.eyes=this.pin("head",Ur("eyes-"+t.eyes,Lu[t.eyes]),Uu()))}}attach(t,e,{prop:n,pieces:s,at:r,turn:a=[0,0,0],size:o=1,move:l,moving:c=[]}){let u=new he;u.position.fromArray(r).sub(new D(...this.library.bones[t].at)),u.rotation.set(...a),u.scale.setScalar(o);let d=(h,f=[0,0,0])=>{let p=new Rt(h,Uu());return p.position.fromArray(f),p.castShadow=!0,u.add(p),p};return n&&d(this.library.geometry["prop-"+n]),s&&d(Ur(e,s)),c.forEach((h,f)=>{let p=d(Ur(e+f,h.pieces),h.at);this.moving.push(_=>h.move(p,_,this.pace))}),l&&this.moving.push(h=>l(u,h,this.pace)),this.bones[t].add(u),u}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,n]of Object.entries(this.faces))n.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh){let n=e.userData.solid??=e.material;e.material=t?n:Za(n.uuid+"-faded",()=>{let s=ne({color:"#ffffff"});return s.copy(n),s.onBeforeCompile=n.onBeforeCompile,s.customProgramCacheKey=n.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,n={}){let r={target:$p(),lift:0,squash:1,lean:0,spin:0,mood:n.mood,rate:20},a=n.speed??0;this.pace=(this.pace??0)+(a-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let o=hv[this.animal];this.phase=(this.phase+t*o.rate*(.45+.55*a)*(a>.02?1:0))%(Jp*8),a>.02?this.walk(r,o,a):this.idle(r,e,n.kind?0:1),n.kind&&uv[n.kind]?.(r,n.time??e,this,n),this.settle(r,t,e)}walk({target:t},e,n){let s=Math.sin(this.phase),r=arguments[0],a=.35+.65*n;if(e.hop){let o=Math.max(0,s);r.lift=o*e.bounce*a,r.squash=1+o*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*a,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*a,t.legR[0]=-s*e.leg*a,t.armL[0]=-s*.75*a,t.armR[0]=s*.75*a,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*a,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*a,t.hips[1]=s*.12*a,t.hips[0]=.09*n;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,n){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!n)return;let a=r%9,o=Math.sin(Math.min(1,Math.max(0,(a-5.4)/2.4))*Math.PI);if(a<5.4||a>7.8)return;let l=Math.min(1,o*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,n){let s=1-Math.exp(-e*t.rate);for(let h of Kp){let f=this.pose[h],p=t.target[h];for(let _=0;_<3;_++)f[_]+=(p[_]-f[_])*s;this.bones[h].rotation.set(...f)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let a=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=a,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let o=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(o,this.squash,o);let l=this.spring,c=Math.min(e,.033);if(c>0){let h=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-h*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-a/c*7)*c,l.tail+=l.tailV*c}let u=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=u,this.bones.earR.rotation.x+=u,this.bones.earL.rotation.z-=u*.3,this.bones.earR.rotation.z+=u*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=u*.6;let d=(n+this.seed*977)%4300;this.mood(t.mood??(d<120||d>260&&d<350?"sleepy":"calm"))}dispose(){this.hold(null),this.root.removeFromParent(),this.skeleton.dispose()}},Ou=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},uv={wave({target:i},t){i.armR=[-.55,0,1.45+Math.sin(t/75)*.4],i.head[2]=-.14,arguments[0].mood??="happy"},sit(i,t){let{target:e}=i;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,i.lift=-.14},ride(i,t,e,n){let{target:s}=i,r=n.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,i.lift=0,i.rate=30,n.quick&&(i.mood??="happy")},whee(i,t,e,n){let{target:s}=i,r=n.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],s.head[2]=Math.sin(t/90)*.06*r,i.mood??=r?"happy":void 0,i.lift=-.1},aim(i,t,e,n){let{target:s}=i,r=n.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,i.rate=24},perch(i,t){let{target:e}=i;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,i.lift=Math.abs(Math.sin(t/210))*.02,i.mood??="happy"},swim(i,t,e,n){let{target:s}=i,r=t/(n.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=n.quick?.5:.08,s.head[0]=n.quick?-.5:-.06,i.lift=Math.sin(t/480)*.05,i.rate=14},fish(i,t){let{target:e}=i,n=Math.min(1,t/520),s=n<1?Math.sin(n*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.hips[0]=.5*e,i.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],i.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],i.target.head[0]=-.1*e,i.squash=1-.1*e,i.mood="happy"},pour(i,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);i.target.armR=[-1.5+e*.2,0,.1],i.target.armL[2]=-.3,i.target.hips[0]=.16*e,i.mood="happy"},carry({target:i}){i.armR=[-1.15,0,.1]},haul({target:i}){i.armR[2]=.15,i.hips[2]+=-.07},hug(i,t){let{target:e}=i;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,i.mood??="love",i.squash=1+Math.sin(t/170)*.035},bonk(i,t,e,n){let s=n.depth??0;i.target.armR=[-2.75+s*1.7,0,.1],i.target.armL=[-1.1,0,.2],i.target.hips[0]=-.12+s*.3,i.mood??="happy",i.rate=34},bonked(i,t,e,n){let s=n.depth??0;i.squash=1-s*.24,i.target.armL[2]=-.9*s,i.target.armR[2]=.9*s,i.target.head[0]=.3*s,i.mood="dizzy",i.rate=34},toss(i,t){let e=t/420,n=Math.sin(Math.min(1,e)*Math.PI);i.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],i.target.hips[1]=.35-Math.min(1,e)*.6,i.lift=n*.06,i.rate=30},splat(i,t){let e=Math.max(0,1-t/900);i.target.head[2]=Math.sin(t/55)*.26*e,i.target.armL[2]=-.8*e,i.target.armR[2]=.8*e,i.squash=1-e*.12,i.mood="dizzy",i.rate=30},smitten(i,t){let e=Math.max(0,1-t/1250);i.lift=Math.abs(Math.sin(t/130))*.24*e,i.target.armL=[-.4*e,0,-1.4*e],i.target.armR=[-.4*e,0,1.4*e],i.mood="love"},squat(i,t){let e=Ou(t/180)*(1-Ou((t-1060)/180));i.target.legL=[-1*e,0,-.4*e],i.target.legR=[-1*e,0,.4*e],i.target.hips[0]=.3*e,i.target.armL[0]=i.target.armR[0]=-.9*e,i.target.head[2]=Math.sin(t/38)*.06*e,i.lift=-.13*e,i.squash=1-.1*e,i.mood=t<1e3?"sleepy":"happy"},cheer(i,t,e){let n=Math.abs(Math.sin(t/190));i.lift=n*.42,i.squash=1+n*.08-(n<.2?.12:0),i.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],i.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],i.target.legL[2]=-.25*n,i.target.legR[2]=.25*n,i.spin=Ou(t%2280/900)*Jp,i.mood="happy",i.rate=30},hold(i,t){i.target.armL=[-1.25,0,.35],i.target.armR=[-1.25,0,-.35],i.target.head[0]=.12+Math.sin(t/900)*.04},write(i,t){i.target.armL=[-1.1,0,.3],i.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],i.target.head[0]=.28},deal(i,t){i.target.armL=[-1.2,0,.3],i.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],i.rate=30},slam(i,t){let e=Math.min(1,t/650),n=Math.sin(Math.min(1,e/.55)*Math.PI);i.target.armR=[e<.4?-2.9:-1.1,0,-.1],i.lift=n*.3,i.squash=e>.5&&e<.72?.86:1,i.target.hips[0]=e>.4?.22:-.1,i.mood="happy",i.rate=30},draw(i,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);i.target.armR=[-.9-e*.7,0,-.2],i.target.hips[0]=e*.2},shake(i,t){i.target.armL=[-1.7,0,.5],i.target.armR=[-1.7,0,-.5],i.target.armL[0]+=Math.sin(t/48)*.35,i.target.armR[0]+=Math.sin(t/48)*.35,i.target.hips[2]=Math.sin(t/96)*.1,i.mood="happy",i.rate=34},think({target:i},t){i.armR=[-2.05,0,-.7],i.head[2]=.13+Math.sin(t/600)*.04,i.head[0]=.06}};var $a=new D;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$a.copy(t),$a[n]=0,$a.normalize();let c=.5*a/(a+o),u=1-$a.angleTo(i)/l;return Math.sign($a[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Fr=class i extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,u=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new D,m=.5/a;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[y+0]=Yn(_,c,"z","y",r,n),f[y+1]=1-Yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[y+0]=1-Yn(_,c,"z","y",r,n),f[y+1]=1-Yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[y+0]=1-Yn(_,c,"x","z",r,t),f[y+1]=Yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[y+0]=1-Yn(_,c,"x","z",r,t),f[y+1]=1-Yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[y+0]=1-Yn(_,c,"x","y",r,t),f[y+1]=1-Yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[y+0]=Yn(_,c,"x","y",r,t),f[y+1]=1-Yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var xe=40,Et=i=>(i-900/2)/xe,wt=i=>(i-560/2)/xe,Xi=i=>i*xe+900/2,qi=i=>i*xe+560/2,Pc=.66,jp=.4;function Ic(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ja(i,t,e){let n=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:i.x+Math.cos(n)*58,y:i.y+Math.sin(n)*54,heading:Math.atan2(-Math.cos(n),-Math.sin(n))}}var Ai={width:40,depth:30},Lc=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function fv(i,t){i.beginPath(),i.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[n,s]=t[e],[r,a]=t[e+1];i.quadraticCurveTo(n,s,e===t.length-2?r:(n+r)/2,e===t.length-2?a:(s+a)/2)}t.length===2&&i.lineTo(...t[1])}function Qp(i=1){let t=document.createElement("canvas");t.width=2048*i,t.height=1536*i;let e=t.getContext("2d"),n=t.width/(Ai.width*xe);e.scale(n,n),e.translate(-Xi(-Ai.width/2),-qi(-Ai.depth/2));let s=Xi(-Ai.width/2),r=qi(-Ai.depth/2),a=Ai.width*xe,o=Ai.depth*xe,l=Ic(11);e.fillStyle="#a5d46a",e.fillRect(s,r,a,o);for(let h=0;h<520;h++){let f=s+l()*a,p=r+l()*o,_=24+l()*80,m=e.createRadialGradient(f,p,0,f,p,_),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(f-_,p-_,_*2,_*2)}e.lineCap=e.lineJoin="round";for(let h=0;h<6200;h++){let f=s+l()*a,p=r+l()*o,_=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(f,p-_*.6,f+(l()-.5)*4,p-_),e.stroke()}for(let[h,f]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=h,e.lineWidth=f;for(let p of Lc)fv(e,p),e.stroke()}let c=[...Object.values(cn).map(({x:h,y:f})=>[h,f,88]),[ke.x,ke.doorY+8,34],[Rn.x,Rn.y+10,62]];for(let[h,f,p]of c)for(let[_,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(h,f,p+_,(p+_)*.92,0,0,Math.PI*2),e.fill();for(let h=0;h<700;h++){let f=Lc[Math.floor(l()*Lc.length)],p=Math.floor(l()*(f.length-1)),_=l(),m=f[p][0]+(f[p+1][0]-f[p][0])*_+(l()-.5)*34,g=f[p][1]+(f[p+1][1]-f[p][1])*_+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[h,f]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=f,e.beginPath(),e.ellipse(Ne.x,Ne.y,Ne.rx+h,Ne.ry+h,0,0,Math.PI*2),e.fill();let u=(h,f,p,_,m=.3)=>{e.save(),e.translate(h+p*.28,f-_*.3),e.scale(p,_);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[h,f]of ls)u(h,f,58,48,.36);for(let h of Object.values(cn))u(h.x,h.y,62,56,.34);u(ke.x,ke.y,94,74,.4),u(Rn.x,Rn.y-12,70,40,.36);for(let h=0;h<420;h++){let[f,p]=ls[Math.floor(l()*ls.length)],_=f+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(_,m,2.6,1.6,l()*3,0,7),e.fill()}let d=new Fn(t);return d.colorSpace=We,d.anisotropy=4,d}function Bu(i,t){return Math.hypot((i-Ne.x)/(Ne.rx+26),(t-Ne.y)/(Ne.ry+26))<1||Object.values(cn).some(e=>Math.hypot(e.x-i,e.y-t)<94)||Math.abs(i-ke.x)<72&&Math.abs(t-ke.y)<78||Math.hypot(i-Rn.x,t-Rn.y)<72?!1:!Lc.some(e=>e.some((n,s)=>{if(!s)return!1;let r=e[s-1],a=n[0]-r[0],o=n[1]-r[1],l=Math.min(1,Math.max(0,((i-r[0])*a+(t-r[1])*o)/(a*a+o*o)));return Math.hypot(i-r[0]-a*l,t-r[1]-o*l)<38}))}var Nt=(i,t,e,n=0,s=0,r=0,a=.05,o=2)=>new Fr(i,t,e,o,Math.min(a,i/2.01,t/2.01,e/2.01)).translate(n,s,r),Tt=(i,t,e,n=0,s=0,r=0,a=20)=>new Pe(i,t,e,a).translate(n,s,r),$t=(i,t=0,e=0,n=0,s=12)=>new de(i,s,Math.ceil(s*.7)).translate(t,e,n);function kt(i){return ks(i.map(([t,e])=>{let n=t.index?t.toNonIndexed():t,s=new Bt(e).toArray(),r=new Float32Array(n.attributes.position.count*3);for(let a=0;a<r.length;a+=3)r.set(s,a);return n.setAttribute("color",new De(r,3)),n.deleteAttribute("uv"),n}))}var Dc={point:{value:new ve(0,0,0,0)}};function fi(i){let t=i.onBeforeCompile;i.onBeforeCompile=n=>{t(n),n.uniforms.uFocus=Dc.point,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=i.customProgramCacheKey;return i.customProgramCacheKey=()=>e()+"|see",i}function Zn(i,t,e){let n=new Ce(i,t,e.length),s=new Vt,r=new He,a=new D(0,1,0);return e.forEach(({x:o,y:l=0,z:c,turn:u=0,size:d=1,tall:h=d,color:f},p)=>{n.setMatrixAt(p,s.compose(new D(o,l,c),r.setFromAxisAngle(a,u),new D(d,h,d))),f&&n.setColorAt(p,new Bt(f))}),n.computeBoundingSphere(),n}function zu(i){let t=new Tn({uniforms:{uTime:hs},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(i.rx/xe).toFixed(3)}, ${(i.ry/xe).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new ai(1,56).rotateX(-Math.PI/2).scale(i.rx/xe,1,i.ry/xe),n=new Rt(e,t);return n.position.set(Et(i.x),.035,wt(i.y)),n}function Hs(i,{width:t=256,height:e=72,ink:n="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,t,e),o.fillStyle=n,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,t/2,e/2+2,t-12);let l=new Fn(a);return l.colorSpace=We,new Ge({map:l})}function dv(i){let t=cn[i].color,e=new Bt(t),n="#"+e.clone().lerp(new Bt("#ffffff"),.3).getHexString(),s=[[Tt(.98,1,.1,0,.6,0,36),"#c98f5b"],[Tt(.88,.88,.03,0,.66,0,36),t],[Tt(.68,.68,.012,0,.68,0,36),n],[Tt(.64,.64,.014,0,.681,0,36),t],[Tt(.12,.17,.56,0,.3,0),"#a87148"],[Tt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(i==="baucua"&&s.push([Tt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new de(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[$t(.05,0,r+.28,0),"#f3c45b"]),i==="loto"&&(s.push([Nt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[Nt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[Tt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((a,o)=>s.push([$t(.065,Math.cos(o*1.26)*.085,r+.22,-.15+Math.sin(o*1.26)*.085,10),a]))),i==="blackjack"||i==="tienlen"){s.push([Nt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[Nt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let a=0;a<4;a++)s.push([Nt(.2,.01,.28).rotateY((a-1.5)*-.3).translate(.05+a*.16,r+.012+a*.008,.06+Math.abs(a-1.5)*.05),a%2?"#fffdf5":"#fff5dd"])}return kt(s)}var pv=i=>kt([[Tt(.25,.22,.08,0,.26,0),"#b77d50"],[new de(.24,16,8).scale(1,.28,1).translate(0,.31,0),i],...[0,1,2].map(t=>[Tt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function mv(i,t,e,n,s,r){let a=new Mn([new ft(-i/2,0),new ft(i/2,0),new ft(0,t)]);return new oi(a,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(n,s,r-(e-.16)/2)}function gv(i){let t=new he,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let u=0;u<6;u++){let d=(l+.5)/5;e.push([Nt(.38,.07,.34,0,0,0,.035).rotateZ(-c*.72).translate(c*(1.42-d*1.32),1.32+d*1.18,-.86+(u+.5)*.32+l%2*.06),(l+u)%3?"#f07f97":"#f79bae"])}let n=new Rt(kt([[Nt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[Nt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[mv(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[Nt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[Nt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[Nt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[Nt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[Nt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[$t(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[Nt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[Nt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,u)=>[[$t(.085,l+c,.61,.9,8),u%2?"#ffd35e":"#ff9ab5"],[$t(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[Nt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),ne({vertexColors:!0})),s=new Ge({color:"#9fd8e0"}),r=new Rt(kt([-.76,.76].map(l=>[Nt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),a=new Rt(kt([-.76,.76].flatMap(l=>[[Nt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[Nt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),ne({vertexColors:!0})),o=new Rt(i.geometry["prop-heart"],ne({vertexColors:!0,rim:.4}));return o.scale.setScalar(1.35),o.position.set(0,1.5,.92),t.add(n,r,a,o),t.position.set(Et(ke.x),0,wt(ke.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:o}}function xv(i){let t=new he,e=[];for(let o=0;o<8;o++){let l=-1.05+o*.3,c=o%2?"#fff6e2":"#ef7a63";e.push([Nt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[$t(.15,l,2.11,.62,10),c])}let n=i.geometry["prop-fish"],s=new Rt(kt([[Nt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[Nt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(o=>[Nt(.46,.5,.05,o,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(o=>[[Tt(.05,.055,2.32,o,1.16,.55,9),"#96633f"],[Tt(.05,.055,2.5,o,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(o=>[Nt(.7,.16,.46,o,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(o=>[Nt(.6,.05,.36,o,.95,.32,.02),"#eefaff"])]),ne({vertexColors:!0}));t.add(s);let r=ne({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([o,l],c)=>{let u=new Rt(n,r);u.position.set(o,.98,l),u.rotation.set(0,1.2+c,Math.PI/2-.2),u.scale.setScalar(.8),t.add(u)});let a=new Rt(new je(1.15,.32),Hs("QU\u1EA6Y H\xC0NG"));return a.position.set(0,.42,.655),t.add(a),t.position.set(Et(Rn.x),0,wt(Rn.y)-.55),t}function _v(i){return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},i}function tm(i,{detail:t=1}={}){let e=new he,n=Ic(5),s=new Rt(new je(Ai.width,Ai.depth).rotateX(-Math.PI/2),_v(new Bn({map:Qp(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=ne({vertexColors:!0}),a=fi(ne({vertexColors:!0,sway:.022,rim:.34})),o=fi(ne({vertexColors:!0})),l=t<1?new Proxy(i.geometry,{get:(I,L)=>I[L+"-far"]??I[L]}):i.geometry,c=ls.map(([I,L],V)=>({x:Et(I),z:wt(L),turn:n()*6,size:(L>380?.62:.78)+n()*.12,pink:V%3!==1}));e.add(Zn(l["prop-trunk"],o,c),Zn(l["prop-sakura"],a,c.filter(I=>I.pink)),Zn(l["prop-leafy"],a,c.filter(I=>!I.pink)));let u=c.filter(I=>!I.pink).flatMap(I=>Array.from({length:7},()=>{let L=n()*6.28,V=n();return{x:I.x+Math.cos(L)*I.size*(1.05-V*.3),y:I.size*(1.5+V),z:I.z+Math.sin(L)*I.size*(1.05-V*.3),size:.1}}));e.add(Zn($t(1,0,0,0,9),fi(ne({color:"#ec5b4d"})),u));let d=[],h=[];for(let I=0;I<34;I++){let L=I%2?1:-1;d.push(I<22?{x:-11.6+I*1.12,z:-7.35-n()*.5,turn:n()*6,size:.8+n()*.5}:{x:L*(11.9+n()*.5),z:-6+(I-22)*1.05,turn:n()*6,size:.8+n()*.5})}for(let I=0;I<30;I++){let L=I/30*Math.PI*2;h.push({x:Et(Ne.x+Math.cos(L)*(Ne.rx+7)),z:wt(Ne.y+Math.sin(L)*(Ne.ry+7)),turn:n()*6,size:.38+n()*.3})}let f=({x:I,z:L})=>Math.hypot(I-Et(En.top),L+7)>2&&Math.hypot(I-11.5,L-wt(En.right))>2&&Math.hypot(I+11.5,L-wt(En.left))>2;e.add(Zn(l["prop-bush"],a,d.filter(f)),Zn(l["prop-rock"],r,h));let p=(I,L,V,ot,mt)=>new Ke(I,L,V).translate(ot,mt,0),_=kt([[Tt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[$t(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,y=(I,L,V,ot)=>{let mt=Math.max(1,Math.round((L-I)/g));for(let At=0;At<mt;At++){let K=I+(L-I)*At/mt;m.push(ot?{x:V,z:K+g,turn:ot}:{x:K,z:V})}},M=1.05;for(let[I,L]of[["top",-6.3],["bottom",6.3]]){let V=Et(En[I]);y(-10.55,V-M,L,0),y(V+M,10.55,L,0)}for(let[I,L]of[["left",-10.55],["right",10.55]]){let V=wt(En[I]);y(-6.3,V-M,L,Math.PI/2),y(V+M,6.3,L,Math.PI/2)}e.add(Zn(_,r,m));let v=ks([-.05,0,.05].map((I,L)=>new ze(.022,.17+L%2*.07,3).translate(I,.09,L%2*.03))),A=Array.from({length:5},(I,L)=>[new de(.052,6,3).scale(1,.45,1).translate(Math.cos(L*1.257)*.06,.2,Math.sin(L*1.257)*.06),"#ffffff"]),b=kt([...A,[$t(.036,0,.215,0,5),"#ffc845"],[Tt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),x=[],S=[];for(;x.length<620*t;){let I=n()*960-30,L=n()*600-20;Bu(I,L)&&x.push({x:Et(I),z:wt(L),turn:n()*6,size:.8+n()*.7,color:n()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let I=30+n()*840,L=30+n()*500;if(!Bu(I,L))continue;let V=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(n()*4)];for(let ot=0;ot<3;ot++)S.push({x:Et(I+n()*26),z:wt(L+n()*20),turn:n()*6,size:.8+n()*.5,color:V})}e.add(Zn(v,ne({sway:.35,rim:.1}),x),Zn(b,ne({vertexColors:!0,sway:.16,rim:.1}),S));let R=zu(Ne);e.add(R);let w=kt([[new Pe(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[$t(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[$t(.045,.05,.1,0,7),"#ffe07a"]]);e.add(Zn(w,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([I,L,V],ot)=>({x:Et(Ne.x+I),y:.05,z:wt(Ne.y+L),size:V,turn:ot*2}))));let P=kt([...[0,1,2].map(I=>[Tt(.012,.018,.7+I*.12,(I-1)*.1,.35,I%2*.08,5),"#6fa650"]),...[0,1,2].map(I=>[new wn(.04,.13,3,7).translate((I-1)*.1,.72+I*.1,I%2*.08),"#9b6a45"])]);e.add(Zn(P,ne({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([I,L],V)=>({x:Et(Ne.x+I),z:wt(Ne.y+L),turn:V,size:1}))));let F=[0,1,2].map(I=>{let L=new Rt(l["prop-fish"],r);return L.scale.setScalar(1.05-I*.15),e.add(L),L}),N=[];for(let[I,L]of Object.entries(cn)){let V=new Rt(dv(I),r);V.position.set(Et(L.x),0,wt(L.y)),e.add(V);for(let ot=0;ot<L.capacity;ot++){let mt=Ja(L,ot,L.capacity);N.push({x:Et(mt.x),z:wt(mt.y),color:L.color})}}e.add(Zn(pv("#fff1dc"),r,N.map(({color:I,...L})=>L)));let H=gv(i);e.add(H.group,xv(i));let G=new Rt(kt([[Nt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[Nt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[Nt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[Nt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(I=>[[Nt(.09,.42,.46,I,.21,0,.03),"#96633f"],[Nt(.09,.66,.08,I,.72,-.31,.03),"#96633f"]])]),r);G.position.set(Et(415),0,wt(80));let Y=new Rt(kt([[Tt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[Tt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[Tt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[Tt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);Y.position.set(Et(448),0,wt(78));let B=new Rt(new de(.14,12,9).translate(0,2.12,0),new Ge({color:"#ffe9a3"}));return B.position.copy(Y.position),e.add(G,Y,B),e.traverse(I=>{I.isMesh&&(I.matrixAutoUpdate=F.includes(I)||I===H.heart,I.updateMatrix())}),{group:e,update(I,L){F.forEach((ot,mt)=>{let At=I/(4200+mt*900)+mt*2.1,K=.42+mt*.16;ot.position.set(Et(Ne.x)+Math.cos(At)*Ne.rx/xe*K,-.1,wt(Ne.y)+Math.sin(At)*Ne.ry/xe*K),ot.rotation.y=-At+Math.sin(I/160+mt)*.12});let V=L.houseActive?1.35+Math.abs(Math.sin(I/170))*.35:1.35+Math.sin(I/900)*.04;H.heart.scale.setScalar(V),H.glass.color.set(L.houseActive||L.visitors.length?"#ffd978":"#9fd8e0")}}}var Or=1e3,Cn={left:Ae.left-Or,top:Ae.top-Or,width:Ae.right-Ae.left+Or*2,height:Ae.bottom-Ae.top+Or*2},yv=(i,t)=>Wn.some(e=>Math.abs(i-e.x)<122&&Math.abs(t-e.y)<92)||Math.abs(i-Ti.x)<100&&Math.abs(t-Ti.y)<84,vv=(i,t,e=1.16)=>Math.hypot((i-Ve.x)/Ve.rx,(t-Ve.y)/Ve.ry)<e,Mv=(i,t)=>i>-14&&i<914&&t>-14&&t<574;function bv(i){let t=i<1?16:12,e=Math.ceil(Cn.width/t),n=Math.ceil(Cn.height/t),s=new Uint8Array(e*n*4),r=Object.fromEntries(Object.entries(Xn).map(([c,{color:u}])=>[c,new Bt(u).convertLinearToSRGB().toArray()])),a=qn(9),o=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let c=0;c<n;c++)for(let u=0;u<e;u++){let d=Cn.left+(u+.5)*t,h=Cn.top+(c+.5)*t,f=[0,0,0],p=(c*e+u)*4,_=Math.sin(h/130)*46,m=Math.sin(d/150)*46;for(let[y,M]of o)r[Bs({x:d+y+_,y:h+M+m})].forEach((v,A)=>{f[A]+=v/o.length});let g=(.97+a()*.05)*255;for(let y=0;y<3;y++)s[p+y]=Math.min(255,f[y]*g);s[p+3]=Math.min(255,Ns(d,h,128)*2)}let l=new ri(s,e,n);return l.magFilter=l.minFilter=Je,l.needsUpdate=!0,l}function Sv(){let i=qn(5),t=new Uint8Array(256*256*4);for(let n=0;n<t.length;n+=4)t.fill(i()*256,n,n+4);let e=new ri(t,256,256);return e.wrapS=e.wrapT=hr,e.magFilter=e.minFilter=Je,e.needsUpdate=!0,e}function Ev(i){let t=new Bn({color:"#ffffff"}),e={value:bv(i)},n={value:Sv()},s=Object.values(Xn).filter(({r:a})=>a).map(({x:a,y:o,r:l})=>`clear = max(clear, 1. - smoothstep(${(l*.5).toFixed(1)}, ${(l+24).toFixed(1)}, distance(at, vec2(${a.toFixed(1)}, ${o.toFixed(1)})) + wobble * 16.));`).join(`
`);t.onBeforeCompile=a=>{a.uniforms.uLand=e,a.uniforms.uNoise=n,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${xe}. + vec2(${900/2}., ${560/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${Cn.left}., ${Cn.top}.)) / vec2(${Cn.width}., ${Cn.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float clear = 0.;
      ${s}
      grass = mix(grass, grass * 1.05 + vec3(.05, .05, .015), clear * .8);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${Ve.x}., ${Ve.y}.)) / vec2(${Ve.rx}., ${Ve.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${Us-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${Hi.base}.${Hi.waves.map(([o,l])=>` + sin(at.x / ${l}.) * ${o}.`).join("")}), distance(at, vec2(${ln.x}., ${ln.y}.)) - ${ln.r}.);
        float dry = smoothstep(${Us-40}., ${Us+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let r=new Rt(new je(Cn.width/xe,Cn.height/xe).rotateX(-Math.PI/2).translate(Et(Cn.left+Cn.width/2),0,wt(Cn.top+Cn.height/2)),t);return r.position.y=-.02,r.receiveShadow=!0,r}function wv(){let i=qn(31),t=[],e=Xn.beach.tree;for(let n=Ae.top-560;n<Ae.bottom+380;n+=84)for(let s=Ae.left-620;s<Ae.right+620;s+=92){if(s>Ae.left+10&&s<Ae.right-10&&n>Ae.top+10&&n<Ae.bottom-10)continue;let r={x:s+(i()-.5)*60,y:n+(i()-.5)*54,size:1+i()*.5,turn:i()*6.28},a=Xn[Bs(r)].tree??"leafy";(a!==e||r.y<Ec(r.x)-90)&&t.push({...r,kind:a})}return t}var Tv=()=>kt([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([i,t,e,n],s)=>{let r=(s-2)*.035,a=[];for(let o=0;o<e;o+=.55)a.push([new Pe(n*.93,n,.53,7,1,o+.55<e).translate(i+r*o,o+.27,t),s%2?"#8cc65a":"#7ab84e"],[new Pe(n*1.12,n*1.12,.05,7,1,!0).translate(i+r*o,o+.53,t),"#c5e08a"]);for(let o=0;o<7;o++){let l=o*2.4+s,c=e*(.52+o*.075),u=.24+o%3*.07;a.push([new de(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(i+r*c+Math.cos(l)*u,c,t+Math.sin(l)*u),o%2?"#6fb34b":"#9bd062"])}return a})),Av=8.5;function $n(i,t,e,{tall:n=2.6,wide:s=1.4,far:r=!1}={}){let a=(m,g,y,M)=>{let v=new Ce(m,g,M);return v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!y,v},o=i.map(([m,g,y])=>a(m,g,y,e)),l=r?i.map(([m,g,,y])=>a(y??m,g,!1,e*3)):[],c=new Vt,u=new He,d=new D(0,1,0),h=new D,f=new D,p=new Bt,_=new Un;return{meshes:[...o,...l],refill(m){let g=0,y=0;for(let M of typeof t=="function"?t(m):t){let v=Et(M.x),A=wt(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||A<m.z-m.deep||A>m.z+m.near)continue;_.center.set(v,n*b*.5,A),_.radius=Math.max(n*.5,s)*b+m.slack;let x=m.frustum.intersectsSphere(_),S=!r||Math.hypot(v-m.x,A-m.z)<Av;if(!(!x&&!(r&&S&&o[0].castShadow))&&!(S?g>=e:y>=e*3)){c.compose(h.set(v,0,A),u.setFromAxisAngle(d,M.turn??0),f.setScalar(b));for(let R of S?o:l)R.setMatrixAt(S?g:y,c),M.color&&R.setColorAt(g,p.set(M.color));S?g++:y++}}for(let M of o)M.count=g;for(let M of l)M.count=y;for(let M of[...o,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0))}}}function Rv(){let t=Ae.left-Or,e=Ae.right+Or,n=Hi.base-70,s=Ae.bottom+1500,r=new Tn({uniforms:{uTime:hs,uAir:{value:new Bt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${xe}. + vec2(${900/2}., ${560/2}.);
        float line = at.y - (${Hi.base}.${Hi.waves.map(([o,l])=>` + sin(at.x / ${l}.) * ${o}.`).join("")});
        float tide = min(line, distance(at, vec2(${ln.x}., ${ln.y}.)) - ${ln.r}.);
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
      }`}),a=new Rt(new je((e-t)/xe,(s-n)/xe).rotateX(-Math.PI/2).translate(Et((t+e)/2),.02,wt((n+s)/2)),r);return a.renderOrder=1,a}var Cv=()=>{let i=[],t=0,e=0;for(let n=0;n<8;n++){let s=n*.035;i.push([new Pe(.13-n*.007,.15-n*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),n%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let n=0;n<8;n++){let s=n/8*6.283;for(let r=0;r<4;r++)i.push([new de(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(n+r)%2?"#58b26a":"#6cc77a"])}for(let[n,s]of[[.14,.1],[-.12,.12],[.02,-.15]])i.push([$t(.11,t+n,e-.08,s,8),"#8a5a3a"]);return kt(i)},Pv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},Iv=[rn.wall,...Object.values(Os).flatMap(({yard:i})=>i?[i]:[])],Lv=(i,t)=>Iv.some(([e,n,s,r])=>i>e-24&&i<s+24&&t>n-24&&t<r+40);function em(i,t,e,n){return function*(r){let a=Math.min(16,r.wide),o=Math.min(18,r.deep),l=Math.min(12,r.near),c=Math.floor(Xi(r.x-a)/44),u=Math.ceil(Xi(r.x+a)/44),d=Math.floor(qi(r.z-o)/44),h=Math.ceil(qi(r.z+l)/44);for(let f=d;f<=h;f++)for(let p=c;p<=u;p++){let _=qn(p*73856093^f*19349663^e*1e3),m=(p+_())*44,g=(f+_())*44,y=Bs({x:m,y:g}),M=Pv[y];if(!M||Mv(m,g)||_()>e*M.many*t||Ns(m,g,40)<31||vv(m,g)||yv(m,g)||y==="park"&&(Lv(m,g)||Tu({x:m,y:g}).off<70))continue;let v=M[i],A=v[Math.floor(_()*v.length)];for(let b=i==="bloom"?3:2;b;b--)yield{x:m+(_()-.5)*30,y:g+(_()-.5)*26,turn:_()*6,size:n*(.8+_()*.6),color:A}}}}var nm={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},im={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function Dv(i){let t=[],e=(ki.bottom-ki.top)/xe;for(let s=0;s*.32<e;s++)t.push([Nt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([Tt(.07,.08,.9,r,.1,s,8),"#96633f"],[$t(.085,r,.56,s,7),"#e8b679"]);let n=new Rt(kt(t),i);return n.position.set(Et(ki.x),0,wt(ki.top)),n.castShadow=n.receiveShadow=!0,n}function Nv({x:i,y:t,turn:e,text:n}){let s=new he;s.add(new Rt(kt([...[-1.12,1.12].flatMap(a=>[[Tt(.13,.16,2.3,a,1.15,0,10),"#b77d4f"],[$t(.2,a,2.36,0,10),"#e8b679"],[Tt(.2,.24,.16,a,.08,0,10),"#96633f"]]),[Nt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[Nt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(a,o)=>[$t(.12+o%3*.03,-1.15+o*.165,2.2+Math.sin(o/14*Math.PI)*.22,o%2*.08-.04,8),o%4===1?"#ffb3cb":o%4===3?"#ffe07a":"#7dbf58"])]),ne({vertexColors:!0})));let r=Hs(n,{width:384,height:88,font:"bold 46px system-ui"});for(let a of[0,Math.PI]){let o=new Rt(new je(1.76,.4),r);o.position.set(0,1.68,a?-.05:.09),o.rotation.y=a,s.add(o)}return s.position.set(Et(i),0,wt(t)),s.rotation.y=e,s}function sm(i,t,e,{detail:n=1}={}){let s=new he,r=n<1?new Proxy(i.geometry,{get:(I,L)=>I[L+"-far"]??I[L]}):i.geometry,a=fi(ne({vertexColors:!0})),o=fi(ne({vertexColors:!0})),l=ne({vertexColors:!0}),c=fi(ne({vertexColors:!0,sway:.02,rim:.3})),u=fi(ne({vertexColors:!0,sway:.035,rim:.2})),d=[...Tc,...wv()],h=I=>d.filter(L=>L.kind===I),f=Tt(.16,.24,.9,0,.4,0,9),p=ks([-.06,0,.06].map((I,L)=>new ze(.026,.2+L%2*.1,3).translate(I,.1,L%2*.03))),_=kt([...Array.from({length:5},(I,L)=>[new de(.056,6,3).scale(1,.45,1).translate(Math.cos(L*1.257)*.065,.22,Math.sin(L*1.257)*.065),"#ffffff"]),[$t(.038,0,.235,0,5),"#ffc845"],[Tt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],y=[],M=qn(23);for(let{x:I,y:L,r:V}of Object.values(Xn))if(V)for(let ot=0;ot<16;ot++){let mt=M()*6.28,At=V+8+M()*46,K={x:I+Math.cos(mt)*At,y:L+Math.sin(mt)*At*.96,turn:M()*6,size:.5+M()*.6};Ns(K.x,K.y)>46&&(ot%3?g:m).push(K)}for(let I=0;I<40;I++){let L=Ae.left+60+M()*(Ae.right-Ae.left-120);m.push({x:L,y:Ec(L)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let I=0;I<22;I++){let L=I/22*6.283+M()*.2;m.push({x:ln.x+Math.cos(L)*(ln.r+6),y:ln.y+Math.sin(L)*(ln.r+4),turn:M()*6,size:.45+M()*.5})}for(let I=0;I<34;I++){let L=I/34*6.283;m.push({x:Ve.x+Math.cos(L)*(Ve.rx+14),y:Ve.y+Math.sin(L)*(Ve.ry+12),turn:M()*6,size:.5+M()*.45})}for(let I of h("shroom"))for(let L=0;L<3;L++){let V=M()*6.28;y.push({x:I.x+Math.cos(V)*40,y:I.y+Math.sin(V)*36,turn:V,size:.9+M()*1.3})}let v=I=>i.geometry[I+"-far"],A={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],a,!0,v("prop-trunk")],x=[$n([[f,S(),!0,f],[r["prop-pine"],c,!0,v("prop-pine")]],h("pine"),60,A),$n([[Tv(),u,!0]],h("bamboo"),50,{...A,tall:4}),$n([b,[r["prop-maple"],c,!0,v("prop-maple")]],h("maple"),60,A),$n([[r["prop-shroom"],o,!0,v("prop-shroom")]],h("shroom"),50,A),$n([[r["prop-acacia"],c,!0,v("prop-acacia")]],h("acacia"),40,A),$n([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],h("leafy"),50,A),$n([[Cv(),c,!0]],[...h("palm"),{x:ln.x-34,y:ln.y-30,size:1.15,turn:1},{x:ln.x+38,y:ln.y-14,size:.95,turn:4}],30,A),$n([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),$n([[v("prop-bush"),ne({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),$n([[r["prop-morel"],l,!1]],y,60,{tall:.8,wide:.4}),$n([[p,ne({sway:.3,rim:.1}),!1]],em("tuft",n,.5,1.05),900,{tall:.3,wide:.2}),$n([[_,ne({vertexColors:!0,sway:.16,rim:.1}),!1]],em("bloom",n,.13,1),320,{tall:.3,wide:.2})];function S(){return fi(ne({color:"#94694c"}))}for(let{meshes:I}of x)s.add(...I);let R=Rv();s.add(Ev(n),zu(Ve),R,Dv(l));let w=[{x:En.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:En.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:En.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:En.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let I of w)s.add(Nv(I));let P=[0,1,2,3].map(I=>{let L=new Rt(r["prop-fish"],l);return L.scale.setScalar(1.5-I*.2),L.visible=!1,s.add(L),L});t.add(s);let F={x:1e9,z:1e9},N=new Mi,H=new Vt,G=1.7,Y=new Bt(nm.village),B=new Bt;return{group:s,update(I,L,V,ot,mt){let At={x:V.x,z:V.z,wide:V.distance*.42*Math.max(1,V.aspect)+4.2,deep:V.distance*.72+3.5,near:V.distance*.3+5,tilt:V.tilt??0,slack:G};if(V.reach&&Object.assign(At,{wide:V.reach,deep:V.reach,near:V.reach}),Math.hypot(At.x-F.x,At.z-F.z)>1.6||Math.abs(At.wide-F.wide)>.8||Math.abs(At.tilt-F.tilt)>.06){Object.assign(F,At),At.frustum=N.setFromProjectionMatrix(H.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse));for(let St of x)St.refill(At)}let K=Bs({x:Xi(V.x),y:qi(V.z)});if(Y.lerp(B.set(nm[K]),1-Math.exp(-I*1.4)),t.fog.color.copy(Y),t.background.copy(Y),R.material.uniforms.uAir.value.copy(Y),R.visible=V.z>20,!ot&&im[K]&&Math.random()<I*(K==="maple"?9:5)){let St=im[K],Lt=St[Math.floor(Math.random()*St.length)],yt=V.x+(Math.random()-.4)*16,zt=V.z+(Math.random()-.6)*10;K==="mushroom"?e.add("puff",yt,.3+Math.random()*1.6,zt,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:Lt}):e.add("flake",yt,5,zt,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:Lt})}Math.abs(V.x-Et(Ve.x))<20&&P.forEach((St,Lt)=>{let yt=L/(5200+Lt*1100)+Lt*1.7,zt=.3+Lt*.15;St.position.set(Et(Ve.x)+Math.cos(yt)*Ve.rx/xe*zt,-.12,wt(Ve.y)+Math.sin(yt)*Ve.ry/xe*zt),St.rotation.y=-yt});let _t=Math.abs(V.x-Et(Ve.x))<20;for(let St of P)St.visible=_t}}}var Gs=6e4,Nc={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:Gs},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*Gs},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*Gs},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*Gs},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*Gs},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*Gs},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*Gs}},ku={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12}},Uv=Object.fromEntries(Object.entries({turtle:["r\xF9a",4],hedgehog:["nh\xEDm",5],monkey:["kh\u1EC9",8],deer:["nai",10],boar:["heo r\u1EEBng",14],buffalo:["tr\xE2u",20],bear:["g\u1EA5u",24],giraffe:["h\u01B0\u01A1u cao c\u1ED5",26],elephant:["voi",32]}).map(([i,[t,e]])=>["meat-"+i,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),U2={...Nc,...ku,...Uv};var ds=6;function Hu(i,t){if(!i)return null;let{grow:e}=Nc[i.crop],n=i.pest?e*i.pest:e,s=Math.min(n,i.growth+Math.max(0,Math.min(t,i.wetUntil)-i.at)),r=s>=e,a=!!i.pest&&s>=n;return{growth:s,share:s/e,ripe:r,worm:a,dry:!r&&t>=i.wetUntil,left:e-s}}function rm(i,t,e){if(!i)return e?"sow":null;let n=Hu(i,t);return n.ripe?e?"harvest":null:n.worm?"worm":n.dry?"water":null}var kn={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},Ka=Object.entries(kn).flatMap(([i,{region:t,count:e}])=>Array.from({length:e},(n,s)=>({id:i+"-"+s,kind:i,region:t})));var Gu=9e3,am=(i,t,e)=>qn(i*7919+t*104729+e*31)();function om(i,t){let{region:e,kind:n}=Ka[i],s=Xn[e],r=am(i,t,1)*Math.PI*2,a=Math.sqrt(am(i,t,2))*(s.r-(kn[n].big?55:20));return{x:s.x+Math.cos(r)*a,y:s.y+Math.sin(r)*a}}function Uc(i,t){let e=t+i*2371,n=Math.floor(e/Gu),s=e-n*Gu,r=om(i,n),a=om(i,n+1),o=Math.hypot(a.x-r.x,a.y-r.y),l=kn[Ka[i].kind].pace,c=Math.min(Gu*.8,o/l*1e3),u=Math.min(1,s/c),d=u<1;return{x:r.x+(a.x-r.x)*u,y:r.y+(a.y-r.y)*u,vx:(a.x-r.x)/(o||1),vy:(a.y-r.y)/(o||1),speed:d?o/c*1e3:0}}var Fv=15e4,Vu=(()=>{let i=qn(4711),t=[];for(let[e,{region:n}]of Object.entries(ku)){if(!n)continue;let s=Xn[n];for(let r=0,a=0;a<9&&r<400;r++){let o=i()*Math.PI*2,l=60+i()*400,c=Math.round(s.x+Math.cos(o)*l),u=Math.round(s.y+Math.sin(o)*l);!kp(c,u)||t.some(d=>Math.hypot(d.x-c,d.y-u)<70)||(t.push({x:c,y:u,kind:e,region:n}),a++)}}return t})();function lm(i,t){let e=Math.floor((t+i*13007)/Fv);return{cycle:e,kind:qn(i*599+e*8191)()<.09?"crystal":Vu[i].kind}}var Yi=(i,t,e,n,s=.16,r=.7,a="#6fb84d")=>[new de(1,7,5).scale(s,.025,s*.38).translate(s*.8,0,0).rotateZ(r).rotateY(n).translate(i,t,e),a],Pn=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Math.PI*2,n)),Ov={carrot:[()=>Pn(7,(i,t)=>Yi(0,.04,0,i,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new ze(.1,.26,9).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[$t(.1,0,.15,0,9),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>[...Pn(9,(i,t)=>Yi(0,.08,0,i,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a"))],()=>Pn(5,i=>[new ze(.075,.15,8).rotateX(Math.PI).translate(Math.cos(i)*.22,.12,Math.sin(i)*.22),"#f0455a"]).concat(Pn(5,i=>[$t(.05,Math.cos(i)*.22,.2,Math.sin(i)*.22,6).scale(1,1,1),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[Tt(.02,.03,.8,0,.4,0,6),"#b98350"],...Pn(12,(i,t)=>Yi(0,.16+t*.05,0,i*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>Pn(6,(i,t)=>[$t(.095,Math.cos(i)*.17,.24+t%3*.19,Math.sin(i)*.17,9),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]]],corn:[()=>[[Tt(.035,.05,1.15,0,.57,0,7),"#7cbb52"],...Pn(8,(i,t)=>Yi(0,.15+t*.11,0,i*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[$t(.05,0,1.18,0,6),"#f3d98b"]],()=>[0,2.6].flatMap((i,t)=>[[new wn(.075,.17,4,9).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(i),"#ffd447"],[new wn(.07,.08,3,7).rotateZ(-.3).translate(.085,.47+t*.2,0).rotateY(i),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]]],sunflower:[()=>[[Tt(.03,.045,1.15,0,.57,0,7),"#6fae4a"],...Pn(5,(i,t)=>Yi(0,.25+t*.15,0,i*2,.24,.3))],()=>[[new Pe(.15,.13,.08,14).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...Pn(12,i=>[new de(1,6,4).scale(.12,.05,.03).translate(.21,0,0).rotateZ(i).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]]],pumpkin:[()=>[...Pn(7,(i,t)=>Yi(Math.cos(i)*.15,.1,Math.sin(i)*.15,i,.2,.3,t%2?"#5c9f48":"#78b95a")),[new Te(.3,.02,5,18).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...Pn(7,i=>[new de(.17,9,7).scale(1,1.05,1).translate(Math.cos(i)*.13,.2,Math.sin(i)*.13),i>3?"#f58a2e":"#ff9b3d"]),[Tt(.025,.045,.14,0,.43,0,6),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>[...Pn(8,(i,t)=>Yi(Math.cos(i)*.2,.08,Math.sin(i)*.2,i,.19,.25,t%2?"#4f9c4a":"#6cb65a"))],()=>[[new de(.27,16,12).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...Pn(7,i=>[new Te(.262,.022,5,20,Math.PI).rotateY(i/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]]},Wu={};function Bv(i){if(Wu[i])return Wu[i];let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.fillStyle="#fffdf6",e.strokeStyle="#8b6a4c",e.lineWidth=5,e.beginPath(),e.arc(48,46,38,0,7),e.fill(),e.stroke(),e.font="46px system-ui",e.textAlign="center",e.textBaseline="middle",e.fillText(i,48,50);let n=new Fn(t);return n.colorSpace=We,Wu[i]=new vr({map:n,depthTest:!1,transparent:!0})}function zv(){let i=new he,t=ne({vertexColors:!0}),e=(s,r,a)=>{let o=new Mn([new ft(-s/2,0),new ft(s/2,0),new ft(s*.34,r*.62),new ft(0,r),new ft(-s*.34,r*.62)]);return new oi(o,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2)};i.add(new Rt(kt([[Nt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[Nt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[Nt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[Nt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[Nt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[Nt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[Nt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[Nt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[Nt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[Nt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[Tt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new de(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new Te(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,a])=>[new Pe(.3,.3,.56,14).rotateZ(1.57).translate(s,r,a),"#f0cc6a"])]),t));let n=new Rt(kt([...Pn(4,s=>[Nt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[$t(.13,0,0,.03,9),"#b98350"]]),t);return n.position.set(2.05,2.75,.5),i.add(n),i.position.set(Et(Ti.x),0,wt(Ti.y)),{group:i,mill:n}}var kv=()=>kt([[Tt(.045,.05,1.5,0,.75,0,7),"#a97a50"],[Tt(.035,.035,1.2,0,0,0,7).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[Nt(.5,.56,.26,0,.86,0,.1),"#5f9fd0"],[Nt(.44,.2,.22,0,1.05,0,.08).translate(-.34,-.03,0),"#5f9fd0"],[Nt(.44,.2,.22,0,1.05,0,.08).translate(.34,-.03,0),"#5f9fd0"],[$t(.24,0,1.4,0,12),"#f4d9a0"],[Tt(.42,.44,.04,0,1.55,0,16),"#dcae5c"],[Tt(.16,.24,.24,0,1.68,0,12),"#e7bd6c"],[$t(.032,.09,1.43,.22,6),"#4a3a33"],[$t(.032,-.09,1.43,.22,6),"#4a3a33"],[new ze(.035,.13,6).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[Nt(.13,.13,.03,.12,.8,.14,.02),"#ffd35e"]]);function cm(i,t){let e=new he,n=ne({vertexColors:!0}),s=ne({vertexColors:!0,sway:.04}),r=kt([[Nt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(w=>[Nt(1.22,.07,.16,0,.12,w,.035,1),"#ffffff"])]),a=kt([[Nt(5.5,.05,3.9,0,.005,0,.02),"#d9b878"],...[-1,1].flatMap(w=>[[Nt(5.6,.1,.1,0,.06,w*1.93,.04),"#b98350"],[Nt(.1,.1,3.9,w*2.76,.06,0,.04),"#b98350"]])]),o=new Ce(r,ne(),Wn.length*ds),l=new Ce(a,n,Wn.length);o.receiveShadow=l.receiveShadow=!0;let c=new Vt,u=new He,d=new D(0,1,0),h=new Bt,f=(w,P,F,N,H,G,Y)=>w.setMatrixAt(P,c.compose(new D(F,N,H),u.setFromAxisAngle(d,G),new D(Y,Y,Y)));Wn.forEach((w,P)=>{f(l,P,Et(w.x),0,wt(w.y),0,1);for(let F=0;F<ds;F++){let N=Sc(P,F);f(o,P*ds+F,Et(N.x),0,wt(N.y),0,1),o.setColorAt(P*ds+F,h.set("#b98a62"))}}),o.computeBoundingSphere(),l.computeBoundingSphere(),e.add(l,o);let p={};for(let[w,[P,F,N]]of Object.entries(Ov)){let H=Wn.length*ds*N.length;p[w]={places:N,meshes:[new Ce(kt(P()),s,H),new Ce(kt(F()),s,H)]};for(let G of p[w].meshes)G.count=0,G.frustumCulled=!1,G.castShadow=!0,e.add(G)}let _=new Ce(kt([[Tt(.02,.025,.14,0,.07,0,5),"#8ccb62"],Yi(0,.13,0,.3,.1,.4,"#93d468"),Yi(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);_.count=0,_.frustumCulled=!1;let m=kt([[Tt(.04,.05,.8,0,.4,0,7),"#96633f"],[Nt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),g=Wn.map(({x:w,y:P})=>{let F=new he,N=new Rt(new je(1.26,.32));return N.position.set(0,.86,.04),F.add(new Rt(m,n),N),F.position.set(Et(w-88),0,wt(P-82)),F.visible=!1,F.face=N,e.add(F),F}),{group:y,mill:M}=zv();e.add(_,y);for(let[w,P,F]of[[590,830,.3],[296,838,-.2]]){let N=new Rt(kv(),n);N.position.set(Et(w),0,wt(P)),N.rotation.y=F,w===590&&(N.position.x+=1.6),N.castShadow=!0,e.add(N)}y.traverse(w=>{w.isMesh&&(w.castShadow=!0)});let v={pinecone:i.geometry["prop-pinecone"],mushroom:i.geometry["prop-morel"],bamboo:kt([[new ze(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new ze(.14,.22,9).translate(0,.11,0),"#a5764c"],[new ze(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:kt([[new de(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new de(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[Tt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:kt([...[-1.1,-.55,0,.55,1.1].map((w,P)=>[new ze(.09,.3-Math.abs(P-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(w).translate(0,.16,0),P%2?"#f0683a":"#e44c35"]),[Tt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),crystal:kt([[new Fi(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new Fi(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new Fi(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]])},A=ne({vertexColors:!0,rim:.6}),b=Vu.map(w=>{let P=new Rt(v[w.kind],A);return P.position.set(Et(w.x),0,wt(w.y)),P.castShadow=!0,e.add(P),P}),x=new Map;t.add(e);let S=0;function R(w,P,F){let N=0,H=Object.fromEntries(Object.keys(p).map(Y=>[Y,0])),G=new Set;for(let Y=0;Y<Wn.length*ds;Y++)o.setColorAt(Y,h.set("#c79d70"));g.forEach(Y=>{Y.visible=!1});for(let{id:Y,field:B,beds:I}of w.fields){g[B].visible=!0;let L=Y===F;I.forEach((V,ot)=>{let mt=Sc(B,ot),At=Et(mt.x),K=wt(mt.y),_t=B*ds+ot;if(!V){o.setColorAt(_t,h.set(L?"#b98358":"#c0946a"));return}let St=Hu(V,P),{places:Lt,meshes:yt}=p[V.crop];o.setColorAt(_t,h.set(V.fed?St.dry?"#8a5f45":"#67442f":St.dry?"#b07b50":"#83593e")),Lt.forEach(([se,ce],ht)=>{let bt=_t*1.3+ht*2.1;if(St.share<.16){N<220&&f(_,N++,At+se,.14,K+ce,bt,.7+St.share*4);return}let $=.38+.62*Math.min(1,St.share*1.08),lt=H[V.crop]++;f(yt[0],lt,At+se,.13,K+ce,V.crop==="sunflower"?0:bt,$),f(yt[1],lt,At+se,.13,K+ce,V.crop==="sunflower"?0:bt,$*Math.min(1,Math.max(.001,(St.share-.55)/.42)))});let zt=rm(V,P,L),Me={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:Nc[V.crop].icon}[zt];if(!Me)return;G.add(_t);let Ht=x.get(_t);Ht||(Ht=new ua,Ht.renderOrder=4,x.set(_t,Ht),e.add(Ht)),Ht.material=Bv(Me),Ht.visible=!0,Ht.position.set(At,1.25,K)})}for(let[Y,B]of x)G.has(Y)||(B.visible=!1);for(let[Y,{meshes:B}]of Object.entries(p))for(let I of B)I.count=H[Y],I.instanceMatrix.needsUpdate=!0;_.count=N,_.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}return{refresh(){S=0},update(w,P,F,N,H,G){M.rotation.z=w/1400;let Y=F.z>4&&F.z<34&&F.x>-24&&F.x<24;if(Y&&w-S>400){S=w,R(N,P,G);for(let{id:B,field:I}of N.fields){let L=B===G?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":H.get(B)??"",{face:V}=g[I];V.text!==L&&(V.text=L,V.material.map?.dispose(),V.material.dispose(),V.material=Hs(L,{width:320,height:80,font:"bold 38px system-ui"}))}}if(Y){for(let[B,I]of x)if(I.visible){let L=.52+Math.sin(w/260+B)*.035;I.scale.set(L,L,1)}}b.forEach((B,I)=>{let{x:L,z:V}=B.position;if(Math.abs(L-F.x)>17||Math.abs(V-F.z)>20){B.visible=!1;return}let{cycle:ot,kind:mt}=lm(I,P);B.visible=N.taken[I]!==ot,B.geometry=v[mt],B.position.y=.06+Math.abs(Math.sin(w/420+I))*.09,B.rotation.y=w/1300+I,B.scale.setScalar(mt==="crystal"?1.5:1.35)})}}}var Hv=900;var hm=i=>i/Hv*1e3;function um(i,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...Uc(i,t),speed:0,gone:!0};let n=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!n||t<n.start||t>=n.back)return Uc(i,t);let s=t<n.end,r=s?n.to:Uc(i,n.back),a=s?n:n.to,o=s?n.start:n.end,l=s?n.end:n.back,c=(t-o)/(l-o),u=Math.hypot(r.x-a.x,r.y-a.y);return{x:a.x+(r.x-a.x)*c,y:a.y+(r.y-a.y)*c,vx:(r.x-a.x)/(u||1),vy:(r.y-a.y)/(u||1),speed:u/(l-o)*1e3,scared:s}}var Gv={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},fm=(i,t,e,n)=>new de(i,12,9).translate(t,e,n);function dm(i,t){let e=fi(ne({vertexColors:!0,rim:.3})),n=Ka.map(({id:s,kind:r},a)=>{let o=Gv[r],l=new he,c=w=>i.geometry["beast-"+r+"-"+w],u=(w,P)=>{let F=new Rt(c(w),e);return F.castShadow=!0,P.add(F),F},d=u("body",l),h=u("head",l);h.position.set(...o.neck);let[f,p,_,m]=o.eyes,[g,y,M]=o.blush,v=new Rt(Ur("eyes-"+r,()=>[1,-1].flatMap(w=>[[fm(m,w*f,p,_).scale(1,1,1),"#33262b"],[fm(m*.36,w*f-m*.25,p+m*.42,_+m*.78),"#ffffff"],[new de(1,10,6).scale(m*1.1,m*.65,m*.5).translate(w*g,y,M),"#ff9d94"]])),e);h.add(v);let[A,b,x,S]=o.legs,R=(r==="monkey"?[[1,x],[-1,x]]:[[1,x],[-1,x],[1,S],[-1,S]]).map(([w,P])=>{let F=u("leg",l);return F.position.set(w*A,b,P),F});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:a,root:l,body:d,head:h,legs:R,heading:a,phase:0,happy:0,look:0}});return{list:n,cheer(s,r){let a=n.find(o=>o.id===s);return a&&(a.happy=r+2200),a},update(s,r,a,o,l,c,u,d){for(let h of n){let f=um(h.index,a,u.beasts[h.id]),p=Et(f.x),_=wt(f.y),{root:m,head:g,legs:y,kind:M}=h;if(h.x=f.x,h.y=f.y,m.visible=!f.gone&&Math.abs(p-o.x)<20&&Math.abs(_-o.z)<24,d(h.id,a)&&m.visible&&(h.born=r),!m.visible)continue;let{tall:v,big:A}=kn[M],b=f.speed>0,x=r<h.happy,S=l&&Math.hypot(l.x-f.x,l.y-f.y)<170,R=b?Math.atan2(f.vx,f.vy):x&&l?Math.atan2(l.x-f.x,l.y-f.y):h.heading;h.heading+=Math.atan2(Math.sin(R-h.heading),Math.cos(R-h.heading))*(1-Math.exp(-s*(A?3.5:7))),h.phase+=s*(b?f.speed/(A?9:6.5):0);let w=Math.sin(h.phase),P=r/1e3+h.index*1.7;y.forEach((I,L)=>{I.rotation.x+=((b?w*(L===0||L===3?.5:-.5):0)-I.rotation.x)*Math.min(1,s*12)});let F=x?Math.abs(Math.sin(r/150))*(A?.12:.3):b?Math.abs(w)*.04:0;m.position.set(p,F,_),m.rotation.set(0,h.heading,b?w*.025:0);let N=(r-(h.born??-9999))/420,H=h.size??=m.scale.x;m.scale.setScalar(H*(N<1?Math.max(.05,N*(2-N)):1));let G=1+Math.sin(P*2)*.012;h.body.scale.set(G,G,1);let Y=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-f.x,l.y-f.y)-h.heading),Math.cos(Math.atan2(l.x-f.x,l.y-f.y)-h.heading)))):Math.sin(P*.6)*.25;h.look+=(Y-h.look)*Math.min(1,s*4);let B=!b&&!S&&Math.sin(P*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=h.look,g.rotation.x+=((x?-.18+Math.sin(r/110)*.12:B+Math.sin(P*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=x?Math.sin(r/130)*.1:0,c.add(p,_,A?1.25:v>1.2?.62:.5)}}}}var Fc={puff:130,heart:48,flake:180};function Oc(i,t){let e=new je(.11,.07),n={puff:new Ce(new de(.1,9,7),ne({rim:.1}),Fc.puff),heart:new Ce(i.geometry["prop-heart"],new Ge({vertexColors:!0}),Fc.heart),flake:new Ce(e,new Ge({side:Sn}),Fc.flake)},s={puff:[],heart:[],flake:[]};for(let f of Object.values(n))f.count=0,f.frustumCulled=!1,f.instanceMatrix.setUsage(Va),t.add(f);let r=new Vt,a=new He,o=new ni,l=new D,c=new D,u=new Bt;function d(f,p,_,m,{vx:g=0,vy:y=0,vz:M=0,life:v=1,size:A=1,color:b="#ffffff",gravity:x=0,drag:S=0,grow:R=0}={}){s[f].length>=Fc[f]&&s[f].shift(),s[f].push({x:p,y:_,z:m,vx:g,vy:y,vz:M,life:v,age:0,size:A,color:b,gravity:x,drag:S,grow:R,spin:Math.random()*6})}let h=f=>(Math.random()-.5)*2*f;return{add:d,dust(f,p){d("puff",f+h(.06),.06,p+h(.06),{vx:h(.25),vy:.35,vz:h(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(f,p,_,m,g=9){for(let y=0;y<g;y++)d("puff",f,p,_,{vx:h(1.7),vy:.5+Math.random()*1.6,vz:h(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[y%m.length],gravity:3.4})},hearts(f,p,_,m=1){for(let g=0;g<m;g++)d("heart",f+h(.45),p+Math.random()*.3,_+h(.3),{vx:h(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(f,p,_,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let y=0;y<m;y++)d("flake",f+h(.7),p+Math.random()*.4,_+h(.5),{vx:h(.9),vy:1.5+Math.random()*1.6,vz:h(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(f,p,_){d("flake",f,p,_,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let f of Object.values(s))f.length=0},update(f){for(let[p,_]of Object.entries(s)){let m=n[p];for(let g=_.length-1;g>=0;g--){let y=_[g];if(y.age+=f,y.age>=y.life||y.y<-.05){_.splice(g,1);continue}y.vy-=y.gravity*f;let M=Math.exp(-y.drag*f);y.vx*=M,y.vz*=M,y.drag&&(y.vy*=M),y.x+=y.vx*f,y.y+=y.vy*f,y.z+=y.vz*f}_.forEach((g,y)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?o.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?o.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):o.set(0,0,0),m.setMatrixAt(y,r.compose(l.set(g.x,g.y,g.z),a.setFromEuler(o),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(y,u.set(g.color))}),m.count=_.length,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}}}}var Fe=(i,t,e,n,s,r)=>{i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fillStyle=r,i.fill()};function Br(i,t,e){i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()}function Vs(i,t,e,n){i.beginPath(),i.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)i.bezierCurveTo(...t.slice(s,s+3).flat());i.lineCap="round",i.lineWidth=e,i.strokeStyle=n,i.stroke()}var lE=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function pm(i,t,e,n,s){i.save(),i.translate(e,n),i.scale(s/48,s/48);let r="#443d32",a="#e6b954",o="#c95d47",l="#59845d";if(t==="bau")Vs(i,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),Fe(i,5,-16,4,2,l),Fe(i,0,-6,7,7,"#b3974e"),Fe(i,0,7,11,10,"#cfab54"),Fe(i,-2,-7,4,5,"#e4c572"),Fe(i,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let u of[1,6,10])Vs(i,[[c*7,4],[c*12,3],[c*15,u],[c*17,u+3]],2,o);Fe(i,c*13,-7,5,5,o),Br(i,[[c*17,-7],[c*18,-16],[c*12,-10]],o),Br(i,[[c*13,-9],[c*10,-15],[c*10,-8]],o)}Fe(i,0,2,12,8,o),Fe(i,-2,0,7,4,"#df8060");for(let c of[-4,4])Fe(i,c,-5,1.6,1.8,r)}else if(t==="tom"){Vs(i,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,u]of[[0,-7],[6,-5],[10,0],[11,5]])Fe(i,c,u,1.2,2.5,"#b9654f");Br(i,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],o),Fe(i,-10,-7,5,4,"#e69578"),Fe(i,-12,-8,1.2,1.2,r),Vs(i,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,o)}else if(t==="ca")Br(i,[[-8,0],[-18,-8],[-17,8]],"#458579"),Br(i,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),Fe(i,2,0,13,8,"#75a894"),Fe(i,6,2,7,4,"#b5cba3"),Fe(i,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])Fe(i,c,-3+c/4,3,7,l);Fe(i,-1,3,11,8,"#cb8954"),Fe(i,-4,1,6,4,"#e0ae65"),Fe(i,8,-5,6,7,"#edc680"),Fe(i,8,-12,5,2.7,o),Br(i,[[13,-6],[19,-4],[13,-2]],a),Fe(i,10,-7,1.2,1.2,r);for(let c of[-3,3])Vs(i,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])Vs(i,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),Vs(i,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),Fe(i,c*9,-3,5,3,"#bc885b");Fe(i,0,3,8,11,"#c39764"),Fe(i,0,9,5,4,"#ebd0a0");for(let c of[-3,3])Fe(i,c,1,1.3,1.6,r);Fe(i,0,8,2,1.6,r)}i.restore()}var Xu=760,ja=390;var Vv={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},mm={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},Bc;function gm(i){if(Bc)return Bc;let t=ne({vertexColors:!0}),e=new Map,n=new Rt(kt([[Tt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[Tt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[$t(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new Rt(kt([[Tt(.075,.04,.8,0,.4,0,9),"#b98350"],[$t(.076,0,.8,0,9),"#cb9762"]]),t),r=new Rt(kt([[Tt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[Tt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[Tt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[Tt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new Te(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),a=new Rt(kt([[Tt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[Tt(.2,.2,.035,0,.2,0,12),"#b98048"],[new Te(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[$t(.08,.07,.24,.03,8),"#f2503f"],[$t(.075,-.07,.24,.05,8),"#ff9b3d"],[$t(.07,0,.25,-.07,8),"#8fcb61"]]),t),o=new Rt(kt([...[0,1,2,3,4].map(d=>[new de(.09,9,7).scale(1,.5,1).translate(Math.cos(d*1.257)*.1,0,Math.sin(d*1.257)*.1),"#ff9dbb"]),[$t(.065,0,.03,0,9),"#ffd75e"]]),t),l=new Rt(kt([[Tt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new ze(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new Rt(kt([[Nt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(d=>[Nt(.07,.012,.15,d,.012,0,.004),"#e88b72"])]),t),u=new Rt(kt([[new Te(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new Te(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[Tt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(d=>[$t(.04,.2,d*.455,0,7),"#ffd35e"])]),t);return Bc={paint:t,rod:n,bow:u,club:s,can:r,blossom:o,pen:l,ticket:c,make(d){if(d==="\u{1F9FA}")return a.clone();if(d==="\u{1F338}"||d==="flower")return o.clone();let h={slipper:"slipper",poop:"poop"}[d]??Vv[d];if(h)return new Rt(i.geometry["prop-"+h],t);let f=mm[d]?d:"\u{1F420}";if(!e.has(f)){let[p,_]=mm[f];e.set(f,ne({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${_}), smoothstep(.36, .66, pale));`}))}return new Rt(i.geometry["prop-fish"],e.get(f))}},Bc}var ps={carry:i=>(i.rotation.set(1.15,.3,0),i.position.set(.02,.04,.2),i.scale.setScalar(1.45),i),haul:i=>(i.rotation.set(0,0,-.2),i.position.set(.06,-.34,0),i.scale.setScalar(1.35),i),rod:i=>(i.rotation.set(2.18,0,0),i.position.set(-.06,0,0),i),can:i=>(i.rotation.set(1.3,0,0),i.position.set(-.05,-.02,.12),i.scale.setScalar(1.35),i),club:i=>(i.rotation.set(2.5,0,0),i),bow:i=>(i.setRotationFromMatrix(new Vt().makeBasis(new D(0,-1,0),new D(0,0,1),new D(-1,0,0))),i.position.set(0,.6,.02),i.scale.setScalar(1.3),i),pen:i=>(i.rotation.set(.9,0,.4),i.position.set(-.05,-.02,.08),i)};var Wv=["\u2660","\u2663","\u2666","\u2665"],Xv=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],ms=.62;function zc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Fn(n);return s.colorSpace=We,s.anisotropy=4,s}function qv(){let i=new Mn,t=.29,e=.41,n=.045;i.moveTo(-t+n,-e),i.lineTo(t-n,-e),i.quadraticCurveTo(t,-e,t,-e+n),i.lineTo(t,e-n),i.quadraticCurveTo(t,e,t-n,e),i.lineTo(-t+n,e),i.quadraticCurveTo(-t,e,-t,e-n),i.lineTo(-t,-e+n),i.quadraticCurveTo(-t,-e,-t+n,-e);let s=new Aa(i,4),r=s.attributes.uv,a=s.attributes.position;for(let d=0;d<r.count;d++)r.setXY(d,(a.getX(d)+t)/(2*t),(a.getY(d)+e)/(2*e));let o=s.clone().rotateY(Math.PI),l=(d,h)=>{d.fillStyle=h,d.fillRect(0,0,128,180)},c=new Ge({map:zc(128,180,d=>{l(d,"#fff6df"),d.fillStyle="#d9606b",d.beginPath(),d.roundRect(9,9,110,162,12),d.fill(),d.fillStyle="#f2a0a4";for(let h=0;h<6;h++)for(let f=0;f<4;f++)d.beginPath(),d.arc(26+f*25,27+h*25,6,0,7),d.fill();d.fillStyle="#fff6df",d.beginPath(),d.arc(64,90,25,0,7),d.fill(),d.fillStyle="#d9606b",d.font="34px system-ui",d.textAlign="center",d.fillText("\u273F",64,102)})}),u=new Map;return d=>{if(d!==void 0&&!u.has(d)){let _=Xv[Math.floor(d/4)],m=Wv[d%4];u.set(d,new Ge({map:zc(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=d%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(_,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let h=new he,f=new Rt(s,d===void 0?c:u.get(d)),p=new Rt(o,c);return f.position.z=.004,h.add(f,p),h}}function xm({library:i,items:t,contactShadows:e,lights:n}){let s=new ts;n(s).position.set(-4,7,7);let a=new on(30,Xu/ja,.5,60);a.position.set(0,4.9,10.4),a.lookAt(0,.62,0),a.updateMatrixWorld();let o=e(s,12),l=Oc(i,s),c=qv(),u=new he,d=new he;s.add(u,d);let h=ne({vertexColors:!0}),f=new Ce(kt([[new de(.62,26,10).scale(1,.16,1),"#ffffff"]]),ne({rim:.1}),8);f.frustumCulled=!1,s.add(f);let p=new Map,_=new Map,m=[],g=new As,y=new D,M=new Vt,v,A=[],b,x=new Map,S=1,R=new D,w=1,P=!1,F="",N=[],H,G,Y=[],B="",I=0,L,V;function ot($,lt,et){return g.setFromCamera(new ft($/Xu*2-1,1-lt/ja*2),a),g.ray.intersectPlane(new yn(new D(0,1,0),-et),new D)}function mt(){if(u.clear(),!v)return;let $=cn[v].color,lt=ot(380,120,ms),et=ot(380,{baucua:338,loto:252}[v]??304,ms);R=lt.clone().lerp(et,.5);let gt=(et.z-lt.z)/2,ct=R.clone().project(a),dt=ot(v==="baucua"?606:590,(1-ct.y)/2*ja,ms).x,Dt=new Bt($),Ut="#"+Dt.clone().lerp(new Bt("#fff"),.28).getHexString(),k=new Rt(kt([[Tt(1,1.01,.14,0,0,0,64),"#b77a4a"],[Tt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[Tt(.94,.94,.02,0,.075,0,64),Ut],[Tt(.925,.925,.022,0,.076,0,64),$],[Tt(.8,.8,.024,0,.0765,0,64),Ut],[Tt(.79,.79,.026,0,.0768,0,64),$],[Tt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),h);k.scale.set(dt,1,gt),k.position.set(R.x,ms-.09,R.z),u.add(k);let oe=ot(380,96,0),Jt=ot(380,378,0),Kt=new Rt(kt([[Tt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[Tt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[Tt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[Tt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),h),Mt=oe.z+(Jt.z-oe.z)/2,be=new D(0,0,Mt).project(a);if(Kt.scale.set(ot(738,(1-be.y)/2*ja,0).x,1,(Jt.z-oe.z)/2),Kt.position.z=Mt,u.add(Kt),w=Math.min(1.25,dt/3),v==="baucua"){L??=new ui(i,"panda",{seed:8}),L.dress({hat:"cone",top:"vest"});let Wt=ot(380,122,0);L.root.position.set(Wt.x,.12,Wt.z),L.root.scale.setScalar(S*.96),s.add(L.root);let te=ot(380,158,ms),C=new Rt(kt([[Tt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[Tt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),h);C.position.copy(te),u.add(C),V=new Rt(kt([[new de(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new Te(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[$t(.09,0,.53,0),"#f4c65f"]]),h),V.userData.home=te,u.add(V)}else L?.root.removeFromParent(),V=null}function At(){a.updateMatrixWorld();let $=ot(380,318,0),lt=$.clone().applyMatrix4(a.matrixWorldInverse).z;S=.275*2*-lt*Math.tan(a.fov/2*Math.PI/180)/1.9,x=new Map(A.map(et=>{let gt=ot(et.x,et.y,0),ct=et.y>300;return[et.id,{x:gt.x,z:gt.z,heading:ct?et.x>380?-.75:.75:Math.atan2(-gt.x*.75,3.4-gt.z*.4)}]})),mt(),F=B="",H=void 0}let K=$=>(_.has($)||_.set($,{}),_.get($));function _t(){_.clear();for(let $ of m)$.mesh?.removeFromParent();m.length=0,d.clear(),N=[],Y=[],G=null,F=B="",H=void 0}function St($,lt,et){(v!==$||b?.round!==et?.round)&&_t();let gt=$+JSON.stringify(lt.map(({id:dt,x:Dt,y:Ut})=>[dt,Dt,Ut])),ct=gt!==St.layout;if(St.layout=gt,v=$,A=lt,b=et,!v){for(let dt of p.values())dt.dispose();p.clear(),l.clear();return}ct&&At()}function Lt($,lt){if(!A.some(gt=>gt.id===$.id))return;let et=K($.id);if(($.kind==="slam"||$.kind==="draw")&&(et.motion={start:lt,kind:$.kind}),$.kind==="draw"&&m.push({icon:"card",target:$.id,at:lt,duration:420,arc:.8}),$.kind==="mark"&&(et.writing=lt+850),$.kind==="emoji"&&(et.emoji={value:$.value,until:lt+2450,since:lt}),$.kind==="deal"){let gt=Math.min(13,$.count);et.dealing=lt+650+gt*$.targets.length*27;for(let ct=0;ct<gt;ct++)$.targets.forEach((dt,Dt)=>m.push({icon:"card",id:$.id,target:dt,at:lt+130+(ct*$.targets.length+Dt)*27,duration:370,arc:.55}))}$.kind==="kinh"&&(et.cheering=lt+1350,et.since=lt,$.targets.forEach((gt,ct)=>m.push({icon:"poop",id:$.id,target:gt,at:lt+410+ct*410,duration:450,arc:1.3,hit:"poop"}))),$.kind==="prank"&&Object.hasOwn(Fs,$.action)&&(et.toss=lt,m.push({icon:$.action,id:$.id,target:$.target,at:lt+120,duration:470,arc:1.4,hit:$.action}))}function yt($){let lt=v==="tienlen"&&b?.last?.cards||[],et=lt.join();if(et!==F){F=et;for(let Ut of N)Ut.mesh.removeFromParent();let gt=x.get(b?.last?.id)??{x:0,z:3},ct=1.4*w*Math.min(1,2/a.aspect),dt=ot(380,228,ms),Dt=Math.min(.5*ct,4.4*w/Math.max(1,lt.length));N=lt.map((Ut,k)=>{let oe=c(Ut),Jt=k-(lt.length-1)/2;return d.add(oe),{mesh:oe,from:gt,size:ct,x:dt.x+Jt*Dt,z:dt.z+Math.abs(Jt)*.015,tilt:-Jt*.035,order:k,at:$+k*28}})}for(let gt of N){let ct=Math.min(1,Math.max(0,($-gt.at)/330)),dt=1-(1-ct)**3;gt.mesh.position.set(gt.from.x+(gt.x-gt.from.x)*dt,ms+.26*gt.size+gt.order*.006+Math.sin(dt*Math.PI)*.9,gt.from.z+(gt.z-gt.from.z)*dt),gt.mesh.rotation.set(-.72,(1-dt)*5,gt.tilt),gt.mesh.scale.setScalar((.5+dt*.5)*gt.size)}}function zt($){let lt=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(lt!==H&&(H=lt,G?.mesh.removeFromParent(),G=null,lt!==void 0)){let ct=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],dt=zc(256,128,Ut=>{Ut.fillStyle=ct[lt%5],Ut.fillRect(0,0,256,128);for(let k of[64,192])Ut.fillStyle="#fffaf0",Ut.beginPath(),Ut.arc(k,64,37,0,7),Ut.fill(),Ut.fillStyle="#3a3340",Ut.font="bold 44px system-ui",Ut.textAlign="center",Ut.fillText(lt,k,80)}),Dt=new Rt(new de(.46,28,18).rotateY(Math.PI),new es({map:dt,gradientMap:h.gradientMap}));d.add(Dt),G={mesh:Dt,born:$,map:dt}}if(!G)return;let et=($-G.born)/700,gt=et<1?Math.abs(Math.cos(et*Math.PI*2.5))*(1-et)*1.5:0;G.mesh.position.set(R.x,ms+.46+gt,R.z+.1),G.mesh.rotation.set(-.32,et<1?(1-et)*7:Math.sin($/900)*.16,0)}function Me($,lt){if(v!=="baucua")return;let et=b?.phase==="shake",gt=b?.phase==="result"&&b.dice,ct=V.userData.home,dt=et&&!P?Math.sin($/48):0,Dt=gt?b.round+b.dice.join():"";if(Dt!==B){B=Dt,I=$;for(let oe of Y)oe.removeFromParent();Y=[],gt&&(Y=b.dice.map((oe,Jt)=>{let Kt=se.get(oe)??zc(128,128,Wt=>{Wt.fillStyle="#fff8e8",Wt.fillRect(0,0,128,128),pm(Wt,oe,64,66,118)});se.set(oe,Kt);let Mt=new es({map:Kt,gradientMap:h.gradientMap}),be=new Rt(Ht,Mt);return be.userData={x:ct.x+(Jt-1)*.78,z:ct.z+.12},d.add(be),be}))}let Ut=Math.min(1,($-I)/420),k=gt?1-(1-Ut)**3:0;V.position.set(ct.x+dt*.14+k*1.7,ct.y+.08+Math.abs(dt)*.16+Math.sin(k*Math.PI)*.8,ct.z-k*.25),V.rotation.set(0,0,dt*.16-k*.3),Y.forEach((oe,Jt)=>{let Kt=Math.max(0,1-($-I-120-Jt*90)/520);oe.position.set(oe.userData.x,ct.y+.36+Math.abs(Math.sin(Kt*7))*Kt*.8,oe.userData.z),oe.rotation.set(-.26+Kt*9,(Jt-1)*-.1+Kt*7,0),oe.scale.setScalar(1.12)}),L.heading=0,L.update(lt,$,et?{kind:"shake",time:$}:gt?{mood:"happy"}:{})}let Ht=new Fr(.56,.56,.56,3,.09),se=new Map;function ce($){for(let lt=m.length-1;lt>=0;lt--){let et=m[lt];if($<et.at)continue;let gt=x.get(et.id)??{x:R.x-1.3,z:R.z},ct=x.get(et.target),dt=($-et.at)/et.duration;if(!ct||dt>=1){et.mesh?.removeFromParent(),m.splice(lt,1),ct&&et.hit&&(K(et.target).impact={value:et.hit,since:$,until:$+1050},et.hit==="flower"?l.hearts(ct.x,1.7*S,ct.z,7):l.burst(ct.x,1.4*S,ct.z,et.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}et.mesh||(et.mesh=et.icon==="card"?c():t.make(et.icon),et.mesh.scale.setScalar(et.icon==="card"?.72:2.1),d.add(et.mesh));let Dt=dt*dt*(3-2*dt);et.mesh.position.set(gt.x+(ct.x-gt.x)*Dt,.95+Math.sin(dt*Math.PI)*et.arc,gt.z+(ct.z-gt.z)*Dt),et.icon==="card"?et.mesh.rotation.set(-1.3,0,dt*6):et.mesh.rotation.set(dt*8,dt*5,0)}}function ht($,lt){if($.fanCount===lt||($.fanCount=lt,$.fan?.removeFromParent(),$.fan=null,!lt))return;let et=new he;for(let gt=0;gt<lt;gt++){let ct=c(),dt=gt-(lt-1)/2;ct.position.set(dt*.14,-Math.abs(dt)*.02,gt*.008),ct.rotation.z=-dt*.17,et.add(ct)}et.scale.setScalar(.8),et.position.set(0,.55,.72),et.rotation.x=-.15,et.rotation.y=Math.PI,$.body.add(et),$.fan=et}function bt($,lt){let et=new Set;o.begin(),v==="baucua"&&o.add(L.root.position.x,L.root.position.z,.8);let gt=0;for(let ct of A){let dt=x.get(ct.id),Dt=K(ct.id);if(!dt)continue;et.add(ct.id);let Ut=p.get(ct.id);Ut&&Ut.animal!==ct.animal&&(Ut.dispose(),p.delete(ct.id),Ut=null),Ut||(Ut=new ui(i,ct.animal),s.add(Ut.root),p.set(ct.id,Ut)),Ut.root.position.set(dt.x,.12,dt.z),Ut.root.scale.setScalar(S),Ut.heading=dt.heading,Ut.dress(ct.outfit),Ut.fade(ct.online);let k=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(ct.id),oe=b?.status==="playing",Jt=oe&&b.hands?.[ct.id],Kt={};Dt.impact?.until>$?Kt={kind:Dt.impact.value==="flower"?"smitten":"splat",time:$-Dt.impact.since}:k&&!P?Kt={kind:"cheer",time:$}:Dt.cheering>$?Kt={kind:"cheer",time:$-Dt.since}:Dt.toss&&$-Dt.toss<430?Kt={kind:"toss",time:$-Dt.toss}:Dt.motion&&$-Dt.motion.start<650?Kt={kind:Dt.motion.kind,time:$-Dt.motion.start}:Dt.dealing>$?Kt={kind:"deal",time:$}:Dt.writing>$?Kt={kind:"write",time:$}:Dt.emoji?.until>$?Kt=Dt.emoji.value==="\u{1F44B}"?{kind:"wave",time:$}:Dt.emoji.value==="\u{1F389}"?{kind:"cheer",time:$-Dt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Dt.emoji.value]??"happy"}:oe&&b.turn===ct.id?Kt={kind:Jt?"hold":"think",time:$}:Jt?Kt={kind:"hold",time:$}:b?.status==="finished"&&b.winners?.length&&(Kt={mood:"sleepy"});let Mt=Kt.kind==="write"?"pen":"";Ut.gear!==Mt&&(Ut.gear=Mt,Ut.hold(Mt?ps.pen(t.pen.clone()):null)),ht(Ut,Kt.kind==="hold"?Math.min(5,Jt):0),Ut.update(lt,$,Kt),k&&Math.random()<lt*12&&l.confetti(dt.x,2.1*S,dt.z,2),o.add(dt.x,dt.z,.82*S+.1,.015);let be=oe&&b.turn===ct.id,Wt=be?1.06+Math.sin($/240)*.04:1;f.setMatrixAt(gt,M.makeScale(Wt*S,1,Wt*S).setPosition(dt.x,.06,dt.z)),f.setColorAt(gt++,new Bt(be?"#ffcf5c":"#f3e2bf")),ct.symbol=Dt.cheering>$?"\u{1F389} Kinh!":Dt.impact?.until>$?Fs[Dt.impact.value].impact:Dt.emoji?.until>$?Dt.emoji.value:k?"\u{1F3C6}":""}f.count=gt,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),o.end();for(let[ct,dt]of p)et.has(ct)||(dt.dispose(),p.delete(ct))}return{update:St,effect:Lt,resize($){Math.abs($-a.aspect)<.005||(a.aspect=$,a.updateProjectionMatrix(),v&&At())},render($,lt){if(!v)return;let{now:et,delta:gt}=lt;P=lt.still,bt(et,gt),yt(et),zt(et),Me(et,gt),ce(et),l.update(gt),lt.marks?.(A.map(ct=>{let dt=x.get(ct.id);return!ct.symbol||!dt?null:(y.set(dt.x,2.3*S,dt.z).project(a),{id:ct.id,text:ct.symbol,x:(y.x+1)*50,y:Math.max(4,(1-y.y)*50)})}).filter(Boolean)),$.setClearColor(0,0),$.render(s,a)}}}function _m(i){let t=new Map,e=0;function n(a,o){let l=t.get(a);if(!l){let c=document.createElement("div");c.className="tag "+o,i.append(c),l={element:c,text:null},t.set(a,l)}return l.frame=e,l}let s=(a,o)=>{a.text!==o&&(a.text=o,a.element.textContent=o)},r=(a,o,l)=>{a.element.style.transform="translate3d("+o.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)"};return{begin(){e++},name(a,o,l){let c=n("n"+a.id,"tag-name"+(l?" own":""));s(c,a.name),r(c,o.x,o.y),c.element.style.opacity=a.online?"":".55"},speech(a,o,l,c,u){let d=n("s"+a,"tag-speech"+(c?" own":""));s(d,l),r(d,Math.max(88,Math.min(u-88,o.x)),Math.max(74,o.y-24))},mark(a,o,l,c){let u=n("m"+a,"tag-mark");s(u,l),r(u,o.x+(c?58:0),o.y-20)},place(a,o,l){let c=n("p"+a,"tag-place");s(c,l),r(c,o.x,o.y)},end(){for(let[a,o]of t)o.frame!==e&&(o.element.remove(),t.delete(a))},clear(){for(let{element:a}of t.values())a.remove();t.clear()}}}var ym={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var zr=.3,vm=.52,In=(i,t,e=.03,n=7)=>{let s=new D(...i),r=new D(...t);return new Pe(e,e,s.distanceTo(r),n).applyQuaternion(new He().setFromUnitVectors(new D(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Mm=(i,t=.62)=>[[$t(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,i),"#6b4a35"]],Yv=kt([[new Te(zr,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new Te(zr-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(i=>[new Pe(.009,.009,zr*1.9,4).rotateX(i*Math.PI/4),"#e8e4d8"]),[$t(.05,0,0,0,7),"#c9c4b6"]]),Zv=kt([[In([-.1,0,0],[.1,0,0],.02),"#8a8794"],[In([.1,0,0],[.1,.13,0],.017),"#8a8794"],[In([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[Nt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[Nt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),Sm={};function $v(i){let{frame:t,trim:e}=ym[i],n=i==="tandem"?.2:0,s=-vm-n,r=vm,a=[[In([0,.3,s],[0,.62,s+.3],.03),t],[In([0,.3,0],[0,.58,-.18],.034),t],[In([0,.3,0],[0,.72,r-.16],.036),t],[In([0,.58,-.18],[0,.7,r-.17],.03),t],[In([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(o=>[In([o,.3,r],[o*.5,.84,r-.2],.022),"#d8d4c8"]),[In([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[In([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(o=>[$t(.04,o,.95,r-.32,8),e]),...Mm(-.18),...n?[...Mm(-.62,.6),[In([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[In([0,.6,-.3],[0,.84,-.4],.02),t]]:[[Nt(.26,.06,.36,0,.56,-.56,.03),e],[In([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(o=>[new Te(zr+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,o),e]),[$t(.055,0,.84,r-.1,8),"#fff6c8"]];return i==="basket"&&(a.push([Tt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[Tt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((o,l)=>a.push([$t(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),o]))),n&&a.push([$t(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),Sm[i]??={body:kt(a),back:s,front:r}}var bm;function Em(i){bm??=ne({vertexColors:!0});let{body:t,back:e,front:n}=Sm[i]??$v(i),s=new he,r=l=>{let c=new Rt(l,bm);return c.castShadow=!0,s.add(c),c};r(t);let a=[n,e].map(l=>{let c=r(Yv);return c.position.set(0,zr,l),c}),o=r(Zv);return o.position.set(0,.3,0),{id:i,root:s,spin:0,roll(l){this.spin+=l/zr;for(let c of a)c.rotation.x=this.spin;o.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var Zi={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var gs={x:2590,r:1.75,low:.9,from:-212,to:-160},Jv=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(i,t)=>{let e=t/12*Math.PI*2;return[gs.x-Math.sin(e)*gs.r*40,gs.from+(gs.to-gs.from)*t/12,gs.low+gs.r-Math.cos(e)*gs.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],wm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],kc=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},qu;function Yu(){if(qu)return qu;let i=Jv.map(([h,f,p,_])=>({p:[h/40,p,f/40],up:_??[0,1,0]})),t=i.length,e=[];for(let h=0;h<t;h++){let[f,p,_,m]=[-1,0,1,2].map(g=>i[(h+g+t)%t]);for(let g=0;g<40;g++){let y=g/40,M=y*y,v=M*y;e.push({p:p.p.map((A,b)=>.5*(2*p.p[b]+(_.p[b]-f.p[b])*y+(2*f.p[b]-5*p.p[b]+4*_.p[b]-m.p[b])*M+(3*p.p[b]-f.p[b]-3*_.p[b]+m.p[b])*v)),up:p.up.map((A,b)=>A+(_.up[b]-A)*y)})}}let n=0;e.forEach((h,f)=>{h.s=n;let p=e[(f+1)%e.length];n+=Math.hypot(...p.p.map((_,m)=>_-h.p[m]))});let s=1200,r=[];for(let h=0,f=0;h<s;h++){let p=h/s*n;for(;f<e.length-1&&e[f+1].s<=p;)f++;let _=e[f],m=e[(f+1)%e.length],g=(p-_.s)/((f+1<e.length?m.s:n)-_.s);r.push({p:_.p.map((y,M)=>y+(m.p[M]-y)*g),up:_.up.map((y,M)=>y+(m.up[M]-y)*g)})}let a=h=>r[(h+s)%s];r.forEach((h,f)=>{h.t=kc(a(f+2).p.map((p,_)=>p-a(f-2).p[_]))});let o=r.map((h,f)=>{let p=a(f+14).t.map((_,m)=>_-a(f-14).t[m]);return[p[0],0,p[2]]});r.forEach((h,f)=>{let p=Math.max(0,h.up[1]),_=h.up.map((g,y)=>g+o[f][y]*.75*p),m=kc(wm(h.t,_));h.u=wm(m,h.t)});let l=r.reduce((h,{p:f},p)=>f[1]>r[h].p[1]?p:h,0),c=r[l].p[1],u=[0],d=n/s;for(let h=0;h<s;h++){let f=h*d,p=n-f,_=h<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[h].p[1]-(h-l)/s*.8)));_=Math.min(_,.35+Math.sqrt(2*1.1*f),.3+Math.sqrt(2*1.7*p)),u.push(u[h]+d/_)}return qu={length:n,count:s,samples:r,times:u,duration:u[s]*1e3}}var Tm=()=>Yu();function Zu(i){let{times:t,count:e,length:n}=Yu(),s=i/1e3;if(s<=0)return 0;if(s>=t[e])return n;let r=0,a=e;for(;a-r>1;){let o=r+a>>1;t[o]<=s?r=o:a=o}return(r+(s-t[r])/(t[a]-t[r]))/e*n}function Am(i){let{length:t,count:e,samples:n}=Yu(),s=(i%t+t)%t/t*e,r=Math.floor(s),a=s-r,o=n[r%e],l=n[(r+1)%e],c=u=>o[u].map((d,h)=>d+(l[u][h]-d)*a);return{p:c("p"),t:kc(c("t")),u:kc(c("u"))}}var Rm=1.28,Cm=i=>({car:Math.floor(i/2),side:i%2?-1:1}),Ri=Array.from({length:6},(i,t)=>({x:2424+t*38.5,y:622,targetY:335}));var IE=5*6e4,$u=(i,t)=>{let e=cs(i),n=cs(i+.01),s=Math.hypot(n.x-e.x,n.y-e.y);return{x:e.x+(n.y-e.y)/s*t,y:e.y-(n.x-e.x)/s*t}},Pm=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([i,t])=>$u(i,t)),Hc=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([i,t])=>({...$u(i,t),r:25}));var LE=Array.from({length:6},(i,t)=>$u(-.05-Math.floor(t/2)*.075,t%2?-17:17));var DE=Hp.bike;var ef=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function Kv([i,t,e,n],s){let r=[],a=(o,l,c,u)=>{let d=Math.hypot(c-o,u-l),h=Math.max(1,Math.round(d/46)),f=Math.abs(u-l)>1?Math.PI/2:0;for(let p=0;p<h;p++){let _=o+(c-o)*(p+.5)/h,m=l+(u-l)*(p+.5)/h;if(s&&Math.abs(m-n)<2&&Math.abs(_-s.x)<s.half)continue;let g=d/h/xe;for(let y of[.22,.46])r.push([new Ke(g,.07,.05).rotateY(f).translate(Et(_),y,wt(m)),"#fff6e8"]);r.push([new Ke(.12,.66,.08).rotateY(f).translate(Et(_),.33,wt(m)),ef[p%5]],[$t(.075,Et(_),.7,wt(m),6),"#fff6e8"])}};return a(i,t,e,t),a(i,n,e,n),a(i,t,i,n),a(e,t,e,n),kt(r)}function nf({label:i,icon:t,x:e,y:n},s){let r=new he,a=t+" "+i,o=new Rt(kt([[Tt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[Tt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[Nt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...ef.map((c,u)=>[$t(.09,-.8+u*.4,1.74,0,8),c])]),s),l=new Rt(new je(1.84,.4),Hs(a,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),o.castShadow=!0,r.add(o,l),r.position.set(Et(e),0,wt(n)),r}function jv(i){let e=(c,u,d,h)=>{let f=[],p=[],_=[],m=new Bt;for(let y=0;y<=120;y++){let M=y/120*Math.PI*2,v=cs(M),A=cs(M+.01),b=Math.hypot(A.x-v.x,A.y-v.y),x=(A.y-v.y)/b,S=-(A.x-v.x)/b;for(let R of[c,u])f.push(Et(v.x+x*R),d,wt(v.y+S*R)),m.set(h[y%h.length]).toArray(p,p.length);y<120&&_.push(y*2,y*2+1,y*2+2,y*2+1,y*2+3,y*2+2)}let g=new Re;return g.setAttribute("position",new le(f,3)),g.setAttribute("color",new le(p,3)),g.setIndex(_),g.computeVertexNormals(),g},n=new he,s=new Bn({vertexColors:!0,side:Sn}),{half:r}=hi,a=c=>{let u=new Rt(c,s);u.receiveShadow=!0,n.add(u)};a(e(-r,r,.012,["#e9bd90","#e6b888"])),a(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),a(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let o=cs(0),l=[];for(let c=0;c<14;c++)for(let u=0;u<2;u++)l.push([new Ke(.17,.012,.165).translate(Et(o.x)+u*.17,.024,wt(o.y)+(c-6.5)*.165),(c+u)%2?"#3a3542":"#ffffff"]);return n.add(new Rt(kt(l),i)),n}var Vc=900/2/xe,Wc=560/2/xe,ju=i=>new D(i[0]-Vc,i[1],i[2]-Wc),Qv=new Vt,Ju=new D,Gc=new D,Qa=new D;function Qu(i,{t,u:e}){Gc.set(...t),Qa.set(...e),Ju.crossVectors(Qa,Gc).normalize(),Qa.crossVectors(Gc,Ju),i.quaternion.setFromRotationMatrix(Qv.makeBasis(Ju,Qa,Gc))}function Im(i,t,e,n,s,r){let a=[],o=[],l=[],c=[],u=Math.floor(i.length/t);for(let h=0;h<u;h++){let{p:f,t:p,u:_}=i[h*t],m=[_[1]*p[2]-_[2]*p[1],_[2]*p[0]-_[0]*p[2],_[0]*p[1]-_[1]*p[0]],g=s(f,m,_);for(let y=0;y<e;y++){let M=y/e*Math.PI*2,v=m.map((b,x)=>b*Math.cos(M)+_[x]*Math.sin(M));a.push(g[0]+v[0]*n-Vc,g[1]+v[1]*n,g[2]+v[2]*n-Wc),o.push(...v);let A=(h+1)%u;l.push(h*e+y,h*e+(y+1)%e,A*e+y,h*e+(y+1)%e,A*e+(y+1)%e,A*e+y)}}let d=new Re;return d.setAttribute("position",new le(a,3)),d.setAttribute("normal",new le(o,3)),d.setIndex(l),[d,r]}var Ku=.27;function tM(i){let t=new he,{samples:e,length:n}=Tm(),s=e.length/n,r=(M,v,A,b,x)=>M.map((S,R)=>S+v[R]*b+A[R]*x),a=[...[-Ku,Ku].map(M=>Im(e,3,5,.05,(v,A,b)=>r(v,A,b,M,0),"#ff6f91")),Im(e,4,5,.075,(M,v,A)=>r(M,v,A,0,-.2),"#ffd35e")],o=new Vt,l=new en;for(let M=0;M<n;M+=.62){let v=e[Math.floor(M*s)%e.length];Qu(l,v),l.position.copy(ju(v.p)),l.updateMatrix(),a.push([new Ke(Ku*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<n;M+=2.1){let{p:v,u:A}=e[Math.floor(M*s)%e.length],b=v[1]-.22;A[1]<.55||b<.5||e.some(({p:x})=>x[1]<v[1]-.8&&Math.hypot(x[0]-v[0],x[2]-v[2])<.5)||c.push([Tt(.07,.1,b,v[0]-Vc,b/2,v[2]-Wc,7),"#8fd8f5"],[Tt(.2,.24,.1,v[0]-Vc,.05,v[2]-Wc,9),"#e9e2cf"])}let u=new Rt(kt(a),i),d=new Rt(kt(c),i);u.castShadow=d.castShadow=!0;let h=Et(2730),f=wt(97),p=[];for(let M=0;M<12;M++)p.push([Nt(.5,.07,2,h-2.75+M*.5,2.75,f-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[$t(.25,h-2.75+M*.5,2.72,f+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let _=new Rt(kt([[Nt(6.4,.62,.8,h,.31,f+.12,.06),"#f3d79b"],[Nt(6.4,.1,.86,h,.64,f+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[Tt(.06,.07,2.7,h+M,1.35,f+.3,8),"#fff6e8"],[Tt(.06,.07,2.7,h+M,1.35,f-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[Nt(1.6,.2*(3-M),.3,h-.25,.1*(3-M),f+.68+M*.28,.03),"#dba872"])]),i);_.castShadow=_.receiveShadow=!0,t.add(u,d,_);let m=kt([[Nt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[Nt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[Nt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[Nt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[Tt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new Te(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=kt([[$t(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new ze(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[$t(.07,M*.17,.42,.92,8),"#2f2a3a"],[$t(.025,M*.17-.02,.45,.98,6),"#ffffff"],[$t(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[$t(.045,0,.33,.96,7),"#ff7a93"]]),y=[0,1,2].map(M=>{let v=new he,A=b=>{let x=new Rt(b,i);x.castShadow=!0,v.add(x)};return A(m),M||A(g),t.add(v),v});return{group:t,cars:y,matrix:o}}var tf=1.35,kr=.85;function eM(i){let t=new he,n=kt([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,_)=>[new Pe(kr*(1-_/10),kr*(1-_/10),.05,30).rotateX(Math.PI/2).translate(0,tf,-.03+_*.006),p]),[new Pe(kr+.06,kr+.06,.12,30).rotateX(Math.PI/2).translate(0,tf,-.09),"#e3c07f"],...[-1,1].map(p=>[Tt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[Tt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Ce(n,i,Ri.length),r=new Vt;Ri.forEach(({x:p,targetY:_},m)=>s.setMatrixAt(m,r.setPosition(Et(p),0,wt(_)))),s.computeBoundingSphere(),s.castShadow=!0;let[a,o,l,c]=Os.archery.yard,u=(a+l)/2,d=new Rt(kt([...Array.from({length:5},(p,_)=>[Nt(1.25,1.1,.7,Et(a+24+_*48),.55,wt(o+12),.2,1),_%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,_)=>[Nt(1.25,.8,.6,Et(a+48+_*48),1.45,wt(o+10),.2,1),"#e3bb5f"]),[Nt((l-a)/xe,.1,.3,Et(u),.86,wt(c+6),.04),"#dba872"],...[a+8,u,l-8].map(p=>[Tt(.06,.07,.84,Et(p),.42,wt(c+6),8),"#96633f"]),...Ri.map(({x:p},_)=>[new ai(.36,20).rotateX(-Math.PI/2).translate(Et(p),.014,wt(622)),ef[_%5]])]),i);d.castShadow=d.receiveShadow=!0;let h=new Rt(kt([[Tt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[$t(.07,0,2.62,0,7),"#ff5d4d"]]),i),f=new Rt(new ze(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Bn({color:"#ff8f3a",side:Sn}));return h.position.set(Et(a-6),0,wt(470)),f.position.set(Et(a-6),2.4,wt(470)),t.add(s,d,h,f),{group:t,ribbon:f}}var sf=()=>kt([[Tt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new ze(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(i=>[new Ke(.006,.09,.16).translate(0,.045,-.32).rotateZ(i*2.094),i?"#fff6e8":"#ff5d4d"])]);function Lm(i,t){let e=new he,n=ne({vertexColors:!0});for(let{yard:R}of Object.values(Os))if(R){let w=new Rt(Kv(R),n);w.castShadow=!0,e.add(w)}for(let R of Object.values(Os))e.add(nf({...R,x:R.sign?.[0]??R.x-74,y:R.sign?.[1]??R.y-14},n));let s=tM(n),r=eM(n);e.add(jv(n),s.group,r.group);let a=new Ce(new ai(1,22).rotateX(-Math.PI/2),new Bn({color:"#7a5335"}),Hc.length),o=new Ce(new ai(1,14).rotateX(-Math.PI/2),new Ge({color:"#a97650"}),Hc.length),l=new Vt;Hc.forEach(({x:R,y:w,r:P},F)=>{a.setMatrixAt(F,l.makeScale(P/xe*1.1,1,P/xe*.86).setPosition(Et(R),.02,wt(w))),o.setMatrixAt(F,l.makeScale(P/xe*.5,1,P/xe*.26).setPosition(Et(R)-.1,.026,wt(w)-.12))}),a.computeBoundingSphere(),o.computeBoundingSphere();let c=new oi(new Mn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([R,w])=>new ft(R,w))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),u=new Ge({color:"#ffd52e"}),d=Pm.map(({x:R,y:w})=>{let P=new Rt(c,u);return P.position.set(Et(R),.7,wt(w)),P.moves=!0,e.add(P),P});e.add(a,o);let h=sf(),f=new Ce(h,n,48);f.count=0,f.frustumCulled=!1,e.add(f);let p=new Set([...s.cars,r.ribbon,...d]);e.traverse(R=>{!p.has(R)&&!p.has(R.parent)&&(R.matrixAutoUpdate=!1,R.updateMatrix())}),t.add(e);let _=new Vt,m=new He,g=new D(1,1,1),y=new D,M=new D,v=new D(0,0,1),A=null,b=0,x=(R,w,P)=>y.set(Et(Ri[R].x)+w*kr,tf+P*kr,wt(Ri[R].targetY)+.04),S=R=>Am(b+1.6-R*Rm);return{group:e,orient:Qu,speed:0,aimPoint:(R,{x:w,y:P})=>x(R,w,P).clone(),seat(R){if(R.fun?.kind!=="coaster"||R.fun.seat===void 0)return null;let{car:w,side:P}=Cm(R.fun.seat),F=S(w),{p:N,t:H,u:G}=F,Y=[G[1]*H[2]-G[2]*H[1],G[2]*H[0]-G[0]*H[2],G[0]*H[1]-G[1]*H[0]];return{rails:F,position:ju(N.map((B,I)=>B+Y[I]*P*.25+G[I]*.22-H[I]*.12))}},shot(R,w){if(!R?.fun)return null;if(R.fun.kind==="archery"){let Y=Et(R.x),B=wt(R.y);return{eye:new D(Y+.66,1.95,B+2.5),look:new D(Et(Ri[R.fun.lane].x)+.12,1.15,wt(Ri[R.fun.lane].targetY)),fov:25}}let P=this.seat(R);if(!P)return null;let{t:F,u:N}=P.rails,H=M.set(...F),G=new D(...N);return w?{eye:P.position.clone().addScaledVector(G,1.08).addScaledVector(H,.16),look:P.position.clone().addScaledVector(H,6).addScaledVector(G,.5),up:G,fov:62,reach:26,quick:!0}:{eye:P.position.clone().add(new D(0,4.4,10.5)),look:P.position.clone(),fov:34,reach:20}},update(R,w,P,F){if(A=P?.state,e.visible=w.x>24&&w.z<44,!e.visible||!A)return;b=A.coaster.phase==="run"?Zu(F-A.coaster.startedAt):0,this.speed=A.coaster.phase==="run"?(Zu(F-A.coaster.startedAt+200)-b)*5:0,s.cars.forEach((G,Y)=>{let B=S(Y);G.position.copy(ju(B.p)).addScaledVector(Qa.set(...B.u),.02),Qu(G,B)});let N=P.own?.wind??Math.sin(R/5e3)*.5;r.ribbon.rotation.set(0,N<0?0:Math.PI,0),r.ribbon.scale.set(.35+Math.abs(N)*.8,1,1),r.ribbon.rotation.y+=Math.sin(R/130)*.12,d.forEach((G,Y)=>{G.visible=F>=A.race.taken[Y],G.rotation.y=R/420+Y,G.position.y=.7+Math.sin(R/260+Y)*.08});let H=0;for(let{lane:G,hits:Y}of Object.values(A.archery))Y.forEach(({x:B,y:I},L)=>{if(H>=40||P.flights.some(ot=>ot.lane===G&&ot.index===L))return;let V=x(G,B,I);Math.hypot(B,I)>1.05&&(V.z-=1.1,V.y=Math.min(V.y,.5)),f.setMatrixAt(H++,_.compose(V.add(M.set(0,0,.24)),m.setFromUnitVectors(v,M.set(.05*(L-2),-.12,-1).normalize()),g))});for(let{lane:G,hit:Y,started:B}of P.flights){let I=Math.min(1,(R-B)/380),L=x(G,Y.x,Y.y).clone(),V=M.set(Et(Ri[G].x),1.05,wt(Ri[G].y)-.5).clone(),ot=V.clone().lerp(L,I);ot.y+=Math.sin(I*Math.PI)*.35,f.setMatrixAt(H++,_.compose(ot,m.setFromUnitVectors(v,L.sub(V).normalize()),g))}f.count=H,f.instanceMatrix.needsUpdate=!0}}}function nM(i){let[t,e,n,s]=rn.wall,r=(n-t)/xe,a=(s-e)/xe,o=Et((t+n)/2),l=wt((e+s)/2),c=h=>h%2?"#b77d4f":"#a56c41",u=[];for(let h=0;h<7;h++){let f=.14+h*.27,p=h>2;u.push([Tt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,f,l-a/2),c(h)]);for(let _ of[-1,1])u.push([Tt(.135,.135,a+.3,0,0,0,8).rotateX(Math.PI/2).translate(o+_*r/2,f+.02,l),c(h+1)]);p||u.push([Tt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,f,l+a/2),c(h)])}u.push([Nt(r+.4,.1,.5,o,.86,l+a/2+.06,.04),"#e3b374"],[Nt(r,.06,a,o,.05,l,.02),"#7d5a3c"]);for(let h of[-1,1])for(let f=0;f<(h>0?3:5);f++)u.push([new Ke(r+.9,.07,.42).rotateX(h*.62).translate(o,2.72-f*.235,l+h*(.16+f*.31)),f%2?"#4f8f5b":"#5fa56a"]);u.push([Tt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(o,2.86,l),"#3f7449"]),u.push([Tt(.24,.2,.5,o-r/2-.45,.25,l+a/2+.15,12),"#b98048"],[Tt(.25,.25,.05,o-r/2-.45,.42,l+a/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((h,f)=>[Tt(.015,.015,.5,o-r/2-.45+h,.62,l+a/2+.15+f%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((h,f)=>[$t(.045,o-r/2-.45+h,.88,l+a/2+.15+f%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][f]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((h,f)=>[new Pe(.42-f*.1,.42-f*.1,.06,20).rotateX(Math.PI/2-.2).translate(o+r/2+.62,.5-f*.001,l+a/2+.1+f*.012),h]));let d=new Rt(kt(u),i);return d.castShadow=d.receiveShadow=!0,d}var iM=()=>kt([[$t(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[$t(.13,-.12,.32,.05,9),"#e58f70"],[Tt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[$t(.065,.41,.47,.03,7),"#fff6e4"],[$t(.065,.43,.4,-.03,7),"#fff6e4"]]);function Dm(i,t,e,n){let s=ne({vertexColors:!0}),r=new he,a=nM(s),o=nf({label:rn.label,icon:rn.icon,x:rn.wall[0]-62,y:rn.y-8},s),l=new ui(i,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(Et((rn.wall[0]+rn.wall[2])/2)+.55,.5,wt(rn.wall[3])-.5),r.add(a,o,l.root);let c=(S,R,w)=>{let P=new Ce(S,R,w);return P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Va),t.add(P),P},u=c(sf(),s,16),d=c(iM(),s,24),h=c(new ai(.075,12).rotateX(-Math.PI/2),new Ge({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),f=c(new Ta(.3,.38,24).rotateX(-Math.PI/2),new Ge({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);h.renderOrder=6,d.castShadow=u.castShadow=!0,t.add(r);let p=new Vt,_=new He,m=new D,g=new D(1,1,1),y=new D(0,1,0),M=new D(0,0,1),v=new D,A=new Set,b=new Map;return{update(S,R,w,P,F,N){r.visible=Math.hypot(P.x-Et(rn.x),P.z-wt(rn.y))<24,r.visible&&l.update(S,R,N&&Math.hypot(N.x-rn.x,N.y-rn.y)<130?{kind:"wave",time:R}:{});let H=0;for(let{from:Y,way:B,far:I,time:L,beast:V,x:ot,y:mt,down:At,safe:K}of F.flights){let _t=(w-L)/hm(I),St=L+":"+Y.x;if(_t>=1&&!A.has(St)){A.add(St);let Lt=Et(ot??Y.x+B.x*I),yt=wt(mt??Y.y+B.y*I);V?K?n.hearts(Lt,1.4,yt,4):n.burst(Lt,.9,yt,["#ffffff","#fff6d5","#ffe27a"],At?6:9):n.dust(Lt,yt),At&&x(Lt,yt,1.4)}if(!(_t<0||_t>=1)&&(v.set(B.x,.12-_t*.24,B.y).normalize(),u.setMatrixAt(H++,p.compose(m.set(Et(Y.x+B.x*I*_t),.78+Math.sin(_t*Math.PI)*.12,wt(Y.y+B.y*I*_t)),_.setFromUnitVectors(M,v),g)),H>=16))break}u.count=H,u.instanceMatrix.needsUpdate=!0,A.size>60&&A.clear();for(let[Y,{back:B}]of Object.entries(F.beasts))B>w&&b.set(Y,B);H=0;let G=0;for(let{x:Y,y:B,born:I,until:L,owner:V,free:ot,kind:mt}of F.meat){if(w<I||H>=24)continue;let At=Et(Y),K=wt(B),_t=Math.min(1,(w-I)/350),St=_t*(L-w<8e3&&Math.sin(R/90)>.3?.6:1)*(kn[mt].big?1.35:.95);Math.abs(At-P.x)>20||Math.abs(K-P.z)>22||(d.setMatrixAt(H++,p.compose(m.set(At,.12+Math.abs(Math.sin(R/380+Y))*.12+Math.sin(_t*Math.PI)*.7,K),_.setFromAxisAngle(y,R/900+Y),g.setScalar(Math.max(.01,St)))),(V===F.own||w>=ot)&&f.setMatrixAt(G++,p.compose(m.set(At,.03,K),_.identity(),g.setScalar(1+Math.sin(R/220)*.08))))}if(g.setScalar(1),d.count=H,d.instanceMatrix.needsUpdate=!0,f.count=G,f.instanceMatrix.needsUpdate=!0,H=0,F.aim&&N)for(let Y=34+R/9%20;Y<F.aim.far&&H<22;Y+=20)h.setMatrixAt(H++,p.compose(m.set(Et(N.x+F.aim.x*Y),.05,wt(N.y+F.aim.y*Y)),_.identity(),g.setScalar(1.25-Y/800)));g.setScalar(1),h.count=H,h.instanceMatrix.needsUpdate=!0},returned(S,R){return R>=b.get(S)?(b.delete(S),!0):!1},puff:x};function x(S,R,w=1){for(let P=0;P<16;P++){let F=P/16*Math.PI*2,N=.5+Math.random()*.7;n.add("puff",S+Math.cos(F)*.25,.3+Math.random()*.8,R+Math.sin(F)*.25,{vx:Math.cos(F)*N,vy:.35+Math.random()*.5,vz:Math.sin(F)*N,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*w,color:P%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}var Nm=[{ratio:2,shadow:1536,pixels:3.2},{ratio:1.5,shadow:1024,pixels:1.9},{ratio:1.15,shadow:1024,pixels:1.2},{ratio:1,shadow:512,pixels:.8},{ratio:.8,shadow:0,pixels:.55}],Um=.69;function sM(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function rf(i){i.add(new Pa("#fffaf4","#bcd99a",1.55));let t=new Da("#fff3df",1.9);return i.add(t,t.target),t}async function rM({canvas:i,overlay:t,stage:e,still:n}){let s=await Gp(),r=new mc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});r.outputColorSpace=We,r.shadowMap.enabled=!0,r.shadowMap.type=Rs,r.info.autoReset=!1;let a=gm(s),o=new ts;o.background=new Bt("#bfe6f5"),o.fog=new ca("#cdebd9",24,46);let l=rf(o);l.castShadow=!0,Object.assign(l.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.intensity=.55;let c=new on(30,1.6,.5,120),u=matchMedia("(pointer: coarse)").matches,d=tm(s,{detail:u?.6:1});o.add(d.group);let h=Oc(s,o),f=sm(s,o,h,{detail:u?.6:1}),p=cm(s,o),_=dm(s,o),m=Lm(s,o),g=Dm(s,o,a,h),y=_m(t),M=new ui(s,"panda",{seed:3,lite:!0});M.root.scale.setScalar(Pc),M.root.position.set(Et(Rn.x),.4,wt(Rn.y)-.72),M.dress({hat:"cone"}),o.add(M.root);let v=Fm(o,72),A=xm({library:s,items:a,contactShadows:Fm,lights:rf}),b=aM(s),x=u?1:0,S={width:900,height:560},R=i.parentElement,w=!1,P=0,F=0,N=!1,H=0,G=!1,Y=0,B={x:0,z:0,distance:17,ready:!1},I=new Map,L=new Map,V=new Map,ot=new Map,mt=new Map,At=new Map,K=new D,_t=new As,St=new yn(new D(0,1,0),0),Lt=[],yt=0;i.addEventListener("webglcontextlost",O=>{O.preventDefault(),N=!0}),i.addEventListener("webglcontextrestored",()=>{N=!1});function zt(){let{ratio:O,shadow:z,pixels:J}=Nm[x];r.setPixelRatio(Math.min(devicePixelRatio||1,O,Math.sqrt(J*1e6/(S.width*S.height)))),r.setSize(S.width,S.height,!1),l.castShadow=z>0,z&&l.shadow.mapSize.x!==z&&(l.shadow.mapSize.set(z,z),l.shadow.map?.dispose(),l.shadow.map=null)}function Me(){let O=i.getBoundingClientRect();!O.width||!O.height||(S={width:O.width,height:O.height},c.aspect=S.width/S.height,c.updateProjectionMatrix(),A.resize(S.width/S.height),zt())}function Ht(O){if(G||O<=0||O>.25||document.hidden||(P+=O,F++,F<60))return;let z=P/F;P=F=0,H&&z>H*.94?(x--,G=!0,zt()):z>.0215&&x<Nm.length-1?(H=z,x++,zt()):H=0}function se(O){O!==w&&(w=O,O?e.prepend(i):R.prepend(i),i.classList.toggle("at-table",O),y.clear(),Me())}function ce(O,z,J,st,Z){let W=O.get(z);return W&&W.animal!==J&&(W.dispose(),O.delete(z),W=null),W||(W=new ui(s,J,st),W.root.scale.setScalar(Z),o.add(W.root),O.set(z,W)),W}function ht(O,z){for(let[J,st]of O)z.has(J)||(st.dispose(),O.delete(J))}let bt=new D,$=new D(0,1,0),lt=new D(0,1,0);function et(O,z,J){B.filming&&(Object.assign(B,{filming:!1,ready:!1,reach:void 0,tilt:0}),c.fov=30,c.updateProjectionMatrix());let st=S.height>520,Z=z?st?15:11.2:20,W=J?Z*.7:Z,at=z?z.x:Math.sin(hs.value*.07)*1.4,pt=z?z.z-.3:-.4,nt=!B.ready||n.matches||Math.hypot(at-B.x,pt-B.z)>9?1:1-Math.exp(-O*5.5);B.x+=(at-B.x)*nt,B.z+=(pt-B.z)*nt,B.distance+=(W-B.distance)*(B.ready?1-Math.exp(-O*3):1),B.ready=!0,B.aspect=c.aspect,c.position.set(B.x,.5+Math.sin(Um)*B.distance,B.z+Math.cos(Um)*B.distance),c.lookAt(B.x,.5,B.z),c.updateMatrixWorld(),ct()}function gt(O,z){let J=B.filming?1-Math.exp(-O*(z.quick?26:9)):1;B.filming=!0,c.position.lerp(z.eye,J),bt.lerp(z.look,J),$.lerp(z.up??lt,J).normalize(),c.up.copy($),c.lookAt(bt),c.up.set(0,1,0),c.fov!==z.fov&&(c.fov=z.fov,c.updateProjectionMatrix()),c.updateMatrixWorld();let st=z.reach?z.eye:z.look;Object.assign(B,{x:st.x,z:st.z,reach:z.reach,tilt:Math.atan2(bt.x-c.position.x,bt.z-c.position.z)+c.position.y*.1}),z.reach||(B.x=z.eye.x,B.z=z.eye.z-5),ct()}function ct(){let O=.021484375,z=Math.round(B.x/O)*O,J=Math.round(B.z/O)*O;l.target.position.set(z,0,J),l.position.set(z-6,13,J+6.5),l.target.updateMatrixWorld()}function dt(O,z,J){return K.set(O,z,J).project(c),{x:(K.x+1)/2*S.width,y:(1-K.y)/2*S.height,seen:K.z<1}}function Dt(O,z){let{now:J}=z,st=O.gesture;if(st)return st;let Z=J-z.poops.get(O.id);if(Z<Op)return{kind:"squat",time:Z};let W=z.impacts.get(O.id);if(W&&J-W.started<1320)return{kind:W.action==="flower"?"smitten":"splat",time:J-W.started};let at=z.works.get(O.id);if(at&&J-at.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[at.kind]??"dig",time:J-at.started,heading:Math.atan2(at.x-O.x,at.y-O.y)};for(let nt of z.projectiles)if(nt.id===O.id&&J-nt.started<460&&J>=nt.started)return{kind:"toss",time:J-nt.started};if(O.fishing)return{kind:"fish",time:J-O.fishingSince};if(O.seat)return{kind:"sit",time:J};if(O.fun?.kind==="coaster")return{kind:"whee",time:J,quick:z.fun?.state?.coaster.phase==="run"&&m.speed>3.4};if(O.fun?.kind==="archery")return{kind:"aim",time:J,pull:O.id===z.identity?z.fun?.pull:.5,heading:Math.PI};if(O.behind)return{kind:"perch",time:J};if(O.ride&&!wc(O))return{kind:"ride",time:J,turn:(At.get(O.id)?.spin??0)*.45,quick:O.speed>.6};let pt=O.id===z.identity&&z.hunt.aim;if(O.bow&&(pt||!O.speed))return{kind:"aim",time:J,pull:pt?1:.1,still:!0,heading:pt?Math.atan2(pt.x,pt.y):void 0};if(wc(O))return{kind:"swim",time:J,quick:O.speed>.1};let U=z.reactions.get(O.id);return U?.expires>J&&!O.speed?U.value==="\u{1F44B}"?{kind:"wave",time:J}:U.value==="\u{1F389}"?{kind:"cheer",time:2400-(U.expires-J)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[U.value]??"happy"}:O.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(O.carrying)?"haul":"carry",time:J}:{}}function Ut(O,z,J){let st=z.kind==="fish"?"rod":z.kind==="bonk"?"club":z.kind==="pour"?"can":z.kind==="aim"||J.bow?"bow":z.kind==="carry"||z.kind==="haul"?J.carrying:"";O.gear!==st&&(O.gear=st,O.hold(st?st==="rod"?ps.rod(a.rod.clone()):st==="club"?ps.club(a.club.clone()):st==="can"?ps.can(a.can.clone()):st==="bow"?ps.bow(a.bow.clone()):ps[z.kind](a.make(st)):null))}let k=new Sr({color:"#fdfdf0",transparent:!0,opacity:.85}),oe=new de(.075,10,8),Jt=new Bn({color:"#f0604f"});function Kt(O,z,J){let st=mt.get(z.id);if(!st){let vt=new Re;vt.setAttribute("position",new De(new Float32Array(42),3)),st={rope:new pa(vt,k),bob:new Rt(oe,Jt)},st.rope.frustumCulled=!1,o.add(st.rope,st.bob),mt.set(z.id,st)}let Z=Math.min(1,Math.max(0,(J-z.fishingSince-260)/420));O.root.updateWorldMatrix(!1,!0);let W=O.held.localToWorld(new D(0,1.24,0)),at=bc(z),pt=at.rx>150?.68:.42,U=Et(at.x+(z.x-at.x)*pt),nt=wt(at.y+(z.y-at.y)*pt),q=Math.sin(J/260)*.02+(Math.sin(J/900)>.8?Math.sin(J/45)*.03:0),it=new D(W.x+(U-W.x)*Z,W.y+(.06+q-W.y)*Z+Math.sin(Z*Math.PI)*.5,W.z+(nt-W.z)*Z),xt=st.rope.geometry.attributes.position;for(let vt=0;vt<14;vt++){let Gt=vt/13;xt.setXYZ(vt,W.x+(it.x-W.x)*Gt,W.y+(it.y-W.y)*Gt-Math.sin(Gt*Math.PI)*.22*Z,W.z+(it.z-W.z)*Gt)}xt.needsUpdate=!0,st.bob.position.copy(it)}function Mt(O,z,J,st){let Z=At.get(z.id);Z?.id!==z.ride&&(Z?.dispose(),Z=Em(z.ride),Z.root.scale.setScalar(.92),o.add(Z.root),At.set(z.id,Z),Z.at={x:J,z:st});let W=Math.hypot(J-Z.at.x,st-Z.at.z),at=Math.max(-.22,Math.min(.22,Math.sin(O.heading-O.turn)*.5));Z.at={x:J,z:st},W<3&&Z.roll(W),Z.root.position.set(J,0,st),Z.root.rotation.set(0,O.turn,-at,"YXZ"),O.root.position.set(J-Math.sin(O.turn)*Zi.driver.back,Zi.driver.up,st-Math.cos(O.turn)*Zi.driver.back)}function be(O){let z=I.get(O.id),J=I.get(O.behind),st=Lt.find(at=>at.player===O);if(!J)return;let{x:Z,z:W}=At.get(O.behind)?.at??{x:st.x,z:st.z};z.heading=z.turn=J.turn,z.root.position.set(Z-Math.sin(J.turn)*Zi.passenger.back,Zi.passenger.up,W-Math.cos(J.turn)*Zi.passenger.back),Object.assign(st,{x:z.root.position.x,z:z.root.position.z,height:Zi.passenger.up})}function Wt(O){let{now:z,delta:J,players:st,identity:Z}=O;d.update(z,O.garden),m.update(z,B,O.fun,O.time),v.begin();let W=new Set,at=new Set,pt=new Set;Lt=[];for(let q of st){W.add(q.id);let it=ce(I,q.id,q.animal,{lite:u&&q.id!==Z},Pc),xt=q.seat&&Ja(cn[q.seat.kind],q.seat.index,cn[q.seat.kind].capacity),vt=Et(xt?xt.x:q.x),Gt=wt(xt?xt.y:q.y),ut=Dt(q,O),ie=ut.kind==="swim",Yt=xt?.24:ie?-.5:0;q.fishing?it.heading=Math.atan2(bc(q).x-q.x,bc(q).y-q.y):xt?it.heading=xt.heading:ut.heading!==void 0?it.heading=ut.heading:q.fun?.kind==="race"&&!q.fun.free?it.heading=Math.PI/2:q.speed>.02?it.heading=Math.atan2(q.vx,q.vy):(ut.kind==="wave"||ut.mood)&&(it.heading*=.9),Ut(it,ut,q),it.dress(q.outfit),it.fade(q.online);let Ct=m.seat(q);if(it.root.position.set(vt,Yt,Gt),Ct?(it.root.position.copy(Ct.position),m.orient(it.root,Ct.rails),it.heading=it.turn=0):it.root.quaternion.identity(),it.root.visible=!(Ct&&q.id===Z&&O.fun?.seatView),it.update(J,z,{...ut,speed:xt||["fish","ride","perch","swim","whee","aim"].includes(ut.kind)?0:q.speed}),ut.kind==="ride"&&(pt.add(q.id),Mt(it,q,vt,Gt)),Ct){Lt.push({player:q,x:Ct.position.x,z:Ct.position.z,height:Ct.position.y});continue}ie?q.speed>.1&&(it.dustAt??0)<z&&(it.dustAt=z+170,h.burst(vt,.1,Gt,["#ffffff","#c8f0ff"],3)):v.add(vt,Gt,ut.kind==="ride"?.7:.46-it.lift*.2),q.fishing&&(at.add(q.id),Kt(it,q,z)),!ie&&!q.behind&&q.speed>.5&&(it.dustAt??0)<z&&(it.dustAt=z+190,h.dust(vt,Gt)),Lt.push({player:q,x:vt,z:Gt,height:ut.kind==="ride"?Zi.driver.up:Yt})}for(let{player:q}of Lt)q.behind&&be(q);for(let[q,it]of At)pt.has(q)||(it.dispose(),At.delete(q));for(let[q,it]of mt)at.has(q)||(it.rope.removeFromParent(),it.rope.geometry.dispose(),it.bob.removeFromParent(),mt.delete(q));for(let[q,it]of Object.entries(O.bots))for(let{id:xt,index:vt}of it){let Gt=q+xt,ut=Ja(cn[q],vt,cn[q].capacity);W.add(Gt);let ie=ce(I,Gt,Fp[Number(xt.split("-").at(-1))],{lite:!0},Pc);ie.heading=ut.heading,ie.root.position.set(Et(ut.x),.24,wt(ut.y)),ie.update(J,z,{kind:"sit",time:z}),v.add(Et(ut.x),wt(ut.y),.4)}ht(I,W);let U=new Set;for(let q of O.children){U.add(q.id);let it=ce(L,q.id,q.animal,{lite:!0},jp);q.speed>.02&&(it.heading=Math.atan2(q.vx,q.vy)),it.root.position.set(Et(q.x),0,wt(q.y)),it.update(J,z,q.following===null?{kind:"think",time:z,speed:q.speed}:{speed:q.speed,mood:q.speed?"happy":void 0}),v.add(Et(q.x),wt(q.y),.28)}ht(L,U),M.update(J,z,O.marketThrowing?{kind:"toss",time:z%520,mood:"dizzy"}:{});for(let q of O.garden.piles)if(!V.has(q.id)){let it=a.make("poop");it.position.set(Et(q.x),0,wt(q.y)),it.castShadow=!0,o.add(it),V.set(q.id,{mesh:it,born:z})}for(let[q,it]of V){if(!O.garden.piles.some(vt=>vt.id===q)){it.mesh.removeFromParent(),V.delete(q);continue}let xt=(z-it.born)/420;it.mesh.scale.setScalar(1.15*(xt<1?Math.max(.01,1+Math.sin(xt*9)*.25*(1-xt))*Math.min(1,xt*3):1))}te(O),O.garden.houseActive&&Math.random()<J*7&&h.hearts(Et(ke.x),2.1,wt(ke.y)+.7);for(let q of O.gestures)q.action==="hug"&&Math.random()<J*8&&h.hearts(Et(q.pose.center.x),1.25,wt(q.pose.center.y)),q.action==="bonk"&&q.pose.hit&&yt+200<z&&(yt=z,h.burst(Et(q.pose.target.x),1.2,wt(q.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!n.matches&&Math.abs(B.x)<13&&Math.abs(B.z)<9&&Math.random()<J*5&&h.petal(B.x+(Math.random()-.3)*14,5,B.z+(Math.random()-.6)*9);let nt=st.find(q=>q.id===Z);g.update(J,z,O.time,B,O.hunt,nt),_.update(J,z,O.time,B,nt,v,O.hunt,(q,it)=>{if(!g.returned(q,it))return!1;let xt=_.list.find(vt=>vt.id===q);return g.puff(Et(xt.x),wt(xt.y)),!0}),p.update(z,O.time,B,O.farm,new Map(st.map(q=>[q.id,q.name])),Z),f.update(J,z,B,n.matches,c),v.end()}function te(O){let{now:z,projectiles:J,players:st}=O,Z=new Set;for(let W of J){let at=(z-W.started)/480;if(at<0||at>=1)continue;Z.add(W);let pt=ot.get(W);pt||(pt=a.make(W.icon??Fs[W.action].icon),pt.scale.setScalar(1.3),pt.castShadow=!0,o.add(pt),ot.set(W,pt));let U=st.find(it=>it.id===W.target)??W.to,nt=W.from.x+(U.x-W.from.x)*at,q=W.from.y+(U.y-W.from.y)*at;pt.position.set(Et(nt),.75+Math.sin(at*Math.PI)*1.35,wt(q)),pt.rotation.set(at*9,at*6,0)}for(let[W,at]of ot)if(!Z.has(W)){at.removeFromParent(),ot.delete(W);let pt=Lt.find(U=>U.player.id===W.target);if(!pt||z-W.started>900)continue;W.action==="flower"?h.hearts(pt.x,1.1,pt.z,6):h.burst(pt.x,.9,pt.z,W.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}function C(O){y.begin();let{now:z,identity:J}=O;for(let{player:st,x:Z,z:W,height:at}of Lt){let pt=dt(Z,at+1.52,W);if(!pt.seen)continue;y.name(st,pt,st.id===J);let U=O.impacts.get(st.id),nt=O.speech.get(st.id),q=O.reactions.get(st.id);nt?.expires>z&&y.speech(st.id,pt,nt.value,st.id===J,S.width);let it=U&&z-U.started<1320?Fs[U.action].impact:q?.expires>z?q.value:"";it&&y.mark(st.id,pt,it,nt?.expires>z)}if(J){for(let[Z,W]of Object.entries(cn))y.place(Z,dt(Et(W.x),1.62,wt(W.y)),W.label);let st=Lt.find(({player:Z})=>Z.id===J)?.player;if(st)for(let Z of _.list)Z.root.visible&&Math.hypot(Z.x-st.x,Z.y-st.y)<(st.bow?420:190)&&y.place(Z.id,dt(Et(Z.x),kn[Z.kind].tall+.3,wt(Z.y)),kn[Z.kind].label+(O.hunt.left(Z)&&" "+O.hunt.left(Z)));y.place("house",dt(Et(ke.x),3.35,wt(ke.y)),"Nh\xE0 t\xECnh y\xEAu")}y.end()}function E(O){if(N)return;let z=performance.now();if(r.info.reset(),r.shadowMap.autoUpdate=!0,hs.value=n.matches?0:O.now/1e3,Ht(O.rawDelta),b.paint(r,S,O),w){A.render(r,O);return}let J=O.players.find(at=>at.id===O.identity),st=O.garden.visitors.includes(O.identity);Wt(O);let Z=J?{x:Et(J.x),z:wt(J.y)}:st?{x:Et(ke.x),z:wt(ke.doorY)}:null,W=m.shot(J,O.fun?.seatView);W?gt(O.delta,W):et(O.delta,Z,st||!!(J?.gesture&&J.gesture.kind)),J&&!W?(K.set(Z.x,.7,Z.z).applyMatrix4(c.matrixWorldInverse),Dc.point.value.set(K.x/-K.z,K.y/-K.z,-K.z,.15)):Dc.point.value.w=0,h.update(O.delta),C(O),r.setClearAlpha(1),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=x===0||!(Y++%2),r.render(o,c),j.stats={calls:r.info.render.calls,triangles:r.info.render.triangles,level:x,cpu:performance.now()-z}}let j={stats:null,scene:o,library:s,resize:Me,render:E,setTable:se,table:A,preview:b.set,pick(O,z,J){let st=Lt.filter(({player:at})=>at.id!==J&&at.online).sort((at,pt)=>pt.z-at.z);for(let{player:at,x:pt,z:U,height:nt}of st){let q=dt(pt,nt+1.5,U),it=dt(pt,nt,U),xt=(it.y-q.y)*.38+6;if(Math.abs(O-it.x)<xt&&z>q.y-4&&z<it.y+10)return{player:at}}let Z=dt(Et(ke.x),3,wt(ke.y)),W=dt(Et(ke.x),0,wt(ke.doorY));if(Math.abs(O-W.x)<(W.y-Z.y)*.42&&z>Z.y&&z<W.y+12)return{house:!0};for(let at of _.list){if(!at.root.visible)continue;let pt=kn[at.kind].tall,U=dt(Et(at.x),pt,wt(at.y)),nt=dt(Et(at.x),0,wt(at.y));if(Math.abs(O-nt.x)<(nt.y-U.y)*.42+10&&z>U.y-6&&z<nt.y+12)return{beast:at.id}}return _t.setFromCamera(new ft(O/S.width*2-1,1-z/S.height*2),c),_t.ray.intersectPlane(St,K)?{ground:{x:Xi(K.x),y:qi(K.z)}}:{}},soil(){p.refresh()},work({kind:O,x:z,y:J,crop:st}){let Z=Et(z),W=wt(J);if(p.refresh(),O==="water")for(let at=0;at<3;at++)setTimeout(()=>h.burst(Z,.7,W,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+at*170);else O==="harvest"?(h.burst(Z,.5,W,["#ffe27a","#fff6d5","#a9dc6a"],12),h.confetti(Z,.8,W,8)):O==="worm"?h.burst(Z,.4,W,["#a8d86a","#86c24a"],6):O==="pick"?h.burst(Z,.4,W,["#fff6d5","#ffe27a","#ffffff"],9):h.burst(Z,.25,W,["#a97650","#8a5a3a","#c79a6c"],8)},cheerBeast(O,z){let J=_.cheer(O,z);J&&h.hearts(Et(J.x),kn[J.kind].tall*.85,wt(J.y),7)},sight(O,z){let{x:J,y:st,z:Z}=m.aimPoint(O,z);return dt(J,st,Z)},locate(O){let z=Lt.find(({player:J})=>J.id===O);return z&&dt(z.x,z.height+.8,z.z)},clear(){for(let O of[I,L])ht(O,new Set);for(let O of At.values())O.dispose();At.clear();for(let{mesh:O}of V.values())O.removeFromParent();V.clear(),h.clear(),y.clear(),B.ready=!1}};return R=i.parentElement,Me(),r.compile(o,c),j}function Fm(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ce(new je(2,2).rotateX(-Math.PI/2),new Ge({map:new Fn(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,i.add(r);let a=new Vt,o=0;return{begin(){o=0},add(l,c,u,d=.02){o<t&&r.setMatrixAt(o++,a.makeScale(u,1,u*.85).setPosition(l,d,c))},end(){r.count=o,r.instanceMatrix.needsUpdate=!0}}}function aM(i){let t=new ts;rf(t).position.set(-3,5,6);let n=new on(22,1,.1,40),s=new Map,r=new Map;return{set(a,o){o?s.set(a,Object.assign(o,{fresh:!0})):s.delete(a)},paint(a,o,l){for(let[c,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let d=c.id||u.animal,h=r.get(d);(!h||h.animal!==u.animal)&&(h?.dispose(),h=new ui(i,u.animal,{seed:1.2}),r.set(d,h),t.add(h.root));for(let A of r.values())A.root.visible=A===h;h.dress(u.outfit),h.heading=u.turn?.(l.now)??.22;let f=u.live?1:40;for(let A=0;A<f;A++)h.update(u.live?l.delta:.03,u.live?l.now:1500,u.act?.(l.now)??{});let p=a.getPixelRatio(),_=Math.min(1/p,o.width/c.width,o.height/c.height),m=c.width*_,g=c.height*_;n.aspect=m/g,n.updateProjectionMatrix();let y=u.close?4.7:7;n.position.set(0,u.close?1.55:1.8,y),n.lookAt(0,u.close?1.42:1.16,0);let M=a.domElement;a.setViewport(0,0,m,g),a.setScissor(0,0,m,g),a.setScissorTest(!0),a.setClearColor(0,0),a.render(t,n);let v=c.getContext("2d");v.clearRect(0,0,c.width,c.height),v.drawImage(M,0,M.height-g*p,m*p,g*p,0,0,c.width,c.height),a.setScissorTest(!1),a.setViewport(0,0,o.width,o.height)}}}}export{rM as createView,sM as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

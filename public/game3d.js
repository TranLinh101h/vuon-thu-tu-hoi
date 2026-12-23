var u0=0,vu=1,d0=2;var Br=1,p0=2,zo=3,dr=0,oi=1,sn=2,zr=0,Ho=1,Ya=2,Eu=3,Su=4,m0=5;var Hr=100,g0=101,x0=102,y0=103,M0=104,_0=200,b0=201,v0=202,E0=203,wu=204,Tu=205,S0=206,w0=207,T0=208,A0=209,R0=210,C0=211,P0=212,I0=213,L0=214,fc=0,uc=1,dc=2,Eo=3,pc=4,mc=5,gc=6,xc=7,Yc=0,D0=1,N0=2,ys=0,Au=1,Ru=2,Cu=3,Pu=4,Iu=5,Lu=6,Du=7,cu="attached",U0="detached",Nu=300,zs=301,pr=302,Za=303,$a=304,So=1e3,us=1001,yc=1002,bn=1003,Zc=1004;var Uu=1005;var Rn=1006,F0=1007;var kr=1008;var pi=1009,Fu=1010,Ou=1011,ko=1012,$c=1013,ss=1014,Kn=1015,rs=1016,Jc=1017,Kc=1018,Gr=1020,Bu=35902,zu=35899,Hu=1021,ku=1022,ki=1023,ms=1026,Ms=1027,jc=1028,Qc=1029,mr=1030,th=1031;var eh=1033,Ja=33776,Ka=33777,ja=33778,Qa=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,lh=37496,ch=37488,hh=37489,tl=37490,fh=37491,uh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,yh=37814,Mh=37815,_h=37816,bh=37817,vh=37818,Eh=37819,Sh=37820,wh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,Ph=36284,el=36285,Ih=36286;var Ma=2300,Mc=2301,cc=2302,hu=2303,fu=2400,uu=2401,du=2402;var O0=3200;var nl=0,B0=1,Hs="",nn="srgb",_a="srgb-linear",ba="linear",je="srgb";var hc=7680;var z0=519,H0=512,k0=513,G0=514,Gu=515,V0=516,W0=517,Vu=518,Wu=519,X0=35044,Vr=35048;var Xu="300 es",Hi=2e3,wo=2001;function P1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var I1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I1.Float16Array=Float16Array);function L1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function q0(){let n=va("canvas");return n.style.display="block",n}var bp={},To=null;function qu(...n){let t="THREE."+n.shift();To?To("log",t,...n):console.log(t,...n)}function Y0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Se(...n){n=Y0(n);let t="THREE."+n.shift();if(To)To("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ae(...n){n=Y0(n);let t="THREE."+n.shift();if(To)To("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ds(...n){let t=n.join(" ");t in bp||(bp[t]=!0,Se(...n))}function Z0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $0={[fc]:fc,[dc]:gc,[pc]:pc,[Eo]:mc,[uc]:uc,[gc]:dc,[xc]:xc,[mc]:Eo},gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Df=Math.PI/180,_c=180/Math.PI;function Wr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function D1(n,t){return(n%t+t)%t}function Nf(n,t,e){return(1-e)*n+e*t}function Lh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function N1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function U1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,a=Math.sin(a*x)/_,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+y*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uf.copy(this).projectOnVector(t),this.sub(Uf)}reflect(t){return this.sub(Uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uf=new C,vp=new Ge,Ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],x=s[1],_=s[4],b=s[7],w=s[2],E=s[5],M=s[8];return r[0]=o*y+a*x+l*w,r[3]=o*m+a*_+l*E,r[6]=o*g+a*b+l*M,r[1]=c*y+h*x+u*w,r[4]=c*m+h*_+u*E,r[7]=c*g+h*b+u*M,r[2]=f*y+d*x+p*w,r[5]=f*m+d*_+p*E,r[8]=f*g+d*b+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ff.makeScale(t,e)),this}rotate(t){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ff.makeRotation(-t)),this}translate(t,e){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ff.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ff=new Ce,Ep=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F1(){let n={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===je&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_a]:{primaries:t,whitePoint:i,transfer:ba,toXYZ:Ep,fromXYZ:Sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:je,toXYZ:Ep,fromXYZ:Sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var ke=F1();function Us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ao===void 0&&(ao=va("canvas")),ao.width=t.width,ao.height=t.height;let s=ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Us(e[i]/255)*255):e[i]=Us(e[i]);return{data:e,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O1=0,Ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Of(s[o].image)):r.push(Of(s[o]))}else r=Of(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var B1=0,Bf=new C,ri=class n extends gs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=Rn,o=kr,a=ki,l=pi,c=n.DEFAULT_ANISOTROPY,h=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Wr(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Nu;ri.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ze(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(d+1)/2,w=(g+1)/2,E=(h+f)/4,M=(u+y)/4,S=(p+m)/4;return _>b&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=M/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=S/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends ri{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends ri{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,y,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/lo.setFromMatrixColumn(t,0).length(),r=1/lo.setFromMatrixColumn(t,1).length(),o=1/lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z1,t,H1)}lookAt(t,e,i){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),er.crossVectors(i,wi),er.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),er.crossVectors(i,wi)),er.normalize(),Pl.crossVectors(wi,er),s[0]=er.x,s[4]=Pl.x,s[8]=wi.x,s[1]=er.y,s[5]=Pl.y,s[9]=wi.y,s[2]=er.z,s[6]=Pl.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],_=i[7],b=i[11],w=i[15],E=s[0],M=s[4],S=s[8],P=s[12],A=s[1],R=s[5],U=s[9],N=s[13],z=s[2],H=s[6],q=s[10],V=s[14],F=s[3],I=s[7],B=s[11],K=s[15];return r[0]=o*E+a*A+l*z+c*F,r[4]=o*M+a*R+l*H+c*I,r[8]=o*S+a*U+l*q+c*B,r[12]=o*P+a*N+l*V+c*K,r[1]=h*E+u*A+f*z+d*F,r[5]=h*M+u*R+f*H+d*I,r[9]=h*S+u*U+f*q+d*B,r[13]=h*P+u*N+f*V+d*K,r[2]=p*E+y*A+m*z+g*F,r[6]=p*M+y*R+m*H+g*I,r[10]=p*S+y*U+m*q+g*B,r[14]=p*P+y*N+m*V+g*K,r[3]=x*E+_*A+b*z+w*F,r[7]=x*M+_*R+b*H+w*I,r[11]=x*S+_*U+b*q+w*B,r[15]=x*P+_*N+b*V+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15],x=l*d-c*f,_=a*d-c*u,b=a*f-l*u,w=o*d-c*h,E=o*f-l*h,M=o*u-a*h;return e*(y*x-m*_+g*b)-i*(p*x-m*w+g*E)+s*(p*_-y*w+g*M)-r*(p*b-y*E+m*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],x=e*a-i*o,_=e*l-s*o,b=e*c-r*o,w=i*l-s*a,E=i*c-r*a,M=s*c-r*l,S=h*y-u*p,P=h*m-f*p,A=h*g-d*p,R=u*m-f*y,U=u*g-d*y,N=f*g-d*m,z=x*N-_*U+b*R+w*A-E*P+M*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(a*N-l*U+c*R)*H,t[1]=(s*U-i*N-r*R)*H,t[2]=(y*M-m*E+g*w)*H,t[3]=(f*E-u*M-d*w)*H,t[4]=(l*A-o*N-c*P)*H,t[5]=(e*N-s*A+r*P)*H,t[6]=(m*b-p*M-g*_)*H,t[7]=(h*M-f*b+d*_)*H,t[8]=(o*U-a*A+c*S)*H,t[9]=(i*A-e*U-r*S)*H,t[10]=(p*E-y*b+g*x)*H,t[11]=(u*b-h*E-d*x)*H,t[12]=(a*P-o*R-l*S)*H,t[13]=(e*R-i*P+s*S)*H,t[14]=(y*_-p*w-m*x)*H,t[15]=(h*w-u*_+f*x)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,m=o*u,g=a*u,x=l*c,_=l*h,b=l*u,w=i.x,E=i.y,M=i.z;return s[0]=(1-(y+g))*w,s[1]=(d+b)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+_)*M,s[9]=(m-x)*M,s[10]=(1-(f+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=lo.set(s[0],s[1],s[2]).length(),a=lo.set(s[4],s[5],s[6]).length(),l=lo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,e.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Hi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===wo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Hi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===wo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lo=new C,ji=new ee,z1=new C(0,0,0),H1=new C(1,1,1),er=new C,Pl=new C,wi=new C,wp=new ee,Tp=new Ge,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k1=0,Ap=new C,co=new Ge,Ps=new ee,Il=new C,aa=new C,G1=new C,V1=new Ge,Rp=new C(1,0,0),Cp=new C(0,1,0),Pp=new C(0,0,1),Ip={type:"added"},W1={type:"removed"},ho={type:"childadded",child:null},zf={type:"childremoved",child:null},Hf=!0,kf=!0,Dn=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new Sn,i=new Ge,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ce}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Hf,this.matrixWorldAutoUpdate=kf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(Rp,t)}rotateY(t){return this.rotateOnAxis(Cp,t)}rotateZ(t){return this.rotateOnAxis(Pp,t)}translateOnAxis(t,e){return Ap.copy(t).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rp,t)}translateY(t){return this.translateOnAxis(Cp,t)}translateZ(t){return this.translateOnAxis(Pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Il.copy(t):Il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(aa,Il,this.up):Ps.lookAt(Il,aa,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),co.setFromRotationMatrix(Ps),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ip),ho.child=t,this.dispatchEvent(ho),ho.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W1),zf.child=t,this.dispatchEvent(zf),zf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ip),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,G1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,V1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf=t}};Dn.DEFAULT_UP=new C(0,1,0);var ye=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},X1={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Gf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=D1(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gf(o,r,t+1/3),this.g=Gf(o,r,t),this.b=Gf(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ke.workingToColorSpace($n.copy(this),t),Math.round(ze($n.r*255,0,255))*65536+Math.round(ze($n.g*255,0,255))*256+Math.round(ze($n.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace($n.copy(this),e);let i=$n.r,s=$n.g,r=$n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=nn){ke.workingToColorSpace($n.copy(this),t);let e=$n.r,i=$n.g,s=$n.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Rr),Qi.s===0&&(Qi.h=Rr.h),Rr.s===0&&(Rr.h=Qi.h);let i=Nf(Qi.h,Rr.h,e),s=Nf(Qi.s,Rr.s,e),r=Nf(Qi.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Gt;Gt.NAMES=J0;var Sa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new C,Is=new C,Vf=new C,Ls=new C,fo=new C,uo=new C,Lp=new C,Wf=new C,Xf=new C,qf=new C,Yf=new We,Zf=new We,$f=new We,wa=class n{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ts.subVectors(s,e),Is.subVectors(i,e),Vf.subVectors(t,e);let o=ts.dot(ts),a=ts.dot(Is),l=ts.dot(Vf),c=Is.dot(Is),h=Is.dot(Vf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(o,Ls.y),l.addScaledVector(a,Ls.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yf.setScalar(0),Zf.setScalar(0),$f.setScalar(0),Yf.fromBufferAttribute(t,e),Zf.fromBufferAttribute(t,i),$f.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yf,r.x),o.addScaledVector(Zf,r.y),o.addScaledVector($f,r.z),o}static isFrontFacing(t,e,i,s){return ts.subVectors(i,e),Is.subVectors(t,e),ts.cross(Is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),ts.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),uo.subVectors(r,i),Wf.subVectors(t,i);let l=fo.dot(Wf),c=uo.dot(Wf);if(l<=0&&c<=0)return e.copy(i);Xf.subVectors(t,s);let h=fo.dot(Xf),u=uo.dot(Xf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(fo,o);qf.subVectors(t,r);let d=fo.dot(qf),p=uo.dot(qf);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(uo,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Lp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Lp,a);let g=1/(m+y+f);return o=y*g,a=f*g,e.copy(i).addScaledVector(fo,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ll.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(t.matrixWorld),this.union(Ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(la),Dl.subVectors(this.max,la),po.subVectors(t.a,la),mo.subVectors(t.b,la),go.subVectors(t.c,la),!Jf(q1,po,mo,go,Dl)))return!1;nr.subVectors(mo,po),ir.subVectors(go,mo),Cr.subVectors(po,go);let e=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Cr.z,Cr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Cr.z,0,-Cr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Cr.y,Cr.x,0];return Jf(e,po,mo,go,Dl)?(Nl.crossVectors(nr,ir),e=[Nl.x,Nl.y,Nl.z],Jf(e,po,mo,go,Dl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ds=[new C,new C,new C,new C,new C,new C,new C,new C],es=new C,Ll=new Ri,po=new C,mo=new C,go=new C,nr=new C,ir=new C,Cr=new C,la=new C,Dl=new C,Nl=new C,Pr=new C,q1=[1,0,0,0,1,0,0,0,1];function Jf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pr.fromArray(n,r);let a=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=t.dot(Pr),c=e.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var An=new C,Ul=new Dt,Y1=0,qe=class extends gs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=X0,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ul.fromBufferAttribute(this,e),Ul.applyMatrix3(t),this.setXY(e,Ul.x,Ul.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):N1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):U1(t,this.array)}};var Po=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Io=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Z1=new Ri,ca=new C,Kf=new C,ui=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Z1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(Kf)),this.expandByPoint(ca.copy(t.center).sub(Kf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$1=0,zi=new ee,jf=new Dn,xo=new C,Ti=new Ri,ha=new Ri,hs=new C,Fl=new C,Ol=new C,Fe=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P1(t)?Io:Po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return jf.lookAt(t),jf.updateMatrix(),this.applyMatrix4(jf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Fl.addVectors(this.boundingBox.min,Ti.min),Ol.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Fl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Fl.addVectors(Ti.min,ha.min),Ol.addVectors(Ti.max,ha.max),Ti.expandByPoint(Fl),Ti.expandByPoint(Ol)):(Ti.expandByPoint(ha.min),Ti.expandByPoint(ha.max))}Ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hs.fromBufferAttribute(a,c),l&&(xo.fromBufferAttribute(t,c),hs.add(xo)),s=Math.max(s,i.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;let h=new C,u=new C,f=new C,d=new Dt,p=new Dt,y=new Dt,m=new C,g=new C;function x(P,A,R){c[P]=c[A]=c[R]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),a[P].add(m),a[A].add(m),a[R].add(m),l[P].add(g),l[A].add(g),l[R].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,A=_.length;P<A;++P){let R=_[P],U=R.start,N=R.count;for(let z=U,H=Math.min(t.count,U+N);z<H;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new C,w=new C,E=new C,M=new C;function S(P){E.fromBufferAttribute(s,P),M.copy(E);let A=a[P];b.copy(A),b.sub(E.multiplyScalar(E.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(M.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(M,b).normalize()),w.crossVectors(M,A);let U=w.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hs.fromBufferAttribute(t,e),hs.normalize(),t.setXYZ(e,hs.x,hs.y,hs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new qe(f,h,u)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qf=new C,J1=new C,K1=new Ce,si=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qf.subVectors(i,e).cross(J1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Qf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||K1.getNormalMatrix(t),s=this.coplanarPoint(Qf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},j1=0,ns=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Ho,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ns=new C,tu=new C,Bl=new C,zl=new C,or=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ns.copy(this.origin).addScaledVector(this.direction,e),Ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tu.copy(t).add(e).multiplyScalar(.5),Bl.copy(e).sub(t).normalize(),zl.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bl),a=zl.dot(this.direction),l=-zl.dot(Bl),c=zl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tu).addScaledVector(Bl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ns.subVectors(t.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ns)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=i.x-o.x,x=i.y-o.y,_=i.z-o.z,b=Math.abs(l),w=Math.abs(c),E=Math.abs(h),M,S,P,A,R,U,N,z,H,q,V,F;if(b>=w&&b>=E?(P=l,U=u,H=p,F=g,l>=0?(M=c,S=h,A=f,R=d,N=y,z=m,q=x,V=_):(M=h,S=c,A=d,R=f,N=m,z=y,q=_,V=x)):w>=E?(P=c,U=f,H=y,F=x,c>=0?(M=h,S=l,A=d,R=u,N=m,z=p,q=_,V=g):(M=l,S=h,A=u,R=d,N=p,z=m,q=g,V=_)):(P=h,U=d,H=m,F=_,h>=0?(M=l,S=c,A=u,R=f,N=p,z=y,q=g,V=x):(M=c,S=l,A=f,R=u,N=y,z=p,q=x,V=g)),P===0)return null;let I=M/P,B=S/P,K=1/P,lt=A-I*U,Y=R-B*U,W=N-I*H,ot=z-B*H,bt=q-I*F,Nt=V-B*F,At=bt*ot-Nt*W,rt=lt*Nt-Y*bt,Bt=W*Y-ot*lt;if(s){if(At<0||rt<0||Bt<0)return null}else if((At<0||rt<0||Bt<0)&&(At>0||rt>0||Bt>0))return null;let Pt=At+rt+Bt;if(Pt===0)return null;let St=K*(At*U+rt*H+Bt*F);return(Pt>0?St<0:St>0)?null:this.at(St/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dp=new ee,Ir=new or,Hl=new ui,Np=new C,kl=new C,Gl=new C,Vl=new C,Up=new C,Fp=new C,Op=new C,Wl=new Dt,Xl=new Dt,ql=new Dt,eu=new We,Yl=new We,Bp=new C,Zl=new C,yt=class extends Dn{constructor(t=new Fe,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Yl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(eu.fromBufferAttribute(o[c],e),a?Yl.addScaledVector(eu,u):Yl.addScaledVector(eu.sub(i),u))}i.add(Yl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Ir.copy(t.ray).recast(t.near),!(Hl.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Hl,Np)===null||Ir.origin.distanceToSquared(Np)>(t.far-t.near)**2))&&(Dp.copy(r).invert(),Ir.copy(t.ray).applyMatrix4(Dp),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ir)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,w=_;b<w;b+=3){let E=a.getX(b),M=a.getX(b+1),S=a.getX(b+2);s=$l(this,g,t,i,c,h,u,E,M,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);s=$l(this,o,t,i,c,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,w=_;b<w;b+=3){let E=b,M=b+1,S=b+2;s=$l(this,g,t,i,c,h,u,E,M,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,_=m+1,b=m+2;s=$l(this,o,t,i,c,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Q1(n,t,e,i,s,r,o,a){let l;if(t.side===oi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===dr,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zl);return c<e.near||c>e.far?null:{distance:c,point:Zl.clone(),object:n}}function $l(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,kl),n.getVertexAttribute("position",l,Gl),n.getVertexAttribute("position",c,Vl);let h=Q1(n,t,e,i,kl,Gl,Vl,Bp);if(h){let u=new C;wa.getBarycoord(Bp,kl,Gl,Vl,u),s&&(n.getVertexAttribute("uv",a,Wl),n.getVertexAttribute("uv",l,Xl),n.getVertexAttribute("uv",c,ql),h.uv=new Dt().addScaledVector(Wl,u.x).addScaledVector(Xl,u.y).addScaledVector(ql,u.z)),r&&(n.getVertexAttribute("uv1",a,Wl),n.getVertexAttribute("uv1",l,Xl),n.getVertexAttribute("uv1",c,ql),h.uv1=new Dt().addScaledVector(Wl,u.x).addScaledVector(Xl,u.y).addScaledVector(ql,u.z)),o&&(n.getVertexAttribute("normal",a,Up),n.getVertexAttribute("normal",l,Fp),n.getVertexAttribute("normal",c,Op),h.normal=new C().addScaledVector(Up,u.x).addScaledVector(Fp,u.y).addScaledVector(Op,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};wa.getNormal(kl,Gl,Vl,f.normal),h.face=f,h.barycoord=u}return h}var fa=new We,zp=new We,Hp=new We,kp=new We,ua=new We,Jl=new C,nu=new ui,Gp=new ee,iu=new or,Lo=class extends yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jl),this.boundingBox.expandByPoint(Jl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jl),this.boundingSphere.expandByPoint(Jl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nu.copy(this.boundingSphere),nu.applyMatrix4(s),t.ray.intersectsSphere(nu)!==!1&&(Gp.copy(s).invert(),iu.copy(t.ray).applyMatrix4(Gp),!(this.boundingBox!==null&&iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,iu)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ua),i.x=ua.x,i.y=ua.y,i.z=ua.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new We,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===U0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;zp.fromBufferAttribute(s.attributes.skinIndex,t),Hp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fa.copy(e),e.set(0,0,0,0)):(fa.set(e.x,e.y,e.z,1),e.set(0,0,0)),fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hp.getComponent(r);if(o!==0){let a=zp.getComponent(r);kp.copy(fa).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(kp,o)}}return e.isVector4&&(e.w=fa.w),e.applyMatrix4(this.bindMatrixInverse)}},Do=class extends Dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends ri{constructor(t=null,e=1,i=1,s,r,o,a,l,c=bn,h=bn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vp=new ee,tx=new ee,Ta=class n{constructor(t=[],e=[]){this.uuid=Wr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:tx;Vp.multiplyMatrices(a,e[r]),Vp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new is(e,t,t,ki,Kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Se("Skeleton: No bone found with UUID:",r),o=new Do),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},ar=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yo=new ee,Wp=new ee,Kl=[],Xp=new Ri,ex=new ee,da=new yt,pa=new ui,Xe=class extends yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yo),Xp.copy(t.boundingBox).applyMatrix4(yo),this.boundingBox.union(Xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yo),pa.copy(t.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yo),Wp.multiplyMatrices(i,yo),da.matrixWorld=Wp,da.raycast(t,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,e.push(l)}Kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,jc,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Lr=new ui,nx=new Dt(.5,.5),jl=new C,di=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],x=r[12],_=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-x).normalize(),s[1].setComponents(c+o,d+h,g+p,w+x).normalize(),s[2].setComponents(c+a,d+u,g+y,w+_).normalize(),s[3].setComponents(c-a,d-u,g-y,w-_).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,w-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-b).normalize(),e===Hi)s[5].setComponents(c+l,d+f,g+m,w+b).normalize();else if(e===wo)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){Lr.center.set(0,0,0);let e=nx.distanceTo(t.center);return Lr.radius=.7071067811865476+e,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jl.x=s.normal.x>0?t.max.x:t.min.x,jl.y=s.normal.y>0?t.max.y:t.min.y,jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new ee,Sc=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new di),i[s].setFromProjectionMatrix(qp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var No=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wc=new C,Tc=new C,Yp=new ee,ma=new or,Ql=new ui,su=new C,Zp=new C,Aa=class extends Dn{constructor(t=new Fe,e=new No){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wc.fromBufferAttribute(e,s-1),Tc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wc.distanceTo(Tc);t.setAttribute("lineDistance",new ve(i,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;Yp.copy(s).invert(),ma.copy(t.ray).applyMatrix4(Yp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=h.getX(y),x=h.getX(y+1),_=tc(this,t,ma,l,g,x,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=tc(this,t,ma,l,y,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=tc(this,t,ma,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=tc(this,t,ma,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(wc.fromBufferAttribute(a,s),Tc.fromBufferAttribute(a,r),e.distanceSqToSegment(wc,Tc,su,Zp)>i)return;su.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:Zp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ac=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$p=new ee,pu=new or,ec=new ui,nc=new C,Dr=class extends Dn{constructor(t=new Fe,e=new Ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,t.ray.intersectsSphere(ec)===!1)return;$p.copy(s).invert(),pu.copy(t.ray).applyMatrix4($p);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);nc.fromBufferAttribute(u,m),Jp(nc,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)nc.fromBufferAttribute(u,p),Jp(nc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jp(n,t,e,i,s,r,o){let a=pu.distanceSqToPoint(n);if(a<e){let l=new C;pu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ra=class extends ri{constructor(t=[],e=zs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends ri{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends ri{constructor(t,e,i=ss,s,r,o,a=bn,l=bn,c,h=ms,u=1){if(h!==ms&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends Fs{constructor(t,e=ss,i=zs,s,r,o=bn,a=bn,l,c=ms){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(y,m,g,x,_,b,w,E,M,S,P){let A=b/M,R=w/S,U=b/2,N=w/2,z=E/2,H=M+1,q=S+1,V=0,F=0,I=new C;for(let B=0;B<q;B++){let K=B*R-N;for(let lt=0;lt<H;lt++){let Y=lt*A-U;I[y]=Y*x,I[m]=K*_,I[g]=z,c.push(I.x,I.y,I.z),I[y]=0,I[m]=0,I[g]=E>0?1:-1,h.push(I.x,I.y,I.z),u.push(lt/M),u.push(1-B/S),V+=1}}for(let B=0;B<S;B++)for(let K=0;K<M;K++){let lt=f+K+H*B,Y=f+K+H*(B+1),W=f+(K+1)+H*(B+1),ot=f+(K+1)+H*B;l.push(lt,Y,ot),l.push(Y,W,ot),F+=6}a.addGroup(d,F,P),d+=F,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wn=class n extends Fe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,y=s+1,m=new C,g=new C;for(let x=0;x<=p;x++){let _=0,b=0,w=0,E=0;if(x<=i){let P=x/i,A=P*Math.PI/2;b=-h-t*Math.cos(A),w=t*Math.sin(A),E=-t*Math.cos(A),_=P*u}else if(x<=i+r){let P=(x-i)/r;b=-h+P*e,w=t,E=0,_=u+P*f}else{let P=(x-i-r)/i,A=P*Math.PI/2;b=h+t*Math.sin(A),w=t*Math.cos(A),E=t*Math.sin(A),_=u+f+P*u}let M=Math.max(0,Math.min(1,_/d)),S=0;x===0?S=-.5/s:x===p&&(S=.5/s);for(let P=0;P<=s;P++){let A=P/s,R=A*Math.PI*2,U=Math.sin(R),N=Math.cos(R);g.x=-w*N,g.y=b,g.z=w*U,a.push(g.x,g.y,g.z),m.set(-w*N,E,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,M)}if(x>0){let P=(x-1)*y;for(let A=0;A<s;A++){let R=P+A,U=P+A+1,N=x*y+A,z=x*y+A+1;o.push(R,U,N),o.push(U,z,N)}}}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jn=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kt=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function x(){let b=new C,w=new C,E=0,M=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,R=A*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,z=N*l+a,H=Math.sin(z),q=Math.cos(z);w.x=R*H,w.y=-A*i+m,w.z=R*q,u.push(w.x,w.y,w.z),b.set(H,M,q).normalize(),f.push(b.x,b.y,b.z),d.push(N,1-A),P.push(p++)}y.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=y[P][S],R=y[P+1][S],U=y[P+1][S+1],N=y[P][S+1];(t>0||P!==0)&&(h.push(A,R,N),E+=3),(e>0||P!==r-1)&&(h.push(R,U,N),E+=3)}c.addGroup(g,E,0),g+=E}function _(b){let w=p,E=new Dt,M=new C,S=0,P=b===!0?t:e,A=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let z=U/s*l+a,H=Math.cos(z),q=Math.sin(z);M.x=P*q,M.y=m*A,M.z=P*H,u.push(M.x,M.y,M.z),f.push(0,A,0),E.x=H*.5+.5,E.y=q*.5*A+.5,d.push(E.x,E.y),p++}for(let U=0;U<s;U++){let N=w+U,z=R+U;b===!0?h.push(z,z+1,N):h.push(z+1,z,N),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Me=class n extends Kt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uo=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new C,b=new C,w=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],b),d(e[E+2],w),l(_,b,w,x)}function l(x,_,b,w){let E=w+1,M=[];for(let S=0;S<=E;S++){M[S]=[];let P=x.clone().lerp(b,S/E),A=_.clone().lerp(b,S/E),R=E-S;for(let U=0;U<=R;U++)U===0&&S===E?M[S][U]=P:M[S][U]=P.clone().lerp(A,U/R)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let A=Math.floor(P/2);P%2===0?(f(M[S][A+1]),f(M[S+1][A]),f(M[S][A])):(f(M[S][A+1]),f(M[S+1][A+1]),f(M[S+1][A]))}}function c(x){let _=new C;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new C;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(b,1-w)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],b=o[x+2],w=o[x+4],E=Math.max(_,b,w),M=Math.min(_,b,w);E>.9&&M<.1&&(_<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){let x=new C,_=new C,b=new C,w=new C,E=new Dt,M=new Dt,S=new Dt;for(let P=0,A=0;P<r.length;P+=9,A+=6){x.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),E.set(o[A+0],o[A+1]),M.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(x).add(_).add(b).divideScalar(3);let R=m(w);y(E,A+0,x,R),y(M,A+2,_,R),y(S,A+4,b,R)}}function y(x,_,b,w){w<0&&x.x===1&&(o[_]=x.x-1),b.x===0&&b.z===0&&(o[_]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Os=class n extends Uo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,s=[],r=[],o=[],a=new C,l=new ee;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fo=class extends Pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends Fo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Kp=new C,jp=new C,ru=new Zu,ou=new Zu,au=new Zu,xs=class extends Pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jp.subVectors(s[0],s[1]).add(s[0]),c=jp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),ru.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),ou.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),au.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ou.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),au.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ru.calc(l),ou.calc(l),au.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ix(n,t){let e=1-n;return e*e*t}function sx(n,t){return 2*(1-n)*n*t}function rx(n,t){return n*n*t}function xa(n,t,e,i){return ix(n,t)+sx(n,e)+rx(n,i)}function ox(n,t){let e=1-n;return e*e*e*t}function ax(n,t){let e=1-n;return 3*e*e*n*t}function lx(n,t){return 3*(1-n)*n*n*t}function cx(n,t){return n*n*n*t}function ya(n,t,e,i,s){return ox(n,t)+ax(n,e)+lx(n,i)+cx(n,s)}var Ia=class extends Pi{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends Pi{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y),ya(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Pi{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Pi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Pi{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Pi{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y),xa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Qp(a,l.x,c.x,h.x,u.x),Qp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:xs,CubicBezierCurve:Ia,CubicBezierCurve3:Cc,EllipseCurve:Fo,LineCurve:La,LineCurve3:Pc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:Ua}),Lc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fa=class extends Lc{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new La(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Da(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ia(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ua(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Fo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hn=class extends Fa{constructor(t){super(t),this.uuid=Wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fa().fromJSON(s))}return this}};function hx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=K0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=mx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Oa(r,o,e,a,l,c,0),o}function K0(n,t,e,i,s){let r;if(s===Tx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=t0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=t0(o/i|0,n[o],n[o+1],r);return r&&Oo(r,r.next)&&(za(r),r=r.next),r}function Nr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oo(e,e.next)||_n(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Oa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_x(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?ux(n,i,s,r):fx(n)){t.push(l.i,n.i,c.i),za(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dx(Nr(n),t),Oa(n,t,e,i,s,r,2)):o===2&&px(n,t,e,i,s,r):Oa(Nr(n),t,e,i,s,r,1);break}}}function fx(n){let t=n.prev,e=n,i=n.next;if(_n(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ga(s,a,r,l,o,c,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ux(n,t,e,i){let s=n.prev,r=n,o=n.next;if(_n(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),g=mu(d,p,t,e,i),x=mu(y,m,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=g&&b&&b.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&ga(a,h,l,u,c,f,_.x,_.y)&&_n(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ga(a,h,l,u,c,f,b.x,b.y)&&_n(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&ga(a,h,l,u,c,f,_.x,_.y)&&_n(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ga(a,h,l,u,c,f,b.x,b.y)&&_n(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Oo(i,s)&&Q0(i,e,e.next,s)&&Ba(i,s)&&Ba(s,i)&&(t.push(i.i,e.i,s.i),za(e),za(e.next),e=n=s),e=e.next}while(e!==n);return Nr(e)}function px(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ex(o,a)){let l=tm(o,a);o=Nr(o,o.next),l=Nr(l,l.next),Oa(o,t,e,i,s,r,0),Oa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=K0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vx(c))}s.sort(gx);for(let r=0;r<s.length;r++)e=xx(s[r],e);return e}function gx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xx(n,t){let e=yx(n,t);if(!e)return t;let i=tm(e,n);return Nr(i,i.next),Nr(e,e.next)}function yx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Oo(n,e))return e;do{if(Oo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&j0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ba(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Mx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Mx(n,t){return _n(n.prev,n,t.prev)<0&&_n(t.next,n,n.next)<0}function _x(n,t,e,i){let s=n;do s.z===0&&(s.z=mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bx(s)}function bx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function vx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function j0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ga(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&j0(n,t,e,i,s,r,o,a)}function Ex(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sx(n,t)&&(Ba(n,t)&&Ba(t,n)&&wx(n,t)&&(_n(n.prev,n,t.prev)||_n(n,t.prev,t))||Oo(n,t)&&_n(n.prev,n,n.next)>0&&_n(t.prev,t,t.next)>0)}function _n(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oo(n,t){return n.x===t.x&&n.y===t.y}function Q0(n,t,e,i){let s=sc(_n(n,t,e)),r=sc(_n(n,t,i)),o=sc(_n(e,i,n)),a=sc(_n(e,i,t));return!!(s!==r&&o!==a||s===0&&ic(n,e,t)||r===0&&ic(n,i,t)||o===0&&ic(e,n,i)||a===0&&ic(e,t,i))}function ic(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sc(n){return n>0?1:n<0?-1:0}function Sx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Q0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ba(n,t){return _n(n.prev,n,n.next)<0?_n(n,t,n.next)>=0&&_n(n,n.prev,t)>=0:_n(n,t,n.prev)<0||_n(n,n.next,t)<0}function wx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function tm(n,t){let e=gu(n.i,n.x,n.y),i=gu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function t0(n,t,e,i){let s=gu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var xu=class{static triangulate(t,e,i=2){return hx(t,e,i)}},ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];e0(t),n0(i,t);let o=t.length;e.forEach(e0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,n0(i,e[l]);let a=xu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function e0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function n0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ii=class n extends Fe{constructor(t=new Hn([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ax,_,b=!1,w,E,M,S;if(g){_=g.getSpacedPoints(h),b=!0,f=!1;let st=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,st),E=new C,M=new C,S=new C}f||(m=0,d=0,p=0,y=0);let P=a.extractPoints(c),A=P.shape,R=P.holes;!ps.isClockWise(A)&&(A=A.reverse());for(let st=0,Tt=R.length;st<Tt;st++){let Z=R[st];ps.isClockWise(Z)&&(R[st]=Z.reverse())}function N(st){let Z=10000000000000001e-36,ht=st[0];for(let X=1;X<=st.length;X++){let J=X%st.length,et=st[J],at=et.x-ht.x,wt=et.y-ht.y,Rt=at*at+wt*wt,O=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(ht.x),Math.abs(ht.y)),xe=Z*O*O;if(Rt<=xe){st.splice(J,1),X--;continue}ht=et}}N(A),R.forEach(N);let z=R.length,H=A;for(let st=0;st<z;st++){let Tt=R[st];A=A.concat(Tt)}function q(st,Tt,Z){return Tt||Ae("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(Tt,Z)}let V=A.length;function F(st,Tt,Z){let ht,X,J,et=st.x-Tt.x,at=st.y-Tt.y,wt=Z.x-st.x,Rt=Z.y-st.y,O=et*et+at*at,xe=et*Rt-at*wt;if(Math.abs(xe)>Number.EPSILON){let fe=Math.sqrt(O),oe=Math.sqrt(wt*wt+Rt*Rt),Ct=Tt.x-at/fe,Be=Tt.y+et/fe,ae=Z.x-Rt/oe,de=Z.y+wt/oe,L=((ae-Ct)*Rt-(de-Be)*wt)/(et*Rt-at*wt);ht=Ct+et*L-st.x,X=Be+at*L-st.y;let T=ht*ht+X*X;if(T<=2)return new Dt(ht,X);J=Math.sqrt(T/2)}else{let fe=!1;et>Number.EPSILON?wt>Number.EPSILON&&(fe=!0):et<-Number.EPSILON?wt<-Number.EPSILON&&(fe=!0):Math.sign(at)===Math.sign(Rt)&&(fe=!0),fe?(ht=-at,X=et,J=Math.sqrt(O)):(ht=et,X=at,J=Math.sqrt(O/2))}return new Dt(ht/J,X/J)}let I=[];for(let st=0,Tt=H.length,Z=Tt-1,ht=st+1;st<Tt;st++,Z++,ht++)Z===Tt&&(Z=0),ht===Tt&&(ht=0),I[st]=F(H[st],H[Z],H[ht]);let B=[],K,lt=I.concat();for(let st=0,Tt=z;st<Tt;st++){let Z=R[st];K=[];for(let ht=0,X=Z.length,J=X-1,et=ht+1;ht<X;ht++,J++,et++)J===X&&(J=0),et===X&&(et=0),K[ht]=F(Z[ht],Z[J],Z[et]);B.push(K),lt=lt.concat(K)}let Y;if(m===0)Y=ps.triangulateShape(H,R);else{let st=[],Tt=[];for(let Z=0;Z<m;Z++){let ht=Z/m,X=d*Math.cos(ht*Math.PI/2),J=p*Math.sin(ht*Math.PI/2)+y;for(let et=0,at=H.length;et<at;et++){let wt=q(H[et],I[et],J);rt(wt.x,wt.y,-X),ht===0&&st.push(wt)}for(let et=0,at=z;et<at;et++){let wt=R[et];K=B[et];let Rt=[];for(let O=0,xe=wt.length;O<xe;O++){let fe=q(wt[O],K[O],J);rt(fe.x,fe.y,-X),ht===0&&Rt.push(fe)}ht===0&&Tt.push(Rt)}}Y=ps.triangulateShape(st,Tt)}let W=Y.length,ot=p+y;for(let st=0;st<V;st++){let Tt=f?q(A[st],lt[st],ot):A[st];b?(M.copy(w.normals[0]).multiplyScalar(Tt.x),E.copy(w.binormals[0]).multiplyScalar(Tt.y),S.copy(_[0]).add(M).add(E),rt(S.x,S.y,S.z)):rt(Tt.x,Tt.y,0)}for(let st=1;st<=h;st++)for(let Tt=0;Tt<V;Tt++){let Z=f?q(A[Tt],lt[Tt],ot):A[Tt];b?(M.copy(w.normals[st]).multiplyScalar(Z.x),E.copy(w.binormals[st]).multiplyScalar(Z.y),S.copy(_[st]).add(M).add(E),rt(S.x,S.y,S.z)):rt(Z.x,Z.y,u/h*st)}for(let st=m-1;st>=0;st--){let Tt=st/m,Z=d*Math.cos(Tt*Math.PI/2),ht=p*Math.sin(Tt*Math.PI/2)+y;for(let X=0,J=H.length;X<J;X++){let et=q(H[X],I[X],ht);rt(et.x,et.y,u+Z)}for(let X=0,J=R.length;X<J;X++){let et=R[X];K=B[X];for(let at=0,wt=et.length;at<wt;at++){let Rt=q(et[at],K[at],ht);b?rt(Rt.x,Rt.y+_[h-1].y,_[h-1].x+Z):rt(Rt.x,Rt.y,u+Z)}}}bt(),Nt();function bt(){let st=s.length/3;if(f){let Tt=0,Z=V*Tt;for(let ht=0;ht<W;ht++){let X=Y[ht];Bt(X[2]+Z,X[1]+Z,X[0]+Z)}Tt=h+m*2,Z=V*Tt;for(let ht=0;ht<W;ht++){let X=Y[ht];Bt(X[0]+Z,X[1]+Z,X[2]+Z)}}else{for(let Tt=0;Tt<W;Tt++){let Z=Y[Tt];Bt(Z[2],Z[1],Z[0])}for(let Tt=0;Tt<W;Tt++){let Z=Y[Tt];Bt(Z[0]+V*h,Z[1]+V*h,Z[2]+V*h)}}i.addGroup(st,s.length/3-st,0)}function Nt(){let st=s.length/3,Tt=0;At(H,Tt),Tt+=H.length;for(let Z=0,ht=R.length;Z<ht;Z++){let X=R[Z];At(X,Tt),Tt+=X.length}i.addGroup(st,s.length/3-st,1)}function At(st,Tt){let Z=st.length;for(;--Z>=0;){let ht=Z,X=Z-1;X<0&&(X=st.length-1);for(let J=0,et=h+m*2;J<et;J++){let at=V*J,wt=V*(J+1),Rt=Tt+ht+at,O=Tt+X+at,xe=Tt+X+wt,fe=Tt+ht+wt;Pt(Rt,O,xe,fe)}}}function rt(st,Tt,Z){l.push(st),l.push(Tt),l.push(Z)}function Bt(st,Tt,Z){St(st),St(Tt),St(Z);let ht=s.length/3,X=x.generateTopUV(i,s,ht-3,ht-2,ht-1);Lt(X[0]),Lt(X[1]),Lt(X[2])}function Pt(st,Tt,Z,ht){St(st),St(Tt),St(ht),St(Tt),St(Z),St(ht);let X=s.length/3,J=x.generateSideWallUV(i,s,X-6,X-3,X-2,X-1);Lt(J[0]),Lt(J[1]),Lt(J[3]),Lt(J[1]),Lt(J[2]),Lt(J[3])}function St(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Lt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Rx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ic[s.type]().fromJSON(s)),new n(i,t.options)}},Ax={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,o),new Dt(a,l),new Dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Dt(o,1-l),new Dt(c,1-u),new Dt(f,1-p),new Dt(y,1-g)]:[new Dt(a,1-l),new Dt(h,1-u),new Dt(d,1-p),new Dt(m,1-g)]}};function Rx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var lr=class n extends Uo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zn=class n extends Uo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},tn=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let _=0;_<c;_++){let b=_*u-r;p.push(b,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let _=x+c*g,b=x+c*(g+1),w=x+1+c*(g+1),E=x+1+c*g;d.push(_,b,E),d.push(b,w,E)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ur=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new C,p=new Dt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let x=g+m,_=x,b=x+i+1,w=x+i+2,E=x+1;a.push(_,b,E),a.push(b,w,E)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ha=class n extends Fe{constructor(t=new Hn([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];ps.isClockWise(x)===!0&&(p[m]=x.reverse())}let y=ps.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],_=x[0]+u,b=x[1]+u,w=x[2]+u;i.push(_,b,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Cx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var he=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,f=new C,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,b=o+_*a,w=t*Math.cos(b),E=Math.sqrt(t*t-w*w),M=0;g===0&&o===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(P+M,1-_),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let _=h[g][x+1],b=h[g][x],w=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(_,b,E),(g!==i-1||l<Math.PI)&&d.push(b,w,E)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $t=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(g,x,b),l.push(x,_,b)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Bs=class n extends Fe{constructor(t=new Na(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new Dt,h=new C,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function y(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){h=t.getPointAt(_/e,h);let b=o.normals[_],w=o.binormals[_];for(let E=0;E<=s;E++){let M=E/s*Math.PI*2,S=Math.sin(M),P=-Math.cos(M);l.x=P*b.x+S*w.x,l.y=P*b.y+S*w.y,l.z=P*b.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let b=1;b<=s;b++){let w=(s+1)*(_-1)+(b-1),E=(s+1)*_+(b-1),M=(s+1)*_+b,S=(s+1)*(_-1)+b;p.push(w,E,S),p.push(E,M,S)}}function x(){for(let _=0;_<=e;_++)for(let b=0;b<=s;b++)c.x=_/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ic[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(i0(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(i0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function jn(n){let t={};for(let e=0;e<n.length;e++){let i=Xr(n[e]);for(let s in i)t[s]=i[s]}return t}function i0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Px(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var em={clone:Xr,merge:jn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=Px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dc=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cr=class extends ns{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Li=class extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-i;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*i-e;break;case du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*y+.5*p,b=d*m-d*y;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+x*o[c+w]+_*o[l+w]+b*o[u+w];return r}},Fc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Oc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bc=class extends hr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=d*f+p*2,x=u[g],_=u[g+1],b=t*f+p*2,w=h[b],E=h[b+1],M=Nx(i,e,x,w,s);r[p]=nm(M,y,_,E,m)}return r}};function nm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Nx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=nm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rc(t.settings)&&(i.settings={inTangents:Mo(t.settings.inTangents,Array),outTangents:Mo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;rc(this.settings)&&(s0(this.settings.inTangents,t),s0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;rc(this.settings)&&(r0(this.settings.inTangents,t),r0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&L1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,rc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function s0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function r0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Mc;var fr=class extends Di{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Ma;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="color";var Hc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="number";var kc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},ka=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Di{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ma;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Gc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new Vc,Wc=class{constructor(t){this.manager=t!==void 0?t:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends Ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lu=new ee,o0=new C,a0=new C,Xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;o0.setFromMatrixPosition(t.matrixWorld),e.position.copy(o0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new C,ac=new Ge,fs=new C,Wa=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,ac,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(oc,ac,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new C,l0=new Dt,c0=new Dt,Bn=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Df*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,l0,c0),e.subVectors(c0,l0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Df*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xa=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yu=class extends Xc{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new yu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _o=-90,bo=1,Bo=class extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(_o,bo,t,e);s.layers=this.layers,this.add(s);let r=new Bn(_o,bo,t,e);r.layers=this.layers,this.add(r);let o=new Bn(_o,bo,t,e);o.layers=this.layers,this.add(o);let a=new Bn(_o,bo,t,e);a.layers=this.layers,this.add(a);let l=new Bn(_o,bo,t,e);l.layers=this.layers,this.add(l);let c=new Bn(_o,bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",Ux=new RegExp("["+Ju+"]","g"),Ku="[^"+Ju+"]",Fx="[^"+Ju.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Ku),Bx=/(WCOD+)?/.source.replace("WCOD",Fx),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),kx=new RegExp("^"+Ox+Bx+zx+Hx+"$"),Gx=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],Mu=class{constructor(t,e,i){let s=i||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},un=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(i)||lc.includes(e.objectIndex)||lc.includes(s)||lc.includes(r)){Ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Mu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YE=new Float32Array(1);var h0=new ee,Or=class{constructor(t,e,i=0,s=1/0){this.ray=new or(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return h0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h0),this}intersectObject(t,e=!0,i=[]){return _u(t,this,i,e),i.sort(f0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_u(t[s],this,i,e);return i.sort(f0),i}};function f0(n,t){return n.distance-t.distance}function _u(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],t,e,!0)}}var bu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ju(n,t,e,i){let s=Vx(i);switch(e){case Hu:return n*t;case jc:return n*t/s.components*s.byteLength;case Qc:return n*t/s.components*s.byteLength;case mr:return n*t*2/s.components*s.byteLength;case th:return n*t*2/s.components*s.byteLength;case ku:return n*t*3/s.components*s.byteLength;case ki:return n*t*4/s.components*s.byteLength;case eh:return n*t*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(n,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(n,8)*Math.max(t,8)/2;case oh:case ah:case ch:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lh:case tl:case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ch:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*8;case el:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vx(n){switch(n){case pi:case Fu:return{byteLength:1,components:1};case ko:case Ou:case rs:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case ss:case $c:case Kn:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sy=`#ifdef USE_AOMAP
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
#endif`,ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oy=`#ifdef USE_BATCHING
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
#endif`,ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fy=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,by=`#define PI 3.141592653589793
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
} // validated`,vy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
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
}`,zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vy=`#ifdef USE_ANISOTROPY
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
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zy=`PhysicalMaterial material;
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
#endif`,$y=`uniform sampler2D dfgLUT;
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
}`,Jy=`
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a2=`#if defined( USE_POINTS_UV )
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
#endif`,l2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f2=`#if defined( USE_MORPHCOLORS )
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
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d2=`#ifdef USE_MORPHTARGETS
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
#endif`,p2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_2=`#ifdef USE_NORMALMAP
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
#endif`,b2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F2=`float getShadowMask() {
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
}`,O2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B2=`#ifdef USE_SKINNING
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
#endif`,z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H2=`#ifdef USE_SKINNING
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
#endif`,k2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X2=`#ifdef USE_TRANSMISSION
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
#endif`,q2=`#ifdef USE_TRANSMISSION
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j2=`uniform sampler2D t2D;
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
}`,Q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`#include <common>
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
}`,sM=`#if DEPTH_PACKING == 3200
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
}`,rM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`uniform float scale;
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
}`,hM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,dM=`#define LAMBERT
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define MATCAP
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
}`,gM=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,yM=`#define NORMAL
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
}`,MM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,bM=`#define STANDARD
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
}`,vM=`#define STANDARD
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
}`,EM=`#define TOON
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
}`,SM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,RM=`uniform vec3 color;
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
}`,CM=`uniform float rotation;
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
}`,PM=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:jx,alphahash_pars_fragment:Qx,alphamap_fragment:ty,alphamap_pars_fragment:ey,alphatest_fragment:ny,alphatest_pars_fragment:iy,aomap_fragment:sy,aomap_pars_fragment:ry,batching_pars_vertex:oy,batching_vertex:ay,begin_vertex:ly,beginnormal_vertex:cy,bsdfs:hy,iridescence_fragment:fy,bumpmap_pars_fragment:uy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:py,clipping_planes_pars_vertex:my,clipping_planes_vertex:gy,color_fragment:xy,color_pars_fragment:yy,color_pars_vertex:My,color_vertex:_y,common:by,defaultnormal_vertex:vy,displacementmap_pars_vertex:Ey,displacementmap_vertex:Sy,emissivemap_fragment:wy,emissivemap_pars_fragment:Ty,colorspace_fragment:Ay,colorspace_pars_fragment:Ry,envmap_fragment:Cy,envmap_common_pars_fragment:Py,envmap_pars_fragment:Iy,envmap_pars_vertex:Ly,envmap_physical_pars_fragment:Vy,envmap_vertex:Dy,fog_vertex:Ny,fog_pars_vertex:Uy,fog_fragment:Fy,fog_pars_fragment:Oy,gradientmap_pars_fragment:By,lightmap_pars_fragment:zy,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:ky,lights_pars_begin:Gy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:qy,lights_phong_pars_fragment:Yy,lights_physical_fragment:Zy,lights_physical_pars_fragment:$y,lights_fragment_begin:Jy,lights_fragment_maps:Ky,lights_fragment_end:jy,lightprobes_pars_fragment:Qy,logdepthbuf_fragment:t2,logdepthbuf_pars_fragment:e2,logdepthbuf_pars_vertex:n2,logdepthbuf_vertex:i2,map_fragment:s2,map_pars_fragment:r2,map_particle_fragment:o2,map_particle_pars_fragment:a2,metalnessmap_fragment:l2,metalnessmap_pars_fragment:c2,morphinstance_vertex:h2,morphcolor_vertex:f2,morphnormal_vertex:u2,morphtarget_pars_vertex:d2,morphtarget_vertex:p2,normal_fragment_begin:m2,normal_fragment_maps:g2,normal_pars_fragment:x2,normal_pars_vertex:y2,normal_vertex:M2,normalmap_pars_fragment:_2,clearcoat_normal_fragment_begin:b2,clearcoat_normal_fragment_maps:v2,clearcoat_pars_fragment:E2,iridescence_pars_fragment:S2,opaque_fragment:w2,packing:T2,premultiplied_alpha_fragment:A2,project_vertex:R2,dithering_fragment:C2,dithering_pars_fragment:P2,roughnessmap_fragment:I2,roughnessmap_pars_fragment:L2,shadowmap_pars_fragment:D2,shadowmap_pars_vertex:N2,shadowmap_vertex:U2,shadowmask_pars_fragment:F2,skinbase_vertex:O2,skinning_pars_vertex:B2,skinning_vertex:z2,skinnormal_vertex:H2,specularmap_fragment:k2,specularmap_pars_fragment:G2,tonemapping_fragment:V2,tonemapping_pars_fragment:W2,transmission_fragment:X2,transmission_pars_fragment:q2,uv_pars_fragment:Y2,uv_pars_vertex:Z2,uv_vertex:$2,worldpos_vertex:J2,background_vert:K2,background_frag:j2,backgroundCube_vert:Q2,backgroundCube_frag:tM,cube_vert:eM,cube_frag:nM,depth_vert:iM,depth_frag:sM,distance_vert:rM,distance_frag:oM,equirect_vert:aM,equirect_frag:lM,linedashed_vert:cM,linedashed_frag:hM,meshbasic_vert:fM,meshbasic_frag:uM,meshlambert_vert:dM,meshlambert_frag:pM,meshmatcap_vert:mM,meshmatcap_frag:gM,meshnormal_vert:xM,meshnormal_frag:yM,meshphong_vert:MM,meshphong_frag:_M,meshphysical_vert:bM,meshphysical_frag:vM,meshtoon_vert:EM,meshtoon_frag:SM,points_vert:wM,points_frag:TM,shadow_vert:AM,shadow_frag:RM,sprite_vert:CM,sprite_frag:PM},rl=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:zr});r.uniforms.tEquirect.value=e;let o=new yt(s,r),a=e.minFilter;return e.minFilter===kr&&(e.minFilter=Rn),new Bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Uh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bo(1,10,null),this._boxMesh=new yt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zs||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(n,t,e){return new rl(n,{minFilter:kr,generateMipmaps:t,type:rs,colorSpace:_a,depthBuffer:e})}function Vo(n,t,e){return new Cn({name:n,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:oi,blending:zr,depthTest:!1,depthWrite:!1})}function sm(n){return Vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rm(n){return Vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var IM=256,om=256,LM=512,ed=class{constructor(t){this._cubeMapGenerator=new Uh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Lh(6/r),16),IM),a=Math.min(2*o,om),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Fh(o,!1,!1),i.texture.minFilter=Rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=DM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zs||t.mapping===pr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Lh(s),om),LM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function DM(){return Vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},bs={basic:{uniforms:jn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:jn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:jn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:jn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:jn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:jn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:jn([ne.points,ne.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:jn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:jn([ne.common,ne.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:jn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:jn([ne.sprite,ne.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:jn([ne.common,ne.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:jn([ne.lights,ne.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};bs.physical={uniforms:jn([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Dh={r:0,b:0,g:0},NM=new ee,Tm=new Ce;Tm.set(-1,0,0,0,1,0,0,0,1);function UM(n,t,e,i,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let M=E.mapping;(M===zs||M===pr||M===Za||M===$a)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(w):E=t.get(E)}return E}function m(w){let E=w.background,M=d.get(w);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},d.set(w,M));let S=w.backgroundBlurriness;if(M.texture!==E||M.version!==E.pmremVersion||M.blurriness!==S){let P=E.image;if(!(P&&(E.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new ed(n)),M.renderTarget=p.fromTexture(E,S,M.renderTarget),M.texture!==E&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),E.addEventListener("dispose",M.onTextureDispose),M.texture=E),M.version=E.pmremVersion,M.blurriness=S}return M.renderTarget.texture}function g(w){let E=!1,M=y(w);M===null?_(o,a):M&&M.isColor&&(_(M,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(w,E){let M=y(E);M&&M.isCubeTexture?(c===void 0&&(c=new yt(new xn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Xr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(NM.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tm),c.material.toneMapped=ke.getTransfer(M.colorSpace)!==je,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new yt(new tn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Xr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ke.getTransfer(M.colorSpace)!==je,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,E){w.getRGB(Dh,$u(n)),e.buffers.color.setClear(Dh.r,Dh.g,Dh.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:g,addToRenderList:x,dispose:b}}function FM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,U,N,z,H){let q=!1,V=u(R,z,N,U);r!==V&&(r=V,c(r.object)),q=d(R,z,N,H),q&&p(R,z,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(R,U,N,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,U,N,z){let H=z.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let V=R.isInstancedMesh===!0?R.id:0,F=q[V];F===void 0&&(F={},q[V]=F);let I=F[N.id];I===void 0&&(I={},F[N.id]=I);let B=I[H];return B===void 0&&(B=f(l()),I[H]=B),B}function f(R){let U=[],N=[],z=[];for(let H=0;H<e;H++)U[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:z,object:R,attributes:{},index:null}}function d(R,U,N,z){let H=r.attributes,q=U.attributes,V=0,F=N.getAttributes();for(let I in F)if(F[I].location>=0){let K=H[I],lt=q[I];if(lt===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(R,U,N,z){let H={},q=U.attributes,V=0,F=N.getAttributes();for(let I in F)if(F[I].location>=0){let K=q[I];K===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),H[I]=lt,V++}r.attributes=H,r.attributesNum=V,r.index=z}function y(){let R=r.newAttributes;for(let U=0,N=R.length;U<N;U++)R[U]=0}function m(R){g(R,0)}function g(R,U){let N=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;N[R]=1,z[R]===0&&(n.enableVertexAttribArray(R),z[R]=1),H[R]!==U&&(n.vertexAttribDivisor(R,U),H[R]=U)}function x(){let R=r.newAttributes,U=r.enabledAttributes;for(let N=0,z=U.length;N<z;N++)U[N]!==R[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function _(R,U,N,z,H,q,V){V===!0?n.vertexAttribIPointer(R,U,N,H,q):n.vertexAttribPointer(R,U,N,z,H,q)}function b(R,U,N,z){y();let H=z.attributes,q=N.getAttributes(),V=U.defaultAttributeValues;for(let F in q){let I=q[F];if(I.location>=0){let B=H[F];if(B===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){let K=B.normalized,lt=B.itemSize,Y=t.get(B);if(Y===void 0)continue;let W=Y.buffer,ot=Y.type,bt=Y.bytesPerElement,Nt=ot===n.INT||ot===n.UNSIGNED_INT||B.gpuType===$c;if(B.isInterleavedBufferAttribute){let At=B.data,rt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Bt=B.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Pt=0;Pt<I.locationSize;Pt++)g(I.location+Pt,At.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Pt=0;Pt<I.locationSize;Pt++)m(I.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Pt=0;Pt<I.locationSize;Pt++)_(I.location+Pt,lt/I.locationSize,ot,K,rt*bt,(Bt+lt/I.locationSize*Pt)*bt,Nt)}else{if(B.isInstancedBufferAttribute){for(let At=0;At<I.locationSize;At++)g(I.location+At,B.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let At=0;At<I.locationSize;At++)m(I.location+At);n.bindBuffer(n.ARRAY_BUFFER,W);for(let At=0;At<I.locationSize;At++)_(I.location+At,lt/I.locationSize,ot,K,lt*bt,lt/I.locationSize*At*bt,Nt)}}else if(V!==void 0){let K=V[F];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(I.location,K);break;case 3:n.vertexAttrib3fv(I.location,K);break;case 4:n.vertexAttrib4fv(I.location,K);break;default:n.vertexAttrib1fv(I.location,K)}}}}x()}function w(){P();for(let R in i){let U=i[R];for(let N in U){let z=U[N];for(let H in z){let q=z[H];for(let V in q)h(q[V].object),delete q[V];delete z[H]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let U=i[R.id];for(let N in U){let z=U[N];for(let H in z){let q=z[H];for(let V in q)h(q[V].object),delete q[V];delete z[H]}}delete i[R.id]}function M(R){for(let U in i){let N=i[U];for(let z in N){let H=N[z];if(H[R.id]===void 0)continue;let q=H[R.id];for(let V in q)h(q[V].object),delete q[V];delete H[R.id]}}}function S(R){for(let U in i){let N=i[U],z=R.isInstancedMesh===!0?R.id:0,H=N[z];if(H!==void 0){for(let q in H){let V=H[q];for(let F in V)h(V[F].object),delete V[F];delete H[q]}delete N[z],Object.keys(N).length===0&&delete i[U]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function OM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function BM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ki&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let S=M===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==pi&&M!==Kn&&!S&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:E}}function zM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,b=g.clippingState||null;l.value=b,b=h(p,f,_,d);for(let w=0;w!==_;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==y;++_,b+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var am=256,HM=3,kM=20,Am=256,Rm=16,GM=3,VM=new C,WM=new Gt,Oh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=VM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(WM));let m=new Bo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(am,Lh(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===pr?this._setSize(t.image.length===0?am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fh(t,!1,!1),i=Math.log2(t)-HM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=XM(),this._integrationMaterial=qM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-GM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Am*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=YM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function XM(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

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
	`)}function qM(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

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
	`)}function YM(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kM}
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
	`)}function ZM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Za||d===$a)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new rl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Za||d===$a,y=d===zs||d===pr;if(p||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Za?f.mapping=zs:d===$a&&(f.mapping=pr),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function $M(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ds("WebGLRenderer: "+i+" extension not supported."),s}}}function JM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.count:m.count-1,_=m.count>=65535?Io:Po,b=new _(Math.ceil(x/3)*6,1),w=b.array;if(y!==null){let M=y.array;g=y.version;for(let S=0,P=0;S<x;S+=3){let A=M[S+0],R=M[S+1],U=M[S+2];w[P++]=A,w[P++]=R,w[P++]=R,w[P++]=U,w[P++]=U,w[P++]=A}}else{g=m.version;for(let M=0,S=0;M<x;M+=3){let P=M+0,A=M+1,R=M+2;w[S++]=P,w[S++]=A,w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=P}}b.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,b)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function KM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function QM(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*w*4*u),M=new Ea(E,b,w,u);M.type=Kn,M.needsUpdate=!0;let S=_*4;for(let A=0;A<u;A++){let R=m[A],U=g[A],N=x[A],z=b*w*4*A;for(let H=0;H<R.count;H++){let q=H*S;d===!0&&(s.fromBufferAttribute(R,H),E[z+q+0]=s.x,E[z+q+1]=s.y,E[z+q+2]=s.z,E[z+q+3]=0),p===!0&&(s.fromBufferAttribute(U,H),E[z+q+4]=s.x,E[z+q+5]=s.y,E[z+q+6]=s.z,E[z+q+7]=0),y===!0&&(s.fromBufferAttribute(N,H),E[z+q+8]=s.x,E[z+q+9]=s.y,E[z+q+10]=s.z,E[z+q+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new Dt(b,w)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function t_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var e_={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function n_(n,t,e,i,s,r){let o=new Ai(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Fe;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(h,u),d=new Xa(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,x=null,_=[],b=!1,w=performance.now();this.setSize=function(E,M){o.setSize(E,M),a!==null&&a.setSize(E,M),l!==null&&l.setSize(E,M);for(let S=0;S<_.length;S++){let P=_[S];P.setSize&&P.setSize(E,M)}},this.setEffects=function(E){_=E,b=_.length>0&&_[0].isRenderPass===!0;let M=o.width,S=o.height;_.length>0&&a===null&&(a=new Ai(M,S,{type:rs,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(M,S,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Fs(M,S),r===!0&&(c.format=Ms,c.type=Gr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<_.length;A++){let R=_[A];R.setSize&&R.setSize(M,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,M){if(m||E.toneMapping===ys&&_.length===0)return!1;if(x=M,M!==null){let S=M.width,P=M.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=ys,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,m=!0;let M=performance.now(),S=(M-w)/1e3;w=M;let P=o,A=a;for(let R=0;R<_.length;R++){let U=_[R];U.enabled!==!1&&(U.render(E,A,P,S),U.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,u.defines={},ke.getTransfer(p)===je&&(u.defines.SRGB_TRANSFER="");let R=e_[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,E.setRenderTarget(x),E.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cm=new ri,Pm=new Fs(1,1),Im=new Ca(1),Lm=new Ea,Dm=new Ec,Nm=new Ra,lm=[],cm=[],hm=new Float32Array(16),fm=new Float32Array(9),um=new Float32Array(4);function Wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zh(n,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;n.uniform2fv(this.addr,t),Un(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;n.uniform3fv(this.addr,t),Un(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;n.uniform4fv(this.addr,t),Un(e,t)}}function a_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,i))return;um.set(i),n.uniformMatrix2fv(this.addr,!1,um),Un(e,i)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,i))return;fm.set(i),n.uniformMatrix3fv(this.addr,!1,fm),Un(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,i))return;hm.set(i),n.uniformMatrix4fv(this.addr,!1,hm),Un(e,i)}}function h_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;n.uniform2iv(this.addr,t),Un(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;n.uniform3iv(this.addr,t),Un(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;n.uniform4iv(this.addr,t),Un(e,t)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;n.uniform2uiv(this.addr,t),Un(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;n.uniform3uiv(this.addr,t),Un(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;n.uniform4uiv(this.addr,t),Un(e,t)}}function Hh(n){return n.version===0&&(n.compareFunction=Wu,n.needsUpdate=!0),n}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hh(Pm):r=Cm,e.setTexture2D(t||r,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Dm,s)}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hh(Im):r=Nm,e.setTextureCube(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lm,s)}function v_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return f_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return b_}}function E_(n,t){n.uniform1fv(this.addr,t)}function S_(n,t){let e=Wo(t,this.size,2);n.uniform2fv(this.addr,e)}function w_(n,t){let e=Wo(t,this.size,3);n.uniform3fv(this.addr,e)}function T_(n,t){let e=Wo(t,this.size,4);n.uniform4fv(this.addr,e)}function A_(n,t){let e=Wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R_(n,t){let e=Wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function C_(n,t){let e=Wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function P_(n,t){n.uniform1iv(this.addr,t)}function I_(n,t){n.uniform2iv(this.addr,t)}function L_(n,t){n.uniform3iv(this.addr,t)}function D_(n,t){n.uniform4iv(this.addr,t)}function N_(n,t){n.uniform1uiv(this.addr,t)}function U_(n,t){n.uniform2uiv(this.addr,t)}function F_(n,t){n.uniform3uiv(this.addr,t)}function O_(n,t){n.uniform4uiv(this.addr,t)}function B_(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Un(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hh(Pm):o=Cm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function z_(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Un(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dm,r[o])}function H_(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Un(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Hh(Im):o=Nm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function k_(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);Nn(i,r)||(n.uniform1iv(this.addr,r),Un(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function G_(n){switch(n){case 5126:return E_;case 35664:return S_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return k_}}var nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G_(e.type)}},sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function dm(n,t){n.seq.push(t),n.map[t.id]=t}function V_(n,t,e){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dm(e,c===void 0?new nd(a,n,t):new id(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new sd(a),dm(e,u)),e=u}}}var Go=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);V_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function pm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var W_=37297,X_=0;function q_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var mm=new Ce;function Y_(n){ke._getMatrix(mm,ke.workingColorSpace,n);let t=`mat3( ${mm.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case ba:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q_(n.getShaderSource(t),a)}else return r}function Z_(n,t){let e=Y_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $_={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};function J_(n,t){let e=$_[t];return e===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new C;function K_(){ke.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function Q_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sl(n){return n!==""}function xm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ym(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(n){return n.replace(eb,nb)}function nb(n,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rd(e)}var ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(n){return n.replace(ib,sb)}function sb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _m(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var rb={[Br]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function ob(n){return rb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ab={[pr]:"ENVMAP_MODE_REFRACTION"};function lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cb={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[N0]:"ENVMAP_BLENDING_ADD"};function hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cb[n.combine]||"ENVMAP_BLENDING_NONE"}function fb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ob(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lb(e),u=hb(e),f=j_(e),d=Q_(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(y=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?Oe.tonemapping_pars_fragment:"",e.toneMapping!==ys?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),o=rd(o),o=xm(o,e),o=ym(o,e),a=rd(a),a=xm(a,e),a=ym(a,e),o=Mm(o),a=Mm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+o,_=g+m+a,b=pm(s,s.VERTEX_SHADER,x),w=pm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,b),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",z=R.trim(),H=U.trim(),q=N.trim(),V=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,w);else{let I=gm(s,b,"vertex"),B=gm(s,w,"fragment");Ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+I+`
`+B)}else z!==""?Se("WebGLProgram: Program Info Log:",z):(H===""||q==="")&&(F=!1);F&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(w),M=new Go(s,p),S=tb(s,p)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,W_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var ub=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ad(t),e.set(t,i)),i}},ad=class{constructor(t){this.id=ub++,this.code=t,this.usedTimes=0}};function db(n){return n===mr||n===tl||n===el}function pb(n,t,e,i,s,r){let o=new Ro,a=new od,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,P,A,R,U){let N=A.fog,z=R.geometry,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||H,q),F=f[M.type],I=i.precision;M.precision!==null&&(I=i.getMaxPrecision(M.precision),I!==M.precision&&Se("WebGLProgram.getParameters:",M.precision,"not supported, using",I,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=B!==void 0?B.length:0,lt=0;z.morphAttributes.position!==void 0&&(lt=1),z.morphAttributes.normal!==void 0&&(lt=2),z.morphAttributes.color!==void 0&&(lt=3);let Y,W,ot,bt;if(F){let te=bs[F];Y=te.vertexShader,W=te.fragmentShader}else{Y=M.vertexShader,W=M.fragmentShader;let te=a.getVertexShaderStage(M),Ne=a.getFragmentShaderStage(M);a.update(M,te,Ne),ot=te.id,bt=Ne.id}let Nt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),rt=R.isInstancedMesh===!0,Bt=R.isBatchedMesh===!0,Pt=!!M.map,St=!!M.matcap,Lt=!!V,st=Lt&&V.isPMREMTexture===!0,Tt=!!M.aoMap,Z=!!M.lightMap,ht=!!M.bumpMap&&M.wireframe===!1,X=!!M.normalMap,J=!!M.displacementMap,et=!!M.emissiveMap,at=!!M.metalnessMap,wt=!!M.roughnessMap,Rt=M.anisotropy>0,O=M.clearcoat>0,xe=M.diffuseRoughness>0,fe=M.dispersion>0,oe=M.retroreflectivity>0,Ct=M.iridescence>0,Be=M.sheen>0,ae=M.transmission>0,de=Rt&&!!M.anisotropyMap,L=O&&!!M.clearcoatMap,T=O&&!!M.clearcoatNormalMap,Q=O&&!!M.clearcoatRoughnessMap,It=xe&&!!M.diffuseRoughnessMap,vt=Ct&&!!M.iridescenceMap,Vt=Ct&&!!M.iridescenceThicknessMap,qt=Be&&!!M.sheenColorMap,mt=Be&&!!M.sheenRoughnessMap,gt=!!M.specularMap,Wt=!!M.specularColorMap,le=!!M.specularIntensityMap,G=ae&&!!M.transmissionMap,pt=ae&&!!M.thicknessMap,Ut=!!M.gradientMap,kt=!!M.alphaMap,Zt=M.alphaTest>0,Qt=!!M.alphaHash,Te=!!M.extensions,Ft=ys;M.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Le=st?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,pe={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:Y,fragmentShader:W,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:I,batching:Bt,batchingColor:Bt&&R._colorsTexture!==null,instancing:rt,instancingColor:rt&&R.instanceColor!==null,instancingMorph:rt&&R.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Pt,matcap:St,envMap:Lt,envMapMode:Lt&&V.mapping,envMapPMREM:st,envMapMaxLod:st?Le.length-1:null,envMapSize:st?Le[0].width:null,aoMap:Tt,lightMap:Z,bumpMap:ht,normalMap:X,displacementMap:J,emissiveMap:et,normalMapObjectSpace:X&&M.normalMapType===B0,normalMapTangentSpace:X&&M.normalMapType===nl,packedNormalMap:X&&M.normalMapType===nl&&db(M.normalMap.format),metalnessMap:at,roughnessMap:wt,anisotropy:Rt,anisotropyMap:de,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:xe,diffuseRoughnessMap:It,dispersion:fe,retroreflection:oe,iridescence:Ct,iridescenceMap:vt,iridescenceThicknessMap:Vt,sheen:Be,sheenColorMap:qt,sheenRoughnessMap:mt,specularMap:gt,specularColorMap:Wt,specularIntensityMap:le,transmission:ae,transmissionMap:G,thicknessMap:pt,gradientMap:Ut,opaque:M.transparent===!1&&M.blending===Ho&&M.alphaToCoverage===!1,alphaMap:kt,alphaTest:Zt,alphaHash:Qt,combine:M.combine,mapUv:Pt&&d(M.map.channel),aoMapUv:Tt&&d(M.aoMap.channel),lightMapUv:Z&&d(M.lightMap.channel),bumpMapUv:ht&&d(M.bumpMap.channel),normalMapUv:X&&d(M.normalMap.channel),displacementMapUv:J&&d(M.displacementMap.channel),emissiveMapUv:et&&d(M.emissiveMap.channel),metalnessMapUv:at&&d(M.metalnessMap.channel),roughnessMapUv:wt&&d(M.roughnessMap.channel),anisotropyMapUv:de&&d(M.anisotropyMap.channel),clearcoatMapUv:L&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&d(M.sheenRoughnessMap.channel),specularMapUv:gt&&d(M.specularMap.channel),specularColorMapUv:Wt&&d(M.specularColorMap.channel),specularIntensityMapUv:le&&d(M.specularIntensityMap.channel),transmissionMapUv:G&&d(M.transmissionMap.channel),thicknessMapUv:pt&&d(M.thicknessMap.channel),alphaMapUv:kt&&d(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(X||Rt),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!z.attributes.uv&&(Pt||kt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&X===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&ke.getTransfer(M.map.colorSpace)===je,decodeVideoTextureEmissive:et&&M.emissiveMap.isVideoTexture===!0&&ke.getTransfer(M.emissiveMap.colorSpace)===je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===oi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Te&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&M.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function y(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(m(S,M),g(S,M)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){let S=f[M.type],P;if(S){let A=bs[S];P=em.clone(A.uniforms)}else P=M.uniforms;return P}function _(M,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new fb(n,S,M,s),c.push(P),h.set(S,P)),P}function b(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:E}}function mb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,g){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,p,y,m,g,x){x.reversedDepth===!0&&(m=-m);let _=a(f,d,p,y,m,g);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(f,d,p,y,m,g){let x=a(f,d,p,y,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||gb),i.length>1&&i.sort(d||bm),s.length>1&&s.sort(d||bm)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function xb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vm,n.set(i,[o])):s>=r.length?(o=new vm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Gt};break;case"SpotLight":e={position:new C,direction:new C,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function Mb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _b=0;function bb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vb(n){let t=new yb,e=Mb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0,d=0,p=0,y=0,m=0,g=0,x=0,_=0,b=0,w=0,E=0,M=0,S=0,P=0;c.sort(bb);for(let R=0,U=c.length;R<U;R++){let N=c[R],z=N.color,H=N.intensity,q=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===mr?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(N.isSunLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[p]=B,i.sunShadowMap[p]=V;let K=I.getViewportCount();for(let lt=0;lt<K;lt++)i.sunShadowMatrix[y+lt]=I.getMatrix(lt),i.sunShadowCascade[y+lt]=I._cascadeData[lt];y+=K,p++}i.sun[d]=F,d++}else if(N.isDirectionalLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=F,m++}else if(N.isSpotLight){let F=t.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(z).multiplyScalar(H),F.distance=q,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[x]=F;let I=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,I.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[x]=I.matrix,N.castShadow){let B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=V,M++}x++}else if(N.isRectAreaLight){let F=t.get(N);F.color.copy(z).multiplyScalar(H),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=F,_++}else if(N.isPointLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,B.shadowCameraNear=I.camera.near,B.shadowCameraFar=I.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=N.shadow.matrix,E++}i.point[g]=F,g++}else if(N.isHemisphereLight){let F=t.get(N);F.skyColor.copy(N.color).multiplyScalar(H),F.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[b]=F,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==M||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=M,A.numSpotMaps=S,i.version=_b++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let b=c[x];if(b.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Em(n){let t=new vb(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Eb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Em(n),t.set(s,[a])):r>=o.length?(a=new Em(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`,Tb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ab=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Sm=new ee,il=new C,td=new C;function Rb(n,t,e){let i=new di,s=new Dt,r=new Dt,o=new We,a=new Fr,l=new Nc,c={},h=e.maxTextureSize,u={[dr]:oi,[oi]:dr,[sn]:sn},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Sb,fragmentShader:wb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(E,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===p0&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(zr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=E.length;z<H;z++){let q=E[z],V=q.shadow;if(V===void 0){Se("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let F=V.getFrameExtents();s.multiply(F),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,V.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=I,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===zo){if(q.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ai(s.x,s.y,{format:mr,type:rs,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Fs(s.x,s.y,Kn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=ms,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn}else q.isPointLight?(V.map=new rl(s.x),V.map.depthTexture=new Ca(s.x,ss)):(V.map=new Ai(s.x,s.y),V.map.depthTexture=new Fs(s.x,s.y,ss)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=ms,this.type===Br?(V.map.depthTexture.compareFunction=I?Vu:Gu,V.map.depthTexture.minFilter=Rn,V.map.depthTexture.magFilter=Rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,S);let K=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let lt=0;lt<B;lt++){let Y=V.getCamera(lt);if(q.isPointLight){let W=V.camera,ot=V.matrix,bt=q.distance||W.far;bt!==W.far&&(W.far=bt,W.updateProjectionMatrix()),il.setFromMatrixPosition(q.matrixWorld),W.position.copy(il),td.copy(W.position),td.add(Tb[lt]),W.up.copy(Ab[lt]),W.lookAt(td),W.updateMatrixWorld(),ot.makeTranslation(-il.x,-il.y,-il.z),Sm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sm,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(V.map),n.clear());let W=V.getViewport(lt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(o)}i=V.getFrustum(lt),b(M,S,Y,q,K,this.type)}V.isPointLightShadow!==!0&&this.type===zo&&x(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,A,R)};function x(E,M){let S=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ai(s.x,s.y,{format:mr,type:rs}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,S,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,S,d,y,null)}function _(E,M,S,P){let A=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=A.uuid,N=M.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let H=z[N];H===void 0&&(H=A.clone(),z[N]=H,M.addEventListener("dispose",w)),A=H}if(A.visible=M.visible,A.wireframe=M.wireframe,P===zo?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:u[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=S}return A}function b(E,M,S,P,A,R){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===zo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let z=t.update(E),H=E.material;if(Array.isArray(H)){let q=z.groups;for(let V=0,F=q.length;V<F;V++){let I=q[V],B=H[I.materialIndex];if(B&&B.visible){let K=_(E,B,P,R);E.onBeforeShadow(n,E,M,S,z,K,I),n.renderBufferDirect(S,null,z,K,E,I),E.onAfterShadow(n,E,M,S,z,K,I)}}}else if(H.visible){let q=_(E,H,P,R);E.onBeforeShadow(n,E,M,S,z,q,null),n.renderBufferDirect(S,null,z,q,E,null),E.onAfterShadow(n,E,M,S,z,q,null)}}let N=E.children;for(let z=0,H=N.length;z<H;z++)b(N[z],M,S,P,A,R)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Cb(n,t){function e(){let G=!1,pt=new We,Ut=null,kt=new We(0,0,0,0);return{setMask:function(Zt){Ut!==Zt&&!G&&(n.colorMask(Zt,Zt,Zt,Zt),Ut=Zt)},setLocked:function(Zt){G=Zt},setClear:function(Zt,Qt,Te,Ft,Le){Le===!0&&(Zt*=Ft,Qt*=Ft,Te*=Ft),pt.set(Zt,Qt,Te,Ft),kt.equals(pt)===!1&&(n.clearColor(Zt,Qt,Te,Ft),kt.copy(pt))},reset:function(){G=!1,Ut=null,kt.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,Ut=null,kt=null,Zt=null;return{setReversed:function(Qt){if(pt!==Qt){let Te=t.get("EXT_clip_control");Qt?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),pt=Qt;let Ft=Zt;Zt=null,this.setClear(Ft)}},getReversed:function(){return pt},setTest:function(Qt){Qt?At(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Qt){Ut!==Qt&&!G&&(n.depthMask(Qt),Ut=Qt)},setFunc:function(Qt){if(pt&&(Qt=$0[Qt]),kt!==Qt){switch(Qt){case fc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case Eo:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=Qt}},setLocked:function(Qt){G=Qt},setClear:function(Qt){Zt!==Qt&&(Zt=Qt,pt&&(Qt=1-Qt),n.clearDepth(Qt))},reset:function(){G=!1,Ut=null,kt=null,Zt=null,pt=!1}}}function s(){let G=!1,pt=null,Ut=null,kt=null,Zt=null,Qt=null,Te=null,Ft=null,Le=null;return{setTest:function(pe){G||(pe?At(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(pe){pt!==pe&&!G&&(n.stencilMask(pe),pt=pe)},setFunc:function(pe,te,Ne){(Ut!==pe||kt!==te||Zt!==Ne)&&(n.stencilFunc(pe,te,Ne),Ut=pe,kt=te,Zt=Ne)},setOp:function(pe,te,Ne){(Qt!==pe||Te!==te||Ft!==Ne)&&(n.stencilOp(pe,te,Ne),Qt=pe,Te=te,Ft=Ne)},setLocked:function(pe){G=pe},setClear:function(pe){Le!==pe&&(n.clearStencil(pe),Le=pe)},reset:function(){G=!1,pt=null,Ut=null,kt=null,Zt=null,Qt=null,Te=null,Ft=null,Le=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,_=null,b=null,w=null,E=null,M=null,S=new Gt(0,0,0),P=0,A=!1,R=null,U=null,N=null,z=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,F=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),V=F>=1):I.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),V=F>=2);let B=null,K={},lt=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),W=new We().fromArray(lt),ot=new We().fromArray(Y);function bt(G,pt,Ut,kt){let Zt=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(G,Qt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<Ut;Te++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,Zt):n.texImage2D(pt+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Zt);return Qt}let Nt={};Nt[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(n.DEPTH_TEST),o.setFunc(Eo),X(!1),J(vu),At(n.CULL_FACE),Z(zr);function At(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function rt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Bt(G,pt){return G===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===pt&&f[n.READ_FRAMEBUFFER]===pt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,pt),f[n.DRAW_FRAMEBUFFER]=pt,f[n.READ_FRAMEBUFFER]=pt,!0):f[G]===pt?!1:(n.bindFramebuffer(G,pt),f[G]=pt,!0)}function Pt(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),f[G]||null}function St(G,pt){let Ut=p,kt=!1;if(G){Ut=d.get(pt),Ut===void 0&&(Ut=[],d.set(pt,Ut));let Zt=G.textures;if(Ut.length!==Zt.length||Ut[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,Te=Zt.length;Qt<Te;Qt++)Ut[Qt]=n.COLOR_ATTACHMENT0+Qt;Ut.length=Zt.length,kt=!0}}else Ut[0]!==n.BACK&&(Ut[0]=n.BACK,kt=!0);kt&&n.drawBuffers(Ut)}function Lt(G){return y!==G?(n.useProgram(G),y=G,!0):!1}let st={[Hr]:n.FUNC_ADD,[g0]:n.FUNC_SUBTRACT,[x0]:n.FUNC_REVERSE_SUBTRACT};st[y0]=n.MIN,st[M0]=n.MAX;let Tt={[_0]:n.ZERO,[b0]:n.ONE,[v0]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[R0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[E0]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[A0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[L0]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(G,pt,Ut,kt,Zt,Qt,Te,Ft,Le,pe){if(G===zr){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(At(n.BLEND),m=!0),G!==m0){if(G!==g||pe!==A){if((x!==Hr||w!==Hr)&&(n.blendEquation(n.FUNC_ADD),x=Hr,w=Hr),pe)switch(G){case Ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ae("WebGLState: Invalid blending: ",G);break}else switch(G){case Ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",G);break}_=null,b=null,E=null,M=null,S.set(0,0,0),P=0,g=G,A=pe}return}Zt=Zt||pt,Qt=Qt||Ut,Te=Te||kt,(pt!==x||Zt!==w)&&(n.blendEquationSeparate(st[pt],st[Zt]),x=pt,w=Zt),(Ut!==_||kt!==b||Qt!==E||Te!==M)&&(n.blendFuncSeparate(Tt[Ut],Tt[kt],Tt[Qt],Tt[Te]),_=Ut,b=kt,E=Qt,M=Te),(Ft.equals(S)===!1||Le!==P)&&(n.blendColor(Ft.r,Ft.g,Ft.b,Le),S.copy(Ft),P=Le),g=G,A=!1}function ht(G,pt){G.side===sn?rt(n.CULL_FACE):At(n.CULL_FACE);let Ut=G.side===oi;pt&&(Ut=!Ut),X(Ut),G.blending===Ho&&G.transparent===!1?Z(zr):Z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let kt=G.stencilWrite;a.setTest(kt),kt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),at(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(G){R!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),R=G)}function J(G){G!==u0?(At(n.CULL_FACE),G!==U&&(G===vu?n.cullFace(n.BACK):G===d0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),U=G}function et(G){G!==N&&(V&&n.lineWidth(G),N=G)}function at(G,pt,Ut){G?(At(n.POLYGON_OFFSET_FILL),(z!==pt||H!==Ut)&&(z=pt,H=Ut,o.getReversed()&&(pt=-pt,Ut=-Ut),n.polygonOffset(pt,Ut))):rt(n.POLYGON_OFFSET_FILL)}function wt(G){G?At(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function Rt(G){G===void 0&&(G=n.TEXTURE0+q-1),B!==G&&(n.activeTexture(G),B=G)}function O(G,pt,Ut){Ut===void 0&&(B===null?Ut=n.TEXTURE0+q-1:Ut=B);let kt=K[Ut];kt===void 0&&(kt={type:void 0,texture:void 0},K[Ut]=kt),(kt.type!==G||kt.texture!==pt)&&(B!==Ut&&(n.activeTexture(Ut),B=Ut),n.bindTexture(G,pt||Nt[G]),kt.type=G,kt.texture=pt)}function xe(){let G=K[B];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(G){Ae("WebGLState:",G)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(G){Ae("WebGLState:",G)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(G){Ae("WebGLState:",G)}}function Be(){try{n.texSubImage3D(...arguments)}catch(G){Ae("WebGLState:",G)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Ae("WebGLState:",G)}}function de(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Ae("WebGLState:",G)}}function L(){try{n.texStorage2D(...arguments)}catch(G){Ae("WebGLState:",G)}}function T(){try{n.texStorage3D(...arguments)}catch(G){Ae("WebGLState:",G)}}function Q(){try{n.texImage2D(...arguments)}catch(G){Ae("WebGLState:",G)}}function It(){try{n.texImage3D(...arguments)}catch(G){Ae("WebGLState:",G)}}function vt(G){return u[G]!==void 0?u[G]:n.getParameter(G)}function Vt(G,pt){u[G]!==pt&&(n.pixelStorei(G,pt),u[G]=pt)}function qt(G){W.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function mt(G){ot.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function gt(G,pt){let Ut=c.get(pt);Ut===void 0&&(Ut=new WeakMap,c.set(pt,Ut));let kt=Ut.get(G);kt===void 0&&(kt=n.getUniformBlockIndex(pt,G.name),n.uniformBlockBinding(pt,kt,kt),Ut.set(G,kt))}function Wt(G,pt,Ut){let Zt=c.get(pt).get(G);l[Zt]!==Ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,Zt,Ut),l[Zt]=Ut)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,K={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,_=null,b=null,w=null,E=null,M=null,S=new Gt(0,0,0),P=0,A=!1,R=null,U=null,N=null,z=null,H=null,W.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:rt,bindFramebuffer:Bt,getBoundFramebuffer:Pt,drawBuffers:St,useProgram:Lt,setBlending:Z,setMaterial:ht,setFlipSided:X,setCullFace:J,setLineWidth:et,setPolygonOffset:at,setScissorTest:wt,activeTexture:Rt,bindTexture:O,unbindTexture:xe,compressedTexImage2D:fe,compressedTexImage3D:oe,texImage2D:Q,texImage3D:It,pixelStorei:Vt,getParameter:vt,updateUBOMapping:gt,uniformBlockBinding:Wt,texStorage2D:L,texStorage3D:T,texSubImage2D:Ct,texSubImage3D:Be,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:qt,viewport:mt,reset:le}}function Pb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):va("canvas")}function x(L,T,Q){let It=1,vt=de(L);if((vt.width>Q||vt.height>Q)&&(It=Q/Math.max(vt.width,vt.height)),It<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Vt=Math.floor(It*vt.width),qt=Math.floor(It*vt.height);f===void 0&&(f=g(Vt,qt));let mt=T?g(Vt,qt):f;return mt.width=Vt,mt.height=qt,mt.getContext("2d").drawImage(L,0,0,Vt,qt),Se("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Vt+"x"+qt+")."),mt}else return"data"in L&&Se("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function _(L){return L.type===Kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,T,Q,It,vt,Vt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let qt;It&&(qt=t.get("EXT_texture_norm16"),qt||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=T;if(T===n.RED&&(Q===n.FLOAT&&(mt=n.R32F),Q===n.HALF_FLOAT&&(mt=n.R16F),Q===n.UNSIGNED_BYTE&&(mt=n.R8),Q===n.UNSIGNED_SHORT&&qt&&(mt=qt.R16_EXT),Q===n.SHORT&&qt&&(mt=qt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.R8UI),Q===n.UNSIGNED_SHORT&&(mt=n.R16UI),Q===n.UNSIGNED_INT&&(mt=n.R32UI),Q===n.BYTE&&(mt=n.R8I),Q===n.SHORT&&(mt=n.R16I),Q===n.INT&&(mt=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(mt=n.RG32F),Q===n.HALF_FLOAT&&(mt=n.RG16F),Q===n.UNSIGNED_BYTE&&(mt=n.RG8),Q===n.UNSIGNED_SHORT&&qt&&(mt=qt.RG16_EXT),Q===n.SHORT&&qt&&(mt=qt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RG16UI),Q===n.UNSIGNED_INT&&(mt=n.RG32UI),Q===n.BYTE&&(mt=n.RG8I),Q===n.SHORT&&(mt=n.RG16I),Q===n.INT&&(mt=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),Q===n.UNSIGNED_INT&&(mt=n.RGB32UI),Q===n.BYTE&&(mt=n.RGB8I),Q===n.SHORT&&(mt=n.RGB16I),Q===n.INT&&(mt=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(mt=n.RGBA32UI),Q===n.BYTE&&(mt=n.RGBA8I),Q===n.SHORT&&(mt=n.RGBA16I),Q===n.INT&&(mt=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&qt&&(mt=qt.RGB16_EXT),Q===n.SHORT&&qt&&(mt=qt.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),T===n.RGBA){let gt=Vt?ba:ke.getTransfer(vt);Q===n.FLOAT&&(mt=n.RGBA32F),Q===n.HALF_FLOAT&&(mt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(mt=gt===je?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&qt&&(mt=qt.RGBA16_EXT),Q===n.SHORT&&qt&&(mt=qt.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(L,T){let Q;return L?T===null||T===ss||T===Gr?Q=n.DEPTH24_STENCIL8:T===Kn?Q=n.DEPTH32F_STENCIL8:T===ko&&(Q=n.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ss||T===Gr?Q=n.DEPTH_COMPONENT24:T===Kn?Q=n.DEPTH_COMPONENT32F:T===ko&&(Q=n.DEPTH_COMPONENT16),Q}function S(L,T){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){let T=new WeakRef(L);i.get(L).__ref=T,p.add(T),y.register(L,T,T)}function A(L){let T=i.get(L).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function R(L){N(L.target)}function U(L){z(L.target)}function N(L){L.removeEventListener("dispose",R),A(L),q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function z(L){L.removeEventListener("dispose",U),A(L),F(L)}function H(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):N(T))}p.clear(),u.clear()}function q(L){let T=i.get(L);if(T.__webglInit===void 0)return;let Q=L.source,It=d.get(Q);if(It){let vt=It[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&V(L),Object.keys(It).length===0&&d.delete(Q)}i.remove(L)}function V(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let Q=L.source,It=d.get(Q);delete It[T.__cacheKey],o.memory.textures--}function F(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&N(Q),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(T.__webglFramebuffer[vt]))for(let Vt=0;Vt<T.__webglFramebuffer[vt].length;Vt++)n.deleteFramebuffer(T.__webglFramebuffer[vt][Vt]);else n.deleteFramebuffer(T.__webglFramebuffer[vt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[vt])}else{if(Array.isArray(T.__webglFramebuffer))for(let vt=0;vt<T.__webglFramebuffer.length;vt++)n.deleteFramebuffer(T.__webglFramebuffer[vt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let vt=0;vt<T.__webglColorRenderbuffer.length;vt++)T.__webglColorRenderbuffer[vt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[vt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let It=L.textures;for(let vt=0,Vt=It.length;vt<Vt;vt++){let qt=i.get(It[vt]);qt.__webglTexture&&(n.deleteTexture(qt.__webglTexture),o.memory.textures--),i.remove(It[vt])}i.remove(L)}let I=0;function B(){I=0}function K(){return I}function lt(L){I=L}function Y(){let L=I;return L>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function W(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ot(L,T){let Q=i.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let It=L.image;if(It===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Q,L,T);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function bt(L,T){let Q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Z(Q,L,T);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function Nt(L,T){let Q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Z(Q,L,T);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function At(L,T){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){ht(Q,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let rt={[So]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},Bt={[bn]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[Uu]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[F0]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},Pt={[H0]:n.NEVER,[Wu]:n.ALWAYS,[k0]:n.LESS,[Gu]:n.LEQUAL,[G0]:n.EQUAL,[Vu]:n.GEQUAL,[V0]:n.GREATER,[W0]:n.NOTEQUAL};function St(L,T){let Q=T.magFilter,It=T.minFilter;if(T.type===Kn&&T.format!==ms&&T.format!==Ms&&t.has("OES_texture_float_linear")===!1&&((Q!==bn||It!==bn&&It!==Zc)&&ds("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=bn,It=It!==bn&&It!==Rn&&T.mipmaps.length>0?Zc:bn),n.texParameteri(L,n.TEXTURE_WRAP_S,rt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,rt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,rt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Bt[Q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Bt[It]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==Uu&&T.minFilter!==kr||T.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Lt(L,T){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",R),P(T));let It=T.source,vt=d.get(It);vt===void 0&&(vt={},d.set(It,vt));let Vt=W(T);if(Vt!==L.__cacheKey){vt[Vt]===void 0&&(vt[Vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),vt[Vt].usedTimes++;let qt=vt[L.__cacheKey];qt!==void 0&&(vt[L.__cacheKey].usedTimes--,qt.usedTimes===0&&V(T)),L.__cacheKey=Vt,L.__webglTexture=vt[Vt].texture}return Q}function st(L,T,Q){return Math.floor(Math.floor(L/Q)/T)}function Tt(L,T,Q,It){let Vt=L.updateRanges;if(Vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,It,T.data);else{Vt.sort((le,G)=>le.start-G.start);let qt=0;for(let le=1;le<Vt.length;le++){let G=Vt[qt],pt=Vt[le],Ut=G.start+G.count,kt=st(pt.start,T.width,4),Zt=st(G.start,T.width,4);pt.start<=Ut+1&&kt===Zt&&st(pt.start+pt.count-1,T.width,4)===kt?G.count=Math.max(G.count,pt.start+pt.count-G.start):(++qt,Vt[qt]=pt)}Vt.length=qt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let le=0,G=Vt.length;le<G;le++){let pt=Vt[le],Ut=Math.floor(pt.start/4),kt=Math.ceil(pt.count/4),Zt=Ut%T.width,Qt=Math.floor(Ut/T.width),Te=kt,Ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,Zt,Qt,Te,Ft,Q,It,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Wt)}}function Z(L,T,Q){let It=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(It=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(It=n.TEXTURE_3D);let vt=Lt(L,T),Vt=T.source;e.bindTexture(It,L.__webglTexture,n.TEXTURE0+Q);let qt=i.get(Vt);if(Vt.version!==qt.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ft=ke.getPrimaries(ke.workingColorSpace),Le=T.colorSpace===Hs?null:ke.getPrimaries(T.colorSpace),pe=T.colorSpace===Hs||Ft===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let gt=x(T.image,!1,s.maxTextureSize);gt=ae(T,gt);let Wt=r.convert(T.format,T.colorSpace),le=r.convert(T.type),G=E(T.internalFormat,Wt,le,T.normalized,T.colorSpace,T.isVideoTexture);St(It,T);let pt,Ut=T.mipmaps,kt=T.isVideoTexture!==!0,Zt=qt.__version===void 0||vt===!0,Qt=Vt.dataReady,Te=S(T,gt);if(T.isDepthTexture)G=M(T.format===Ms,T.type),Zt&&(kt?e.texStorage2D(n.TEXTURE_2D,1,G,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,G,gt.width,gt.height,0,Wt,le,null));else if(T.isDataTexture)if(Ut.length>0){kt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Te,G,Ut[0].width,Ut[0].height);for(let Ft=0,Le=Ut.length;Ft<Le;Ft++)pt=Ut[Ft],kt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ft,0,0,pt.width,pt.height,Wt,le,pt.data):e.texImage2D(n.TEXTURE_2D,Ft,G,pt.width,pt.height,0,Wt,le,pt.data);T.generateMipmaps=!1}else kt?(Zt&&e.texStorage2D(n.TEXTURE_2D,Te,G,gt.width,gt.height),Qt&&Tt(T,gt,Wt,le)):e.texImage2D(n.TEXTURE_2D,0,G,gt.width,gt.height,0,Wt,le,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Te,G,Ut[0].width,Ut[0].height,gt.depth);for(let Ft=0,Le=Ut.length;Ft<Le;Ft++)if(pt=Ut[Ft],T.format!==ki)if(Wt!==null)if(kt){if(Qt)if(T.layerUpdates.size>0){let pe=ju(pt.width,pt.height,T.format,T.type);for(let te of T.layerUpdates){let Ne=pt.data.subarray(te*pe/pt.data.BYTES_PER_ELEMENT,(te+1)*pe/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ft,0,0,te,pt.width,pt.height,1,Wt,Ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ft,0,0,0,pt.width,pt.height,gt.depth,Wt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ft,G,pt.width,pt.height,gt.depth,0,pt.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ft,0,0,0,pt.width,pt.height,gt.depth,Wt,le,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ft,G,pt.width,pt.height,gt.depth,0,Wt,le,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{kt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Te,G,Ut[0].width,Ut[0].height);for(let Ft=0,Le=Ut.length;Ft<Le;Ft++)pt=Ut[Ft],T.format!==ki?Wt!==null?kt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ft,0,0,pt.width,pt.height,Wt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ft,G,pt.width,pt.height,0,pt.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ft,0,0,pt.width,pt.height,Wt,le,pt.data):e.texImage2D(n.TEXTURE_2D,Ft,G,pt.width,pt.height,0,Wt,le,pt.data)}else if(T.isDataArrayTexture)if(kt){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Te,G,gt.width,gt.height,gt.depth),Qt)if(T.layerUpdates.size>0){let Ft=ju(gt.width,gt.height,T.format,T.type);for(let Le of T.layerUpdates){let pe=gt.data.subarray(Le*Ft/gt.data.BYTES_PER_ELEMENT,(Le+1)*Ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,gt.width,gt.height,1,Wt,le,pe)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Wt,le,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,G,gt.width,gt.height,gt.depth,0,Wt,le,gt.data);else if(T.isData3DTexture)kt?(Zt&&e.texStorage3D(n.TEXTURE_3D,Te,G,gt.width,gt.height,gt.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Wt,le,gt.data)):e.texImage3D(n.TEXTURE_3D,0,G,gt.width,gt.height,gt.depth,0,Wt,le,gt.data);else if(T.isFramebufferTexture){if(Zt)if(kt)e.texStorage2D(n.TEXTURE_2D,Te,G,gt.width,gt.height);else{let Ft=gt.width,Le=gt.height;for(let pe=0;pe<Te;pe++)e.texImage2D(n.TEXTURE_2D,pe,G,Ft,Le,0,Wt,le,null),Ft>>=1,Le>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ft=n.canvas;if(Ft.getAttribute("content")!=="drawable"&&Ft.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Ft){Ft.appendChild(gt),u.add(T),Ft.onpaint=Ne=>{let Ke=Ne.changedElements;for(let Si of u)Ke.includes(Si.image)&&(Si.needsUpdate=!0)},Ft.requestPaint();return}let Le;try{Le=Ft.getElementImageDefaultSize(gt)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;Ft.requestPaint();return}let pe=Math.ceil(Le.width),te=Math.ceil(Le.height);if(pe===0||te===0)return;(Zt||L.__width!==pe||L.__height!==te)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,pe,te,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=pe,L.__height=te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:pe,height:te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(kt&&Zt){let Ft=de(Ut[0]);e.texStorage2D(n.TEXTURE_2D,Te,G,Ft.width,Ft.height)}for(let Ft=0,Le=Ut.length;Ft<Le;Ft++)pt=Ut[Ft],kt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ft,0,0,Wt,le,pt):e.texImage2D(n.TEXTURE_2D,Ft,G,Wt,le,pt);T.generateMipmaps=!1}else if(kt){if(Zt){let Ft=de(gt);e.texStorage2D(n.TEXTURE_2D,Te,G,Ft.width,Ft.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Wt,le,gt)}else e.texImage2D(n.TEXTURE_2D,0,G,Wt,le,gt);_(T)&&T.mipmapsAutoUpdate===!0&&b(It),qt.__version=Vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ht(L,T,Q){if(T.image.length!==6)return;let It=Lt(L,T),vt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Q);let Vt=i.get(vt);if(vt.version!==Vt.__version||It===!0){e.activeTexture(n.TEXTURE0+Q);let qt=ke.getPrimaries(ke.workingColorSpace),mt=T.colorSpace===Hs?null:ke.getPrimaries(T.colorSpace),gt=T.colorSpace===Hs||qt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Wt=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,G=[];for(let te=0;te<6;te++)!Wt&&!le?G[te]=x(T.image[te],!0,s.maxCubemapSize):G[te]=le?T.image[te].image:T.image[te],G[te]=ae(T,G[te]);let pt=G[0],Ut=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),Zt=E(T.internalFormat,Ut,kt,T.normalized,T.colorSpace),Qt=T.isVideoTexture!==!0,Te=Vt.__version===void 0||It===!0,Ft=vt.dataReady,Le=S(T,pt);St(n.TEXTURE_CUBE_MAP,T);let pe;if(T.isDepthTexture){if(Zt=M(T.format===Ms,T.type),Te)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Zt,pt.width,pt.height);else for(let te=0;te<6;te++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Zt,pt.width,pt.height,0,Ut,kt,null)}else if(Wt){Qt&&Te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Zt,pt.width,pt.height);for(let te=0;te<6;te++){pe=G[te].mipmaps;for(let Ne=0;Ne<pe.length;Ne++){let Ke=pe[Ne];T.format!==ki?Ut!==null?Qt?Ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,Ke.width,Ke.height,Ut,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Zt,Ke.width,Ke.height,0,Ke.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,Ke.width,Ke.height,Ut,kt,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Zt,Ke.width,Ke.height,0,Ut,kt,Ke.data)}}}else{if(pe=T.mipmaps,Qt&&Te){pe.length>0&&Le++;let te=de(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Zt,te.width,te.height)}for(let te=0;te<6;te++)if(le){Qt?Ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,G[te].width,G[te].height,Ut,kt,G[te].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Zt,G[te].width,G[te].height,0,Ut,kt,G[te].data);for(let Ne=0;Ne<pe.length;Ne++){let Si=pe[Ne].image[te].image;Qt?Ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,Si.width,Si.height,Ut,kt,Si.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Zt,Si.width,Si.height,0,Ut,kt,Si.data)}}else{Qt?Ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ut,kt,G[te]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Zt,Ut,kt,G[te]);for(let Ne=0;Ne<pe.length;Ne++){let Ke=pe[Ne];Qt?Ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,Ut,kt,Ke.image[te]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Zt,Ut,kt,Ke.image[te])}}}_(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Vt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function X(L,T,Q,It,vt,Vt){let qt=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),gt=E(Q.internalFormat,qt,mt,Q.normalized,Q.colorSpace),Wt=i.get(T),le=i.get(Q);if(le.__renderTarget=T,!Wt.__hasExternalTextures){let G=Math.max(1,T.width>>Vt),pt=Math.max(1,T.height>>Vt);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Vt,gt,G,pt,T.depth,0,qt,mt,null):e.texImage2D(vt,Vt,gt,G,pt,0,qt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,vt,le.__webglTexture,0,oe(T)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,It,vt,le.__webglTexture,Vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(L,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let It=T.depthTexture,vt=It&&It.isDepthTexture?It.type:null,Vt=M(T.stencilBuffer,vt),qt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ct(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(T),Vt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(T),Vt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qt,n.RENDERBUFFER,L)}else{let It=T.textures;for(let vt=0;vt<It.length;vt++){let Vt=It[vt],qt=r.convert(Vt.format,Vt.colorSpace),mt=r.convert(Vt.type),gt=E(Vt.internalFormat,qt,mt,Vt.normalized,Vt.colorSpace);Ct(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(T),gt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(T),gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,gt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function et(L,T,Q){let It=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=i.get(T.depthTexture);vt.__renderTarget=T;let Vt=It?T.depthTexture.image[0]:T.depthTexture.image;(!vt.__webglTexture||Vt.width!==T.width||Vt.height!==T.height)&&(Vt.width=T.width,Vt.height=T.height,T.depthTexture.needsUpdate=!0),It?At(T.depthTexture,0):ot(T.depthTexture,0);let qt=vt.__webglTexture,mt=oe(T),gt=It?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Wt=T.depthTexture.format===Ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ms)Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Wt,gt,qt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Wt,gt,qt,0);else if(T.depthTexture.format===Ms)Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Wt,gt,qt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Wt,gt,qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(L){let T=i.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let It=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),It){let vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,It.removeEventListener("dispose",vt)};It.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=It}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let It=0;It<6;It++)et(T.__webglFramebuffer[It],L,It);else L.texture.mipmaps.length>0?et(T.__webglFramebuffer[0],L,0):et(T.__webglFramebuffer,L,0);else if(Q){T.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[It]),T.__webglDepthbuffer[It]===void 0)T.__webglDepthbuffer[It]=n.createRenderbuffer(),J(T.__webglDepthbuffer[It],L,!1);else{let vt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=T.__webglDepthbuffer[It];n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),J(T.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(L,T,Q){let It=i.get(L);T!==void 0&&X(It.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&at(L)}function Rt(L){let T=L.texture,Q=i.get(L),It=i.get(T);L.addEventListener("dispose",U),P(L);let vt=L.textures,Vt=L.isWebGLCubeRenderTarget===!0,qt=vt.length>1;if(qt||(It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture()),It.__version=T.version,o.memory.textures++),Vt){Q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps.length>0){Q.__webglFramebuffer[mt]=[];for(let gt=0;gt<T.mipmaps.length;gt++)Q.__webglFramebuffer[mt][gt]=n.createFramebuffer()}else Q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)Q.__webglFramebuffer[mt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(qt)for(let mt=0,gt=vt.length;mt<gt;mt++){let Wt=i.get(vt[mt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ct(L)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let mt=0;mt<vt.length;mt++){let gt=vt[mt];Q.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let Wt=r.convert(gt.format,gt.colorSpace),le=r.convert(gt.type),G=E(gt.internalFormat,Wt,le,gt.normalized,gt.colorSpace,L.isXRRenderTarget===!0),pt=oe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,G,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),J(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(n.TEXTURE_CUBE_MAP,It.__webglTexture),St(n.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)X(Q.__webglFramebuffer[mt][gt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else X(Q.__webglFramebuffer[mt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);_(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(qt){for(let mt=0,gt=vt.length;mt<gt;mt++){let Wt=vt[mt],le=i.get(Wt),G=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,le.__webglTexture),St(G,Wt),X(Q.__webglFramebuffer,L,Wt,n.COLOR_ATTACHMENT0+mt,G,0),_(Wt)&&b(G)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,It.__webglTexture),St(mt,T),T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)X(Q.__webglFramebuffer[gt],L,T,n.COLOR_ATTACHMENT0,mt,gt);else X(Q.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,mt,0);_(T)?b(mt):T.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&at(L)}function O(L){let T=L.textures;for(let Q=0,It=T.length;Q<It;Q++){let vt=T[Q];if(_(vt)&&vt.mipmapsAutoUpdate===!0){let Vt=w(L),qt=i.get(vt).__webglTexture;e.bindTexture(Vt,qt),b(Vt),e.unbindTexture()}}}let xe=[];function fe(L){if(L.samples>0){if(Ct(L)===!1){let T=L.textures,Q=L.width,It=L.height,vt=n.COLOR_BUFFER_BIT,Vt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=i.get(L),mt=T.length>1;if(mt)for(let Wt=0;Wt<T.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Wt=0;Wt<T.length;Wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Wt]);let le=i.get(T[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,Q,It,0,0,Q,It,vt,n.NEAREST),l===!0&&(xe.length=0,xe.push(n.COLOR_ATTACHMENT0+Wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xe.push(Vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Wt=0;Wt<T.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Wt]);let le=i.get(T[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,le,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function oe(L){return Math.min(s.maxSamples,L.samples)}function Ct(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ae(L,T){let Q=L.colorSpace,It=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==_a&&Q!==Hs&&(ke.getTransfer(Q)===je?(It!==ki||vt!==pi)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",Q)),T}function de(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=B,this.getTextureUnits=K,this.setTextureUnits=lt,this.setTexture2D=ot,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=At,this.rebindTextures=wt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Ct,this.dispose=H}function Ib(n,t){function e(i,s=Hs){let r,o=ke.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===ko)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===ku)return n.RGB;if(i===ki)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===th)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===Ja||i===Ka||i===ja||i===Qa)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===tl||i===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===ah)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ch)return r.COMPRESSED_R11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===Mh||i===_h||i===bh||i===vh||i===Eh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ph||i===el||i===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cn({vertexShader:Lb,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends gs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new ld,g={},x=e.getContextAttributes(),_=null,b=null,w=[],E=[],M=new Dt,S=null,P=null,A=new Bn;A.viewport=new We;let R=new Bn;R.viewport=new We;let U=[A,R],N=new qc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ot=w[W];return ot===void 0&&(ot=new Co,w[W]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(W){let ot=w[W];return ot===void 0&&(ot=new Co,w[W]=ot),ot.getGripSpace()},this.getHand=function(W){let ot=w[W];return ot===void 0&&(ot=new Co,w[W]=ot),ot.getHandSpace()};function q(W){let ot=E.indexOf(W.inputSource);if(ot===-1)return;let bt=w[ot];bt!==void 0&&(bt.update(W.inputSource,W.frame,c||o),bt.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",F);for(let W=0;W<w.length;W++){let ot=E[W];ot!==null&&(E[W]=null,w[W].disconnect(ot))}z=null,H=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(_),d=null,f=null,u=null,s=null,b=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?Ms:ms,Nt=x.stencil?Gr:ss);let rt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ai(f.textureWidth,f.textureHeight,{format:ki,type:pi,depthTexture:new Fs(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ai(d.framebufferWidth,d.framebufferHeight,{format:ki,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(W){for(let ot=0;ot<W.removed.length;ot++){let bt=W.removed[ot],Nt=E.indexOf(bt);Nt>=0&&(E[Nt]=null,w[Nt].disconnect(bt))}for(let ot=0;ot<W.added.length;ot++){let bt=W.added[ot],Nt=E.indexOf(bt);if(Nt===-1){for(let rt=0;rt<w.length;rt++)if(rt>=E.length){E.push(bt),Nt=rt;break}else if(E[rt]===null){E[rt]=bt,Nt=rt;break}if(Nt===-1)break}let At=w[Nt];At&&At.connect(bt)}}function I(W,ot){ot===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ot.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ot=W.near,bt=W.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=R.near=A.near=ot,N.far=R.far=A.far=bt,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=W.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Nt=W.parent,At=N.cameras;I(N,Nt);for(let rt=0;rt<At.length;rt++)I(At[rt],Nt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),B(W,N,Nt)};function B(W,ot,bt){bt===null?W.matrix.copy(ot.matrixWorld):(W.matrix.copy(bt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ot.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ot.projectionMatrix),W.projectionMatrixInverse.copy(ot.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=_c*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return g[W]};let K=null;function lt(W,ot){if(h=ot.getViewerPose(c||o),p=ot,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Nt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let Pt=0;Pt<bt.length;Pt++){let St=bt[Pt],Lt=null;if(d!==null)Lt=d.getViewport(St);else{let Tt=u.getViewSubImage(f,St);Lt=Tt.viewport,Pt===0&&(t.setRenderTargetTextures(b,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(b))}let st=U[Pt];st===void 0&&(st=new Bn,st.layers.enable(Pt),st.viewport=new We,U[Pt]=st),st.matrix.fromArray(St.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(St.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Pt===0&&(N.matrix.copy(st.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(st)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Pt=u.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(At&&At.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let St=bt[Pt].camera;if(St){let Lt=g[St];Lt||(Lt=new Pa,g[St]=Lt);let st=u.getCameraImage(St);Lt.sourceTexture=st}}}}for(let bt=0;bt<w.length;bt++){let Nt=E[bt],At=w[bt];Nt!==null&&At!==void 0&&At.update(Nt,ot,c||o)}K&&K(W,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),p=null}let Y=new wm;Y.setAnimationLoop(lt),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},Nb=new ee,Um=new Ce;Um.set(-1,0,0,0,1,0,0,0,1);function Ub(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,$u(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,b=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Um),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fb(n,t,e,i){let s={},r={};function o(x,_){let b=_.program;i.uniformBlockBinding(x,b,s[x.id])}function a(x,_){let b=s[x.id];b===void 0&&(p(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(x,w);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let _=n.createBuffer(),b=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],b=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,M=b.length;E<M;E++){let S=b[E];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],E,P,w);else h(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,b,w){if(f(x,_,b,w)===!0){let E=x.__offset,M=x.value;if(Array.isArray(M)){let S=0;for(let P=0;P<M.length;P++){let A=M[P],R=y(A,!0);u(A,x.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function u(x,_,b){typeof x=="number"||typeof x=="boolean"?_[b]=x:x.isMatrix3?(_[b]=x.elements[0],_[b+1]=x.elements[1],_[b+2]=x.elements[2],_[b+3]=0,_[b+4]=x.elements[3],_[b+5]=x.elements[4],_[b+6]=x.elements[5],_[b+7]=0,_[b+8]=x.elements[6],_[b+9]=x.elements[7],_[b+10]=x.elements[8],_[b+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-b),b):x.toArray(_,b)}function f(x,_,b,w){let E=x.value,M=_+"_"+b;if(Array.isArray(E)){w[M]===void 0&&(w[M]=[]);let S=w[M],P=!1;for(let A=0;A<E.length;A++)d(E[A],S,A)===!0&&(P=!0);return P}return d(E,w,M)}function d(x,_,b){if(_[b]===void 0)return typeof x=="number"||typeof x=="boolean"?_[b]=x:ArrayBuffer.isView(x)?_[b]=x.slice():_[b]=x.clone(),!0;{let w=_[b];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return _[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let _=x.uniforms,b=0,w=16;for(let M=0,S=_.length;M<S;M++){let P=Array.isArray(_[M])?_[M]:[_[M]];for(let A=0,R=P.length;A<R;A++){let U=P[A],N=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(_[M])||Array.isArray(U.value),H=b;for(let V=0,F=N.length;V<F;V++){let I=N[V],B=y(I,z),K=b%w,lt=K%B.boundary,Y=K+lt;b+=lt,Y!==0&&w-Y<B.storage&&(b+=w-Y),V===0&&(H=b),b+=B.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let E=b%w;return E>0&&(b+=w-E),x.__size=b,x.__cache={},this}function y(x,_){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function Bb(){return _s===null&&(_s=new is(Ob,16,16,mr,rs),_s.name="DFG_LUT",_s.minFilter=Rn,_s.magFilter=Rn,_s.wrapS=us,_s.wrapT=us,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Bh=class{constructor(t={}){let{canvas:e=q0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=d,m=new Set([eh,th,Qc]),g=new Set([pi,ss,ko,Gr,Jc,Kc]),x=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,M=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,U=null,N=null,z=null,H=null;this._outputColorSpace=nn;let q=0,V=0,F=null,I=-1,B=null,K=new We,lt=new We,Y=null,W=new Gt(0),ot=0,bt=e.width,Nt=e.height,At=1,rt=null,Bt=null,Pt=new We(0,0,bt,Nt),St=new We(0,0,bt,Nt),Lt=!1,st=new di,Tt=new Sc,Z=!1,ht=!1,X=new ee,J=new C,et=new We,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Rt(){return F===null?At:1}let O=i;function xe(v,D){return e.getContext(v,D)}let fe,oe,Ct,Be,ae,de,L,T,Q,It,vt,Vt,qt,mt,gt,Wt,le,G,pt,Ut,kt,Zt,Qt;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Le,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",te,!1),O===null){let D="webgl2";if(O=xe(D,v),O===null)throw xe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(v){throw e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",te,!1),Ae("WebGLRenderer: "+v.message),v}function Te(){fe=new $M(O),fe.init(),kt=new Ib(O,fe),oe=new BM(O,fe,t,kt),Ct=new Cb(O,fe),oe.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),N=O.createFramebuffer(),z=O.createFramebuffer(),H=O.createFramebuffer(),Be=new jM(O),ae=new mb,de=new Pb(O,fe,Ct,ae,oe,kt,Be),L=new ZM(A),T=new Kx(O),Zt=new FM(O,T),Q=new JM(O,T,Be,Zt),It=new t_(O,Q,T,Zt,Be),G=new QM(O,oe,de),gt=new zM(ae),vt=new pb(A,L,fe,oe,Zt,gt),Vt=new Ub(A,ae),qt=new xb,mt=new Eb(fe),le=new UM(A,L,Ct,It,p,l),Wt=new Rb(A,It,oe),Qt=new Fb(O,Be,oe,Ct),pt=new OM(O,fe,Be),Ut=new KM(O,fe,Be),Be.programs=vt.programs,A.capabilities=oe,A.extensions=fe,A.properties=ae,A.renderLists=qt,A.shadowMap=Wt,A.state=Ct,A.info=Be}y!==pi&&(P=new n_(y,e.width,e.height,a,s,r));let Ft=new cd(A,O);this.xr=Ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=fe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=fe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(v){v===void 0||v===At||(At=v,this.setSize(bt,Nt,!1))},this.getSize=function(v){return v.set(bt,Nt)},this.setSize=function(v,D,it=!0){if(Ft.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=v,Nt=D,e.width=Math.floor(v*At),e.height=Math.floor(D*At),it===!0&&(e.style.width=v+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(bt*At,Nt*At).floor()},this.setDrawingBufferSize=function(v,D,it){bt=v,Nt=D,At=it,e.width=Math.floor(v*it),e.height=Math.floor(D*it),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(y===pi){Ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(K)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,D,it,j){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,D,it,j),Ct.viewport(K.copy(Pt).multiplyScalar(Rt()).round())},this.getScissor=function(v){return v.copy(St)},this.setScissor=function(v,D,it,j){v.isVector4?St.set(v.x,v.y,v.z,v.w):St.set(v,D,it,j),Ct.scissor(lt.copy(St).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(v){Ct.setScissorTest(Lt=v)},this.setOpaqueSort=function(v){rt=v},this.setTransparentSort=function(v){Bt=v},this.getClearColor=function(v){return v.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,it=!0){let j=0;if(v){let nt=!1;if(F!==null){let zt=F.texture.format;nt=m.has(zt)}if(nt){let zt=F.texture.type,se=g.has(zt),Ht=le.getClearColor(),jt=le.getClearAlpha(),me=Ht.r,be=Ht.g,Pe=Ht.b;se?(x[0]=me,x[1]=be,x[2]=Pe,x[3]=jt,O.clearBufferuiv(O.COLOR,0,x)):(_[0]=me,_[1]=be,_[2]=Pe,_[3]=jt,O.clearBufferiv(O.COLOR,0,_))}else j|=O.COLOR_BUFFER_BIT}D&&(j|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",te,!1),P!==null&&P.dispose(),le.dispose(),qt.dispose(),mt.dispose(),de.dispose(),ae.dispose(),L.dispose(),It.dispose(),Q.dispose(),Zt.dispose(),Qt.dispose(),vt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Rl),Ft.removeEventListener("sessionend",k),$.stop()};function Le(v){v.preventDefault(),qu("WebGLRenderer: Context Lost."),R=!0}function pe(){qu("WebGLRenderer: Context Restored."),R=!1;let v=Be.autoReset,D=Wt.enabled,it=Wt.autoUpdate,j=Wt.needsUpdate,nt=Wt.type;Te(),Be.autoReset=v,Wt.enabled=D,Wt.autoUpdate=it,Wt.needsUpdate=j,Wt.type=nt}function te(v){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ne(v){let D=v.target;D.removeEventListener("dispose",Ne),Ke(D)}function Ke(v){Si(v),ae.remove(v)}function Si(v){let D=ae.get(v).programs;D!==void 0&&(D.forEach(function(it){vt.releaseProgram(it)}),(v.isShaderMaterial||v.isNodeMaterial)&&vt.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,it,j,nt,zt){D===null&&(D=at);let se=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ht=on(v,D,it,j,nt);Ct.setMaterial(j,se);let jt=it.index,me=1;if(j.wireframe===!0){if(jt=Q.getWireframeAttribute(it),jt===void 0)return;me=2}let be=it.drawRange,Pe=it.attributes.position,re=be.start*me,Re=(be.start+be.count)*me;zt!==null&&(re=Math.max(re,zt.start*me),Re=Math.min(Re,(zt.start+zt.count)*me)),jt!==null?(re=Math.max(re,0),Re=Math.min(Re,jt.count)):Pe!=null&&(re=Math.max(re,0),Re=Math.min(Re,Pe.count));let En=Re-re;if(En<0||En===1/0)return;Zt.setup(nt,j,Ht,it,jt);let an,en=pt;if(jt!==null&&(an=T.get(jt),en=Ut,en.setIndex(an)),nt.isMesh)j.wireframe===!0?(Ct.setLineWidth(j.wireframeLinewidth*Rt()),en.setMode(O.LINES)):en.setMode(O.TRIANGLES);else if(nt.isLine){let qn=j.linewidth;qn===void 0&&(qn=1),Ct.setLineWidth(qn*Rt()),nt.isLineSegments?en.setMode(O.LINES):nt.isLineLoop?en.setMode(O.LINE_LOOP):en.setMode(O.LINE_STRIP)}else nt.isPoints?en.setMode(O.POINTS):nt.isSprite&&en.setMode(O.TRIANGLES);if(nt.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))en.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let qn=nt._multiDrawStarts,ue=nt._multiDrawCounts,ii=nt._multiDrawCount,$e=jt?T.get(jt).bytesPerElement:1,Tr=ae.get(j).currentProgram.getUniforms();for(let Yn=0;Yn<ii;Yn++)Tr.setValue(O,"_gl_DrawID",Yn),en.render(qn[Yn]/$e,ue[Yn])}else if(nt.isInstancedMesh)en.renderInstances(re,En,nt.count);else if(it.isInstancedBufferGeometry){let qn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,ue=Math.min(it.instanceCount,qn);en.renderInstances(re,En,ue)}else en.render(re,En)};function Al(v,D,it,j){U!==null&&v.isNodeMaterial&&U.setObject(j,v),Z===!0&&gt.setState(v,it,!1),v.transparent===!0&&v.side===sn&&v.forceSinglePass===!1?(v.side=oi,v.needsUpdate=!0,ie(v,D,j),v.side=dr,v.needsUpdate=!0,ie(v,D,j),v.side=sn):ie(v,D,j)}this.compile=function(v,D,it=null){it===null&&(it=v),U!==null&&U.renderStart(v,D,it),E=mt.get(it),E.init(D),S.push(E),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(D.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),v!==it&&v.traverseVisible(function(nt){nt.isLight&&nt.layers.test(D.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ht=this.localClippingEnabled,Z=gt.init(this.clippingPlanes,ht),Z===!0&&gt.setGlobalState(this.clippingPlanes,D),U!==null&&Wt.render(E.state.shadowsArray,it,D);let j=new Set;return v.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let zt=nt.material;if(zt)if(Array.isArray(zt))for(let se=0;se<zt.length;se++){let Ht=zt[se];Al(Ht,it,D,nt),j.add(Ht)}else Al(zt,it,D,nt),j.add(zt)}),E=S.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(v,D,it=null){let j=this.compile(v,D,it);return new Promise(nt=>{function zt(){if(j.forEach(function(se){let jt=ae.get(se).currentProgram;(jt===void 0||jt.isReady())&&j.delete(se)}),j.size===0){nt(v);return}setTimeout(zt,10)}fe.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let oo=null;function Lf(v){oo&&oo(v)}function Rl(){$.stop()}function k(){$.start()}let $=new wm;$.setAnimationLoop(Lf),typeof self<"u"&&$.setContext(self),this.setAnimationLoop=function(v){oo=v,Ft.setAnimationLoop(v),v===null?$.stop():$.start()},Ft.addEventListener("sessionstart",Rl),Ft.addEventListener("sessionend",k),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(v,D);let it=Ft.enabled===!0&&Ft.isPresenting===!0,j=P!==null&&(F===null||it)&&P.begin(A,F);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(D),D=Ft.getCamera()),v.isScene===!0&&v.onBeforeRender(A,v,D,F),E=mt.get(v,S.length),E.init(D),E.state.textureUnits=de.getTextureUnits(),S.push(E),X.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Tt.setFromArrayCamera(D):st.setFromProjectionMatrix(X,Hi,D.reversedDepth),ht=this.localClippingEnabled,Z=gt.init(this.clippingPlanes,ht),w=qt.get(v,M.length),w.init(),M.push(w),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let se=A.xr.getDepthSensingMesh();se!==null&&tt(se,D,-1/0,A.sortObjects)}tt(v,D,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(rt,Bt),wt=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,wt&&le.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),Z===!0&&gt.beginShadows();let nt=E.state.shadowsArray;if(Wt.render(nt,v,D),Z===!0&&gt.endShadows(),(j&&P.hasRenderPass())===!1){let se=w.opaque,Ht=w.transmissive;if(E.setupLights(),D.isArrayCamera){let jt=D.cameras;if(Ht.length>0)for(let me=0,be=jt.length;me<be;me++){let Pe=jt[me];ut(se,Ht,v,Pe)}wt&&le.render(v);for(let me=0,be=jt.length;me<be;me++){let Pe=jt[me];ct(w,v,Pe,Pe.viewport)}}else Ht.length>0&&ut(se,Ht,v,D),wt&&le.render(v),ct(w,v,D)}F!==null&&V===0&&(de.updateMultisampleRenderTarget(F),de.updateRenderTargetMipmap(F)),j&&P.end(A),v.isScene===!0&&v.onAfterRender(A,v,D),Zt.resetDefaultState(),I=-1,B=null,S.pop(),S.length>0?(E=S[S.length-1],de.setTextureUnits(E.state.textureUnits),Z===!0&&gt.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,U!==null&&U.renderEnd()};function tt(v,D,it,j){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)it=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let se=D.isArrayCamera?Tt:st;if(!v.frustumCulled||v.intersectsFrustum(se)){j&&et.setFromMatrixPosition(v.matrixWorld).applyMatrix4(X);let Ht=It.update(v),jt=v.material;jt.visible&&w.push(v,Ht,jt,it,et.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let se=D.isArrayCamera?Tt:st;if(!v.frustumCulled||v.intersectsFrustum(se)){let Ht=It.update(v),jt=v.material;if(j&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),et.copy(v.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),et.copy(Ht.boundingSphere.center)),et.applyMatrix4(v.matrixWorld).applyMatrix4(X)),Array.isArray(jt)){let me=Ht.groups;for(let be=0,Pe=me.length;be<Pe;be++){let re=me[be],Re=jt[re.materialIndex];Re&&Re.visible&&w.push(v,Ht,Re,it,et.z,re,D)}}else jt.visible&&w.push(v,Ht,jt,it,et.z,null,D)}}}let zt=v.children;for(let se=0,Ht=zt.length;se<Ht;se++)tt(zt[se],D,it,j)}function ct(v,D,it,j){let{opaque:nt,transmissive:zt,transparent:se}=v;E.setupLightsView(it),Z===!0&&gt.setGlobalState(A.clippingPlanes,it),j&&Ct.viewport(K.copy(j)),nt.length>0&&Mt(nt,D,it),zt.length>0&&Mt(zt,D,it),se.length>0&&Mt(se,D,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ut(v,D,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let re=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Ai(1,1,{generateMipmaps:!0,type:re?rs:pi,minFilter:kr,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let zt=E.state.transmissionRenderTarget[j.id],se=j.viewport||K;zt.setSize(se.z*A.transmissionResolutionScale,se.w*A.transmissionResolutionScale);let Ht=A.getRenderTarget(),jt=A.getActiveCubeFace(),me=A.getActiveMipmapLevel();A.setRenderTarget(zt),A.getClearColor(W),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),wt&&le.render(it);let be=A.toneMapping;A.toneMapping=ys;let Pe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),Z===!0&&gt.setGlobalState(A.clippingPlanes,j),Mt(v,it,j),de.updateMultisampleRenderTarget(zt),de.updateRenderTargetMipmap(zt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Re=0,En=D.length;Re<En;Re++){let an=D[Re],{object:en,geometry:qn,material:ue,group:ii}=an;if(ue.side===sn&&en.layers.test(j.layers)){let $e=ue.side;ue.side=oi,ue.needsUpdate=!0,Ot(en,it,j,qn,ue,ii),ue.side=$e,ue.needsUpdate=!0,re=!0}}re===!0&&(de.updateMultisampleRenderTarget(zt),de.updateRenderTargetMipmap(zt))}A.setRenderTarget(Ht,jt,me),A.setClearColor(W,ot),Pe!==void 0&&(j.viewport=Pe),A.toneMapping=be}function Mt(v,D,it){let j=D.isScene===!0?D.overrideMaterial:null;for(let nt=0,zt=v.length;nt<zt;nt++){let se=v[nt],{object:Ht,geometry:jt,group:me}=se,be=se.material;be.allowOverride===!0&&j!==null&&(be=j),Ht.layers.test(it.layers)&&Ot(Ht,D,it,jt,be,me)}}function Ot(v,D,it,j,nt,zt){U!==null&&nt.isNodeMaterial&&U.setObject(v,nt),v.onBeforeRender(A,D,it,j,nt,zt),v.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),nt.onBeforeRender(A,D,it,j,v,zt),nt.transparent===!0&&nt.side===sn&&nt.forceSinglePass===!1?(nt.side=oi,nt.needsUpdate=!0,A.renderBufferDirect(it,D,j,nt,v,zt),nt.side=dr,nt.needsUpdate=!0,A.renderBufferDirect(it,D,j,nt,v,zt),nt.side=sn):A.renderBufferDirect(it,D,j,nt,v,zt),v.onAfterRender(A,D,it,j,nt,zt)}function Yt(v){let D=0;for(let it of v)it.texture!==null&&D++;return D}function ie(v,D,it){D.isScene!==!0&&(D=at);let j=ae.get(v),nt=E.state.lights,zt=E.state.shadowsArray,se=nt.state.version,Ht=vt.getParameters(v,nt.state,zt,D,it,E.state.lightProbeGridArray),jt=vt.getProgramCacheKey(Ht),me=j.programs;j.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,j.fog=D.fog;let be=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;j.envMap=L.get(v.envMap||j.environment,be),j.envMapRotation=j.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,me===void 0&&(v.addEventListener("dispose",Ne),me=new Map,j.programs=me,j.programVariants=new Map);let Pe=me.get(jt);if(Pe!==void 0){if(j.currentProgram===Pe&&j.lightsStateVersion===se)return Ve(v,Ht),Pe}else Ht.uniforms=vt.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,it,Ht),v.onBeforeCompile(Ht,A),Pe=vt.acquireProgram(Ht,jt),me.set(jt,Pe),j.uniforms=Ht.uniforms;let re=j.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(re.clippingPlanes=gt.uniform),Ve(v,Ht),j.needsLights=js(v),j.lightsStateVersion=se,j.needsLights&&(re.ambientLightColor.value=nt.state.ambient,re.sunLights.value=nt.state.sun,re.sunLightShadows.value=nt.state.sunShadow,re.directionalLights.value=nt.state.directional,re.directionalLightShadows.value=nt.state.directionalShadow,re.spotLights.value=nt.state.spot,re.spotLightShadows.value=nt.state.spotShadow,re.rectAreaLights.value=nt.state.rectArea,re.ltc_1.value=nt.state.rectAreaLTC1,re.ltc_2.value=nt.state.rectAreaLTC2,re.pointLights.value=nt.state.point,re.pointLightShadows.value=nt.state.pointShadow,re.hemisphereLights.value=nt.state.hemi,re.sunShadowMatrix.value=nt.state.sunShadowMatrix,re.sunShadowCascade.value=nt.state.sunShadowCascade,re.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,re.spotLightMatrix.value=nt.state.spotLightMatrix,re.spotLightMap.value=nt.state.spotLightMap,re.pointShadowMatrix.value=nt.state.pointShadowMatrix),j.numLightProbeGrids=Yt(E.state.lightProbeGridArray),j.currentProgram=Pe,j.uniformsList=null,Pe}function ce(v,D,it,j,nt){let zt=ae.get(v),se=zt.currentProgram.id+","+j+","+nt,Ht=zt.programVariants.get(se);return Ht===void 0?(Ht=ie(v,D,it),zt.programVariants.set(se,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=j,zt.toneMapping=nt),Ht}function He(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Go.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Ve(v,D){let it=ae.get(v);it.outputColorSpace=D.outputColorSpace,it.batching=D.batching,it.batchingColor=D.batchingColor,it.instancing=D.instancing,it.instancingColor=D.instancingColor,it.instancingMorph=D.instancingMorph,it.skinning=D.skinning,it.morphTargets=D.morphTargets,it.morphNormals=D.morphNormals,it.morphColors=D.morphColors,it.morphTargetsCount=D.morphTargetsCount,it.numClippingPlanes=D.numClippingPlanes,it.numIntersection=D.numClipIntersection,it.vertexAlphas=D.vertexAlphas,it.vertexTangents=D.vertexTangents,it.toneMapping=D.toneMapping}function on(v,D,it,j,nt){D.isScene!==!0&&(D=at),de.resetTextureUnits();let zt=D.fog,se=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?D.environment:null,Ht=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ke.workingColorSpace,jt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,me=L.get(j.envMap||se,jt),be=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Pe=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),re=!!it.morphAttributes.position,Re=!!it.morphAttributes.normal,En=!!it.morphAttributes.color,an=ys;j.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(an=A.toneMapping);let en=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,qn=en!==void 0?en.length:0,ue=ae.get(j),ii=E.state.lights;if(Z===!0&&(ht===!0||v!==B)){let fn=v===B&&j.id===I;gt.setState(j,v,fn)}let $e=!1,Tr=!1;j.version===ue.__version?ue.needsLights&&ue.lightsStateVersion!==ii.state.version||nt.isBatchedMesh&&ue.batching===!1||!nt.isBatchedMesh&&ue.batching===!0||nt.isBatchedMesh&&ue.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&ue.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&ue.instancing===!1||!nt.isInstancedMesh&&ue.instancing===!0||nt.isSkinnedMesh&&ue.skinning===!1||!nt.isSkinnedMesh&&ue.skinning===!0||nt.isInstancedMesh&&ue.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ue.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&ue.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&ue.instancingMorph===!1&&nt.morphTexture!==null||ue.envMap!==me||j.fog===!0&&ue.fog!==zt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==gt.numPlanes||ue.numIntersection!==gt.numIntersection)||ue.vertexAlphas!==be||ue.vertexTangents!==Pe||ue.morphTargets!==re||ue.morphNormals!==Re||ue.morphColors!==En||ue.morphTargetsCount!==qn||ue.numLightProbeGrids!==Yt(E.state.lightProbeGridArray)?$e=!0:(ue.outputColorSpace!==Ht||ue.toneMapping!==an)&&(Tr=!0):($e=!0,ue.__version=j.version);let Yn=ue.currentProgram;($e===!0||Tr===!0)&&(Yn=Tr===!0?ce(j,D,nt,Ht,an):ie(j,D,nt),U&&j.isNodeMaterial&&U.onUpdateProgram(j,Yn,ue));let Cl=!1,tr=!1,Ar=!1,Ze=Yn.getUniforms(),On=ue.uniforms;if(Ct.useProgram(Yn.program)&&(Cl=!0,tr=!0,Ar=!0),j.id!==I&&(I=j.id,tr=!0),Cl||B!==v){Ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ze.setValue(O,"projectionMatrix",v.projectionMatrix),Ze.setValue(O,"viewMatrix",v.matrixWorldInverse);let Ln=Ze.map.cameraPosition;Ln!==void 0&&Ln.setValue(O,J.setFromMatrixPosition(v.matrixWorld)),oe.logarithmicDepthBuffer&&Ze.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(O,"isOrthographic",v.isOrthographicCamera===!0),B!==v&&(B=v,tr=!0,Ar=!0)}if(ue.needsLights&&(ii.state.sunShadowMap.length>0&&Ze.setValue(O,"sunShadowMap",ii.state.sunShadowMap,de),ii.state.directionalShadowMap.length>0&&Ze.setValue(O,"directionalShadowMap",ii.state.directionalShadowMap,de),ii.state.spotShadowMap.length>0&&Ze.setValue(O,"spotShadowMap",ii.state.spotShadowMap,de),ii.state.pointShadowMap.length>0&&Ze.setValue(O,"pointShadowMap",ii.state.pointShadowMap,de)),nt.isSkinnedMesh){Ze.setOptional(O,nt,"bindMatrix"),Ze.setOptional(O,nt,"bindMatrixInverse");let fn=nt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ze.setValue(O,"boneTexture",fn.boneTexture,de))}nt.isBatchedMesh&&(Ze.setOptional(O,nt,"batchingTexture"),Ze.setValue(O,"batchingTexture",nt._matricesTexture,de),Ze.setOptional(O,nt,"batchingIdTexture"),Ze.setValue(O,"batchingIdTexture",nt._indirectTexture,de),Ze.setOptional(O,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ze.setValue(O,"batchingColorTexture",nt._colorsTexture,de));let Ki=it.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&G.update(nt,it,Yn),(tr||ue.receiveShadow!==nt.receiveShadow)&&(ue.receiveShadow=nt.receiveShadow,Ze.setValue(O,"receiveShadow",nt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&D.environment!==null&&(On.envMapIntensity.value=D.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=Bb()),tr){if(Ze.setValue(O,"toneMappingExposure",A.toneMappingExposure),ue.needsLights&&fi(On,Ar),zt&&j.fog===!0&&Vt.refreshFogUniforms(On,zt),Vt.refreshMaterialUniforms(On,j,At,Nt,E.state.transmissionRenderTarget[v.id]),ue.needsLights&&ue.numLightProbeGrids>0){let fn=b,Ln=0;for(let cs of E.state.lightProbeGridArray)cs.texture!==null&&(fn.textures[Ln]=cs.texture,fn.min[Ln]=cs.boundingBox.min,fn.max[Ln]=cs.boundingBox.max,fn.resolution[Ln]=cs.resolution,fn.intensity[Ln]=cs.intensity,Ln++);for(let cs in fn)fn[cs].length=Ln;On.probesSH.value=fn.textures,On.probesMin.value=fn.min,On.probesMax.value=fn.max,On.probesResolution.value=fn.resolution,On.probesIntensity.value=fn.intensity}Go.upload(O,He(ue),On,de)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Go.upload(O,He(ue),On,de),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(O,"center",nt.center),Ze.setValue(O,"modelViewMatrix",nt.modelViewMatrix),Ze.setValue(O,"normalMatrix",nt.normalMatrix),Ze.setValue(O,"modelMatrix",nt.matrixWorld),j.uniformsGroups!==void 0){let fn=j.uniformsGroups;for(let Ln=0,cs=fn.length;Ln<cs;Ln++){let _p=fn[Ln];Qt.update(_p,Yn),Qt.bind(_p,Yn)}}return Yn}function fi(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function js(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,it){let j=ae.get(v);j.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ae.get(v.texture).__webglTexture=D,ae.get(v.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let it=ae.get(v);it.__webglFramebuffer=D,it.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,it=0){F=v,q=D,V=it;let j=null,nt=!1,zt=!1;if(v){let Ht=ae.get(v);if(Ht.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(O.FRAMEBUFFER,Ht.__webglFramebuffer),K.copy(v.viewport),lt.copy(v.scissor),Y=v.scissorTest,Ct.viewport(K),Ct.scissor(lt),Ct.setScissorTest(Y),I=-1;return}else if(Ht.__webglFramebuffer===void 0)de.setupRenderTarget(v);else if(Ht.__hasExternalTextures)de.rebindTextures(v,ae.get(v.texture).__webglTexture,ae.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let be=v.depthTexture;if(Ht.__boundDepthTexture!==be){if(be!==null&&ae.has(be)&&(v.width!==be.image.width||v.height!==be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(v)}}let jt=v.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);let me=ae.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(me[D])?j=me[D][it]:j=me[D],nt=!0):v.samples>0&&de.useMultisampledRTT(v)===!1?j=ae.get(v).__webglMultisampledFramebuffer:Array.isArray(me)?j=me[it]:j=me,K.copy(v.viewport),lt.copy(v.scissor),Y=v.scissorTest}else K.copy(Pt).multiplyScalar(At).round(),lt.copy(St).multiplyScalar(At).round(),Y=Lt;if(it!==0&&(j=N),Ct.bindFramebuffer(O.FRAMEBUFFER,j)&&Ct.drawBuffers(v,j),Ct.viewport(K),Ct.scissor(lt),Ct.setScissorTest(Y),nt){let Ht=ae.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ht.__webglTexture,it)}else if(zt){let Ht=D;for(let jt=0;jt<v.textures.length;jt++){let me=ae.get(v.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,me.__webglTexture,it,Ht)}}else if(v!==null&&it!==0){let Ht=ae.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,it)}I=-1};function Qs(v){let D=ae.get(v);return(D.__readFormat!==v.format||D.__readType!==v.type)&&(D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=oe.textureFormatReadable(v.format),D.__typeReadable=oe.textureTypeReadable(v.type)),D}this.readRenderTargetPixels=function(v,D,it,j,nt,zt,se,Ht=0){if(!(v&&v.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&se!==void 0&&(jt=jt[se]),Array.isArray(jt)&&(jt=jt[0]),jt){let me=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,jt);try{let be=v.textures[Ht],Pe=be.format,re=be.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ht);let Re=Qs(be);if(Re.__formatReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-j&&it>=0&&it<=v.height-nt&&O.readPixels(D,it,j,nt,kt.convert(Pe),kt.convert(re),zt)}finally{Ct.bindFramebuffer(O.READ_FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(v,D,it,j,nt,zt,se,Ht=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&se!==void 0&&(jt=jt[se]),Array.isArray(jt)&&(jt=jt[0]),jt)if(D>=0&&D<=v.width-j&&it>=0&&it<=v.height-nt){let me=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,jt);let be=v.textures[Ht],Pe=be.format,re=be.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ht);let Re=Qs(be);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,En),O.bufferData(O.PIXEL_PACK_BUFFER,zt.byteLength,O.STREAM_READ),O.readPixels(D,it,j,nt,kt.convert(Pe),kt.convert(re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(O.READ_FRAMEBUFFER,me);let an=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Z0(O,an,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,En),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,zt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(En),O.deleteSync(an),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,it=0){let j=Math.pow(2,-it),nt=Math.floor(v.image.width*j),zt=Math.floor(v.image.height*j),se=D!==null?D.x:0,Ht=D!==null?D.y:0;de.setTexture2D(v,0),Ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,se,Ht,nt,zt),Ct.unbindTexture()},this.copyTextureToTexture=function(v,D,it=null,j=null,nt=0,zt=0){let se,Ht,jt,me,be,Pe,re,Re,En,an=v.isCompressedTexture?v.mipmaps[zt]:v.image;if(it!==null)se=it.max.x-it.min.x,Ht=it.max.y-it.min.y,jt=it.isBox3?it.max.z-it.min.z:1,me=it.min.x,be=it.min.y,Pe=it.isBox3?it.min.z:0;else{let Ze=Math.pow(2,-nt);se=Math.floor(v.width*Ze),Ht=Math.floor(v.height*Ze),v.isDataArrayTexture?jt=an.depth:v.isData3DTexture?jt=Math.floor(an.depth*Ze):jt=1,me=0,be=0,Pe=0}j!==null?(re=j.x,Re=j.y,En=j.z):(re=0,Re=0,En=0);let en=kt.convert(D.format),qn=kt.convert(D.type),ue;D.isData3DTexture?(de.setTexture3D(D,0),ue=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(de.setTexture2DArray(D,0),ue=O.TEXTURE_2D_ARRAY):(de.setTexture2D(D,0),ue=O.TEXTURE_2D),Ct.activeTexture(O.TEXTURE0),Ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),Ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ct.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let ii=Ct.getParameter(O.UNPACK_ROW_LENGTH),$e=Ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Tr=Ct.getParameter(O.UNPACK_SKIP_PIXELS),Yn=Ct.getParameter(O.UNPACK_SKIP_ROWS),Cl=Ct.getParameter(O.UNPACK_SKIP_IMAGES);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,an.width),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,an.height),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,me),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,be),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Pe);let tr=v.isDataArrayTexture||v.isData3DTexture,Ar=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let Ze=ae.get(v),On=ae.get(D),Ki=ae.get(Ze.__renderTarget),fn=ae.get(On.__renderTarget);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ki.__webglFramebuffer),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Ln=0;Ln<jt;Ln++)tr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ae.get(v).__webglTexture,nt,Pe+Ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ae.get(D).__webglTexture,zt,En+Ln)),O.blitFramebuffer(me,be,me+se,be+Ht,re,Re,re+se,Re+Ht,O.DEPTH_BUFFER_BIT,O.NEAREST);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(nt!==0||v.isRenderTargetTexture||ae.has(v)){let Ze=ae.get(v),On=ae.get(D);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,z),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Ki=0;Ki<jt;Ki++)tr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,nt,Pe+Ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,nt),Ar?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,On.__webglTexture,zt,En+Ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,On.__webglTexture,zt),nt!==0?O.blitFramebuffer(me,be,me+se,be+Ht,re,Re,re+se,Re+Ht,O.COLOR_BUFFER_BIT,O.NEAREST):Ar?O.copyTexSubImage3D(ue,zt,re,Re,En+Ki,me,be,se,Ht):O.copyTexSubImage2D(ue,zt,re,Re,me,be,se,Ht);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ar?v.isDataTexture||v.isData3DTexture?O.texSubImage3D(ue,zt,re,Re,En,se,Ht,jt,en,qn,an.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(ue,zt,re,Re,En,an.width,an.height,jt,en,an.data):O.texSubImage3D(ue,zt,re,Re,En,se,Ht,jt,en,qn,an):v.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,zt,re,Re,se,Ht,en,qn,an.data):v.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,zt,re,Re,an.width,an.height,en,an.data):O.texSubImage2D(O.TEXTURE_2D,zt,re,Re,se,Ht,en,qn,an);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,ii),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$e),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Tr),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,Yn),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Cl),zt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(ue),Ct.unbindTexture()},this.initRenderTarget=function(v){ae.get(v).__webglFramebuffer===void 0&&de.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?de.setTextureCube(v,0):v.isData3DTexture?de.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?de.setTexture2DArray(v,0):de.setTexture2D(v,0),Ct.unbindTexture()},this.resetState=function(){q=0,V=0,F=null,Ct.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var Ie={left:-1100,right:3320,top:-800,bottom:2350},Ue=14,vs={base:1740,waves:[[28,230],[9,97]]},kn=n=>vs.base+vs.waves.reduce((t,[e,i])=>t+Math.sin(n/i)*e,0);function Je(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ai=6e3,ks=({y:n})=>n>5e3;var Om=({x:n,y:t})=>({x:n,y:Math.min(t-ai,Ie.bottom-40)}),Bm=2720,Fm={reef:960,kelp:2200};var Xo=n=>n<Fm.reef?"reef":n<Fm.kelp?"kelp":"wreck",mi={x:2790,y:ai+2110,turn:-.22,long:560,wide:168},zm=Array.from({length:6},(n,t)=>{let e=(t/5-.5)*(mi.long-mi.wide);return{x:mi.x+Math.cos(mi.turn)*e,y:mi.y-Math.sin(mi.turn)*e,r:mi.wide/2-(t===5?18:0)}}),hd={x:1240,y:ai+2110,r:150},Ni={x:2560,y:ai+2395};var gr=[[-860,2060],[-430,2430],[-60,2070],[330,2520],[700,2150],[1010,2560],[1420,2380],[1820,2100],[2090,2540],[2420,2130],[3130,2420]].map(([n,t])=>({x:n,y:t+ai}));var fd=(()=>{let n=Je(6601),t=[];for(let e=0;e<900&&t.length<64;e++){let i=Math.round(Ie.left+90+n()*(Ie.right-Ie.left-180)),s=Math.round(ai+1850+n()*(Bm-1900)),r=.75+n()*.7,o=n()*6.28,a=34*r,l=(c,h)=>Math.hypot(c.x-i,c.y-s)>a+h;s-ai<kn(i)+110||!l(hd,hd.r+50)||zm.some(c=>!l(c,c.r+70))||!l(Ni,110)||gr.some(c=>!l(c,80))||t.some(c=>!l(c,c.r+46))||t.push({x:i,y:s,r:a,size:r,turn:o})}return t})(),zb=[...fd,...zm,hd];function ud(n,t){let e=t-ai;return n<Ie.left+40||n>Ie.right-40||e<kn(n)+60||e>Bm?!1:!zb.some(i=>Math.hypot(i.x-n,i.y-t)<i.r+Ue)}var kh=(()=>{let n=Je(6602);return Array.from({length:13},(t,e)=>({x:e<3?-700+e*560+n()*200:1050+(e-3)*230+n()*120,y:ai+2020+n()*560,wide:60+n()*70,high:40+n()*60,beat:9e3+n()*7e3,turn:n()*6.28}))})();function Hm(n,t){let{x:e,y:i,wide:s,high:r,beat:o,turn:a}=kh[n],l=t/o*Math.PI*2+a;return{x:e+Math.cos(l)*s,y:i+Math.sin(l*2)*r*.5}}var dd={seaturtle:{label:"R\xF9a bi\u1EC3n",icon:"\u{1F422}",region:"reef",x:120,y:2260,rx:520,ry:170,beat:96e3,high:1.5,reach:130,gift:5},octopus:{label:"B\u1EA1ch tu\u1ED9c",icon:"\u{1F419}",region:"reef",x:-560,y:2190,rx:110,ry:80,beat:52e3,high:.1,reach:115,gift:5},dolphin:{label:"C\xE1 heo",icon:"\u{1F42C}",region:"reef",x:640,y:2290,rx:860,ry:200,beat:62e3,high:1.9,reach:150,gift:6},ray:{label:"C\xE1 \u0111u\u1ED1i",icon:"\u{1FA81}",region:"kelp",x:1620,y:2350,rx:420,ry:190,beat:74e3,high:1.1,reach:130,gift:6},whale:{label:"C\xE1 voi xanh",icon:"\u{1F40B}",region:"wreck",every:27e4,lasts:82e3,from:[3700,1930],to:[500,2080],high:2.4,reach:430,gift:15}};function km(n,t){let{x:e,y:i,rx:s,ry:r,beat:o,every:a,lasts:l,from:c,to:h,high:u}=dd[n];if(a){let x=t%a/l;if(x>1)return null;let _=h[0]-c[0],b=h[1]-c[1],w=Math.hypot(_,b);return{x:c[0]+_*x,y:ai+c[1]+b*x+Math.sin(x*9)*26,vx:_/w,vy:b/w,high:u+Math.sin(x*12)*.3}}let f=t/o*Math.PI*2,d=f+Math.sin(f*2)*.3,p=1+Math.cos(f*2)*.6,y=-Math.sin(d)*s*p,m=Math.cos(d)*r*p,g=Math.hypot(y,m)||1;return{x:e+Math.cos(d)*s,y:ai+i+Math.sin(d)*r,vx:y/g,vy:m/g,high:u+Math.sin(f*5)*.25}}var Gm=(n,t)=>ud(n,t)&&!gr.some(e=>Math.hypot(e.x-n,e.y-t)<70);var xr=({y:n})=>n<-5e3,Xh=40,Yh={from:-5250,to:-5860,left:-650,right:1550},pd={from:-6150,to:-6620,left:-560,right:1470},md={from:-6950,to:-7430,left:-460,right:1390},gd={from:-7800,to:-8210,left:60,right:1e3},Gn={camp:Yh,spring:pd,cave:md,summit:gd},Vi=[{from:Yh.to,to:pd.from,up:7.2,back:4.6,wall:[250,950],trail:[[-20,-5840],[-520,-5955],[-20,-6055],[-510,-6170]],rows:5,step:92,ledges:[[560,-6010]]},{from:pd.to,to:md.from,up:8.2,back:5.2,wall:[-260,440],trail:[[750,-6600],[1240,-6735],[750,-6845],[1230,-6970]],rows:6,step:104,ledges:[[-90,-6740],[270,-6850]]},{from:md.to,to:gd.from,up:9.2,back:5.8,wall:[380,900],trail:[[-280,-7410],[230,-7560],[-280,-7690],[240,-7820]],rows:6,step:118,ledges:[[540,-7560],[770,-7690]]}],qo=[];{let n=0,t=0;for(let[e,i]of Object.values(Gn).entries()){qo.push({...i,high:n,deep:t,up:0,back:(i.from-i.to)/Xh}),t+=(i.from-i.to)/Xh;let s=Vi[e];if(!s)break;qo.push({...s,high:n,deep:t,slope:s}),n+=s.up,t+=s.back}}var Yr=qo,al=n=>qo.find(({to:t})=>n>=t)??qo.at(-1),qh=(Yh.from-280)/Xh,qr=27,Yo={wide:74,half:26},Hb=31,kb=Vi.map(({trail:n})=>n.slice(1).map((t,e)=>({from:n[e],to:t,tilt:(t[1]-n[e][1])/(t[0]-n[e][0])})));function Wm({slope:n},t,e,i=!1){let s=null;for(let r of kb[Vi.indexOf(n)]){let o=Math.min(r.from[0],r.to[0]),a=Math.max(r.from[0],r.to[0]);if(t<o-qr||t>a+qr)continue;let l=r.from[1]+(Math.max(o,Math.min(a,t))-r.from[0])*r.tilt,c=Math.abs(e-l);c>qr||s&&(i?l<s.middle:l>s.middle)&&Math.abs(s.middle-l)<qr*2||(!s||c<s.off||Math.abs(s.middle-l)<qr*2)&&(s={lane:r,middle:l,off:c})}return s}var Xm=({slope:n},t,e)=>n.ledges.find(([i,s])=>Math.abs(t-i)<Yo.wide&&Math.abs(e-s)<Yo.half),Zh=Vi.map(({from:n,to:t,wall:e,rows:i,step:s,ledges:r},o)=>{let a=Je(5150+o),l=[],c=(n-t)/i;for(let h=0;h<i;h++)for(let u=e[0]+30+h%2*s/2;u<e[1]-20;u+=s){let f={x:Math.round(u+(a()-.5)*34),y:Math.round(n-(h+.5)*c+(a()-.5)*14),size:.8+a()*.5,turn:a()*6.28};r.some(([d,p])=>Math.abs(f.x-d)<Yo.wide&&Math.abs(f.y-p)<Yo.half)||l.push(f)}return l});function xd({x:n,y:t}){let e=al(t);return e.slope?n>=e.wall[0]&&n<=e.wall[1]?Xm(e,n,t)?"ledge":Zh[Vi.indexOf(e.slope)].some(i=>Math.hypot(i.x-n,i.y-t)<Hb)?"hold":"rock":"trail":"flat"}var yd=n=>{let t=al(n.y);return!!t.slope&&n.x>=t.wall[0]&&n.x<=t.wall[1]},Gb=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function yr(n,t){let e=al(t),i=c=>(e.from-c)/(e.from-e.to),s=(c,h)=>({h:e.high+e.up*Math.max(0,Math.min(1,i(c))),z:qh-e.deep-e.back*i(c)+h});if(!e.slope)return s(t,0);let r=n>=e.wall[0]&&n<=e.wall[1]?Xm(e,n,t)?.[1]:Wm(e,n,t)?.middle;if(r===void 0)return s(t,0);let o=Math.max(e.to,Math.min(e.from,r)),a=Gb(Math.min(e.from-o,o-e.to)/45),l=s(o,.52*a);return l.z+=(t-o)/Xh*(a*.9+(1-a)*.3),l}function Md(n){let t=al(n),e=(t.from-n)/(t.from-t.to);return{h:t.high+t.up*Math.max(0,Math.min(1,e)),z:qh-t.deep-t.back*e}}function qm(n,t){let e=null;for(let{from:i,to:s,high:r,deep:o,up:a,back:l}of qo){let c=t.y*l+t.z*a;if(Math.abs(c)<1e-6)continue;let h=((r-n.y)*l+(qh-o-n.z)*a)/c;if(h<=0||e&&h>=e.t)continue;let u=l>.01?(qh-o-n.z-t.z*h)/l:(n.y+t.y*h-r)/a;u<0||u>1||(e={t:h,y:i+(s-i)*u})}return e}var Qn={x:610,y:-6405,rx:128,ry:74},_d=({x:n,y:t})=>((n-Qn.x)/Qn.rx)**2+((t-Qn.y)/Qn.ry)**2<1;var Ui={x:830,y:-5470,wall:[760,-5590,900,-5520]},Zr={x:450,y:-5285},Vb={x:450,y:-5370},ll={x:330,y:-5560,r:24},Gi={x:530,y:-8040},Xs={x:800,y:-8010},Vs={x:230,y:-7900},Zo={x:930,y:-7900},gi={x:540,y:-725};var Ws={x:1010,y:-7340,r:150},$h=[{x:60,y:-5650,r:62},{x:640,y:-5700,r:56}];function bd(n,t){if(t>Yh.from-Ue||t<gd.to+Ue)return!1;let e=al(t);return e.slope?n>=e.wall[0]+4&&n<=e.wall[1]-4?!0:!!Wm(e,n,t):n<e.left+Ue||n>e.right-Ue||t>Ui.wall[1]-Ue&&t<Ui.wall[3]+Ue&&n>Ui.wall[0]-Ue&&n<Ui.wall[2]+Ue?!1:!Xb.some(i=>Math.hypot(i.x-n,i.y-t)<i.r+Ue)}var Jh=(n,t)=>bd(n,t)&&xd({x:n,y:t})==="flat"&&!_d({x:n,y:t})&&!$m(n,t,58);var Ym=(n,t)=>Math.max(0,Math.min(1,n.left-n.rate*(t-n.at)/1e3));var Zm=n=>Object.keys(Gn).find((t,e)=>n>(Object.values(Gn)[e+1]?.from??-1/0));var ol={goat:{label:"D\xEA n\xFAi",icon:"\u{1F410}",region:"spring",x:120,y:-6400,rx:300,ry:90,beat:68e3,gift:8,reach:85,treat:"c\xE0 r\u1ED1t, khoai lang"},leopard:{label:"B\xE1o tuy\u1EBFt",icon:"\u{1F406}",region:"cave",x:560,y:-7190,rx:300,ry:110,beat:82e3,gift:12,reach:95,treat:"c\xE1 ho\u1EB7c th\u1ECBt"}};function vd(n,t){let{x:e,y:i,rx:s,ry:r,beat:o}=ol[n],a=t/o*Math.PI*2,l=a+Math.sin(a*4)*.2,c=1+Math.cos(a*4)*.8,h=-Math.sin(l)*s,u=Math.cos(l)*r,f=Math.hypot(h,u)||1;return{x:e+Math.cos(l)*s,y:i+Math.sin(l)*r,vx:h/f,vy:u/f,speed:c<.45?0:c}}var Gh=[[930,-7930],[1010,-7850],[1075,-7740],[1010,-7600],[1130,-7470],[1270,-7330],[1330,-7180],[1270,-7030],[1330,-6900],[1400,-6760],[1340,-6640],[1290,-6500],[1390,-6350],[1420,-6200],[1340,-6060],[1420,-5930],[1370,-5800],[1240,-5690],[1090,-5600],[960,-5450]],Gs=(()=>{let n=[],t=i=>Gh[Math.max(0,Math.min(Gh.length-1,i))];for(let i=0;i<Gh.length-1;i++)for(let s=0;s<10;s++){let r=s/10,[o,a,l,c]=[t(i-1),t(i),t(i+1),t(i+2)];n.push([0,1].map(h=>.5*(2*a[h]+(l[h]-o[h])*r+(2*o[h]-5*a[h]+4*l[h]-c[h])*r*r+(3*a[h]-o[h]-3*l[h]+c[h])*r**3)))}n.push(Gh.at(-1));let e=[0];for(let i=1;i<n.length;i++)e.push(e[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));return{points:n,far:e,long:e.at(-1)}})(),Kh=Gs.points,$m=(n,t,e)=>Kh.some(([i,s],r)=>r%3===0&&Math.abs(s-t)<e&&Math.hypot(i-n,s-t)<e),Vh=.42,Wh={x:540,y:-430},Vm={x:440,y:350},Wb={sled:{label:"Tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F6F7}",lasts:10500},glide:{label:"D\xF9 l\u01B0\u1EE3n",icon:"\u{1FA82}",lasts:12500}};function Ed({kind:n,at:t},e){let i=Math.max(0,Math.min(1,(e-t)/Wb[n].lasts));if(n==="sled"){let a=i<.85?i*i*.55+i*.62:.924375+(1-((1-i)/.15)**2)*.0756,l=Math.min(1,a),c=l*Gs.long,h=1;for(;h<Gs.far.length-1&&Gs.far[h]<c;)h++;let[u,f]=Gs.points[h-1],[d,p]=Gs.points[h],y=Math.max(0,Math.min(1,(c-Gs.far[h-1])/(Gs.far[h]-Gs.far[h-1]))),m=Math.hypot(d-u,p-f)||1;return{x:u+(d-u)*y,y:f+(p-f)*y,vx:(d-u)/m,vy:(p-f)/m,high:0,done:i>=1}}if(i<Vh){let a=i/Vh,l=yr(Vs.x,Vs.y).h;return{x:Vs.x+Math.sin(a*3)*160,y:Vs.y+1250*a*(.35+a*.65),vx:.5*Math.cos(a*3),vy:.87,high:l+Math.sin(Math.min(1,a*5)*Math.PI/2)*1.1-a*a*2.2,free:!0,done:!1}}let s=(i-Vh)/(1-Vh),r=s*(1.25-.25*s),o=Math.sin(s*Math.PI*2)*130;return{x:Wh.x+(Vm.x-Wh.x)*r+o,y:Wh.y+(Vm.y-Wh.y)*r,vx:Math.cos(s*Math.PI*2)*.5,vy:.87,high:6.4*(1-s**2.4),done:i>=1}}var jh=(()=>{let n=Object.keys(ol).flatMap(s=>Array.from({length:40},(r,o)=>vd(s,ol[s].beat*o/40))),t=Je(8848),e=[],i=[Vb,Zr,Ui,Gi,Xs,Vs,Zo,Ws,Qn,{x:830,y:-5555}];for(let[s,{from:r,to:o,left:a,right:l}]of Object.entries(Gn))for(let c=0,h=0;h<{camp:26,spring:20,cave:15,summit:5}[s]&&c<700;c++){let u=Math.round(a+30+t()*(l-a-60)),f=Math.round(r-40-t()*(r-o-80)),d=.75+t()*.65,p=t()*6.28,y=s!=="summit"&&t()<.62,m=Math.round((y?17:26)*d);i.some(x=>Math.hypot(x.x-u,x.y-f)<m+(x.rx??x.r??78)+26)||[...$h,ll].some(x=>Math.hypot(x.x-u,x.y-f)<x.r+m+40)||Vi.some(({from:x,to:_,wall:b,trail:w})=>(Math.abs(f-x)<95||Math.abs(f-_)<95)&&(u>b[0]-30&&u<b[1]+30||w.some(([E])=>Math.abs(E-u)<95)))||$m(u,f,m+46)||n.some(x=>Math.hypot(x.x-u,x.y-f)<m+40)||e.some(x=>Math.hypot(x.x-u,x.y-f)<x.r+m+42)||(e.push({x:u,y:f,r:m,size:d,turn:p,tree:y,terrace:s}),h++)}return e})(),Xb=[...jh,...$h,ll,{x:Gi.x,y:Gi.y-46,r:16},{x:Xs.x,y:Xs.y-40,r:14},...Array.from({length:7},(n,t)=>{let e=Math.PI*(1.06+t/6*.88);return{x:Ws.x+Math.cos(e)*Ws.r,y:Ws.y+Math.sin(e)*Ws.r*.62,r:24}})];var yi=900,Mi=560,$o={left:-1100,right:2e3,top:-800,bottom:1400},li={left:348,right:350,top:680,bottom:590},qb=38,Qh=28;var Vn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},Km=["squirrel","duck","rabbit","cat","corgi"],_r=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],rn={x:226,y:322,rx:101,ry:73},pn={x:-620,y:420,rx:190,ry:118},Yb=[rn,pn],dn={x:305,y:156,doorY:218};var jm=1250;var Jr={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var Sd=(n,t)=>Math.hypot((t.x-n.x)/n.rx,(t.y-n.y)/n.ry),Zb=n=>Sd(rn,n)<=Sd(pn,n)?rn:pn;function wd(n){if(!$b(n)){let s=Zb(n),r=s===pn?.68:.42;return{x:s.x+(n.x-s.x)*r,y:s.y+(n.y-s.y)*r}}let{x:t,y:e}=n,i=Math.hypot(t-Ye.x,e-Ye.y)||1;return n.ride==="boat"?{x:t+(n.facing||1)*78,y:e+34,sea:!0}:Ad(n)?e>Pn.bottom-60?{x:t,y:e+95,sea:!0}:{x:Pn.x+(t<Pn.x?-115:115),y:e+12,sea:!0}:i<=Ye.r?{x:Ye.x+(t-Ye.x)/i*(Ye.r+65),y:Ye.y+(e-Ye.y)/i*(Ye.r+65),sea:!0}:{x:t,y:kn(t)+68,sea:!0}}var $b=n=>n.y>1600&&(n.ride==="boat"||!Ys(n)&&(Ad(n)?n.y>kn(n.x)+20:n.y<kn(n.x)&&kn(n.x)-n.y<95||Math.hypot(n.x-Ye.x,n.y-Ye.y)>Ye.r-60&&Math.hypot(n.x-Ye.x,n.y-Ye.y)<=Ye.r));var Jb=(n,t,[e,i],[s,r])=>{let o=s-e,a=r-i,l=Math.min(1,Math.max(0,((n-e)*o+(t-i)*a)/(o*o+a*a)));return Math.sqrt((n-e-o*l)**2+(t-i-a*l)**2)},Kb=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[520,-460],[505,-600],[540,-700]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],jb=n=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,i],s)=>{let[r,o]=t[s];return[[r*.75+e*.25,o*.75+i*.25],[r*.25+e*.75,o*.25+i*.75]]}),t.at(-1)],n),Qb=Kb.map(jb),tv=Qb.map(n=>({steps:n.slice(1).map((t,e)=>[n[e],t]),left:Math.min(...n.map(([t])=>t)),right:Math.max(...n.map(([t])=>t)),top:Math.min(...n.map(([,t])=>t)),bottom:Math.max(...n.map(([,t])=>t))}));function Mr(n,t,e=1/0){let i=e;for(let{steps:s,left:r,right:o,top:a,bottom:l}of tv)if(!(Math.max(r-n,n-o,a-t,t-l)>=i))for(let[c,h]of s)i=Math.min(i,Jb(n,t,c,h));return i}var Tn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([n,t])=>({x:n,y:t})),qs={x:1004,y:880,left:920,right:1088,top:655,bottom:1105},Td=(n,t)=>t<9?{x:Tn[n].x+(t%3-1)*62,y:Tn[n].y-31+Math.floor(t/3)*62}:{x:qs.x+(t-9.5)*100,y:qs.y+(n-2.5)*76},Es={x:860,y:1230},$r=1430,Ye={x:1240,y:2110,r:120},Pn={x:640,half:30,top:1640,bottom:1905},Ad=({x:n,y:t})=>Math.abs(n-Pn.x)<Pn.half&&t>Pn.top&&t<Pn.bottom;function Ys(n){return n.y>vs.base-40&&!ks(n)&&n.y>kn(n.x)&&!Ad(n)&&Math.hypot(n.x-Ye.x,n.y-Ye.y)>Ye.r}var Wi={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var Qm=Object.values(Wi).flatMap(({yard:n})=>n?[n]:[]),os={x:2680,y:1200,rx:500,ry:158,half:46};function br(n){let t=1+Math.sin(n*3)*.045,e=1+Math.cos(n*4)*.07;return{x:os.x+Math.sin(n)*os.rx*t,y:os.y-Math.cos(n)*os.ry*e}}var Jm=Array.from({length:160},(n,t)=>({turn:t/160*Math.PI*2,...br(t/160*Math.PI*2)}));function Rd({x:n,y:t}){let e=Jm[0],i=1/0;for(let s of Jm){let r=Math.hypot(s.x-n,s.y-t);r<i&&(i=r,e=s)}return{turn:e.turn,off:i}}var ev=(n,t)=>Math.hypot((n-os.x)/(os.rx+90),(t-os.y)/(os.ry+80))<1,xi={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"},reef:{label:"R\u1EA1n san h\xF4",icon:"\u{1FAB8}",x:260,y:8180,color:"#5fc8d8",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},kelp:{label:"R\u1EEBng t\u1EA3o b\u1EB9",icon:"\u{1F33F}",x:1590,y:8260,color:"#3f9f8f",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},wreck:{label:"X\xE1c t\xE0u \u0111\u1EAFm",icon:"\u2693",x:2740,y:8260,color:"#33658f",zone:"deep",way:"L\u1EB7n xa v\u1EC1 ph\xEDa \u0111\xF4ng"},camp:{label:"Tr\u1EA1i ch\xE2n n\xFAi",icon:"\u{1F3D5}\uFE0F",x:450,y:-5420,color:"#9fc58a",zone:"peak",way:"C\u1ED5ng n\xFAi sau R\u1EEBng Th\xF4ng"},spring:{label:"Su\u1ED1i n\u01B0\u1EDBc n\xF3ng",icon:"\u2668\uFE0F",x:560,y:-6520,color:"#c9dcd2",zone:"peak",way:"Leo t\u1EEB Tr\u1EA1i ch\xE2n n\xFAi"},cave:{label:"Hang pha l\xEA",icon:"\u{1F4A0}",x:880,y:-7180,color:"#d5e2f3",zone:"peak",way:"T\u1EA7ng ba c\u1EE7a ng\u1ECDn n\xFAi"},summit:{label:"\u0110\u1EC9nh n\xFAi",icon:"\u{1F3D4}\uFE0F",x:530,y:-7960,color:"#f2f8ff",zone:"peak",way:"Tr\xEAn c\xF9ng ng\u1ECDn n\xFAi"}},tg=n=>ks(n)?"deep":xr(n)?"peak":"land";function Ss({x:n,y:t}){return ks({y:t})?Xo(n):xr({y:t})?Zm(t):n>-40&&n<yi+40&&t>-40&&t<Mi+40?"village":t>$r?"beach":n>2040?"park":n<0?t>700?"mushroom":"maple":n>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var nv=[gi.x-66,gi.x+66],iv=(n,t)=>nv.some(e=>Math.hypot(n-e,t-gi.y)<15+Ue),Fn={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var eg=(n,t,e)=>n>Fn.wall[0]-e&&n<Fn.wall[2]+e&&t>Fn.wall[1]-e&&t<Fn.wall[3]+e,sf=(()=>{let n=Je(77),t=[];for(let i=$o.top+40;i<$o.bottom-20;i+=86)for(let s=$o.left+40;s<$o.right-20;s+=90){let r=Math.round(s+(n()-.5)*52),o=Math.round(i+(n()-.5)*50),a=n(),l=.85+n()*.4,c=n()*6.28,h=Ss({x:r,y:o}),{tree:u}=xi[h];r>-70&&r<yi+70&&o>-70&&o<Mi+70||h==="farm"&&(o<1150||a>.4)||a>(h==="savanna"?.42:.8)||Mr(r,o)<52||Math.hypot(r-gi.x,o-gi.y)<115||Sd(pn,{x:r,y:o})<1.3||Math.abs(r-Es.x)<190&&o>Es.y-110||eg(r,o,50)||r>qs.left-20&&r<qs.right+20&&o>qs.top-20&&o<qs.bottom+20||Object.values(xi).some(f=>f.r&&Math.hypot(r-f.x,o-f.y)<f.r+20)||t.push({x:r,y:o,size:l,turn:c,kind:u??"leafy"})}let e=Je(78);for(let i=Ie.top+40;i<$r-20;i+=88)for(let s=$o.right+20;s<Ie.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),o=Math.round(i+(e()-.5)*46),a=e(),l=.8+e()*.35,c=e()*6.28,h=o<-330||r>3270||r<2110;a>(h?.7:.3)||Mr(r,o,60)<52||ev(r,o)||o>$r-40||Qm.some(([u,f,d,p])=>r>u-46&&r<d+46&&o>f-46&&o<p+70)||t.push({x:r,y:o,size:l,turn:c,kind:"leafy"})}for(let i=Ie.left+60;i<Ie.right-60;i+=135){let s=Math.round(i+(e()-.5)*90),r=Math.round(1475+e()*150),o=.85+e()*.35,a=e()*6.28;e()>.72||Mr(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:o,turn:a,kind:"palm"})}return t})(),nf=80,ef=new Map,sv=13;for(let n of sf){let t=Math.floor(n.x/nf)+","+Math.floor(n.y/nf);ef.has(t)||ef.set(t,[]),ef.get(t).push(n)}function rv(n,t){let e=sv+Ue,i=Math.floor(n/nf),s=Math.floor(t/nf);for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)for(let a of ef.get(i+r+","+(s+o))??[])if(Math.hypot(n-a.x,t-a.y)<e)return!0;return!1}var tf=(n,t)=>Math.abs(n-t)<qb-Ue/2;function ov(n,t){let e=Qh,i=yi-Qh,s=Qh,r=Mi-Qh;return n<e-Ue||n>i+Ue||t<s-Ue||t>r+Ue?!1:Math.abs(n-e)<Ue?!tf(t,li.left):Math.abs(n-i)<Ue?!tf(t,li.right):Math.abs(t-s)<Ue?!tf(n,li.top):Math.abs(t-r)<Ue?!tf(n,li.bottom):!1}function Cd(n,t){if(ks({y:t}))return ud(n,t);if(xr({y:t}))return bd(n,t);if(n<Ie.left+Ue||n>Ie.right-Ue||t<Ie.top+Ue||t>Ie.bottom-Ue||ov(n,t))return!1;if(n>$o.right){for(let[e,i,s,r]of Qm)if(n>e-Ue&&n<s+Ue&&t>i-Ue&&t<r+Ue)return!1}for(let e of Yb)if(((n-e.x)/(e.rx+Ue))**2+((t-e.y)/(e.ry+Ue))**2<1)return!1;return n<0||n>yi||t<0||t>Mi?!rv(n,t)&&!iv(n,t)&&!(Math.abs(n-Es.x)<66+Ue&&Math.abs(t-Es.y)<46+Ue)&&!eg(n,t,Ue):Math.abs(n-dn.x)<55+Ue&&t>dn.y-55-Ue&&t<dn.y+36+Ue||_r.some(([e,i])=>Math.hypot(n-e,t-i)<24+Ue)?!1:!Object.values(Vn).some(e=>Math.hypot(n-e.x,t-e.y)<43+Ue)}var ng={swim:.62,bike:1.8,boat:1.45,dive:.8};var _i={x:174,y:444};var rf=[null,"#ff8fb3","#6fb7f2","#8fd06a","#ffd25e","#b99af2","#ff9d6b"];var Jo={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:"toss"},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:"toss"},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:"toss"},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:"toss"},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:"toss"},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:"toss"},divehelm:{slot:"hat",label:"M\u0169 l\u1EB7n \u0111\u1ED3ng",icon:"\u{1FA96}",price:45,hint:"L\u1EB7n s\xE2u kh\xF4ng b\u1ECB \xE9p n\u01B0\u1EDBc"},climbhelm:{slot:"hat",label:"M\u0169 leo n\xFAi",icon:"\u26D1\uFE0F",price:18},glowcap:{slot:"hat",label:"M\u0169 n\u1EA5m ph\xE1t s\xE1ng",icon:"\u{1F344}",price:26},ricecooker:{slot:"hat",label:"N\u1ED3i c\u01A1m \u0111i\u1EC7n",icon:"\u{1F35A}",price:17},turban:{slot:"hat",label:"Kh\u0103n \u0111\xF3ng",icon:"\u{1F38E}",price:15},santa:{slot:"hat",label:"M\u0169 \xF4ng gi\xE0 Noel",icon:"\u{1F385}",price:12},headset:{slot:"hat",label:"Tai nghe tai m\xE8o",icon:"\u{1F3A7}",price:21},captain:{slot:"hat",label:"M\u0169 thuy\u1EC1n tr\u01B0\u1EDFng",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:60,prize:"chest"},summitcap:{slot:"hat",label:"M\u0169 chinh ph\u1EE5c \u0111\u1EC9nh",icon:"\u{1F3D4}\uFE0F",price:60,prize:"summit"},explorer:{slot:"hat",label:"M\u0169 nh\xE0 th\xE1m hi\u1EC3m",icon:"\u{1F9ED}",price:60,prize:"notebook"},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},swim:{slot:"eyes",label:"K\xEDnh b\u01A1i",icon:"\u{1F97D}",price:8},ski:{slot:"eyes",label:"K\xEDnh tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F3BF}",price:14},starry:{slot:"eyes",label:"K\xEDnh ng\xF4i sao",icon:"\u{1F929}",price:11},heromask:{slot:"eyes",label:"M\u1EB7t n\u1EA1 si\xEAu anh h\xF9ng",icon:"\u{1F3AD}",price:13},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},aodai:{slot:"top",label:"\xC1o d\xE0i",icon:"\u{1F3EE}",color:"#e2473f",price:24},puffer:{slot:"top",label:"\xC1o phao b\xE9o",icon:"\u{1F9E5}",color:"#ff8a5c",price:20},wool:{slot:"top",label:"\xC1o len",icon:"\u{1F9F6}",color:"#5f9f86",price:13},super:{slot:"top",label:"\xC1o si\xEAu anh h\xF9ng",icon:"\u{1F9B8}\u200D\u2642\uFE0F",color:"#3f78d8",price:18},raincoat:{slot:"top",label:"\xC1o m\u01B0a",icon:"\u2614",color:"#ffd23e",price:16},hoodie:{slot:"top",label:"\xC1o hoodie",icon:"\u{1F9E2}",color:"#a58be0",price:15},aloha:{slot:"top",label:"\xC1o hoa \u0111i bi\u1EC3n",icon:"\u{1F33A}",color:"#3fb8b0",price:12},tux:{slot:"top",label:"\xC1o vest th\u1EAFt n\u01A1",icon:"\u{1F935}",color:"#3b3a4a",price:25},wetsuit:{slot:"top",label:"\xC1o l\u1EB7n",icon:"\u{1F30A}",color:"#3a4456",price:16},plaid:{slot:"top",label:"\xC1o k\u1EBB ca r\xF4",icon:"\u{1F9D1}\u200D\u{1F33E}",color:"#e2574c",price:11},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},skirt:{slot:"pants",label:"Ch\xE2n v\xE1y x\xF2e",icon:"\u{1F457}",color:"#ff8fb3",price:14},dungarees:{slot:"pants",label:"Qu\u1EA7n y\u1EBFm",icon:"\u{1F468}\u200D\u{1F33E}",color:"#5f8fc4",price:15},mermaid:{slot:"pants",label:"\u0110u\xF4i ti\xEAn c\xE1",icon:"\u{1F9DC}\u200D\u2640\uFE0F",color:"#3fb8c8",price:38},tutu:{slot:"pants",label:"V\xE1y m\xFAa ba l\xEA",icon:"\u{1FA70}",color:"#ffb3d1",price:19},jogger:{slot:"pants",label:"Qu\u1EA7n th\u1EC3 thao",icon:"\u{1F3C3}",color:"#4b5a78",price:9},silk:{slot:"pants",label:"Qu\u1EA7n l\u1EE5a",icon:"\u{1F38B}",color:"#fffaf0",price:10},wetpants:{slot:"pants",label:"Qu\u1EA7n l\u1EB7n",icon:"\u{1F40B}",color:"#3a4456",price:12},snowpants:{slot:"pants",label:"Qu\u1EA7n tuy\u1EBFt",icon:"\u26F7\uFE0F",color:"#5b7fd0",price:14},grip:{slot:"shoes",label:"Gi\xE0y b\xE1m \u0111\xE1",icon:"\u{1F97E}",color:"#ff7a3a",price:20,hint:"Leo v\xE1ch \u0111\u1EE1 m\u1ECFi"},flippers:{slot:"shoes",label:"Ch\xE2n v\u1ECBt",icon:"\u{1F438}",color:"#3f9bdc",price:18,hint:"B\u01A1i v\xE0 l\u1EB7n nhanh h\u01A1n"},beeslip:{slot:"shoes",label:"D\xE9p ong b\xF4ng",icon:"\u{1F41D}",color:"#ffd04a",price:11},glowshoe:{slot:"shoes",label:"Gi\xE0y ph\xE1t s\xE1ng",icon:"\u{1F45F}",color:"#7ff0ff",price:22},boots:{slot:"shoes",label:"\u1EE6ng \u0111i m\u01B0a",icon:"\u{1F462}",color:"#ffce3a",price:9},clogs:{slot:"shoes",label:"Gu\u1ED1c m\u1ED9c",icon:"\u{1FA74}",color:"#c98f5e",price:8},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18},tank:{slot:"back",label:"B\xECnh d\u01B0\u1EE1ng kh\xED",icon:"\u{1F93F}",price:40,hint:"L\u1EB7n \u0111\u01B0\u1EE3c 2 ph\xFAt"},climbbag:{slot:"back",label:"Ba l\xF4 leo n\xFAi",icon:"\u{1F392}",price:21},sharkfin:{slot:"back",label:"V\xE2y c\xE1 m\u1EADp",icon:"\u{1F988}",price:17},guitar:{slot:"back",label:"\u0110\xE0n ghi ta",icon:"\u{1F3B8}",price:23},crab:{slot:"friend",label:"Cua con",icon:"\u{1F980}",price:28},penguin:{slot:"friend",label:"C\xE1nh c\u1EE5t con",icon:"\u{1F427}",price:45},firefly:{slot:"friend",label:"\u0110om \u0111\xF3m",icon:"\u2728",price:34},starfriend:{slot:"friend",label:"Sao bi\u1EC3n con",icon:"\u{1F31F}",price:26},chick:{slot:"friend",label:"G\xE0 con",icon:"\u{1F424}",price:22}};var Pd;function ig(n="/models.bin"){return Pd??=fetch(n).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(av).catch(t=>{throw Pd=void 0,t}),Pd}function av(n){let t=new DataView(n).getUint32(4,!0),{unit:e,meshes:i,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),r=Math.ceil((8+t)/4)*4,o={};for(let a of i){let l=new Fe,c=new Int16Array(n,r+a.p,a.v*3);if(l.setAttribute("position",new qe(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new qe(new Int8Array(n,r+a.n,a.v*3),3,!0)),l.setIndex(new qe(new Uint16Array(n,r+a.x,a.i),1)),a.j!==void 0&&(l.setAttribute("skinIndex",new qe(new Uint8Array(n,r+a.j,a.v*4),4)),l.setAttribute("skinWeight",new qe(new Uint8Array(n,r+a.w,a.v*4),4,!0))),a.c!==void 0){let h=new Uint8Array(n,r+a.c,a.v*3);l.setAttribute("color",new qe(Float32Array.from(h,u=>u<10?u/255/12.92:((u/255+.055)/1.055)**2.4),3))}o[a.name]=l}return{...s,geometry:o}}var Kr;function lv(){if(Kr)return Kr;let n=64,t=new Uint8Array(n*4),e=(i,s,r)=>{let o=Math.min(1,Math.max(0,(r-i)/(s-i)));return o*o*(3-2*o)};for(let i=0;i<n;i++){let s=i/(n-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),i*4,i*4+4)}return Kr=new is(t,n,1),Kr.minFilter=Kr.magFilter=Rn,Kr.needsUpdate=!0,Kr}var hl=n=>Number(n).toFixed(4),Ld=n=>"vec3("+n.map(hl).join(",")+")",Dd=n=>Ld(new Gt(n).toArray());function Jt({color:n="#ffffff",vertexColors:t=!1,paint:e="",rim:i=.22,sway:s=0,key:r="",...o}={}){let a=new cr({color:n,vertexColors:t,gradientMap:lv(),...o});return a.onBeforeCompile=l=>{l.uniforms.uTime=ti,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${hl(s)};
        transformed.z += cos(bend * .8) * lift * ${hl(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${hl(i)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>[e,i,s,r].join("|"),a}var cv=new Gt,of={},cl={};function af(n,t){return!rf[t]||(n.getHSL(cl,nn),cl.s<.22||cl.l>.93)?n:(cv.set(rf[t]).getHSL(of,nn),n.setHSL(of.h,Math.min(1,cl.s*.35+of.s*.65),cl.l*.6+of.l*.4,nn))}var sg=(n,t)=>"#"+af(new Gt(n),t).getHexString(),ti={value:0},Id=new WeakMap;function ci(n){if(!Id.has(n)){let t=n.clone();t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,Id.set(n,t)}return Id.get(n)}var Wn={repeated:new Fr,boned:new Fr};function rg(n){return`diffuseColor.rgb = ${Dd(n.coat)};`+n.paint.map(([t,e,i,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Dd(i)}, blob(${r?"p":"m"}, ${Ld(t)}, ${Ld(e)}, ${hl(s)}));`).join(`
`)}var we=(n,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Dd(n)}, ${t});`,og={vest:we("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+we("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+we("#4f8f45","smoothstep(.1,.5,s)")+we("#ff7d7a","smoothstep(.5,.485,p.y)")+we("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:we("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+we("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+we("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:we("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+we("#3f6fb5","smoothstep(.76,.78,p.y)")+we("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:we("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+we("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+we("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:we("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+we("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+we("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+we("#e9fbff","smoothstep(.12,.07,wave)")+we("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+we("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+we("#6b4226","smoothstep(.36,.31,d)")+we("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);",aodai:we("#ffd35e","smoothstep(.02,.012,abs(p.y-.84))")+"vec2 q = vec2(atan(p.x, p.z) * 2.6, p.y * 6.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float turn = atan(g.y, g.x);"+we("#ffd98a","smoothstep(.02,-.02,length(g) - .2 - sin(turn * 5.) * .05)")+we("#e2473f","smoothstep(.09,.07,length(g))"),puffer:we("#ffffff","smoothstep(.45,.5,abs(fract(p.y * 7.7) - .5)) * .35"),wool:"float knit = sin(atan(p.x, p.z) * 26. + step(.5, fract(p.y * 14.)) * 3.14) * sin(p.y * 88.);"+we("#ffffff","smoothstep(.1,.9,knit) * .3")+we("#fff6e8","smoothstep(.055,.045,abs(p.y - .7 + abs(fract(atan(p.x, p.z) * 2.5) - .5) * .09))")+we("#fff6e8","smoothstep(.46,.44,p.y)"),super:we("#ffd94a","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .13) * step(0., p.z)")+we("#e8433f","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .075) * step(0., p.z)")+we("#e8433f","smoothstep(.79,.8,p.y)"),raincoat:we("#fff3a8","smoothstep(.025,.018,abs(p.x)) * step(0., p.z)"),hoodie:we("#ffffff","smoothstep(.46,.45,p.y) * .4"),aloha:"vec2 q = vec2(atan(p.x, p.z) * 2.4, p.y * 6.5); vec2 c = floor(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float petal = length(g) - .24 - cos(atan(g.y, g.x) * 5.) * .09;"+we("#fff6e8","smoothstep(.03,-.03,petal)")+we("#ff8fae","smoothstep(.03,-.03,petal) * step(.5, fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5))")+we("#ffd35e","smoothstep(.1,.07,length(g))"),tux:we("#ffffff","smoothstep(.02,-.02,abs(p.x) - (p.y - .5) * .42) * step(0., p.z)")+we("#33303a","smoothstep(.022,.014,length(vec2(p.x, fract(p.y * 9.) / 9. - .055))) * step(0., p.z)"),wetsuit:we("#5fd0f0","smoothstep(.02,.012,abs(abs(p.x) - .17)) * step(0., p.z)")+we("#5fd0f0","smoothstep(.74,.75,p.y)"),plaid:"float across = atan(p.x, p.z) * 3.2;"+we("#fff3e4","smoothstep(.2,.17,abs(fract(across) - .5)) * .55")+we("#fff3e4","smoothstep(.2,.17,abs(fract(p.y * 6.5) - .5)) * .55")+we("#5b2a2a","smoothstep(.05,.03,abs(fract(across) - .5))")+we("#5b2a2a","smoothstep(.05,.03,abs(fract(p.y * 6.5) - .5))"),dungarees:we("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))"),jogger:we("#ffffff","smoothstep(.05,.04,abs(p.z)) * smoothstep(.16,.18,m.x)")+we("#ffffff","smoothstep(.43,.44,p.y) * .6"),silk:we("#ffd98a","smoothstep(.23,.215,p.y)"),wetpants:we("#5fd0f0","smoothstep(.03,.02,abs(p.z)) * smoothstep(.16,.18,m.x)")+we("#ffc93c","smoothstep(.41,.42,p.y)"),snowpants:we("#ffffff","smoothstep(.44,.49,abs(fract(p.y * 8.) - .5)) * .45")+we("#ff9d5c","smoothstep(.02,.01,abs(p.x - .22)) * step(0., p.z)")};var Ee=(n,t,e,i,s=1,r=1,o=1,a=10)=>new he(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i),bi=(n,t,e,i=0,s=0,r=0,o=16)=>new Kt(n,t,e,o).translate(i,s,r),ag=(n,t,e,i=0,s=0,r=0,o=20)=>new Kt(n,t,e,o,1,!0).translate(i,s,r),Xi=(n,t,e=0,i=0,s=0,r=14)=>new Me(n,t,r).translate(e,i,s),jo=(n,t,e=0,i=0,s=0,r=20)=>new $t(n,t,6,r).rotateX(Math.PI/2).translate(e,i,s),mn=(n,t,e,i=0,s=0,r=0)=>new xn(n,t,e).translate(i,s,r),lf=(n,t=1,e=0)=>new he(n,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,t,1).translate(0,e,0),hf=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),yn=n=>[1,-1].flatMap(n),jr=(n,t=.03)=>{let e=new Hn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ii(e,{depth:t,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:8}).translate(0,0,-t/2)},fl=(n,t=.06)=>jr(Array.from({length:11},(e,i)=>{let s=i/10*Math.PI*2,r=n*(i%2?.46:1);return[Math.sin(s)*r,Math.cos(s)*r]}),t),hv=(n,t=1.32)=>yn(e=>[[new wn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]]),lg=(n,t=1.3,e=.035)=>[new $t(.585,e,6,34).rotateX(Math.PI/2).scale(1.06,1.4,1).translate(0,t,.02),n],cg={divehelm:{at:[0,1.36,.03],pieces:()=>[[new $t(.6,.06,6,22).rotateX(Math.PI/2).translate(0,-.42,0),"#d99a3c"],[new he(.72,18,7,0,Math.PI*2,0,1.05).translate(0,.02,-.02),"#e8ad4b"],[new he(.715,14,8,2.75,3.93,.9,1.35).translate(0,.02,-.02),"#d99a3c"],[new $t(.4,.055,6,22).scale(1.22,.92,1).translate(0,-.08,.55),"#f4c566"],...hf(8,n=>[Ee(.035,Math.cos(n)*.49,-.08+Math.sin(n)*.37,.59,1,1,.6,5),"#b57a2c"]),[bi(.09,.12,.14,0,.75,0,12),"#c98a34"],...yn(n=>[[new $t(.14,.035,6,16).rotateY(Math.PI/2).translate(n*.7,-.02,0),"#f4c566"]])]},climbhelm:{at:[0,1.62,.01],turn:[-.12,0,0],pieces:()=>[[lf(.53,.78),"#ff7a3a"],[jo(.53,.035,0,0,0,28),"#d95a24"],...[-.2,0,.2].map(n=>[new $t(.42-Math.abs(n)*.3,.028,5,16,2.4).rotateY(Math.PI/2).rotateX(-.37).translate(n,.02,0),"#ffb07a"]),[mn(.2,.13,.1,0,.16,.5),"#5b606e"],[Ee(.07,0,.16,.57,1,1,.6,10),"#fff6b8"]]},glowcap:{at:[0,1.7,.02],turn:[-.08,0,.06],glow:!0,pieces:()=>[[bi(.15,.19,.22,0,.08,0,12),"#fff4dc"],[new he(.5,18,9,0,Math.PI*2,0,1.65).scale(1,.78,1).translate(0,.17,0),"#2fa9cf"],...[[.2,.5,.2,.08],[-.24,.44,.16,.07],[.02,.42,.4,.075],[.33,.3,.24,.055],[-.1,.54,-.1,.08],[-.36,.3,-.12,.06],[.3,.36,-.2,.06]].map(([n,t,e,i])=>[Ee(i,n,t,e,1,.7,1,8),"#e9ffff"])]},ricecooker:{at:[0,1.68,.02],turn:[-.08,0,.05],pieces:()=>[[bi(.4,.37,.34,0,.16,0,22),"#fff6f0"],[jo(.4,.03,0,.33,0),"#ff9db5"],[lf(.39,.45,.33),"#ffd9e2"],[mn(.17,.05,.1,0,.52,0),"#ff7f9d"],[mn(.2,.13,.03,0,.14,.385),"#5b606e"],[Ee(.028,-.05,.14,.405,1,1,.5,6),"#ff5d4d"],[Ee(.028,.05,.14,.405,1,1,.5,6),"#8fe07a"],...yn(n=>[[mn(.09,.05,.14,n*.42,.2,0),"#ff9db5"]])],moving:[{at:[.18,.52,-.12],pieces:()=>[[Ee(.07,0,0,0,1,1,1,7),"#ffffff"],[Ee(.05,.05,.1,0,1,1,1,7),"#ffffff"]],move:(n,t)=>{let e=t*.8%1;n.position.y=.5+e*.45,n.scale.setScalar(Math.sin(e*Math.PI)+.01)}}]},turban:{at:[0,1.66,.02],turn:[-.16,0,0],pieces:()=>[0,1,2,3].map(n=>[new $t(.44-n*.018,.058,6,22).rotateX(Math.PI/2+(n%2?.05:-.05)).translate(0,n*.062,-.01),n%2?"#c93a34":"#e2473f"]).concat([[jr([[-.1,0],[0,.1],[.1,0],[0,-.08]],.04).translate(0,.14,.47),"#ffd35e"]])},santa:{at:[0,1.7,.02],turn:[-.12,0,.06],pieces:()=>[[new $t(.4,.085,6,22).rotateX(Math.PI/2),"#ffffff"],[Xi(.39,.4,0,.2,0,18),"#e8433f"],[Xi(.22,.42,0,0,0,14).rotateZ(-.7).translate(.14,.42,0),"#e8433f"],[Ee(.1,.34,.47,0),"#ffffff"]]},headset:{at:[0,1.36,0],pieces:()=>[[new $t(.62,.05,6,22,Math.PI),"#6c5bd0"],...yn(n=>[[new Kt(.17,.17,.12,16).rotateZ(Math.PI/2).translate(n*.64,0,0),"#8a7ae8"],[new $t(.13,.04,6,16).rotateY(Math.PI/2).translate(n*.71,0,0),"#7ff0d8"],[Xi(.13,.22,n*.27,.66,0,4),"#8a7ae8"]])]},captain:{at:[0,1.7,.02],turn:[-.12,0,.04],pieces:()=>[[new he(.56,20,8,0,Math.PI*2,0,1.5).scale(1.12,.55,.92).translate(0,.12,0),"#2f3a5c"],...yn(n=>[[jr([[0,0],[.35,.34,.66,.1],[.4,.06,0,-.02]],.05).scale(n,1,1).translate(0,.1,.42),"#25304e"]]),[new $t(.5,.035,6,28).rotateX(Math.PI/2).scale(1.08,1,.9).translate(0,.1,0),"#ffd35e"],[Ee(.1,0,.26,.45,1,1,.5,9),"#fbf8ee"],...yn(n=>[[Ee(.026,n*.04,.27,.5,1,1,.6,6),"#33303a"],[new wn(.02,.24,3,5).rotateZ(n*.9).translate(0,.15,.47),"#fbf8ee"]])]},summitcap:{at:[0,1.66,.02],turn:[-.12,0,0],pieces:()=>[[lf(.5,.85),"#f6f8ff"],[new $t(.48,.09,6,22).rotateX(Math.PI/2),"#cfe0f5"],[Ee(.13,0,.48,0),"#cfe0f5"],...yn(n=>[[Ee(.14,n*.5,-.2,0,.5,1.3,.9),"#cfe0f5"]]),[Xi(.13,.2,0,.2,.46,4).scale(1,1,.4).translate(0,0,.28),"#5b9bd8"],[Xi(.06,.08,0,.26,.475,4).scale(1,1,.5).translate(0,0,.25),"#ffffff"]]},explorer:{at:[0,1.68,.02],turn:[-.1,0,.04],pieces:()=>[[bi(.62,.66,.04,0,0,0,26),"#d8b478"],[lf(.42,.8),"#e6c78f"],[jo(.425,.045,0,.05,0),"#8a5a3a"],[Ee(.06,0,.36,0,1,.6,1,8),"#c79a5c"],[new Kt(.1,.1,.04,14).rotateX(Math.PI/2).translate(0,.12,.43),"#ffd35e"],[mn(.02,.12,.02,0,.12,.46),"#e8433f"]]}},fv=(n,t,e=.05)=>new Kt(t,t*.92,e,18).rotateX(Math.PI/2).rotateY(n*.34).translate(n*.24,1.27,.615),hg={swim:()=>[...yn(n=>[[new $t(.15,.04,6,20).scale(1.15,.85,1).rotateY(n*.34).translate(n*.24,1.28,.61),"#2f7fc4"],[fv(n,.14),"#a9ecff"]]),[mn(.12,.04,.04,0,1.3,.66),"#2f7fc4"],lg("#2f7fc4",1.32)],ski:()=>[[new he(.46,20,9,.55,2.05,1.18,.62).scale(1.22,1,1.05).translate(0,1.27,.23),"#ff8f5c"],[new he(.46,20,9,.66,1.83,1.27,.46).scale(1.24,1,1.09).translate(0,1.27,.23),"#8a6bf0"],[Ee(.05,-.2,1.36,.69,1.8,.5,.3,7),"#e8ddff"],lg("#4b4a5c",1.3,.045)],starry:()=>[...yn(n=>[[fl(.2,.05).rotateY(n*.32).translate(n*.26,1.28,.62),"#ffd23e"],[fl(.12,.03).rotateY(n*.32).translate(n*.27,1.28,.66),"#fff3b0"]]),...hv("#ffb52e"),[mn(.1,.03,.03,0,1.31,.66),"#ffb52e"]],heromask:()=>[...yn(n=>[[new $t(.17,.07,5,20).scale(1.15,.9,.5).rotateY(n*.36).translate(n*.23,1.28,.6),"#3f5fd0"],[Xi(.07,.16,0,0,0,4).scale(1,1,.4).rotateZ(n*-1).translate(n*.5,1.42,.46),"#3f5fd0"]]),[Ee(.09,0,1.3,.65,1.1,.8,.4,8),"#3f5fd0"]]},fg={tank:{at:[0,.68,-.42],pieces:()=>[...yn(n=>[[new wn(.13,.4,5,14).translate(n*.14,0,0),"#ffc93c"],[bi(.135,.135,.05,n*.14,-.08,0,14),"#4b5a6c"],[bi(.04,.05,.1,n*.14,.38,0,8),"#8a93a2"]]),[new $t(.14,.025,6,14,Math.PI).translate(0,.42,0),"#4b5a6c"],...yn(n=>[[new $t(.34,.022,5,14,1.6).rotateY(Math.PI/2).rotateX(-.2).translate(n*.27,-.02,.3),"#4b5a6c"]])]},climbbag:{at:[0,.68,-.42],pieces:()=>[[Ee(.3,0,0,0,1,1.15,.7,14),"#4fa36b"],[Ee(.2,0,-.12,-.17,1.1,.8,.6,12),"#66bd80"],[new wn(.09,.42,4,12).rotateZ(Math.PI/2).translate(0,.37,.02),"#ff9d5c"],[new $t(.14,.035,6,18).rotateY(.6).translate(.24,-.06,-.12),"#ffd35e"],...yn(n=>[[bi(.012,.012,.12,n*.16,.2,-.12,5),"#ffd35e"]]),[mn(.05,.62,.04,-.32,.06,-.04),"#a97a50"],[jr([[-.18,0],[0,.09,.2,-.03],[0,.03,-.18,0]],.03).translate(-.32,.38,-.04),"#aeb6c6"]]},sharkfin:{at:[0,.7,-.33],pieces:()=>[[jr([[.12,-.3],[-.1,.1,-.34,.28],[-.3,-.05,-.26,-.3],[0,-.36,.12,-.3]],.06).rotateY(Math.PI/2).translate(0,.05,-.06),"#7f97ae"],...[-.12,0,.12].map(n=>[mn(.012,.05,.02,.05,n-.14,-.12),"#5f7488"])]},guitar:{at:[0,.68,-.4],turn:[0,0,.55],pieces:()=>[[Ee(.24,0,-.22,0,1,.95,.32,14),"#e08a3c"],[Ee(.18,0,.06,0,1,.95,.4,14),"#e08a3c"],[new Kt(.075,.075,.02,14).rotateX(Math.PI/2).translate(0,-.08,-.085),"#5b3a26"],[mn(.07,.62,.05,0,.5,-.03),"#8a5a3a"],[mn(.13,.17,.05,0,.87,-.03),"#6b4226"],[mn(.17,.03,.03,0,-.28,-.09),"#5b3a26"],...[-.02,0,.02].map(n=>[mn(.005,1.05,.005,n,.25,-.1),"#fff6e8"])]}},Nd={aodai:{bone:"hips",moving:[1,-1].map(n=>({at:[0,.44,n*.29],pieces:()=>[[mn(.44,.36,.02,0,-.17,0),"#e2473f"],[mn(.46,.03,.024,0,-.34,0),"#ffd35e"],[fl(.06,.02).translate(0,-.2,n*.02),"#ffd35e"]],move:(t,e,i)=>{t.rotation.x=n*-(.12+i*.3+Math.sin(e*6)*i*.2)}}))},puffer:{bone:"chest",pieces:()=>[.52,.65,.78].map((n,t)=>[new $t(.3-t*.012,.085,6,22).rotateX(Math.PI/2).scale(1.08,.9,1).translate(0,n,.02),"@"]).concat([[mn(.03,.36,.03,0,.65,.42),"#fff6e8"]])},raincoat:{bone:"hips",pieces:()=>[[ag(.36,.52,.26,0,.36,.01,20),"@"],...[.32,.45].map(n=>[Ee(.03,0,n,.47-(n-.32)*.8,1,1,.5,6),"#ffffff"])]},hoodie:{bone:"chest",pieces:()=>[[new $t(.3,.1,6,20,Math.PI*1.1).rotateX(Math.PI/2).rotateY(Math.PI*-.05).scale(1.05,.9,1).translate(0,.84,-.06),"@"],[mn(.26,.13,.05,0,.56,.34),"@"],...yn(n=>[[bi(.012,.012,.16,n*.08,.74,.33,5),"#ffffff"]])]},tux:{bone:"chest",pieces:()=>[...yn(n=>[[Xi(.075,.13,0,0,0,4).rotateZ(n*1.571).translate(n*.065,.8,.34),"#e8433f"]]),[Ee(.03,0,.8,.36,1,1,1,7),"#c93a34"]]},skirt:{bone:"hips",alone:!0,pieces:()=>[[ag(.33,.56,.27,0,.34,0,24),"@"],[jo(.555,.02,0,.21,0,26),"#fff6e8"],[jo(.335,.03,0,.47,0,20),"#fff6e8"]]},tutu:{bone:"hips",alone:!0,pieces:()=>[0,1,2].map(n=>[new Me(.62-n*.05,.13,26,1,!0).translate(0,.37+n*.035,0),n%2?"#ffffff":"@"]).concat(hf(9,n=>[Ee(.03,Math.sin(n)*.36,.46,Math.cos(n)*.36,1,1,1,6),"#fff3b0"]))},dungarees:{bone:"chest",pieces:()=>[[new he(.355,12,6,1.02,1.1,1.05,.8).scale(1,1,1.05).translate(0,.57,.02),"@"],...yn(n=>[[new $t(.34,.032,5,14,2.5).rotateY(Math.PI/2).translate(n*.17,.55,.02),"@"],[Ee(.03,n*.16,.71,.34,1,1,.5,7),"#ffd35e"]]),[mn(.13,.09,.02,0,.56,.395),"#fff3d0"]]},mermaid:{bone:"hips",alone:!0,legless:!0,pieces:()=>[[new he(.36,18,10).scale(1,.78,.95).translate(0,.3,0),"@"],[new Kt(.24,.13,.3,14).rotateX(-1.05).translate(0,.1,.22),"@"],...hf(9,n=>[Ee(.06,Math.sin(n)*.335,.4,Math.cos(n)*.32,1,.8,.6,7),"#fff3b0"]),...yn(n=>[[jr([[0,0],[.4,.02,.5,.36],[.22,.34,0,.12]],.035).scale(n,1,1).rotateX(-.5).translate(0,.04,.36),"#7ff0d8"]])]}},Ko=n=>yn(t=>n(t).map(([e,i])=>[e,i,t])),Ud={grip:()=>Ko(n=>[[Ee(.165,n*.185,.1,.09,.95,.72,1.28,12),"#ff7a3a"],[mn(.25,.05,.43,n*.185,.02,.1),"#3a3a44"],[bi(.15,.155,.13,n*.18,.19,.01,12),"#ff9d5c"],...[-.05,.03,.11].map(t=>[mn(.13,.018,.02,n*.185,.215-t*.5,t+.08),"#fff6e8"])]),flippers:()=>Ko(n=>[[Ee(.155,n*.185,.09,.06,1,.7,1.15,10),"#2f7fc4"],[jr([[-.1,0],[-.22,.2,-.2,.46],[0,.54,.2,.46],[.22,.2,.1,0]],.025).rotateX(Math.PI/2).translate(n*.2,.035,.14),"#4fb0ea"],...[-.07,.07].map(t=>[mn(.022,.03,.36,n*.2+t,.06,.38),"#8fdcff"])]),beeslip:()=>Ko(n=>[[Ee(.18,n*.185,.1,.1,.98,.7,1.3,12),"#ffd04a"],...[.02,.14].map(t=>[new $t(.13,.025,5,12,Math.PI).translate(n*.185,.09,t+.06),"#3a3038"]),...[-.05,.05].map(t=>[Ee(.022,n*.185+t,.16,.27,1,1,.7,6),"#3a3038"]),...[-.05,.05].map(t=>[bi(.008,.008,.1,n*.185+t,.25,.22,4),"#3a3038"]),...[-.05,.05].map(t=>[Ee(.022,n*.185+t,.3,.22,1,1,1,6),"#ff8f3a"])]),glowshoe:()=>Ko(n=>[[Ee(.165,n*.185,.11,.09,.95,.7,1.28,12),"#ffffff"],[mn(.26,.055,.44,n*.185,.025,.1),"#7ff0ff"],[new $t(.12,.02,5,14).rotateX(1.2).translate(n*.185,.19,.04),"#ff7fe0"],[fl(.05,.02).rotateY(n*1.4).translate(n*.335,.11,.08),"#fff06a"]]),boots:()=>Ko(n=>[[Ee(.17,n*.185,.1,.09,.95,.75,1.28,12),"#ffce3a"],[bi(.155,.15,.26,n*.175,.22,0,14),"#ffce3a"],[jo(.155,.028,n*.175,.34,0,16),"#ffe58a"],[mn(.24,.035,.42,n*.185,.015,.1),"#e09a24"]]),clogs:()=>Ko(n=>[[mn(.25,.05,.44,n*.185,.075,.1),"#c98f5e"],...[-.02,.2].map(t=>[mn(.22,.06,.06,n*.185,.03,t),"#a8713f"]),[new $t(.13,.032,5,14,Math.PI).scale(1,.75,1).translate(n*.185,.1,.16),"#e8433f"]])},cf=(n,t,e,i=.03)=>yn(s=>[[Ee(i,s*n,t,e,1,1,.7,7),"#33303a"],[Ee(i*.36,s*n-i*.25,t+i*.4,e+i*.55,1,1,1,5),"#ffffff"]]),ul={crab:{gait:"scuttle",pieces:()=>[[Ee(.2,0,.17,0,1.25,.72,.9),"#ff6b4a"],[Ee(.17,0,.13,.06,1.1,.5,.85,10),"#ff9a7a"],...yn(n=>[[bi(.02,.02,.1,n*.08,.32,.1,6),"#ff6b4a"],[Ee(.05,n*.08,.39,.1),"#ffffff"],[Ee(.028,n*.08,.4,.14,1,1,.7,7),"#33303a"],[Ee(.085,n*.31,.25,.12,1,1,.7,10),"#ff5236"],[Xi(.045,.12,0,0,0,5).rotateZ(n*-.5).translate(n*.34,.35,.12),"#ff5236"],[Xi(.035,.1,0,0,0,5).rotateZ(n*.4).translate(n*.27,.34,.12),"#ff5236"],...[-.06,.04].map(t=>[bi(.018,.012,.16,0,0,0,5).rotateZ(n*1).translate(n*.25,.06,t),"#e2472e"])])]},penguin:{gait:"waddle",pieces:()=>[[Ee(.2,0,.26,0,1,1.2,.95),"#3f4a66"],[Ee(.16,0,.22,.07,1,1.15,.85),"#ffffff"],[Ee(.17,0,.5,.02),"#3f4a66"],...yn(n=>[[Ee(.085,n*.06,.51,.1,1,1.1,.7,9),"#ffffff"]]),[Xi(.045,.1,0,0,0,7).rotateX(1.571).translate(0,.47,.21),"#ff9d3a"],...yn(n=>[[Ee(.07,n*.1,.03,.07,1,.4,1.4,8),"#ff9d3a"],[Ee(.09,n*.21,.27,0,.35,1.4,.9,8),"#35405a"],[Ee(.035,n*.12,.46,.14,1,.7,.5,7),"#ffb3b8"]]),...cf(.065,.53,.165,.026),[new $t(.15,.035,6,16).rotateX(1.571).translate(0,.38,.02),"#ff6b7f"]]},firefly:{gait:"fly",high:.85,glow:!0,pieces:()=>[[Ee(.1,0,.1,.06),"#4b3f5a"],[Ee(.13,0,.06,-.12,1,.95,1.25),"#fff06a"],...cf(.045,.13,.14,.03),...yn(n=>[[Ee(.13,n*.15,.19,-.02,1.1,.2,.65,9),"#d8f4ff"],[bi(.007,.007,.1,n*.04,.22,.1,4),"#4b3f5a"],[Ee(.02,n*.045,.28,.11,1,1,1,5),"#fff06a"]])]},starfriend:{gait:"spin",high:.12,pieces:()=>[[fl(.24,.1).translate(0,.24,0),"#ffb03a"],...hf(5,n=>[Ee(.022,Math.sin(n)*.14,.24+Math.cos(n)*.14,.07,1,1,.6,5),"#fff0d8"]),...cf(.055,.26,.075,.028),[new $t(.035,.009,4,8,Math.PI).rotateZ(Math.PI).translate(0,.215,.075),"#8a4a2a"]]},chick:{gait:"hop",pieces:()=>[[Ee(.18,0,.17,0,1,.95,1.05),"#ffe068"],[Ee(.14,0,.36,.05),"#ffe884"],[Xi(.035,.07,0,0,0,6).rotateX(1.571).translate(0,.35,.21),"#ff9b3d"],...cf(.055,.39,.165,.024),...yn(n=>[[Ee(.08,n*.17,.19,-.02,.4,.8,1.2,7),"#ffd24a"],[Ee(.04,n*.07,.01,.05,1,.4,1.4,6),"#ff9b3d"]]),...[-.03,0,.03].map(n=>[Xi(.014,.09,n,.52,.03,4),"#ffd24a"])]}};var _e=(n,t,e,i,s=1,r=1,o=1,a=10)=>new he(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i),Ts=(n,t,e,i=0,s=0,r=0,o=14)=>new Kt(n,t,e,o).translate(i,s,r),as=(n,t,e=0,i=0,s=0,r=14)=>new Me(n,t,r).translate(e,i,s),Qr=(n,t,e=0,i=0,s=0)=>new $t(n,t,6,20).rotateX(Math.PI/2).translate(e,i,s),ws=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),Fd=(n,t=.03)=>{let e=new Hn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ii(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:7}).translate(0,0,-t/2)},dg=(n,t,e,i,s=0)=>Fd([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(n,n,n).rotateY(s).translate(t,e,i),dl=(n,t=1.32)=>[1,-1].map(e=>[new wn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]),Od={...cg,beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(n,t)=>{n.rotation.z=Math.sin(t*3.1)*.07,n.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(n,t)=>{n.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(n=>[[_e(.075,n*.24,.37,.19,1,1,.6),"#ffffff"],[_e(.045,n*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new $t(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[Ts(.32,.29,.17,0,.07,0,24),"#ffc93c"],[Qr(.3,.035,0,0,0),"#ffe07a"],...ws(6,n=>[as(.085,.22,Math.sin(n)*.28,.24,Math.cos(n)*.28,8),"#ffc93c"]),...ws(6,(n,t)=>[_e(.042,Math.sin(n)*.28,.36,Math.cos(n)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...ws(6,(n,t)=>[_e(.04,Math.sin(n+.52)*.32,.06,Math.cos(n+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[Ts(.56,.58,.045,0,0,0,28),"#5a4bb0"],[as(.36,.5,0,.25,0,20),"#6c5bd0"],[as(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[Qr(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([n,t,e])=>[new zn(.05).translate(n,t,e),"#ffe27a"]),[_e(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[as(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((n,t)=>[Qr(.23-t*.062,.024,0,n,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...ws(7,(n,t)=>[_e(.055,Math.cos(n)*.05,.57+t%3*.035,Math.sin(n)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[Ts(.3,.29,.24,0,.1,0,22),"#ffffff"],...ws(6,n=>[_e(.2,Math.sin(n)*.2,.32,Math.cos(n)*.2),"#fdfbf5"]),[_e(.23,0,.42,0),"#ffffff"],[Qr(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[Ts(.66,.7,.035,0,0,0,30),"#f2d58a"],[new $t(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new he(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[Qr(.372,.045,0,.06,0),"#ff6f8f"],[_e(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...ws(5,n=>[_e(.05,.33+Math.cos(n)*.07,.16+Math.sin(n)*.07,.2,1,1,.6,7),"#fff6e8"]),[_e(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([n,[t,e,i,s=t]])=>["plush"+n,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,o)=>{r.rotation.z=.06+Math.sin(o*2.6)*.05},pieces:()=>[...n==="lion"?ws(10,r=>[_e(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[_e(.23,0,.16,0,1,.92,.95),t],[_e(.15,0,.15,.12,1,1,.7),e],[_e(.22,0,.5,.02),t],[_e(.1,0,.44,.18,1.15,.8,.8,10),n==="pig"?"#ff8fab":e],[_e(.03,0,.47,.26,1.3,.9,1,7),n==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[_e(.075,r*.16,.5+i*.5+.14,0,1,n==="bunny"?2.6:n==="koala"?1.3:1,.6,9),s],[_e(n==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[_e(.012,r*.08,.555,n==="panda"?.222:.206,1,1,1,5),"#ffffff"],[_e(.085,r*.23,.2,.08,1,1,1,9),s],[_e(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...ws(6,(n,t)=>[new he(.4,6,9,n,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new Kt(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[Ts(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[_e(.045,0,0,0,1,1,1,8),"#ff6b5e"],[_e(.17,.17,0,0,1,.1,.32),"#ffd54a"],[_e(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(n,t,e)=>{n.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let n=[[Qr(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,i=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let o=r/5*Math.PI*2;n.push([_e(.05,i+Math.cos(o)*.055*Math.cos(e),.04+Math.sin(o)*.055,s-Math.cos(o)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}n.push([_e(.036,i*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return n}}},ff=(n,t,e,i=.05)=>new Kt(t,e,i,18).rotateX(Math.PI/2).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.615),Bd={...hg,shades:()=>[[ff(1,.165,.145),"#2d2b38"],[ff(-1,.165,.145),"#2d2b38"],...dl("#2d2b38"),[new wn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(n=>[_e(.045,n*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[ff(1,.18,.15),"#ff8f3a"],[ff(-1,.18,.15),"#ff8f3a"],...[1,-1].map(n=>[new $t(.17,.028,6,20).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.63),"#fff6e8"]),...dl("#fff6e8"),[new wn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(n=>[_e(.045,n*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(n=>[[new $t(.15,.034,6,20).rotateY(n*.3).translate(n*.24,1.28,.61),"#6cb84e"],[_e(.14,n*.24,1.28,.56,1,1,.62),"#ffffff"],[_e(.065,n*.2,1.25,.645,1,1,.4),"#33303a"],[_e(.02,n*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...dl("#6cb84e"),[new wn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(n=>[[dg(.175,n*.25,1.28,.62,n*.32),"#ff4d7a"],[_e(.035,n*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...dl("#ff8fae"),[new wn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[_e(.12,0,1.165,.69),"#ff3b3b"],[_e(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(n=>ws(5,(t,e)=>[_e(.13,n*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(n=>[[_e(.1,n*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[_e(.075,n*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[_e(.045,n*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[_e(.03,n*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new Kt(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[_e(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new $t(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new $t(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new Kt(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[_e(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[Ts(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[_e(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new wn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...dl("#3b3a46",1.3)]},ug=(n,t,e,i)=>[[Fd(t.map(s=>s.map((r,o)=>o%2?r:r*n))),e],...i],zd={...fg,angel:{at:[0,.74,-.36],moving:[1,-1].map(n=>({at:[n*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>ws(4,(e,i)=>[_e(.1+(3-t)*.018,n*(.12+i*.13),.16+i*.07-t*.13-i*t*.035,-.01*t,1.5,.62,.35,7),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=n*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(n=>({at:[n*.04,0,0],pieces:()=>[...ug(n,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...ug(n,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[_e(.1,n*.5,.4,0,1,1,.4,10),"#fff0a6"],[_e(.055,n*.66,.27,0,1,1,.6,8),"#ffffff"],[_e(.07,n*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=n*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[_e(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new $t(.41,.05,6,20).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([n,t,e])=>[_e(e,n,t,-.2+(n*n+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new $t(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[_e(.2,0,.3,.55),"#ffd54a"],[as(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(n=>[[_e(.035,n*.1,.36,.71,1,1,.7,8),"#33303a"],[_e(.13,n*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[as(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[_e(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[_e(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[_e(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[as(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[Ts(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[Fd([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[dg(.1,0,-.36,-.03),"#ffd94a"]],move:(n,t,e)=>{n.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(n=>[[Ts(.12,.12,.4,n*.15,0,0,16),"#eef1f6"],[as(.12,.18,n*.15,.29,0,16),"#ff5d4d"],[Ts(.07,.1,.09,n*.15,-.24,0,12),"#7d8495"],[Qr(.122,.018,n*.15,.08,0),"#5fb3f0"],[_e(.04,n*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new xn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(n=>({at:[n*.15,-.3,0],pieces:()=>[[as(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[as(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,i)=>{t.scale.set(1,.35+i*.9+Math.sin(e*40+n)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([n,t,e,i])=>({at:[0,0,0],pieces:()=>[[_e(.19,n,t,-.12,1,1.18,1,14),e],[as(.04,.05,n,t-.24,-.12,7),e],[_e(.045,n-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[Ts(.007,.007,Math.hypot(n,t-.25),0,Math.hypot(n,t-.25)/2,0,4).rotateZ(-Math.atan2(n,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,o)=>{s.rotation.z=Math.sin(r*1.4+i)*.07,s.rotation.x=-o*.3+Math.cos(r*1.1+i)*.05}}))}};var Hd=new Map,eo=(n,t)=>(Hd.has(n)||Hd.set(n,t()),Hd.get(n)),uf=()=>eo("plain",()=>Jt({vertexColors:!0,rim:.2})),uv=()=>eo("sewn",()=>Jt({vertexColors:!0,rim:.2})),dv=()=>eo("face",()=>new Qe({vertexColors:!0})),to=new C,kd=new Gt,pg=new Ce;function qd(n,t=!1){let e=0,i=0;for(let{shape:u}of n)e+=u.attributes.position.count,i+=(u.index??u.attributes.position).count;let s={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*3)},r=t&&new Uint8Array(e*4),o=t&&new Uint8Array(e*4),a=new(e>65535?Uint32Array:Uint16Array)(i),l=0,c=0;for(let{shape:u,color:f,dye:d=0,glow:p=1,place:y,bone:m}of n){let{position:g,normal:x,color:_}=u.attributes,b=u.index;y&&pg.getNormalMatrix(y),f&&af(kd.set(f),d).multiplyScalar(p);for(let w=0;w<g.count;w++){let E=l+w;to.fromBufferAttribute(g,w),y&&to.applyMatrix4(y),to.toArray(s.position,E*3),to.fromBufferAttribute(x,w),y&&to.applyMatrix3(pg).normalize(),to.toArray(s.normal,E*3),f||af(kd.fromBufferAttribute(_,w),d).multiplyScalar(p),kd.toArray(s.color,E*3),t&&(r[E*4]=m(to.fromBufferAttribute(g,w)),o[E*4]=255)}for(let w=0,E=(b??g).count;w<E;w++)a[c++]=l+(b?b.getX(w):w);l+=g.count}let h=new Fe().setIndex(new qe(a,1));for(let[u,f]of Object.entries(s))h.setAttribute(u,new qe(f,3));return t&&(h.setAttribute("skinIndex",new qe(r,4)),h.setAttribute("skinWeight",new qe(o,4,!0))),h}var Gd=new Map;function Zs(n,t,{base:e="#ffffff",dye:i=0,glow:s=1}={}){return Gd.has(n)||Gd.set(n,qd(t().map(([r,o])=>({shape:r,color:o==="@"?e:o,dye:i,glow:s})))),Gd.get(n)}var Vd=(n,t,e,i,s=1,r=1,o=1,a=14)=>new he(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i);function pv(n){return Zs("scarf-"+n.scarf+!!n.bell,()=>{let t=new $t(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(n.bell)return[[t.scale(1,.8,1).translate(0,.16,0),n.scarf],[Vd(.085,0,.77,.33),"#ffce45"],[Vd(.02,0,.745,.41),"#8a5a2b"]];let e=i=>new Me(.095,.2,10).scale(1,1,.5).rotateZ(i*.45).translate(i*.075,.7,.33);return[[t,n.scarf],[Vd(.07,0,.81,.32),n.scarf],[e(1),n.scarf],[e(-1),n.scarf]]})}var mv={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},Wd=new Map;function gv(n,{index:t,attributes:e}){if(!Wd.has(n)){let i=new Fe().setIndex(t);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);Wd.set(n,i)}return Wd.get(n)}var gg=Math.PI*2,xg=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],mg=()=>Object.fromEntries(xg.map(n=>[n,[0,0,0]])),xv=["hat","eyes","top","pants","shoes","back"],qi=class{constructor(t,e,{lite:i=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new ye,this.body=new ye,this.root.add(this.body),this.bones={};let o=[];for(let[a,l]of Object.entries(t.bones)){let c=new Do,h=t.bones[l.parent];c.position.fromArray(l.at.map((u,f)=>u-(h?.at[f]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[a]=c,o.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new Ta(o),this.coat=eo("coat-"+this.animal,()=>Jt({paint:rg(r),rim:.3})),this.skin=this.wear(this.animal+(i?"-lite":""),this.coat),this.shade(),this.scarf=this.pin("chest",pv(r),uf()),this.faces={};for(let a of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+a],dv());l.visible=a==="calm",l.castShadow=!1,this.faces[a]=l}this.hand=new ye,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=mg(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let i=new Lo(this.library.geometry[t],e);return i.bind(this.skeleton,new ee),i.frustumCulled=!1,this.body.add(i),i}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=gv(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=Wn.boned,this.shadow=t}pin(t,e,i){let s=new yt(e,i);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=t.dye??{},i=[...xv.map(a=>(t[a]??"")+(e[a]??"")),this.animal].join();if(i===this.outfitKey)return;this.outfitKey=i,this.undress();let s=[],r=a=>Object.hasOwn(Nd,t[a]??"")?Nd[t[a]]:void 0;for(let a of["top","pants"]){let l=t[a],c=Jo[l],h=r(a);c&&(h?.alone||(this.garments[a]=this.wear(this.animal+"-"+a,eo("cloth-"+l+(e[a]??""),()=>Jt({color:sg(c.color,e[a]),paint:og[l],rim:.18})))),h&&this.hang(s,h.bone,"cut-"+l,{at:this.library.bones[h.bone].at,...h,loose:!0},e[a],c.color))}Od[t.hat]&&this.hang(s,"head","hat-"+t.hat,Od[t.hat],e.hat),zd[t.back]&&this.hang(s,"chest","back-"+t.back,zd[t.back]),Bd[t.eyes]&&s.push({shape:Zs("eyes-"+t.eyes,Bd[t.eyes]),bone:"head"});let o=this.legless=!!r("pants")?.legless;for(let a of[this.bones.legL,this.bones.legR])a.scale.setScalar(o?.01:1);!o&&Object.hasOwn(Ud,t.shoes??"")&&s.push({shape:Zs("shoes-"+t.shoes,Ud[t.shoes]),bone:"legs",dye:e.shoes}),this.scarf.visible=!s.length,s.length&&this.sew([...s,{shape:this.scarf.geometry,bone:"chest"}].sort((a,l)=>!!l.outline-!!a.outline))}undress(){for(let t of Object.values(this.garments))t.removeFromParent();this.trim?.geometry.dispose(),this.trim=void 0,this.garments={},this.moving=[]}sew(t){let e=Object.keys(this.library.bones),i=e.indexOf("legL"),s=e.indexOf("legR"),r=qd(t.map(l=>({...l,bone:l.bone==="legs"?c=>c.x>0?s:i:()=>e.indexOf(l.bone)})),!0),o=this.trim=this.garments.trim=new Lo(r,uv());o.bind(this.skeleton,new ee),o.frustumCulled=!1;let a=t.filter(l=>l.outline).reduce((l,{shape:c})=>l+(c.index??c.attributes.position).count,0);o.castShadow=a>0,o.onBeforeShadow=()=>r.setDrawRange(0,a),o.onBeforeRender=()=>r.setDrawRange(0,1/0),o.customDepthMaterial=Wn.boned,this.body.add(o)}hang(t,e,i,{prop:s,pieces:r,at:o,turn:a=[0,0,0],size:l=1,move:c,moving:h=[],glow:u,loose:f},d=0,p){let y=new C(...o),m=new Sn(...a),g=u?1.6:1,x=[...s?[this.library.geometry["prop-"+s]]:[],...r?[Zs(i,r,{base:p,glow:g})]:[]];if(!c){let w=f?void 0:new ee().compose(y,new Ge().setFromEuler(m),new C().setScalar(l));for(let E of x)t.push({shape:E,bone:e,place:w,dye:d,outline:!f});if(!h.length)return}let _=new ye;f||(_.position.copy(y),_.rotation.copy(m),_.scale.setScalar(l)),_.position.sub(new C(...this.library.bones[e].at));let b=(w,E=[0,0,0])=>{let M=new yt(w,uf());return M.position.fromArray(E),M.castShadow=!!c,_.add(M),M};if(c)for(let[w,E]of x.entries())b(d?eo(i+"-dye"+d+w,()=>qd([{shape:E,dye:d}])):E);h.forEach((w,E)=>{let M=b(Zs(i+E+"-dye"+d,w.pieces,{dye:d}),w.at);this.moving.push(S=>w.move(M,S,this.pace))}),c&&this.moving.push(w=>c(_,w,this.pace)),this.bones[e].add(_),this.garments[i]=_}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,i]of Object.entries(this.faces))i.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let i=e.userData.solid??=e.material;e.material=t?i:eo(i.uuid+"-faded",()=>{let s=Jt({color:"#ffffff"});return s.copy(i),s.onBeforeCompile=i.onBeforeCompile,s.customProgramCacheKey=i.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,i={}){let r={target:mg(),lift:0,squash:1,lean:0,spin:0,mood:i.mood,rate:20},o=i.speed??0;this.pace=(this.pace??0)+(o-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let a=mv[this.animal];this.phase=(this.phase+t*a.rate*(.45+.55*o)*(o>.02?1:0))%(gg*8),o>.02?this.walk(r,a,o):this.idle(r,e,i.kind?0:1),i.kind&&yv[i.kind]?.(r,i.time??e,this,i),this.settle(r,t,e)}walk({target:t},e,i){let s=Math.sin(this.phase),r=arguments[0],o=.35+.65*i;if(e.hop||this.legless){let a=Math.max(0,s);r.lift=a*(e.hop?e.bounce:.16)*o,r.squash=1+a*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*o,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*o,t.legR[0]=-s*e.leg*o,t.armL[0]=-s*.75*o,t.armR[0]=s*.75*o,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*o,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*o,t.hips[1]=s*.12*o,t.hips[0]=.09*i;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,i){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!i)return;let o=r%9,a=Math.sin(Math.min(1,Math.max(0,(o-5.4)/2.4))*Math.PI);if(o<5.4||o>7.8)return;let l=Math.min(1,a*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,i){let s=1-Math.exp(-e*t.rate);for(let f of xg){let d=this.pose[f],p=t.target[f];for(let y=0;y<3;y++)d[y]+=(p[y]-d[y])*s;this.bones[f].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let o=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=o,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let a=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(a,this.squash,a);let l=this.spring,c=Math.min(e,.033);if(c>0){let f=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-f*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-o/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let u=(i+this.seed*977)%4300;this.mood(t.mood??(u<120||u>260&&u<350?"sleepy":"calm"))}dispose(){this.hold(null),this.undress(),this.root.removeFromParent(),this.skeleton.dispose()}},Xd=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)},yv={wave({target:n},t){n.armR=[-.55,0,1.45+Math.sin(t/75)*.4],n.head[2]=-.14,arguments[0].mood??="happy"},sit(n,t){let{target:e}=n;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,n.lift=-.14},ride(n,t,e,i){let{target:s}=n,r=i.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,n.lift=0,n.rate=30,i.quick&&(n.mood??="happy")},whee(n,t,e,i){let{target:s}=n,r=i.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],i.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,n.mood??=r?"happy":void 0,n.lift=-.1},aim(n,t,e,i){let{target:s}=n,r=i.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,n.rate=24},row(n,t,e,i){let{target:s}=n,r=Math.sin(i.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,n.rate=18},perch(n,t){let{target:e}=n;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,n.lift=Math.abs(Math.sin(t/210))*.02,n.mood??="happy"},swim(n,t,e,i){let{target:s}=n,r=t/(i.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=i.quick?.5:.08,s.head[0]=i.quick?-.5:-.06,n.lift=Math.sin(t/480)*.05,n.rate=14},dive(n,t,e,i){let{target:s}=n,r=i.quick?1:0,o=Math.sin(t/(r?105:380)),a=t/(r?330:900);s.hips[0]=r*1.02+.06,s.head[0]=r*-.86,s.hips[2]=Math.sin(t/760)*.06,s.legL[0]=o*(r?.55:.25)+r*.2,s.legR[0]=-o*(r?.55:.25)+r*.2,s.armL=[-.5-r*.7+Math.sin(a)*.5,0,-.75-Math.cos(a)*.5],s.armR=[-.5-r*.7+Math.sin(a)*.5,0,.75+Math.cos(a)*.5],i.reach&&(s.armL=[-1.7,0,.15],s.armR=[-1.7,0,-.15],s.hips[0]=.7),i.stung&&(s.hips[2]=Math.sin(t/40)*.16,n.mood="dizzy"),n.lift=r*.12,n.rate=9},climb(n,t,e,i){let{target:s}=n,r=i.quick?Math.sin(t/170):Math.sin(t/1300)*.15,o=i.tired?Math.sin(t/28)*.07:0;s.armL=[-2.55-r*.55,0,.3+o],s.armR=[-2.55+r*.55,0,-.3+o],s.legL=[-.75+r*.5,0,-.34],s.legR=[-.75-r*.5,0,.34],s.hips[2]=r*.1,s.head[0]=-.38,s.head[2]=o,n.lift=Math.abs(r)*.04,n.rate=16,i.tired&&(n.mood="dizzy")},sled(n,t){let{target:e}=n;e.legL=[-1.42,0,-.14],e.legR=[-1.42,0,.14],e.armL=[-2.5+Math.sin(t/130)*.2,0,-.35],e.armR=[-2.5-Math.sin(t/130)*.2,0,.35],e.hips[0]=-.14,n.lift=-.14,n.mood??="happy"},hang(n,t){let{target:e}=n;e.armL=[-2.85,0,.16],e.armR=[-2.85,0,-.16],e.legL[0]=.3+Math.sin(t/460)*.22,e.legR[0]=.3-Math.sin(t/460)*.22,e.head[0]=.16,e.head[2]=Math.sin(t/900)*.1,n.mood??="happy",n.rate=10},fish(n,t){let{target:e}=n,i=Math.min(1,t/520),s=i<1?Math.sin(i*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.hips[0]=.5*e,n.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],n.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],n.target.head[0]=-.1*e,n.squash=1-.1*e,n.mood="happy"},pour(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.armR=[-1.5+e*.2,0,.1],n.target.armL[2]=-.3,n.target.hips[0]=.16*e,n.mood="happy"},carry({target:n}){n.armR=[-1.15,0,.1]},haul({target:n}){n.armR[2]=.15,n.hips[2]+=-.07},hug(n,t){let{target:e}=n;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,n.mood??="love",n.squash=1+Math.sin(t/170)*.035},bonk(n,t,e,i){let s=i.depth??0;n.target.armR=[-2.75+s*1.7,0,.1],n.target.armL=[-1.1,0,.2],n.target.hips[0]=-.12+s*.3,n.mood??="happy",n.rate=34},bonked(n,t,e,i){let s=i.depth??0;n.squash=1-s*.24,n.target.armL[2]=-.9*s,n.target.armR[2]=.9*s,n.target.head[0]=.3*s,n.mood="dizzy",n.rate=34},toss(n,t){let e=t/420,i=Math.sin(Math.min(1,e)*Math.PI);n.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],n.target.hips[1]=.35-Math.min(1,e)*.6,n.lift=i*.06,n.rate=30},splat(n,t){let e=Math.max(0,1-t/900);n.target.head[2]=Math.sin(t/55)*.26*e,n.target.armL[2]=-.8*e,n.target.armR[2]=.8*e,n.squash=1-e*.12,n.mood="dizzy",n.rate=30},smitten(n,t){let e=Math.max(0,1-t/1250);n.lift=Math.abs(Math.sin(t/130))*.24*e,n.target.armL=[-.4*e,0,-1.4*e],n.target.armR=[-.4*e,0,1.4*e],n.mood="love"},squat(n,t){let e=Xd(t/180)*(1-Xd((t-1060)/180));n.target.legL=[-1*e,0,-.4*e],n.target.legR=[-1*e,0,.4*e],n.target.hips[0]=.3*e,n.target.armL[0]=n.target.armR[0]=-.9*e,n.target.head[2]=Math.sin(t/38)*.06*e,n.lift=-.13*e,n.squash=1-.1*e,n.mood=t<1e3?"sleepy":"happy"},cheer(n,t,e){let i=Math.abs(Math.sin(t/190));n.lift=i*.42,n.squash=1+i*.08-(i<.2?.12:0),n.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],n.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],n.target.legL[2]=-.25*i,n.target.legR[2]=.25*i,n.spin=Xd(t%2280/900)*gg,n.mood="happy",n.rate=30},hold(n,t){n.target.armL=[-1.25,0,.35],n.target.armR=[-1.25,0,-.35],n.target.head[0]=.12+Math.sin(t/900)*.04},write(n,t){n.target.armL=[-1.1,0,.3],n.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],n.target.head[0]=.28},deal(n,t){n.target.armL=[-1.2,0,.3],n.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],n.rate=30},slam(n,t){let e=Math.min(1,t/650),i=Math.sin(Math.min(1,e/.55)*Math.PI);n.target.armR=[e<.4?-2.9:-1.1,0,-.1],n.lift=i*.3,n.squash=e>.5&&e<.72?.86:1,n.target.hips[0]=e>.4?.22:-.1,n.mood="happy",n.rate=30},draw(n,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);n.target.armR=[-.9-e*.7,0,-.2],n.target.hips[0]=e*.2},shake(n,t){n.target.armL=[-1.7,0,.5],n.target.armR=[-1.7,0,-.5],n.target.armL[0]+=Math.sin(t/48)*.35,n.target.armR[0]+=Math.sin(t/48)*.35,n.target.hips[2]=Math.sin(t/96)*.1,n.mood="happy",n.rate=34},think({target:n},t){n.armR=[-2.05,0,-.7],n.head[2]=.13+Math.sin(t/600)*.04,n.head[0]=.06}};var pl=class{constructor(t,e){let{pieces:i,gait:s,high:r=0,glow:o}=ul[t];Object.assign(this,{id:t,gait:s,high:r,x:void 0,z:0,heading:0,pace:0,phase:Math.random()*6}),this.root=new yt(Zs("buddy-"+t,i,{glow:o?1.35:1}),uf()),this.root.castShadow=!r,this.root.rotation.order="YXZ",this.scale=e*1.25,this.root.scale.setScalar(this.scale)}follow(t,e,i,s,r,o=0){let l=r+2.45,c=i+Math.sin(l)*.72,h=s+Math.cos(l)*.72;(this.x===void 0||Math.hypot(c-this.x,h-this.z)>4)&&(this.x=c,this.z=h);let u=Math.hypot(c-this.x,h-this.z),f=u>.06?u*(1-Math.exp(-t*4.2)):0;if(f){let d=Math.atan2(c-this.x,h-this.z);this.x+=(c-this.x)/u*f,this.z+=(h-this.z)/u*f,this.heading+=Math.atan2(Math.sin(d-this.heading),Math.cos(d-this.heading))*(1-Math.exp(-t*9))}else this.heading+=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading))*(1-Math.exp(-t*2));this.pace+=(Math.min(1,f/Math.max(t,.001)/1.6)-this.pace)*Math.min(1,t*8),this.phase+=t*(4+this.pace*12),this.floor=this.floor===void 0?o:this.floor+(o-this.floor)*(1-Math.exp(-t*8)),this.pose(e/1e3)}pose(t){let{root:e,phase:i,pace:s,scale:r}=this,o=Math.sin(i),a=0,l=0,c=0,h=0,u=1;switch(this.gait){case"scuttle":l=Math.PI/2*Math.min(1,s*1.6),c=o*.1*s,a=Math.abs(o)*.03*s,u=1+Math.sin(t*3)*.03;break;case"waddle":c=o*.2*s+Math.sin(t*1.4)*.03,a=Math.abs(o)*.03*s;break;case"fly":a=Math.sin(t*2.3)*.13,l=Math.sin(t*1.1)*.5*(1-s),h=s*.25,c=Math.sin(t*17)*.05;break;case"spin":a=Math.abs(Math.sin(i*.5))*.16*(.25+s),c=Math.sin(t*1.6)*.16,l=s>.3?Math.sin(i*.5)*.7:0;break;default:a=Math.max(0,o)*.16*s,u=1+o*.08*s+Math.sin(t*3.4)*.02}e.position.set(this.x,this.floor+this.high*r+a,this.z),e.rotation.set(h,this.heading+l,c),e.scale.set(r/Math.sqrt(u),r*u,r/Math.sqrt(u))}dispose(){this.root.removeFromParent()}};var ml=new C;function Yi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ml.copy(t),ml[i]=0,ml.normalize();let c=.5*o/(o+a),h=1-ml.angleTo(n)/l;return Math.sign(ml[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Qo=class n extends xn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,y=new C,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[x+0]=Yi(y,c,"z","y",r,i),d[x+1]=1-Yi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[x+0]=1-Yi(y,c,"z","y",r,i),d[x+1]=1-Yi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[x+0]=1-Yi(y,c,"x","z",r,t),d[x+1]=Yi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[x+0]=1-Yi(y,c,"x","z",r,t),d[x+1]=1-Yi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[x+0]=1-Yi(y,c,"x","y",r,t),d[x+1]=1-Yi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[x+0]=Yi(y,c,"x","y",r,t),d[x+1]=1-Yi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ta(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=yg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Mv=new Float64Array(1),hT=new Int32Array(Mv.buffer);var ge=40,dt=n=>(n-yi/2)/ge,Et=n=>(n-Mi/2)/ge,Fi=n=>n*ge+yi/2,As=n=>n*ge+Mi/2,gn=({x:n,y:t})=>xr({y:t})?{x:dt(n),...yr(n,t)}:{x:dt(n),h:0,z:Et(t)},ea=.66,Mg=.4;function df(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function gl(n,t,e){let i=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:n.x+Math.cos(i)*58,y:n.y+Math.sin(i)*54,heading:Math.atan2(-Math.cos(i),-Math.sin(i))}}var Rs={width:40,depth:30},pf=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function _v(n,t){n.beginPath(),n.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[i,s]=t[e],[r,o]=t[e+1];n.quadraticCurveTo(i,s,e===t.length-2?r:(i+r)/2,e===t.length-2?o:(s+o)/2)}t.length===2&&n.lineTo(...t[1])}function _g(n=1){let t=document.createElement("canvas");t.width=2048*n,t.height=1536*n;let e=t.getContext("2d"),i=t.width/(Rs.width*ge);e.scale(i,i),e.translate(-Fi(-Rs.width/2),-As(-Rs.depth/2));let s=Fi(-Rs.width/2),r=As(-Rs.depth/2),o=Rs.width*ge,a=Rs.depth*ge,l=df(11);e.fillStyle="#a5d46a",e.fillRect(s,r,o,a);for(let f=0;f<520;f++){let d=s+l()*o,p=r+l()*a,y=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,y),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-y,p-y,y*2,y*2)}e.lineCap=e.lineJoin="round";for(let f=0;f<6200;f++){let d=s+l()*o,p=r+l()*a,y=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-y*.6,d+(l()-.5)*4,p-y),e.stroke()}for(let[f,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=f,e.lineWidth=d;for(let p of pf)_v(e,p),e.stroke()}let c=[...Object.values(Vn).map(({x:f,y:d})=>[f,d,88]),[dn.x,dn.doorY+8,34],[_i.x,_i.y+10,62]];for(let[f,d,p]of c)for(let[y,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(f,d,p+y,(p+y)*.92,0,0,Math.PI*2),e.fill();for(let f=0;f<700;f++){let d=pf[Math.floor(l()*pf.length)],p=Math.floor(l()*(d.length-1)),y=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*y+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*y+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[f,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(rn.x,rn.y,rn.rx+f,rn.ry+f,0,0,Math.PI*2),e.fill();let h=(f,d,p,y,m=.3)=>{e.save(),e.translate(f+p*.28,d-y*.3),e.scale(p,y);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[f,d]of _r)h(f,d,58,48,.36);for(let f of Object.values(Vn))h(f.x,f.y,62,56,.34);h(dn.x,dn.y,94,74,.4),h(_i.x,_i.y-12,70,40,.36);for(let f=0;f<420;f++){let[d,p]=_r[Math.floor(l()*_r.length)],y=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(y,m,2.6,1.6,l()*3,0,7),e.fill()}let u=new Ci(t);return u.colorSpace=nn,u.anisotropy=4,u}function Yd(n,t){return Math.hypot((n-rn.x)/(rn.rx+26),(t-rn.y)/(rn.ry+26))<1||Object.values(Vn).some(e=>Math.hypot(e.x-n,e.y-t)<94)||Math.abs(n-dn.x)<72&&Math.abs(t-dn.y)<78||Math.hypot(n-_i.x,t-_i.y)<72?!1:!pf.some(e=>e.some((i,s)=>{if(!s)return!1;let r=e[s-1],o=i[0]-r[0],a=i[1]-r[1],l=Math.min(1,Math.max(0,((n-r[0])*o+(t-r[1])*a)/(o*o+a*a)));return Math.hypot(n-r[0]-o*l,t-r[1]-a*l)<38}))}var ft=(n,t,e,i=0,s=0,r=0,o=.05,a=2)=>new Qo(n,t,e,a,Math.min(o,n/2.01,t/2.01,e/2.01)).translate(i,s,r),_t=(n,t,e,i=0,s=0,r=0,o=20)=>new Kt(n,t,e,o).translate(i,s,r),Xt=(n,t=0,e=0,i=0,s=12)=>new he(n,s,Math.ceil(s*.7)).translate(t,e,i);function xt(n){return ta(n.map(([t,e])=>{let i=t.index?t.toNonIndexed():t,s=new Gt(e).toArray(),r=new Float32Array(i.attributes.position.count*3);for(let o=0;o<r.length;o+=3)r.set(s,o);return i.setAttribute("color",new qe(r,3)),i.deleteAttribute("uv"),i}))}var mf={point:{value:new We(0,0,0,0)}};function In(n){let t=n.onBeforeCompile;n.onBeforeCompile=i=>{t(i),i.uniforms.uFocus=mf.point,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=n.customProgramCacheKey;return n.customProgramCacheKey=()=>e()+"|see",n}function Zi(n,t,e){let i=new Xe(n,ci(t),e.length),s=new ee,r=new Ge,o=new C(0,1,0);return e.forEach(({x:a,y:l=0,z:c,turn:h=0,size:u=1,tall:f=u,color:d},p)=>{i.setMatrixAt(p,s.compose(new C(a,l,c),r.setFromAxisAngle(o,h),new C(u,f,u))),d&&i.setColorAt(p,new Gt(d))}),i.computeBoundingSphere(),i}function Zd(n){let t=new Cn({uniforms:{uTime:ti},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(n.rx/ge).toFixed(3)}, ${(n.ry/ge).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new Jn(1,56).rotateX(-Math.PI/2).scale(n.rx/ge,1,n.ry/ge),i=new yt(e,t);return i.position.set(dt(n.x),.035,Et(n.y)),i}function $i(n,{width:t=256,height:e=72,ink:i="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,t,e),a.fillStyle=i,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(n,t/2,e/2+2,t-12);let l=new Ci(o);return l.colorSpace=nn,new Qe({map:l})}function bv(n){let t=Vn[n].color,e=new Gt(t),i="#"+e.clone().lerp(new Gt("#ffffff"),.3).getHexString(),s=[[_t(.98,1,.1,0,.6,0,36),"#c98f5b"],[_t(.88,.88,.03,0,.66,0,36),t],[_t(.68,.68,.012,0,.68,0,36),i],[_t(.64,.64,.014,0,.681,0,36),t],[_t(.12,.17,.56,0,.3,0),"#a87148"],[_t(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(n==="baucua"&&s.push([_t(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new he(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[Xt(.05,0,r+.28,0),"#f3c45b"]),n==="loto"&&(s.push([ft(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[ft(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[_t(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((o,a)=>s.push([Xt(.065,Math.cos(a*1.26)*.085,r+.22,-.15+Math.sin(a*1.26)*.085,10),o]))),n==="blackjack"||n==="tienlen"){s.push([ft(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[ft(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let o=0;o<4;o++)s.push([ft(.2,.01,.28).rotateY((o-1.5)*-.3).translate(.05+o*.16,r+.012+o*.008,.06+Math.abs(o-1.5)*.05),o%2?"#fffdf5":"#fff5dd"])}return xt(s)}var vv=n=>xt([[_t(.25,.22,.08,0,.26,0),"#b77d50"],[new he(.24,16,8).scale(1,.28,1).translate(0,.31,0),n],...[0,1,2].map(t=>[_t(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function Ev(n,t,e,i,s,r){let o=new Hn([new Dt(-n/2,0),new Dt(n/2,0),new Dt(0,t)]);return new Ii(o,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(i,s,r-(e-.16)/2)}function Sv(n){let t=new ye,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let u=(l+.5)/5;e.push([ft(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-u*1.32),1.32+u*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let i=new yt(xt([[ft(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[ft(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[Ev(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[ft(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[ft(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[ft(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[ft(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[ft(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[Xt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[ft(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[ft(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[Xt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[Xt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[ft(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),Jt({vertexColors:!0})),s=new Qe({color:"#9fd8e0"}),r=new yt(xt([-.76,.76].map(l=>[ft(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),o=new yt(xt([-.76,.76].flatMap(l=>[[ft(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[ft(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),Jt({vertexColors:!0})),a=new yt(n.geometry["prop-heart"],Jt({vertexColors:!0,rim:.4}));return a.scale.setScalar(1.35),a.position.set(0,1.5,.92),t.add(i,r,o,a),t.position.set(dt(dn.x),0,Et(dn.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:a}}function wv(n){let t=new ye,e=[];for(let a=0;a<8;a++){let l=-1.05+a*.3,c=a%2?"#fff6e2":"#ef7a63";e.push([ft(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[Xt(.15,l,2.11,.62,10),c])}let i=n.geometry["prop-fish"],s=new yt(xt([[ft(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[ft(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(a=>[ft(.46,.5,.05,a,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(a=>[[_t(.05,.055,2.32,a,1.16,.55,9),"#96633f"],[_t(.05,.055,2.5,a,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(a=>[ft(.7,.16,.46,a,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(a=>[ft(.6,.05,.36,a,.95,.32,.02),"#eefaff"])]),Jt({vertexColors:!0}));t.add(s);let r=Jt({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([a,l],c)=>{let h=new yt(i,r);h.position.set(a,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let o=new yt(new tn(1.15,.32),$i("QU\u1EA6Y H\xC0NG"));return o.position.set(0,.42,.655),t.add(o),t.position.set(dt(_i.x),0,Et(_i.y)-.55),t}function Tv(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},n}function bg(n,{detail:t=1}={}){let e=new ye,i=df(5),s=new yt(new tn(Rs.width,Rs.depth).rotateX(-Math.PI/2),Tv(new Li({map:_g(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=Jt({vertexColors:!0}),o=In(Jt({vertexColors:!0,sway:.022,rim:.34})),a=In(Jt({vertexColors:!0})),l=t<1?new Proxy(n.geometry,{get:(F,I)=>F[I+"-far"]??F[I]}):n.geometry,c=_r.map(([F,I],B)=>({x:dt(F),z:Et(I),turn:i()*6,size:(I>380?.62:.78)+i()*.12,pink:B%3!==1}));e.add(Zi(l["prop-trunk"],a,c),Zi(l["prop-sakura"],o,c.filter(F=>F.pink)),Zi(l["prop-leafy"],o,c.filter(F=>!F.pink)));let h=c.filter(F=>!F.pink).flatMap(F=>Array.from({length:7},()=>{let I=i()*6.28,B=i();return{x:F.x+Math.cos(I)*F.size*(1.05-B*.3),y:F.size*(1.5+B),z:F.z+Math.sin(I)*F.size*(1.05-B*.3),size:.1}}));e.add(Zi(Xt(1,0,0,0,9),In(Jt({color:"#ec5b4d"})),h));let u=[],f=[];for(let F=0;F<34;F++){let I=F%2?1:-1;u.push(F<22?{x:-11.6+F*1.12,z:-7.35-i()*.5,turn:i()*6,size:.8+i()*.5}:{x:I*(11.9+i()*.5),z:-6+(F-22)*1.05,turn:i()*6,size:.8+i()*.5})}for(let F=0;F<30;F++){let I=F/30*Math.PI*2;f.push({x:dt(rn.x+Math.cos(I)*(rn.rx+7)),z:Et(rn.y+Math.sin(I)*(rn.ry+7)),turn:i()*6,size:.38+i()*.3})}let d=({x:F,z:I})=>Math.hypot(F-dt(li.top),I+7)>2&&Math.hypot(F-11.5,I-Et(li.right))>2&&Math.hypot(F+11.5,I-Et(li.left))>2;e.add(Zi(l["prop-bush"],o,u.filter(d)),Zi(l["prop-rock"],r,f));let p=(F,I,B,K,lt)=>new xn(F,I,B).translate(K,lt,0),y=xt([[_t(.06,.075,.72,0,.34,0,8),"#d9a46c"],[Xt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,x=(F,I,B,K)=>{let lt=Math.max(1,Math.round((I-F)/g));for(let Y=0;Y<lt;Y++){let W=F+(I-F)*Y/lt;m.push(K?{x:B,z:W+g,turn:K}:{x:W,z:B})}},_=1.05;for(let[F,I]of[["top",-6.3],["bottom",6.3]]){let B=dt(li[F]);x(-10.55,B-_,I,0),x(B+_,10.55,I,0)}for(let[F,I]of[["left",-10.55],["right",10.55]]){let B=Et(li[F]);x(-6.3,B-_,I,Math.PI/2),x(B+_,6.3,I,Math.PI/2)}e.add(Zi(y,r,m));let b=ta([-.05,0,.05].map((F,I)=>new Me(.022,.17+I%2*.07,3).translate(F,.09,I%2*.03))),w=Array.from({length:5},(F,I)=>[new he(.052,5,2).scale(1,.45,1).translate(Math.cos(I*1.257)*.06,.2,Math.sin(I*1.257)*.06),"#ffffff"]),E=xt([...w,[Xt(.036,0,.215,0,4),"#ffc845"],[_t(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),M=[],S=[];for(;M.length<620*t;){let F=i()*960-30,I=i()*600-20;Yd(F,I)&&M.push({x:dt(F),z:Et(I),turn:i()*6,size:.8+i()*.7,color:i()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let F=30+i()*840,I=30+i()*500;if(!Yd(F,I))continue;let B=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(i()*4)];for(let K=0;K<3;K++)S.push({x:dt(F+i()*26),z:Et(I+i()*20),turn:i()*6,size:.8+i()*.5,color:B})}e.add(Zi(b,Jt({sway:.35,rim:.1}),M),Zi(E,Jt({vertexColors:!0,sway:.16,rim:.1}),S));let P=Zd(rn);e.add(P);let A=xt([[new Kt(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[Xt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[Xt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(Zi(A,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([F,I,B],K)=>({x:dt(rn.x+F),y:.05,z:Et(rn.y+I),size:B,turn:K*2}))));let R=xt([...[0,1,2].map(F=>[_t(.012,.018,.7+F*.12,(F-1)*.1,.35,F%2*.08,5),"#6fa650"]),...[0,1,2].map(F=>[new wn(.04,.13,3,7).translate((F-1)*.1,.72+F*.1,F%2*.08),"#9b6a45"])]);e.add(Zi(R,Jt({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([F,I],B)=>({x:dt(rn.x+F),z:Et(rn.y+I),turn:B,size:1}))));let U=[0,1,2].map(F=>{let I=new yt(l["prop-fish"],r);return I.scale.setScalar(1.05-F*.15),e.add(I),I}),N=[];for(let[F,I]of Object.entries(Vn)){let B=new yt(bv(F),r);B.position.set(dt(I.x),0,Et(I.y)),e.add(B);for(let K=0;K<I.capacity;K++){let lt=gl(I,K,I.capacity);N.push({x:dt(lt.x),z:Et(lt.y),color:I.color})}}e.add(Zi(vv("#fff1dc"),r,N.map(({color:F,...I})=>I)));let z=Sv(n);e.add(z.group,wv(n));let H=new yt(xt([[ft(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[ft(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[ft(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[ft(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(F=>[[ft(.09,.42,.46,F,.21,0,.03),"#96633f"],[ft(.09,.66,.08,F,.72,-.31,.03),"#96633f"]])]),r);H.position.set(dt(415),0,Et(80));let q=new yt(xt([[_t(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[_t(.15,.18,.1,0,.05,0,12),"#5c5a63"],[_t(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[_t(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);q.position.set(dt(448),0,Et(78));let V=new yt(new he(.14,12,9).translate(0,2.12,0),new Qe({color:"#ffe9a3"}));return V.position.copy(q.position),e.add(H,q,V),e.traverse(F=>{F.isMesh&&(F.matrixAutoUpdate=U.includes(F)||F===z.heart,F.updateMatrix())}),{group:e,update(F,I){U.forEach((K,lt)=>{let Y=F/(4200+lt*900)+lt*2.1,W=.42+lt*.16;K.position.set(dt(rn.x)+Math.cos(Y)*rn.rx/ge*W,-.1,Et(rn.y)+Math.sin(Y)*rn.ry/ge*W),K.rotation.y=-Y+Math.sin(F/160+lt)*.12});let B=I.houseActive?1.35+Math.abs(Math.sin(F/170))*.35:1.35+Math.sin(F/900)*.04;z.heart.scale.setScalar(B),z.glass.color.set(I.houseActive||I.visitors.length?"#ffd978":"#9fd8e0")}}}var na=1e3,vi={left:Ie.left-na,top:Ie.top-na,width:Ie.right-Ie.left+na*2,height:Ie.bottom-Ie.top+na*2},Av=(n,t)=>Tn.some(e=>Math.abs(n-e.x)<122&&Math.abs(t-e.y-31)<123)||Math.abs(n-Es.x)<100&&Math.abs(t-Es.y)<84,Rv=(n,t,e=1.16)=>Math.hypot((n-pn.x)/pn.rx,(t-pn.y)/pn.ry)<e,Cv=(n,t)=>n>-14&&n<yi+14&&t>-14&&t<Mi+14;function Pv(n){let t=n<1?16:12,e=Math.ceil(vi.width/t),i=Math.ceil(vi.height/t),s=new Uint8Array(e*i*4),r=Object.fromEntries(Object.entries(xi).map(([u,{color:f}])=>[u,new Gt(f).convertLinearToSRGB().toArray()])),o=Object.values(xi).filter(({r:u})=>u),a=(u,f,d)=>{let p=Math.min(1,Math.max(0,(d-u)/(f-u)));return p*p*(3-2*p)},l=Je(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let u=0;u<i;u++)for(let f=0;f<e;f++){let d=vi.left+(f+.5)*t,p=vi.top+(u+.5)*t,y=[0,0,0],m=(u*e+f)*4,g=Math.sin(p/130)*46,x=Math.sin(d/150)*46;for(let[w,E]of c)r[Ss({x:d+w+g,y:p+E+x})].forEach((M,S)=>{y[S]+=M/c.length});let _=(.97+l()*.05)*255,b=.8*Math.max(0,...o.map(w=>1-a(w.r*.5,w.r+24,Math.hypot(d-w.x,p-w.y))));for(let w=0;w<3;w++)s[m+w]=Math.min(255,y[w]*_*(1+b*.05)+b*[13,13,4][w]);s[m+3]=Math.min(255,Mr(d,p,128)*2)}let h=new is(s,e,i);return h.magFilter=h.minFilter=Rn,h.needsUpdate=!0,h}function Iv(){let n=Je(5),t=new Uint8Array(256*256*4);for(let i=0;i<t.length;i+=4)t.fill(n()*256,i,i+4);let e=new is(t,256,256);return e.wrapS=e.wrapT=So,e.magFilter=e.minFilter=Rn,e.needsUpdate=!0,e}function Lv(n){let t=new Li({color:"#ffffff"}),e={value:Pv(n)},i={value:Iv()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=i,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${ge}. + vec2(${yi/2}., ${Mi/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${vi.left}., ${vi.top}.)) / vec2(${vi.width}., ${vi.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${pn.x}., ${pn.y}.)) / vec2(${pn.rx}., ${pn.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${$r-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${vs.base}.${vs.waves.map(([u,f])=>` + sin(at.x / ${f}.) * ${u}.`).join("")}), distance(at, vec2(${Ye.x}., ${Ye.y}.)) - ${Ye.r}.);
        float dry = smoothstep(${$r-40}., ${$r+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,o,a]=[dt(vi.left),dt(vi.left+vi.width),Et(vi.top),Et(vi.top+vi.height)],l={x:11.2,z:6.9},c=new yt(ta([[s,r,o,-l.z],[s,r,l.z,a],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,u,f,d])=>new tn(u-h,d-f).rotateX(-Math.PI/2).translate((h+u)/2,0,(f+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function Dv(){let n=Je(31),t=[],e=xi.beach.tree;for(let i=Ie.top-560;i<Ie.bottom+380;i+=84)for(let s=Ie.left-620;s<Ie.right+620;s+=92){if(s>Ie.left+10&&s<Ie.right-10&&i>Ie.top+10&&i<Ie.bottom-10)continue;let r={x:s+(n()-.5)*60,y:i+(n()-.5)*54,size:1+n()*.5,turn:n()*6.28},o=xi[Ss(r)].tree??"leafy";(o!==e||r.y<kn(r.x)-90)&&t.push({...r,kind:o})}return t}var Nv=()=>xt([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([n,t,e,i],s)=>{let r=(s-2)*.035,o=[];for(let a=0;a<e;a+=.55)o.push([new Kt(i*.93,i,.53,7,1,a+.55<e).translate(n+r*a,a+.27,t),s%2?"#8cc65a":"#7ab84e"],[new Kt(i*1.12,i*1.12,.05,7,1,!0).translate(n+r*a,a+.53,t),"#c5e08a"]);for(let a=0;a<7;a++){let l=a*2.4+s,c=e*(.52+a*.075),h=.24+a%3*.07;o.push([new he(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(n+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),a%2?"#6fb34b":"#9bd062"])}return o})),Uv=()=>xt([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([n,t,e,i],s)=>[[new Kt(i*.9,i,e,4,1,!0).translate(n,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let o=r*1.7+s,a=e*(.55+r*.13);return[new zn(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-o).translate(n+Math.cos(o)*.3,a,t+Math.sin(o)*.3),r%2?"#6fb34b":"#9bd062"]})])),Fv=()=>xt([[new Kt(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,i)=>[new zn(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(i/7*6.283).translate(.92,2.62,0),i%2?"#58b26a":"#6cc77a"])]),Ov=8.5;function ei(n,t,e,{tall:i=2.6,wide:s=1.4,far:r=!1}={}){let o=(m,g,x,_)=>{let b=new Xe(m,ci(g),_);return b.customDepthMaterial=Wn.repeated,b.frustumCulled=!1,b.count=0,b.visible=!1,b.castShadow=!!x,b},a=n.map(([m,g,x])=>o(m,g,x,e)),l=r?n.map(([m,g,,x])=>o(x??m,g,!1,e*3)):[],c=new ee,h=new Ge,u=new C(0,1,0),f=new C,d=new C,p=new Gt,y=new ui;return{meshes:[...a,...l],refill(m){let g=0,x=0;for(let _ of typeof t=="function"?t(m):t){let b=dt(_.x),w=Et(_.y),E=_.size??1;if(Math.abs(b-m.x)>m.wide||w<m.z-m.deep||w>m.z+m.near)continue;y.center.set(b,i*E*.5,w),y.radius=Math.max(i*.5,s)*E+m.slack;let M=m.frustum.intersectsSphere(y),S=!r||Math.hypot(b-m.x,w-m.z)<Ov;if(!(!M&&!(r&&S&&a[0].castShadow))&&!(S?g>=e:x>=e*3)){c.compose(f.set(b,_.h??0,w),h.setFromAxisAngle(u,_.turn??0),d.setScalar(E));for(let P of S?a:l)P.setMatrixAt(S?g:x,c),_.color&&P.setColorAt(g,p.set(_.color));S?g++:x++}}for(let _ of a)_.count=g;for(let _ of l)_.count=x;for(let _ of[...a,...l])_.visible=_.count>0,_.visible&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,_.count*16),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.clearUpdateRanges(),_.instanceColor.addUpdateRange(0,_.count*3),_.instanceColor.needsUpdate=!0))}}}function Bv(){let t=Ie.left-na,e=Ie.right+na,i=vs.base-70,s=Ie.bottom+1500,r=new Cn({uniforms:{uTime:ti,uAir:{value:new Gt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${ge}. + vec2(${yi/2}., ${Mi/2}.);
        float line = at.y - (${vs.base}.${vs.waves.map(([a,l])=>` + sin(at.x / ${l}.) * ${a}.`).join("")});
        float tide = min(line, distance(at, vec2(${Ye.x}., ${Ye.y}.)) - ${Ye.r}.);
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
      }`}),o=new yt(new tn((e-t)/ge,(s-i)/ge).rotateX(-Math.PI/2).translate(dt((t+e)/2),.02,Et((i+s)/2)),r);return o.renderOrder=1,o}var zv=()=>{let n=[],t=0,e=0;for(let i=0;i<8;i++){let s=i*.035;n.push([new Kt(.13-i*.007,.15-i*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),i%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let i=0;i<8;i++){let s=i/8*6.283;for(let r=0;r<4;r++)n.push([new he(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(i+r)%2?"#58b26a":"#6cc77a"])}for(let[i,s]of[[.14,.1],[-.12,.12],[.02,-.15]])n.push([Xt(.11,t+i,e-.08,s,8),"#8a5a3a"]);return xt(n)},Hv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},kv=[Fn.wall,...Object.values(Wi).flatMap(({yard:n})=>n?[n]:[])],Gv=(n,t)=>kv.some(([e,i,s,r])=>n>e-24&&n<s+24&&t>i-24&&t<r+40),Vv=[];function vg(n,t,e,i){let r=new Map,o=(l,c)=>{let h=l*4096+c,u=r.get(h);return u||(u=[...a(l,c)],r.set(h,u.length?u:Vv)),u};function*a(l,c){let h=Je(l*73856093^c*19349663^e*1e3),u=(l+h())*44,f=(c+h())*44,d=Ss({x:u,y:f}),p=Hv[d];if(!p||Cv(u,f)||h()>e*p.many*t||Mr(u,f,40)<31||Rv(u,f)||Av(u,f)||d==="park"&&(Gv(u,f)||Rd({x:u,y:f}).off<70))return;let y=p[n],m=new Gt(y[Math.floor(h()*y.length)]);for(let g=n==="bloom"?3:2;g;g--)yield{x:u+(h()-.5)*30,y:f+(h()-.5)*26,turn:h()*6,size:i*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),u=Math.min(12,l.near),f=Math.floor(Fi(l.x-c)/44),d=Math.ceil(Fi(l.x+c)/44),p=Math.floor(As(l.z-h)/44),y=Math.ceil(As(l.z+u)/44);for(let m=p;m<=y;m++)for(let g=f;g<=d;g++)yield*o(g,m)}}var Eg={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},Sg={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function Wv(n){let t=[],e=(Pn.bottom-Pn.top)/ge;for(let s=0;s*.32<e;s++)t.push([ft(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([_t(.07,.08,.9,r,.1,s,8),"#96633f"],[Xt(.085,r,.56,s,7),"#e8b679"]);let i=new yt(xt(t),n);return i.position.set(dt(Pn.x),0,Et(Pn.top)),i.castShadow=i.receiveShadow=!0,i}function Xv({x:n,y:t,turn:e,text:i}){let s=new ye;s.add(new yt(xt([...[-1.12,1.12].flatMap(o=>[[_t(.13,.16,2.3,o,1.15,0,10),"#b77d4f"],[Xt(.2,o,2.36,0,10),"#e8b679"],[_t(.2,.24,.16,o,.08,0,10),"#96633f"]]),[ft(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[ft(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(o,a)=>[Xt(.12+a%3*.03,-1.15+a*.165,2.2+Math.sin(a/14*Math.PI)*.22,a%2*.08-.04,8),a%4===1?"#ffb3cb":a%4===3?"#ffe07a":"#7dbf58"])]),Jt({vertexColors:!0})));let r=$i(i,{width:384,height:88,font:"bold 46px system-ui"});for(let o of[0,Math.PI]){let a=new yt(new tn(1.76,.4),r);a.position.set(0,1.68,o?-.05:.09),a.rotation.y=o,s.add(a)}return s.position.set(dt(n),0,Et(t)),s.rotation.y=e,s}function wg(n,t,e,{detail:i=1}={}){let s=new ye,r=i<1?new Proxy(n.geometry,{get:(I,B)=>I[B+"-far"]??I[B]}):n.geometry,o=In(Jt({vertexColors:!0})),a=In(Jt({vertexColors:!0})),l=Jt({vertexColors:!0}),c=In(Jt({vertexColors:!0,sway:.02,rim:.3})),h=In(Jt({vertexColors:!0,sway:.035,rim:.2})),u=[...sf,...Dv()],f=I=>u.filter(B=>B.kind===I),d=_t(.16,.24,.9,0,.4,0,9),p=ta([-.06,0,.06].map((I,B)=>new Me(.026,.2+B%2*.1,3).translate(I,.1,B%2*.03))),y=xt([...Array.from({length:5},(I,B)=>[new he(.056,5,2).scale(1,.45,1).translate(Math.cos(B*1.257)*.065,.22,Math.sin(B*1.257)*.065),"#ffffff"]),[Xt(.038,0,.235,0,4),"#ffc845"],[_t(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],x=[],_=Je(23);for(let{x:I,y:B,r:K}of Object.values(xi))if(K)for(let lt=0;lt<16;lt++){let Y=_()*6.28,W=K+8+_()*46,ot={x:I+Math.cos(Y)*W,y:B+Math.sin(Y)*W*.96,turn:_()*6,size:.5+_()*.6};Mr(ot.x,ot.y)>46&&(lt%3?g:m).push(ot)}for(let I=0;I<40;I++){let B=Ie.left+60+_()*(Ie.right-Ie.left-120);m.push({x:B,y:kn(B)+14+_()*26,turn:_()*6,size:.35+_()*.55})}for(let I=0;I<22;I++){let B=I/22*6.283+_()*.2;m.push({x:Ye.x+Math.cos(B)*(Ye.r+6),y:Ye.y+Math.sin(B)*(Ye.r+4),turn:_()*6,size:.45+_()*.5})}for(let I=0;I<34;I++){let B=I/34*6.283;m.push({x:pn.x+Math.cos(B)*(pn.rx+14),y:pn.y+Math.sin(B)*(pn.ry+12),turn:_()*6,size:.5+_()*.45})}for(let I of f("shroom"))for(let B=0;B<3;B++){let K=_()*6.28;x.push({x:I.x+Math.cos(K)*40,y:I.y+Math.sin(K)*36,turn:K,size:.9+_()*1.3})}let b=I=>n.geometry[I+"-far"],w={far:!0,tall:3.4,wide:1.6},E=[r["prop-trunk"],o,!0,b("prop-trunk")],M=[ei([[d,S(),!0,d],[r["prop-pine"],c,!0,b("prop-pine")]],f("pine"),60,w),ei([[Nv(),h,!0,Uv()]],f("bamboo"),50,{...w,tall:4}),ei([E,[r["prop-maple"],c,!0,b("prop-maple")]],f("maple"),60,w),ei([[r["prop-shroom"],a,!0,b("prop-shroom")]],f("shroom"),50,w),ei([[r["prop-acacia"],c,!0,b("prop-acacia")]],f("acacia"),40,w),ei([E,[r["prop-leafy"],c,!0,b("prop-leafy")]],f("leafy"),50,w),ei([[zv(),c,!0,Fv()]],[...f("palm"),{x:Ye.x-34,y:Ye.y-30,size:1.15,turn:1},{x:Ye.x+38,y:Ye.y-14,size:.95,turn:4}],30,w),ei([[b("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),ei([[b("prop-bush"),Jt({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),ei([[r["prop-morel"],l,!1]],x,60,{tall:.8,wide:.4}),ei([[p,Jt({sway:.3,rim:.1}),!1]],vg("tuft",i,.5,1.05),900,{tall:.3,wide:.2}),ei([[y,Jt({vertexColors:!0,sway:.16,rim:.1}),!1]],vg("bloom",i,.13,1),320,{tall:.3,wide:.2})];function S(){return In(Jt({color:"#94694c"}))}for(let{meshes:I}of M)s.add(...I);let P=Bv();s.add(Lv(i),Zd(pn),P,Wv(l));let A=[{x:li.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:li.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:li.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:li.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let I of A)s.add(Xv(I));let R=[0,1,2,3].map(I=>{let B=new yt(r["prop-fish"],l);return B.scale.setScalar(1.5-I*.2),B.visible=!1,s.add(B),B});t.add(s);let U={x:1e9,z:1e9},N=new di,z=new ee,H=1.7,q=[],V=new Gt(Eg.village),F=new Gt;return{group:s,air:V,update(I,B,K,lt,Y,W){let ot={x:K.x,z:K.z,...W,tilt:K.tilt??0,slack:H};K.reach&&Object.assign(ot,{wide:K.reach,deep:K.reach,near:K.reach});let bt=Math.hypot(ot.x-U.x,ot.z-U.z);if((!q.length&&(bt>1.3||Math.abs(ot.wide-U.wide)>.8||Math.abs(ot.tilt-U.tilt)>.06)||bt>4)&&(Object.assign(U,ot),ot.frustum=N.setFromProjectionMatrix(z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),q=M.map(rt=>()=>rt.refill(ot)),bt>4||K.filming)){for(let rt of q)rt();q=[]}for(let rt of q.splice(0,3))rt();let Nt=Ss({x:Fi(K.x),y:As(K.z)});if(V.lerp(F.set(Eg[Nt]),1-Math.exp(-I*1.4)),P.material.uniforms.uAir.value.copy(V),P.visible=K.z>20||K.reach>40,!lt&&Sg[Nt]&&Math.random()<I*(Nt==="maple"?9:5)){let rt=Sg[Nt],Bt=rt[Math.floor(Math.random()*rt.length)],Pt=K.x+(Math.random()-.4)*16,St=K.z+(Math.random()-.6)*10;Nt==="mushroom"?e.add("puff",Pt,.3+Math.random()*1.6,St,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:Bt}):e.add("flake",Pt,5,St,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:Bt})}Math.abs(K.x-dt(pn.x))<20&&R.forEach((rt,Bt)=>{let Pt=B/(5200+Bt*1100)+Bt*1.7,St=.3+Bt*.15;rt.position.set(dt(pn.x)+Math.cos(Pt)*pn.rx/ge*St,-.12,Et(pn.y)+Math.sin(Pt)*pn.ry/ge*St),rt.rotation.y=-Pt});let At=Math.abs(K.x-dt(pn.x))<20;for(let rt of R)rt.visible=At}}}var ni=6e4,$s={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:ni},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*ni},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*ni},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*ni},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*ni},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*ni},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*ni},sweetpotato:{label:"Khoai lang",icon:"\u{1F360}",seed:3,sell:9,grow:3.5*ni},chili:{label:"\u1EDAt",icon:"\u{1F336}\uFE0F",seed:4,sell:12,grow:5*ni},pineapple:{label:"D\u1EE9a",icon:"\u{1F34D}",seed:7,sell:19,grow:8*ni},dragonfruit:{label:"Thanh long",icon:"\u{1F409}",seed:9,sell:28,grow:12*ni},lavender:{label:"O\u1EA3i h\u01B0\u01A1ng",icon:"\u{1FABB}",seed:4,sell:10,grow:4.5*ni,calm:!0},grape:{label:"Nho",icon:"\u{1F347}",seed:14,sell:13,grow:5*ni,place:"vine",harvests:3},passion:{label:"Chanh d\xE2y",icon:"\u{1F7E3}",seed:18,sell:18,grow:7.5*ni,place:"vine",harvests:3},orange:{label:"Cam",icon:"\u{1F34A}",seed:45,sell:6,grow:20*ni,place:"tree",gives:4},mango:{label:"Xo\xE0i",icon:"\u{1F96D}",seed:60,sell:8,grow:20*ni,place:"tree",gives:4}},qv=3;var Yv=Object.fromEntries(Object.entries($s).filter(([,{place:n}])=>n!=="tree").map(([n,{label:t,icon:e,sell:i}])=>["giant-"+n,{label:t+" kh\u1ED5ng l\u1ED3",icon:"\u{1F31F}"+e,sell:i*qv}])),$d={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12},coral:{label:"San h\xF4 r\u1EE5ng",icon:"\u{1FAB8}",sell:3,region:"reef"},pearl:{label:"Ng\u1ECDc trai",icon:"\u{1FAE7}",sell:5,region:"kelp"},oldcoin:{label:"\u0110\u1ED3ng ti\u1EC1n c\u1ED5",icon:"\u{1FA99}",sell:7,region:"wreck"},mountainherb:{label:"Th\u1EA3o m\u1ED9c n\xFAi",icon:"\u{1F331}",sell:3,region:"camp"},edelweiss:{label:"Hoa nhung tuy\u1EBFt",icon:"\u{1F4AE}",sell:5,region:"spring"},quartz:{label:"Th\u1EA1ch anh",icon:"\u{1F4A0}",sell:7,region:"cave"}},Zv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([n,[t,e]])=>["meat-"+n,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),UT={...$s,...$d,...Zv,...Yv};var $v=6,no=9,gf=no+2;var Jd=n=>n>=no,Kd=(n,t)=>Jd(t)||t<(n??$v);function jd(n,t){if(!n)return null;let{grow:e,place:i}=$s[n.crop],s=n.auto||i==="tree",r=n.pest?e*n.pest:e,o=Math.min(r,n.growth+Math.max(0,(s?t:Math.min(t,n.wetUntil))-n.at)),a=o>=e,l=!!n.pest&&o>=r;return{growth:o,share:o/e,ripe:a,worm:l,dry:!a&&!s&&t>=n.wetUntil,left:e-o}}function Tg(n,t,e){if(!n)return e?"sow":null;let i=jd(n,t);return i.ripe?e?"harvest":null:i.worm?"worm":i.dry?"water":null}var Ji=(n,t,e,i,s=.16,r=.7,o="#6fb84d")=>[new he(1,5,3).scale(s,.03,s*.4).translate(s*.8,0,0).rotateZ(r).rotateY(i).translate(n,t,e),o],ln=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),ls=(n,t,e,i,s=1,r=1,o=1)=>new he(n,7,5).scale(s,r,o).translate(t,e,i),Ag=(n,t)=>()=>Array.from({length:16},(e,i)=>{let s=-.56+i%8*.16,r=i<8?.98:.56;return Ji(s,r,.02,i*2.1,.2,.5-i%3*.5,i%2?n:t)}),Rg=(n,t)=>()=>[[_t(.09,.14,.95,0,.47,0,7),"#94694c"],...[[0,1.62,0,.52],[.4,1.25,.1,.42],[-.4,1.28,-.05,.43],[.05,1.22,.38,.4],[-.05,1.25,-.38,.4]].map(([e,i,s,r],o)=>[new he(r,9,7).translate(e,i,s),o%2?n:t])],Cg=(n,t,e)=>()=>ln(9,(i,s)=>{let r=.66-s%3*.06,o=1.08+s%3*.32;return[ls(.1,Math.sin(i)*r,o,Math.cos(i)*r,1,e,1),s%3?n:t]}),xf=[[0,0]],Jv={carrot:[()=>ln(7,(n,t)=>Ji(0,.04,0,n,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new Me(.1,.26,7).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[ls(.1,0,.15,0),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>ln(9,(n,t)=>Ji(0,.08,0,n,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a")),()=>ln(5,n=>[new Me(.075,.15,6).rotateX(Math.PI).translate(Math.cos(n)*.22,.12,Math.sin(n)*.22),"#f0455a"]).concat(ln(5,n=>[new zn(.055).translate(Math.cos(n)*.22,.2,Math.sin(n)*.22),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[_t(.02,.03,.8,0,.4,0,5),"#b98350"],...ln(12,(n,t)=>Ji(0,.16+t*.05,0,n*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>ln(6,(n,t)=>[ls(.095,Math.cos(n)*.17,.24+t%3*.19,Math.sin(n)*.17),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]],!0],corn:[()=>[[_t(.035,.05,1.15,0,.57,0,6),"#7cbb52"],...ln(8,(n,t)=>Ji(0,.15+t*.11,0,n*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[ls(.05,0,1.18,0),"#f3d98b"]],()=>[0,2.6].flatMap((n,t)=>[[ls(.08,0,0,0,1,2,1).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(n),"#ffd447"],[ls(.075,0,0,0,1,1.3,1).rotateZ(-.3).translate(.085,.46+t*.2,0).rotateY(n),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]],!0],sunflower:[()=>[[_t(.03,.045,1.15,0,.57,0,6),"#6fae4a"],...ln(5,(n,t)=>Ji(0,.25+t*.15,0,n*2,.24,.3))],()=>[[new Kt(.15,.13,.08,11).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...ln(12,n=>[new zn(1).scale(.13,.06,.03).translate(.21,0,0).rotateZ(n).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]],!0],pumpkin:[()=>[...ln(7,(n,t)=>Ji(Math.cos(n)*.15,.1,Math.sin(n)*.15,n,.2,.3,t%2?"#5c9f48":"#78b95a")),[new $t(.3,.02,4,12).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...ln(7,n=>[ls(.17,Math.cos(n)*.13,.2,Math.sin(n)*.13),n>3?"#f58a2e":"#ff9b3d"]),[_t(.025,.045,.14,0,.43,0,5),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>ln(8,(n,t)=>Ji(Math.cos(n)*.2,.08,Math.sin(n)*.2,n,.19,.25,t%2?"#4f9c4a":"#6cb65a")),()=>[[new he(.27,13,9).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...ln(6,n=>[new $t(.262,.022,3,9,Math.PI).rotateY(n/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]],sweetpotato:[()=>ln(9,(n,t)=>Ji(Math.cos(n)*.12,.07,Math.sin(n)*.12,n,.19,.2+t%3*.2,t%3?"#6aa84f":"#9a6aa8")),()=>ln(3,(n,t)=>[ls(.095,0,0,0,1.75,1,1).rotateY(n+.4).translate(Math.cos(n)*.2,.07,Math.sin(n)*.2),t?"#c5597c":"#b0486f"]),[[-.4,-.2],[.06,.2],[.42,-.18]]],chili:[()=>[[_t(.02,.03,.42,0,.21,0,5),"#7a9a48"],...ln(11,(n,t)=>Ji(0,.18+t%4*.09,0,n*3,.2,.35,t%2?"#4f9f48":"#70bb58"))],()=>ln(7,(n,t)=>[new Me(.042,.2,5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(n)*.2,.26+t%3*.1,Math.sin(n)*.2),t%4?"#f03b32":"#ff8a2e"]),[[-.42,-.2],[.02,-.22],[.42,-.16],[-.22,.24],[.24,.24]]],pineapple:[()=>ln(11,(n,t)=>[new Me(.045,.42,4).translate(0,.21,0).rotateZ(-.5-t%3*.28).rotateY(n*2).translate(0,.04,0),t%2?"#5b9d6a":"#7cb87a"]),()=>[[new he(.15,8,7).scale(1,1.45,1).translate(0,.4,0),"#f2b23a"],...ln(9,(n,t)=>[new zn(.035).translate(Math.cos(n*2)*.145,.3+t%3*.1,Math.sin(n*2)*.145),"#d98a24"]),...ln(6,(n,t)=>[new Me(.035,.26,4).translate(0,.12,0).rotateZ(-.2-t%2*.35).rotateY(n).translate(0,.59,0),"#67ad5c"])],[[-.4,-.1],[.04,.14],[.44,-.12]]],dragonfruit:[()=>[[_t(.05,.06,.85,0,.42,0,6),"#a97a50"],...ln(7,(n,t)=>[new $t(.26,.045,4,7,2.5).rotateY(-n).translate(Math.cos(n)*.24,.72+t%2*.08,Math.sin(n)*.24),t%2?"#4fa35c":"#6cbb68"])],()=>ln(5,(n,t)=>[[ls(.1,0,0,0,1,1.25,1),"#ff4f93"],...[0,2.1,4.2].map(e=>[new Me(.028,.13,4).rotateZ(-.7).rotateY(e).translate(Math.cos(e)*.09,.07,-Math.sin(e)*.09),"#b9e07a"])].map(([e,i])=>[e.translate(Math.cos(n)*.45,.5+t%2*.22,Math.sin(n)*.45),i])).flat(),[[-.34,0],[.36,.02]],!0],lavender:[()=>ln(8,(n,t)=>[new Kt(.008,.014,.4+t%3*.06,3,1,!0).translate(0,.2,0).rotateZ(-.22).rotateY(n),t%2?"#7fae6a":"#94bf7c"]),()=>ln(8,(n,t)=>[new zn(1).scale(.035,.13,.035).translate(0,.46+t%3*.06,0).rotateZ(-.22).rotateY(n),t%3?"#9a7be0":"#b79bf0"]),[[-.44,-.24],[0,-.26],[.44,-.24],[-.44,.24],[0,.22],[.44,.24]]],grape:[Ag("#5fa548","#86c25e"),()=>[-.45,-.12,.2,.5].flatMap((n,t)=>Array.from({length:7},(e,i)=>[new lr(.055).translate(n+[0,-.06,.06,-.03,.04,0,0][i],.82-[0,0,0,.08,.08,.15,.22][i]-t%2*.3,.1+i%2*.04),i%3?"#7a4fc0":"#9a72dc"])),xf,!0],passion:[Ag("#4f9a55","#79bd63"),()=>[[-.48,.82],[-.2,.42],[.05,.86],[.3,.4],[.52,.78]].flatMap(([n,t],e)=>[[ls(.1,n,t,.11),e%2?"#6f3d86":"#8a4fa0"],[new zn(.04).translate(n,t+.1,.11),"#a9cf6a"]]),xf,!0],orange:[Rg("#4f9f48","#6cb65a"),Cg("#ff9a2e","#ffb14d",1),xf,!0],mango:[Rg("#3f8f4c","#5fae5a"),Cg("#ffb52e","#ff8a4d",1.35),xf,!0]};function Kv(n){let t=["\u{1F4A7}","\u{1F41B}","\u{1FAB5}","\u{1F331}",...Object.values($s).map(({icon:u})=>u)],e=Math.ceil(Math.sqrt(t.length)),i=96,s=document.createElement("canvas");s.width=s.height=e*i;let r=s.getContext("2d");r.strokeStyle="#8b6a4c",r.lineWidth=5,r.font="46px system-ui",r.textAlign="center",r.textBaseline="middle",t.forEach((u,f)=>{let d=f%e*i+48,p=Math.floor(f/e)*i+46;r.fillStyle="#fffdf6",r.beginPath(),r.arc(d,p,38,0,7),r.fill(),r.stroke(),r.fillStyle="#4b3a33",r.fillText(u,d,p+4)});let o=new Ci(s),a=new tn(1,1),l=new ar(new Float32Array(n*2),2);o.colorSpace=nn,a.setAttribute("aCell",l);let c=new Xe(a,new Cn({uniforms:{uMap:{value:o},uSide:{value:e},uTime:ti},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,fragmentShader:`varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; 
#include <colorspace_fragment>
}`}),n);c.frustumCulled=!1,c.renderOrder=4,c.count=0;let h=new ee;return{mesh:c,begin(){c.count=0},add(u,f,d,p){let y=t.indexOf(u),m=c.count++;l.setXY(m,y%e,Math.floor(y/e)),c.setMatrixAt(m,h.makeTranslation(f,d,p))},end(){c.visible=c.count>0,c.instanceMatrix.needsUpdate=l.needsUpdate=!0}}}function jv(){let n=new ye,t=Jt({vertexColors:!0}),e=(s,r,o)=>{let a=new Hn([new Dt(-s/2,0),new Dt(s/2,0),new Dt(s*.34,r*.62),new Dt(0,r),new Dt(-s*.34,r*.62)]);return new Ii(a,{depth:o,bevelEnabled:!1}).translate(0,0,-o/2)};n.add(new yt(xt([[ft(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[ft(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[ft(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[ft(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[ft(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[ft(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[ft(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[ft(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[ft(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[ft(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[_t(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new he(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new $t(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,o])=>[new Kt(.3,.3,.56,14).rotateZ(1.57).translate(s,r,o),"#f0cc6a"])]),t));let i=new yt(xt([...ln(4,s=>[ft(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[Xt(.13,0,0,.03,9),"#b98350"]]),t);return i.position.set(2.05,2.75,.5),n.add(i),n.position.set(dt(Es.x),0,Et(Es.y)),{group:n,mill:i}}var Qv=(n,t,e,i,s,r)=>new xn(n,t,e).translate(i,s,r),tE=()=>xt([[_t(.045,.05,1.5,0,.75,0,6),"#a97a50"],[_t(.035,.035,1.2,0,0,0,6).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[ft(.5,.56,.26,0,.86,0,.1,1),"#5f9fd0"],...[-.34,.34].map(n=>[ft(.44,.2,.22,n,1.02,0,.08,1),"#5f9fd0"]),[Xt(.24,0,1.4,0,10),"#f4d9a0"],[_t(.42,.44,.04,0,1.55,0,13),"#dcae5c"],[_t(.16,.24,.24,0,1.68,0,10),"#e7bd6c"],...[.09,-.09].map(n=>[Xt(.032,n,1.43,.22,5),"#4a3a33"]),[new Me(.035,.13,5).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[Qv(.13,.13,.03,.12,.8,.14),"#ffd35e"]]);function Pg(n,t){let e=new ye,i=Jt({vertexColors:!0}),s=Jt({vertexColors:!0,sway:.04}),r=In(Jt({vertexColors:!0,sway:.02,key:"airy"})),o=xt([[ft(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(B=>[new Kt(.05,.1,1.2,5,1,!0).rotateZ(Math.PI/2).scale(1,.8,1).translate(0,.11,B),"#ffffff"])]),a=xt([[ft(5.5,.05,5.45,0,.005,.775,.02),"#d9b878"],...[-1.93,3.48].map(B=>[ft(5.6,.1,.1,0,.06,B,.04),"#b98350"]),...[-1,1].map(B=>[ft(.1,.1,5.45,B*2.76,.06,.775,.04),"#b98350"])]),l=Tn.length*gf,c=new Xe(a,ci(i),Tn.length),h=new Xe(o,Jt(),Tn.length*no),u=new Xe(xt([[_t(.62,.68,.12,0,.05,0,18),"#ffffff"],[new $t(.64,.06,5,18).rotateX(Math.PI/2).translate(0,.1,0),"#d8c7a4"]]),h.material,Tn.length*2);h.receiveShadow=c.receiveShadow=u.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1;let f=new ee,d=new Ge,p=new C(0,1,0),y=new Gt,m=new C,g=new C,x=(B,K,lt,Y,W,ot,bt)=>B.setMatrixAt(K,f.compose(m.set(lt,Y,W),d.setFromAxisAngle(p,ot),g.setScalar(bt)));Tn.forEach((B,K)=>x(c,K,dt(B.x),0,Et(B.y),0,1));for(let B of[h,u])for(let K=0;K<B.instanceMatrix.count;K++)B.setColorAt(K,y);c.computeBoundingSphere(),e.add(c,h,u);let _=(B,K,lt,Y=s)=>{let W=new Xe(B,Y,K);return W.count=0,W.frustumCulled=!1,W.castShadow=!!lt,W.customDepthMaterial=Wn.repeated,e.add(W),W},b={};for(let[B,[K,lt,Y,W]]of Object.entries(Jv)){let ot=($s[B].place==="tree"?2:no)*Tn.length*Y.length,bt=$s[B].place==="tree"?r:s;b[B]={places:Y,meshes:[_(xt(K()),ot,W,bt),_(xt(lt()),ot,!1,bt)]}}let w=_(xt([...[-.62,.62].map(B=>[_t(.035,.045,1.15,B,.57,0,6),"#a97a50"]),...[1.06,.62].map(B=>[new Kt(.02,.02,1.3,5,1,!0).rotateZ(Math.PI/2).translate(0,B,0),"#c89a66"])]),Tn.length*no,!0),E=_(xt([[_t(.03,.04,.34,0,.17,0,6),"#8fa3b5"],[_t(.09,.05,.06,0,.36,0,8),"#5fb3f0"],[ls(.045,0,.42,0),"#ff9d4d"]]),Tn.length*no),M=new Xe(xt([[_t(.02,.025,.14,0,.07,0,5),"#8ccb62"],Ji(0,.13,0,.3,.1,.4,"#93d468"),Ji(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);M.count=0,M.frustumCulled=!1;let S=xt([[_t(.04,.05,.8,0,.4,0,7),"#96633f"],[ft(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),P=(B,K,lt)=>{let Y=new ye,W=new yt(new tn(1.26,.32));return W.position.set(0,.86,.04),Y.add(new yt(S,i),W),Y.position.set(dt(B),0,Et(K)),Y.scale.setScalar(lt),Y.visible=!1,Y.face=W,e.add(Y),Y},A=Tn.map(({x:B,y:K})=>P(B-88,K-82,1)),R=P(qs.x,qs.top-14,1.25),U=_(tE(),Tn.length,!0),N=Kv(l);U.geometry.scale(.9,.9,.9),e.add(N.mesh);let{group:z,mill:H}=jv();e.add(M,z),z.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),t.add(e);let q=0,V=(B,K,lt)=>Math.abs(B-lt.x)<Math.max(7+Math.max(0,lt.z-K)*.4,lt.reach??0)&&K-lt.z<5.5&&lt.z-K<Math.max(13.5,lt.reach??0);function F(B,K,lt,Y){let W=0,ot=0,bt=0,Nt=0,At=0,rt=0,Bt=Object.fromEntries(Object.keys(b).map(St=>[St,0]));A.forEach(St=>{St.visible=!1}),N.begin();let Pt=new Map(B.fields.map(St=>[St.field,St]));for(let St=0;St<Tn.length;St++){let{id:Lt,beds:st=[],open:Tt,sprinklers:Z=[],scarecrow:ht}=Pt.get(St)??{},X=Lt===lt&&Lt!==void 0;A[St].visible=Lt!==void 0&&V(dt(Tn[St].x),Et(Tn[St].y),Y),ht&&x(U,rt++,dt(Tn[St].x+96),0,Et(Tn[St].y-84),-.25,.8);for(let J=0;J<gf;J++){let et=Td(St,J),at=dt(et.x),wt=Et(et.y),Rt=Jd(J);if(!V(at,wt,Y)||!Kd(Tt,J)&&!(X&&J===Tt))continue;let O=st[J],xe=jd(O,K),fe=Rt?u:h,oe=Rt?bt++:ot++,Ct=!Kd(Tt,J);if(x(fe,oe,at,Ct?-.06:0,wt,0,1),fe.setColorAt(oe,y.set(Rt&&X?"#f0b04c":Ct?"#cbb98a":O?O.fed?xe.dry?"#8a5f45":"#67442f":xe.dry?"#b07b50":"#83593e":X?"#b98358":"#c0946a")),Ct){N.add("\u{1FAB5}",at,.75,wt);continue}if(!Rt&&Z.includes(J)&&x(E,At++,at+.62,.1,wt-.46,0,1),!O){Rt&&X&&N.add("\u{1F331}",at,.8,wt);continue}let{place:Be}=$s[O.crop],{places:ae,meshes:de}=b[O.crop],L=O.times>0;Be==="vine"&&x(w,Nt++,at,.1,wt,0,1),ae.forEach(([It,vt],Vt)=>{let qt=(St*gf+J)*1.3+Vt*2.1,mt=["sunflower","grape","passion"].includes(O.crop)?0:qt;if(xe.share<.16&&!L){W<220&&x(M,W++,at+It,.14,wt+vt,qt,(.7+xe.share*4)*(Rt?2:1));return}let gt=(L?1:.38+.62*Math.min(1,xe.share*1.08))*(Rt?.76:1),Wt=Bt[O.crop]++,le=O.big&&xe.ripe&&!Vt?1.9:1;x(de[0],Wt,at+It,.13,wt+vt,mt,gt),x(de[1],Wt,at+It,.13,wt+vt,mt,gt*le*Math.min(1,Math.max(.001,(xe.share-.55)/.42)))});let T=Tg(O,K,X),Q={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:$s[O.crop].icon}[T];Q&&N.add(Q,at,Rt?1.95:1.25,wt)}}N.end();for(let[St,{meshes:Lt}]of Object.entries(b))for(let st of Lt)I(st,Bt[St]);for(let[St,Lt]of[[M,W],[h,ot],[u,bt],[w,Nt],[E,At],[U,rt]])I(St,Lt);h.instanceColor.needsUpdate=u.instanceColor.needsUpdate=!0}function I(B,K){B.count=K,B.visible=K>0,B.instanceMatrix.needsUpdate=!0}return{refresh(){q=0},update(B,K,lt,Y,W,ot){let bt=e.visible=lt.z>0&&lt.z<38&&lt.x>-28&&lt.x<32||lt.reach>40;if(H.rotation.z=B/1400,bt&&B-q>400){q=B,F(Y,K,ot,lt),R.visible=V(R.position.x,R.position.z,lt),R.face.text||(R.face.text="\u{1F34A} V\u01B0\u1EDDn c\xE2y",R.face.material=$i(R.face.text,{width:320,height:80,font:"bold 38px system-ui"}));for(let{id:Nt,field:At}of Y.fields){let rt=Nt===ot?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":W.get(Nt)??"",{face:Bt}=A[At];Bt.text!==rt&&(Bt.text=rt,Bt.material.map?.dispose(),Bt.material.dispose(),Bt.material=$i(rt,{width:320,height:80,font:"bold 38px system-ui"}))}}}}}var Mn={net:330,left:190,right:470,top:1520,bottom:1645};var Ig=({x:n,y:t},e=0)=>n>Mn.left-e&&n<Mn.right+e&&t>Mn.top-e&&t<Mn.bottom+e;var WT=5*6e4;var Oi={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},yl=Object.entries(Oi).flatMap(([n,{region:t,count:e}])=>Array.from({length:e},(i,s)=>({id:n+"-"+s,kind:n,region:t})));var Qd=9e3,Lg=(n,t,e)=>Je(n*7919+t*104729+e*31)();function Dg(n,t){let{region:e,kind:i}=yl[n],s=xi[e],r=Lg(n,t,1)*Math.PI*2,o=Math.sqrt(Lg(n,t,2))*(s.r-(Oi[i].big?55:20));return{x:s.x+Math.cos(r)*o,y:s.y+Math.sin(r)*o}}function yf(n,t){let e=t+n*2371,i=Math.floor(e/Qd),s=e-i*Qd,r=Dg(n,i),o=Dg(n,i+1),a=Math.hypot(o.x-r.x,o.y-r.y),l=Oi[yl[n].kind].pace,c=Math.min(Qd*.8,a/l*1e3),h=Math.min(1,s/c),u=h<1;return{x:r.x+(o.x-r.x)*h,y:r.y+(o.y-r.y)*h,vx:(o.x-r.x)/(a||1),vy:(o.y-r.y)/(a||1),speed:u?a/c*1e3:0}}var Ng=15e4;function eE(n,t){let e=Je(4712+t.length*97+t.charCodeAt(0)),i=xi[t],s=[];for(let r=0;s.length<8&&r<600;r++){let o=Math.round(i.x+(e()-.5)*1300),a=Math.round(i.y+(e()-.5)*760);!Cd(o,a)||Ss({x:o,y:a})!==t||!(i.zone==="deep"?Gm:Jh)(o,a)||s.some(l=>Math.hypot(l.x-o,l.y-a)<150)||s.push({x:o,y:a,kind:n,region:t})}return s}var xl=(()=>{let n=Je(4711),t=[];for(let[e,{region:i}]of Object.entries($d)){if(!i)continue;let s=xi[i];if(s.zone){t.push(...eE(e,i));continue}for(let r=0,o=0;o<(i==="beach"?5:9)&&r<400;r++){let a=n()*Math.PI*2,l=60+n()*400,c=Math.round(s.x+Math.cos(a)*l),h=Math.round(s.y+Math.sin(a)*l);i==="beach"&&(h<1450||Ys({x:c,y:h})||Ig({x:c,y:h},20)||Math.abs(c-Pn.x)<50)||!Cd(c,h)||t.some(u=>Math.hypot(u.x-c,u.y-h)<70)||(t.push({x:c,y:h,kind:e,region:i}),o++)}}return t})();function Ug(n,t){let e=Math.floor((t+n*13007)/(xi[xl[n].region].zone?Ng*2.4:Ng));return{cycle:e,kind:Je(n*599+e*8191)()<.09?"crystal":xl[n].kind}}var nE=900;var Fg=n=>n/nE*1e3;function Og(n,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...yf(n,t),speed:0,gone:!0};let i=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!i||t<i.start||t>=i.back)return yf(n,t);let s=t<i.end,r=s?i.to:yf(n,i.back),o=s?i:i.to,a=s?i.start:i.end,l=s?i.end:i.back,c=(t-a)/(l-a),h=Math.hypot(r.x-o.x,r.y-o.y);return{x:o.x+(r.x-o.x)*c,y:o.y+(r.y-o.y)*c,vx:(r.x-o.x)/(h||1),vy:(r.y-o.y)/(h||1),speed:h/(l-a)*1e3,scared:s}}var iE={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},Bg=(n,t,e,i)=>new he(n,12,9).translate(t,e,i);function zg(n,t){let e=In(Jt({vertexColors:!0,rim:.3})),i=yl.map(({id:s,kind:r},o)=>{let a=iE[r],l=new ye,c=A=>n.geometry["beast-"+r+"-"+A],h=(A,R)=>{let U=new yt(c(A),e);return U.castShadow=!0,R.add(U),U},u=h("body",l),f=h("head",l);f.position.set(...a.neck);let[d,p,y,m]=a.eyes,[g,x,_]=a.blush,b=new yt(Zs("eyes-"+r,()=>[1,-1].flatMap(A=>[[Bg(m,A*d,p,y).scale(1,1,1),"#33262b"],[Bg(m*.36,A*d-m*.25,p+m*.42,y+m*.78),"#ffffff"],[new he(1,10,6).scale(m*1.1,m*.65,m*.5).translate(A*g,x,_),"#ff9d94"]])),e);f.add(b);let[w,E,M,S]=a.legs,P=(r==="monkey"?[[1,M],[-1,M]]:[[1,M],[-1,M],[1,S],[-1,S]]).map(([A,R])=>{let U=h("leg",l);return U.position.set(A*w,E,R),U});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:o,root:l,body:u,head:f,legs:P,heading:o,phase:0,happy:0,look:0}});return{list:i,cheer(s,r){let o=i.find(a=>a.id===s);return o&&(o.happy=r+2200),o},update(s,r,o,a,l,c,h,u){for(let f of i){let d=Og(f.index,o,h.beasts[f.id]),p=dt(d.x),y=Et(d.y),{root:m,head:g,legs:x,kind:_}=f;if(f.x=d.x,f.y=d.y,m.visible=!d.gone&&Math.abs(p-a.x)<20&&Math.abs(y-a.z)<24,u(f.id,o)&&m.visible&&(f.born=r),!m.visible)continue;let{tall:b,big:w}=Oi[_],E=d.speed>0,M=r<f.happy,S=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,P=E?Math.atan2(d.vx,d.vy):M&&l?Math.atan2(l.x-d.x,l.y-d.y):f.heading;f.heading+=Math.atan2(Math.sin(P-f.heading),Math.cos(P-f.heading))*(1-Math.exp(-s*(w?3.5:7))),f.phase+=s*(E?d.speed/(w?9:6.5):0);let A=Math.sin(f.phase),R=r/1e3+f.index*1.7;x.forEach((F,I)=>{F.rotation.x+=((E?A*(I===0||I===3?.5:-.5):0)-F.rotation.x)*Math.min(1,s*12)});let U=M?Math.abs(Math.sin(r/150))*(w?.12:.3):E?Math.abs(A)*.04:0;m.position.set(p,U,y),m.rotation.set(0,f.heading,E?A*.025:0);let N=(r-(f.born??-9999))/420,z=f.size??=m.scale.x;m.scale.setScalar(z*(N<1?Math.max(.05,N*(2-N)):1));let H=1+Math.sin(R*2)*.012;f.body.scale.set(H,H,1);let q=S&&!E?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-f.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-f.heading)))):Math.sin(R*.6)*.25;f.look+=(q-f.look)*Math.min(1,s*4);let V=!E&&!S&&Math.sin(R*.35)>.55&&_!=="monkey"&&_!=="giraffe"?.45:0;g.rotation.y=f.look,g.rotation.x+=((M?-.18+Math.sin(r/110)*.12:V+Math.sin(R*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=M?Math.sin(r/130)*.1:0,c.add(p,y,w?1.25:b>1.2?.62:.5)}}}}var Mf={puff:130,heart:48,flake:180};function _f(n,t){let e=new tn(.11,.07),i={puff:new Xe(new he(.1,9,7),Jt({rim:.1}),Mf.puff),heart:new Xe(n.geometry["prop-heart"],new Qe({vertexColors:!0}),Mf.heart),flake:new Xe(e,new Qe({side:sn}),Mf.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(i))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(Vr),t.add(d);let r=new ee,o=new Ge,a=new Sn,l=new C,c=new C,h=new Gt;function u(d,p,y,m,{vx:g=0,vy:x=0,vz:_=0,life:b=1,size:w=1,color:E="#ffffff",gravity:M=0,drag:S=0,grow:P=0}={}){s[d].length>=Mf[d]&&s[d].shift(),s[d].push({x:p,y,z:m,vx:g,vy:x,vz:_,life:b,age:0,size:w,color:E,gravity:M,drag:S,grow:P,spin:Math.random()*6})}let f=d=>(Math.random()-.5)*2*d;return{add:u,dust(d,p,y=0){u("puff",d+f(.06),y+.06,p+f(.06),{vx:f(.25),vy:.35,vz:f(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},steam(d,p,y){u("puff",d,p,y,{vx:.12+f(.1),vy:.55,vz:f(.1),life:1.7,size:.55,color:"#ffffff",grow:1.5})},burst(d,p,y,m,g=9){for(let x=0;x<g;x++)u("puff",d,p,y,{vx:f(1.7),vy:.5+Math.random()*1.6,vz:f(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[x%m.length],gravity:3.4})},hearts(d,p,y,m=1){for(let g=0;g<m;g++)u("heart",d+f(.45),p+Math.random()*.3,y+f(.3),{vx:f(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,y,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let x=0;x<m;x++)u("flake",d+f(.7),p+Math.random()*.4,y+f(.5),{vx:f(.9),vy:1.5+Math.random()*1.6,vz:f(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,y){u("flake",d,p,y,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,y]of Object.entries(s)){let m=i[p];if(m.visible=y.length>0,!!m.visible){for(let g=y.length-1;g>=0;g--){let x=y[g];if(x.age+=d,x.age>=x.life||x.y<-.05){y.splice(g,1);continue}x.vy-=x.gravity*d;let _=Math.exp(-x.drag*d);x.vx*=_,x.vz*=_,x.drag&&(x.vy*=_),x.x+=x.vx*d,x.y+=x.vy*d,x.z+=x.vz*d}y.forEach((g,x)=>{let _=g.age/g.life,b=g.size*(1+g.grow*_)*Math.min(1,_*9,(1-_)*3.2);p==="flake"?a.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?a.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):a.set(0,0,0),m.setMatrixAt(x,r.compose(l.set(g.x,g.y,g.z),o.setFromEuler(a),c.setScalar(Math.max(.001,b)))),p!=="heart"&&m.setColorAt(x,h.set(g.color))}),m.count=y.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,y.length*g.itemSize),g.needsUpdate=!0)}}}}}var cn=(n,t,e,i,s,r)=>{n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fillStyle=r,n.fill()};function ia(n,t,e){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function io(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)n.bezierCurveTo(...t.slice(s,s+3).flat());n.lineCap="round",n.lineWidth=e,n.strokeStyle=i,n.stroke()}var d5=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function Hg(n,t,e,i,s){n.save(),n.translate(e,i),n.scale(s/48,s/48);let r="#443d32",o="#e6b954",a="#c95d47",l="#59845d";if(t==="bau")io(n,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),cn(n,5,-16,4,2,l),cn(n,0,-6,7,7,"#b3974e"),cn(n,0,7,11,10,"#cfab54"),cn(n,-2,-7,4,5,"#e4c572"),cn(n,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])io(n,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,a);cn(n,c*13,-7,5,5,a),ia(n,[[c*17,-7],[c*18,-16],[c*12,-10]],a),ia(n,[[c*13,-9],[c*10,-15],[c*10,-8]],a)}cn(n,0,2,12,8,a),cn(n,-2,0,7,4,"#df8060");for(let c of[-4,4])cn(n,c,-5,1.6,1.8,r)}else if(t==="tom"){io(n,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])cn(n,c,h,1.2,2.5,"#b9654f");ia(n,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],a),cn(n,-10,-7,5,4,"#e69578"),cn(n,-12,-8,1.2,1.2,r),io(n,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,a)}else if(t==="ca")ia(n,[[-8,0],[-18,-8],[-17,8]],"#458579"),ia(n,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),cn(n,2,0,13,8,"#75a894"),cn(n,6,2,7,4,"#b5cba3"),cn(n,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])cn(n,c,-3+c/4,3,7,l);cn(n,-1,3,11,8,"#cb8954"),cn(n,-4,1,6,4,"#e0ae65"),cn(n,8,-5,6,7,"#edc680"),cn(n,8,-12,5,2.7,a),ia(n,[[13,-6],[19,-4],[13,-2]],o),cn(n,10,-7,1.2,1.2,r);for(let c of[-3,3])io(n,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])io(n,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),io(n,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),cn(n,c*9,-3,5,3,"#bc885b");cn(n,0,3,8,11,"#c39764"),cn(n,0,9,5,4,"#ebd0a0");for(let c of[-3,3])cn(n,c,1,1.3,1.6,r);cn(n,0,8,2,1.6,r)}n.restore()}var tp=760,Ml=390;var sE={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},kg={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},bf;function Gg(n){if(bf)return bf;let t=Jt({vertexColors:!0}),e=new Map,i=new yt(xt([[_t(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[_t(.036,.036,.2,0,.06,0,8),"#6b4a35"],[Xt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new yt(xt([[_t(.075,.04,.8,0,.4,0,9),"#b98350"],[Xt(.076,0,.8,0,9),"#cb9762"]]),t),r=new yt(xt([[_t(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[_t(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[_t(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[_t(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new $t(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),o=new yt(xt([[_t(.19,.14,.2,0,.1,0,12),"#d9a45f"],[_t(.2,.2,.035,0,.2,0,12),"#b98048"],[new $t(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[Xt(.08,.07,.24,.03,8),"#f2503f"],[Xt(.075,-.07,.24,.05,8),"#ff9b3d"],[Xt(.07,0,.25,-.07,8),"#8fcb61"]]),t),a=new yt(xt([...[0,1,2,3,4].map(u=>[new he(.09,9,7).scale(1,.5,1).translate(Math.cos(u*1.257)*.1,0,Math.sin(u*1.257)*.1),"#ff9dbb"]),[Xt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new yt(xt([[_t(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new Me(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new yt(xt([[ft(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(u=>[ft(.07,.012,.15,u,.012,0,.004),"#e88b72"])]),t),h=new yt(xt([[new $t(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new $t(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[_t(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(u=>[Xt(.04,.2,u*.455,0,7),"#ffd35e"])]),t);return bf={paint:t,rod:i,bow:h,club:s,can:r,blossom:a,pen:l,ticket:c,make(u){if(u==="\u{1F9FA}")return o.clone();if(u==="\u{1F338}"||u==="flower")return a.clone();let f={slipper:"slipper",poop:"poop"}[u]??sE[u];if(f)return new yt(n.geometry["prop-"+f],t);let d=kg[u]?u:"\u{1F420}";if(!e.has(d)){let[p,y]=kg[d];e.set(d,Jt({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${y}), smoothstep(.36, .66, pale));`}))}return new yt(n.geometry["prop-fish"],e.get(d))}},bf}var vr={carry:n=>(n.rotation.set(1.15,.3,0),n.position.set(.02,.04,.2),n.scale.setScalar(1.45),n),haul:n=>(n.rotation.set(0,0,-.2),n.position.set(.06,-.34,0),n.scale.setScalar(1.35),n),rod:n=>(n.rotation.set(2.18,0,0),n.position.set(-.06,0,0),n),can:n=>(n.rotation.set(1.3,0,0),n.position.set(-.05,-.02,.12),n.scale.setScalar(1.35),n),club:n=>(n.rotation.set(2.5,0,0),n),bow:n=>(n.setRotationFromMatrix(new ee().makeBasis(new C(0,-1,0),new C(0,0,1),new C(-1,0,0))),n.position.set(0,.6,.02),n.scale.setScalar(1.3),n),pen:n=>(n.rotation.set(.9,0,.4),n.position.set(-.05,-.02,.08),n)};var rE=["\u2660","\u2663","\u2666","\u2665"],oE=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],Er=.62;function vf(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new Ci(i);return s.colorSpace=nn,s.anisotropy=4,s}function aE(){let n=new Hn,t=.29,e=.41,i=.045;n.moveTo(-t+i,-e),n.lineTo(t-i,-e),n.quadraticCurveTo(t,-e,t,-e+i),n.lineTo(t,e-i),n.quadraticCurveTo(t,e,t-i,e),n.lineTo(-t+i,e),n.quadraticCurveTo(-t,e,-t,e-i),n.lineTo(-t,-e+i),n.quadraticCurveTo(-t,-e,-t+i,-e);let s=new Ha(n,4),r=s.attributes.uv,o=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,(o.getX(u)+t)/(2*t),(o.getY(u)+e)/(2*e));let a=s.clone().rotateY(Math.PI),l=(u,f)=>{u.fillStyle=f,u.fillRect(0,0,128,180)},c=new Qe({map:vf(128,180,u=>{l(u,"#fff6df"),u.fillStyle="#d9606b",u.beginPath(),u.roundRect(9,9,110,162,12),u.fill(),u.fillStyle="#f2a0a4";for(let f=0;f<6;f++)for(let d=0;d<4;d++)u.beginPath(),u.arc(26+d*25,27+f*25,6,0,7),u.fill();u.fillStyle="#fff6df",u.beginPath(),u.arc(64,90,25,0,7),u.fill(),u.fillStyle="#d9606b",u.font="34px system-ui",u.textAlign="center",u.fillText("\u273F",64,102)})}),h=new Map;return u=>{if(u!==void 0&&!h.has(u)){let y=oE[Math.floor(u/4)],m=rE[u%4];h.set(u,new Qe({map:vf(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=u%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(y,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let f=new ye,d=new yt(s,u===void 0?c:h.get(u)),p=new yt(a,c);return d.position.z=.004,f.add(d,p),f}}function Vg({library:n,items:t,contactShadows:e,lights:i}){let s=new rr;i(s).position.set(-4,7,7);let o=new Bn(30,tp/Ml,.5,60);o.position.set(0,4.9,10.4),o.lookAt(0,.62,0),o.updateMatrixWorld();let a=e(s,12),l=_f(n,s),c=aE(),h=new ye,u=new ye;s.add(h,u);let f=Jt({vertexColors:!0}),d=new Xe(xt([[new he(.62,26,10).scale(1,.16,1),"#ffffff"]]),Jt({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,y=new Map,m=[],g=new Or,x=new C,_=new ee,b,w=[],E,M=new Map,S=1,P=new C,A=1,R=!1,U="",N=[],z,H,q=[],V="",F=0,I,B;function K(Z,ht,X){return g.setFromCamera(new Dt(Z/tp*2-1,1-ht/Ml*2),o),g.ray.intersectPlane(new si(new C(0,1,0),-X),new C)}function lt(){if(h.clear(),!b)return;let Z=Vn[b].color,ht=K(380,120,Er),X=K(380,{baucua:338,loto:252}[b]??304,Er);P=ht.clone().lerp(X,.5);let J=(X.z-ht.z)/2,et=P.clone().project(o),at=K(b==="baucua"?606:590,(1-et.y)/2*Ml,Er).x,wt=new Gt(Z),Rt="#"+wt.clone().lerp(new Gt("#fff"),.28).getHexString(),O=new yt(xt([[_t(1,1.01,.14,0,0,0,64),"#b77a4a"],[_t(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[_t(.94,.94,.02,0,.075,0,64),Rt],[_t(.925,.925,.022,0,.076,0,64),Z],[_t(.8,.8,.024,0,.0765,0,64),Rt],[_t(.79,.79,.026,0,.0768,0,64),Z],[_t(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),f);O.scale.set(at,1,J),O.position.set(P.x,Er-.09,P.z),h.add(O);let xe=K(380,96,0),fe=K(380,378,0),oe=new yt(xt([[_t(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[_t(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[_t(.93,.93,.02,0,-.024,0,72),"#a9c481"],[_t(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),f),Ct=xe.z+(fe.z-xe.z)/2,Be=new C(0,0,Ct).project(o);if(oe.scale.set(K(738,(1-Be.y)/2*Ml,0).x,1,(fe.z-xe.z)/2),oe.position.z=Ct,h.add(oe),A=Math.min(1.25,at/3),b==="baucua"){I??=new qi(n,"panda",{seed:8}),I.dress({hat:"cone",top:"vest"});let ae=K(380,122,0);I.root.position.set(ae.x,.12,ae.z),I.root.scale.setScalar(S*.96),s.add(I.root);let de=K(380,158,Er),L=new yt(xt([[_t(.62,.5,.07,0,.03,0,32),"#fff2d8"],[_t(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),f);L.position.copy(de),h.add(L),B=new yt(xt([[new he(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new $t(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[Xt(.09,0,.53,0),"#f4c65f"]]),f),B.userData.home=de,h.add(B)}else I?.root.removeFromParent(),B=null}function Y(){o.updateMatrixWorld();let Z=K(380,318,0),ht=Z.clone().applyMatrix4(o.matrixWorldInverse).z;S=.275*2*-ht*Math.tan(o.fov/2*Math.PI/180)/1.9,M=new Map(w.map(X=>{let J=K(X.x,X.y,0),et=X.y>300;return[X.id,{x:J.x,z:J.z,heading:et?X.x>380?-.75:.75:Math.atan2(-J.x*.75,3.4-J.z*.4)}]})),lt(),U=V="",z=void 0}let W=Z=>(y.has(Z)||y.set(Z,{}),y.get(Z));function ot(){y.clear();for(let Z of m)Z.mesh?.removeFromParent();m.length=0,u.clear(),N=[],q=[],H=null,U=V="",z=void 0}function bt(Z,ht,X){(b!==Z||E?.round!==X?.round)&&ot();let J=Z+JSON.stringify(ht.map(({id:at,x:wt,y:Rt})=>[at,wt,Rt])),et=J!==bt.layout;if(bt.layout=J,b=Z,w=ht,E=X,!b){for(let at of p.values())at.dispose();p.clear(),l.clear();return}et&&Y()}function Nt(Z,ht){if(!w.some(J=>J.id===Z.id))return;let X=W(Z.id);if((Z.kind==="slam"||Z.kind==="draw")&&(X.motion={start:ht,kind:Z.kind}),Z.kind==="draw"&&m.push({icon:"card",target:Z.id,at:ht,duration:420,arc:.8}),Z.kind==="mark"&&(X.writing=ht+850),Z.kind==="emoji"&&(X.emoji={value:Z.value,until:ht+2450,since:ht}),Z.kind==="deal"){let J=Math.min(13,Z.count);X.dealing=ht+650+J*Z.targets.length*27;for(let et=0;et<J;et++)Z.targets.forEach((at,wt)=>m.push({icon:"card",id:Z.id,target:at,at:ht+130+(et*Z.targets.length+wt)*27,duration:370,arc:.55}))}Z.kind==="kinh"&&(X.cheering=ht+1350,X.since=ht,Z.targets.forEach((J,et)=>m.push({icon:"poop",id:Z.id,target:J,at:ht+410+et*410,duration:450,arc:1.3,hit:"poop"}))),Z.kind==="prank"&&Object.hasOwn(Jr,Z.action)&&(X.toss=ht,m.push({icon:Z.action,id:Z.id,target:Z.target,at:ht+120,duration:470,arc:1.4,hit:Z.action}))}function At(Z){let ht=b==="tienlen"&&E?.last?.cards||[],X=ht.join();if(X!==U){U=X;for(let Rt of N)Rt.mesh.removeFromParent();let J=M.get(E?.last?.id)??{x:0,z:3},et=1.4*A*Math.min(1,2/o.aspect),at=K(380,228,Er),wt=Math.min(.5*et,4.4*A/Math.max(1,ht.length));N=ht.map((Rt,O)=>{let xe=c(Rt),fe=O-(ht.length-1)/2;return u.add(xe),{mesh:xe,from:J,size:et,x:at.x+fe*wt,z:at.z+Math.abs(fe)*.015,tilt:-fe*.035,order:O,at:Z+O*28}})}for(let J of N){let et=Math.min(1,Math.max(0,(Z-J.at)/330)),at=1-(1-et)**3;J.mesh.position.set(J.from.x+(J.x-J.from.x)*at,Er+.26*J.size+J.order*.006+Math.sin(at*Math.PI)*.9,J.from.z+(J.z-J.from.z)*at),J.mesh.rotation.set(-.72,(1-at)*5,J.tilt),J.mesh.scale.setScalar((.5+at*.5)*J.size)}}function rt(Z){let ht=b==="loto"&&E?.status==="playing"?E.called.at(-1):void 0;if(ht!==z&&(z=ht,H?.mesh.removeFromParent(),H=null,ht!==void 0)){let et=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],at=vf(256,128,Rt=>{Rt.fillStyle=et[ht%5],Rt.fillRect(0,0,256,128);for(let O of[64,192])Rt.fillStyle="#fffaf0",Rt.beginPath(),Rt.arc(O,64,37,0,7),Rt.fill(),Rt.fillStyle="#3a3340",Rt.font="bold 44px system-ui",Rt.textAlign="center",Rt.fillText(ht,O,80)}),wt=new yt(new he(.46,28,18).rotateY(Math.PI),new cr({map:at,gradientMap:f.gradientMap}));u.add(wt),H={mesh:wt,born:Z,map:at}}if(!H)return;let X=(Z-H.born)/700,J=X<1?Math.abs(Math.cos(X*Math.PI*2.5))*(1-X)*1.5:0;H.mesh.position.set(P.x,Er+.46+J,P.z+.1),H.mesh.rotation.set(-.32,X<1?(1-X)*7:Math.sin(Z/900)*.16,0)}function Bt(Z,ht){if(b!=="baucua")return;let X=E?.phase==="shake",J=E?.phase==="result"&&E.dice,et=B.userData.home,at=X&&!R?Math.sin(Z/48):0,wt=J?E.round+E.dice.join():"";if(wt!==V){V=wt,F=Z;for(let xe of q)xe.removeFromParent();q=[],J&&(q=E.dice.map((xe,fe)=>{let oe=St.get(xe)??vf(128,128,ae=>{ae.fillStyle="#fff8e8",ae.fillRect(0,0,128,128),Hg(ae,xe,64,66,118)});St.set(xe,oe);let Ct=new cr({map:oe,gradientMap:f.gradientMap}),Be=new yt(Pt,Ct);return Be.userData={x:et.x+(fe-1)*.78,z:et.z+.12},u.add(Be),Be}))}let Rt=Math.min(1,(Z-F)/420),O=J?1-(1-Rt)**3:0;B.position.set(et.x+at*.14+O*1.7,et.y+.08+Math.abs(at)*.16+Math.sin(O*Math.PI)*.8,et.z-O*.25),B.rotation.set(0,0,at*.16-O*.3),q.forEach((xe,fe)=>{let oe=Math.max(0,1-(Z-F-120-fe*90)/520);xe.position.set(xe.userData.x,et.y+.36+Math.abs(Math.sin(oe*7))*oe*.8,xe.userData.z),xe.rotation.set(-.26+oe*9,(fe-1)*-.1+oe*7,0),xe.scale.setScalar(1.12)}),I.heading=0,I.update(ht,Z,X?{kind:"shake",time:Z}:J?{mood:"happy"}:{})}let Pt=new Qo(.56,.56,.56,3,.09),St=new Map;function Lt(Z){for(let ht=m.length-1;ht>=0;ht--){let X=m[ht];if(Z<X.at)continue;let J=M.get(X.id)??{x:P.x-1.3,z:P.z},et=M.get(X.target),at=(Z-X.at)/X.duration;if(!et||at>=1){X.mesh?.removeFromParent(),m.splice(ht,1),et&&X.hit&&(W(X.target).impact={value:X.hit,since:Z,until:Z+1050},X.hit==="flower"?l.hearts(et.x,1.7*S,et.z,7):l.burst(et.x,1.4*S,et.z,X.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}X.mesh||(X.mesh=X.icon==="card"?c():t.make(X.icon),X.mesh.scale.setScalar(X.icon==="card"?.72:2.1),u.add(X.mesh));let wt=at*at*(3-2*at);X.mesh.position.set(J.x+(et.x-J.x)*wt,.95+Math.sin(at*Math.PI)*X.arc,J.z+(et.z-J.z)*wt),X.icon==="card"?X.mesh.rotation.set(-1.3,0,at*6):X.mesh.rotation.set(at*8,at*5,0)}}function st(Z,ht){if(Z.fanCount===ht||(Z.fanCount=ht,Z.fan?.removeFromParent(),Z.fan=null,!ht))return;let X=new ye;for(let J=0;J<ht;J++){let et=c(),at=J-(ht-1)/2;et.position.set(at*.14,-Math.abs(at)*.02,J*.008),et.rotation.z=-at*.17,X.add(et)}X.scale.setScalar(.8),X.position.set(0,.55,.72),X.rotation.x=-.15,X.rotation.y=Math.PI,Z.body.add(X),Z.fan=X}function Tt(Z,ht){let X=new Set;a.begin(),b==="baucua"&&a.add(I.root.position.x,I.root.position.z,.8);let J=0;for(let et of w){let at=M.get(et.id),wt=W(et.id);if(!at)continue;X.add(et.id);let Rt=p.get(et.id);Rt&&Rt.animal!==et.animal&&(Rt.dispose(),p.delete(et.id),Rt=null),Rt||(Rt=new qi(n,et.animal),s.add(Rt.root),p.set(et.id,Rt)),Rt.root.position.set(at.x,.12,at.z),Rt.root.scale.setScalar(S),Rt.heading=at.heading,Rt.dress(et.outfit),Rt.fade(et.online);let O=b!=="loto"&&b!=="baucua"&&E?.status==="finished"&&E.winners?.includes(et.id),xe=E?.status==="playing",fe=xe&&E.hands?.[et.id],oe={};wt.impact?.until>Z?oe={kind:wt.impact.value==="flower"?"smitten":"splat",time:Z-wt.impact.since}:O&&!R?oe={kind:"cheer",time:Z}:wt.cheering>Z?oe={kind:"cheer",time:Z-wt.since}:wt.toss&&Z-wt.toss<430?oe={kind:"toss",time:Z-wt.toss}:wt.motion&&Z-wt.motion.start<650?oe={kind:wt.motion.kind,time:Z-wt.motion.start}:wt.dealing>Z?oe={kind:"deal",time:Z}:wt.writing>Z?oe={kind:"write",time:Z}:wt.emoji?.until>Z?oe=wt.emoji.value==="\u{1F44B}"?{kind:"wave",time:Z}:wt.emoji.value==="\u{1F389}"?{kind:"cheer",time:Z-wt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[wt.emoji.value]??"happy"}:xe&&E.turn===et.id?oe={kind:fe?"hold":"think",time:Z}:fe?oe={kind:"hold",time:Z}:E?.status==="finished"&&E.winners?.length&&(oe={mood:"sleepy"});let Ct=oe.kind==="write"?"pen":"";Rt.gear!==Ct&&(Rt.gear=Ct,Rt.hold(Ct?vr.pen(t.pen.clone()):null)),st(Rt,oe.kind==="hold"?Math.min(5,fe):0),Rt.update(ht,Z,oe),O&&Math.random()<ht*12&&l.confetti(at.x,2.1*S,at.z,2),a.add(at.x,at.z,.82*S+.1,.015);let Be=xe&&E.turn===et.id,ae=Be?1.06+Math.sin(Z/240)*.04:1;d.setMatrixAt(J,_.makeScale(ae*S,1,ae*S).setPosition(at.x,.06,at.z)),d.setColorAt(J++,new Gt(Be?"#ffcf5c":"#f3e2bf")),et.symbol=wt.cheering>Z?"\u{1F389} Kinh!":wt.impact?.until>Z?Jr[wt.impact.value].impact:wt.emoji?.until>Z?wt.emoji.value:O?"\u{1F3C6}":""}d.count=J,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),a.end();for(let[et,at]of p)X.has(et)||(at.dispose(),p.delete(et))}return{update:bt,effect:Nt,resize(Z){Math.abs(Z-o.aspect)<.005||(o.aspect=Z,o.updateProjectionMatrix(),b&&Y())},render(Z,ht){if(!b)return;let{now:X,delta:J}=ht;R=ht.still,Tt(X,J),At(X),rt(X),Bt(X,J),Lt(X),l.update(J),ht.marks?.(w.map(et=>{let at=M.get(et.id);return!et.symbol||!at?null:(x.set(at.x,2.3*S,at.z).project(o),{id:et.id,text:et.symbol,x:(x.x+1)*50,y:Math.max(4,(1-x.y)*50)})}).filter(Boolean)),Z.setClearColor(0,0),Z.render(s,o)}}}function Wg(n){let t=new Map,e=0;function i(o,a){let l=t.get(o);if(!l){let c=document.createElement("div");c.className="tag "+a,n.append(c),l={element:c,text:null},t.set(o,l)}return l.frame=e,l}let s=(o,a)=>{o.text!==a&&(o.text=a,o.element.textContent=a)},r=(o,a,l)=>{let c="translate3d("+a.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";o.spot!==c&&(o.element.style.transform=o.spot=c)};return{begin(){e++},name(o,a,l){let c=i("n"+o.id,"tag-name"+(l?" own":""));s(c,o.name),r(c,a.x,a.y),c.online!==o.online&&(c.online=o.online,c.element.style.opacity=o.online?"":".55")},speech(o,a,l,c,h){let u=i("s"+o,"tag-speech"+(c?" own":""));s(u,l),r(u,Math.max(88,Math.min(h-88,a.x)),Math.max(74,a.y-24))},mark(o,a,l,c){let h=i("m"+o,"tag-mark");s(h,l),r(h,a.x+(c?58:0),a.y-20)},place(o,a,l){let c=i("p"+o,"tag-place");s(c,l),r(c,a.x,a.y)},end(){for(let[o,a]of t)a.frame!==e&&(a.element.remove(),t.delete(o))},clear(){for(let{element:o}of t.values())o.remove();t.clear()}}}var Xg={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var sa=.3,qg=.52,Ei=(n,t,e=.03,i=7)=>{let s=new C(...n),r=new C(...t);return new Kt(e,e,s.distanceTo(r),i).applyQuaternion(new Ge().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},Yg=(n,t=.62)=>[[Xt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,n),"#6b4a35"]],lE=xt([[new $t(sa,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new $t(sa-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(n=>[new Kt(.009,.009,sa*1.9,4).rotateX(n*Math.PI/4),"#e8e4d8"]),[Xt(.05,0,0,0,7),"#c9c4b6"]]),cE=xt([[Ei([-.1,0,0],[.1,0,0],.02),"#8a8794"],[Ei([.1,0,0],[.1,.13,0],.017),"#8a8794"],[Ei([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[ft(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[ft(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),$g={};function hE(n){let{frame:t,trim:e}=Xg[n],i=n==="tandem"?.2:0,s=-qg-i,r=qg,o=[[Ei([0,.3,s],[0,.62,s+.3],.03),t],[Ei([0,.3,0],[0,.58,-.18],.034),t],[Ei([0,.3,0],[0,.72,r-.16],.036),t],[Ei([0,.58,-.18],[0,.7,r-.17],.03),t],[Ei([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(a=>[Ei([a,.3,r],[a*.5,.84,r-.2],.022),"#d8d4c8"]),[Ei([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[Ei([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(a=>[Xt(.04,a,.95,r-.32,8),e]),...Yg(-.18),...i?[...Yg(-.62,.6),[Ei([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[Ei([0,.6,-.3],[0,.84,-.4],.02),t]]:[[ft(.26,.06,.36,0,.56,-.56,.03),e],[Ei([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(a=>[new $t(sa+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,a),e]),[Xt(.055,0,.84,r-.1,8),"#fff6c8"]];return n==="basket"&&(o.push([_t(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[_t(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((a,l)=>o.push([Xt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),a]))),i&&o.push([Xt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),$g[n]??={body:xt(o),back:s,front:r}}var Zg;function Jg(n){Zg??=Jt({vertexColors:!0});let{body:t,back:e,front:i}=$g[n]??hE(n),s=new ye,r=l=>{let c=new yt(l,Zg);return c.castShadow=!0,s.add(c),c};r(t);let o=[i,e].map(l=>{let c=r(lE);return c.position.set(0,sa,l),c}),a=r(cE);return a.position.set(0,.3,0),{id:n,root:s,spin:0,roll(l){this.spin+=l/sa;for(let c of o)c.rotation.x=this.spin;a.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var Js={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Sr={x:2590,r:1.75,low:.9,from:-212,to:-160},fE=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(n,t)=>{let e=t/12*Math.PI*2;return[Sr.x-Math.sin(e)*Sr.r*40,Sr.from+(Sr.to-Sr.from)*t/12,Sr.low+Sr.r-Math.cos(e)*Sr.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],Kg=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ef=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},ep;function np(){if(ep)return ep;let n=fE.map(([f,d,p,y])=>({p:[f/40,p,d/40],up:y??[0,1,0]})),t=n.length,e=[];for(let f=0;f<t;f++){let[d,p,y,m]=[-1,0,1,2].map(g=>n[(f+g+t)%t]);for(let g=0;g<40;g++){let x=g/40,_=x*x,b=_*x;e.push({p:p.p.map((w,E)=>.5*(2*p.p[E]+(y.p[E]-d.p[E])*x+(2*d.p[E]-5*p.p[E]+4*y.p[E]-m.p[E])*_+(3*p.p[E]-d.p[E]-3*y.p[E]+m.p[E])*b)),up:p.up.map((w,E)=>w+(y.up[E]-w)*x)})}}let i=0;e.forEach((f,d)=>{f.s=i;let p=e[(d+1)%e.length];i+=Math.hypot(...p.p.map((y,m)=>y-f.p[m]))});let s=1200,r=[];for(let f=0,d=0;f<s;f++){let p=f/s*i;for(;d<e.length-1&&e[d+1].s<=p;)d++;let y=e[d],m=e[(d+1)%e.length],g=(p-y.s)/((d+1<e.length?m.s:i)-y.s);r.push({p:y.p.map((x,_)=>x+(m.p[_]-x)*g),up:y.up.map((x,_)=>x+(m.up[_]-x)*g)})}let o=f=>r[(f+s)%s];r.forEach((f,d)=>{f.t=Ef(o(d+2).p.map((p,y)=>p-o(d-2).p[y]))});let a=r.map((f,d)=>{let p=o(d+14).t.map((y,m)=>y-o(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((f,d)=>{let p=Math.max(0,f.up[1]),y=f.up.map((g,x)=>g+a[d][x]*.75*p),m=Ef(Kg(f.t,y));f.u=Kg(m,f.t)});let l=r.reduce((f,{p:d},p)=>d[1]>r[f].p[1]?p:f,0),c=r[l].p[1],h=[0],u=i/s;for(let f=0;f<s;f++){let d=f*u,p=i-d,y=f<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[f].p[1]-(f-l)/s*.8)));y=Math.min(y,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[f]+u/y)}return ep={length:i,count:s,samples:r,times:h,duration:h[s]*1e3}}var jg=()=>np();function ip(n){let{times:t,count:e,length:i}=np(),s=n/1e3;if(s<=0)return 0;if(s>=t[e])return i;let r=0,o=e;for(;o-r>1;){let a=r+o>>1;t[a]<=s?r=a:o=a}return(r+(s-t[r])/(t[o]-t[r]))/e*i}function Qg(n){let{length:t,count:e,samples:i}=np(),s=(n%t+t)%t/t*e,r=Math.floor(s),o=s-r,a=i[r%e],l=i[(r+1)%e],c=h=>a[h].map((u,f)=>u+(l[h][f]-u)*o);return{p:c("p"),t:Ef(c("t")),u:Ef(c("u"))}}var t1=1.28,e1=n=>({car:Math.floor(n/2),side:n%2?-1:1}),Cs=Array.from({length:6},(n,t)=>({x:2424+t*38.5,y:622,targetY:335}));var U5=5*6e4,sp=(n,t)=>{let e=br(n),i=br(n+.01),s=Math.hypot(i.x-e.x,i.y-e.y);return{x:e.x+(i.y-e.y)/s*t,y:e.y-(i.x-e.x)/s*t}},n1=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([n,t])=>sp(n,t)),Sf=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([n,t])=>({...sp(n,t),r:25}));var F5=Array.from({length:6},(n,t)=>sp(-.05-Math.floor(t/2)*.075,t%2?-17:17));var O5=ng.bike;var wr=8,uE=45e3,so={x:3060,y:480,r:5.4,hub:6.7};function i1(n){let t=Math.max(0,Math.min(1,n/uE)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var rp=(n,t)=>{let e=t+n/wr*Math.PI*2;return{x:Math.sin(e)*so.r,h:so.hub-Math.cos(e)*so.r}},s1=n=>[0,1,wr-1][Math.floor(n/2)],Bi={left:2562,top:712,right:2918,bottom:888};var B5=Array.from({length:6},(n,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((Bi.left+Bi.right)/2+Math.cos(e)*125),y:Math.round((Bi.top+Bi.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var r1=Array.from({length:15},(n,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var o1=[-34,0,34].map(n=>({x:Wi.toss.x+n,y:Wi.toss.y-18}));var op=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],wf=(n,t,e=.05,i=6)=>{let s=new C(...n),r=new C(...t);return new Kt(e,e,s.distanceTo(r),i).applyQuaternion(new Ge().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},dE={t:[0,0,1],u:[0,1,0]};function pE(n){let{r:t,hub:e}=so,i=new ye,s=new ye,r=dt(so.x),o=Et(so.y);i.position.set(r,0,o);let a=[];for(let u of[-1,1]){for(let f of[-1,1])a.push([wf([f*2.6,0,u*.95],[0,e,u*.7],.12,8),"#fff6e8"],[_t(.32,.38,.16,f*2.6,.08,u*.95,10),"#e9e2cf"]);a.push([wf([-1.35,e*.48,u*.83],[1.35,e*.48,u*.83],.06),"#ff8fae"])}a.push([ft(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[ft(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new yt(xt(a),n),c=[[_t(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[Xt(.34,0,0,.86,12),"#ff6f91"]];for(let u of[-.55,.55]){c.push([new $t(t,.075,6,56).translate(0,0,u),"#ff6f91"],[new $t(t*.62,.05,5,40).translate(0,0,u),"#7fd0e8"]);for(let f=0;f<wr;f++){let d=f/wr*Math.PI*2;c.push([wf([0,0,u],[Math.sin(d)*t,-Math.cos(d)*t,u],.045),"#fff6e8"],[Xt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,u*1.12,7),op[f%6]])}}for(let u=0;u<wr;u++){let f=u/wr*Math.PI*2;c.push([wf([Math.sin(f)*t,-Math.cos(f)*t,-.6],[Math.sin(f)*t,-Math.cos(f)*t,.6],.05),"#8a8794"])}s.add(new yt(xt(c),n)),s.position.y=e;let h=Array.from({length:wr},(u,f)=>{let d=op[f%6],p=new yt(xt([[new Kt(.62,.5,.5,14).translate(0,-.98,0),d],[new $t(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[_t(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(y=>[_t(.03,.03,.85,Math.cos(y*1.571+.785)*.55,-.32,Math.sin(y*1.571+.785)*.55,5),"#fff6e8"]),[new Me(.8,.42,14).translate(0,.28,0),d],[Xt(.09,0,.52,0,7),"#ffd35e"]]),n);return i.add(p),p});return i.add(l,s),i.traverse(u=>{u.castShadow=u.isMesh}),{group:i,spin:s,cars:h,x:r,z:o}}function mE(n,t){let e=new yt(xt([[ft(.86,.2,1.1,0,.22,0,.1),t],[new wn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new wn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(i=>[new wn(.1,.95,4,8).rotateX(Math.PI/2).translate(i*.46,.16,0),"#4b4550"]),[ft(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[ft(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(i=>[Xt(.085,i*.25,.38,.56,8),"#fff2a8"]),[new $t(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[_t(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[Xt(.07,0,1.9,-.5,7),"#ffd35e"]]),n);return e.castShadow=!0,e}var Xn={x:Wi.toss.x,y:465,top:.78};function gE(n){let t=dt(Xn.x),e=Et(Xn.y),i=[[ft(3.1,.1,1.7,t,Xn.top-.05,e,.04),"#fff1cf"],[ft(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,o)=>[ft(.25,.7,1.57,t-1.25+o*.5,.35,e,.03),"#fff6e8"])];r1.forEach((r,o)=>{let a=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][o%3];i.push([_t(.095,.105,.22,a,Xn.top+.11,l,10),c],[_t(.036,.09,.1,a,Xn.top+.27,l,10),c],[_t(.036,.036,.12,a,Xn.top+.37,l,8),c],[_t(.044,.044,.04,a,Xn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])i.push([_t(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);i.push([ft(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)i.push([ft(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[Xt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,o)=>{let a=t-1.25+o*.5,l=1.76,c=e-.93;i.push([Xt(.15,a,l+.13,c,10),r],[Xt(.14,a,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[Xt(.055,a+h*.1,l+.48,c,7),r],[Xt(.02,a+h*.05,l+.39,c+.145,5),"#33303a"]]),[Xt(.045,a,l+.33,c+.14,7),"#fff6e8"])});let s=new yt(xt(i),n);return s.castShadow=s.receiveShadow=!0,s}function a1(n,t){let e=new ye,i=pE(n),s=gE(n),r=op.map(E=>mE(n,E)),o=(Bi.right-Bi.left)/ge,a=(Bi.bottom-Bi.top)/ge,l={x:dt((Bi.left+Bi.right)/2),z:Et((Bi.top+Bi.bottom)/2)},c=[[ft(o+.5,.05,a+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let E=0;E<9;E++)for(let M=0;M<4;M++)(E+M)%2&&c.push([ft(o/9,.052,a/4,l.x+(E-4)*o/9,.012,l.z+(M-1.5)*a/4,.01),"#6b7a99"]);let h=new yt(xt(c),n);h.receiveShadow=!0;let u=new Xe(new $t(.135,.026,7,20).rotateX(Math.PI/2),n.clone(),40),f=new Gt;u.material.vertexColors=!1;for(let E=0;E<40;E++)u.setColorAt(E,f.set(["#ff5d7a","#ffb52e","#4fb0ea"][E%3]));u.count=0,u.frustumCulled=!1,u.castShadow=!0,u.customDepthMaterial=Wn.repeated,e.add(i.group,s,h,u,...r);let d=new ee,p=new Ge,y=new Sn,m=new C(1,1,1),g=new C,x=new WeakSet,_=0,b=[],w=({x:E,y:M},S)=>g.set(dt(Xn.x)+E,S,Et(Xn.y)-M);return{group:e,karts:r,moving:[i.spin,...i.cars,...r,u],get cars(){return b},aimPoint:E=>w(E,Xn.top+.36).clone(),seat(E,M){if(E.fun?.kind==="wheel"&&E.fun.seat!==void 0){let{x:P,h:A}=rp(s1(E.fun.seat),_);return{rails:dE,position:new C(i.x+P+(E.fun.seat%2?.24:-.24),A-.72,i.z)}}let S=E.fun?.kind==="karts"&&b.find(({id:P})=>P===E.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new C(dt(S.x)-Math.sin(S.a)*.12,.3,Et(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(E,M,S,P){let{kind:A}=E.fun,R=Math.max(1,1.75/S);if(A==="wheel"){let{position:U}=this.seat(E);if(!M)return{eye:new C(i.x,7,i.z+21*R),look:new C(i.x,6.2,i.z),fov:38,reach:26,far:!0};let N=-2.05+Math.sin(P/9e3)*.75;return{eye:U.clone().add(new C(0,.95,.3)),look:U.clone().add(new C(Math.sin(N)*20,-3.4-U.y*.28,Math.cos(N)*-20+8)),fov:52,reach:66,far:!0}}if(A==="karts")return{eye:new C(l.x,10.4*R,l.z+8.6*R),look:new C(l.x,0,l.z+.35),fov:34,reach:17};if(A==="toss")return{eye:new C(dt(Xn.x)+.1,3.35,Et(Xn.y)+3.7*Math.max(1,1.2/S)),look:new C(dt(Xn.x),.98,Et(Xn.y)-.12),fov:32}},update(E,M,S){let{state:P,fair:A}=M;_=P.wheel.phase==="run"?i1(S-P.wheel.startedAt):0,i.spin.rotation.z=_,i.cars.forEach((U,N)=>{let{x:z,h:H}=rp(N,_);U.position.set(z,H,0),U.rotation.z=Math.sin(E/900+N)*.035}),{cars:b}=A,r.forEach((U,N)=>{let z=b.find(({spot:q})=>q===N),H=!z;U.position.set(H?l.x-2.6+N*1.04:dt(z.x),.02,H?l.z-a/2+.75:Et(z.y)),U.rotation.y=H?0:z.a,U.visible=!H||!b.length});for(let U of A.bumps)x.has(U)||(x.add(U),t.burst(dt(U.x),.5,Et(U.y),["#ffe27a","#ffffff","#ff9d6b"],8));let R=0;for(let[U,{thrown:N}]of Object.entries(P.toss))N.forEach((z,H)=>{if(R>=36||A.rings.some(V=>V.id===U&&V.index===H))return;let q=z.bottle<0&&(Math.abs(z.x)>1.5||Math.abs(z.y)>.8);u.setMatrixAt(R++,d.compose(w(z,z.bottle>=0?Xn.top+.25:q?.04:Xn.top+.03),p.setFromEuler(y.set(z.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:U,hit:N,started:z,caught:H}of A.rings){let q=Math.min(1,(E-z)/520),V=o1[U],F=w(N,Xn.top+(H?.3:.04)).clone(),I=g.set(dt(V.x),.85,Et(V.y)-.4).lerp(F,q);I.y+=Math.sin(q*Math.PI)*.85,u.setMatrixAt(R++,d.compose(I,p.setFromEuler(y.set(Math.sin(q*9)*.25*(1-q),q*9,0)),m))}u.count=R,u.instanceMatrix.needsUpdate=!0}}}var up=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function xE([n,t,e,i],s){let r=[],o=(a,l,c,h)=>{let u=Math.hypot(c-a,h-l),f=Math.max(1,Math.round(u/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<f;p++){let y=a+(c-a)*(p+.5)/f,m=l+(h-l)*(p+.5)/f;if(s&&Math.abs(m-i)<2&&Math.abs(y-s.x)<s.half)continue;let g=u/f/ge;for(let x of[.22,.46])r.push([new xn(g,.07,.05).rotateY(d).translate(dt(y),x,Et(m)),"#fff6e8"]);r.push([new xn(.12,.66,.08).rotateY(d).translate(dt(y),.33,Et(m)),up[p%5]],[Xt(.075,dt(y),.7,Et(m),6),"#fff6e8"])}};return o(n,t,e,t),o(n,i,e,i),o(n,t,n,i),o(e,t,e,i),xt(r)}function bl({label:n,icon:t,x:e,y:i},s){let r=new ye,o=t+" "+n,a=new yt(xt([[_t(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[_t(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[ft(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...up.map((c,h)=>[Xt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new yt(new tn(1.84,.4),$i(o,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),a.castShadow=!0,r.add(a,l),r.position.set(dt(e),0,Et(i)),r}function yE(n){let e=(c,h,u,f)=>{let d=[],p=[],y=[],m=new Gt;for(let x=0;x<=120;x++){let _=x/120*Math.PI*2,b=br(_),w=br(_+.01),E=Math.hypot(w.x-b.x,w.y-b.y),M=(w.y-b.y)/E,S=-(w.x-b.x)/E;for(let P of[c,h])d.push(dt(b.x+M*P),u,Et(b.y+S*P)),m.set(f[x%f.length]).toArray(p,p.length);x<120&&y.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let g=new Fe;return g.setAttribute("position",new ve(d,3)),g.setAttribute("color",new ve(p,3)),g.setIndex(y),g.computeVertexNormals(),g},i=new ye,s=new Li({vertexColors:!0,side:sn}),{half:r}=os,o=c=>{let h=new yt(c,s);h.receiveShadow=!0,i.add(h)};o(e(-r,r,.012,["#e9bd90","#e6b888"])),o(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),o(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let a=br(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new xn(.17,.012,.165).translate(dt(a.x)+h*.17,.024,Et(a.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return i.add(new yt(xt(l),n)),i}var Af=yi/2/ge,Rf=Mi/2/ge,cp=n=>new C(n[0]-Af,n[1],n[2]-Rf),ME=new ee,ap=new C,Tf=new C,_l=new C;function hp(n,{t,u:e}){Tf.set(...t),_l.set(...e),ap.crossVectors(_l,Tf).normalize(),_l.crossVectors(Tf,ap),n.quaternion.setFromRotationMatrix(ME.makeBasis(ap,_l,Tf))}function l1(n,t,e,i,s,r){let o=[],a=[],l=[],c=[],h=Math.floor(n.length/t);for(let f=0;f<h;f++){let{p:d,t:p,u:y}=n[f*t],m=[y[1]*p[2]-y[2]*p[1],y[2]*p[0]-y[0]*p[2],y[0]*p[1]-y[1]*p[0]],g=s(d,m,y);for(let x=0;x<e;x++){let _=x/e*Math.PI*2,b=m.map((E,M)=>E*Math.cos(_)+y[M]*Math.sin(_));o.push(g[0]+b[0]*i-Af,g[1]+b[1]*i,g[2]+b[2]*i-Rf),a.push(...b);let w=(f+1)%h;l.push(f*e+x,f*e+(x+1)%e,w*e+x,f*e+(x+1)%e,w*e+(x+1)%e,w*e+x)}}let u=new Fe;return u.setAttribute("position",new ve(o,3)),u.setAttribute("normal",new ve(a,3)),u.setIndex(l),[u,r]}var lp=.27;function _E(n){let t=new ye,{samples:e,length:i}=jg(),s=e.length/i,r=(_,b,w,E,M)=>_.map((S,P)=>S+b[P]*E+w[P]*M),o=[...[-lp,lp].map(_=>l1(e,3,5,.05,(b,w,E)=>r(b,w,E,_,0),"#ff6f91")),l1(e,4,5,.075,(_,b,w)=>r(_,b,w,0,-.2),"#ffd35e")],a=new ee,l=new Dn;for(let _=0;_<i;_+=.62){let b=e[Math.floor(_*s)%e.length];hp(l,b),l.position.copy(cp(b.p)),l.updateMatrix(),o.push([new xn(lp*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let _=.8;_<i;_+=2.1){let{p:b,u:w}=e[Math.floor(_*s)%e.length],E=b[1]-.22;w[1]<.55||E<.5||e.some(({p:M})=>M[1]<b[1]-.8&&Math.hypot(M[0]-b[0],M[2]-b[2])<.5)||c.push([_t(.07,.1,E,b[0]-Af,E/2,b[2]-Rf,7),"#8fd8f5"],[_t(.2,.24,.1,b[0]-Af,.05,b[2]-Rf,9),"#e9e2cf"])}let h=new yt(xt(o),n),u=new yt(xt(c),n);h.castShadow=u.castShadow=!0;let f=dt(2730),d=Et(97),p=[];for(let _=0;_<12;_++)p.push([ft(.5,.07,2,f-2.75+_*.5,2.75,d-.5,.03,1),_%2?"#fff6e8":"#ff8fae"],[Xt(.25,f-2.75+_*.5,2.72,d+.5,8).scale(1,1,1),_%2?"#fff6e8":"#ff8fae"]);let y=new yt(xt([[ft(6.4,.62,.8,f,.31,d+.12,.06),"#f3d79b"],[ft(6.4,.1,.86,f,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(_=>[[_t(.06,.07,2.7,f+_,1.35,d+.3,8),"#fff6e8"],[_t(.06,.07,2.7,f+_,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(_=>[ft(1.6,.2*(3-_),.3,f-.25,.1*(3-_),d+.68+_*.28,.03),"#dba872"])]),n);y.castShadow=y.receiveShadow=!0,t.add(h,u,y);let m=xt([[ft(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[ft(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[ft(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[ft(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(_=>[_t(.09,.09,.1,_,.1,.52,10).rotateX(0),"#ffd35e"]),[new $t(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=xt([[Xt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(_=>[[new Me(.15,.3,5).rotateZ(_*-.3).translate(_*.27,.76,.52),"#4a90e2"],[Xt(.07,_*.17,.42,.92,8),"#2f2a3a"],[Xt(.025,_*.17-.02,.45,.98,6),"#ffffff"],[Xt(.07,_*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[Xt(.045,0,.33,.96,7),"#ff7a93"]]),x=[0,1,2].map(_=>{let b=new ye,w=E=>{let M=new yt(E,n);M.castShadow=!0,b.add(M)};return w(m),_||w(g),t.add(b),b});return{group:t,cars:x,matrix:a}}var fp=1.35,ra=.85;function bE(n){let t=new ye,i=xt([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,y)=>[new Kt(ra*(1-y/10),ra*(1-y/10),.05,30).rotateX(Math.PI/2).translate(0,fp,-.03+y*.006),p]),[new Kt(ra+.06,ra+.06,.12,30).rotateX(Math.PI/2).translate(0,fp,-.09),"#e3c07f"],...[-1,1].map(p=>[_t(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[_t(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Xe(i,ci(n),Cs.length),r=new ee;Cs.forEach(({x:p,targetY:y},m)=>s.setMatrixAt(m,r.setPosition(dt(p),0,Et(y)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=Wn.repeated;let[o,a,l,c]=Wi.archery.yard,h=(o+l)/2,u=new yt(xt([...Array.from({length:5},(p,y)=>[ft(1.25,1.1,.7,dt(o+24+y*48),.55,Et(a+12),.2,1),y%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,y)=>[ft(1.25,.8,.6,dt(o+48+y*48),1.45,Et(a+10),.2,1),"#e3bb5f"]),[ft((l-o)/ge,.1,.3,dt(h),.86,Et(c+6),.04),"#dba872"],...[o+8,h,l-8].map(p=>[_t(.06,.07,.84,dt(p),.42,Et(c+6),8),"#96633f"]),...Cs.map(({x:p},y)=>[new Jn(.36,20).rotateX(-Math.PI/2).translate(dt(p),.014,Et(622)),up[y%5]])]),n);u.castShadow=u.receiveShadow=!0;let f=new yt(xt([[_t(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[Xt(.07,0,2.62,0,7),"#ff5d4d"]]),n),d=new yt(new Me(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Li({color:"#ff8f3a",side:sn}));return f.position.set(dt(o-6),0,Et(470)),d.position.set(dt(o-6),2.4,Et(470)),t.add(s,u,f,d),{group:t,ribbon:d}}var dp=()=>xt([[_t(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new Me(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(n=>[new xn(.006,.09,.16).translate(0,.045,-.32).rotateZ(n*2.094),n?"#fff6e8":"#ff5d4d"])]);function c1(n,t,e){let i=new ye,s=Jt({vertexColors:!0});for(let{yard:R}of Object.values(Wi))if(R){let U=new yt(xE(R),s);U.castShadow=!0,i.add(U)}for(let R of Object.values(Wi))i.add(bl({...R,x:R.sign?.[0]??R.x-74,y:R.sign?.[1]??R.y-14},s));let r=_E(s),o=bE(s),a=a1(s,e);i.add(yE(s),r.group,o.group,a.group);let l=new Xe(new Jn(1,22).rotateX(-Math.PI/2),new Li({color:"#7a5335"}),Sf.length),c=new Xe(new Jn(1,14).rotateX(-Math.PI/2),new Qe({color:"#a97650"}),Sf.length),h=new ee;Sf.forEach(({x:R,y:U,r:N},z)=>{l.setMatrixAt(z,h.makeScale(N/ge*1.1,1,N/ge*.86).setPosition(dt(R),.02,Et(U))),c.setMatrixAt(z,h.makeScale(N/ge*.5,1,N/ge*.26).setPosition(dt(R)-.1,.026,Et(U)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let u=new Ii(new Hn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([R,U])=>new Dt(R,U))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),f=new Qe({color:"#ffd52e"}),d=n1.map(({x:R,y:U})=>{let N=new yt(u,f);return N.position.set(dt(R),.7,Et(U)),N.moves=!0,i.add(N),N});i.add(l,c);let p=dp(),y=new Xe(p,ci(s),48);y.count=0,y.frustumCulled=!1,i.add(y);let m=new Set([...a.moving,...r.cars,o.ribbon,...d]);i.traverse(R=>{!m.has(R)&&!m.has(R.parent)&&(R.matrixAutoUpdate=!1,R.updateMatrix())}),t.add(i);let g=new ee,x=new Ge,_=new C(1,1,1),b=new C,w=new C,E=new C(0,0,1),M=null,S=0,P=(R,U,N)=>b.set(dt(Cs[R].x)+U*ra,fp+N*ra,Et(Cs[R].targetY)+.04),A=R=>Qg(S+1.6-R*t1);return{group:i,orient:hp,speed:0,get cars(){return a.cars},aimPoint:({kind:R,lane:U},N)=>R==="toss"?a.aimPoint(N):P(U,N.x,N.y).clone(),seat(R){if(R.fun?.kind!=="coaster"||R.fun.seat===void 0)return a.seat(R);let{car:U,side:N}=e1(R.fun.seat),z=A(U),{p:H,t:q,u:V}=z,F=[V[1]*q[2]-V[2]*q[1],V[2]*q[0]-V[0]*q[2],V[0]*q[1]-V[1]*q[0]];return{rails:z,position:cp(H.map((I,B)=>I+F[B]*N*.25+V[B]*.22-q[B]*.12))}},shot(R,U,N,z){if(!R?.fun)return null;if(["wheel","karts","toss"].includes(R.fun.kind))return a.shot(R,U,N,z);if(R.fun.kind==="archery"){let B=dt(R.x),K=Et(R.y);return{eye:new C(B+.66,1.95,K+2.5),look:new C(dt(Cs[R.fun.lane].x)+.12,1.15,Et(Cs[R.fun.lane].targetY)),fov:25}}let H=this.seat(R);if(!H)return null;let{t:q,u:V}=H.rails,F=w.set(...q),I=new C(...V);return U?{eye:H.position.clone().addScaledVector(I,1.08).addScaledVector(F,.16),look:H.position.clone().addScaledVector(F,6).addScaledVector(I,.5),up:I,fov:62,reach:26,quick:!0}:{eye:H.position.clone().add(new C(0,4.4,10.5)),look:H.position.clone(),fov:34,reach:20}},update(R,U,N,z){if(M=N?.state,i.visible=U.x>24&&U.z<44,!i.visible||!M)return;a.update(R,N,z),S=M.coaster.phase==="run"?ip(z-M.coaster.startedAt):0,this.speed=M.coaster.phase==="run"?(ip(z-M.coaster.startedAt+200)-S)*5:0,r.cars.forEach((V,F)=>{let I=A(F);V.position.copy(cp(I.p)).addScaledVector(_l.set(...I.u),.02),hp(V,I)});let H=N.own?.wind??Math.sin(R/5e3)*.5;o.ribbon.rotation.set(0,H<0?0:Math.PI,0),o.ribbon.scale.set(.35+Math.abs(H)*.8,1,1),o.ribbon.rotation.y+=Math.sin(R/130)*.12,d.forEach((V,F)=>{V.visible=z>=M.race.taken[F],V.rotation.y=R/420+F,V.position.y=.7+Math.sin(R/260+F)*.08});let q=0;for(let{lane:V,hits:F}of Object.values(M.archery))F.forEach(({x:I,y:B},K)=>{if(q>=40||N.flights.some(Y=>Y.lane===V&&Y.index===K))return;let lt=P(V,I,B);Math.hypot(I,B)>1.05&&(lt.z-=1.1,lt.y=Math.min(lt.y,.5)),y.setMatrixAt(q++,g.compose(lt.add(w.set(0,0,.24)),x.setFromUnitVectors(E,w.set(.05*(K-2),-.12,-1).normalize()),_))});for(let{lane:V,hit:F,started:I}of N.flights){let B=Math.min(1,(R-I)/380),K=P(V,F.x,F.y).clone(),lt=w.set(dt(Cs[V].x),1.05,Et(Cs[V].y)-.5).clone(),Y=lt.clone().lerp(K,B);Y.y+=Math.sin(B*Math.PI)*.35,y.setMatrixAt(q++,g.compose(Y,x.setFromUnitVectors(E,K.sub(lt).normalize()),_))}y.count=q,y.instanceMatrix.needsUpdate=!0}}}var vl=(n,t,e=.03,i=6)=>{let s=new C(...n),r=new C(...t);return new Kt(e,e,s.distanceTo(r),i).applyQuaternion(new Ge().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function El(n,t,e,i=0){let o=[],a=[];for(let c=0;c<=14;c++){let h=c/14*2-1,u=(n+i)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,f=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+i)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let y=Math.PI+p/9*Math.PI;o.push(Math.cos(y)*u,f+e+Math.sin(y)*d,h*(t+i))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let u=c*10+h,f=u+9+1;a.push(u,f,u+1,u+1,f,f+1)}let l=new Fe;return l.setAttribute("position",new ve(o,3)),l.setIndex(i<0?a.reverse():a),l.computeVertexNormals(),l}var vE=(n,t,e,i)=>{let s=[];for(let r of[1,-1])for(let o=0;o<20;o++){let a=(o/20*2-1)*r;s.push(new C(r*(n*Math.pow(Math.max(0,1-Math.abs(a)**2.6),.62)+.015),Math.max(0,Math.abs(a)-.35)**2*.42+e,a*t))}return new Bs(new xs(s,!0),60,i,6,!0)},h1,f1,EE=()=>(h1??=xt([[El(.62,1.35,.42),"#f2f7fa"],[El(.62,1.35,.42,-.05),"#c98f5e"],[vE(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((n,t)=>[ft(t===2?.86:1.08,.06,.26,0,.3,n,.025),"#e8b679"]),[Xt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(n=>[_t(.05,.05,.1,n*.62,.46,-.1,8),"#8a8794"])]),f1??=xt([[vl([-.35,0,0],[1.25,0,0],.028),"#dba872"],[ft(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:h1,oarShape:f1}),Cf=Jt({vertexColors:!0,side:sn});function mp(){let{boatShape:n,oarShape:t}=EE(),e=new ye,i=new yt(n,Cf);i.castShadow=!0;let s=[1,-1].map(o=>{let a=new ye,l=new yt(t,Cf);return o<0&&(l.rotation.y=Math.PI),a.position.set(o*.6,.5,-.1),a.add(l),e.add(a),{holder:a,k:o}});e.add(i);let r=0;return{root:e,id:"boat",roll(o){r+=o*2.6},get stroke(){return r},row(o){for(let{holder:a,k:l}of s)a.rotation.y=l*Math.sin(r)*.55,a.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(o/760)*.035,e.rotation.x=Math.sin(o/990)*.025},dispose(){e.removeFromParent()}}}var ro={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},gp=-.02,pp="#edd49c",u1="#dcbd80";function SE(n){let t=(i,s,r,o)=>[[_t(o*.86,o,r,i,r/2,s,12),pp],[_t(o,o*.9,.07,i,r+.02,s,12),u1],...n>3?[[new Me(o*.95,.24,12).translate(i,r+.17,s),"#f4e0b0"]]:[]],e=[[new he(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+n*.04,.12,.5+n*.03),u1],[ft(.62,.26,.5,0,.2,0,.06),pp]];return n>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),n>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[ft(.5,.16,.12,0,.42,.2,.03),pp]),n>3&&e.push(...t(0,0,.82,.2),[ft(.17,.24,.03,0,.16,.265,.02),"#a98654"]),n>4&&e.push([_t(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[ft(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(i=>[Xt(.05,i,.84,.2,7),"#ffb7a3"]),[Xt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),xt(e)}function d1(n,t){let e=new ye,i=x=>dt(x),s=x=>Et(x),r=1.75,o=(x,_,b,w)=>[ft(Math.abs(b-x)/ge+.07,.02,Math.abs(w-_)/ge+.07,i((x+b)/2),.018,s((_+w)/2),.005),"#ffffff"],a=s(Mn.top),l=s(Mn.bottom),c=i(Mn.net),h=[o(Mn.left,Mn.top,Mn.right,Mn.top),o(Mn.left,Mn.bottom,Mn.right,Mn.bottom),o(Mn.left,Mn.top,Mn.left,Mn.bottom),o(Mn.right,Mn.top,Mn.right,Mn.bottom),...[a-.25,l+.25].flatMap(x=>[[_t(.06,.075,r,c,r/2,x,9),"#5fb3f0"],[Xt(.09,c,r+.02,x,8),"#ffd35e"]]),[vl([c,r-.06,a-.25],[c,r-.06,l+.25],.028),"#ffffff"],[vl([c,r-.62,a-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let x=1;x<16;x++){let _=a-.25+(l-a+.5)*x/16;h.push([vl([c,r-.62,_],[c,r-.06,_],.009,4),"#ffffff"])}for(let x=1;x<4;x++)h.push([vl([c,r-.06-x*.14,a-.25],[c,r-.06-x*.14,l+.25],.009,4),"#ffffff"]);let u=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[x,_,b]of u){h.push([_t(.035,.04,2,i(x),1,s(_),7),"#fff6e8"],[Xt(.06,i(x),2.06,s(_),7),b],[ft(.74,.03,1.5,i(x)+.72,.03,s(_)+.2,.01),b],[ft(.74,.034,.22,i(x)+.72,.034,s(_)+.55,.01),"#fff6e8"],[ft(.74,.034,.22,i(x)+.72,.034,s(_)-.1,.01),"#fff6e8"]);for(let w=0;w<8;w++)h.push([new he(1.15,5,5,w*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(i(x),1.42,s(_)),w%2?"#fff6e8":b])}let f=new yt(xt(h),In(Jt({vertexColors:!0,side:sn})));f.castShadow=f.receiveShadow=!0;let d=[-1,1].map(x=>{let _=mp();return _.root.position.set(i(Pn.x+x*58),gp,s(Pn.bottom-70+x*12)),_.root.rotation.y=x*.2,_});e.add(f,bl({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:Pn.x-62,y:Pn.top-24},Jt({vertexColors:!0})),...d.map(({root:x})=>x)),n.add(e);let p=[],y=new Map,m=new yt(xt([[Xt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(x=>[new $t(.198,.013,5,24).rotateY(x*1.05),x?"#5fb3f0":"#ffb52e"])]),Cf);m.castShadow=!0;let g=new yt(new Ur(.42,.52,26).rotateX(-Math.PI/2),new Qe({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return n.add(m,g),{update(x,_,b,w){let E=_.z>18;e.visible=E;for(let R of d)E&&R.row(x);let M=new Set;if(E)for(let{id:R,x:U,y:N,stage:z}of b.castles){M.add(R);let H=y.get(R);H||(H={mesh:new yt(void 0,Cf),stage:0},H.mesh.position.set(i(U),0,s(N)),H.mesh.castShadow=H.mesh.receiveShadow=!0,n.add(H.mesh),y.set(R,H)),H.stage!==z&&(H.stage=z,H.at=x,H.mesh.geometry=p[z]??=SE(z),z===5&&t.confetti(i(U),1.2,s(N),14));let q=Math.min(1,(x-H.at)/300);H.mesh.scale.set(1.15,1.15*(.6+.4*q+Math.sin(q*Math.PI)*.15),1.15)}for(let[R,{mesh:U}]of y)M.has(R)||(U.removeFromParent(),y.delete(R));let S=b.now;if(m.visible=g.visible=!!(E&&S),!m.visible)return;m.position.set(i(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(x/260*!S.resting,0,x/340*!S.resting),w.add(i(S.x),s(S.y),.24);let{to:P,rally:A}=b.ball;g.visible=!S.resting,g.position.set(i(P.x),.03,s(P.y)),g.scale.setScalar(1+S.high*.16),this.rally=A>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+A}:null},rally:null}}var hi=n=>[1,-1].flatMap(n),De=(n,t,e,i,s=1,r=1,o=1,a=10)=>new he(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i),Pf=(n,t,e,i)=>hi(s=>[[De(i,s*n,t,e,.8,1,.8,7),"#2f2a38"],[De(i*.38,s*(n+i*.3),t+i*.4,e+i*.6,1,1,1,5),"#ffffff"]]),xp=(n,t,e=5)=>new Bs(new xs(n.map(i=>new C(...i))),n.length*3,t,e),Sl={reef:{air:"#4fc3dc",near:10,far:31,sky:"#d2f6ff",ground:"#a9dcd6",glow:1.7,sun:"#fdf6de",light:1.6},kelp:{air:"#2f8f92",near:12,far:30,sky:"#bdf0dd",ground:"#6fae8c",glow:1.45,sun:"#d8ffd6",light:1.35},wreck:{air:"#1f4f7d",near:11,far:27,sky:"#9cc7f2",ground:"#4d6f96",glow:1.35,sun:"#bfe0ff",light:.95}};function wE(){let n=Ie.left-700,t=Ie.right+700,e=1450,i=3150,s=120,r=40,o=new tn(1,1,s,r).rotateX(-Math.PI/2),a=o.attributes.position,l=new Float32Array(a.count*3),c=Je(91),h=[new Gt("#efdfb4"),new Gt("#a3b894"),new Gt("#8296ad")],u=new Gt;for(let p=0;p<a.count;p++){let y=n+(a.getX(p)+.5)*(t-n),m=e+(a.getZ(p)+.5)*(i-e),g=Math.max(0,kn(y)+45-m)/ge,x=Math.max(0,m-2790)/ge,_=Math.sin(y/83)*Math.cos(m/61)*.09+Math.sin(y/31+m/47)*.035;a.setXYZ(p,dt(y),g*1.25+x*-.18+_,Et(m+ai));let b=Math.min(1,Math.max(0,(y-700)/700)),w=Math.min(1,Math.max(0,(y-1900)/700));u.copy(h[0]).lerp(h[1],b).lerp(h[2],w).multiplyScalar(.94+c()*.1),u.toArray(l,p*3)}o.deleteAttribute("uv"),o.setAttribute("color",new qe(l,3)),o.computeVertexNormals();let f=`vec2 q = p.xz * 1.15; float one = sin(q.x * 1.6 + uTime * .7 + sin(q.y * 1.4 + uTime * .5) * 1.5), two = sin(q.y * 1.8 - uTime * .6 + sin(q.x * 1.2 - uTime * .4) * 1.6);
    float web = pow(smoothstep(.6, 1., 1. - abs(one + two) * .62), 2.2); float ripple = sin(p.z * 5.2 + sin(p.x * .9) * 1.8 + sin(p.x * 2.3) * .4);
    diffuseColor.rgb *= 1. - smoothstep(.55, 1., ripple) * .06; diffuseColor.rgb += vec3(.24, .3, .3) * web * (1. - smoothstep(10., 62., p.x) * .82);`,d=new yt(o,Jt({vertexColors:!0,paint:f,rim:0}));return d.receiveShadow=!0,d.frustumCulled=!1,d}var TE={branch:()=>xt(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.1+t%3*.1,s=.5+t%4*.16;return[[xp([[Math.cos(e)*.04,0,Math.sin(e)*.04],[Math.cos(e)*i,s*.5,Math.sin(e)*i],[Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1]],.05),t%2?"#ffffff":"#e6e0ea"],[De(.075,Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1,1,1,1,6),"#ffffff"]]}).flat()),tubes:()=>xt([[0,0,.62,.13],[.22,.06,.44,.11],[-.2,.1,.5,.12],[.05,-.22,.36,.1],[-.12,-.16,.7,.1],[.2,-.16,.3,.09]].flatMap(([n,t,e,i])=>[[_t(i*1.15,i*.8,e,n,e/2,t,9),"#f4eef8"],[new $t(i*1.02,i*.28,5,10).rotateX(Math.PI/2).translate(n,e,t),"#ffffff"],[new Jn(i,9).rotateX(-Math.PI/2).translate(n,e+.005,t),"#6b5672"]])),fan:()=>xt([[_t(.05,.07,.3,0,.13,0,6),"#d8c8dc"],...[-.95,-.55,-.18,.18,.55,.95].flatMap((n,t)=>[[new Kt(.022,.035,.8,5).translate(0,.4,0).rotateZ(n).translate(0,.22,0),"#ffffff"],[De(.2,0,.74,0,.72,1.35,.12,8).rotateZ(n).translate(0,.2,t%2*.03),t%2?"#f3e8f6":"#ffffff"]])]),brain:()=>xt([[De(.36,0,.14,0,1.15,.78,1,12),"#ffffff"],...Array.from({length:7},(n,t)=>[new $t(.35,.022,4,16,Math.PI).rotateY(t/7*Math.PI).scale(1.17,.8,1.02).translate(0,.14,0),"#d9cfe0"])]),plate:()=>xt([[_t(.06,.12,.34,0,.16,0,8),"#e3d7e8"],[_t(.5,.16,.1,0,.36,0,14),"#ffffff"],[_t(.34,.1,.08,.08,.56,.05,12),"#f1e9f5"],[_t(.05,.08,.2,.05,.46,.03,7),"#e3d7e8"]]),grass:()=>xt(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.05+t*.025,s=.4+t%3*.16;return[new Me(.035,s,4).translate(Math.cos(e)*i,s/2,Math.sin(e)*i),t%2?"#ffffff":"#dfe8d2"]}))},AE=()=>xt([0,1,2].flatMap(n=>{let t=Math.cos(n*2.1)*.28,e=Math.sin(n*2.1)*.28,i=3.4+n*.75,s=[[new Kt(.03,.05,i,5,5).translate(t,i/2,e),"#5b8f3a"]];for(let r=0;r*.42+.4<i;r++)s.push([new he(1,5,3).scale(.34,.05,.11).rotateZ(.5).translate(.3,0,0).rotateY(r*2.3+n).translate(t,.4+r*.42,e),r%2?"#86b547":"#6da23f"]);return s.push([De(.09,t,i,e,1,1.4,1,6),"#c9cf6a"]),s}));function RE(n){let t=Je(77001),e=[],i={branch:[],tubes:[],fan:[],brain:[],plate:[],grass:[],kelp:[]},s=["#ff7f9d","#ff9d5c","#ffd25e","#c58cf0","#7fd6f5","#ff6f8f","#8fe0a8"],r=["#a98fc4","#7fa8c9","#8fb7a8"],o=["branch","tubes","fan","brain","plate"];for(let{x:a,y:l,r:c,size:h,turn:u}of fd){let f=Xo(a),d=f==="reef"?6:f==="kelp"?3:2;e.push({x:a,y:l,size:h*1.06,turn:u,color:f==="reef"?"#e9d8ce":f==="kelp"?"#b9c7ae":"#8fa3bd"});for(let p=0;p<d;p++){let y=u+p/d*6.283+t()*.5,m=p%3?c*1.02:c*.42,g=o[Math.floor(t()*o.length)],x=f==="wreck"?r:s;i[g].push({x:a+Math.cos(y)*m,y:l+Math.sin(y)*m,h:p%3?0:h*.62,turn:t()*6.283,size:.75+t()*.75,color:x[Math.floor(t()*x.length)]})}}for(let a=0;a<620*n;a++){let l=Ie.left+40+t()*(Ie.right-Ie.left-80),c=ai+kn(l)+20+t()*(2760-kn(l)),h=Xo(l),u=t();Math.hypot(l-Ni.x,c-Ni.y)<70||gr.some(f=>Math.hypot(f.x-l,f.y-c)<60)||Math.hypot(l-mi.x,(c-mi.y)*2.2)<mi.long*.56||(h==="kelp"&&u<.42?i.kelp.push({x:l,y:c,turn:t()*6.283,size:.75+t()*.5}):h==="reef"&&u<.26?i[o[Math.floor(t()*o.length)]].push({x:l,y:c,turn:t()*6.283,size:.5+t()*.55,color:s[Math.floor(t()*s.length)]}):u<.75&&i.grass.push({x:l,y:c,turn:t()*6.283,size:.8+t()*.9,color:h==="reef"?"#7fd08a":h==="kelp"?"#7fae52":"#5f8fa0"}))}return{rocks:e,sets:i}}function CE(){let n=["#7d6552","#6b5648","#8a725c"],t=[[El(1.9,6.6,1.9),"#6f5a4a"],[El(1.9,6.6,1.9,-.12),"#4d4038"]];for(let s=0;s<9;s++)s!==5&&t.push([ft(3.3-Math.abs(s-4)**2*.1,.08,.92,0,1.55+s%3*.03,(s-4)*1.02,.02),n[s%3]]);t.push([new Kt(.13,.19,3.6,8).rotateX(.22).rotateZ(-.18).translate(.2,3.1,1.2),"#8a6b4f"],[new Kt(.07,.09,2.8,7).rotateZ(1.42).translate(.32,4,1.45),"#8a6b4f"],[new Kt(.11,.15,2.6,7).rotateX(1.35).translate(.9,1.8,-3.2),"#7d6048"]),t.push([ft(2.5,1.3,1.7,0,2.2,-4.6,.08),"#8a6e55"],[ft(2.8,.16,2,0,2.9,-4.6,.06),"#a5533f"],...hi(s=>[[ft(.5,.5,.06,s*.65,2.3,-3.73,.04),"#2b3a4c"],[ft(.6,.08,.08,s*.65,2.05,-3.72,.02),"#c9a56b"]])),t.push([new tn(1.5,1.7,3,3).rotateY(.4).translate(.55,3.1,1.5),"#d7dccb"],[Xt(.3,0,1.5,6.55,9),"#c9a56b"],...[-2.6,-.6,1.4,3.2].flatMap(s=>hi(r=>[[Xt(.13,r*1.72*(1-Math.abs(s)*.045),1.35,s,7),"#3b3230"]])));for(let[s,r,o,a]of[[1.4,1.75,2.8,.3],[-1.2,1.7,-1.6,.26],[-.6,3,-4.2,.22]])t.push([De(a,s,r,o,1.3,.5,1,8),"#6f9f6a"]);let e=t.map(([s,r])=>(s.attributes.normal||s.computeVertexNormals(),[s,r])),i=new yt(xt(e),In(Jt({vertexColors:!0,side:sn})));return i.position.set(dt(mi.x),-.55,Et(mi.y)),i.rotation.set(0,Math.PI/2+mi.turn,0),i.rotateZ(.2),i.castShadow=i.receiveShadow=!0,i}function PE(){let n=Jt({vertexColors:!0,rim:.4}),t=new ye,e=new yt(xt([[ft(1.1,.5,.7,0,.27,0,.05),"#a8693c"],...hi(s=>[[ft(.1,.54,.74,s*.4,.27,0,.02),"#e8b84f"]]),[ft(1,.06,.6,0,.52,0,.02),"#ffd45e"],...[[-.3,.1],[.05,-.1],[.3,.12],[-.1,.16],[.2,-.16]].map(([s,r])=>[_t(.09,.09,.03,s,.56,r,9),"#fff0a0"])]),n),i=new yt(xt([[new Kt(.36,.36,1.12,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).scale(1,.8,1).translate(0,0,.35),"#b97845"],...hi(s=>[[new $t(.36,.045,5,12,Math.PI).rotateY(Math.PI/2).scale(1,.82,1).translate(s*.4,0,.35),"#e8b84f"]]),[ft(.2,.22,.08,0,-.02,.72,.03),"#ffd45e"]]),n);return i.position.set(0,.53,-.35),e.castShadow=i.castShadow=!0,t.add(e,i),t.position.set(dt(Ni.x),0,Et(Ni.y)),t.rotation.y=.3,t.scale.setScalar(1.15),{root:t,lid:i}}var IE={seaturtle:{size:.95,body:()=>[[De(.62,0,.1,0,1,.5,1.18,14),"#5f9f5a"],[De(.6,0,-.02,0,.96,.34,1.12,12),"#f0dfa2"],...[[0,.36,0,.24],[.3,.27,.3,.17],[-.3,.27,.3,.17],[.32,.27,-.26,.17],[-.32,.27,-.26,.17],[0,.3,.5,.15],[0,.3,-.48,.15]].map(([n,t,e,i])=>[De(i,n,t,e,1,.32,1,7),"#8cc870"]),[De(.27,0,.1,.92,.95,.9,1.1,10),"#a9d98c"],...Pf(.17,.16,1.08,.065),...hi(n=>[[De(.2,n*.5,-.02,-.62,.8,.2,1.2,8).rotateY(n*.5),"#a9d98c"],[De(.045,n*.2,.04,1.12,1,.6,.6,6),"#ffb3b0"]])],parts:hi(n=>[{at:[n*.5,.02,.42],pieces:[[De(.42,n*.4,0,-.12,1.15,.16,.5,9).rotateY(n*.35),"#a9d98c"]],move:(t,e)=>{t.rotation.z=n*(Math.sin(e*2)*.5+.1),t.rotation.y=n*Math.cos(e*2)*.25}}])},octopus:{size:1.05,body:()=>[[De(.52,0,.82,-.06,1,1.12,.98,14),"#d98adf"],[De(.4,0,.4,0,1.1,.6,1,12),"#c876d2"],...[[.26,1.2,.2],[-.3,1.08,.24],[.1,1.32,-.1]].map(([n,t,e])=>[De(.08,n,t,e,1,.8,1,6),"#efb4f0"]),...hi(n=>[[De(.12,n*.2,.72,.42,1,1.15,.6,9),"#ffffff"],[De(.065,n*.2,.72,.5,1,1.1,.6,7),"#2f2a38"],[De(.06,n*.32,.56,.42,1,.6,.5,6),"#ff9db5"]]),[new $t(.05,.014,4,8,Math.PI).rotateZ(Math.PI).translate(0,.57,.46),"#7a3f86"]],parts:[0,1].map(n=>({at:[0,.3,0],pieces:Array.from({length:4},(t,e)=>{let i=(e*2+n)/8*6.283+.2,s=Math.cos(i),r=Math.sin(i);return[xp([[s*.2,.05,r*.2],[s*.55,.02,r*.55],[s*.85,-.24,r*.85],[s*1.12,-.2,r*1.12],[s*1.22,-.02,r*1.22]],.085,6),n?"#d98adf":"#c876d2"]}),move:(t,e)=>{t.rotation.y=Math.sin(e*1.3+n*2)*.16,t.scale.y=1+Math.sin(e*2+n*3)*.3}}))},dolphin:{size:1,body:()=>[[De(.42,0,0,.1,.92,.95,2.1,14),"#7fb4d8"],[De(.38,0,-.09,.18,.9,.8,1.95,12),"#eef8ff"],[De(.3,0,.06,.78,1,.95,1.05,10),"#7fb4d8"],[De(.13,0,-.04,1.18,.8,.6,1.5,8),"#a5cde8"],...Pf(.24,.06,.92,.05),...hi(n=>[[De(.05,n*.24,-.04,.96,1,.6,.7,6),"#ffb3c0"],[De(.2,n*.42,-.18,.32,1.3,.16,.6,7).rotateZ(n*-.5),"#6ba3c9"]]),[new Me(.2,.42,5).scale(.3,1,1).rotateX(-.5).translate(0,.5,-.05),"#6ba3c9"]],parts:[{at:[0,0,-.62],pieces:[[new Kt(.07,.26,.72,9).rotateX(-Math.PI/2).translate(0,0,-.28),"#7fb4d8"],...hi(n=>[[De(.26,n*.22,0,-.68,1.1,.16,.6,7).rotateY(n*-.35),"#6ba3c9"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*7)*.32}}]},ray:{size:1.15,body:()=>[[De(.4,0,0,0,1,.32,1.35,12),"#7f8fc9"],[De(.36,0,-.05,.02,1,.26,1.25,10),"#f3efff"],...Pf(.2,.12,.36,.06),[new Kt(.012,.04,1.4,5).rotateX(Math.PI/2).translate(0,.02,-1.15),"#6a78b4"],...[[.1,.11,-.1],[-.12,.11,-.2],[0,.13,.08]].map(([n,t,e])=>[De(.05,n,t,e,1,.4,1,6),"#b8c4f2"])],parts:hi(n=>[{at:[n*.24,0,0],pieces:[[new Me(.52,1,3).scale(1,1,.14).rotateX(Math.PI/2).rotateY(n*Math.PI/2).rotateX(0).translate(n*.42,0,0),"#7f8fc9"],[De(.3,n*.3,-.03,0,1.4,.14,1.2,8),"#8f9fd8"]],move:(t,e)=>{t.rotation.z=n*Math.sin(e*2.4)*.5}}])},whale:{size:3,body:()=>[[De(.78,0,0,.2,1,.92,2.1,18),"#4f7fb8"],[De(.74,0,-.12,.34,.97,.78,2,16),"#dcecf7"],...Array.from({length:5},(n,t)=>[new $t(.7,.012,4,12,1.5).rotateZ(3.93).rotateY(0).scale(1,.84,1).translate(0,-.1,1.25-t*.24),"#a9c4dc"]),...Pf(.6,.02,1.16,.07),...hi(n=>[[De(.09,n*.62,-.12,1.2,.5,.6,1,6),"#ffb3c0"],[De(.4,n*.85,-.4,.42,1.3,.14,.5,8).rotateZ(n*-.35),"#44709f"]]),[new Me(.14,.3,5).scale(.4,1,1.2).rotateX(-.6).translate(0,.72,-.8),"#44709f"]],parts:[{at:[0,0,-1.2],pieces:[[new Kt(.12,.5,1.2,10).rotateX(-Math.PI/2).translate(0,0,-.45),"#4f7fb8"],...hi(n=>[[De(.46,n*.42,.02,-1.16,1.15,.13,.55,8).rotateY(n*-.4),"#44709f"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*1.5)*.24}}]}},p1=["#ff9f43","#ffd84f","#5fb8f5","#ff7f9d","#b98cf0","#6fe0b8"],LE=(()=>{let n=Je(9090);return Array.from({length:22},(t,e)=>({x:Ie.left+150+e*195+n()*60,y:ai+1980+n()*620,wide:110+n()*130,high:1+n()*1.6,beat:17e3+n()*15e3,many:8+Math.floor(n()*7),color:p1[e%p1.length],turn:n()*6.28}))})();function m1(n,{detail:t=1}={}){let e=new ye,i=Jt({vertexColors:!0}),s=In(Jt({vertexColors:!0,sway:.1,rim:.3}));e.visible=!1;let{rocks:r,sets:o}=RE(t),a=xt([[De(.92,0,.12,0,1,.72,.95,11),"#ffffff"],[De(.5,.5,.06,.3,1,.7,1,8),"#e8e2e0"],[De(.42,-.5,.08,-.26,1,.9,1,8),"#f2eeec"]]),l=[ei([[a,i,!0]],r,26,{tall:.9,wide:1}),...Object.entries(TE).map(([Y,W])=>ei([[W(),Y==="grass"?Jt({vertexColors:!0,sway:.22}):i,Y==="branch"||Y==="fan"]],o[Y],Y==="grass"?110:44,{tall:1.1,wide:.6})),ei([[AE(),s,!1]],o.kelp,46,{tall:4.6,wide:.8})];for(let{meshes:Y}of l)e.add(...Y);let c=CE(),{root:h,lid:u}=PE();e.add(wE(),c,h);let f=(Y,W,ot,bt)=>{let Nt=new Xe(Y,ci(W),ot);return Nt.customDepthMaterial=Wn.repeated,Nt.frustumCulled=!1,Nt.count=0,Nt.castShadow=!!bt,Nt.instanceMatrix.setUsage(Vr),e.add(Nt),Nt},d=f(xt([[De(.13,0,0,.02,.62,.95,1.35,7),"#ffffff"],[new Me(.1,.15,4).scale(.3,1,1).rotateX(Math.PI/2).translate(0,0,-.2),"#e8e8e8"],[new Me(.06,.1,4).scale(.3,1,1).translate(0,.14,0),"#e8e8e8"],...hi(Y=>[[De(.026,Y*.066,.03,.12,.6,1,1,5),"#2f2a38"]])]),i,150),p=f(xt([[new he(.34,14,7,0,6.283,0,1.75).scale(1,.85,1),"#ffc2e6"],[new he(.24,10,5,0,6.283,0,1.6).scale(1,.8,1).translate(0,.02,0),"#ff8fce"],...hi(Y=>[[De(.04,Y*.12,.08,.31,1,1.1,.6,6),"#5b3a5c"]]),...Array.from({length:6},(Y,W)=>{let ot=W/6*6.283;return[xp([[Math.cos(ot)*.2,0,Math.sin(ot)*.2],[Math.cos(ot)*.24,-.25,Math.sin(ot)*.2],[Math.cos(ot)*.15,-.5,Math.sin(ot)*.22],[Math.cos(ot)*.22,-.75,Math.sin(ot)*.16]],.02,4),"#ffd9ef"]})]),Jt({vertexColors:!0,transparent:!0,opacity:.82,rim:.7,sway:0}),kh.length),y=f(new he(.1,8,6),Jt({color:"#eefcff",transparent:!0,opacity:.62,rim:1.2,depthWrite:!1}),110),m=f(xt(Array.from({length:8},(Y,W)=>{let ot=W/8*6.283;return[De(.2+W%3*.05,Math.cos(ot)*.55,.04,Math.sin(ot)*.5,1,.7,1,7),W%2?"#8fa6b0":"#a9bcc2"]})),i,gr.length);gr.forEach(({x:Y,y:W},ot)=>m.setMatrixAt(ot,new ee().setPosition(dt(Y),0,Et(W)))),m.count=gr.length;let g=Object.fromEntries(Object.entries(IE).map(([Y,{body:W,parts:ot,size:bt}])=>{let Nt=new ye,At=new yt(xt(W()),i),rt=ot.map(({at:Bt,pieces:Pt,move:St})=>{let Lt=new yt(xt(Pt),i);return Lt.position.fromArray(Bt),Lt.castShadow=!0,Nt.add(Lt),st=>St(Lt,st)});return At.castShadow=!0,Nt.add(At),Nt.scale.setScalar(bt),Nt.visible=!1,e.add(Nt),[Y,{root:Nt,moving:rt,turn:0}]})),x=new yt(new Fe,new Qe({color:"#dffcff",transparent:!0,opacity:.075,blending:Ya,depthWrite:!1,side:sn,fog:!1})),_=Array.from({length:7},(Y,W)=>new tn(.7+W%3*.55,13).rotateZ(-.32).translate(-10+W*3.4,4.5,-5+W%3*3.2));x.geometry=xt(_.map(Y=>[Y,"#ffffff"])),x.frustumCulled=!1,x.renderOrder=3;let b=new Fe,w=[30,9,22],E=Je(5),M=Math.round(150*t);b.setAttribute("position",new qe(Float32Array.from({length:M*3},(Y,W)=>E()*w[W%3]),3));let S=new Dr(b,new Cn({uniforms:{uTime:ti,uEye:{value:new C}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform vec3 uEye; varying float vGlow; const vec3 room = vec3(${w.map(Y=>Y.toFixed(1)).join(",")});
      void main(){ vec3 at = mod(position + vec3(uTime * .12, uTime * .07 + sin(uTime * .5 + position.x) * .1, 0.) - uEye, room) - room * vec3(.5, 0., .6) + uEye; at.y = mod(position.y + uTime * .07, room.y); vec4 eye = viewMatrix * vec4(at, 1.); vGlow = fract(position.x * 7.3) * .5 + .25; gl_PointSize = (1.2 + fract(position.z * 3.1) * 2.4) * 22. / -eye.z; gl_Position = projectionMatrix * eye; }`,fragmentShader:"varying float vGlow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., .94, vGlow * smoothstep(.5, .1, d)); }"}));S.frustumCulled=!1,S.renderOrder=3,e.add(x,S),n.add(e);let P=new ee,A=new Ge,R=new Sn(0,0,0,"YXZ"),U=new C,N=new C,z=new Gt,H=(Y,W,ot,bt,Nt,At,rt,Bt=0,Pt=rt)=>Y.setMatrixAt(W,P.compose(U.set(ot,bt,Nt),A.setFromEuler(R.set(Bt,At,0)),N.set(rt,Pt,rt))),q={x:1e9,z:1e9},V=new di,F=new ee,I=[],B={air:new Gt(Sl.reef.air),sky:new Gt(Sl.reef.sky),ground:new Gt(Sl.reef.ground),sun:new Gt(Sl.reef.sun),glow:1.7,light:1.7,near:13,far:34},K=-1e9,lt=!0;return{group:e,mood:B,open(Y){K=Y},breathe(Y,W,ot,bt=1){for(let Nt=0;Nt<bt&&I.length<70;Nt++)I.push({x:Y+(Math.random()-.5)*.2,y:W,z:ot+(Math.random()-.5)*.2,size:.4+Math.random()*.7,sway:Math.random()*6})},leave(){lt=!0,I.length=0},update(Y,W,ot,bt,Nt,At,rt){let Bt=Xo(Fi(bt.x)),Pt=Sl[Bt],St=lt?1:1-Math.exp(-Y*1.3);for(let X of["air","sky","ground","sun"])B[X].lerp(z.set(Pt[X]),St);for(let X of["glow","light","near","far"])B[X]+=(Pt[X]-B[X])*St;let Lt=lt;if(lt=!1,Lt||Math.hypot(bt.x-q.x,bt.z-q.z)>1.2||Math.abs(At.wide-q.wide)>.8){let X={x:bt.x,z:bt.z,...At,slack:1.7,frustum:V.setFromProjectionMatrix(F.multiplyMatrices(Nt.projectionMatrix,Nt.matrixWorldInverse))};Lt&&(X.frustum={intersectsSphere:()=>!0}),Object.assign(q,{x:Lt?1e9:X.x,z:X.z,wide:X.wide});for(let J of l)J.refill(X)}let st=(X,J,et=0)=>Math.abs(X-bt.x)<At.wide+et&&J>bt.z-At.deep-et&&J<bt.z+At.near+et;c.visible=st(c.position.x,c.position.z,8),h.visible=st(h.position.x,h.position.z,1);let Tt=Math.min(1,(W-K)/500)*(1-Math.min(1,Math.max(0,(W-K-5e3)/800)));u.rotation.x=-Tt*1.7-(W-K>6e3?Math.max(0,Math.sin(W/900))*.04:0),Tt>.2&&h.visible&&Math.random()<Y*26&&this.breathe(h.position.x,.9,h.position.z);let Z=0;for(let X of LE){let J=ot/X.beat*6.283+X.turn,et=dt(X.x+Math.cos(J)*X.wide),at=Et(X.y+Math.sin(J*2)*X.wide*.4);if(!st(et,at,2))continue;let wt=Math.atan2(-Math.sin(J)*X.wide,Math.cos(J*2)*X.wide*.8);z.set(X.color);for(let Rt=0;Rt<X.many&&Z<150;Rt++){let O=Rt*2.4,xe=.28+Math.sqrt(Rt)*.3,fe=Math.sin(W/90+Rt*1.7)*.22,oe=et+Math.cos(O)*xe*1.2+Math.sin(W/1300+Rt)*.14,Ct=at+Math.sin(O)*xe,Be=oe-bt.x,ae=Ct-bt.z,de=Math.hypot(Be,ae);de<1.3&&(oe+=Be/(de||1)*(1.3-de),Ct+=ae/(de||1)*(1.3-de)),H(d,Z,oe,X.high+Math.sin(O*1.7)*.4+Math.sin(W/700+Rt)*.06,Ct,wt+fe,1+Rt%3*.16),d.setColorAt(Z++,z)}}d.count=Z,d.visible=Z>0;let ht=0;if(kh.forEach((X,J)=>{let et=Hm(J,ot),at=dt(et.x),wt=Et(et.y);if(!st(at,wt,1))return;let Rt=Math.sin(W/420+J*1.3);H(p,ht++,at,1.15+Math.sin(W/900+J)*.14,wt,Math.sin(W/1700+J)*.5,1.05-Rt*.09,0,1.05+Rt*.14)}),p.count=ht,p.visible=ht>0,!rt)for(let{x:X,y:J}of gr)st(dt(X),Et(J),1)&&Math.random()<Y*16&&this.breathe(dt(X)+(Math.random()-.5)*.7,.1,Et(J)+(Math.random()-.5)*.6);for(let X=I.length-1;X>=0;X--){let J=I[X];if(J.y+=Y*(1.1+J.size*.7),J.y>6.5){I.splice(X,1);continue}}I.forEach((X,J)=>H(y,J,X.x+Math.sin(W/260+X.sway)*.07,X.y,X.z,0,X.size*Math.min(1,(6.5-X.y)*1.2))),y.count=I.length,y.visible=I.length>0;for(let X of[d,p,y])X.visible&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0));for(let[X,J]of Object.entries(g)){let et=km(X,ot),{root:at}=J,wt=X==="whale"?9:2;if(at.visible=!!et&&st(dt(et.x),Et(et.y),wt),!at.visible)continue;let Rt=Math.atan2(et.vx,et.vy);J.turn+=Math.atan2(Math.sin(Rt-J.turn),Math.cos(Rt-J.turn))*Math.min(1,Y*3),at.position.set(dt(et.x),et.high,Et(et.y)),at.rotation.y=X==="octopus"?Math.sin(W/2600)*.6:J.turn;for(let O of J.moving)O(W/1e3);J.x=et.x,J.y=et.y,J.high=et.high}x.visible=B.light>1.1,x.position.set(Math.round(bt.x/3.4)*3.4+Math.sin(W/5200)*.8,0,bt.z),x.material.opacity=(.05+Math.sin(W/1900)*.018)*Math.min(1,(B.light-.95)*1.6),S.material.uniforms.uEye.value.set(bt.x,0,bt.z)},get beasts(){return Object.entries(g).filter(([,{root:Y}])=>Y.visible).map(([Y,{root:W,x:ot,y:bt}])=>({id:Y,x:ot,y:bt,high:W.position.y,...dd[Y]}))},cheer(Y){return g[Y]?.root.visible?g[Y].root.position:null}}}var Ks=n=>[1,-1].flatMap(n),hn=(n,t,e,i,s=1,r=1,o=1,a=10)=>new he(n,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,i),g1=(n,t,e,i)=>Ks(s=>[[hn(i,s*n,t,e,.8,1,.8,7),"#2f2a38"],[hn(i*.38,s*(n+i*.3),t+i*.4,e+i*.6,1,1,1,5),"#ffffff"]]),DE=(n,t,e,i,s,r)=>[[new Kt(i,i*.8,e,7).translate(n,-e/2,t),s],[new Kt(i*.95,i,e*.24,7).translate(n,-e*.9,t),r]],yp=[{at:0,air:"#bfe0ee",sky:"#fff9ef",ground:"#b9cf9c",sun:"#fff0d6",glow:1.5,light:1.85,near:26,far:62},{at:11,air:"#c6e0f2",sky:"#f6fbff",ground:"#bccbd0",sun:"#fff3e2",glow:1.45,light:1.8,near:26,far:64},{at:24,air:"#aed4f4",sky:"#ffffff",ground:"#c4d6ee",sun:"#fff6ea",glow:1.4,light:1.85,near:28,far:70}],If=Yr.map(({slope:n},t)=>n?null:[Yr[t].left,Yr[t].right]);function NE(n,t){let[e,i]=If[n]??If[n-1];if(If[n])return[e,i];let[s,r]=If[n+1];return[e+(s-e)*t,i+(r-i)*t]}var x1=(n,t)=>Math.sin(n/97+Math.sin(t/61)*1.4)*.45+Math.sin(t/83+n/211)*.35+Math.sin(n/37-t/53)*.2;function UE(){let i=[],s=Je(3131);for(let x=0;x<7;x++)i.push({y:Gn.camp.from+700-x*100,strip:0,share:0});Yr.forEach((x,_)=>{let b=x.slope?13:11;for(let w=0;w<b;w++)i.push({y:x.from+(x.to-x.from)*w/b,strip:_,share:w/b})});for(let x=0;x<6;x++)i.push({y:Gn.summit.to-x*110,strip:Yr.length-1,share:1,over:x});let r=[],o=Object.fromEntries(Object.entries({grass:"#93bf77",moss:"#86ad72",gravel:"#c9bd93",rock:"#ab9f97",dark:"#857b84",cold:"#a3a9bf",snow:"#f8fbff",shade:"#d8e5f5"}).map(([x,_])=>[x,new Gt(_)]));for(let{y:x,strip:_,share:b,over:w=0}of i){let{slope:E,high:M,up:S,back:P,deep:A}=Yr[_],R=x>Gn.camp.from,[U,N]=NE(_,b);for(let z=0;z<=150;z++){let H=-2e3+4900*z/150,q=R?0:b,V=M+S*q,F=(Gn.camp.from-280)/ge-A-P*q-(R?(Gn.camp.from-x)/ge:0)-w*110/ge,I=Math.max(0,U-60-H,H-N-60)/ge,B=E?H>E.wall[0]-40&&H<E.wall[1]+40:I===0,K=E?Math.sin(V*3.1+H/160)*.5+(s()-.5):0,lt=E&&q>0,Y=E?(s()-.5)*(B?.1:.3):x1(H,x)*.05+(s()-.5)*.03,W=lt?K*(B?.1:.42):0;I&&(Y+=_<1?Math.min(4,I*.42)+(s()-.3)*Math.min(.9,I*.2):-Math.min(V+1.5,I*.75+I*I*.02)+(s()-.5)*Math.min(1.2,I*.4)),w&&(Y-=w*w*.9),R&&!I&&(Y-=Math.max(0,(x-Gn.camp.from-60)/ge)*.12),r.push({x:dt(H)+(s()-.5)*(B&&!E?.3:.45),y:V+Y-(E&&!B?.1:.05),z:F+W+(E?0:(s()-.5)*.25*(q>0?1:0)),h:V,beyond:I,wave:x1(H,x),layer:K,chance:s()})}}let a=151,l=[],c=[],h=new C,u=new C,f=new C,d=new C,p=new Gt,y=(x,_,b)=>{h.copy(x),d.copy(u.copy(_)).sub(h),f.copy(b).sub(h),d.cross(f).normalize();let w=Math.abs(d.y),E=(x.h+_.h+b.h)/3,M=(x.wave+_.wave+b.wave)/3;if(w>.84){let S=Math.max(0,Math.min(1,E<5?0:E<12?.72+M*.9:1));p.copy(o.grass).lerp(o.moss,x.beyond?.8:Math.max(0,M)*.7).lerp(o.gravel,Math.max(0,-M)*(E<5?.75:.4)).lerp(o.shade,S),p.lerp(o.snow,S*(.55+M*.45)).multiplyScalar(.985+x.chance*.03)}else p.copy(o.rock).lerp(o.dark,Math.max(0,Math.min(1,.35-x.layer*.5+(x.chance-.5)*.3))).lerp(o.cold,Math.min(1,E/22)),E>5&&w>.64&&p.lerp(o.snow,Math.min(.55,(w-.64)*5));for(let S of[x,_,b])l.push(S.x,S.y,S.z),c.push(p.r,p.g,p.b)};for(let x=0;x<i.length-1;x++)for(let _=0;_<150;_++){let b=x*a+_,w=r[b],E=r[b+1],M=r[b+a],S=r[b+a+1];(_+x)%2?(y(w,E,S),y(w,S,M)):(y(w,E,M),y(E,S,M))}let m=new Fe;m.setAttribute("position",new ve(l,3)),m.setAttribute("color",new ve(c,3)),m.computeVertexNormals();let g=new yt(m,Jt({vertexColors:!0,rim:0}));return g.receiveShadow=!0,g.frustumCulled=!1,g}function wl(n,t){let e=[],i=[],s=t(n[0],0).length;n.forEach((o,a)=>{for(let l of t(o,a))e.push(...l)});for(let o=0;o<n.length-1;o++)for(let a=0;a<s-1;a++){let l=o*s+a,c=l+s;i.push(l,c,l+1,c,c+1,l+1)}let r=new Fe;return r.setAttribute("position",new ve(e,3)),r.setIndex(i),r.computeVertexNormals(),r}function FE(){let n=[],t=qr/ge;Vi.forEach(({trail:i,ledges:s},r)=>{let o=["#d8c39a","#d9d2c4","#e9eef5"][r],a=["#a58f6f","#9c938c","#a9b1c4"][r];i.slice(1).forEach(([l,c],h)=>{let[u,f]=i[h],d=13,p=Array.from({length:d+1},(y,m)=>{let g=m/d,x=u+(l-u)*g,_=f+(c-f)*g,b=yr(x,_);return{x:dt(x),h:b.h,z:b.z,wave:Math.sin(m*2.1+h)*.05}});u>l&&p.reverse(),n.push([wl(p,({x:y,h:m,z:g,wave:x})=>[[y,m+.035,g+t+.12+x],[y,m+.035,g-t-.3]]),o],[wl(p,({x:y,h:m,z:g,wave:x})=>[[y,m-1.15,g+t*.3],[y,m-.16,g+t+.05+x],[y,m+.035,g+t+.12+x]]),a]);for(let y=1;y<d;y+=2){let{x:m,h:g,z:x}=p[y];if(n.push([new Kt(.035,.045,.5,5).translate(m,g+.24,x+t+.02),"#8a6242"]),y+2<d){let{x:_,h:b}=p[y+2],w=Math.hypot(_-m,b-g);n.push([new Kt(.018,.018,w,4).rotateZ(Math.PI/2+Math.atan2(b-g,_-m)).translate((m+_)/2,(g+b)/2+.4,x+t+.02),"#e8d9b0"])}}});for(let[l,c]of s){let{h,z:u}=yr(l,c),f=Yo.wide/ge;n.push([ft(f*2,.34,1.35,dt(l),h-.17,u+.02,.1),"#9a93a0"],[ft(f*2-.16,.1,1.2,dt(l),h,u+.02,.05),r?"#f3f8ff":"#b9cf9c"]);for(let d of[-1,0,1])n.push([new Os(.42).scale(1.3,.8,.9).translate(dt(l)+d*f*.7,h-.5,u+.1),d?"#8a8390":"#948c96"])}});let e=new yt(xt(n.map(([i,s])=>[i,s])),Jt({vertexColors:!0,rim:.1}));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e}function OE(){let n=Kh.filter((a,l)=>l%3===0||l===Kh.length-1).map(([a,l])=>({x:dt(a),...yr(a,l)})),t=new C,e=new C,i=new C,s=new C(0,1,0),r=a=>(l,c)=>{let h=n[Math.max(0,c-1)],u=n[Math.min(n.length-1,c+1)];return e.set(u.x-h.x,u.h-h.h,u.z-h.z).normalize(),t.crossVectors(s,e).normalize(),i.crossVectors(e,t).normalize(),a.map(([f,d])=>[l.x+t.x*f+i.x*d,l.h+t.y*f+i.y*d,l.z+t.z*f+i.z*d])},o=new yt(xt([[wl(n,r([[.52,.16],[.3,.09],[-.3,.09],[-.52,.16]])),"#bfe6ff"],[wl(n,r([[.95,-.12],[.82,.34],[.62,.36],[.52,.16]])),"#ffffff"],[wl(n,r([[-.52,.16],[-.62,.36],[-.82,.34],[-.95,-.12]])),"#ffffff"]]),Jt({vertexColors:!0,rim:.3,side:sn}));return o.receiveShadow=!0,o.frustumCulled=!1,o}function BE(){let n=[],t=(o,a)=>{let{x:l,h:c,z:h}=gn(o);for(let[u,f]of a)n.push([u.translate(l,c,h),f])},e="#9b6b43",i="#c98f5e";$h.forEach((o,a)=>{let[l,c]=[["#f0704f","#fff0d0"],["#3f9bdc","#ffe08a"]][a],h=o.r/ge;t(o,[[new Kt(h*1.12,h*1.12,2.5,3,1).rotateX(Math.PI/2).rotateZ(Math.PI).scale(1,1.05,1).translate(0,h*.55,-.1),l],[new Me(.5,1.15,3,1).rotateY(Math.PI/6).scale(1,1,.1).translate(0,.56,1.17),"#5b3a3a"],[ft(.12,.12,2.7,0,h*1.72,-.1,.04),c],...Ks(u=>[[new Kt(.05,.05,1.9,5).rotateZ(u*.62).translate(u*.6,.85,1.2),c]])])}),t(ll,[...Array.from({length:8},(o,a)=>{let l=a/8*6.283;return[hn(.15,Math.cos(l)*.5,.06,Math.sin(l)*.5,1,.8,1,6),a%2?"#9a93a0":"#b5aeb8"]}),...[0,1,2].map(o=>[new Kt(.06,.07,.7,6).rotateZ(1.2).rotateY(o*2.1).translate(0,.16,0),e]),...[[-1.5,.5,.5],[1.45,.7,-.6]].map(([o,a,l])=>[new Kt(.2,.2,1.3,9).rotateZ(Math.PI/2).rotateY(l).translate(o,.2,a),i])]);let s={x:(Ui.wall[0]+Ui.wall[2])/2,y:(Ui.wall[1]+Ui.wall[3])/2};t(s,[[ft(3.1,.9,.7,0,.45,.45,.06),i],[ft(3.3,.12,.9,0,.95,.45,.04),"#fff1cf"],...Ks(o=>[[ft(.14,2.5,.14,o*1.5,1.25,.75,.04),e],[ft(.14,2.7,.14,o*1.5,1.35,-.7,.04),e]]),[ft(3.1,1.6,.12,0,1.2,-.75,.04),"#b98350"],...Array.from({length:6},(o,a)=>[ft(.58,.1,2,-1.45+a*.58,2.62,.1,.04).rotateX(.12),a%2?"#fff6e2":"#e4703a"]),...[-.9,0,.9].map((o,a)=>[new $t(.24,.07,6,14).translate(o,1.35,-.6),["#ffce3a","#ff7f9d","#7fd6a8"][a]]),...Ks(o=>[[ft(.2,.3,.16,o*.16-.6,1.16,.5,.06),"#ff7a3a"],[ft(.2,.12,.34,o*.16-.6,1.07,.58,.05),"#4b3a33"]]),[new $t(.22,.06,6,14).rotateX(Math.PI/2).translate(.55,1.07,.5),"#ffce3a"],[new $t(.2,.06,6,14).rotateX(Math.PI/2).translate(.55,1.17,.5),"#ffdb6b"]]);for(let o of[-1,1])t({x:Zr.x+o*62,y:Zr.y+10},[[new Kt(.12,.15,1.9,7).translate(0,.95,0),e],[Xt(.17,0,1.95,0,8),"#ffce3a"]]);for(let o=0;o<20;o++){let a=o/20*6.283,l=1+o%3*.05;t({x:Qn.x+Math.cos(a)*Qn.rx*l,y:Qn.y+Math.sin(a)*Qn.ry*l},[[new Os(.3+o%4*.05).scale(1.2,.7,1).rotateY(o),o%2?"#b3a9a6":"#988f94"],...o%3?[]:[[hn(.24,0,.17,0,1.2,.5,1,7),"#ffffff"]]])}t(Qn,[[new Jn(1,30).rotateX(-Math.PI/2).scale(Qn.rx/ge,1,Qn.ry/ge).translate(0,.012,0),"#6b8f97"]]),t({x:Gi.x,y:Gi.y-46},[[new Kt(.05,.07,3.4,7).translate(0,1.7,0),"#f3f6fb"],[Xt(.11,0,3.45,0,8),"#ffce3a"],...[0,1,2,3,4].map(o=>[new Os(.34-o*.02).scale(1.2,.8,1).translate(Math.cos(o*1.26)*.42,.12,Math.sin(o*1.26)*.36),o%2?"#a8adc0":"#c3c8d8"])]),t({x:Xs.x,y:Xs.y-40},[...[0,1,2].map(o=>[new Kt(.035,.045,1.2,5).translate(0,-.55,0).rotateZ(.32).rotateY(o*2.09).translate(0,1.15,0),e]),[new Kt(.13,.17,1.1,10).rotateX(1.2).translate(0,1.35,.05),"#e8b84f"],[new Kt(.19,.19,.12,10).rotateX(1.2).translate(0,1.54,.55),"#a5533f"]]),t({x:Zo.x+5,y:Zo.y-6},Ks(o=>[[new Kt(.07,.09,2,6).translate(o*.85,1,0),"#e4574d"],[ft(.5,.3,.06,o*.62,1.85,0,.02),"#ffffff"]])),t(Vs,[[ft(2.6,.12,1.8,0,.04,.6,.05),i],...[-1,0,1].map(o=>[ft(.06,.02,1.7,o*.7,.12,.6,.01),"#8a6242"]),[new Kt(.04,.05,2.4,6).translate(-1.6,1.2,0),"#f3f6fb"],[new Me(.2,.9,9,1,!0).rotateZ(Math.PI/2+.2).translate(-1.12,2.25,0),"#ff8438"]]);let r=new yt(xt(n),Jt({vertexColors:!0,rim:.15,side:sn}));return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}function zE(){let n=Je(606),t=[],e=["#8fd8ff","#b79aff","#ff9ddb","#9af0e0"],{x:i,h:s,z:r}=gn(Ws);for(let a=0;a<46;a++){let l=Math.PI*(1.03+n()*.94),c=.92+n()*.36,h=.35+n()*.75,u=h*(1.7+n()*1.3),f=Math.cos(l)*Ws.r*c/ge,d=Math.sin(l)*Ws.r*.62*c/ge;t.push([xt([[new Kt(h*.26,h*.32,u,6).translate(0,u/2,0),"#ffffff"],[new Me(h*.26,h*.55,6).translate(0,u+h*.27,0),"#ffffff"]]).rotateZ((n()-.5)*.8).rotateX((n()-.5)*.5).translate(i+f,s-.1,r+d),e[Math.floor(n()*4)]])}let o=new yt(xt(t),Jt({vertexColors:!0,rim:1.1,emissive:"#5a4a9c",emissiveIntensity:.55}));return o.castShadow=!0,o}var HE=()=>xt([[new Kt(.1,.15,.5,6).translate(0,.25,0),"#7a5638"],...[[.78,1,.85],[.62,.9,1.4],[.42,.8,1.95]].flatMap(([n,t,e],i)=>[[new Me(n,t,8).translate(0,e,0),["#3f7f62","#478a6a","#529674"][i]],[new Me(n*.72,t*.6,8).translate(0,e+t*.24,0),"#f4faff"]])]),kE=()=>xt([[new lr(.68,0).scale(1.1,.95,1).translate(0,.3,0),"#a39ca6"],[new lr(.42,0).scale(1,.8,1).translate(.5,.14,.3),"#b5aeb8"],[hn(.5,-.02,.72,-.05,1.1,.4,1,8),"#fbfdff"]]),y1={goat:["#f6f1e6","#d9cfc0","#6b5a50"],leopard:["#eef0f5","#ffffff","#6f7488"]},M1={goat:{size:.8,tall:1.5,body:()=>{let[n,t,e]=y1.goat;return[[hn(.44,0,.86,0,.95,.92,1.45,14),n],[hn(.3,0,1.12,.52,.82,1.1,.85,10),n],[hn(.27,0,1.42,.72,.9,.92,1.1,12),n],[hn(.15,0,1.33,.97,.95,.8,.9,9),"#ffe1d2"],[hn(.035,0,1.39,1.11,1.2,.8,.8,6),"#6b4a4a"],...g1(.15,1.48,.91,.055),[new Me(.09,.3,6).rotateX(Math.PI-.2).translate(0,1.12,.95),t],...Ks(i=>[[new $t(.24,.06,6,9,2.3).rotateY(Math.PI/2+i*.3).rotateX(-.5).translate(i*.12,1.6,.5),e],[hn(.1,i*.28,1.46,.66,1.5,.5,.7,7),t],[hn(.06,i*.17,1.37,.9,1,.6,.4,6),"#ffb7a8"]]),[hn(.12,0,1.08,-.66,.8,1.2,.8,7),t],[hn(.34,0,.66,.1,.9,.5,1.3,9),t]]},legs:[[.24,.4],[-.24,.4],[.24,-.4],[-.24,-.4]],leg:[.6,.1,"#f6f1e6","#6b5a50"],hip:.62},leopard:{size:.84,tall:1.35,body:()=>{let[n,t,e]=y1.leopard;return[[hn(.4,0,.72,0,.95,.9,1.6,14),n],[hn(.3,0,.6,.1,.9,.7,1.35,10),t],[hn(.4,0,1.08,.74,1,.88,.9,14),n],[hn(.17,0,.98,1.06,1.15,.75,.7,9),t],[hn(.05,0,1.05,1.17,1.2,.8,.7,6),"#ff9db5"],...g1(.17,1.14,1.03,.065),...Ks(i=>[[hn(.13,i*.27,1.42,.66,1,1,.6,8),n],[hn(.08,i*.27,1.41,.71,1,1,.5,7),"#ffb7c5"],[hn(.055,i*.23,1.02,1.03,1,.6,.4,6),"#ffb7c5"],...[[.3,.9,.35],[.36,.7,.05],[.33,.92,-.2],[.3,.72,-.42],[.2,1.05,.1],[.16,1.05,-.35],[.3,1.25,.5]].map(([s,r,o],a)=>[new $t(.065-a%2*.012,.022,5,8).rotateY(i*1.25).translate(i*s,r,o),e])])]},legs:[[.22,.42],[-.22,.42],[.22,-.42],[-.22,-.42]],leg:[.5,.125,"#eef0f5","#ffffff"],hip:.52,tail:!0}};function _1(n,{detail:t=1}={}){let e=new ye,i=Jt({vertexColors:!0});e.visible=!1;let s=zE();e.add(UE(),FE(),OE(),BE(),s);let r=(rt,Bt,Pt,St)=>{let Lt=new Xe(rt,ci(Bt),Pt);return Lt.customDepthMaterial=Wn.repeated,Lt.frustumCulled=!1,Lt.castShadow=!!St,Lt.receiveShadow=!1,e.add(Lt),Lt},o=new ee,a=new Ge,l=new Sn(0,0,0,"YXZ"),c=new C,h=new C,u=new Gt,f=(rt,Bt,Pt,St,Lt,st,Tt,Z=0,ht=Tt)=>rt.setMatrixAt(Bt,o.compose(c.set(Pt,St,Lt),a.setFromEuler(l.set(Z,st,0)),h.set(Tt,ht,Tt))),d=Je(4242),p=jh.filter(({tree:rt})=>rt).map(rt=>({...gn(rt),size:rt.size,turn:rt.turn}));for(let rt=0;rt<110*t;rt++){let Bt=d()<.5,Pt=Bt?Gn.camp.left-40-d()*900:Gn.camp.right+60+d()*900,St=Gn.camp.from+260-d()*860,Lt=Math.max(0,Gn.camp.left-60-Pt,Pt-Gn.camp.right-60)/ge;p.push({x:dt(Pt),h:Math.min(4,Lt*.42)-.1,z:Et(St),size:.9+d()*.7,turn:d()*6})}let y=r(HE(),In(Jt({vertexColors:!0})),p.length,!0),m=jh.filter(({tree:rt})=>!rt),g=r(kE(),i,m.length,!0);p.forEach(({x:rt,h:Bt,z:Pt,size:St,turn:Lt},st)=>f(y,st,rt,Bt,Pt,Lt,St)),m.forEach((rt,Bt)=>{let{x:Pt,h:St,z:Lt}=gn(rt);f(g,Bt,Pt,St,Lt,rt.turn,rt.size)});let x=[],_=[];for(let[rt,{from:Bt,to:Pt,left:St,right:Lt}]of Object.entries(Gn))for(let st=0;st<{camp:210,spring:110,cave:40,summit:26}[rt]*t;st++){let Tt=St+20+d()*(Lt-St-40),Z=Bt-14-d()*(Bt-Pt-28),ht={x:dt(Tt),...Md(Z),turn:d()*6,size:.7+d()*.8};Jh(Tt,Z)&&(rt==="camp"||rt==="spring"&&d()<.45?x.push({...ht,color:["#7fb866","#8cc473","#ffe08a","#f5a9c8","#9fc6f5"][d()<.7?Math.floor(d()*2):2+Math.floor(d()*3)]}):_.push(ht))}let b=r(xt([0,1,2,3,4].map(rt=>[new Me(.045,.3+rt%3*.1,4).translate(0,.15,0).rotateZ((rt-2)*.28).rotateY(rt*1.3).translate(Math.cos(rt*1.3)*.08,0,Math.sin(rt*1.3)*.08),"#ffffff"])),Jt({vertexColors:!0,sway:.12}),x.length);x.forEach(({x:rt,h:Bt,z:Pt,turn:St,size:Lt,color:st},Tt)=>{f(b,Tt,rt,Bt-.03,Pt,St,Lt),b.setColorAt(Tt,u.set(st))});let w=r(xt([[hn(.5,0,0,0,1.5,.34,1,14),"#eef4fd"],[hn(.34,.5,-.02,.2,1.2,.4,1,11),"#e6eefa"]]),i,_.length);_.forEach(({x:rt,h:Bt,z:Pt,turn:St,size:Lt},st)=>f(w,st,rt,Bt-.04,Pt,St,Lt)),w.receiveShadow=!0;let E=r(new Os(.2).scale(1.25,.8,.75),Jt({rim:.3}),Zh.flat().length,!0),M=["#ff8a5c","#ffd25e","#7fd6a8","#7fb8f5","#f59ac5"],S=0;Zh.forEach((rt,Bt)=>{let{up:Pt,back:St}=Vi[Bt],Lt=Math.atan2(St,Pt);for(let st of rt){let{h:Tt,z:Z}=yr(st.x,st.y);f(E,S,dt(st.x),Tt+.06,Z+.09,0,st.size*1.15,-Lt),E.setColorAt(S++,u.set(M[(S*7+Bt)%M.length]))}});let P=new yt(new Jn(1,40).rotateX(-Math.PI/2).scale(Qn.rx/ge,1,Qn.ry/ge),Jt({color:"#6fd6d8",transparent:!0,opacity:.8,rim:0,paint:"float ring = sin(length(p.xz * vec2(1., 1.7)) * 5. - uTime * 1.6) + sin(p.x * 3.1 + uTime * .9); diffuseColor.rgb += vec3(.32) * smoothstep(1.25, 1.75, ring);"})),A=gn(Qn);P.position.set(A.x,A.h+.14,A.z);let R=new yt(xt([[new Me(.26,.8,7).translate(0,.4,0),"#ff8a2c"],[new Me(.16,.55,7).translate(.02,.3,.1),"#ffe06a"],[new Me(.14,.5,6).rotateZ(.25).translate(-.16,.28,0),"#ffb03a"]]),new Qe({vertexColors:!0})),U=gn(ll);R.position.set(U.x,U.h+.14,U.z);let N=new tn(1.9,.95,12,3).translate(.95,0,0),z=N.attributes.position.array.slice(),H=gn({x:Gi.x,y:Gi.y-46}),q=new yt(N,$i("\u0110\u1EC9nh n\xFAi",{back:"#e4574d",ink:"#ffffff",height:128})),V="";q.material.side=sn,q.position.set(H.x+.06,H.h+2.85,H.z),q.castShadow=!0;let F=new Fe,I=[30,14,26],B=Math.round(260*t),K=Je(17);F.setAttribute("position",new qe(Float32Array.from({length:B*3},(rt,Bt)=>K()*I[Bt%3]),3));let lt=new Dr(F,new Cn({uniforms:{uTime:ti,uEye:{value:new C},uShow:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform vec3 uEye; const vec3 room = vec3(${I.map(rt=>rt.toFixed(1)).join(",")});
      void main(){ vec3 at = mod(position + vec3(uTime * .55 + sin(uTime * .7 + position.y) * .4, -uTime * 1.15, uTime * .2) - uEye, room) - room * vec3(.5, .2, .55) + uEye; vec4 eye = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * eye; gl_PointSize = 62. / -eye.z * (.7 + fract(position.x) * .7); }`,fragmentShader:"uniform float uShow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., 1., uShow * smoothstep(.5, .15, d)); }"}));lt.frustumCulled=!1,lt.renderOrder=3,e.add(P,R,q,lt);let Y=new Map,W=Jt({color:"#ffd25e",rim:.3});function ot({slope:rt,x:Bt}){let{from:Pt,to:St}=Vi[rt],Lt=Array.from({length:15},(Tt,Z)=>{let ht=Md(St-22+(Pt-St+16)*Z/14);return new C(dt(Bt)+Math.sin(Z*1.4)*.05,ht.h+.16,ht.z+.2)}),st=new yt(xt([[new Bs(new xs(Lt),42,.055,5),"#ffffff"],...[2,4,6,8,10,12].map(Tt=>[Xt(.1,Lt[Tt].x,Lt[Tt].y,Lt[Tt].z,7),"#ffffff"]),[new Kt(.06,.09,.6,6).translate(Lt[0].x,Lt[0].y+.1,Lt[0].z-.1),"#e4574d"]]),W);return st.castShadow=!0,st.frustumCulled=!1,e.add(st),st}let bt=Object.fromEntries(Object.entries(M1).map(([rt,{size:Bt,body:Pt,legs:St,leg:[Lt,st,Tt,Z],hip:ht,tail:X}])=>{let J=new ye,et=new yt(xt(Pt()),i),at=St.map(([wt,Rt])=>{let O=new yt(xt(DE(0,0,Lt,st,Tt,Z)),i);return O.position.set(wt,ht,Rt),O.castShadow=!0,J.add(O),O});if(X){let wt=new yt(xt(Array.from({length:7},(Rt,O)=>[hn(.13+O*.008,0,Math.sin(O*.5)*.16,-O*.16,1,1,1.1,8),O%2?"#c9cedb":"#eef0f5"])),i);wt.position.set(0,.82,-.58),J.add(wt),at.tail=wt}return et.castShadow=!0,J.add(et),J.scale.setScalar(Bt),J.visible=!1,e.add(J),[rt,{root:J,parts:at,turn:0,step:0}]}));n.add(e);let Nt={air:new Gt,sky:new Gt,ground:new Gt,sun:new Gt,glow:1.5,light:1.8,near:26,far:62};function At(rt){let Bt=rt<yp[1].at?0:1,Pt=yp[Bt],St=yp[Bt+1],Lt=Math.max(0,Math.min(1,(rt-Pt.at)/(St.at-Pt.at)));for(let st of["air","sky","ground","sun"])Nt[st].set(Pt[st]).lerp(u.set(St[st]),Lt);for(let st of["glow","light","near","far"])Nt[st]=Pt[st]+(St[st]-Pt[st])*Lt}return At(0),{group:e,mood:Nt,shine:At,leave(){},update(rt,Bt,Pt,St,{ropes:Lt,flag:st},Tt,Z,ht){At(St.y);let X=(J,et=0)=>Math.abs(J.x-St.x)<13+et&&Math.abs(J.z-St.z)<16+et;if(V!==(st?.name??"")){V=st?.name??"";let J=q.material;q.material=$i(V||"\u0110\u1EC9nh n\xFAi",{back:"#e4574d",ink:"#ffffff",height:128}),q.material.side=sn,J.map.dispose(),J.dispose()}if(q.visible=X(H,6),q.visible){let J=N.attributes.position;for(let et=0;et<J.count;et++){let at=z[et*3];J.setXYZ(et,at,z[et*3+1]+Math.sin(Bt/420+at)*.03*at,Math.sin(Bt/190+at*2.6)*.13*Math.min(1,at))}J.needsUpdate=!0}if(R.visible=X(U,2),R.scale.set(1+Math.sin(Bt/90)*.08,1+Math.sin(Bt/130)*.16+Math.sin(Bt/47)*.07,1),R.rotation.y=Bt/700,!Tt&&X(A,1)&&Math.random()<rt*7){let J=Math.random()*6.283,et=Math.random();ht.steam(A.x+Math.cos(J)*et*2.8,A.h+.3,A.z+Math.sin(J)*et*1.5)}s.material.emissiveIntensity=.5+Math.sin(Bt/900)*.16,lt.visible=!Tt&&St.y>5,lt.material.uniforms.uShow.value=Math.min(.9,(St.y-5)/6),lt.material.uniforms.uEye.value.set(St.x,St.y,St.z);for(let{id:J,slope:et,x:at}of Lt){let wt=J+et+at;Y.has(wt)||Y.set(wt,ot({slope:et,x:at}))}for(let[J,et]of Y)Lt.some(({id:at,slope:wt,x:Rt})=>at+wt+Rt===J)||(et.removeFromParent(),et.geometry.dispose(),Y.delete(J));for(let[J,et]of Object.entries(bt)){let at=vd(J,Pt),wt=gn(at),{root:Rt,parts:O}=et;if(Rt.visible=X(wt,2),!Rt.visible)continue;et.step+=rt*at.speed*7;let xe=at.speed?Math.atan2(at.vx,at.vy):et.turn,fe=at.speed?Math.sin(et.step)*.55:0;et.turn+=Math.atan2(Math.sin(xe-et.turn),Math.cos(xe-et.turn))*Math.min(1,rt*4),Rt.position.set(wt.x,wt.h+Math.abs(Math.sin(et.step))*(at.speed?.05:0),wt.z),Rt.rotation.y=et.turn,O.forEach((oe,Ct)=>{oe.rotation.x=Ct===0||Ct===3?fe:-fe}),O.tail&&(O.tail.rotation.y=Math.sin(Bt/600)*.5,O.tail.rotation.x=-.3+Math.sin(Bt/900)*.15),Object.assign(et,{x:at.x,y:at.y}),Z.add(wt.x,wt.z,.5,wt.h+.03)}},get beasts(){return Object.entries(bt).filter(([,{root:rt}])=>rt.visible).map(([rt,{root:Bt,x:Pt,y:St}])=>({id:rt,x:Pt,y:St,spot:Bt.position,tall:M1[rt].tall,...ol[rt]}))},cheer(rt){return bt[rt]?.root.visible?bt[rt].root.position:null}}}function b1(n){let t=[],e=[dt(gi.x),0,Et(gi.y)],i="#f7fbff",s=Je(99);for(let a of[-1,1])t.push([ft(.62,2.7,.62,a*1.65,1.35,0,.12),"#a39ca6"],[ft(.82,.3,.82,a*1.65,2.75,0,.1),"#b5aeb8"],[hn(.44,a*1.65,2.95,0,1,.5,1,9),i],[new Os(.5).translate(a*2.25,.2,.25),"#948c96"]);t.push([ft(4.3,.42,.5,0,3.12,0,.1),"#9b6b43"],[ft(4,.14,.56,0,3.38,0,.06),i]);for(let[a,l,c,h]of[[-9,-17,9,9],[1,-21,12,14],[11,-18,9,8.5]]){let u=new Me(c,h,9,4),f=u.attributes.position;for(let d=0;d<f.count;d++)f.getY(d)<h/2-.1&&f.setXYZ(d,f.getX(d)*(.86+s()*.28),f.getY(d),f.getZ(d)*(.86+s()*.28));t.push([u.translate(a,h/2-1,l),"#9aa3b5"],[new Me(c*.46,h*.46,9).translate(a,h*.77-.95,l+.05),i])}let r=new yt(xt(t),Jt({vertexColors:!0,rim:.12}));r.position.set(...e),r.castShadow=!0;let o=new yt(new tn(2.6,.5),$i("N\xFAi Tuy\u1EBFt",{width:320,height:64,back:"#fff1cf"}));return o.position.set(e[0],3.12,e[2]+.27),n.add(r,o),{mesh:r,sign:o}}function v1(n){let t=new ye,e=Jt({vertexColors:!0,side:sn,rim:.3});return t.add(new yt(n==="sled"?xt([[ft(.72,.09,1.35,0,.24,0,.04),"#e4703a"],...Ks(i=>[[ft(.07,.07,1.5,i*.3,.05,0,.03),"#8a5a3a"],[ft(.07,.24,.07,i*.3,.15,.4,.02),"#8a5a3a"],[ft(.07,.24,.07,i*.3,.15,-.4,.02),"#8a5a3a"],[new $t(.17,.035,5,8,2.2).rotateY(Math.PI/2).translate(i*.3,.22,.74),"#8a5a3a"]]),[ft(.6,.06,.5,0,.31,-.3,.03),"#ffd25e"]]):xt([...Array.from({length:9},(i,s)=>{let r=(s-4)*.2;return[new tn(.62,1.35,2,3).rotateX(-Math.PI/2+.1).translate(0,0,0).rotateZ(-r*.9).translate(Math.sin(r)*2.9,Math.cos(r)*1.7+1,-.1),["#ff6f61","#fff6e2","#ffd25e"][s%3]]}),...Ks(i=>[-.4,.4].flatMap(s=>[1.05,2.1].map(r=>{let o=new C(i*r,2.62-r*r*.13,s),a=new C(i*.22,.95,0),l=o.distanceTo(a);return[new Kt(.012,.012,l,3).translate(0,l/2,0).applyQuaternion(new Ge().setFromUnitVectors(new C(0,1,0),o.clone().sub(a).normalize())).translate(a.x,a.y,a.z),"#ffffff"]})))]),e)),t.children[0].castShadow=!0,{id:n,root:t,dispose(){t.removeFromParent(),t.children[0].geometry.dispose(),e.dispose()}}}function E1(n,t){let e={pinecone:n.geometry["prop-pinecone"],mushroom:n.geometry["prop-morel"],bamboo:xt([[new Me(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new Me(.14,.22,9).translate(0,.11,0),"#a5764c"],[new Me(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:xt([[new he(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new he(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[_t(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:xt([...[-1.1,-.55,0,.55,1.1].map((o,a)=>[new Me(.09,.3-Math.abs(a-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(o).translate(0,.16,0),a%2?"#f0683a":"#e44c35"]),[_t(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:xt([...[-2,-1,0,1,2].map(o=>[new he(1,8,6).scale(.055,.19-Math.abs(o)*.018,.07).translate(0,.15,0).rotateZ(o*-.36).translate(0,.03,0),o%2?"#ffb7a3":"#ffe1d2"]),[Xt(.07,0,.05,0,8),"#ff9d86"]]),starfish:xt([...[0,1,2,3,4].map(o=>[new Me(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(o*1.2566),o%2?"#ff9a4d":"#ff8438"]),[Xt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(o=>[Xt(.018,Math.sin(o*-1.2566)*.13,Math.cos(o*1.2566)*.13,.045,5),"#fff0d8"])].map(([o,a])=>[o.translate(0,.24,0),a])),crystal:xt([[new zn(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new zn(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new zn(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]]),coral:xt([...[-.7,0,.7].flatMap((o,a)=>[[new Kt(.03,.055,.34+a%2*.1,6).translate(0,.18,0).rotateZ(o).translate(0,.02,0),a%2?"#ff7f9d":"#ff9db5"],[Xt(.055,-Math.sin(o)*(.36+a%2*.1),.02+Math.cos(o)*(.36+a%2*.1),0,7),"#ffd0da"]])]),pearl:xt([...[0,1].map(o=>[new he(.24,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,.5,.9).rotateX(o?-.95:Math.PI).translate(0,o?.16:.13,o?-.08:0),o?"#cdb4e6":"#b79ad6"]),[Xt(.095,0,.17,.05,11),"#ffffff"]]),mountainherb:xt([...[0,1,2,3,4].map(o=>{let a=o*1.256;return[new he(1,8,5).scale(.06,.17,.03).translate(0,.16,0).rotateZ(.55).rotateY(a),o%2?"#6fbf5e":"#8fd672"]}),[Xt(.05,0,.3,0,7),"#ffe27a"]]),edelweiss:xt([[new Kt(.018,.025,.24,5).translate(0,.12,0),"#8fb58a"],...Array.from({length:8},(o,a)=>[new he(1,7,5).scale(.045,.035,.13).translate(0,0,.13).rotateY(a*.785).translate(0,.26+a%2*.02,0),a%2?"#ffffff":"#eef3ff"]),...[0,1,2].map(o=>[Xt(.045,Math.cos(o*2.1)*.045,.3,Math.sin(o*2.1)*.045,7),"#ffd84f"])]),quartz:xt([[-.12,.3,-.3,"#c6a8ff"],[.02,.46,.05,"#e3d2ff"],[.15,.26,.42,"#a98cf0"]].flatMap(([o,a,l,c])=>[[new Kt(.06,.075,a,6).translate(0,a/2,0).rotateZ(-l).translate(o,0,0),c],[new Me(.06,.12,6).translate(0,a+.06,0).rotateZ(-l).translate(o,0,0),"#f6efff"]])),oldcoin:xt([[_t(.17,.17,.05,0,0,0,16).rotateX(Math.PI/2).translate(0,.2,0),"#f0b93a"],[_t(.125,.125,.06,0,0,0,14).rotateX(Math.PI/2).translate(0,.2,0),"#ffd96a"],[ft(.07,.07,.066,0,.2,0,.008),"#b8842a"]])},i=Jt({vertexColors:!0,rim:.6}),s=xl.map(gn),r=xl.map((o,a)=>{let l=new yt(e[o.kind],i);return l.position.set(s[a].x,s[a].h,s[a].z),l.castShadow=!0,t.add(l),l});return{update(o,a,l,c){r.forEach((h,u)=>{let{x:f,z:d}=h.position;if(Math.abs(f-l.x)>17||Math.abs(d-l.z)>20){h.visible=!1;return}let{cycle:p,kind:y}=Ug(u,a);h.visible=c[u]!==p,h.geometry=e[y],h.position.y=s[u].h+.06+Math.abs(Math.sin(o/420+u))*.09,h.rotation.y=o/1300+u,h.scale.setScalar(y==="crystal"?1.5:1.35)})}}}function GE(n){let[t,e,i,s]=Fn.wall,r=(i-t)/ge,o=(s-e)/ge,a=dt((t+i)/2),l=Et((e+s)/2),c=f=>f%2?"#b77d4f":"#a56c41",h=[];for(let f=0;f<7;f++){let d=.14+f*.27,p=f>2;h.push([_t(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l-o/2),c(f)]);for(let y of[-1,1])h.push([_t(.135,.135,o+.3,0,0,0,8).rotateX(Math.PI/2).translate(a+y*r/2,d+.02,l),c(f+1)]);p||h.push([_t(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(a,d,l+o/2),c(f)])}h.push([ft(r+.4,.1,.5,a,.86,l+o/2+.06,.04),"#e3b374"],[ft(r,.06,o,a,.05,l,.02),"#7d5a3c"]);for(let f of[-1,1])for(let d=0;d<(f>0?3:5);d++)h.push([new xn(r+.9,.07,.42).rotateX(f*.62).translate(a,2.72-d*.235,l+f*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([_t(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(a,2.86,l),"#3f7449"]),h.push([_t(.24,.2,.5,a-r/2-.45,.25,l+o/2+.15,12),"#b98048"],[_t(.25,.25,.05,a-r/2-.45,.42,l+o/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((f,d)=>[_t(.015,.015,.5,a-r/2-.45+f,.62,l+o/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((f,d)=>[Xt(.045,a-r/2-.45+f,.88,l+o/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((f,d)=>[new Kt(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(a+r/2+.62,.5-d*.001,l+o/2+.1+d*.012),f]));let u=new yt(xt(h),n);return u.castShadow=u.receiveShadow=!0,u}var VE=()=>xt([[Xt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[Xt(.13,-.12,.32,.05,9),"#e58f70"],[_t(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[Xt(.065,.41,.47,.03,7),"#fff6e4"],[Xt(.065,.43,.4,-.03,7),"#fff6e4"]]);function S1(n,t,e,i){let s=Jt({vertexColors:!0}),r=new ye,o=GE(s),a=bl({label:Fn.label,icon:Fn.icon,x:Fn.wall[0]-62,y:Fn.y-8},s),l=new qi(n,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(dt((Fn.wall[0]+Fn.wall[2])/2)+.55,.5,Et(Fn.wall[3])-.5),r.add(o,a,l.root);let c=(S,P,A)=>{let R=new Xe(S,ci(P),A);return R.customDepthMaterial=Wn.repeated,R.count=0,R.frustumCulled=!1,R.instanceMatrix.setUsage(Vr),t.add(R),R},h=c(dp(),s,16),u=c(VE(),s,24),f=c(new Jn(.075,12).rotateX(-Math.PI/2),new Qe({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new Ur(.3,.38,24).rotateX(-Math.PI/2),new Qe({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);f.renderOrder=6,u.castShadow=h.castShadow=!0,t.add(r);let p=new ee,y=new Ge,m=new C,g=new C(1,1,1),x=new C(0,1,0),_=new C(0,0,1),b=new C,w=new Set,E=new Map;return{update(S,P,A,R,U,N){r.visible=Math.hypot(R.x-dt(Fn.x),R.z-Et(Fn.y))<24,r.visible&&l.update(S,P,N&&Math.hypot(N.x-Fn.x,N.y-Fn.y)<130?{kind:"wave",time:P}:{});let z=0;for(let{from:q,way:V,far:F,time:I,beast:B,x:K,y:lt,down:Y,safe:W}of U.flights){let ot=(A-I)/Fg(F),bt=I+":"+q.x;if(ot>=1&&!w.has(bt)){w.add(bt);let Nt=dt(K??q.x+V.x*F),At=Et(lt??q.y+V.y*F);B?W?i.hearts(Nt,1.4,At,4):i.burst(Nt,.9,At,["#ffffff","#fff6d5","#ffe27a"],Y?6:9):i.dust(Nt,At),Y&&M(Nt,At,1.4)}if(!(ot<0||ot>=1)&&(b.set(V.x,.12-ot*.24,V.y).normalize(),h.setMatrixAt(z++,p.compose(m.set(dt(q.x+V.x*F*ot),.78+Math.sin(ot*Math.PI)*.12,Et(q.y+V.y*F*ot)),y.setFromUnitVectors(_,b),g)),z>=16))break}h.count=z,h.instanceMatrix.needsUpdate=!0,w.size>60&&w.clear();for(let[q,{back:V}]of Object.entries(U.beasts))V>A&&E.set(q,V);z=0;let H=0;for(let{x:q,y:V,born:F,until:I,owner:B,free:K,kind:lt}of U.meat){if(A<F||z>=24)continue;let Y=dt(q),W=Et(V),ot=Math.min(1,(A-F)/350),bt=ot*(I-A<8e3&&Math.sin(P/90)>.3?.6:1)*(Oi[lt].big?1.35:.95);Math.abs(Y-R.x)>20||Math.abs(W-R.z)>22||(u.setMatrixAt(z++,p.compose(m.set(Y,.12+Math.abs(Math.sin(P/380+q))*.12+Math.sin(ot*Math.PI)*.7,W),y.setFromAxisAngle(x,P/900+q),g.setScalar(Math.max(.01,bt)))),(B===U.own||A>=K)&&d.setMatrixAt(H++,p.compose(m.set(Y,.03,W),y.identity(),g.setScalar(1+Math.sin(P/220)*.08))))}if(g.setScalar(1),u.count=z,u.instanceMatrix.needsUpdate=!0,d.count=H,d.instanceMatrix.needsUpdate=!0,z=0,U.aim&&N)for(let q=34+P/9%20;q<U.aim.far&&z<22;q+=20)f.setMatrixAt(z++,p.compose(m.set(dt(N.x+U.aim.x*q),.05,Et(N.y+U.aim.y*q)),y.identity(),g.setScalar(1.25-q/800)));g.setScalar(1),f.count=z,f.instanceMatrix.needsUpdate=!0},returned(S,P){return P>=E.get(S)?(E.delete(S),!0):!1},puff:M};function M(S,P,A=1){for(let R=0;R<16;R++){let U=R/16*Math.PI*2,N=.5+Math.random()*.7;i.add("puff",S+Math.cos(U)*.25,.3+Math.random()*.8,P+Math.sin(U)*.25,{vx:Math.cos(U)*N,vy:.35+Math.random()*.5,vz:Math.sin(U)*N,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*A,color:R%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function w1({last:n,start:t=0}){let e=Math.min(n,Math.max(0,t)),i=[],s=0,r=null,o=0,a=12,l=0,c=90,h=!1,u=f=>(e=f,i=[],o=s,e);return{get level(){return e},step(f){if(!(f>0)||f>1){i=[];return}if(s+=f,i.push(f),i.length<45)return;let d=i.sort((y,m)=>y-m).slice(0,41),p=d.reduce((y,m)=>y+m,0)/d.length;if(i=[],p>.02){if(o=s,h)return h=!1,a=Math.min(600,a*4),u(e+1);if(s<l)return;if(e<n)return r??={level:e,pace:p},u(Math.min(n,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:y}=r;return r=null,l=s+c,c=Math.min(1200,c*3),u(y)}r=null;return}if(p>.0182){o=s;return}if(r=null,h&&s-o>6&&(h=!1),e>0&&s-o>a)return h=!0,u(e-1)}}}var Tl=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],T1={get(){try{let n=localStorage.getItem("vuon/quality");return n===null?NaN:Number(n)}catch{return NaN}},set(n){try{localStorage.setItem("vuon/quality",String(n))}catch{}}},A1=.69;function WE(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var oa={sky:"#fffaf4",ground:"#bcd99a",glow:1.55,sun:"#fff3df",light:1.9};function Mp(n){let t=new Va(oa.sky,oa.ground,oa.glow),e=new qa(oa.sun,oa.light);return n.add(t,e,e.target),e.userData.sky=t,e}async function XE({canvas:n,overlay:t,stage:e,still:i}){let s=await ig(),r=matchMedia("(pointer: coarse)").matches,o=T1.get(),a=Tl[o]?o:r?1:0,l=w1({last:Tl.length-1,start:a}),c=new Bh({canvas:n,antialias:a<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=nn,c.shadowMap.enabled=!0,c.shadowMap.type=Br,c.info.autoReset=!1;let h=Gg(s),u=new rr;u.background=new Gt("#bfe6f5"),u.fog=new Sa("#cdebd9",24,46);let f=Mp(u);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,f.shadow.radius=5,f.shadow.intensity=.55;let d=new Bn(30,1.6,.5,120),p=new ye;u.add(p);let y=bg(s,{detail:r?.6:1});p.add(y.group);let m=_f(s,u),g=wg(s,p,m,{detail:r?.6:1}),x=Pg(s,p),_=zg(s,p),b=c1(s,p,m),w=S1(s,p,h,m),E=d1(p,m),M=E1(s,u),S=Wg(t),P,A,R="land",U=()=>A??=_1(u,{detail:r?.6:1});b1(p);let N=()=>P??=m1(u,{detail:r?.6:1}),z=new qi(s,"panda",{seed:3,lite:!0});z.root.scale.setScalar(ea),z.root.position.set(dt(_i.x),.4,Et(_i.y)-.72),z.dress({hat:"cone"}),p.add(z.root);let H=C1(u,72),q=Vg({library:s,items:h,contactShadows:C1,lights:Mp}),V=qE(s),F={width:900,height:560},I=n.parentElement,B=!1,K=!1,lt=0,Y={x:0,y:0,z:0,distance:17,ready:!1},W=new Map,ot=new Map,bt=new Map,Nt=new Map,At=new Map,rt=new Map,Bt=new Map,Pt=new Map,St=new Map,Lt=new C,st=new Or,Tt=new si(new C(0,1,0),0),Z=new di,ht=new ee,X=new Ri(new C(-16,-1,-12),new C(16,6,12)),J=[],et=0,at=R1(Y);n.addEventListener("webglcontextlost",k=>{k.preventDefault(),K=!0}),n.addEventListener("webglcontextrestored",()=>{K=!1});function wt(){let{ratio:k,shadow:$,pixels:tt}=Tl[a];c.setPixelRatio(Math.min(devicePixelRatio||1,k,Math.sqrt(tt*1e6/(F.width*F.height)))),c.setSize(F.width,F.height,!1),f.castShadow=$>0,$&&f.shadow.mapSize.x!==$&&(f.shadow.mapSize.set($,$),f.shadow.map?.dispose(),f.shadow.map=null)}function Rt(){let k=n.getBoundingClientRect();!k.width||!k.height||(F={width:k.width,height:k.height},d.aspect=F.width/F.height,d.updateProjectionMatrix(),q.resize(F.width/F.height),wt())}function O(k){document.hidden||l.step(k)===void 0||({level:a}=l,T1.set(a),wt())}function xe(k){k!==B&&(B=k,k?e.prepend(n):I.prepend(n),n.classList.toggle("at-table",k),S.clear(),Rt())}function fe(k,$,tt,ct,ut){let Mt=k.get($);return Mt&&Mt.animal!==tt&&(Mt.dispose(),k.delete($),Mt=null),Mt||(Mt=new qi(s,tt,ct),Mt.root.scale.setScalar(ut),u.add(Mt.root),k.set($,Mt)),Mt}function oe(k,$){for(let[tt,ct]of k)$.has(tt)||(ct.dispose(),k.delete(tt))}let Ct=new C,Be=new C(0,1,0),ae=new C(0,1,0);function de(k,$,tt,ct=1){Y.filming&&(Object.assign(Y,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let ut=F.height>520,Mt=$?ut?15:11.2:20,Ot=tt?Mt*.7:Mt,Yt=$?$.x:Math.sin(ti.value*.07)*1.4,ie=$?$.z-.3:-.4,ce=$?.y??0,He=!Y.ready||i.matches||Math.hypot(Yt-Y.x,ie-Y.z)>9,Ve=He?1:1-Math.exp(-k*4.5*ct);Y.y+=(ce-Y.y)*Ve;let on=He?1:1-Math.exp(-k*5.5*ct);Y.x+=(Yt-Y.x)*on,Y.z+=(ie-Y.z)*on,Y.distance+=(Ot-Y.distance)*(Y.ready?1-Math.exp(-k*3):1),Y.ready=!0,Y.aspect=d.aspect,d.position.set(Y.x,Y.y+.5+Math.sin(A1)*Y.distance,Y.z+Math.cos(A1)*Y.distance),d.lookAt(Y.x,Y.y+.5,Y.z),d.updateMatrixWorld(),T()}function L(k,$){let tt=Y.filming?1-Math.exp(-k*($.quick?26:9)):1;Y.filming=!0,Y.y=0,d.position.lerp($.eye,tt),Ct.lerp($.look,tt),Be.lerp($.up??ae,tt).normalize(),d.up.copy(Be),d.lookAt(Ct),d.up.set(0,1,0),Object.assign(u.fog,$.far?{near:48,far:118}:{near:24,far:46}),d.fov!==$.fov&&(d.fov=$.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let ct=$.reach?$.eye:$.look;Object.assign(Y,{x:ct.x,z:ct.z,reach:$.reach,tilt:Math.atan2(Ct.x-d.position.x,Ct.z-d.position.z)+d.position.y*.1}),$.reach||(Y.x=$.eye.x,Y.z=$.eye.z-5),T()}function T(){let k=.021484375,$=Math.round(Y.x/k)*k,tt=Math.round(Y.z/k)*k,ct=Math.round(Y.y/k)*k;f.target.position.set($,ct,tt),f.position.set($-6,ct+13,tt+6.5),f.target.updateMatrixWorld()}function Q(k,$,tt){Lt.set(k,$,tt).project(d);let ct=(Lt.x+1)/2*F.width,ut=(1-Lt.y)/2*F.height;return{x:ct,y:ut,seen:Lt.z<1,inside:Lt.z<1&&ct>-140&&ct<F.width+140&&ut>-20&&ut<F.height+90}}function It(k,$){let{now:tt}=$,ct=k.gesture;if(ct)return ct;if(ks(k)&&$.works.has(k.id)&&tt-$.works.get(k.id).started<500)return{kind:"dive",time:tt,reach:!0};let ut=tt-$.poops.get(k.id);if(ut<jm)return{kind:"squat",time:ut};let Mt=$.impacts.get(k.id);if(Mt&&tt-Mt.started<1320)return{kind:Mt.action==="flower"?"smitten":"splat",time:tt-Mt.started};let Ot=$.works.get(k.id);if(Ot&&tt-Ot.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[Ot.kind]??"dig",time:tt-Ot.started,heading:Math.atan2(Ot.x-k.x,Ot.y-k.y)};for(let ce of $.projectiles)if(ce.id===k.id&&tt-ce.started<460&&tt>=ce.started)return{kind:"toss",time:tt-ce.started};if(k.fishing)return{kind:"fish",time:tt-k.fishingSince};if(k.seat)return{kind:"sit",time:tt};if(k.fun?.kind==="coaster")return{kind:"whee",time:tt,quick:$.fun?.state?.coaster.phase==="run"&&b.speed>3.4};if(k.fun?.kind==="wheel")return{kind:"whee",time:tt};if(k.fun?.kind==="karts")return{kind:"whee",time:tt,driving:!0};if(k.fun?.kind==="toss")return{kind:k.id===$.identity&&$.fun?.pull===1?"aim":"free",time:tt,heading:Math.PI};if(k.fun?.kind==="archery")return{kind:"aim",time:tt,pull:k.id===$.identity?$.fun?.pull:.5,heading:Math.PI};if(k.trip)return{kind:k.trip.kind==="sled"?"sled":"hang",time:tt};if(k.behind)return{kind:"perch",time:tt};if(k.ride==="boat")return{kind:"row",time:tt,stroke:rt.get(k.id)?.stroke??0};if(k.ride&&!Ys(k))return{kind:"ride",time:tt,turn:(rt.get(k.id)?.spin??0)*.45,quick:k.speed>.6};if(xr(k)){if(yd(k)&&xd(k)!=="ledge")return{kind:"climb",time:tt,quick:k.speed>.04,tired:k.grip&&Ym(k.grip,$.time)<.3,heading:Math.PI};if(_d(k))return{kind:"swim",time:tt}}let Yt=k.id===$.identity&&$.hunt.aim;if(k.bow&&(Yt||!k.speed))return{kind:"aim",time:tt,pull:Yt?1:.1,still:!0,heading:Yt?Math.atan2(Yt.x,Yt.y):void 0};if(ks(k))return{kind:"dive",time:tt,quick:k.speed>.1,stung:k.stung>$.time};if(Ys(k))return{kind:"swim",time:tt,quick:k.speed>.1};let ie=$.reactions.get(k.id);return ie?.expires>tt&&!k.speed?ie.value==="\u{1F44B}"?{kind:"wave",time:tt}:ie.value==="\u{1F389}"?{kind:"cheer",time:2400-(ie.expires-tt)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[ie.value]??"happy"}:k.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(k.carrying)?"haul":"carry",time:tt}:{}}function vt(k,$,tt){let ct=$.kind==="fish"?"rod":$.kind==="bonk"?"club":$.kind==="pour"?"can":$.kind==="aim"&&tt.fun?.kind!=="toss"||tt.bow?"bow":$.kind==="carry"||$.kind==="haul"?tt.carrying:"";k.gear!==ct&&(k.gear=ct,k.hold(ct?ct==="rod"?vr.rod(h.rod.clone()):ct==="club"?vr.club(h.club.clone()):ct==="can"?vr.can(h.can.clone()):ct==="bow"?vr.bow(h.bow.clone()):vr[$.kind](h.make(ct)):null))}let Vt=new No({color:"#fdfdf0",transparent:!0,opacity:.85}),qt=new he(.075,10,8),mt=new Li({color:"#f0604f"});function gt(k,$,tt){let ct=At.get($.id);if(!ct){let on=new Fe;on.setAttribute("position",new qe(new Float32Array(42),3)),ct={rope:new Aa(on,Vt),bob:new yt(qt,mt)},ct.rope.frustumCulled=!1,u.add(ct.rope,ct.bob),At.set($.id,ct)}let ut=Math.min(1,Math.max(0,(tt-$.fishingSince-260)/420));k.root.updateWorldMatrix(!1,!0);let Mt=k.held.localToWorld(new C(0,1.24,0)),Ot=wd($),Yt=dt(Ot.x),ie=Et(Ot.y),ce=Math.sin(tt/260)*.02+(Math.sin(tt/900)>.8?Math.sin(tt/45)*.03:0),He=new C(Mt.x+(Yt-Mt.x)*ut,Mt.y+(.06+ce-Mt.y)*ut+Math.sin(ut*Math.PI)*.5,Mt.z+(ie-Mt.z)*ut),Ve=ct.rope.geometry.attributes.position;for(let on=0;on<14;on++){let fi=on/13;Ve.setXYZ(on,Mt.x+(He.x-Mt.x)*fi,Mt.y+(He.y-Mt.y)*fi-Math.sin(fi*Math.PI)*.22*ut,Mt.z+(He.z-Mt.z)*fi)}Ve.needsUpdate=!0,ct.bob.position.copy(He)}function Wt(k,$,tt,ct,ut,Mt,Ot){let Yt=k.outfit?.friend,ie=Bt.get(k.id);ie&&ie.id!==Yt&&(ie.dispose(),Bt.delete(k.id),ie=void 0),Object.hasOwn(ul,Yt??"")&&(ie||(ie=new pl(Yt,ea),u.add(ie.root),Bt.set(k.id,ie)),ie.root.visible=!k.behind&&!k.ride&&!k.seat,ie.follow(tt,ct,ut,Mt,$.turn??$.heading,Ot),ie.root.visible&&H.add(ie.x,ie.z,.2,Ot+.02))}function le(k,$,tt,ct){let ut=rt.get($.id);ut?.id!==$.ride&&(ut?.dispose(),ut=Jg($.ride),ut.root.scale.setScalar(.92),u.add(ut.root),rt.set($.id,ut),ut.at={x:tt,z:ct});let Mt=Math.hypot(tt-ut.at.x,ct-ut.at.z),Ot=Math.max(-.22,Math.min(.22,Math.sin(k.heading-k.turn)*.5));ut.at={x:tt,z:ct},Mt<3&&ut.roll(Mt),ut.root.position.set(tt,0,ct),ut.root.rotation.set(0,k.turn,-Ot,"YXZ"),k.root.position.set(tt-Math.sin(k.turn)*Js.driver.back,Js.driver.up,ct-Math.cos(k.turn)*Js.driver.back)}function G(k,$,tt,ct,ut){let Mt=rt.get($.id);Mt?.id!=="boat"&&(Mt?.dispose(),Mt=mp(),u.add(Mt.root),rt.set($.id,Mt),Mt.at={x:tt,z:ct});let Ot=Math.hypot(tt-Mt.at.x,ct-Mt.at.z);Mt.at={x:tt,z:ct},Ot<3&&Mt.roll(Ot),Mt.turn=$.fishing?Mt.turn??k.turn:k.turn,Mt.root.position.set(tt,gp+Math.sin(ut/700)*.03,ct),Mt.root.rotation.y=Mt.turn,Mt.row(ut),k.root.position.set(tt+Math.sin(Mt.turn)*ro.driver.front,ro.driver.up+Math.sin(ut/700)*.03,ct+Math.cos(Mt.turn)*ro.driver.front),$.speed>.4&&(Mt.wake??0)<ut&&(Mt.wake=ut+150,m.burst(tt-Math.sin(Mt.turn)*1.3,.05,ct-Math.cos(Mt.turn)*1.3,["#ffffff","#c8f0ff"],2))}function pt(k){let $=W.get(k.id),tt=W.get(k.behind),ct=J.find(Yt=>Yt.player===k);if(!tt)return;let ut=rt.get(k.behind);if(ut?.id==="boat"){$.heading=$.turn=ut.turn+Math.PI,$.root.position.set(ut.at.x+Math.sin(ut.turn)*ro.passenger.front,ro.passenger.up,ut.at.z+Math.cos(ut.turn)*ro.passenger.front),Object.assign(ct,{x:$.root.position.x,z:$.root.position.z,height:0});return}let{x:Mt,z:Ot}=ut?.at??{x:ct.x,z:ct.z};$.heading=$.turn=tt.turn,$.root.position.set(Mt-Math.sin(tt.turn)*Js.passenger.back,Js.passenger.up,Ot-Math.cos(tt.turn)*Js.passenger.back),Object.assign(ct,{x:$.root.position.x,z:$.root.position.z,height:Js.passenger.up})}function Ut(k){let $=k?tg(k):"land";if($!==R){R=$,p.visible=R==="land",P?.leave(),R==="deep"&&N(),P&&(P.group.visible=R==="deep"),R==="peak"&&U(),A&&(A.group.visible=R==="peak");let{x:ut,h:Mt,z:Ot}=k?gn(k):{x:0,h:0,z:0};Object.assign(Y,{ready:!1,x:ut,y:Mt,z:Ot-.3}),R==="peak"&&A.shine(Mt),S.clear(),H.tint({deep:"#22384a",peak:"#5a6a8c"}[R]??"#ffffff")}let{sky:tt}=f.userData,ct=R==="deep"?P.mood:R==="peak"?A.mood:oa;tt.color.set(ct.sky),tt.groundColor.set(ct.ground),tt.intensity=ct.glow,f.color.set(ct.sun),f.intensity=ct.light,R!=="land"?(u.fog.color.copy(ct.air),u.background.copy(ct.air),Object.assign(u.fog,{near:ct.near,far:ct.far})):Y.filming||Object.assign(u.fog,{near:24+Y.y*1.4,far:46+Y.y*1.6})}let kt=.85;function Zt(k,$,tt,ct,ut,Mt,Ot){if(($.breathAt??0)>Ot||i.matches)return;if(Mt&&R==="deep"){$.breathAt=Ot+(k.speed>.1?420:900)+Math.random()*300,P.breathe(tt+Math.sin($.turn??0)*.4,ut+.95,ct+Math.cos($.turn??0)*.4,2);return}let Yt=Om(k),ie=dt(Yt.x),ce=Et(Yt.y);R!=="land"||Math.abs(ie-Y.x)>at.wide||Math.abs(ce-Y.z)>at.deep||($.breathAt=Ot+380,m.burst(ie+(Math.random()-.5)*.5,.04,ce+(Math.random()-.5)*.4,["#ffffff","#d8f6ff"],3))}function Qt(k,$,tt,{now:ct,time:ut,delta:Mt}){if(tt)return{x:dt(tt.x),z:Et(tt.y),h:0};if(k.trip){let Ve=Ed(k.trip,ut),on=gn(Ve),fi=Ed(k.trip,ut+90),js=gn(fi),Qs=k.trip.kind==="sled";return{...on,h:(Ve.free?0:on.h)+Ve.high,ride:{sled:Qs,dx:js.x-on.x,dz:js.z-on.z,dy:Qs?js.h-on.h:fi.high-Ve.high,vx:Ve.vx,vy:Ve.vy}}}let Ot=gn(k);if(R!=="peak")return $.ground=void 0,Ot;let Yt=St.get(k.id),ie=Yt&&(ct-Yt.started)/460;if(Yt&&ie>=1)St.delete(k.id),m.burst(Ot.x,Ot.h+.1,Ot.z,["#ffffff","#e6edf7","#d8d2cc"],9);else if(Yt){let Ve=ie*ie;return $.ground=void 0,{x:Ot.x,h:Yt.from.h+(Ot.h-Yt.from.h)*Ve,z:Yt.from.z+(Ot.z-Yt.from.z)*Ve+Math.sin(ie*Math.PI)*.7}}let ce=$.ground,He=!ce||Math.abs(ce.h-Ot.h)>3?1:1-Math.exp(-Mt*15);return $.ground={h:He===1?Ot.h:ce.h+(Ot.h-ce.h)*He,z:He===1?Ot.z:ce.z+(Ot.z-ce.z)*He},{x:Ot.x,...$.ground}}let Te=new Sn(0,0,0,"YXZ");function Ft(k,$,tt,ct,ut){let{up:Mt,back:Ot}=Vi.find(({from:ie,to:ce})=>k.y<=ie&&k.y>=ce),Yt=Math.atan2(Ot,Mt);$.root.position.set(tt,ct-.1+Math.sin(Yt)*.34,ut+Math.cos(Yt)*.34),$.root.quaternion.setFromEuler(Te.set(-Yt,0,0))}function Le(k,$,{sled:tt,dx:ct,dy:ut,dz:Mt,vx:Ot,vy:Yt},ie){let ce=Pt.get(k.id);ce&&ce.id!==k.trip.kind&&(ce.dispose(),ce=void 0),ce||(ce=v1(k.trip.kind),u.add(ce.root),Pt.set(k.id,ce),ce.turn=Math.atan2(Ot,Yt));let He=tt?Math.atan2(ct,Mt):Math.atan2(Ot*.6,Yt),Ve=Math.atan2(Math.sin(He-ce.turn),Math.cos(He-ce.turn));ce.turn+=Ve*.18,ce.root.visible=ie,ce.root.position.copy($.root.position),tt&&(ce.root.position.y+=.1),ce.root.quaternion.setFromEuler(Te.set(tt?-Math.atan2(ut,Math.hypot(ct,Mt)):.08,ce.turn,tt?-Ve*.5:-Ot*.32)),$.heading=$.turn=0,$.root.quaternion.copy(ce.root.quaternion),tt&&($.root.position.y+=.42),tt&&ie&&(ce.snowAt??0)<ti.value&&(ce.snowAt=ti.value+.06,m.burst(ce.root.position.x,ce.root.position.y+.1,ce.root.position.z,["#ffffff","#e4f1ff"],2))}let pe=[["stall",{x:Ui.x,y:Ui.y-80},2.9,"\u{1F97E} Gi\xE0y v\xE0 d\xE2y leo"],["exit",{x:Zr.x+165,y:Zr.y+10},1.5,"\u{1F3E1} L\u1ED1i v\u1EC1 v\u01B0\u1EDDn"],["flag",{x:Gi.x,y:Gi.y-46},3.9,"\u{1F6A9} C\u1ED9t c\u1EDD"],["scope",{x:Xs.x,y:Xs.y-40},2,"\u{1F52D} \u1ED0ng nh\xF2m"],["sledge",Zo,2.4,"\u{1F6F7} M\xE1ng tr\u01B0\u1EE3t"],["launch",Vs,2.7,"\u{1FA82} D\xF9 l\u01B0\u1EE3n"]];function te(k){let{now:$,delta:tt,players:ct,identity:ut}=k,Mt=Y.reach??0,Ot=(v,D,it=0)=>Math.abs(v-Y.x)<Math.max(Mt,at.wide)+it&&D>Y.z-Math.max(Mt,at.deep)-it&&D<Y.z+Math.max(Mt,at.near)+it;at=R1(Y,R==="land"?Y.y:0),Z.setFromProjectionMatrix(ht.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),Ut(ct.find(v=>v.id===ut));let Yt=R==="land";y.group.visible=!Y.ready||Z.intersectsBox(X),Yt&&(y.group.visible&&y.update($,k.garden),b.update($,Y,k.fun,k.time)),H.begin();let ie=new Set,ce=new Set,He=new Set;J=[];let Ve=ct.find(v=>v.id===ut)??{x:Fi(Y.x),y:As(Y.z)},on=v=>Math.hypot(v.x-Ve.x,v.y-Ve.y),fi=new Set([Ve,...ct.filter(v=>v!==Ve).sort((v,D)=>on(v)-on(D)).slice(0,2)]);for(let v of ct){ie.add(v.id);let D=fe(W,v.id,v.animal,{lite:r&&v.id!==ut},ea);D.simplify(Tl[a].simple>(v.id===ut?1:0)||r&&v.id!==ut||!fi.has(v));let it=v.seat&&gl(Vn[v.seat.kind],v.seat.index,Vn[v.seat.kind].capacity),{x:j,z:nt,h:zt,ride:se}=Qt(v,D,it,k),Ht=It(v,k),jt=Ht.kind==="swim",me=ks(v),be=zt+(it?.24:jt?R==="peak"?-.3:-.5:me?kt+Math.sin($/620+j)*.07:0);if(v.fishing){let Re=wd(v);D.heading=Math.atan2(Re.x-v.x,Re.y-v.y)}else it?D.heading=it.heading:Ht.heading!==void 0?D.heading=Ht.heading:v.fun?.kind==="race"&&!v.fun.free?D.heading=Math.PI/2:v.speed>.02?D.heading=Math.atan2(v.vx,v.vy):(Ht.kind==="wave"||Ht.mood)&&(D.heading*=.9);let Pe=v.id===ut||Ot(j,nt,2);me&&Zt(v,D,j,nt,be,Pe,$),vt(D,Ht,v),D.dress(v.outfit),D.fade(v.online);let re=b.seat(v);if(D.root.position.set(j,be,nt),se){Le(v,D,se,Pe),He.add(v.id),J.push({player:v,x:j,z:nt,height:be+(se.sled?.3:0)}),Pe?(D.root.visible=!0,D.update(tt,$,{...Ht,speed:0}),se.sled&&H.add(j,nt,.6,zt+.12)):D.root.visible=!1;let Re=Bt.get(v.id);Re&&(Re.root.visible=!1);continue}if(re?(D.root.position.copy(re.position),b.orient(D.root,re.rails),D.heading=D.turn=0):Ht.kind==="climb"?Ft(v,D,j,zt,nt):D.root.quaternion.identity(),D.root.visible=Pe&&!(re&&v.id===ut&&k.fun?.seatView),Pe?D.update(tt,$,{...Ht,speed:it||["fish","row","ride","perch","swim","dive","whee","aim","climb"].includes(Ht.kind)?0:v.speed}):D.turn=D.heading,Ht.kind==="ride"&&(He.add(v.id),le(D,v,j,nt)),v.ride==="boat"&&(He.add(v.id),G(D,v,j,nt,$)),He.has(v.id)&&(rt.get(v.id).root.visible=Pe),!Pe||re){let Re=Bt.get(v.id);Re&&(Re.root.visible=!1)}if(!Pe){J.push({player:v,x:j,z:nt,height:be});continue}if(re){J.push({player:v,x:re.position.x,z:re.position.z,height:re.position.y,hits:re.hits});continue}if(Ht.kind==="climb"){J.push({player:v,x:j,z:nt+.3,height:be});let Re=Bt.get(v.id);Re&&(Re.root.visible=!1);continue}!jt&&!Ys(v)?H.add(j,nt,Ht.kind==="ride"?.7:me?.4:.46-D.lift*.2,zt+(me?.05:R==="peak"?.07:.02)):jt&&v.speed>.1&&(D.dustAt??0)<$&&(D.dustAt=$+170,m.burst(j,zt+.1,nt,["#ffffff","#c8f0ff"],3)),v.fishing&&(ce.add(v.id),gt(D,v,$)),!jt&&!me&&!v.behind&&v.ride!=="boat"&&v.speed>.5&&(D.dustAt??0)<$&&(D.dustAt=$+190,m.dust(j,nt,zt)),Wt(v,D,tt,$,j,nt,zt+(jt?-.3:me?kt*.75:0)),J.push({player:v,x:j,z:nt,height:Ht.kind==="ride"?Js.driver.up:be})}for(let{player:v}of J)v.behind&&pt(v);for(let[v,D]of rt)He.has(v)||(D.dispose(),rt.delete(v));for(let[v,D]of At)ce.has(v)||(D.rope.removeFromParent(),D.rope.geometry.dispose(),D.bob.removeFromParent(),At.delete(v));for(let[v,D]of Object.entries(k.bots))for(let{id:it,index:j}of D){let nt=v+it,zt=gl(Vn[v],j,Vn[v].capacity);ie.add(nt);let se=fe(W,nt,Km[Number(it.split("-").at(-1))],{lite:!0},ea);se.heading=zt.heading,se.root.position.set(dt(zt.x),.24,Et(zt.y)),(se.root.visible=Ot(dt(zt.x),Et(zt.y),2))&&(se.update(tt,$,{kind:"sit",time:$}),H.add(dt(zt.x),Et(zt.y),.4))}if(Yt){for(let v of b.cars)if(v.bot&&Ot(dt(v.x),Et(v.y),3)){ie.add(v.id);let D=fe(W,v.id,v.animal,{lite:!0},ea),it=b.seat({id:v.id,fun:{kind:"karts"}});D.root.position.copy(it.position),b.orient(D.root,it.rails),D.heading=D.turn=0,D.update(tt,$,{kind:"whee",time:$,driving:!0}),J.push({player:{id:v.id,name:v.name,bot:!0},x:it.position.x,z:it.position.z,height:it.position.y,hits:v.hits})}}oe(W,ie),oe(Bt,ie),oe(Pt,new Set(ct.flatMap(({id:v,trip:D})=>D?[v]:[])));let js=new Set;for(let v of k.children){js.add(v.id);let D=fe(ot,v.id,v.animal,{lite:!0},Mg);if(v.speed>.02&&(D.heading=Math.atan2(v.vx,v.vy)),D.root.position.set(dt(v.x),0,Et(v.y)),!(D.root.visible=Ot(dt(v.x),Et(v.y),2))){D.turn=D.heading;continue}D.update(tt,$,v.following===null?{kind:"think",time:$,speed:v.speed}:{speed:v.speed,mood:v.speed?"happy":void 0}),H.add(dt(v.x),Et(v.y),.28)}oe(ot,js),z.root.visible=Yt&&Ot(z.root.position.x,z.root.position.z,2),z.root.visible&&z.update(tt,$,k.marketThrowing?{kind:"toss",time:$%520,mood:"dizzy"}:{});for(let v of k.garden.piles)if(!bt.has(v.id)){let D=h.make("poop");D.position.set(dt(v.x),0,Et(v.y)),D.castShadow=!0,u.add(D),bt.set(v.id,{mesh:D,born:$})}for(let[v,D]of bt){if(!k.garden.piles.some(j=>j.id===v)){D.mesh.removeFromParent(),bt.delete(v);continue}let it=($-D.born)/420;D.mesh.scale.setScalar(1.15*(it<1?Math.max(.01,1+Math.sin(it*9)*.25*(1-it))*Math.min(1,it*3):1))}Ne(k),k.garden.houseActive&&Math.random()<tt*7&&m.hearts(dt(dn.x),2.1,Et(dn.y)+.7);for(let v of k.gestures){if(v.action==="hug"&&Math.random()<tt*8){let{x:D,h:it,z:j}=gn(v.pose.center);m.hearts(D,it+1.25,j)}if(v.action==="bonk"&&v.pose.hit&&et+200<$){et=$;let{x:D,h:it,z:j}=gn(v.pose.target);m.burst(D,it+1.2,j,["#ffe27a","#fff6d5","#ffb24d"],7)}}Yt&&!i.matches&&Math.abs(Y.x)<13&&Math.abs(Y.z)<9&&Math.random()<tt*5&&m.petal(Y.x+(Math.random()-.3)*14,5,Y.z+(Math.random()-.6)*9);let Qs=ct.find(v=>v.id===ut);if(M.update($,k.time,Y,k.farm.taken),R==="deep"&&P.update(tt,$,k.time,Y,d,at,i.matches),R==="peak"&&A.update(tt,$,k.time,Y,k.peak,i.matches,H,m),!Yt){H.end();return}w.update(tt,$,k.time,Y,k.hunt,Qs),_.update(tt,$,k.time,Y,Qs,H,k.hunt,(v,D)=>{if(!w.returned(v,D))return!1;let it=_.list.find(j=>j.id===v);return w.puff(dt(it.x),Et(it.y)),!0}),x.update($,k.time,Y,k.farm,new Map(ct.map(v=>[v.id,v.name])),ut),E.update($,Y,k.beach,H),g.update(tt,$,Y,i.matches,d,at),u.fog.color.copy(g.air),u.background.copy(g.air),H.end()}function Ne(k){let{now:$,projectiles:tt,players:ct}=k,ut=new Set;for(let Mt of tt){let Ot=($-Mt.started)/480;if(Ot<0||Ot>=1)continue;ut.add(Mt);let Yt=Nt.get(Mt);Yt||(Yt=h.make(Mt.icon??Jr[Mt.action].icon),Yt.scale.setScalar(1.3),Yt.castShadow=!0,u.add(Yt),Nt.set(Mt,Yt));let ie=ct.find(Ve=>Ve.id===Mt.target)??Mt.to,ce=gn(Mt.from),He=gn(ie);Yt.position.set(ce.x+(He.x-ce.x)*Ot,ce.h+(He.h-ce.h)*Ot+.75+Math.sin(Ot*Math.PI)*1.35,ce.z+(He.z-ce.z)*Ot),Yt.rotation.set(Ot*9,Ot*6,0)}for(let[Mt,Ot]of Nt)if(!ut.has(Mt)){Ot.removeFromParent(),Nt.delete(Mt);let Yt=J.find(ie=>ie.player.id===Mt.target);if(!Yt||$-Mt.started>900)continue;Mt.action==="flower"?m.hearts(Yt.x,Yt.height+1.1,Yt.z,6):m.burst(Yt.x,Yt.height+.9,Yt.z,Mt.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let Ke=(k,$,tt)=>{$.inside&&S.place(k,$,tt)};function Si(k){S.begin();let{now:$,identity:tt}=k;for(let{player:ct,x:ut,z:Mt,height:Ot,hits:Yt}of J){let ie=Q(ut,Ot+1.52,Mt);if(!ie.seen)continue;let ce=k.speech.get(ct.id),He=ce?.expires>$;if(He&&S.speech(ct.id,ie,ce.value,ct.id===tt,F.width),!ie.inside)continue;Yt!==void 0&&S.place("hits"+ct.id,Q(ut,Ot+1.95,Mt),"\u{1F4A5} "+Yt),S.name(ct,ie,ct.id===tt);let Ve=k.impacts.get(ct.id),on=k.reactions.get(ct.id),fi=Ve&&$-Ve.started<1320?Jr[Ve.action].impact:on?.expires>$?on.value:"";fi&&S.mark(ct.id,ie,fi,He)}if(tt){if(R==="land")for(let[ut,Mt]of Object.entries(Vn))Ke(ut,Q(dt(Mt.x),1.62,Et(Mt.y)),Mt.label);let ct=J.find(({player:ut})=>ut.id===tt)?.player;if(ct&&R==="land")for(let ut of _.list)ut.root.visible&&Math.hypot(ut.x-ct.x,ut.y-ct.y)<(ct.bow?420:190)&&Ke(ut.id,Q(dt(ut.x),Oi[ut.kind].tall+.3,Et(ut.y)),Oi[ut.kind].label+(k.hunt.left(ut)&&" "+k.hunt.left(ut)));if(R==="deep"&&ct){for(let ut of P.beasts)Math.hypot(ut.x-ct.x,ut.y-ct.y)<ut.reach+60&&Ke(ut.id,Q(dt(ut.x),ut.high+(ut.id==="whale"?2.4:1),Et(ut.y)),ut.label);Math.hypot(Ni.x-ct.x,Ni.y-ct.y)<420&&Ke("chest",Q(dt(Ni.x),1.35,Et(Ni.y)),"\u{1F381} R\u01B0\u01A1ng kho b\xE1u")}if(R==="peak"&&ct){for(let ut of A.beasts)Math.hypot(ut.x-ct.x,ut.y-ct.y)<230&&Ke(ut.id,Q(ut.spot.x,ut.spot.y+ut.tall,ut.spot.z),ut.icon+" "+ut.label);for(let[ut,Mt,Ot,Yt]of pe)if(Math.hypot(Mt.x-ct.x,Mt.y-ct.y)<330){let{x:ie,h:ce,z:He}=gn(Mt);Ke(ut,Q(ie,ce+Ot,He),Yt)}}R==="land"&&ct&&Math.hypot(gi.x-ct.x,gi.y-ct.y)<500&&Ke("gate",Q(dt(gi.x),3.75,Et(gi.y)),"\u{1F3D4}\uFE0F C\u1ED5ng n\xFAi"),R==="land"&&E.rally&&Ke("ball",Q(E.rally.x,E.rally.y,E.rally.z),E.rally.text),Ke("house",Q(dt(dn.x),3.35,Et(dn.y)),"Nh\xE0 t\xECnh y\xEAu")}S.end()}function Al(k){if(K)return;let $=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,ti.value=i.matches?0:k.now/1e3,O(k.rawDelta),V.paint(c,F,k),B){q.render(c,k);return}let tt=k.players.find(Yt=>Yt.id===k.identity),ct=k.garden.visitors.includes(k.identity);te(k);let ut=tt&&J.find(({player:Yt})=>Yt.id===tt.id),Mt=tt?R==="peak"||tt.trip?{x:ut?.x??dt(tt.x),y:Math.max(0,ut?.height??0),z:ut?.z??gn(tt).z}:{x:dt(tt.x),y:0,z:Et(tt.y)}:ct?{x:dt(dn.x),z:Et(dn.doorY)}:null,Ot=b.shot(tt,k.fun?.seatView,d.aspect,k.now);Ot?L(k.delta,Ot):de(k.delta,Mt,ct||!!(tt?.gesture&&tt.gesture.kind),tt?.trip?3:1),tt&&!Ot?(Lt.set(Mt.x,Mt.y+.7,Mt.z).applyMatrix4(d.matrixWorldInverse),mf.point.value.set(Lt.x/-Lt.z,Lt.y/-Lt.z,-Lt.z,.15)):mf.point.value.w=0,m.update(k.delta),Si(k),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(lt++%Tl[a].every),c.render(u,d),oo.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:a,cpu:performance.now()-$}}let oo={stats:null,scene:u,library:s,resize:Rt,render:Al,setTable:xe,table:q,preview:V.set,pick(k,$,tt){let ct=J.filter(({player:Ot})=>Ot.id!==tt&&Ot.online).sort((Ot,Yt)=>Yt.z-Ot.z);for(let{player:Ot,x:Yt,z:ie,height:ce}of ct){let He=Q(Yt,ce+1.5,ie),Ve=Q(Yt,ce,ie),on=(Ve.y-He.y)*.38+6;if(Math.abs(k-Ve.x)<on&&$>He.y-4&&$<Ve.y+10)return{player:Ot}}let ut=Q(dt(dn.x),3,Et(dn.y)),Mt=Q(dt(dn.x),0,Et(dn.doorY));if(Math.abs(k-Mt.x)<(Mt.y-ut.y)*.42&&$>ut.y&&$<Mt.y+12)return{house:!0};for(let Ot of _.list){if(!Ot.root.visible)continue;let Yt=Oi[Ot.kind].tall,ie=Q(dt(Ot.x),Yt,Et(Ot.y)),ce=Q(dt(Ot.x),0,Et(Ot.y));if(Math.abs(k-ce.x)<(ce.y-ie.y)*.42+10&&$>ie.y-6&&$<ce.y+12)return{beast:Ot.id}}if(st.setFromCamera(new Dt(k/F.width*2-1,1-$/F.height*2),d),R==="peak"){let{origin:Ot,direction:Yt}=st.ray,ie=qm(Ot,Yt);return ie?{ground:{x:Fi(Ot.x+Yt.x*ie.t),y:ie.y}}:{}}return st.ray.intersectPlane(Tt,Lt)?{ground:{x:Fi(Lt.x),y:As(Lt.z)}}:{}},soil(){x.refresh()},work({kind:k,x:$,y:tt,crop:ct}){let{x:ut,h:Mt,z:Ot}=gn({x:$,y:tt});if(x.refresh(),k==="water")for(let Yt=0;Yt<3;Yt++)setTimeout(()=>m.burst(ut,.7,Ot,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+Yt*170);else k==="harvest"?(m.burst(ut,.5,Ot,["#ffe27a","#fff6d5","#a9dc6a"],12),m.confetti(ut,.8,Ot,8)):k==="worm"?m.burst(ut,.4,Ot,["#a8d86a","#86c24a"],6):k==="pick"?m.burst(ut,Mt+.4,Ot,["#fff6d5","#ffe27a","#ffffff"],9):k==="sand"?m.burst(ut,.3,Ot,["#f3dfae","#e6c98c","#fff3d0"],9):m.burst(ut,.25,Ot,["#a97650","#8a5a3a","#c79a6c"],8)},sea({act:k,animal:$},tt){if(!P||R!=="deep")return;k==="chest"&&(P.open(tt),m.confetti(dt(Ni.x),1.2,Et(Ni.y),24));let ct=k==="pet"&&P.cheer($);ct&&m.hearts(ct.x,ct.y+.8,ct.z,7)},peak({act:k,animal:$,id:tt,from:ct},ut){if(k==="slip"&&St.set(tt,{from:gn(ct),started:ut}),!A||R!=="peak")return;if(k==="flag"){let{x:Ot,h:Yt,z:ie}=gn(Gi);m.confetti(Ot,Yt+1.4,ie,26)}let Mt=k==="pet"&&A.cheer($);Mt&&m.hearts(Mt.x,Mt.y+1.2,Mt.z,7)},cheerBeast(k,$){let tt=_.cheer(k,$);tt&&m.hearts(dt(tt.x),Oi[tt.kind].tall*.85,Et(tt.y),7)},sight(k,$){let{x:tt,y:ct,z:ut}=b.aimPoint(k,$);return Q(tt,ct,ut)},locate(k){let $=J.find(({player:tt})=>tt.id===k);return $&&Q($.x,$.height+.8,$.z)},clear(){for(let k of[W,ot,Bt])oe(k,new Set);for(let k of rt.values())k.dispose();rt.clear();for(let{mesh:k}of bt.values())k.removeFromParent();bt.clear(),oe(Pt,new Set),St.clear(),m.clear(),S.clear(),Y.ready=!1}};async function Lf(){let k=[],$=[];u.traverse(tt=>{tt.isLight||tt===u||!tt.isObject3D||(k.push([tt,tt.visible,tt.frustumCulled]),tt.visible=!0,tt.frustumCulled=!1,tt.isInstancedMesh&&!tt.count&&($.push(tt),tt.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(u,d),new Promise(tt=>{setTimeout(tt,4e3)})]),c.setViewport(0,0,1,1),c.render(u,d),c.setViewport(0,0,F.width,F.height);for(let[tt,ct,ut]of k)tt.visible=ct,tt.frustumCulled=ut;for(let tt of $)tt.count=0}function Rl(){let k=Object.entries(Jo).filter(([,{slot:ct}])=>ct==="top"||ct==="pants");k.push(["party",Jo.party]);let $=new qi(s,"corgi",{lite:!0}),tt=()=>{let[ct,{slot:ut}]=k.pop();$.dress({[ut]:ct}),K||c.compileAsync($.root,d,u),k.length?setTimeout(tt,250):$.dispose()};setTimeout(tt,1500)}return I=n.parentElement,Rt(),await Lf(),Rl(),setTimeout(()=>{if(K)return;let{group:k}=N(),$=k.visible;k.visible=!0,c.compileAsync(k,d,u),k.visible=$,setTimeout(()=>{if(K)return;let{group:tt}=U(),ct=tt.visible;tt.visible=!0,c.compileAsync(tt,d,u),tt.visible=ct},5e3)},r?14e3:9e3),oo}var R1=({distance:n,aspect:t=1.6},e=0,i=n+e*1.5)=>({wide:i*.42*Math.max(1,t)+4.2,deep:i*.72+3.5,near:i*.3+5});function C1(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Xe(new tn(2,2).rotateX(-Math.PI/2),new Qe({map:new Ci(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,n.add(r);let o=new ee,a=0;return{begin(){a=0},tint(l){r.material.color.set(l)},add(l,c,h,u=.02){a<t&&r.setMatrixAt(a++,o.makeScale(h,1,h*.85).setPosition(l,u,c))},end(){r.count=a,r.instanceMatrix.needsUpdate=!0}}}function qE(n){let t=new rr;Mp(t).position.set(-3,5,6);let i=new Bn(22,1,.1,40),s=new Map,r=new Map,o;return{set(a,l){l?s.set(a,Object.assign(l,{fresh:!0})):s.delete(a)},paint(a,l,c){for(let[h,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let f=h.id||u.animal,d=r.get(f);(!d||d.animal!==u.animal)&&(d?.dispose(),d=new qi(n,u.animal,{seed:1.2}),r.set(f,d),t.add(d.root));for(let M of r.values())M.root.visible=M===d;d.dress(u.outfit);let p=Object.hasOwn(ul,u.outfit?.friend??"")?u.outfit.friend:void 0;o?.id!==p&&(o?.dispose(),o=p&&new pl(p,1),o&&t.add(o.root)),o&&(o.root.visible=!u.close,Object.assign(o,{x:.62,z:.5,floor:0,heading:-.2}),o.pose((u.live?c.now:1500)/1e3)),d.heading=u.turn?.(c.now)??.22;let y=u.live?1:40;for(let M=0;M<y;M++)d.update(u.live?c.delta:.03,u.live?c.now:1500,u.act?.(c.now)??{});let m=a.getPixelRatio(),g=Math.min(1/m,l.width/h.width,l.height/h.height),x=h.width*g,_=h.height*g;i.aspect=x/_,i.updateProjectionMatrix();let b=u.close?4.7:7;i.position.set(0,u.close?1.55:1.8,b),i.lookAt(0,u.close?1.42:1.16,0);let w=a.domElement;a.setViewport(0,0,x,_),a.setScissor(0,0,x,_),a.setScissorTest(!0),a.setClearColor(0,0),a.render(t,i);let E=h.getContext("2d");E.clearRect(0,0,h.width,h.height),E.drawImage(w,0,w.height-_*m,x*m,_*m,0,0,h.width,h.height),a.setScissorTest(!1),a.setViewport(0,0,l.width,l.height)}}}}export{XE as createView,WE as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

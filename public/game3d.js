var m0=0,Cu=1,g0=2;var Or=1,x0=2,Fa=3,pr=0,oi=1,on=2,Br=0,Oa=1,Yo=2,Pu=3,Iu=4,y0=5;var zr=100,M0=101,_0=102,b0=103,v0=104,E0=200,S0=201,w0=202,T0=203,Lu=204,Du=205,A0=206,R0=207,C0=208,P0=209,I0=210,L0=211,D0=212,N0=213,U0=214,mc=0,gc=1,xc=2,_a=3,yc=4,Mc=5,_c=6,bc=7,Kc=0,F0=1,O0=2,Ms=0,Nu=1,Uu=2,Fu=3,Ou=4,Bu=5,zu=6,Hu=7,gu="attached",B0="detached",ku=300,ks=301,mr=302,Zo=303,$o=304,ba=1e3,ds=1001,vc=1002,vn=1003,jc=1004;var Gu=1005;var Pn=1006,z0=1007;var Hr=1008;var pi=1009,Vu=1010,Wu=1011,Ba=1012,Qc=1013,ss=1014,jn=1015,rs=1016,th=1017,eh=1018,kr=1020,Xu=35902,qu=35899,Yu=1021,Zu=1022,Gi=1023,gs=1026,_s=1027,nh=1028,ih=1029,gr=1030,sh=1031;var rh=1033,Jo=33776,Ko=33777,jo=33778,Qo=33779,ah=35840,oh=35841,lh=35842,ch=35843,hh=36196,fh=37492,uh=37496,dh=37488,ph=37489,tl=37490,mh=37491,gh=37808,xh=37809,yh=37810,Mh=37811,_h=37812,bh=37813,vh=37814,Eh=37815,Sh=37816,wh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Nh=36284,el=36285,Uh=36286;var Mo=2300,Ec=2301,dc=2302,xu=2303,yu=2400,Mu=2401,_u=2402;var H0=3200;var nl=0,k0=1,Gs="",an="srgb",_o="srgb-linear",bo="linear",tn="srgb";var pc=7680;var G0=519,V0=512,W0=513,X0=514,$u=515,q0=516,Y0=517,Ju=518,Ku=519,Z0=35044,Gr=35048;var ju="300 es",ki=2e3,va=2001;function O1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var B1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B1.Float16Array=Float16Array);function z1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $0(){let n=vo("canvas");return n.style.display="block",n}var Sp={},Ea=null;function Qu(...n){let t="THREE."+n.shift();Ea?Ea("log",t,...n):console.log(t,...n)}function J0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function we(...n){n=J0(n);let t="THREE."+n.shift();if(Ea)Ea("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Re(...n){n=J0(n);let t="THREE."+n.shift();if(Ea)Ea("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ps(...n){let t=n.join(" ");t in Sp||(Sp[t]=!0,we(...n))}function K0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var j0={[mc]:mc,[xc]:_c,[yc]:yc,[_a]:Mc,[gc]:gc,[_c]:xc,[bc]:bc,[Mc]:_a},xs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hf=Math.PI/180,Sc=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function H1(n,t){return(n%t+t)%t}function kf(n,t,e){return(1-e)*n+e*t}function Fh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function td(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=td(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function G1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=td(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,o=Math.sin(o*x)/_,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gf.copy(this).projectOnVector(t),this.sub(Gf)}reflect(t){return this.sub(Gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gf=new C,wp=new Xe,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],x=s[1],_=s[4],b=s[7],S=s[2],v=s[5],M=s[8];return r[0]=a*y+o*x+l*S,r[3]=a*m+o*_+l*v,r[6]=a*g+o*b+l*M,r[1]=c*y+h*x+u*S,r[4]=c*m+h*_+u*v,r[7]=c*g+h*b+u*M,r[2]=f*y+d*x+p*S,r[5]=f*m+d*_+p*v,r[8]=f*g+d*b+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(t,e)),this}rotate(t){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-t)),this}translate(t,e){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vf=new Pe,Tp=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){let n={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tn&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tn&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_o]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:tn,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var We=V1();function Os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ra,wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ra===void 0&&(ra=vo("canvas")),ra.width=t.width,ra.height=t.height;let s=ra.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ra}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Os(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Os(e[i]/255)*255):e[i]=Os(e[i]);return{data:e,width:t.width,height:t.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W1=0,Sa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wf(s[a].image)):r.push(Wf(s[a]))}else r=Wf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var X1=0,Xf=new C,ai=class n extends xs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ds,s=ds,r=Pn,a=Hr,o=Gi,l=pi,c=n.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Vr(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){we(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=ku;ai.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(d+1)/2,S=(g+1)/2,v=(h+f)/4,M=(u+y)/4,E=(p+m)/4;return _>b&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=v/i,r=M/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=v/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=M/r,s=E/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends xs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Eo=class extends ai{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends ai{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/aa.setFromMatrixColumn(t,0).length(),r=1/aa.setFromMatrixColumn(t,1).length(),a=1/aa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q1,t,Y1)}lookAt(t,e,i){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),nr.crossVectors(i,Ei),nr.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),nr.crossVectors(i,Ei)),nr.normalize(),Nl.crossVectors(Ei,nr),s[0]=nr.x,s[4]=Nl.x,s[8]=Ei.x,s[1]=nr.y,s[5]=Nl.y,s[9]=Ei.y,s[2]=nr.z,s[6]=Nl.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],_=i[7],b=i[11],S=i[15],v=s[0],M=s[4],E=s[8],P=s[12],R=s[1],A=s[5],U=s[9],N=s[13],z=s[2],H=s[6],q=s[10],V=s[14],O=s[3],I=s[7],B=s[11],Q=s[15];return r[0]=a*v+o*R+l*z+c*O,r[4]=a*M+o*A+l*H+c*I,r[8]=a*E+o*U+l*q+c*B,r[12]=a*P+o*N+l*V+c*Q,r[1]=h*v+u*R+f*z+d*O,r[5]=h*M+u*A+f*H+d*I,r[9]=h*E+u*U+f*q+d*B,r[13]=h*P+u*N+f*V+d*Q,r[2]=p*v+y*R+m*z+g*O,r[6]=p*M+y*A+m*H+g*I,r[10]=p*E+y*U+m*q+g*B,r[14]=p*P+y*N+m*V+g*Q,r[3]=x*v+_*R+b*z+S*O,r[7]=x*M+_*A+b*H+S*I,r[11]=x*E+_*U+b*q+S*B,r[15]=x*P+_*N+b*V+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15],x=l*d-c*f,_=o*d-c*u,b=o*f-l*u,S=a*d-c*h,v=a*f-l*h,M=a*u-o*h;return e*(y*x-m*_+g*b)-i*(p*x-m*S+g*v)+s*(p*_-y*S+g*M)-r*(p*b-y*v+m*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],x=e*o-i*a,_=e*l-s*a,b=e*c-r*a,S=i*l-s*o,v=i*c-r*o,M=s*c-r*l,E=h*y-u*p,P=h*m-f*p,R=h*g-d*p,A=u*m-f*y,U=u*g-d*y,N=f*g-d*m,z=x*N-_*U+b*A+S*R-v*P+M*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*N-l*U+c*A)*H,t[1]=(s*U-i*N-r*A)*H,t[2]=(y*M-m*v+g*S)*H,t[3]=(f*v-u*M-d*S)*H,t[4]=(l*R-a*N-c*P)*H,t[5]=(e*N-s*R+r*P)*H,t[6]=(m*b-p*M-g*_)*H,t[7]=(h*M-f*b+d*_)*H,t[8]=(a*U-o*R+c*E)*H,t[9]=(i*R-e*U-r*E)*H,t[10]=(p*v-y*b+g*x)*H,t[11]=(u*b-h*v-d*x)*H,t[12]=(o*P-a*A-l*E)*H,t[13]=(e*A-i*P+s*E)*H,t[14]=(y*_-p*S-m*x)*H,t[15]=(h*S-u*_+f*x)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,y=a*h,m=a*u,g=o*u,x=l*c,_=l*h,b=l*u,S=i.x,v=i.y,M=i.z;return s[0]=(1-(y+g))*S,s[1]=(d+b)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-b)*v,s[5]=(1-(f+g))*v,s[6]=(m+x)*v,s[7]=0,s[8]=(p+_)*M,s[9]=(m-x)*M,s[10]=(1-(f+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=aa.set(s[0],s[1],s[2]).length(),o=aa.set(s[4],s[5],s[6]).length(),l=aa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,e.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ki)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===va)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ki)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===va)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},aa=new C,ji=new se,q1=new C(0,0,0),Y1=new C(1,1,1),nr=new C,Nl=new C,Ei=new C,Rp=new se,Cp=new Xe,An=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z1=0,Pp=new C,oa=new Xe,Ls=new se,Ul=new C,ao=new C,$1=new C,J1=new Xe,Ip=new C(1,0,0),Lp=new C(0,1,0),Dp=new C(0,0,1),Np={type:"added"},K1={type:"removed"},la={type:"childadded",child:null},qf={type:"childremoved",child:null},Yf=!0,Zf=!0,Nn=class n extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new An,i=new Xe,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Pe}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Yf,this.matrixWorldAutoUpdate=Zf,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(Ip,t)}rotateY(t){return this.rotateOnAxis(Lp,t)}rotateZ(t){return this.rotateOnAxis(Dp,t)}translateOnAxis(t,e){return Pp.copy(t).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ip,t)}translateY(t){return this.translateOnAxis(Lp,t)}translateZ(t){return this.translateOnAxis(Dp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ul.copy(t):Ul.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(ao,Ul,this.up):Ls.lookAt(Ul,ao,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),oa.setFromRotationMatrix(Ls),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Np),la.child=t,this.dispatchEvent(la),la.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K1),qf.child=t,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Np),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,$1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,J1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zf=t}};Nn.DEFAULT_UP=new C(0,1,0);var Me=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function $f(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=i,We.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=We.workingColorSpace){if(t=H1(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$f(a,r,t+1/3),this.g=$f(a,r,t),this.b=$f(a,r,t-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:we("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);we("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):we("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return We.workingToColorSpace(Jn.copy(this),t),Math.round(Ge(Jn.r*255,0,255))*65536+Math.round(Ge(Jn.g*255,0,255))*256+Math.round(Ge(Jn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(Jn.copy(this),e);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=an){We.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,i=Jn.g,s=Jn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Ar),Qi.s===0&&(Qi.h=Ar.h),Ar.s===0&&(Ar.h=Qi.h);let i=kf(Qi.h,Ar.h,e),s=kf(Qi.s,Ar.s,e),r=kf(Qi.l,Ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Gt;Gt.NAMES=Q0;var So=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new C,Ds=new C,Jf=new C,Ns=new C,ca=new C,ha=new C,Up=new C,Kf=new C,jf=new C,Qf=new C,tu=new qe,eu=new qe,nu=new qe,wo=class n{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ts.subVectors(s,e),Ds.subVectors(i,e),Jf.subVectors(t,e);let a=ts.dot(ts),o=ts.dot(Ds),l=ts.dot(Jf),c=Ds.dot(Ds),h=Ds.dot(Jf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ns.x),l.addScaledVector(a,Ns.y),l.addScaledVector(o,Ns.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(eu,r.y),a.addScaledVector(nu,r.z),a}static isFrontFacing(t,e,i,s){return ts.subVectors(i,e),Ds.subVectors(t,e),ts.cross(Ds).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),ts.cross(Ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ca.subVectors(s,i),ha.subVectors(r,i),Kf.subVectors(t,i);let l=ca.dot(Kf),c=ha.dot(Kf);if(l<=0&&c<=0)return e.copy(i);jf.subVectors(t,s);let h=ca.dot(jf),u=ha.dot(jf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ca,a);Qf.subVectors(t,r);let d=ca.dot(Qf),p=ha.dot(Qf);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ha,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Up.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Up,o);let g=1/(m+y+f);return a=y*g,o=f*g,e.copy(i).addScaledVector(ca,a).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,es):es.fromBufferAttribute(r,a),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(t.matrixWorld),this.union(Fl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(oo),Ol.subVectors(this.max,oo),fa.subVectors(t.a,oo),ua.subVectors(t.b,oo),da.subVectors(t.c,oo),!iu(Q1,fa,ua,da,Ol)))return!1;ir.subVectors(ua,fa),sr.subVectors(da,ua),Rr.subVectors(fa,da);let e=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Rr.z,Rr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Rr.z,0,-Rr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Rr.y,Rr.x,0];return iu(e,fa,ua,da,Ol)?(Bl.crossVectors(ir,sr),e=[Bl.x,Bl.y,Bl.z],iu(e,fa,ua,da,Ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Us=[new C,new C,new C,new C,new C,new C,new C,new C],es=new C,Fl=new Ti,fa=new C,ua=new C,da=new C,ir=new C,sr=new C,Rr=new C,oo=new C,Ol=new C,Bl=new C,Cr=new C,Q1=[1,0,0,0,1,0,0,0,1];function iu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cr.fromArray(n,r);let o=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),l=t.dot(Cr),c=e.dot(Cr),h=i.dot(Cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cn=new C,zl=new Ft,tx=0,$e=class extends xs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Z0,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?td(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zl.fromBufferAttribute(this,e),zl.applyMatrix3(t),this.setXY(e,zl.x,zl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):k1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):G1(t,this.array)}};var Aa=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ra=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},ex=new Ti,lo=new C,su=new C,ui=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ex.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(su)),this.expandByPoint(lo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nx=0,Hi=new se,ru=new Nn,pa=new C,Si=new Ti,co=new Ti,fs=new C,Hl=new C,kl=new C,He=class n extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O1(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Hl.addVectors(this.boundingBox.min,Si.min),kl.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Hl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(Hl.addVectors(Si.min,co.min),kl.addVectors(Si.max,co.max),Si.expandByPoint(Hl),Si.expandByPoint(kl)):(Si.expandByPoint(co.min),Si.expandByPoint(co.max))}Si.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)fs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fs.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(t,c),fs.add(pa)),s=Math.max(s,i.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let h=new C,u=new C,f=new C,d=new Ft,p=new Ft,y=new Ft,m=new C,g=new C;function x(P,R,A){c[P]=c[R]=c[A]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(m),o[R].add(m),o[A].add(m),l[P].add(g),l[R].add(g),l[A].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,R=_.length;P<R;++P){let A=_[P],U=A.start,N=A.count;for(let z=U,H=Math.min(t.count,U+N);z<H;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new C,S=new C,v=new C,M=new C;function E(P){v.fromBufferAttribute(s,P),M.copy(v);let R=o[P];b.copy(R),b.sub(v.multiplyScalar(v.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(M.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(M,b).normalize()),S.crossVectors(M,R);let U=S.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,R=i.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fs.fromBufferAttribute(t,e),fs.normalize(),t.setXYZ(e,fs.x,fs.y,fs.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var au=new C,ix=new C,sx=new Pe,ri=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(ix.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sx.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rx=0,ns=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Oa,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Du,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){we(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fs=new C,ou=new C,Gl=new C,Vl=new C,or=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fs.copy(this.origin).addScaledVector(this.direction,e),Fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ou.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(ou);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gl),o=Vl.dot(this.direction),l=-Vl.dot(Gl),c=Vl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(Gl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Fs.subVectors(t.center,this.origin);let i=Fs.dot(this.direction),s=Fs.dot(Fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,_=i.z-a.z,b=Math.abs(l),S=Math.abs(c),v=Math.abs(h),M,E,P,R,A,U,N,z,H,q,V,O;if(b>=S&&b>=v?(P=l,U=u,H=p,O=g,l>=0?(M=c,E=h,R=f,A=d,N=y,z=m,q=x,V=_):(M=h,E=c,R=d,A=f,N=m,z=y,q=_,V=x)):S>=v?(P=c,U=f,H=y,O=x,c>=0?(M=h,E=l,R=d,A=u,N=m,z=p,q=_,V=g):(M=l,E=h,R=u,A=d,N=p,z=m,q=g,V=_)):(P=h,U=d,H=m,O=_,h>=0?(M=l,E=c,R=u,A=f,N=p,z=y,q=g,V=x):(M=c,E=l,R=f,A=u,N=y,z=p,q=x,V=g)),P===0)return null;let I=M/P,B=E/P,Q=1/P,ft=R-I*U,Y=A-B*U,W=N-I*H,ct=z-B*H,St=q-I*O,Bt=V-B*O,It=St*ct-Bt*W,at=ft*Bt-Y*St,Ht=W*Y-ct*ft;if(s){if(It<0||at<0||Ht<0)return null}else if((It<0||at<0||Ht<0)&&(It>0||at>0||Ht>0))return null;let Nt=It+at+Ht;if(Nt===0)return null;let Rt=Q*(It*U+at*H+Ht*O);return(Nt>0?Rt<0:Rt>0)?null:this.at(Rt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fp=new se,Pr=new or,Wl=new ui,Op=new C,Xl=new C,ql=new C,Yl=new C,Bp=new C,zp=new C,Hp=new C,Zl=new Ft,$l=new Ft,Jl=new Ft,lu=new qe,Kl=new qe,kp=new C,jl=new C,bt=class extends Nn{constructor(t=new He,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Kl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(lu.fromBufferAttribute(a[c],e),o?Kl.addScaledVector(lu,u):Kl.addScaledVector(lu.sub(i),u))}i.add(Kl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(Wl.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Wl,Op)===null||Pr.origin.distanceToSquared(Op)>(t.far-t.near)**2))&&(Fp.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,S=_;b<S;b+=3){let v=o.getX(b),M=o.getX(b+1),E=o.getX(b+2);s=Ql(this,g,t,i,c,h,u,v,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=Ql(this,a,t,i,c,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,S=_;b<S;b+=3){let v=b,M=b+1,E=b+2;s=Ql(this,g,t,i,c,h,u,v,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,_=m+1,b=m+2;s=Ql(this,a,t,i,c,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ax(n,t,e,i,s,r,a,o){let l;if(t.side===oi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===pr,o),l===null)return null;jl.copy(o),jl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jl);return c<e.near||c>e.far?null:{distance:c,point:jl.clone(),object:n}}function Ql(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Xl),n.getVertexAttribute("position",l,ql),n.getVertexAttribute("position",c,Yl);let h=ax(n,t,e,i,Xl,ql,Yl,kp);if(h){let u=new C;wo.getBarycoord(kp,Xl,ql,Yl,u),s&&(n.getVertexAttribute("uv",o,Zl),n.getVertexAttribute("uv",l,$l),n.getVertexAttribute("uv",c,Jl),h.uv=new Ft().addScaledVector(Zl,u.x).addScaledVector($l,u.y).addScaledVector(Jl,u.z)),r&&(n.getVertexAttribute("uv1",o,Zl),n.getVertexAttribute("uv1",l,$l),n.getVertexAttribute("uv1",c,Jl),h.uv1=new Ft().addScaledVector(Zl,u.x).addScaledVector($l,u.y).addScaledVector(Jl,u.z)),a&&(n.getVertexAttribute("normal",o,Bp),n.getVertexAttribute("normal",l,zp),n.getVertexAttribute("normal",c,Hp),h.normal=new C().addScaledVector(Bp,u.x).addScaledVector(zp,u.y).addScaledVector(Hp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new C,materialIndex:0};wo.getNormal(Xl,ql,Yl,f.normal),h.face=f,h.barycoord=u}return h}var ho=new qe,Gp=new qe,Vp=new qe,Wp=new qe,fo=new qe,tc=new C,cu=new ui,Xp=new se,hu=new or,Ca=class extends bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tc),this.boundingSphere.expandByPoint(tc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(s),t.ray.intersectsSphere(cu)!==!1&&(Xp.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Xp),!(this.boundingBox!==null&&hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,hu)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(fo.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,fo),i.x=fo.x,i.y=fo.y,i.z=fo.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new qe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Gp.fromBufferAttribute(s.attributes.skinIndex,t),Vp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ho.copy(e),e.set(0,0,0,0)):(ho.set(e.x,e.y,e.z,1),e.set(0,0,0)),ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vp.getComponent(r);if(a!==0){let o=Gp.getComponent(r);Wp.copy(ho).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Wp,a)}}return e.isVector4&&(e.w=ho.w),e.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends Nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends ai{constructor(t=null,e=1,i=1,s,r,a,o,l,c=vn,h=vn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qp=new se,ox=new se,To=class n{constructor(t=[],e=[]){this.uuid=Vr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new se;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ox;qp.multiplyMatrices(o,e[r]),qp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new is(e,t,t,Gi,jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(we("Skeleton: No bone found with UUID:",r),a=new Pa),this.bones.push(a),this.boneInverses.push(new se().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},lr=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ma=new se,Yp=new se,ec=[],Zp=new Ti,lx=new se,uo=new bt,po=new ui,Ye=class extends bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ma),Zp.copy(t.boundingBox).applyMatrix4(ma),this.boundingBox.union(Zp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ma),po.copy(t.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),Yp.multiplyMatrices(i,ma),uo.matrixWorld=Yp,uo.raycast(t,ec);for(let a=0,o=ec.length;a<o;a++){let l=ec[a];l.instanceId=r,l.object=this,e.push(l)}ec.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,nh,jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ir=new ui,cx=new Ft(.5,.5),nc=new C,di=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],x=r[12],_=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,g-p,S-x).normalize(),s[1].setComponents(c+a,d+h,g+p,S+x).normalize(),s[2].setComponents(c+o,d+u,g+y,S+_).normalize(),s[3].setComponents(c-o,d-u,g-y,S-_).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,S-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-b).normalize(),e===ki)s[5].setComponents(c+l,d+f,g+m,S+b).normalize();else if(e===va)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=cx.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(nc.x=s.normal.x>0?t.max.x:t.min.x,nc.y=s.normal.y>0?t.max.y:t.min.y,nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$p=new se,Rc=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new di),i[s].setFromProjectionMatrix($p,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ia=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cc=new C,Pc=new C,Jp=new se,mo=new or,ic=new ui,fu=new C,Kp=new C,Ao=class extends Nn{constructor(t=new He,e=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Cc.fromBufferAttribute(e,s-1),Pc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Cc.distanceTo(Pc);t.setAttribute("lineDistance",new Ee(i,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,t.ray.intersectsSphere(ic)===!1)return;Jp.copy(s).invert(),mo.copy(t.ray).applyMatrix4(Jp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){let g=h.getX(y),x=h.getX(y+1),_=sc(this,t,mo,l,g,x,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=sc(this,t,mo,l,y,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){let g=sc(this,t,mo,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=sc(this,t,mo,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Cc.fromBufferAttribute(o,s),Pc.fromBufferAttribute(o,r),e.distanceSqToSegment(Cc,Pc,fu,Kp)>i)return;fu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fu);if(!(c<t.near||c>t.far))return{distance:c,point:Kp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ic=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jp=new se,bu=new or,rc=new ui,ac=new C,Lr=class extends Nn{constructor(t=new He,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;jp.copy(s).invert(),bu.copy(t.ray).applyMatrix4(jp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);ac.fromBufferAttribute(u,m),Qp(ac,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)ac.fromBufferAttribute(u,p),Qp(ac,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qp(n,t,e,i,s,r,a){let o=bu.distanceSqToPoint(n);if(o<e){let l=new C;bu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends ai{constructor(t=[],e=ks,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ai=class extends ai{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends ai{constructor(t,e,i=ss,s,r,a,o=vn,l=vn,c,h=gs,u=1){if(h!==gs&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends Bs{constructor(t,e=ss,i=ks,s,r,a=vn,o=vn,l,c=gs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function p(y,m,g,x,_,b,S,v,M,E,P){let R=b/M,A=S/E,U=b/2,N=S/2,z=v/2,H=M+1,q=E+1,V=0,O=0,I=new C;for(let B=0;B<q;B++){let Q=B*A-N;for(let ft=0;ft<H;ft++){let Y=ft*R-U;I[y]=Y*x,I[m]=Q*_,I[g]=z,c.push(I.x,I.y,I.z),I[y]=0,I[m]=0,I[g]=v>0?1:-1,h.push(I.x,I.y,I.z),u.push(ft/M),u.push(1-B/E),V+=1}}for(let B=0;B<E;B++)for(let Q=0;Q<M;Q++){let ft=f+Q+H*B,Y=f+Q+H*(B+1),W=f+(Q+1)+H*(B+1),ct=f+(Q+1)+H*B;l.push(ft,Y,ct),l.push(Y,W,ct),O+=6}o.addGroup(d,O,P),d+=O,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rn=class n extends He{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,y=s+1,m=new C,g=new C;for(let x=0;x<=p;x++){let _=0,b=0,S=0,v=0;if(x<=i){let P=x/i,R=P*Math.PI/2;b=-h-t*Math.cos(R),S=t*Math.sin(R),v=-t*Math.cos(R),_=P*u}else if(x<=i+r){let P=(x-i)/r;b=-h+P*e,S=t,v=0,_=u+P*f}else{let P=(x-i-r)/i,R=P*Math.PI/2;b=h+t*Math.sin(R),S=t*Math.cos(R),v=t*Math.sin(R),_=u+f+P*u}let M=Math.max(0,Math.min(1,_/d)),E=0;x===0?E=-.5/s:x===p&&(E=.5/s);for(let P=0;P<=s;P++){let R=P/s,A=R*Math.PI*2,U=Math.sin(A),N=Math.cos(A);g.x=-S*N,g.y=b,g.z=S*U,o.push(g.x,g.y,g.z),m.set(-S*N,v,S*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+E,M)}if(x>0){let P=(x-1)*y;for(let R=0;R<s;R++){let A=P+R,U=P+R+1,N=x*y+R,z=x*y+R+1;a.push(A,U,N),a.push(U,z,N)}}}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Kn=class n extends He{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function x(){let b=new C,S=new C,v=0,M=(e-t)/i;for(let E=0;E<=r;E++){let P=[],R=E/r,A=R*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,z=N*l+o,H=Math.sin(z),q=Math.cos(z);S.x=A*H,S.y=-R*i+m,S.z=A*q,u.push(S.x,S.y,S.z),b.set(H,M,q).normalize(),f.push(b.x,b.y,b.z),d.push(N,1-R),P.push(p++)}y.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let R=y[P][E],A=y[P+1][E],U=y[P+1][E+1],N=y[P][E+1];(t>0||P!==0)&&(h.push(R,A,N),v+=3),(e>0||P!==r-1)&&(h.push(A,U,N),v+=3)}c.addGroup(g,v,0),g+=v}function _(b){let S=p,v=new Ft,M=new C,E=0,P=b===!0?t:e,R=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let A=p;for(let U=0;U<=s;U++){let z=U/s*l+o,H=Math.cos(z),q=Math.sin(z);M.x=P*q,M.y=m*R,M.z=P*H,u.push(M.x,M.y,M.z),f.push(0,R,0),v.x=H*.5+.5,v.y=q*.5*R+.5,d.push(v.x,v.y),p++}for(let U=0;U<s;U++){let N=S+U,z=A+U;b===!0?h.push(z,z+1,N):h.push(z+1,z,N),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_e=class n extends Qt{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class n extends He{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new C,b=new C,S=new C;for(let v=0;v<e.length;v+=3)d(e[v+0],_),d(e[v+1],b),d(e[v+2],S),l(_,b,S,x)}function l(x,_,b,S){let v=S+1,M=[];for(let E=0;E<=v;E++){M[E]=[];let P=x.clone().lerp(b,E/v),R=_.clone().lerp(b,E/v),A=v-E;for(let U=0;U<=A;U++)U===0&&E===v?M[E][U]=P:M[E][U]=P.clone().lerp(R,U/A)}for(let E=0;E<v;E++)for(let P=0;P<2*(v-E)-1;P++){let R=Math.floor(P/2);P%2===0?(f(M[E][R+1]),f(M[E+1][R]),f(M[E][R])):(f(M[E][R+1]),f(M[E+1][R+1]),f(M[E+1][R]))}}function c(x){let _=new C;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new C;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;a.push(b,1-S)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],b=a[x+2],S=a[x+4],v=Math.max(_,b,S),M=Math.min(_,b,S);v>.9&&M<.1&&(_<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){let x=new C,_=new C,b=new C,S=new C,v=new Ft,M=new Ft,E=new Ft;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),v.set(a[R+0],a[R+1]),M.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),S.copy(x).add(_).add(b).divideScalar(3);let A=m(S);y(v,R+0,x,A),y(M,R+2,_,A),y(E,R+4,b,A)}}function y(x,_,b,S){S<0&&x.x===1&&(a[_]=x.x-1),b.x===0&&b.z===0&&(a[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},zs=class n extends La{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,s=[],r=[],a=[],o=new C,l=new se;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Da=class extends Ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lc=class extends Da{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var t0=new C,e0=new C,uu=new ed,du=new ed,pu=new ed,ys=class extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(e0.subVectors(s[0],s[1]).add(s[0]),c=e0);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(t0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=t0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),uu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),du.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),pu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),du.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),pu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(uu.calc(l),du.calc(l),pu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function n0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function hx(n,t){let e=1-n;return e*e*t}function fx(n,t){return 2*(1-n)*n*t}function ux(n,t){return n*n*t}function xo(n,t,e,i){return hx(n,t)+fx(n,e)+ux(n,i)}function dx(n,t){let e=1-n;return e*e*e*t}function px(n,t){let e=1-n;return 3*e*e*n*t}function mx(n,t){return 3*(1-n)*n*n*t}function gx(n,t){return n*n*n*t}function yo(n,t,e,i,s){return dx(n,t)+px(n,e)+mx(n,i)+gx(n,s)}var Io=class extends Ri{constructor(t=new Ft,e=new Ft,i=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Ri{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y),yo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Ri{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends Ri{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Ri{constructor(t=new Ft,e=new Ft,i=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Ri{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y),xo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(n0(o,l.x,c.x,h.x,u.x),n0(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:ys,CubicBezierCurve:Io,CubicBezierCurve3:Dc,EllipseCurve:Da,LineCurve:Lo,LineCurve3:Nc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Uo}),Fc=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fo=class extends Fc{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Lo(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Do(this.currentPoint.clone(),new Ft(t,e),new Ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Io(this.currentPoint.clone(),new Ft(t,e),new Ft(i,s),new Ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Uo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Da(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends Fo{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}};function xx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=tm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=vx(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Oo(r,a,e,o,l,c,0),a}function tm(n,t,e,i,s){let r;if(s===Dx(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=i0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=i0(a/i|0,n[a],n[a+1],r);return r&&Na(r,r.next)&&(zo(r),r=r.next),r}function Dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Na(e,e.next)||bn(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Oo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ax(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Mx(n,i,s,r):yx(n)){t.push(l.i,n.i,c.i),zo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=_x(Dr(n),t),Oo(n,t,e,i,s,r,2)):a===2&&bx(n,t,e,i,s,r):Oo(Dr(n),t,e,i,s,r,1);break}}}function yx(n){let t=n.prev,e=n,i=n.next;if(bn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&go(s,o,r,l,a,c,p.x,p.y)&&bn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mx(n,t,e,i){let s=n.prev,r=n,a=n.next;if(bn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),g=vu(d,p,t,e,i),x=vu(y,m,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=g&&b&&b.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&go(o,h,l,u,c,f,_.x,_.y)&&bn(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&go(o,h,l,u,c,f,b.x,b.y)&&bn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&go(o,h,l,u,c,f,_.x,_.y)&&bn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&go(o,h,l,u,c,f,b.x,b.y)&&bn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _x(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Na(i,s)&&nm(i,e,e.next,s)&&Bo(i,s)&&Bo(s,i)&&(t.push(i.i,e.i,s.i),zo(e),zo(e.next),e=n=s),e=e.next}while(e!==n);return Dr(e)}function bx(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Px(a,o)){let l=im(a,o);a=Dr(a,a.next),l=Dr(l,l.next),Oo(a,t,e,i,s,r,0),Oo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function vx(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=tm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Cx(c))}s.sort(Ex);for(let r=0;r<s.length;r++)e=Sx(s[r],e);return e}function Ex(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Sx(n,t){let e=wx(n,t);if(!e)return t;let i=im(e,n);return Dr(i,i.next),Dr(e,e.next)}function wx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Na(n,e))return e;do{if(Na(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&em(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Bo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Tx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Tx(n,t){return bn(n.prev,n,t.prev)<0&&bn(t.next,n,n.next)<0}function Ax(n,t,e,i){let s=n;do s.z===0&&(s.z=vu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function vu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Cx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function em(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function go(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&em(n,t,e,i,s,r,a,o)}function Px(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ix(n,t)&&(Bo(n,t)&&Bo(t,n)&&Lx(n,t)&&(bn(n.prev,n,t.prev)||bn(n,t.prev,t))||Na(n,t)&&bn(n.prev,n,n.next)>0&&bn(t.prev,t,t.next)>0)}function bn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Na(n,t){return n.x===t.x&&n.y===t.y}function nm(n,t,e,i){let s=lc(bn(n,t,e)),r=lc(bn(n,t,i)),a=lc(bn(e,i,n)),o=lc(bn(e,i,t));return!!(s!==r&&a!==o||s===0&&oc(n,e,t)||r===0&&oc(n,i,t)||a===0&&oc(e,n,i)||o===0&&oc(e,t,i))}function oc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lc(n){return n>0?1:n<0?-1:0}function Ix(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Bo(n,t){return bn(n.prev,n,n.next)<0?bn(n,t,n.next)>=0&&bn(n,n.prev,t)>=0:bn(n,t,n.prev)<0||bn(n,n.next,t)<0}function Lx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function im(n,t){let e=Eu(n.i,n.x,n.y),i=Eu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function i0(n,t,e,i){let s=Eu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Su=class{static triangulate(t,e,i=2){return xx(t,e,i)}},ms=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];s0(t),r0(i,t);let a=t.length;e.forEach(s0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,r0(i,e[l]);let o=Su.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function s0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function r0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ci=class n extends He{constructor(t=new Gn([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Nx,_,b=!1,S,v,M,E;if(g){_=g.getSpacedPoints(h),b=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,nt),v=new C,M=new C,E=new C}f||(m=0,d=0,p=0,y=0);let P=o.extractPoints(c),R=P.shape,A=P.holes;!ms.isClockWise(R)&&(R=R.reverse());for(let nt=0,Pt=A.length;nt<Pt;nt++){let $=A[nt];ms.isClockWise($)&&(A[nt]=$.reverse())}function N(nt){let $=10000000000000001e-36,dt=nt[0];for(let X=1;X<=nt.length;X++){let j=X%nt.length,tt=nt[j],ut=tt.x-dt.x,Tt=tt.y-dt.y,Dt=ut*ut+Tt*Tt,F=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(dt.x),Math.abs(dt.y)),ye=$*F*F;if(Dt<=ye){nt.splice(j,1),X--;continue}dt=tt}}N(R),A.forEach(N);let z=A.length,H=R;for(let nt=0;nt<z;nt++){let Pt=A[nt];R=R.concat(Pt)}function q(nt,Pt,$){return Pt||Re("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Pt,$)}let V=R.length;function O(nt,Pt,$){let dt,X,j,tt=nt.x-Pt.x,ut=nt.y-Pt.y,Tt=$.x-nt.x,Dt=$.y-nt.y,F=tt*tt+ut*ut,ye=tt*Dt-ut*Tt;if(Math.abs(ye)>Number.EPSILON){let pe=Math.sqrt(F),he=Math.sqrt(Tt*Tt+Dt*Dt),Lt=Pt.x-ut/pe,Be=Pt.y+tt/pe,ce=$.x-Dt/he,ge=$.y+Tt/he,L=((ce-Lt)*Dt-(ge-Be)*Tt)/(tt*Dt-ut*Tt);dt=Lt+tt*L-nt.x,X=Be+ut*L-nt.y;let T=dt*dt+X*X;if(T<=2)return new Ft(dt,X);j=Math.sqrt(T/2)}else{let pe=!1;tt>Number.EPSILON?Tt>Number.EPSILON&&(pe=!0):tt<-Number.EPSILON?Tt<-Number.EPSILON&&(pe=!0):Math.sign(ut)===Math.sign(Dt)&&(pe=!0),pe?(dt=-ut,X=tt,j=Math.sqrt(F)):(dt=tt,X=ut,j=Math.sqrt(F/2))}return new Ft(dt/j,X/j)}let I=[];for(let nt=0,Pt=H.length,$=Pt-1,dt=nt+1;nt<Pt;nt++,$++,dt++)$===Pt&&($=0),dt===Pt&&(dt=0),I[nt]=O(H[nt],H[$],H[dt]);let B=[],Q,ft=I.concat();for(let nt=0,Pt=z;nt<Pt;nt++){let $=A[nt];Q=[];for(let dt=0,X=$.length,j=X-1,tt=dt+1;dt<X;dt++,j++,tt++)j===X&&(j=0),tt===X&&(tt=0),Q[dt]=O($[dt],$[j],$[tt]);B.push(Q),ft=ft.concat(Q)}let Y;if(m===0)Y=ms.triangulateShape(H,A);else{let nt=[],Pt=[];for(let $=0;$<m;$++){let dt=$/m,X=d*Math.cos(dt*Math.PI/2),j=p*Math.sin(dt*Math.PI/2)+y;for(let tt=0,ut=H.length;tt<ut;tt++){let Tt=q(H[tt],I[tt],j);at(Tt.x,Tt.y,-X),dt===0&&nt.push(Tt)}for(let tt=0,ut=z;tt<ut;tt++){let Tt=A[tt];Q=B[tt];let Dt=[];for(let F=0,ye=Tt.length;F<ye;F++){let pe=q(Tt[F],Q[F],j);at(pe.x,pe.y,-X),dt===0&&Dt.push(pe)}dt===0&&Pt.push(Dt)}}Y=ms.triangulateShape(nt,Pt)}let W=Y.length,ct=p+y;for(let nt=0;nt<V;nt++){let Pt=f?q(R[nt],ft[nt],ct):R[nt];b?(M.copy(S.normals[0]).multiplyScalar(Pt.x),v.copy(S.binormals[0]).multiplyScalar(Pt.y),E.copy(_[0]).add(M).add(v),at(E.x,E.y,E.z)):at(Pt.x,Pt.y,0)}for(let nt=1;nt<=h;nt++)for(let Pt=0;Pt<V;Pt++){let $=f?q(R[Pt],ft[Pt],ct):R[Pt];b?(M.copy(S.normals[nt]).multiplyScalar($.x),v.copy(S.binormals[nt]).multiplyScalar($.y),E.copy(_[nt]).add(M).add(v),at(E.x,E.y,E.z)):at($.x,$.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let Pt=nt/m,$=d*Math.cos(Pt*Math.PI/2),dt=p*Math.sin(Pt*Math.PI/2)+y;for(let X=0,j=H.length;X<j;X++){let tt=q(H[X],I[X],dt);at(tt.x,tt.y,u+$)}for(let X=0,j=A.length;X<j;X++){let tt=A[X];Q=B[X];for(let ut=0,Tt=tt.length;ut<Tt;ut++){let Dt=q(tt[ut],Q[ut],dt);b?at(Dt.x,Dt.y+_[h-1].y,_[h-1].x+$):at(Dt.x,Dt.y,u+$)}}}St(),Bt();function St(){let nt=s.length/3;if(f){let Pt=0,$=V*Pt;for(let dt=0;dt<W;dt++){let X=Y[dt];Ht(X[2]+$,X[1]+$,X[0]+$)}Pt=h+m*2,$=V*Pt;for(let dt=0;dt<W;dt++){let X=Y[dt];Ht(X[0]+$,X[1]+$,X[2]+$)}}else{for(let Pt=0;Pt<W;Pt++){let $=Y[Pt];Ht($[2],$[1],$[0])}for(let Pt=0;Pt<W;Pt++){let $=Y[Pt];Ht($[0]+V*h,$[1]+V*h,$[2]+V*h)}}i.addGroup(nt,s.length/3-nt,0)}function Bt(){let nt=s.length/3,Pt=0;It(H,Pt),Pt+=H.length;for(let $=0,dt=A.length;$<dt;$++){let X=A[$];It(X,Pt),Pt+=X.length}i.addGroup(nt,s.length/3-nt,1)}function It(nt,Pt){let $=nt.length;for(;--$>=0;){let dt=$,X=$-1;X<0&&(X=nt.length-1);for(let j=0,tt=h+m*2;j<tt;j++){let ut=V*j,Tt=V*(j+1),Dt=Pt+dt+ut,F=Pt+X+ut,ye=Pt+X+Tt,pe=Pt+dt+Tt;Nt(Dt,F,ye,pe)}}}function at(nt,Pt,$){l.push(nt),l.push(Pt),l.push($)}function Ht(nt,Pt,$){Rt(nt),Rt(Pt),Rt($);let dt=s.length/3,X=x.generateTopUV(i,s,dt-3,dt-2,dt-1);Ut(X[0]),Ut(X[1]),Ut(X[2])}function Nt(nt,Pt,$,dt){Rt(nt),Rt(Pt),Rt(dt),Rt(Pt),Rt($),Rt(dt);let X=s.length/3,j=x.generateSideWallUV(i,s,X-6,X-3,X-2,X-1);Ut(j[0]),Ut(j[1]),Ut(j[3]),Ut(j[1]),Ut(j[2]),Ut(j[3])}function Rt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ut(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ux(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uc[s.type]().fromJSON(s)),new n(i,t.options)}},Nx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Ft(r,a),new Ft(o,l),new Ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ft(a,1-l),new Ft(c,1-u),new Ft(f,1-p),new Ft(y,1-g)]:[new Ft(o,1-l),new Ft(h,1-u),new Ft(d,1-p),new Ft(m,1-g)]}};function Ux(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cr=class n extends La{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var kn=class n extends La{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},nn=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*f-a;for(let _=0;_<c;_++){let b=_*u-r;p.push(b,-x,0),y.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,b=x+c*(g+1),S=x+1+c*(g+1),v=x+1+c*g;d.push(_,b,v),d.push(b,S,v)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new C,p=new Ft;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let x=g+m,_=x,b=x+i+1,S=x+i+2,v=x+1;o.push(_,b,v),o.push(b,S,v)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class n extends He{constructor(t=new Gn([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ms.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];ms.isClockWise(x)===!0&&(p[m]=x.reverse())}let y=ms.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],_=x[0]+u,b=x[1]+u,S=x[2]+u;i.push(_,b,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Fx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ue=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,f=new C,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,b=a+_*o,S=t*Math.cos(b),v=Math.sqrt(t*t-S*S),M=0;g===0&&a===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=s+P*r;u.x=-v*Math.cos(R),u.y=S,u.z=v*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(P+M,1-_),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let _=h[g][x+1],b=h[g][x],S=h[g+1][x],v=h[g+1][x+1];(g!==0||a>0)&&d.push(_,b,v),(g!==i-1||l<Math.PI)&&d.push(b,S,v)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kt=class n extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(g,x,b),l.push(x,_,b)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hs=class n extends He{constructor(t=new No(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new Ft,h=new C,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function y(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){h=t.getPointAt(_/e,h);let b=a.normals[_],S=a.binormals[_];for(let v=0;v<=s;v++){let M=v/s*Math.PI*2,E=Math.sin(M),P=-Math.cos(M);l.x=P*b.x+E*S.x,l.y=P*b.y+E*S.y,l.z=P*b.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let b=1;b<=s;b++){let S=(s+1)*(_-1)+(b-1),v=(s+1)*_+(b-1),M=(s+1)*_+b,E=(s+1)*(_-1)+b;p.push(S,v,E),p.push(v,M,E)}}function x(){for(let _=0;_<=e;_++)for(let b=0;b<=s;b++)c.x=_/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(a0(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(a0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qn(n){let t={};for(let e=0;e<n.length;e++){let i=Wr(n[e]);for(let s in i)t[s]=i[s]}return t}function a0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ox(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var sm={clone:Wr,merge:Qn},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=Ox(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oc=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hr=class extends ns{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pi=class extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ur=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mu:r=t,o=2*e-i;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:a=t,l=2*i-e;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*y+.5*p,b=d*m-d*y;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+x*a[c+S]+_*a[l+S]+b*a[u+S];return r}},Hc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},kc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gc=class extends fr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=d*f+p*2,x=u[g],_=u[g+1],b=t*f+p*2,S=h[b],v=h[b+1],M=kx(i,e,x,S,s);r[p]=rm(M,y,_,v,m)}return r}};function rm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Hx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function kx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=rm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Hx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),cc(t.settings)&&(i.settings={inTangents:ga(t.settings.inTangents,Array),outTangents:ga(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return we("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;cc(this.settings)&&(o0(this.settings.inTangents,t),o0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;cc(this.settings)&&(l0(this.settings.inTangents,t),l0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&z1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function o0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function l0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Ec;var ur=class extends Ii{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Mo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};Vc.prototype.ValueTypeName="color";var Wc=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};Wc.prototype.ValueTypeName="number";var Xc=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Ii{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Mo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},am=new Yc,Zc=class{constructor(t){this.manager=t!==void 0?t:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new se,c0=new C,h0=new C,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;c0.setFromMatrixPosition(t.matrixWorld),e.position.copy(c0),h0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(h0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===va||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hc=new C,fc=new Xe,us=new C,Wo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hc,fc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,fc,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(hc,fc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,fc,us.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new C,f0=new Ft,u0=new Ft,Hn=class extends Wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Hf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,f0,u0),e.subVectors(u0,f0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xo=class extends Wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends $c{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xa=-90,ya=1,Ua=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(xa,ya,t,e);s.layers=this.layers,this.add(s);let r=new Hn(xa,ya,t,e);r.layers=this.layers,this.add(r);let a=new Hn(xa,ya,t,e);a.layers=this.layers,this.add(a);let o=new Hn(xa,ya,t,e);o.layers=this.layers,this.add(o);let l=new Hn(xa,ya,t,e);l.layers=this.layers,this.add(l);let c=new Hn(xa,ya,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Jc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var id="\\[\\]\\.:\\/",Gx=new RegExp("["+id+"]","g"),sd="[^"+id+"]",Vx="[^"+id.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",sd),Xx=/(WCOD+)?/.source.replace("WCOD",Vx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),Zx=new RegExp("^"+Wx+Xx+qx+Yx+"$"),$x=["material","materials","bones","map"],uc=["__proto__","constructor","prototype"],Tu=class{constructor(t,e,i){let s=i||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},mn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(t){let e=Zx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(uc.includes(i)||uc.includes(e.objectIndex)||uc.includes(s)||uc.includes(r)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Tu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tE=new Float32Array(1);var d0=new se,Fr=class{constructor(t,e,i=0,s=1/0){this.ray=new or(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return d0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(d0),this}intersectObject(t,e=!0,i=[]){return Au(t,this,i,e),i.sort(p0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Au(t[s],this,i,e);return i.sort(p0),i}};function p0(n,t){return n.distance-t.distance}function Au(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],t,e,!0)}}var Ru=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function rd(n,t,e,i){let s=Jx(i);switch(e){case Yu:return n*t;case nh:return n*t/s.components*s.byteLength;case ih:return n*t/s.components*s.byteLength;case gr:return n*t*2/s.components*s.byteLength;case sh:return n*t*2/s.components*s.byteLength;case Zu:return n*t*3/s.components*s.byteLength;case Gi:return n*t*4/s.components*s.byteLength;case rh:return n*t*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:case ch:return Math.max(n,16)*Math.max(t,8)/4;case ah:case lh:return Math.max(n,8)*Math.max(t,8)/2;case hh:case fh:case dh:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uh:case tl:case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dh:case Nh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case el:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jx(n){switch(n){case pi:case Vu:return{byteLength:1,components:1};case Ba:case Wu:case rs:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case ss:case Qc:case jn:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sy(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ay=`#ifdef USE_ALPHAHASH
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
#endif`,oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fy=`#ifdef USE_AOMAP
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
#endif`,uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dy=`#ifdef USE_BATCHING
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
#endif`,py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,my=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yy=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ry=`#define PI 3.141592653589793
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
} // validated`,Cy=`vec3 transformedNormal = objectNormal;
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
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xy=`#ifdef USE_GRADIENTMAP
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
}`,qy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$y=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jy=`#ifdef USE_ANISOTROPY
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
#endif`,Ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e2=`PhysicalMaterial material;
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
#endif`,n2=`uniform sampler2D dfgLUT;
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
}`,i2=`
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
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
#endif`,r2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p2=`#if defined( USE_POINTS_UV )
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
#endif`,m2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y2=`#if defined( USE_MORPHCOLORS )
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
#endif`,M2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_2=`#ifdef USE_MORPHTARGETS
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
#endif`,b2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A2=`#ifdef USE_NORMALMAP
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
#endif`,R2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V2=`float getShadowMask() {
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
}`,W2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X2=`#ifdef USE_SKINNING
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
#endif`,q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y2=`#ifdef USE_SKINNING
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
#endif`,Z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform float backgroundBlurriness;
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`#include <common>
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
}`,fM=`#if DEPTH_PACKING == 3200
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
}`,uM=`#define DISTANCE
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
}`,dM=`#define DISTANCE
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`uniform float scale;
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
}`,xM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,MM=`uniform vec3 diffuse;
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
}`,_M=`#define LAMBERT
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
}`,bM=`#define LAMBERT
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
}`,vM=`#define MATCAP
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
}`,EM=`#define MATCAP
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
}`,SM=`#define NORMAL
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
}`,wM=`#define NORMAL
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
}`,TM=`#define PHONG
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
}`,AM=`#define PHONG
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
}`,RM=`#define STANDARD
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
}`,CM=`#define STANDARD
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
}`,PM=`#define TOON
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
}`,IM=`#define TOON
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
}`,LM=`uniform float size;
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,UM=`uniform vec3 color;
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
}`,FM=`uniform float rotation;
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
}`,OM=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:ry,alphahash_pars_fragment:ay,alphamap_fragment:oy,alphamap_pars_fragment:ly,alphatest_fragment:cy,alphatest_pars_fragment:hy,aomap_fragment:fy,aomap_pars_fragment:uy,batching_pars_vertex:dy,batching_vertex:py,begin_vertex:my,beginnormal_vertex:gy,bsdfs:xy,iridescence_fragment:yy,bumpmap_pars_fragment:My,clipping_planes_fragment:_y,clipping_planes_pars_fragment:by,clipping_planes_pars_vertex:vy,clipping_planes_vertex:Ey,color_fragment:Sy,color_pars_fragment:wy,color_pars_vertex:Ty,color_vertex:Ay,common:Ry,defaultnormal_vertex:Cy,displacementmap_pars_vertex:Py,displacementmap_vertex:Iy,emissivemap_fragment:Ly,emissivemap_pars_fragment:Dy,colorspace_fragment:Ny,colorspace_pars_fragment:Uy,envmap_fragment:Fy,envmap_common_pars_fragment:Oy,envmap_pars_fragment:By,envmap_pars_vertex:zy,envmap_physical_pars_fragment:Jy,envmap_vertex:Hy,fog_vertex:ky,fog_pars_vertex:Gy,fog_fragment:Vy,fog_pars_fragment:Wy,gradientmap_pars_fragment:Xy,lightmap_pars_fragment:qy,lights_lambert_fragment:Yy,lights_lambert_pars_fragment:Zy,lights_pars_begin:$y,lights_toon_fragment:Ky,lights_toon_pars_fragment:jy,lights_phong_fragment:Qy,lights_phong_pars_fragment:t2,lights_physical_fragment:e2,lights_physical_pars_fragment:n2,lights_fragment_begin:i2,lights_fragment_maps:s2,lights_fragment_end:r2,lightprobes_pars_fragment:a2,logdepthbuf_fragment:o2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:h2,map_fragment:f2,map_pars_fragment:u2,map_particle_fragment:d2,map_particle_pars_fragment:p2,metalnessmap_fragment:m2,metalnessmap_pars_fragment:g2,morphinstance_vertex:x2,morphcolor_vertex:y2,morphnormal_vertex:M2,morphtarget_pars_vertex:_2,morphtarget_vertex:b2,normal_fragment_begin:v2,normal_fragment_maps:E2,normal_pars_fragment:S2,normal_pars_vertex:w2,normal_vertex:T2,normalmap_pars_fragment:A2,clearcoat_normal_fragment_begin:R2,clearcoat_normal_fragment_maps:C2,clearcoat_pars_fragment:P2,iridescence_pars_fragment:I2,opaque_fragment:L2,packing:D2,premultiplied_alpha_fragment:N2,project_vertex:U2,dithering_fragment:F2,dithering_pars_fragment:O2,roughnessmap_fragment:B2,roughnessmap_pars_fragment:z2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:k2,shadowmap_vertex:G2,shadowmask_pars_fragment:V2,skinbase_vertex:W2,skinning_pars_vertex:X2,skinning_vertex:q2,skinnormal_vertex:Y2,specularmap_fragment:Z2,specularmap_pars_fragment:$2,tonemapping_fragment:J2,tonemapping_pars_fragment:K2,transmission_fragment:j2,transmission_pars_fragment:Q2,uv_pars_fragment:tM,uv_pars_vertex:eM,uv_vertex:nM,worldpos_vertex:iM,background_vert:sM,background_frag:rM,backgroundCube_vert:aM,backgroundCube_frag:oM,cube_vert:lM,cube_frag:cM,depth_vert:hM,depth_frag:fM,distance_vert:uM,distance_frag:dM,equirect_vert:pM,equirect_frag:mM,linedashed_vert:gM,linedashed_frag:xM,meshbasic_vert:yM,meshbasic_frag:MM,meshlambert_vert:_M,meshlambert_frag:bM,meshmatcap_vert:vM,meshmatcap_frag:EM,meshnormal_vert:SM,meshnormal_frag:wM,meshphong_vert:TM,meshphong_frag:AM,meshphysical_vert:RM,meshphysical_frag:CM,meshtoon_vert:PM,meshtoon_frag:IM,points_vert:LM,points_frag:DM,shadow_vert:NM,shadow_frag:UM,sprite_vert:FM,sprite_frag:OM},rl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:Br});r.uniforms.tEquirect.value=e;let a=new bt(s,r),o=e.minFilter;return e.minFilter===Hr&&(e.minFilter=Pn),new Ua(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},zh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new bt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ks||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(n,t,e){return new rl(n,{minFilter:Hr,generateMipmaps:t,type:rs,colorSpace:_o,depthBuffer:e})}function Ha(n,t,e){return new In({name:n,uniforms:t,vertexShader:ke.cube_vert,fragmentShader:e,side:oi,blending:Br,depthTest:!1,depthWrite:!1})}function om(n){return Ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lm(n){return Ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BM=256,cm=256,zM=512,ld=class{constructor(t){this._cubeMapGenerator=new zh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fh(6/r),16),BM),o=Math.min(2*a,cm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hh(a,!1,!1),i.texture.minFilter=Pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=HM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ks||t.mapping===mr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fh(s),cm),zM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function HM(){return Ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},vs={basic:{uniforms:Qn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Qn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Qn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Qn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Qn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Qn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Qn([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Qn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Qn([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Qn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Qn([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Qn([ae.common,ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Qn([ae.lights,ae.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};vs.physical={uniforms:Qn([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Oh={r:0,b:0,g:0},kM=new se,Cm=new Pe;Cm.set(-1,0,0,0,1,0,0,0,1);function GM(n,t,e,i,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(S){let v=S.isScene===!0?S.background:null;if(v&&v.isTexture){let M=v.mapping;(M===ks||M===mr||M===Zo||M===$o)&&S.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(S):v=t.get(v)}return v}function m(S){let v=S.background,M=d.get(S);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},d.set(S,M));let E=S.backgroundBlurriness;if(M.texture!==v||M.version!==v.pmremVersion||M.blurriness!==E){let P=v.image;if(!(P&&(v.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new ld(n)),M.renderTarget=p.fromTexture(v,E,M.renderTarget),M.texture!==v&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),v.addEventListener("dispose",M.onTextureDispose),M.texture=v),M.version=v.pmremVersion,M.blurriness=E}return M.renderTarget.texture}function g(S){let v=!1,M=y(S);M===null?_(a,o):M&&M.isColor&&(_(M,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,v){let M=y(v);M&&M.isCubeTexture?(c===void 0&&(c=new bt(new xn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Wr(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=We.getTransfer(M.colorSpace)!==tn,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new bt(new nn(2,2),new In({name:"BackgroundMaterial",uniforms:Wr(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=We.getTransfer(M.colorSpace)!==tn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,v){S.getRGB(Oh,nd(n)),e.buffers.color.setClear(Oh.r,Oh.g,Oh.b,v,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),o=v,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:g,addToRenderList:x,dispose:b}}function VM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(A,U,N,z,H){let q=!1,V=u(A,z,N,U);r!==V&&(r=V,c(r.object)),q=d(A,z,N,H),q&&p(A,z,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(A,U,N,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function u(A,U,N,z){let H=z.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let V=A.isInstancedMesh===!0?A.id:0,O=q[V];O===void 0&&(O={},q[V]=O);let I=O[N.id];I===void 0&&(I={},O[N.id]=I);let B=I[H];return B===void 0&&(B=f(l()),I[H]=B),B}function f(A){let U=[],N=[],z=[];for(let H=0;H<e;H++)U[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:z,object:A,attributes:{},index:null}}function d(A,U,N,z){let H=r.attributes,q=U.attributes,V=0,O=N.getAttributes();for(let I in O)if(O[I].location>=0){let Q=H[I],ft=q[I];if(ft===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(ft=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(ft=A.instanceColor)),Q===void 0||Q.attribute!==ft||ft&&Q.data!==ft.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(A,U,N,z){let H={},q=U.attributes,V=0,O=N.getAttributes();for(let I in O)if(O[I].location>=0){let Q=q[I];Q===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor));let ft={};ft.attribute=Q,Q&&Q.data&&(ft.data=Q.data),H[I]=ft,V++}r.attributes=H,r.attributesNum=V,r.index=z}function y(){let A=r.newAttributes;for(let U=0,N=A.length;U<N;U++)A[U]=0}function m(A){g(A,0)}function g(A,U){let N=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;N[A]=1,z[A]===0&&(n.enableVertexAttribArray(A),z[A]=1),H[A]!==U&&(n.vertexAttribDivisor(A,U),H[A]=U)}function x(){let A=r.newAttributes,U=r.enabledAttributes;for(let N=0,z=U.length;N<z;N++)U[N]!==A[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function _(A,U,N,z,H,q,V){V===!0?n.vertexAttribIPointer(A,U,N,H,q):n.vertexAttribPointer(A,U,N,z,H,q)}function b(A,U,N,z){y();let H=z.attributes,q=N.getAttributes(),V=U.defaultAttributeValues;for(let O in q){let I=q[O];if(I.location>=0){let B=H[O];if(B===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),B!==void 0){let Q=B.normalized,ft=B.itemSize,Y=t.get(B);if(Y===void 0)continue;let W=Y.buffer,ct=Y.type,St=Y.bytesPerElement,Bt=ct===n.INT||ct===n.UNSIGNED_INT||B.gpuType===Qc;if(B.isInterleavedBufferAttribute){let It=B.data,at=It.isInterleavedBuffer===!0?It.stride:It.itemSize,Ht=B.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Nt=0;Nt<I.locationSize;Nt++)g(I.location+Nt,It.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Nt=0;Nt<I.locationSize;Nt++)m(I.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Nt=0;Nt<I.locationSize;Nt++)_(I.location+Nt,ft/I.locationSize,ct,Q,at*St,(Ht+ft/I.locationSize*Nt)*St,Bt)}else{if(B.isInstancedBufferAttribute){for(let It=0;It<I.locationSize;It++)g(I.location+It,B.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let It=0;It<I.locationSize;It++)m(I.location+It);n.bindBuffer(n.ARRAY_BUFFER,W);for(let It=0;It<I.locationSize;It++)_(I.location+It,ft/I.locationSize,ct,Q,ft*St,ft/I.locationSize*It*St,Bt)}}else if(V!==void 0){let Q=V[O];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(I.location,Q);break;case 3:n.vertexAttrib3fv(I.location,Q);break;case 4:n.vertexAttrib4fv(I.location,Q);break;default:n.vertexAttrib1fv(I.location,Q)}}}}x()}function S(){P();for(let A in i){let U=i[A];for(let N in U){let z=U[N];for(let H in z){let q=z[H];for(let V in q)h(q[V].object),delete q[V];delete z[H]}}delete i[A]}}function v(A){if(i[A.id]===void 0)return;let U=i[A.id];for(let N in U){let z=U[N];for(let H in z){let q=z[H];for(let V in q)h(q[V].object),delete q[V];delete z[H]}}delete i[A.id]}function M(A){for(let U in i){let N=i[U];for(let z in N){let H=N[z];if(H[A.id]===void 0)continue;let q=H[A.id];for(let V in q)h(q[V].object),delete q[V];delete H[A.id]}}}function E(A){for(let U in i){let N=i[U],z=A.isInstancedMesh===!0?A.id:0,H=N[z];if(H!==void 0){for(let q in H){let V=H[q];for(let O in V)h(V[O].object),delete V[O];delete H[q]}delete N[z],Object.keys(N).length===0&&delete i[U]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function WM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function XM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Gi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let E=M===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==pi&&M!==jn&&!E&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(we("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,maxSamples:S,samples:v}}function qM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ri,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,b=g.clippingState||null;l.value=b,b=h(p,f,_,d);for(let S=0;S!==_;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==y;++_,b+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var hm=256,YM=3,ZM=20,Pm=256,Im=16,$M=3,JM=new C,KM=new Gt,kh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=JM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(KM));let m=new Ua(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hm,Fh(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===mr?this._setSize(t.image.length===0?hm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hh(t,!1,!1),i=Math.log2(t)-YM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jM(),this._integrationMaterial=QM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Im);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$M)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function jM(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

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
	`)}function QM(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Im}},`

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
	`)}function t_(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZM}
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
	`)}function e_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zo||d===$o)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new rl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Zo||d===$o,y=d===ks||d===mr;if(p||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new kh(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new kh(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Zo?f.mapping=ks:d===$o&&(f.mapping=mr),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function n_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ps("WebGLRenderer: "+i+" extension not supported."),s}}}function i_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.count:m.count-1,_=m.count>=65535?Ra:Aa,b=new _(Math.ceil(x/3)*6,1),S=b.array;if(y!==null){let M=y.array;g=y.version;for(let E=0,P=0;E<x;E+=3){let R=M[E+0],A=M[E+1],U=M[E+2];S[P++]=R,S[P++]=A,S[P++]=A,S[P++]=U,S[P++]=U,S[P++]=R}}else{g=m.version;for(let M=0,E=0;M<x;M+=3){let P=M+0,R=M+1,A=M+2;S[E++]=P,S[E++]=R,S[E++]=R,S[E++]=A,S[E++]=A,S[E++]=P}}b.version=g;let v=r.get(p);v&&t.remove(v),r.set(p,b)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function s_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function r_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a_(n,t,e){let i=new WeakMap,s=new qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*S*4*u),M=new Eo(v,b,S,u);M.type=jn,M.needsUpdate=!0;let E=_*4;for(let R=0;R<u;R++){let A=m[R],U=g[R],N=x[R],z=b*S*4*R;for(let H=0;H<A.count;H++){let q=H*E;d===!0&&(s.fromBufferAttribute(A,H),v[z+q+0]=s.x,v[z+q+1]=s.y,v[z+q+2]=s.z,v[z+q+3]=0),p===!0&&(s.fromBufferAttribute(U,H),v[z+q+4]=s.x,v[z+q+5]=s.y,v[z+q+6]=s.z,v[z+q+7]=0),y===!0&&(s.fromBufferAttribute(N,H),v[z+q+8]=s.x,v[z+q+9]=s.y,v[z+q+10]=s.z,v[z+q+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new Ft(b,S)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var l_={[Nu]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[Ou]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function c_(n,t,e,i,s,r){let a=new wi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new He;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(h,u),d=new Xo(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,x=null,_=[],b=!1,S=performance.now();this.setSize=function(v,M){a.setSize(v,M),o!==null&&o.setSize(v,M),l!==null&&l.setSize(v,M);for(let E=0;E<_.length;E++){let P=_[E];P.setSize&&P.setSize(v,M)}},this.setEffects=function(v){_=v,b=_.length>0&&_[0].isRenderPass===!0;let M=a.width,E=a.height;_.length>0&&o===null&&(o=new wi(M,E,{type:rs,depthBuffer:!1,stencilBuffer:!1}),l=new wi(M,E,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Bs(M,E),r===!0&&(c.format=_s,c.type=kr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<_.length;R++){let A=_[R];A.setSize&&A.setSize(M,E),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,M){if(m||v.toneMapping===Ms&&_.length===0)return!1;if(x=M,M!==null){let E=M.width,P=M.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return b===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Ms,!0},this.hasRenderPass=function(){return b},this.end=function(v){v.toneMapping=g,m=!0;let M=performance.now(),E=(M-S)/1e3;S=M;let P=a,R=o;for(let A=0;A<_.length;A++){let U=_[A];U.enabled!==!1&&(U.render(v,R,P,E),U.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==v.outputColorSpace||y!==v.toneMapping){p=v.outputColorSpace,y=v.toneMapping,u.defines={},We.getTransfer(p)===tn&&(u.defines.SRGB_TRANSFER="");let A=l_[y];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(x),v.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Lm=new ai,Dm=new Bs(1,1),Nm=new Co(1),Um=new Eo,Fm=new Ac,Om=new Ro,fm=[],um=[],dm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);function ka(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vh(n,t){let e=um[t];e===void 0&&(e=new Int32Array(t),um[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2fv(this.addr,t),Fn(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;n.uniform3fv(this.addr,t),Fn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4fv(this.addr,t),Fn(e,t)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;mm.set(i),n.uniformMatrix2fv(this.addr,!1,mm),Fn(e,i)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;pm.set(i),n.uniformMatrix3fv(this.addr,!1,pm),Fn(e,i)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;dm.set(i),n.uniformMatrix4fv(this.addr,!1,dm),Fn(e,i)}}function x_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2iv(this.addr,t),Fn(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3iv(this.addr,t),Fn(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4iv(this.addr,t),Fn(e,t)}}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2uiv(this.addr,t),Fn(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3uiv(this.addr,t),Fn(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4uiv(this.addr,t),Fn(e,t)}}function Wh(n){return n.version===0&&(n.compareFunction=Ku,n.needsUpdate=!0),n}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wh(Dm):r=Lm,e.setTexture2D(t||r,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fm,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wh(Nm):r=Om,e.setTextureCube(t||r,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Um,s)}function C_(n){switch(n){case 5126:return h_;case 35664:return f_;case 35665:return u_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return v_;case 36295:return E_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(n,t){n.uniform1fv(this.addr,t)}function I_(n,t){let e=ka(t,this.size,2);n.uniform2fv(this.addr,e)}function L_(n,t){let e=ka(t,this.size,3);n.uniform3fv(this.addr,e)}function D_(n,t){let e=ka(t,this.size,4);n.uniform4fv(this.addr,e)}function N_(n,t){let e=ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U_(n,t){let e=ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F_(n,t){let e=ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O_(n,t){n.uniform1iv(this.addr,t)}function B_(n,t){n.uniform2iv(this.addr,t)}function z_(n,t){n.uniform3iv(this.addr,t)}function H_(n,t){n.uniform4iv(this.addr,t)}function k_(n,t){n.uniform1uiv(this.addr,t)}function G_(n,t){n.uniform2uiv(this.addr,t)}function V_(n,t){n.uniform3uiv(this.addr,t)}function W_(n,t){n.uniform4uiv(this.addr,t)}function X_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wh(Dm):a=Lm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function q_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fm,r[a])}function Y_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wh(Nm):a=Om;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Z_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Um,r[a])}function $_(n){switch(n){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return H_;case 5125:return k_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return Z_}}var cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},hd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$_(e.type)}},fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function gm(n,t){n.seq.push(t),n.map[t.id]=t}function J_(n,t,e){let i=n.name,s=i.length;for(ad.lastIndex=0;;){let r=ad.exec(i),a=ad.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gm(e,c===void 0?new cd(o,n,t):new hd(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new fd(o),gm(e,u)),e=u}}}var za=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);J_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function xm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K_=37297,j_=0;function Q_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ym=new Pe;function tb(n){We._getMatrix(ym,We.workingColorSpace,n);let t=`mat3( ${ym.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q_(n.getShaderSource(t),o)}else return r}function eb(n,t){let e=tb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nb={[Nu]:"Linear",[Uu]:"Reinhard",[Fu]:"Cineon",[Ou]:"ACESFilmic",[zu]:"AgX",[Hu]:"Neutral",[Bu]:"Custom"};function ib(n,t){let e=nb[t];return e===void 0?(we("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bh=new C;function sb(){We.getLuminanceCoefficients(Bh);let n=Bh.x.toFixed(4),t=Bh.y.toFixed(4),e=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function ab(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ob(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function sl(n){return n!==""}function _m(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(lb,cb)}function cb(n,t){let e=ke[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ud(e)}var hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(n){return n.replace(hb,fb)}function fb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ub={[Or]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function db(n){return ub[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pb={[mr]:"ENVMAP_MODE_REFRACTION"};function mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gb={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[F0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function xb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gb[n.combine]||"ENVMAP_BLENDING_NONE"}function yb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=db(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mb(e),u=xb(e),f=rb(e),d=ab(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(y=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?ke.tonemapping_pars_fragment:"",e.toneMapping!==Ms?ib("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,eb("linearToOutputTexel",e.outputColorSpace),sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),a=ud(a),a=_m(a,e),a=bm(a,e),o=ud(o),o=_m(o,e),o=bm(o,e),a=vm(a),o=vm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+a,_=g+m+o,b=xm(s,s.VERTEX_SHADER,x),S=xm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,b),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(R){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",z=A.trim(),H=U.trim(),q=N.trim(),V=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,S);else{let I=Mm(s,b,"vertex"),B=Mm(s,S,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+I+`
`+B)}else z!==""?we("WebGLProgram: Program Info Log:",z):(H===""||q==="")&&(O=!1);O&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(S),M=new za(s,p),E=ob(s,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,K_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=S,this}var Mb=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pd(t),e.set(t,i)),i}},pd=class{constructor(t){this.id=Mb++,this.code=t,this.usedTimes=0}};function _b(n){return n===gr||n===tl||n===el}function bb(n,t,e,i,s,r){let a=new wa,o=new dd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,E,P,R,A,U){let N=R.fog,z=A.geometry,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||H,q),O=f[M.type],I=i.precision;M.precision!==null&&(I=i.getMaxPrecision(M.precision),I!==M.precision&&we("WebGLProgram.getParameters:",M.precision,"not supported, using",I,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Q=B!==void 0?B.length:0,ft=0;z.morphAttributes.position!==void 0&&(ft=1),z.morphAttributes.normal!==void 0&&(ft=2),z.morphAttributes.color!==void 0&&(ft=3);let Y,W,ct,St;if(O){let ee=vs[O];Y=ee.vertexShader,W=ee.fragmentShader}else{Y=M.vertexShader,W=M.fragmentShader;let ee=o.getVertexShaderStage(M),Fe=o.getFragmentShaderStage(M);o.update(M,ee,Fe),ct=ee.id,St=Fe.id}let Bt=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),at=A.isInstancedMesh===!0,Ht=A.isBatchedMesh===!0,Nt=!!M.map,Rt=!!M.matcap,Ut=!!V,nt=Ut&&V.isPMREMTexture===!0,Pt=!!M.aoMap,$=!!M.lightMap,dt=!!M.bumpMap&&M.wireframe===!1,X=!!M.normalMap,j=!!M.displacementMap,tt=!!M.emissiveMap,ut=!!M.metalnessMap,Tt=!!M.roughnessMap,Dt=M.anisotropy>0,F=M.clearcoat>0,ye=M.diffuseRoughness>0,pe=M.dispersion>0,he=M.retroreflectivity>0,Lt=M.iridescence>0,Be=M.sheen>0,ce=M.transmission>0,ge=Dt&&!!M.anisotropyMap,L=F&&!!M.clearcoatMap,T=F&&!!M.clearcoatNormalMap,et=F&&!!M.clearcoatRoughnessMap,vt=ye&&!!M.diffuseRoughnessMap,wt=Lt&&!!M.iridescenceMap,Wt=Lt&&!!M.iridescenceThicknessMap,Yt=Be&&!!M.sheenColorMap,xt=Be&&!!M.sheenRoughnessMap,yt=!!M.specularMap,Xt=!!M.specularColorMap,fe=!!M.specularIntensityMap,k=ce&&!!M.transmissionMap,gt=ce&&!!M.thicknessMap,zt=!!M.gradientMap,Vt=!!M.alphaMap,$t=M.alphaTest>0,te=!!M.alphaHash,Ae=!!M.extensions,Ot=Ms;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let De=nt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,me={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:Y,fragmentShader:W,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:I,batching:Ht,batchingColor:Ht&&A._colorsTexture!==null,instancing:at,instancingColor:at&&A.instanceColor!==null,instancingMorph:at&&A.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Nt,matcap:Rt,envMap:Ut,envMapMode:Ut&&V.mapping,envMapPMREM:nt,envMapMaxLod:nt?De.length-1:null,envMapSize:nt?De[0].width:null,aoMap:Pt,lightMap:$,bumpMap:dt,normalMap:X,displacementMap:j,emissiveMap:tt,normalMapObjectSpace:X&&M.normalMapType===k0,normalMapTangentSpace:X&&M.normalMapType===nl,packedNormalMap:X&&M.normalMapType===nl&&_b(M.normalMap.format),metalnessMap:ut,roughnessMap:Tt,anisotropy:Dt,anisotropyMap:ge,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:ye,diffuseRoughnessMap:vt,dispersion:pe,retroreflection:he,iridescence:Lt,iridescenceMap:wt,iridescenceThicknessMap:Wt,sheen:Be,sheenColorMap:Yt,sheenRoughnessMap:xt,specularMap:yt,specularColorMap:Xt,specularIntensityMap:fe,transmission:ce,transmissionMap:k,thicknessMap:gt,gradientMap:zt,opaque:M.transparent===!1&&M.blending===Oa&&M.alphaToCoverage===!1,alphaMap:Vt,alphaTest:$t,alphaHash:te,combine:M.combine,mapUv:Nt&&d(M.map.channel),aoMapUv:Pt&&d(M.aoMap.channel),lightMapUv:$&&d(M.lightMap.channel),bumpMapUv:dt&&d(M.bumpMap.channel),normalMapUv:X&&d(M.normalMap.channel),displacementMapUv:j&&d(M.displacementMap.channel),emissiveMapUv:tt&&d(M.emissiveMap.channel),metalnessMapUv:ut&&d(M.metalnessMap.channel),roughnessMapUv:Tt&&d(M.roughnessMap.channel),anisotropyMapUv:ge&&d(M.anisotropyMap.channel),clearcoatMapUv:L&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&d(M.sheenRoughnessMap.channel),specularMapUv:yt&&d(M.specularMap.channel),specularColorMapUv:Xt&&d(M.specularColorMap.channel),specularIntensityMapUv:fe&&d(M.specularIntensityMap.channel),transmissionMapUv:k&&d(M.transmissionMap.channel),thicknessMapUv:gt&&d(M.thicknessMap.channel),alphaMapUv:Vt&&d(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(X||Dt),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!z.attributes.uv&&(Nt||Vt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&X===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:It,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ft,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Nt&&M.map.isVideoTexture===!0&&We.getTransfer(M.map.colorSpace)===tn,decodeVideoTextureEmissive:tt&&M.emissiveMap.isVideoTexture===!0&&We.getTransfer(M.emissiveMap.colorSpace)===tn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===oi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function y(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(m(E,M),g(E,M)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){let E=f[M.type],P;if(E){let R=vs[E];P=sm.clone(R.uniforms)}else P=M.uniforms;return P}function _(M,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new yb(n,E,M,s),c.push(P),h.set(E,P)),P}function b(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:v}}function vb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,p,y,m,g,x){x.reversedDepth===!0&&(m=-m);let _=o(f,d,p,y,m,g);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(f,d,p,y,m,g){let x=o(f,d,p,y,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||Eb),i.length>1&&i.sort(d||Sm),s.length>1&&s.sort(d||Sm)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Sb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wm,n.set(i,[a])):s>=r.length?(a=new wm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Gt};break;case"SpotLight":e={position:new C,direction:new C,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function Tb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ab=0;function Rb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cb(n){let t=new wb,e=Tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new se,a=new se;function o(c){let h=0,u=0,f=0,d=0,p=0,y=0,m=0,g=0,x=0,_=0,b=0,S=0,v=0,M=0,E=0,P=0;c.sort(Rb);for(let A=0,U=c.length;A<U;A++){let N=c[A],z=N.color,H=N.intensity,q=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===gr?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(N.isSunLight){let O=t.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[p]=B,i.sunShadowMap[p]=V;let Q=I.getViewportCount();for(let ft=0;ft<Q;ft++)i.sunShadowMatrix[y+ft]=I.getMatrix(ft),i.sunShadowCascade[y+ft]=I._cascadeData[ft];y+=Q,p++}i.sun[d]=O,d++}else if(N.isDirectionalLight){let O=t.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,S++}i.directional[m]=O,m++}else if(N.isSpotLight){let O=t.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(z).multiplyScalar(H),O.distance=q,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,i.spot[x]=O;let I=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,I.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[x]=I.matrix,N.castShadow){let B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=V,M++}x++}else if(N.isRectAreaLight){let O=t.get(N);O.color.copy(z).multiplyScalar(H),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=O,_++}else if(N.isPointLight){let O=t.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let I=N.shadow,B=e.get(N);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,B.shadowCameraNear=I.camera.near,B.shadowCameraFar=I.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=N.shadow.matrix,v++}i.point[g]=O,g++}else if(N.isHemisphereLight){let O=t.get(N);O.skyColor.copy(N.color).multiplyScalar(H),O.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[b]=O,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==_||R.hemiLength!==b||R.numSunShadows!==p||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==M||R.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=_,R.hemiLength=b,R.numSunShadows=p,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=M,R.numSpotMaps=E,i.version=Ab++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let b=c[x];if(b.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(b.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Tm(n){let t=new Cb(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tm(n),t.set(s,[o])):r>=a.length?(o=new Tm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`,Db=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Nb=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Am=new se,il=new C,od=new C;function Ub(n,t,e){let i=new di,s=new Ft,r=new Ft,a=new qe,o=new Ur,l=new Bc,c={},h=e.maxTextureSize,u={[pr]:oi,[oi]:pr,[on]:on},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Ib,fragmentShader:Lb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let g=this.type;this.render=function(v,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===x0&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Br),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=v.length;z<H;z++){let q=v[z],V=q.shadow;if(V===void 0){we("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let O=V.getFrameExtents();s.multiply(O),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,V.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=I,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fa){if(q.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wi(s.x,s.y,{format:gr,type:rs,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Bs(s.x,s.y,jn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=gs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else q.isPointLight?(V.map=new rl(s.x),V.map.depthTexture=new Co(s.x,ss)):(V.map=new wi(s.x,s.y),V.map.depthTexture=new Bs(s.x,s.y,ss)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=gs,this.type===Or?(V.map.depthTexture.compareFunction=I?Ju:$u,V.map.depthTexture.minFilter=Pn,V.map.depthTexture.magFilter=Pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,E);let Q=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let ft=0;ft<B;ft++){let Y=V.getCamera(ft);if(q.isPointLight){let W=V.camera,ct=V.matrix,St=q.distance||W.far;St!==W.far&&(W.far=St,W.updateProjectionMatrix()),il.setFromMatrixPosition(q.matrixWorld),W.position.copy(il),od.copy(W.position),od.add(Db[ft]),W.up.copy(Nb[ft]),W.lookAt(od),W.updateMatrixWorld(),ct.makeTranslation(-il.x,-il.y,-il.z),Am.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Am,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(V.map),n.clear());let W=V.getViewport(ft);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a)}i=V.getFrustum(ft),b(M,E,Y,q,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Fa&&x(V,E),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,A)};function x(v,M){let E=t.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new wi(s.x,s.y,{format:gr,type:rs}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(M,null,E,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(M,null,E,d,y,null)}function _(v,M,E,P){let R=null,A=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)R=A;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=R.uuid,N=M.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let H=z[N];H===void 0&&(H=R.clone(),z[N]=H,M.addEventListener("dispose",S)),R=H}if(R.visible=M.visible,R.wireframe=M.wireframe,P===Fa?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:u[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=E}return R}function b(v,M,E,P,R,A){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&A===Fa)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let z=t.update(v),H=v.material;if(Array.isArray(H)){let q=z.groups;for(let V=0,O=q.length;V<O;V++){let I=q[V],B=H[I.materialIndex];if(B&&B.visible){let Q=_(v,B,P,A);v.onBeforeShadow(n,v,M,E,z,Q,I),n.renderBufferDirect(E,null,z,Q,v,I),v.onAfterShadow(n,v,M,E,z,Q,I)}}}else if(H.visible){let q=_(v,H,P,A);v.onBeforeShadow(n,v,M,E,z,q,null),n.renderBufferDirect(E,null,z,q,v,null),v.onAfterShadow(n,v,M,E,z,q,null)}}let N=v.children;for(let z=0,H=N.length;z<H;z++)b(N[z],M,E,P,R,A)}function S(v){v.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],R=v.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Fb(n,t){function e(){let k=!1,gt=new qe,zt=null,Vt=new qe(0,0,0,0);return{setMask:function($t){zt!==$t&&!k&&(n.colorMask($t,$t,$t,$t),zt=$t)},setLocked:function($t){k=$t},setClear:function($t,te,Ae,Ot,De){De===!0&&($t*=Ot,te*=Ot,Ae*=Ot),gt.set($t,te,Ae,Ot),Vt.equals(gt)===!1&&(n.clearColor($t,te,Ae,Ot),Vt.copy(gt))},reset:function(){k=!1,zt=null,Vt.set(-1,0,0,0)}}}function i(){let k=!1,gt=!1,zt=null,Vt=null,$t=null;return{setReversed:function(te){if(gt!==te){let Ae=t.get("EXT_clip_control");te?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),gt=te;let Ot=$t;$t=null,this.setClear(Ot)}},getReversed:function(){return gt},setTest:function(te){te?It(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(te){zt!==te&&!k&&(n.depthMask(te),zt=te)},setFunc:function(te){if(gt&&(te=j0[te]),Vt!==te){switch(te){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Vt=te}},setLocked:function(te){k=te},setClear:function(te){$t!==te&&($t=te,gt&&(te=1-te),n.clearDepth(te))},reset:function(){k=!1,zt=null,Vt=null,$t=null,gt=!1}}}function s(){let k=!1,gt=null,zt=null,Vt=null,$t=null,te=null,Ae=null,Ot=null,De=null;return{setTest:function(me){k||(me?It(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(me){gt!==me&&!k&&(n.stencilMask(me),gt=me)},setFunc:function(me,ee,Fe){(zt!==me||Vt!==ee||$t!==Fe)&&(n.stencilFunc(me,ee,Fe),zt=me,Vt=ee,$t=Fe)},setOp:function(me,ee,Fe){(te!==me||Ae!==ee||Ot!==Fe)&&(n.stencilOp(me,ee,Fe),te=me,Ae=ee,Ot=Fe)},setLocked:function(me){k=me},setClear:function(me){De!==me&&(n.clearStencil(me),De=me)},reset:function(){k=!1,gt=null,zt=null,Vt=null,$t=null,te=null,Ae=null,Ot=null,De=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,_=null,b=null,S=null,v=null,M=null,E=new Gt(0,0,0),P=0,R=!1,A=null,U=null,N=null,z=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,O=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(I)[1]),V=O>=1):I.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),V=O>=2);let B=null,Q={},ft=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),W=new qe().fromArray(ft),ct=new qe().fromArray(Y);function St(k,gt,zt,Vt){let $t=new Uint8Array(4),te=n.createTexture();n.bindTexture(k,te),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<zt;Ae++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Vt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(gt+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return te}let Bt={};Bt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(n.DEPTH_TEST),a.setFunc(_a),X(!1),j(Cu),It(n.CULL_FACE),$(Br);function It(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function at(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ht(k,gt){return k===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===gt&&f[n.READ_FRAMEBUFFER]===gt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,gt),f[n.DRAW_FRAMEBUFFER]=gt,f[n.READ_FRAMEBUFFER]=gt,!0):f[k]===gt?!1:(n.bindFramebuffer(k,gt),f[k]=gt,!0)}function Nt(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),f[k]||null}function Rt(k,gt){let zt=p,Vt=!1;if(k){zt=d.get(gt),zt===void 0&&(zt=[],d.set(gt,zt));let $t=k.textures;if(zt.length!==$t.length||zt[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Ae=$t.length;te<Ae;te++)zt[te]=n.COLOR_ATTACHMENT0+te;zt.length=$t.length,Vt=!0}}else zt[0]!==n.BACK&&(zt[0]=n.BACK,Vt=!0);Vt&&n.drawBuffers(zt)}function Ut(k){return y!==k?(n.useProgram(k),y=k,!0):!1}let nt={[zr]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[_0]:n.FUNC_REVERSE_SUBTRACT};nt[b0]=n.MIN,nt[v0]=n.MAX;let Pt={[E0]:n.ZERO,[S0]:n.ONE,[w0]:n.SRC_COLOR,[Lu]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[C0]:n.DST_COLOR,[A0]:n.DST_ALPHA,[T0]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[R0]:n.ONE_MINUS_DST_ALPHA,[L0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[N0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(k,gt,zt,Vt,$t,te,Ae,Ot,De,me){if(k===Br){m===!0&&(at(n.BLEND),m=!1);return}if(m===!1&&(It(n.BLEND),m=!0),k!==y0){if(k!==g||me!==R){if((x!==zr||S!==zr)&&(n.blendEquation(n.FUNC_ADD),x=zr,S=zr),me)switch(k){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFunc(n.ONE,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Re("WebGLState: Invalid blending: ",k);break}else switch(k){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",k);break}_=null,b=null,v=null,M=null,E.set(0,0,0),P=0,g=k,R=me}return}$t=$t||gt,te=te||zt,Ae=Ae||Vt,(gt!==x||$t!==S)&&(n.blendEquationSeparate(nt[gt],nt[$t]),x=gt,S=$t),(zt!==_||Vt!==b||te!==v||Ae!==M)&&(n.blendFuncSeparate(Pt[zt],Pt[Vt],Pt[te],Pt[Ae]),_=zt,b=Vt,v=te,M=Ae),(Ot.equals(E)===!1||De!==P)&&(n.blendColor(Ot.r,Ot.g,Ot.b,De),E.copy(Ot),P=De),g=k,R=!1}function dt(k,gt){k.side===on?at(n.CULL_FACE):It(n.CULL_FACE);let zt=k.side===oi;gt&&(zt=!zt),X(zt),k.blending===Oa&&k.transparent===!1?$(Br):$(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Vt=k.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(k){A!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),A=k)}function j(k){k!==m0?(It(n.CULL_FACE),k!==U&&(k===Cu?n.cullFace(n.BACK):k===g0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),U=k}function tt(k){k!==N&&(V&&n.lineWidth(k),N=k)}function ut(k,gt,zt){k?(It(n.POLYGON_OFFSET_FILL),(z!==gt||H!==zt)&&(z=gt,H=zt,a.getReversed()&&(gt=-gt,zt=-zt),n.polygonOffset(gt,zt))):at(n.POLYGON_OFFSET_FILL)}function Tt(k){k?It(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Dt(k){k===void 0&&(k=n.TEXTURE0+q-1),B!==k&&(n.activeTexture(k),B=k)}function F(k,gt,zt){zt===void 0&&(B===null?zt=n.TEXTURE0+q-1:zt=B);let Vt=Q[zt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Q[zt]=Vt),(Vt.type!==k||Vt.texture!==gt)&&(B!==zt&&(n.activeTexture(zt),B=zt),n.bindTexture(k,gt||Bt[k]),Vt.type=k,Vt.texture=gt)}function ye(){let k=Q[B];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function he(){try{n.compressedTexImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function Be(){try{n.texSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function L(){try{n.texStorage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function T(){try{n.texStorage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function et(){try{n.texImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function vt(){try{n.texImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function wt(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function Wt(k,gt){u[k]!==gt&&(n.pixelStorei(k,gt),u[k]=gt)}function Yt(k){W.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function xt(k){ct.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ct.copy(k))}function yt(k,gt){let zt=c.get(gt);zt===void 0&&(zt=new WeakMap,c.set(gt,zt));let Vt=zt.get(k);Vt===void 0&&(Vt=n.getUniformBlockIndex(gt,k.name),n.uniformBlockBinding(gt,Vt,Vt),zt.set(k,Vt))}function Xt(k,gt,zt){let $t=c.get(gt).get(k);l[$t]!==zt&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,zt),l[$t]=zt)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,Q={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,_=null,b=null,S=null,v=null,M=null,E=new Gt(0,0,0),P=0,R=!1,A=null,U=null,N=null,z=null,H=null,W.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:at,bindFramebuffer:Ht,getBoundFramebuffer:Nt,drawBuffers:Rt,useProgram:Ut,setBlending:$,setMaterial:dt,setFlipSided:X,setCullFace:j,setLineWidth:tt,setPolygonOffset:ut,setScissorTest:Tt,activeTexture:Dt,bindTexture:F,unbindTexture:ye,compressedTexImage2D:pe,compressedTexImage3D:he,texImage2D:et,texImage3D:vt,pixelStorei:Wt,getParameter:wt,updateUBOMapping:yt,uniformBlockBinding:Xt,texStorage2D:L,texStorage3D:T,texSubImage2D:Lt,texSubImage3D:Be,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:Yt,viewport:xt,reset:fe}}function Ob(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):vo("canvas")}function x(L,T,et){let vt=1,wt=ge(L);if((wt.width>et||wt.height>et)&&(vt=et/Math.max(wt.width,wt.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Wt=Math.floor(vt*wt.width),Yt=Math.floor(vt*wt.height);f===void 0&&(f=g(Wt,Yt));let xt=T?g(Wt,Yt):f;return xt.width=Wt,xt.height=Yt,xt.getContext("2d").drawImage(L,0,0,Wt,Yt),we("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Wt+"x"+Yt+")."),xt}else return"data"in L&&we("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),L;return L}function _(L){return L.type===jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,T,et,vt,wt,Wt=!1){if(L!==null){if(n[L]!==void 0)return n[L];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Yt;vt&&(Yt=t.get("EXT_texture_norm16"),Yt||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=T;if(T===n.RED&&(et===n.FLOAT&&(xt=n.R32F),et===n.HALF_FLOAT&&(xt=n.R16F),et===n.UNSIGNED_BYTE&&(xt=n.R8),et===n.UNSIGNED_SHORT&&Yt&&(xt=Yt.R16_EXT),et===n.SHORT&&Yt&&(xt=Yt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(xt=n.R8UI),et===n.UNSIGNED_SHORT&&(xt=n.R16UI),et===n.UNSIGNED_INT&&(xt=n.R32UI),et===n.BYTE&&(xt=n.R8I),et===n.SHORT&&(xt=n.R16I),et===n.INT&&(xt=n.R32I)),T===n.RG&&(et===n.FLOAT&&(xt=n.RG32F),et===n.HALF_FLOAT&&(xt=n.RG16F),et===n.UNSIGNED_BYTE&&(xt=n.RG8),et===n.UNSIGNED_SHORT&&Yt&&(xt=Yt.RG16_EXT),et===n.SHORT&&Yt&&(xt=Yt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(xt=n.RG8UI),et===n.UNSIGNED_SHORT&&(xt=n.RG16UI),et===n.UNSIGNED_INT&&(xt=n.RG32UI),et===n.BYTE&&(xt=n.RG8I),et===n.SHORT&&(xt=n.RG16I),et===n.INT&&(xt=n.RG32I)),T===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),et===n.UNSIGNED_INT&&(xt=n.RGB32UI),et===n.BYTE&&(xt=n.RGB8I),et===n.SHORT&&(xt=n.RGB16I),et===n.INT&&(xt=n.RGB32I)),T===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),et===n.UNSIGNED_INT&&(xt=n.RGBA32UI),et===n.BYTE&&(xt=n.RGBA8I),et===n.SHORT&&(xt=n.RGBA16I),et===n.INT&&(xt=n.RGBA32I)),T===n.RGB&&(et===n.UNSIGNED_SHORT&&Yt&&(xt=Yt.RGB16_EXT),et===n.SHORT&&Yt&&(xt=Yt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),T===n.RGBA){let yt=Wt?bo:We.getTransfer(wt);et===n.FLOAT&&(xt=n.RGBA32F),et===n.HALF_FLOAT&&(xt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(xt=yt===tn?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Yt&&(xt=Yt.RGBA16_EXT),et===n.SHORT&&Yt&&(xt=Yt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function M(L,T){let et;return L?T===null||T===ss||T===kr?et=n.DEPTH24_STENCIL8:T===jn?et=n.DEPTH32F_STENCIL8:T===Ba&&(et=n.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ss||T===kr?et=n.DEPTH_COMPONENT24:T===jn?et=n.DEPTH_COMPONENT32F:T===Ba&&(et=n.DEPTH_COMPONENT16),et}function E(L,T){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){let T=new WeakRef(L);i.get(L).__ref=T,p.add(T),y.register(L,T,T)}function R(L){let T=i.get(L).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function A(L){N(L.target)}function U(L){z(L.target)}function N(L){L.removeEventListener("dispose",A),R(L),q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function z(L){L.removeEventListener("dispose",U),R(L),O(L)}function H(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):N(T))}p.clear(),u.clear()}function q(L){let T=i.get(L);if(T.__webglInit===void 0)return;let et=L.source,vt=d.get(et);if(vt){let wt=vt[T.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&V(L),Object.keys(vt).length===0&&d.delete(et)}i.remove(L)}function V(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let et=L.source,vt=d.get(et);delete vt[T.__cacheKey],a.memory.textures--}function O(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=L.depthTexture;if(et&&et.renderTarget===L&&N(et),L.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(T.__webglFramebuffer[wt]))for(let Wt=0;Wt<T.__webglFramebuffer[wt].length;Wt++)n.deleteFramebuffer(T.__webglFramebuffer[wt][Wt]);else n.deleteFramebuffer(T.__webglFramebuffer[wt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[wt])}else{if(Array.isArray(T.__webglFramebuffer))for(let wt=0;wt<T.__webglFramebuffer.length;wt++)n.deleteFramebuffer(T.__webglFramebuffer[wt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let wt=0;wt<T.__webglColorRenderbuffer.length;wt++)T.__webglColorRenderbuffer[wt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[wt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=L.textures;for(let wt=0,Wt=vt.length;wt<Wt;wt++){let Yt=i.get(vt[wt]);Yt.__webglTexture&&(n.deleteTexture(Yt.__webglTexture),a.memory.textures--),i.remove(vt[wt])}i.remove(L)}let I=0;function B(){I=0}function Q(){return I}function ft(L){I=L}function Y(){let L=I;return L>=s.maxTextures&&we("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function W(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ct(L,T){let et=i.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){let vt=L.image;if(vt===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,L,T);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+T)}function St(L,T){let et=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){$(et,L,T);return}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+T)}function Bt(L,T){let et=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){$(et,L,T);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+T)}function It(L,T){let et=i.get(L);if(L.version>0&&et.__version!==L.version){dt(et,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+T)}let at={[ba]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},Ht={[vn]:n.NEAREST,[jc]:n.NEAREST_MIPMAP_NEAREST,[Gu]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[z0]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},Nt={[V0]:n.NEVER,[Ku]:n.ALWAYS,[W0]:n.LESS,[$u]:n.LEQUAL,[X0]:n.EQUAL,[Ju]:n.GEQUAL,[q0]:n.GREATER,[Y0]:n.NOTEQUAL};function Rt(L,T){let et=T.magFilter,vt=T.minFilter;if(T.type===jn&&T.format!==gs&&T.format!==_s&&t.has("OES_texture_float_linear")===!1&&((et!==vn||vt!==vn&&vt!==jc)&&ps("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=vn,vt=vt!==vn&&vt!==Pn&&T.mipmaps.length>0?jc:vn),n.texParameteri(L,n.TEXTURE_WRAP_S,at[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,at[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,at[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ht[et]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ht[vt]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Gu&&T.minFilter!==Hr||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let wt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(L,T){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),P(T));let vt=T.source,wt=d.get(vt);wt===void 0&&(wt={},d.set(vt,wt));let Wt=W(T);if(Wt!==L.__cacheKey){wt[Wt]===void 0&&(wt[Wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,et=!0),wt[Wt].usedTimes++;let Yt=wt[L.__cacheKey];Yt!==void 0&&(wt[L.__cacheKey].usedTimes--,Yt.usedTimes===0&&V(T)),L.__cacheKey=Wt,L.__webglTexture=wt[Wt].texture}return et}function nt(L,T,et){return Math.floor(Math.floor(L/et)/T)}function Pt(L,T,et,vt){let Wt=L.updateRanges;if(Wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,et,vt,T.data);else{Wt.sort((fe,k)=>fe.start-k.start);let Yt=0;for(let fe=1;fe<Wt.length;fe++){let k=Wt[Yt],gt=Wt[fe],zt=k.start+k.count,Vt=nt(gt.start,T.width,4),$t=nt(k.start,T.width,4);gt.start<=zt+1&&Vt===$t&&nt(gt.start+gt.count-1,T.width,4)===Vt?k.count=Math.max(k.count,gt.start+gt.count-k.start):(++Yt,Wt[Yt]=gt)}Wt.length=Yt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let fe=0,k=Wt.length;fe<k;fe++){let gt=Wt[fe],zt=Math.floor(gt.start/4),Vt=Math.ceil(gt.count/4),$t=zt%T.width,te=Math.floor(zt/T.width),Ae=Vt,Ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,te),e.texSubImage2D(n.TEXTURE_2D,0,$t,te,Ae,Ot,et,vt,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xt)}}function $(L,T,et){let vt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=n.TEXTURE_3D);let wt=Ut(L,T),Wt=T.source;e.bindTexture(vt,L.__webglTexture,n.TEXTURE0+et);let Yt=i.get(Wt);if(Wt.version!==Yt.__version||wt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ot=We.getPrimaries(We.workingColorSpace),De=T.colorSpace===Gs?null:We.getPrimaries(T.colorSpace),me=T.colorSpace===Gs||Ot===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=x(T.image,!1,s.maxTextureSize);yt=ce(T,yt);let Xt=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),k=v(T.internalFormat,Xt,fe,T.normalized,T.colorSpace,T.isVideoTexture);Rt(vt,T);let gt,zt=T.mipmaps,Vt=T.isVideoTexture!==!0,$t=Yt.__version===void 0||wt===!0,te=Wt.dataReady,Ae=E(T,yt);if(T.isDepthTexture)k=M(T.format===_s,T.type),$t&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,k,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,k,yt.width,yt.height,0,Xt,fe,null));else if(T.isDataTexture)if(zt.length>0){Vt&&$t&&e.texStorage2D(n.TEXTURE_2D,Ae,k,zt[0].width,zt[0].height);for(let Ot=0,De=zt.length;Ot<De;Ot++)gt=zt[Ot],Vt?te&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,gt.width,gt.height,Xt,fe,gt.data):e.texImage2D(n.TEXTURE_2D,Ot,k,gt.width,gt.height,0,Xt,fe,gt.data);T.generateMipmaps=!1}else Vt?($t&&e.texStorage2D(n.TEXTURE_2D,Ae,k,yt.width,yt.height),te&&Pt(T,yt,Xt,fe)):e.texImage2D(n.TEXTURE_2D,0,k,yt.width,yt.height,0,Xt,fe,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Vt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,k,zt[0].width,zt[0].height,yt.depth);for(let Ot=0,De=zt.length;Ot<De;Ot++)if(gt=zt[Ot],T.format!==Gi)if(Xt!==null)if(Vt){if(te)if(T.layerUpdates.size>0){let me=rd(gt.width,gt.height,T.format,T.type);for(let ee of T.layerUpdates){let Fe=gt.data.subarray(ee*me/gt.data.BYTES_PER_ELEMENT,(ee+1)*me/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,ee,gt.width,gt.height,1,Xt,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,gt.width,gt.height,yt.depth,Xt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ot,k,gt.width,gt.height,yt.depth,0,gt.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?te&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,gt.width,gt.height,yt.depth,Xt,fe,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ot,k,gt.width,gt.height,yt.depth,0,Xt,fe,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Vt&&$t&&e.texStorage2D(n.TEXTURE_2D,Ae,k,zt[0].width,zt[0].height);for(let Ot=0,De=zt.length;Ot<De;Ot++)gt=zt[Ot],T.format!==Gi?Xt!==null?Vt?te&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ot,0,0,gt.width,gt.height,Xt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ot,k,gt.width,gt.height,0,gt.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?te&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,gt.width,gt.height,Xt,fe,gt.data):e.texImage2D(n.TEXTURE_2D,Ot,k,gt.width,gt.height,0,Xt,fe,gt.data)}else if(T.isDataArrayTexture)if(Vt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,k,yt.width,yt.height,yt.depth),te)if(T.layerUpdates.size>0){let Ot=rd(yt.width,yt.height,T.format,T.type);for(let De of T.layerUpdates){let me=yt.data.subarray(De*Ot/yt.data.BYTES_PER_ELEMENT,(De+1)*Ot/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,yt.width,yt.height,1,Xt,fe,me)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Xt,fe,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,yt.width,yt.height,yt.depth,0,Xt,fe,yt.data);else if(T.isData3DTexture)Vt?($t&&e.texStorage3D(n.TEXTURE_3D,Ae,k,yt.width,yt.height,yt.depth),te&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Xt,fe,yt.data)):e.texImage3D(n.TEXTURE_3D,0,k,yt.width,yt.height,yt.depth,0,Xt,fe,yt.data);else if(T.isFramebufferTexture){if($t)if(Vt)e.texStorage2D(n.TEXTURE_2D,Ae,k,yt.width,yt.height);else{let Ot=yt.width,De=yt.height;for(let me=0;me<Ae;me++)e.texImage2D(n.TEXTURE_2D,me,k,Ot,De,0,Xt,fe,null),Ot>>=1,De>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ot=n.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==Ot){Ot.appendChild(yt),u.add(T),Ot.onpaint=Fe=>{let wn=Fe.changedElements;for(let vi of u)wn.includes(vi.image)&&(vi.needsUpdate=!0)},Ot.requestPaint();return}let De;try{De=Ot.getElementImageDefaultSize(yt)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;Ot.requestPaint();return}let me=Math.ceil(De.width),ee=Math.ceil(De.height);if(me===0||ee===0)return;($t||L.__width!==me||L.__height!==ee)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,me,ee,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=me,L.__height=ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:me,height:ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Vt&&$t){let Ot=ge(zt[0]);e.texStorage2D(n.TEXTURE_2D,Ae,k,Ot.width,Ot.height)}for(let Ot=0,De=zt.length;Ot<De;Ot++)gt=zt[Ot],Vt?te&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Xt,fe,gt):e.texImage2D(n.TEXTURE_2D,Ot,k,Xt,fe,gt);T.generateMipmaps=!1}else if(Vt){if($t){let Ot=ge(yt);e.texStorage2D(n.TEXTURE_2D,Ae,k,Ot.width,Ot.height)}te&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,fe,yt)}else e.texImage2D(n.TEXTURE_2D,0,k,Xt,fe,yt);_(T)&&T.mipmapsAutoUpdate===!0&&b(vt),Yt.__version=Wt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function dt(L,T,et){if(T.image.length!==6)return;let vt=Ut(L,T),wt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+et);let Wt=i.get(wt);if(wt.version!==Wt.__version||vt===!0){e.activeTexture(n.TEXTURE0+et);let Yt=We.getPrimaries(We.workingColorSpace),xt=T.colorSpace===Gs?null:We.getPrimaries(T.colorSpace),yt=T.colorSpace===Gs||Yt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,k=[];for(let ee=0;ee<6;ee++)!Xt&&!fe?k[ee]=x(T.image[ee],!0,s.maxCubemapSize):k[ee]=fe?T.image[ee].image:T.image[ee],k[ee]=ce(T,k[ee]);let gt=k[0],zt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),$t=v(T.internalFormat,zt,Vt,T.normalized,T.colorSpace),te=T.isVideoTexture!==!0,Ae=Wt.__version===void 0||vt===!0,Ot=wt.dataReady,De=E(T,gt);Rt(n.TEXTURE_CUBE_MAP,T);let me;if(T.isDepthTexture){if($t=M(T.format===_s,T.type),Ae)if(te)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,gt.width,gt.height);else for(let ee=0;ee<6;ee++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$t,gt.width,gt.height,0,zt,Vt,null)}else if(Xt){te&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,De,$t,gt.width,gt.height);for(let ee=0;ee<6;ee++){me=k[ee].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let wn=me[Fe];T.format!==Gi?zt!==null?te?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,wn.width,wn.height,zt,wn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,$t,wn.width,wn.height,0,wn.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,wn.width,wn.height,zt,Vt,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,$t,wn.width,wn.height,0,zt,Vt,wn.data)}}}else{if(me=T.mipmaps,te&&Ae){me.length>0&&De++;let ee=ge(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,De,$t,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(fe){te?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,k[ee].width,k[ee].height,zt,Vt,k[ee].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$t,k[ee].width,k[ee].height,0,zt,Vt,k[ee].data);for(let Fe=0;Fe<me.length;Fe++){let vi=me[Fe].image[ee].image;te?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,vi.width,vi.height,zt,Vt,vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,$t,vi.width,vi.height,0,zt,Vt,vi.data)}}else{te?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,zt,Vt,k[ee]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$t,zt,Vt,k[ee]);for(let Fe=0;Fe<me.length;Fe++){let wn=me[Fe];te?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,zt,Vt,wn.image[ee]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,$t,zt,Vt,wn.image[ee])}}}_(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Wt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function X(L,T,et,vt,wt,Wt){let Yt=r.convert(et.format,et.colorSpace),xt=r.convert(et.type),yt=v(et.internalFormat,Yt,xt,et.normalized,et.colorSpace),Xt=i.get(T),fe=i.get(et);if(fe.__renderTarget=T,!Xt.__hasExternalTextures){let k=Math.max(1,T.width>>Wt),gt=Math.max(1,T.height>>Wt);wt===n.TEXTURE_3D||wt===n.TEXTURE_2D_ARRAY?e.texImage3D(wt,Wt,yt,k,gt,T.depth,0,Yt,xt,null):e.texImage2D(wt,Wt,yt,k,gt,0,Yt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,wt,fe.__webglTexture,0,he(T)):(wt===n.TEXTURE_2D||wt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,wt,fe.__webglTexture,Wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(L,T,et){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let vt=T.depthTexture,wt=vt&&vt.isDepthTexture?vt.type:null,Wt=M(T.stencilBuffer,wt),Yt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(T),Wt,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(T),Wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Wt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,L)}else{let vt=T.textures;for(let wt=0;wt<vt.length;wt++){let Wt=vt[wt],Yt=r.convert(Wt.format,Wt.colorSpace),xt=r.convert(Wt.type),yt=v(Wt.internalFormat,Yt,xt,Wt.normalized,Wt.colorSpace);Lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(T),yt,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(T),yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,yt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(L,T,et){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=i.get(T.depthTexture);wt.__renderTarget=T;let Wt=vt?T.depthTexture.image[0]:T.depthTexture.image;(!wt.__webglTexture||Wt.width!==T.width||Wt.height!==T.height)&&(Wt.width=T.width,Wt.height=T.height,T.depthTexture.needsUpdate=!0),vt?It(T.depthTexture,0):ct(T.depthTexture,0);let Yt=wt.__webglTexture,xt=he(T),yt=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Xt=T.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===gs)Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xt,yt,Yt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Xt,yt,Yt,0);else if(T.depthTexture.format===_s)Lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xt,yt,Yt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Xt,yt,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){let T=i.get(L),et=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let vt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let wt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",wt)};vt.addEventListener("dispose",wt),T.__depthDisposeCallback=wt}T.__boundDepthTexture=vt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let vt=0;vt<6;vt++)tt(T.__webglFramebuffer[vt],L,vt);else L.texture.mipmaps.length>0?tt(T.__webglFramebuffer[0],L,0):tt(T.__webglFramebuffer,L,0);else if(et){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=n.createRenderbuffer(),j(T.__webglDepthbuffer[vt],L,!1);else{let wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=T.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,Wt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),j(T.__webglDepthbuffer,L,!1);else{let wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,Wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(L,T,et){let vt=i.get(L);T!==void 0&&X(vt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&ut(L)}function Dt(L){let T=L.texture,et=i.get(L),vt=i.get(T);L.addEventListener("dispose",U),P(L);let wt=L.textures,Wt=L.isWebGLCubeRenderTarget===!0,Yt=wt.length>1;if(Yt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=T.version,a.memory.textures++),Wt){et.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(T.mipmaps.length>0){et.__webglFramebuffer[xt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)et.__webglFramebuffer[xt][yt]=n.createFramebuffer()}else et.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let xt=0;xt<T.mipmaps.length;xt++)et.__webglFramebuffer[xt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let xt=0,yt=wt.length;xt<yt;xt++){let Xt=i.get(wt[xt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Lt(L)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let xt=0;xt<wt.length;xt++){let yt=wt[xt];et.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[xt]);let Xt=r.convert(yt.format,yt.colorSpace),fe=r.convert(yt.type),k=v(yt.internalFormat,Xt,fe,yt.normalized,yt.colorSpace,L.isXRRenderTarget===!0),gt=he(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,k,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,et.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),j(et.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,T);for(let xt=0;xt<6;xt++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)X(et.__webglFramebuffer[xt][yt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,yt);else X(et.__webglFramebuffer[xt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);_(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Yt){for(let xt=0,yt=wt.length;xt<yt;xt++){let Xt=wt[xt],fe=i.get(Xt),k=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,fe.__webglTexture),Rt(k,Xt),X(et.__webglFramebuffer,L,Xt,n.COLOR_ATTACHMENT0+xt,k,0),_(Xt)&&b(k)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,vt.__webglTexture),Rt(xt,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)X(et.__webglFramebuffer[yt],L,T,n.COLOR_ATTACHMENT0,xt,yt);else X(et.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,xt,0);_(T)?b(xt):T.mipmaps.length>0&&n.texParameteri(xt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ut(L)}function F(L){let T=L.textures;for(let et=0,vt=T.length;et<vt;et++){let wt=T[et];if(_(wt)&&wt.mipmapsAutoUpdate===!0){let Wt=S(L),Yt=i.get(wt).__webglTexture;e.bindTexture(Wt,Yt),b(Wt),e.unbindTexture()}}}let ye=[];function pe(L){if(L.samples>0){if(Lt(L)===!1){let T=L.textures,et=L.width,vt=L.height,wt=n.COLOR_BUFFER_BIT,Wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(L),xt=T.length>1;if(xt)for(let Xt=0;Xt<T.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Xt=0;Xt<T.length;Xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(wt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(wt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);let fe=i.get(T[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,et,vt,0,0,et,vt,wt,n.NEAREST),l===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+Xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ye.push(Wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Xt=0;Xt<T.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);let fe=i.get(T[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function he(L){return Math.min(s.maxSamples,L.samples)}function Lt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ce(L,T){let et=L.colorSpace,vt=L.format,wt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==_o&&et!==Gs&&(We.getTransfer(et)===tn?(vt!==Gi||wt!==pi)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",et)),T}function ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=B,this.getTextureUnits=Q,this.setTextureUnits=ft,this.setTexture2D=ct,this.setTexture2DArray=St,this.setTexture3D=Bt,this.setTextureCube=It,this.rebindTextures=Tt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Lt,this.dispose=H}function Bb(n,t){function e(i,s=Gs){let r,a=We.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Wu)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===Gi)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===nh)return n.RED;if(i===ih)return n.RED_INTEGER;if(i===gr)return n.RG;if(i===sh)return n.RG_INTEGER;if(i===rh)return n.RGBA_INTEGER;if(i===Jo||i===Ko||i===jo||i===Qo)if(a===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===oh||i===lh||i===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===fh||i===uh||i===dh||i===ph||i===tl||i===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===fh)return a===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return r.COMPRESSED_R11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gh||i===xh||i===yh||i===Mh||i===_h||i===bh||i===vh||i===Eh||i===Sh||i===wh||i===Th||i===Ah||i===Rh||i===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Ih||i===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ph)return a===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Nh||i===el||i===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:zb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends xs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new md,g={},x=e.getContextAttributes(),_=null,b=null,S=[],v=[],M=new Ft,E=null,P=null,R=new Hn;R.viewport=new qe;let A=new Hn;A.viewport=new qe;let U=[R,A],N=new Jc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ct=S[W];return ct===void 0&&(ct=new Ta,S[W]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(W){let ct=S[W];return ct===void 0&&(ct=new Ta,S[W]=ct),ct.getGripSpace()},this.getHand=function(W){let ct=S[W];return ct===void 0&&(ct=new Ta,S[W]=ct),ct.getHandSpace()};function q(W){let ct=v.indexOf(W.inputSource);if(ct===-1)return;let St=S[ct];St!==void 0&&(St.update(W.inputSource,W.frame,c||a),St.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",O);for(let W=0;W<S.length;W++){let ct=v[W];ct!==null&&(v[W]=null,S[W].disconnect(ct))}z=null,H=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(_),d=null,f=null,u=null,s=null,b=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Bt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?_s:gs,Bt=x.stencil?kr:ss);let at={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new wi(f.textureWidth,f.textureHeight,{format:Gi,type:pi,depthTexture:new Bs(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new wi(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(W){for(let ct=0;ct<W.removed.length;ct++){let St=W.removed[ct],Bt=v.indexOf(St);Bt>=0&&(v[Bt]=null,S[Bt].disconnect(St))}for(let ct=0;ct<W.added.length;ct++){let St=W.added[ct],Bt=v.indexOf(St);if(Bt===-1){for(let at=0;at<S.length;at++)if(at>=v.length){v.push(St),Bt=at;break}else if(v[at]===null){v[at]=St,Bt=at;break}if(Bt===-1)break}let It=S[Bt];It&&It.connect(St)}}function I(W,ct){ct===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ct.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ct=W.near,St=W.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=A.near=R.near=ct,N.far=A.far=R.far=St,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=W.layers.mask|6,R.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let Bt=W.parent,It=N.cameras;I(N,Bt);for(let at=0;at<It.length;at++)I(It[at],Bt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),B(W,N,Bt)};function B(W,ct,St){St===null?W.matrix.copy(ct.matrixWorld):(W.matrix.copy(St.matrixWorld),W.matrix.invert(),W.matrix.multiply(ct.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ct.projectionMatrix),W.projectionMatrixInverse.copy(ct.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return g[W]};let Q=null;function ft(W,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Bt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let Nt=0;Nt<St.length;Nt++){let Rt=St[Nt],Ut=null;if(d!==null)Ut=d.getViewport(Rt);else{let Pt=u.getViewSubImage(f,Rt);Ut=Pt.viewport,Nt===0&&(t.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(b))}let nt=U[Nt];nt===void 0&&(nt=new Hn,nt.layers.enable(Nt),nt.viewport=new qe,U[Nt]=nt),nt.matrix.fromArray(Rt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Rt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Nt===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(nt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(It&&It.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Nt=0;Nt<St.length;Nt++){let Rt=St[Nt].camera;if(Rt){let Ut=g[Rt];Ut||(Ut=new Po,g[Rt]=Ut);let nt=u.getCameraImage(Rt);Ut.sourceTexture=nt}}}}for(let St=0;St<S.length;St++){let Bt=v[St],It=S[St];Bt!==null&&It!==void 0&&It.update(Bt,ct,c||a)}Q&&Q(W,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Y=new Rm;Y.setAnimationLoop(ft),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}},kb=new se,Bm=new Pe;Bm.set(-1,0,0,0,1,0,0,0,1);function Gb(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,nd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,b=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(kb.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vb(n,t,e,i){let s={},r={};function a(x,_){let b=_.program;i.uniformBlockBinding(x,b,s[x.id])}function o(x,_){let b=s[x.id];b===void 0&&(p(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(x,S);let v=t.render.frame;r[x.id]!==v&&(c(x),r[x.id]=v)}function l(x){let _=n.createBuffer(),b=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],b=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let v=0,M=b.length;v<M;v++){let E=b[v];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],v,P,S);else h(E,v,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,b,S){if(f(x,_,b,S)===!0){let v=x.__offset,M=x.value;if(Array.isArray(M)){let E=0;for(let P=0;P<M.length;P++){let R=M[P],A=y(R,!0);u(R,x.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,x.__data)}}function u(x,_,b){typeof x=="number"||typeof x=="boolean"?_[b]=x:x.isMatrix3?(_[b]=x.elements[0],_[b+1]=x.elements[1],_[b+2]=x.elements[2],_[b+3]=0,_[b+4]=x.elements[3],_[b+5]=x.elements[4],_[b+6]=x.elements[5],_[b+7]=0,_[b+8]=x.elements[6],_[b+9]=x.elements[7],_[b+10]=x.elements[8],_[b+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-b),b):x.toArray(_,b)}function f(x,_,b,S){let v=x.value,M=_+"_"+b;if(Array.isArray(v)){S[M]===void 0&&(S[M]=[]);let E=S[M],P=!1;for(let R=0;R<v.length;R++)d(v[R],E,R)===!0&&(P=!0);return P}return d(v,S,M)}function d(x,_,b){if(_[b]===void 0)return typeof x=="number"||typeof x=="boolean"?_[b]=x:ArrayBuffer.isView(x)?_[b]=x.slice():_[b]=x.clone(),!0;{let S=_[b];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let _=x.uniforms,b=0,S=16;for(let M=0,E=_.length;M<E;M++){let P=Array.isArray(_[M])?_[M]:[_[M]];for(let R=0,A=P.length;R<A;R++){let U=P[R],N=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(_[M])||Array.isArray(U.value),H=b;for(let V=0,O=N.length;V<O;V++){let I=N[V],B=y(I,z),Q=b%S,ft=Q%B.boundary,Y=Q+ft;b+=ft,Y!==0&&S-Y<B.storage&&(b+=S-Y),V===0&&(H=b),b+=B.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let v=b%S;return v>0&&(b+=S-v),x.__size=b,x.__cache={},this}function y(x,_){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):we("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;function Xb(){return bs===null&&(bs=new is(Wb,16,16,gr,rs),bs.name="DFG_LUT",bs.minFilter=Pn,bs.magFilter=Pn,bs.wrapS=ds,bs.wrapT=ds,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Gh=class{constructor(t={}){let{canvas:e=$0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,m=new Set([rh,sh,ih]),g=new Set([pi,ss,Ba,kr,th,eh]),x=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,v=null,M=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,U=null,N=null,z=null,H=null;this._outputColorSpace=an;let q=0,V=0,O=null,I=-1,B=null,Q=new qe,ft=new qe,Y=null,W=new Gt(0),ct=0,St=e.width,Bt=e.height,It=1,at=null,Ht=null,Nt=new qe(0,0,St,Bt),Rt=new qe(0,0,St,Bt),Ut=!1,nt=new di,Pt=new Rc,$=!1,dt=!1,X=new se,j=new C,tt=new qe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Dt(){return O===null?It:1}let F=i;function ye(w,G){return e.getContext(w,G)}let pe,he,Lt,Be,ce,ge,L,T,et,vt,wt,Wt,Yt,xt,yt,Xt,fe,k,gt,zt,Vt,$t,te;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",De,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",ee,!1),F===null){let G="webgl2";if(F=ye(G,w),F===null)throw ye(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(w){throw e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),Re("WebGLRenderer: "+w.message),w}function Ae(){pe=new n_(F),pe.init(),Vt=new Bb(F,pe),he=new XM(F,pe,t,Vt),Lt=new Fb(F,pe),he.reversedDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),N=F.createFramebuffer(),z=F.createFramebuffer(),H=F.createFramebuffer(),Be=new r_(F),ce=new vb,ge=new Ob(F,pe,Lt,ce,he,Vt,Be),L=new e_(R),T=new sy(F),$t=new VM(F,T),et=new i_(F,T,Be,$t),vt=new o_(F,et,T,$t,Be),k=new a_(F,he,ge),yt=new qM(ce),wt=new bb(R,L,pe,he,$t,yt),Wt=new Gb(R,ce),Yt=new Sb,xt=new Pb(pe),fe=new GM(R,L,Lt,vt,p,l),Xt=new Ub(R,vt,he),te=new Vb(F,Be,he,Lt),gt=new WM(F,pe,Be),zt=new s_(F,pe,Be),Be.programs=wt.programs,R.capabilities=he,R.extensions=pe,R.properties=ce,R.renderLists=Yt,R.shadowMap=Xt,R.state=Lt,R.info=Be}y!==pi&&(P=new c_(y,e.width,e.height,o,s,r));let Ot=new gd(R,F);this.xr=Ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(w){w===void 0||w===It||(It=w,this.setSize(St,Bt,!1))},this.getSize=function(w){return w.set(St,Bt)},this.setSize=function(w,G,ot=!0){if(Ot.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}St=w,Bt=G,e.width=Math.floor(w*It),e.height=Math.floor(G*It),ot===!0&&(e.style.width=w+"px",e.style.height=G+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(St*It,Bt*It).floor()},this.setDrawingBufferSize=function(w,G,ot){St=w,Bt=G,It=ot,e.width=Math.floor(w*ot),e.height=Math.floor(G*ot),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(y===pi){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,G,ot,st){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,G,ot,st),Lt.viewport(Q.copy(Nt).multiplyScalar(Dt()).round())},this.getScissor=function(w){return w.copy(Rt)},this.setScissor=function(w,G,ot,st){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,G,ot,st),Lt.scissor(ft.copy(Rt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){Lt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){Ht=w},this.getClearColor=function(w){return w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ot=!0){let st=0;if(w){let rt=!1;if(O!==null){let Jt=O.texture.format;rt=m.has(Jt)}if(rt){let Jt=O.texture.type,de=g.has(Jt),Z=fe.getClearColor(),ht=fe.getClearAlpha(),Zt=Z.r,re=Z.g,ve=Z.b;de?(x[0]=Zt,x[1]=re,x[2]=ve,x[3]=ht,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=Zt,_[1]=re,_[2]=ve,_[3]=ht,F.clearBufferiv(F.COLOR,0,_))}else st|=F.COLOR_BUFFER_BIT}G&&(st|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(st|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&F.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",De,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),P!==null&&P.dispose(),fe.dispose(),Yt.dispose(),xt.dispose(),ge.dispose(),ce.dispose(),L.dispose(),vt.dispose(),et.dispose(),$t.dispose(),te.dispose(),wt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Pl),Ot.removeEventListener("sessionend",Il),cs.stop()};function De(w){w.preventDefault(),Qu("WebGLRenderer: Context Lost."),A=!0}function me(){Qu("WebGLRenderer: Context Restored."),A=!1;let w=Be.autoReset,G=Xt.enabled,ot=Xt.autoUpdate,st=Xt.needsUpdate,rt=Xt.type;Ae(),Be.autoReset=w,Xt.enabled=G,Xt.autoUpdate=ot,Xt.needsUpdate=st,Xt.type=rt}function ee(w){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){let G=w.target;G.removeEventListener("dispose",Fe),wn(G)}function wn(w){vi(w),ce.remove(w)}function vi(w){let G=ce.get(w).programs;G!==void 0&&(G.forEach(function(ot){wt.releaseProgram(ot)}),(w.isShaderMaterial||w.isNodeMaterial)&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ot,st,rt,Jt){G===null&&(G=ut);let de=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Z=ne(w,G,ot,st,rt);Lt.setMaterial(st,de);let ht=ot.index,Zt=1;if(st.wireframe===!0){if(ht=et.getWireframeAttribute(ot),ht===void 0)return;Zt=2}let re=ot.drawRange,ve=ot.attributes.position,ie=re.start*Zt,Ce=(re.start+re.count)*Zt;Jt!==null&&(ie=Math.max(ie,Jt.start*Zt),Ce=Math.min(Ce,(Jt.start+Jt.count)*Zt)),ht!==null?(ie=Math.max(ie,0),Ce=Math.min(Ce,ht.count)):ve!=null&&(ie=Math.max(ie,0),Ce=Math.min(Ce,ve.count));let Ve=Ce-ie;if(Ve<0||Ve===1/0)return;$t.setup(rt,st,Z,ot,ht);let je,Ze=gt;if(ht!==null&&(je=T.get(ht),Ze=zt,Ze.setIndex(je)),rt.isMesh)st.wireframe===!0?(Lt.setLineWidth(st.wireframeLinewidth*Dt()),Ze.setMode(F.LINES)):Ze.setMode(F.TRIANGLES);else if(rt.isLine){let _n=st.linewidth;_n===void 0&&(_n=1),Lt.setLineWidth(_n*Dt()),rt.isLineSegments?Ze.setMode(F.LINES):rt.isLineLoop?Ze.setMode(F.LINE_LOOP):Ze.setMode(F.LINE_STRIP)}else rt.isPoints?Ze.setMode(F.POINTS):rt.isSprite&&Ze.setMode(F.TRIANGLES);if(rt.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ze.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let _n=rt._multiDrawStarts,oe=rt._multiDrawCounts,ln=rt._multiDrawCount,Ne=ht?T.get(ht).bytesPerElement:1,wr=ce.get(st).currentProgram.getUniforms();for(let Zn=0;Zn<ln;Zn++)wr.setValue(F,"_gl_DrawID",Zn),Ze.render(_n[Zn]/Ne,oe[Zn])}else if(rt.isInstancedMesh)Ze.renderInstances(ie,Ve,rt.count);else if(ot.isInstancedBufferGeometry){let _n=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,oe=Math.min(ot.instanceCount,_n);Ze.renderInstances(ie,Ve,oe)}else Ze.render(ie,Ve)};function Cl(w,G,ot,st){U!==null&&w.isNodeMaterial&&U.setObject(st,w),$===!0&&yt.setState(w,ot,!1),w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=oi,w.needsUpdate=!0,Mt(w,G,st),w.side=pr,w.needsUpdate=!0,Mt(w,G,st),w.side=on):Mt(w,G,st)}this.compile=function(w,G,ot=null){ot===null&&(ot=w),U!==null&&U.renderStart(w,G,ot),v=xt.get(ot),v.init(G),E.push(v),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),w!==ot&&w.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),dt=this.localClippingEnabled,$=yt.init(this.clippingPlanes,dt),$===!0&&yt.setGlobalState(this.clippingPlanes,G),U!==null&&Xt.render(v.state.shadowsArray,ot,G);let st=new Set;return w.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Jt=rt.material;if(Jt)if(Array.isArray(Jt))for(let de=0;de<Jt.length;de++){let Z=Jt[de];Cl(Z,ot,G,rt),st.add(Z)}else Cl(Jt,ot,G,rt),st.add(Jt)}),v=E.pop(),U!==null&&U.renderEnd(),st},this.compileAsync=function(w,G,ot=null){let st=this.compile(w,G,ot);return new Promise(rt=>{function Jt(){if(st.forEach(function(de){let ht=ce.get(de).currentProgram;(ht===void 0||ht.isReady())&&st.delete(de)}),st.size===0){rt(w);return}setTimeout(Jt,10)}pe.get("KHR_parallel_shader_compile")!==null?Jt():setTimeout(Jt,10)})};let so=null;function zi(w){so&&so(w)}function Pl(){cs.stop()}function Il(){cs.start()}let cs=new Rm;cs.setAnimationLoop(zi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){so=w,Ot.setAnimationLoop(w),w===null?cs.stop():cs.start()},Ot.addEventListener("sessionstart",Pl),Ot.addEventListener("sessionend",Il),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;U!==null&&U.renderStart(w,G);let ot=Ot.enabled===!0&&Ot.isPresenting===!0,st=P!==null&&(O===null||ot)&&P.begin(R,O);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(G),G=Ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,G,O),v=xt.get(w,E.length),v.init(G),v.state.textureUnits=ge.getTextureUnits(),E.push(v),X.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Pt.setFromArrayCamera(G):nt.setFromProjectionMatrix(X,ki,G.reversedDepth),dt=this.localClippingEnabled,$=yt.init(this.clippingPlanes,dt),S=Yt.get(w,M.length),S.init(),M.push(S),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let de=R.xr.getDepthSensingMesh();de!==null&&ro(de,G,-1/0,R.sortObjects)}ro(w,G,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(v.state.lightsArray),R.sortObjects===!0&&S.sort(at,Ht),Tt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Tt&&fe.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),$===!0&&yt.beginShadows();let rt=v.state.shadowsArray;if(Xt.render(rt,w,G),$===!0&&yt.endShadows(),(st&&P.hasRenderPass())===!1){let de=S.opaque,Z=S.transmissive;if(v.setupLights(),G.isArrayCamera){let ht=G.cameras;if(Z.length>0)for(let Zt=0,re=ht.length;Zt<re;Zt++){let ve=ht[Zt];D(de,Z,w,ve)}Tt&&fe.render(w);for(let Zt=0,re=ht.length;Zt<re;Zt++){let ve=ht[Zt];Ll(S,w,ve,ve.viewport)}}else Z.length>0&&D(de,Z,w,G),Tt&&fe.render(w),Ll(S,w,G)}O!==null&&V===0&&(ge.updateMultisampleRenderTarget(O),ge.updateRenderTargetMipmap(O)),st&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,G),$t.resetDefaultState(),I=-1,B=null,E.pop(),E.length>0?(v=E[E.length-1],ge.setTextureUnits(v.state.textureUnits),$===!0&&yt.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,U!==null&&U.renderEnd()};function ro(w,G,ot,st){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let de=G.isArrayCamera?Pt:nt;if(!w.frustumCulled||w.intersectsFrustum(de)){st&&tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(X);let Z=vt.update(w),ht=w.material;ht.visible&&S.push(w,Z,ht,ot,tt.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let de=G.isArrayCamera?Pt:nt;if(!w.frustumCulled||w.intersectsFrustum(de)){let Z=vt.update(w),ht=w.material;if(st&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),tt.copy(w.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),tt.copy(Z.boundingSphere.center)),tt.applyMatrix4(w.matrixWorld).applyMatrix4(X)),Array.isArray(ht)){let Zt=Z.groups;for(let re=0,ve=Zt.length;re<ve;re++){let ie=Zt[re],Ce=ht[ie.materialIndex];Ce&&Ce.visible&&S.push(w,Z,Ce,ot,tt.z,ie,G)}}else ht.visible&&S.push(w,Z,ht,ot,tt.z,null,G)}}}let Jt=w.children;for(let de=0,Z=Jt.length;de<Z;de++)ro(Jt[de],G,ot,st)}function Ll(w,G,ot,st){let{opaque:rt,transmissive:Jt,transparent:de}=w;v.setupLightsView(ot),$===!0&&yt.setGlobalState(R.clippingPlanes,ot),st&&Lt.viewport(Q.copy(st)),rt.length>0&&J(rt,G,ot),Jt.length>0&&J(Jt,G,ot),de.length>0&&J(de,G,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function D(w,G,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[st.id]===void 0){let ie=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[st.id]=new wi(1,1,{generateMipmaps:!0,type:ie?rs:pi,minFilter:Hr,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let Jt=v.state.transmissionRenderTarget[st.id],de=st.viewport||Q;Jt.setSize(de.z*R.transmissionResolutionScale,de.w*R.transmissionResolutionScale);let Z=R.getRenderTarget(),ht=R.getActiveCubeFace(),Zt=R.getActiveMipmapLevel();R.setRenderTarget(Jt),R.getClearColor(W),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&fe.render(ot);let re=R.toneMapping;R.toneMapping=Ms;let ve=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),$===!0&&yt.setGlobalState(R.clippingPlanes,st),J(w,ot,st),ge.updateMultisampleRenderTarget(Jt),ge.updateRenderTargetMipmap(Jt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ce=0,Ve=G.length;Ce<Ve;Ce++){let je=G[Ce],{object:Ze,geometry:_n,material:oe,group:ln}=je;if(oe.side===on&&Ze.layers.test(st.layers)){let Ne=oe.side;oe.side=oi,oe.needsUpdate=!0,K(Ze,ot,st,_n,oe,ln),oe.side=Ne,oe.needsUpdate=!0,ie=!0}}ie===!0&&(ge.updateMultisampleRenderTarget(Jt),ge.updateRenderTargetMipmap(Jt))}R.setRenderTarget(Z,ht,Zt),R.setClearColor(W,ct),ve!==void 0&&(st.viewport=ve),R.toneMapping=re}function J(w,G,ot){let st=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,Jt=w.length;rt<Jt;rt++){let de=w[rt],{object:Z,geometry:ht,group:Zt}=de,re=de.material;re.allowOverride===!0&&st!==null&&(re=st),Z.layers.test(ot.layers)&&K(Z,G,ot,ht,re,Zt)}}function K(w,G,ot,st,rt,Jt){U!==null&&rt.isNodeMaterial&&U.setObject(w,rt),w.onBeforeRender(R,G,ot,st,rt,Jt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),rt.onBeforeRender(R,G,ot,st,w,Jt),rt.transparent===!0&&rt.side===on&&rt.forceSinglePass===!1?(rt.side=oi,rt.needsUpdate=!0,R.renderBufferDirect(ot,G,st,rt,w,Jt),rt.side=pr,rt.needsUpdate=!0,R.renderBufferDirect(ot,G,st,rt,w,Jt),rt.side=on):R.renderBufferDirect(ot,G,st,rt,w,Jt),w.onAfterRender(R,G,ot,st,rt,Jt)}function lt(w){let G=0;for(let ot of w)ot.texture!==null&&G++;return G}function Mt(w,G,ot){G.isScene!==!0&&(G=ut);let st=ce.get(w),rt=v.state.lights,Jt=v.state.shadowsArray,de=rt.state.version,Z=wt.getParameters(w,rt.state,Jt,G,ot,v.state.lightProbeGridArray),ht=wt.getProgramCacheKey(Z),Zt=st.programs;st.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,st.fog=G.fog;let re=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;st.envMap=L.get(w.envMap||st.environment,re),st.envMapRotation=st.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",Fe),Zt=new Map,st.programs=Zt,st.programVariants=new Map);let ve=Zt.get(ht);if(ve!==void 0){if(st.currentProgram===ve&&st.lightsStateVersion===de)return kt(w,Z),ve}else Z.uniforms=wt.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,ot,Z),w.onBeforeCompile(Z,R),ve=wt.acquireProgram(Z,ht),Zt.set(ht,ve),st.uniforms=Z.uniforms;let ie=st.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=yt.uniform),kt(w,Z),st.needsLights=ze(w),st.lightsStateVersion=de,st.needsLights&&(ie.ambientLightColor.value=rt.state.ambient,ie.sunLights.value=rt.state.sun,ie.sunLightShadows.value=rt.state.sunShadow,ie.directionalLights.value=rt.state.directional,ie.directionalLightShadows.value=rt.state.directionalShadow,ie.spotLights.value=rt.state.spot,ie.spotLightShadows.value=rt.state.spotShadow,ie.rectAreaLights.value=rt.state.rectArea,ie.ltc_1.value=rt.state.rectAreaLTC1,ie.ltc_2.value=rt.state.rectAreaLTC2,ie.pointLights.value=rt.state.point,ie.pointLightShadows.value=rt.state.pointShadow,ie.hemisphereLights.value=rt.state.hemi,ie.sunShadowMatrix.value=rt.state.sunShadowMatrix,ie.sunShadowCascade.value=rt.state.sunShadowCascade,ie.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ie.spotLightMatrix.value=rt.state.spotLightMatrix,ie.spotLightMap.value=rt.state.spotLightMap,ie.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=lt(v.state.lightProbeGridArray),st.currentProgram=ve,st.uniformsList=null,ve}function it(w,G,ot,st,rt){let Jt=ce.get(w),de=Jt.currentProgram.id+","+st+","+rt,Z=Jt.programVariants.get(de);return Z===void 0?(Z=Mt(w,G,ot),Jt.programVariants.set(de,Z)):(Jt.currentProgram=Z,Jt.uniformsList=null,Jt.outputColorSpace=st,Jt.toneMapping=rt),Z}function Ct(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=za.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function kt(w,G){let ot=ce.get(w);ot.outputColorSpace=G.outputColorSpace,ot.batching=G.batching,ot.batchingColor=G.batchingColor,ot.instancing=G.instancing,ot.instancingColor=G.instancingColor,ot.instancingMorph=G.instancingMorph,ot.skinning=G.skinning,ot.morphTargets=G.morphTargets,ot.morphNormals=G.morphNormals,ot.morphColors=G.morphColors,ot.morphTargetsCount=G.morphTargetsCount,ot.numClippingPlanes=G.numClippingPlanes,ot.numIntersection=G.numClipIntersection,ot.vertexAlphas=G.vertexAlphas,ot.vertexTangents=G.vertexTangents,ot.toneMapping=G.toneMapping}function ne(w,G,ot,st,rt){G.isScene!==!0&&(G=ut),ge.resetTextureUnits();let Jt=G.fog,de=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?G.environment:null,Z=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:We.workingColorSpace,ht=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Zt=L.get(st.envMap||de,ht),re=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ve=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ie=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,Ve=!!ot.morphAttributes.color,je=Ms;st.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(je=R.toneMapping);let Ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_n=Ze!==void 0?Ze.length:0,oe=ce.get(st),ln=v.state.lights;if($===!0&&(dt===!0||w!==B)){let pn=w===B&&st.id===I;yt.setState(st,w,pn)}let Ne=!1,wr=!1;st.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==ln.state.version||rt.isBatchedMesh&&oe.batching===!1||!rt.isBatchedMesh&&oe.batching===!0||rt.isBatchedMesh&&oe.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&oe.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&oe.instancing===!1||!rt.isInstancedMesh&&oe.instancing===!0||rt.isSkinnedMesh&&oe.skinning===!1||!rt.isSkinnedMesh&&oe.skinning===!0||rt.isInstancedMesh&&oe.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&oe.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&oe.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&oe.instancingMorph===!1&&rt.morphTexture!==null||oe.envMap!==Zt||st.fog===!0&&oe.fog!==Jt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==yt.numPlanes||oe.numIntersection!==yt.numIntersection)||oe.vertexAlphas!==re||oe.vertexTangents!==ve||oe.morphTargets!==ie||oe.morphNormals!==Ce||oe.morphColors!==Ve||oe.morphTargetsCount!==_n||oe.numLightProbeGrids!==lt(v.state.lightProbeGridArray)?Ne=!0:(oe.outputColorSpace!==Z||oe.toneMapping!==je)&&(wr=!0):(Ne=!0,oe.__version=st.version);let Zn=oe.currentProgram;(Ne===!0||wr===!0)&&(Zn=wr===!0?it(st,G,rt,Z,je):Mt(st,G,rt),U&&st.isNodeMaterial&&U.onUpdateProgram(st,Zn,oe));let Dl=!1,er=!1,Tr=!1,Ke=Zn.getUniforms(),zn=oe.uniforms;if(Lt.useProgram(Zn.program)&&(Dl=!0,er=!0,Tr=!0),st.id!==I&&(I=st.id,er=!0),Dl||B!==w){Lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ke.setValue(F,"projectionMatrix",w.projectionMatrix),Ke.setValue(F,"viewMatrix",w.matrixWorldInverse);let Dn=Ke.map.cameraPosition;Dn!==void 0&&Dn.setValue(F,j.setFromMatrixPosition(w.matrixWorld)),he.logarithmicDepthBuffer&&Ke.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ke.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,er=!0,Tr=!0)}if(oe.needsLights&&(ln.state.sunShadowMap.length>0&&Ke.setValue(F,"sunShadowMap",ln.state.sunShadowMap,ge),ln.state.directionalShadowMap.length>0&&Ke.setValue(F,"directionalShadowMap",ln.state.directionalShadowMap,ge),ln.state.spotShadowMap.length>0&&Ke.setValue(F,"spotShadowMap",ln.state.spotShadowMap,ge),ln.state.pointShadowMap.length>0&&Ke.setValue(F,"pointShadowMap",ln.state.pointShadowMap,ge)),rt.isSkinnedMesh){Ke.setOptional(F,rt,"bindMatrix"),Ke.setOptional(F,rt,"bindMatrixInverse");let pn=rt.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ke.setValue(F,"boneTexture",pn.boneTexture,ge))}rt.isBatchedMesh&&(Ke.setOptional(F,rt,"batchingTexture"),Ke.setValue(F,"batchingTexture",rt._matricesTexture,ge),Ke.setOptional(F,rt,"batchingIdTexture"),Ke.setValue(F,"batchingIdTexture",rt._indirectTexture,ge),Ke.setOptional(F,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ke.setValue(F,"batchingColorTexture",rt._colorsTexture,ge));let Ki=ot.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&k.update(rt,ot,Zn),(er||oe.receiveShadow!==rt.receiveShadow)&&(oe.receiveShadow=rt.receiveShadow,Ke.setValue(F,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&G.environment!==null&&(zn.envMapIntensity.value=G.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=Xb()),er){if(Ke.setValue(F,"toneMappingExposure",R.toneMappingExposure),oe.needsLights&&le(zn,Tr),Jt&&st.fog===!0&&Wt.refreshFogUniforms(zn,Jt),Wt.refreshMaterialUniforms(zn,st,It,Bt,v.state.transmissionRenderTarget[w.id]),oe.needsLights&&oe.numLightProbeGrids>0){let pn=b,Dn=0;for(let hs of v.state.lightProbeGridArray)hs.texture!==null&&(pn.textures[Dn]=hs.texture,pn.min[Dn]=hs.boundingBox.min,pn.max[Dn]=hs.boundingBox.max,pn.resolution[Dn]=hs.resolution,pn.intensity[Dn]=hs.intensity,Dn++);for(let hs in pn)pn[hs].length=Dn;zn.probesSH.value=pn.textures,zn.probesMin.value=pn.min,zn.probesMax.value=pn.max,zn.probesResolution.value=pn.resolution,zn.probesIntensity.value=pn.intensity}za.upload(F,Ct(oe),zn,ge)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(za.upload(F,Ct(oe),zn,ge),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ke.setValue(F,"center",rt.center),Ke.setValue(F,"modelViewMatrix",rt.modelViewMatrix),Ke.setValue(F,"normalMatrix",rt.normalMatrix),Ke.setValue(F,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let pn=st.uniformsGroups;for(let Dn=0,hs=pn.length;Dn<hs;Dn++){let Ep=pn[Dn];te.update(Ep,Zn),te.bind(Ep,Zn)}}return Zn}function le(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function ze(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,G,ot){let st=ce.get(w);st.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=G,ce.get(w.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ot,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let ot=ce.get(w);ot.__webglFramebuffer=G,ot.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ot=0){O=w,q=G,V=ot;let st=null,rt=!1,Jt=!1;if(w){let Z=ce.get(w);if(Z.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(F.FRAMEBUFFER,Z.__webglFramebuffer),Q.copy(w.viewport),ft.copy(w.scissor),Y=w.scissorTest,Lt.viewport(Q),Lt.scissor(ft),Lt.setScissorTest(Y),I=-1;return}else if(Z.__webglFramebuffer===void 0)ge.setupRenderTarget(w);else if(Z.__hasExternalTextures)ge.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let re=w.depthTexture;if(Z.__boundDepthTexture!==re){if(re!==null&&ce.has(re)&&(w.width!==re.image.width||w.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(w)}}let ht=w.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Jt=!0);let Zt=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?st=Zt[G][ot]:st=Zt[G],rt=!0):w.samples>0&&ge.useMultisampledRTT(w)===!1?st=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Zt)?st=Zt[ot]:st=Zt,Q.copy(w.viewport),ft.copy(w.scissor),Y=w.scissorTest}else Q.copy(Nt).multiplyScalar(It).round(),ft.copy(Rt).multiplyScalar(It).round(),Y=Ut;if(ot!==0&&(st=N),Lt.bindFramebuffer(F.FRAMEBUFFER,st)&&Lt.drawBuffers(w,st),Lt.viewport(Q),Lt.scissor(ft),Lt.setScissorTest(Y),rt){let Z=ce.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z.__webglTexture,ot)}else if(Jt){let Z=G;for(let ht=0;ht<w.textures.length;ht++){let Zt=ce.get(w.textures[ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ht,Zt.__webglTexture,ot,Z)}}else if(w!==null&&ot!==0){let Z=ce.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Z.__webglTexture,ot)}I=-1};function Ie(w){let G=ce.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=he.textureFormatReadable(w.format),G.__typeReadable=he.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ot,st,rt,Jt,de,Z=0){if(!(w&&w.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ht=ht[de]),Array.isArray(ht)&&(ht=ht[0]),ht){let Zt=Lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,ht);try{let re=w.textures[Z],ve=re.format,ie=re.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Z);let Ce=Ie(re);if(Ce.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-st&&ot>=0&&ot<=w.height-rt&&F.readPixels(G,ot,st,rt,Vt.convert(ve),Vt.convert(ie),Jt)}finally{Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(w,G,ot,st,rt,Jt,de,Z=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ht=ht[de]),Array.isArray(ht)&&(ht=ht[0]),ht)if(G>=0&&G<=w.width-st&&ot>=0&&ot<=w.height-rt){let Zt=Lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,ht);let re=w.textures[Z],ve=re.format,ie=re.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Z);let Ce=Ie(re);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,Jt.byteLength,F.STREAM_READ),F.readPixels(G,ot,st,rt,Vt.convert(ve),Vt.convert(ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Zt);let je=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await K0(F,je,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Jt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ve),F.deleteSync(je),Jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ot=0){let st=Math.pow(2,-ot),rt=Math.floor(w.image.width*st),Jt=Math.floor(w.image.height*st),de=G!==null?G.x:0,Z=G!==null?G.y:0;ge.setTexture2D(w,0),Lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ot,0,0,de,Z,rt,Jt),Lt.unbindTexture()},this.copyTextureToTexture=function(w,G,ot=null,st=null,rt=0,Jt=0){let de,Z,ht,Zt,re,ve,ie,Ce,Ve,je=w.isCompressedTexture?w.mipmaps[Jt]:w.image;if(ot!==null)de=ot.max.x-ot.min.x,Z=ot.max.y-ot.min.y,ht=ot.isBox3?ot.max.z-ot.min.z:1,Zt=ot.min.x,re=ot.min.y,ve=ot.isBox3?ot.min.z:0;else{let Ke=Math.pow(2,-rt);de=Math.floor(w.width*Ke),Z=Math.floor(w.height*Ke),w.isDataArrayTexture?ht=je.depth:w.isData3DTexture?ht=Math.floor(je.depth*Ke):ht=1,Zt=0,re=0,ve=0}st!==null?(ie=st.x,Ce=st.y,Ve=st.z):(ie=0,Ce=0,Ve=0);let Ze=Vt.convert(G.format),_n=Vt.convert(G.type),oe;G.isData3DTexture?(ge.setTexture3D(G,0),oe=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ge.setTexture2DArray(G,0),oe=F.TEXTURE_2D_ARRAY):(ge.setTexture2D(G,0),oe=F.TEXTURE_2D),Lt.activeTexture(F.TEXTURE0),Lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),Lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Lt.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let ln=Lt.getParameter(F.UNPACK_ROW_LENGTH),Ne=Lt.getParameter(F.UNPACK_IMAGE_HEIGHT),wr=Lt.getParameter(F.UNPACK_SKIP_PIXELS),Zn=Lt.getParameter(F.UNPACK_SKIP_ROWS),Dl=Lt.getParameter(F.UNPACK_SKIP_IMAGES);Lt.pixelStorei(F.UNPACK_ROW_LENGTH,je.width),Lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,je.height),Lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),Lt.pixelStorei(F.UNPACK_SKIP_ROWS,re),Lt.pixelStorei(F.UNPACK_SKIP_IMAGES,ve);let er=w.isDataArrayTexture||w.isData3DTexture,Tr=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Ke=ce.get(w),zn=ce.get(G),Ki=ce.get(Ke.__renderTarget),pn=ce.get(zn.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ki.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Dn=0;Dn<ht;Dn++)er&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,rt,ve+Dn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.get(G).__webglTexture,Jt,Ve+Dn)),F.blitFramebuffer(Zt,re,Zt+de,re+Z,ie,Ce,ie+de,Ce+Z,F.DEPTH_BUFFER_BIT,F.NEAREST);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(rt!==0||w.isRenderTargetTexture||ce.has(w)){let Ke=ce.get(w),zn=ce.get(G);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,z),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Ki=0;Ki<ht;Ki++)er?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,rt,ve+Ki):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,rt),Tr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zn.__webglTexture,Jt,Ve+Ki):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zn.__webglTexture,Jt),rt!==0?F.blitFramebuffer(Zt,re,Zt+de,re+Z,ie,Ce,ie+de,Ce+Z,F.COLOR_BUFFER_BIT,F.NEAREST):Tr?F.copyTexSubImage3D(oe,Jt,ie,Ce,Ve+Ki,Zt,re,de,Z):F.copyTexSubImage2D(oe,Jt,ie,Ce,Zt,re,de,Z);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Tr?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(oe,Jt,ie,Ce,Ve,de,Z,ht,Ze,_n,je.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(oe,Jt,ie,Ce,Ve,je.width,je.height,ht,Ze,je.data):F.texSubImage3D(oe,Jt,ie,Ce,Ve,de,Z,ht,Ze,_n,je):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Jt,ie,Ce,de,Z,Ze,_n,je.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Jt,ie,Ce,je.width,je.height,Ze,je.data):F.texSubImage2D(F.TEXTURE_2D,Jt,ie,Ce,de,Z,Ze,_n,je);Lt.pixelStorei(F.UNPACK_ROW_LENGTH,ln),Lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ne),Lt.pixelStorei(F.UNPACK_SKIP_PIXELS,wr),Lt.pixelStorei(F.UNPACK_SKIP_ROWS,Zn),Lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Dl),Jt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(oe),Lt.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ge.setTextureCube(w,0):w.isData3DTexture?ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ge.setTexture2DArray(w,0):ge.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){q=0,V=0,O=null,Lt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var Le={left:-1100,right:3320,top:-800,bottom:2350},Oe=14,Es={base:1740,waves:[[28,230],[9,97]]},On=n=>Es.base+Es.waves.reduce((t,[e,i])=>t+Math.sin(n/i)*e,0);function Qe(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ti=6e3,Vs=({y:n})=>n>5e3,Hm=({x:n,y:t})=>({x:n,y:t+ti}),km=({x:n,y:t})=>({x:n,y:Math.min(t-ti,Le.bottom-40)}),Gm=2720,zm={reef:960,kelp:2200};var Ga=n=>n<zm.reef?"reef":n<zm.kelp?"kelp":"wreck",mi={x:2790,y:ti+2110,turn:-.22,long:560,wide:168},Vm=Array.from({length:6},(n,t)=>{let e=(t/5-.5)*(mi.long-mi.wide);return{x:mi.x+Math.cos(mi.turn)*e,y:mi.y-Math.sin(mi.turn)*e,r:mi.wide/2-(t===5?18:0)}}),xd={x:1240,y:ti+2110,r:150},Li={x:2560,y:ti+2395};var xr=[[-860,2060],[-430,2430],[-60,2070],[330,2520],[700,2150],[1010,2560],[1420,2380],[1820,2100],[2090,2540],[2420,2130],[3130,2420]].map(([n,t])=>({x:n,y:t+ti}));var yd=(()=>{let n=Qe(6601),t=[];for(let e=0;e<900&&t.length<64;e++){let i=Math.round(Le.left+90+n()*(Le.right-Le.left-180)),s=Math.round(ti+1850+n()*(Gm-1900)),r=.75+n()*.7,a=n()*6.28,o=34*r,l=(c,h)=>Math.hypot(c.x-i,c.y-s)>o+h;s-ti<On(i)+110||!l(xd,xd.r+50)||Vm.some(c=>!l(c,c.r+70))||!l(Li,110)||xr.some(c=>!l(c,80))||t.some(c=>!l(c,c.r+46))||t.push({x:i,y:s,r:o,size:r,turn:a})}return t})(),qb=[...yd,...Vm,xd];function Md(n,t){let e=t-ti;return n<Le.left+40||n>Le.right-40||e<On(n)+60||e>Gm?!1:!qb.some(i=>Math.hypot(i.x-n,i.y-t)<i.r+Oe)}var Xh=(()=>{let n=Qe(6602);return Array.from({length:13},(t,e)=>({x:e<3?-700+e*560+n()*200:1050+(e-3)*230+n()*120,y:ti+2020+n()*560,wide:60+n()*70,high:40+n()*60,beat:9e3+n()*7e3,turn:n()*6.28}))})();function Wm(n,t){let{x:e,y:i,wide:s,high:r,beat:a,turn:o}=Xh[n],l=t/a*Math.PI*2+o;return{x:e+Math.cos(l)*s,y:i+Math.sin(l*2)*r*.5}}var _d={seaturtle:{label:"R\xF9a bi\u1EC3n",icon:"\u{1F422}",region:"reef",x:120,y:2260,rx:520,ry:170,beat:96e3,high:1.5,reach:130,gift:5},octopus:{label:"B\u1EA1ch tu\u1ED9c",icon:"\u{1F419}",region:"reef",x:-560,y:2190,rx:110,ry:80,beat:52e3,high:.1,reach:115,gift:5},dolphin:{label:"C\xE1 heo",icon:"\u{1F42C}",region:"reef",x:640,y:2290,rx:860,ry:200,beat:62e3,high:1.9,reach:150,gift:6},ray:{label:"C\xE1 \u0111u\u1ED1i",icon:"\u{1FA81}",region:"kelp",x:1620,y:2350,rx:420,ry:190,beat:74e3,high:1.1,reach:130,gift:6},whale:{label:"C\xE1 voi xanh",icon:"\u{1F40B}",region:"wreck",every:27e4,lasts:82e3,from:[3700,1930],to:[500,2080],high:2.4,reach:430,gift:15}};function Xm(n,t){let{x:e,y:i,rx:s,ry:r,beat:a,every:o,lasts:l,from:c,to:h,high:u}=_d[n];if(o){let x=t%o/l;if(x>1)return null;let _=h[0]-c[0],b=h[1]-c[1],S=Math.hypot(_,b);return{x:c[0]+_*x,y:ti+c[1]+b*x+Math.sin(x*9)*26,vx:_/S,vy:b/S,high:u+Math.sin(x*12)*.3}}let f=t/a*Math.PI*2,d=f+Math.sin(f*2)*.3,p=1+Math.cos(f*2)*.6,y=-Math.sin(d)*s*p,m=Math.cos(d)*r*p,g=Math.hypot(y,m)||1;return{x:e+Math.cos(d)*s,y:ti+i+Math.sin(d)*r,vx:y/g,vy:m/g,high:u+Math.sin(f*5)*.25}}var qm=(n,t)=>Md(n,t)&&!xr.some(e=>Math.hypot(e.x-n,e.y-t)<70);var Zs=({y:n})=>n<-5e3,$h=40,Kh={from:-5250,to:-5860,left:-650,right:1550},bd={from:-6150,to:-6620,left:-560,right:1470},vd={from:-6950,to:-7430,left:-460,right:1390},Ed={from:-7800,to:-8210,left:60,right:1e3},Vn={camp:Kh,spring:bd,cave:vd,summit:Ed},Ni=[{from:Kh.to,to:bd.from,up:7.2,back:4.6,wall:[250,950],trail:[[-20,-5840],[-520,-5955],[-20,-6055],[-510,-6170]],rows:5,step:92,ledges:[[560,-6010]]},{from:bd.to,to:vd.from,up:8.2,back:5.2,wall:[-260,440],trail:[[750,-6600],[1240,-6735],[750,-6845],[1230,-6970]],rows:6,step:104,ledges:[[-90,-6740],[270,-6850]]},{from:vd.to,to:Ed.from,up:9.2,back:5.8,wall:[380,900],trail:[[-280,-7410],[230,-7560],[-280,-7690],[240,-7820]],rows:6,step:118,ledges:[[540,-7560],[770,-7690]]}],Va=[];{let n=0,t=0;for(let[e,i]of Object.values(Vn).entries()){Va.push({...i,high:n,deep:t,up:0,back:(i.from-i.to)/$h}),t+=(i.from-i.to)/$h;let s=Ni[e];if(!s)break;Va.push({...s,high:n,deep:t,slope:s}),n+=s.up,t+=s.back}}var qr=Va,ol=n=>Va.find(({to:t})=>n>=t)??Va.at(-1),Jh=(Kh.from-280)/$h,Xr=27,Wa={wide:74,half:26},Yb=31,Zb=Ni.map(({trail:n})=>n.slice(1).map((t,e)=>({from:n[e],to:t,tilt:(t[1]-n[e][1])/(t[0]-n[e][0])})));function Zm({slope:n},t,e,i=!1){let s=null;for(let r of Zb[Ni.indexOf(n)]){let a=Math.min(r.from[0],r.to[0]),o=Math.max(r.from[0],r.to[0]);if(t<a-Xr||t>o+Xr)continue;let l=r.from[1]+(Math.max(a,Math.min(o,t))-r.from[0])*r.tilt,c=Math.abs(e-l);c>Xr||s&&(i?l<s.middle:l>s.middle)&&Math.abs(s.middle-l)<Xr*2||(!s||c<s.off||Math.abs(s.middle-l)<Xr*2)&&(s={lane:r,middle:l,off:c})}return s}var $m=({slope:n},t,e)=>n.ledges.find(([i,s])=>Math.abs(t-i)<Wa.wide&&Math.abs(e-s)<Wa.half),jh=Ni.map(({from:n,to:t,wall:e,rows:i,step:s,ledges:r},a)=>{let o=Qe(5150+a),l=[],c=(n-t)/i;for(let h=0;h<i;h++)for(let u=e[0]+30+h%2*s/2;u<e[1]-20;u+=s){let f={x:Math.round(u+(o()-.5)*34),y:Math.round(n-(h+.5)*c+(o()-.5)*14),size:.8+o()*.5,turn:o()*6.28};r.some(([d,p])=>Math.abs(f.x-d)<Wa.wide&&Math.abs(f.y-p)<Wa.half)||l.push(f)}return l});function ll({x:n,y:t}){let e=ol(t);return e.slope?n>=e.wall[0]&&n<=e.wall[1]?$m(e,n,t)?"ledge":jh[Ni.indexOf(e.slope)].some(i=>Math.hypot(i.x-n,i.y-t)<Yb)?"hold":"rock":"trail":"flat"}var Sd=n=>{let t=ol(n.y);return!!t.slope&&n.x>=t.wall[0]&&n.x<=t.wall[1]},$b=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function yr(n,t){let e=ol(t),i=c=>(e.from-c)/(e.from-e.to),s=(c,h)=>({h:e.high+e.up*Math.max(0,Math.min(1,i(c))),z:Jh-e.deep-e.back*i(c)+h});if(!e.slope)return s(t,0);let r=n>=e.wall[0]&&n<=e.wall[1]?$m(e,n,t)?.[1]:Zm(e,n,t)?.middle;if(r===void 0)return s(t,0);let a=Math.max(e.to,Math.min(e.from,r)),o=$b(Math.min(e.from-a,a-e.to)/45),l=s(a,.52*o);return l.z+=(t-a)/$h*(o*.9+(1-o)*.3),l}function wd(n){let t=ol(n),e=(t.from-n)/(t.from-t.to);return{h:t.high+t.up*Math.max(0,Math.min(1,e)),z:Jh-t.deep-t.back*e}}function Jm(n,t){let e=null;for(let{from:i,to:s,high:r,deep:a,up:o,back:l}of Va){let c=t.y*l+t.z*o;if(Math.abs(c)<1e-6)continue;let h=((r-n.y)*l+(Jh-a-n.z)*o)/c;if(h<=0||e&&h>=e.t)continue;let u=l>.01?(Jh-a-n.z-t.z*h)/l:(n.y+t.y*h-r)/o;u<0||u>1||(e={t:h,y:i+(s-i)*u})}return e}var ei={x:610,y:-6405,rx:128,ry:74},Qh=({x:n,y:t})=>((n-ei.x)/ei.rx)**2+((t-ei.y)/ei.ry)**2<1;var Di={x:830,y:-5470,wall:[760,-5590,900,-5520]},Yr={x:450,y:-5285},Td={x:450,y:-5370},cl={x:330,y:-5560,r:24},Vi={x:530,y:-8040},Ys={x:800,y:-8010},Xs={x:230,y:-7900},Xa={x:930,y:-7900},Wn={x:540,y:-725};var qs={x:1010,y:-7340,r:150},tf=[{x:60,y:-5650,r:62},{x:640,y:-5700,r:56}];function Ad(n,t){if(t>Kh.from-Oe||t<Ed.to+Oe)return!1;let e=ol(t);return e.slope?n>=e.wall[0]+4&&n<=e.wall[1]-4?!0:!!Zm(e,n,t):n<e.left+Oe||n>e.right-Oe||t>Di.wall[1]-Oe&&t<Di.wall[3]+Oe&&n>Di.wall[0]-Oe&&n<Di.wall[2]+Oe?!1:!Kb.some(i=>Math.hypot(i.x-n,i.y-t)<i.r+Oe)}var ef=(n,t)=>Ad(n,t)&&ll({x:n,y:t})==="flat"&&!Qh({x:n,y:t})&&!Qm(n,t,58);var Km=(n,t)=>Math.max(0,Math.min(1,n.left-n.rate*(t-n.at)/1e3));var jm=n=>Object.keys(Vn).find((t,e)=>n>(Object.values(Vn)[e+1]?.from??-1/0));var al={goat:{label:"D\xEA n\xFAi",icon:"\u{1F410}",region:"spring",x:120,y:-6400,rx:300,ry:90,beat:68e3,gift:8,reach:85,treat:"c\xE0 r\u1ED1t, khoai lang"},leopard:{label:"B\xE1o tuy\u1EBFt",icon:"\u{1F406}",region:"cave",x:560,y:-7190,rx:300,ry:110,beat:82e3,gift:12,reach:95,treat:"c\xE1 ho\u1EB7c th\u1ECBt"}};function Rd(n,t){let{x:e,y:i,rx:s,ry:r,beat:a}=al[n],o=t/a*Math.PI*2,l=o+Math.sin(o*4)*.2,c=1+Math.cos(o*4)*.8,h=-Math.sin(l)*s,u=Math.cos(l)*r,f=Math.hypot(h,u)||1;return{x:e+Math.cos(l)*s,y:i+Math.sin(l)*r,vx:h/f,vy:u/f,speed:c<.45?0:c}}var qh=[[930,-7930],[1010,-7850],[1075,-7740],[1010,-7600],[1130,-7470],[1270,-7330],[1330,-7180],[1270,-7030],[1330,-6900],[1400,-6760],[1340,-6640],[1290,-6500],[1390,-6350],[1420,-6200],[1340,-6060],[1420,-5930],[1370,-5800],[1240,-5690],[1090,-5600],[960,-5450]],Ws=(()=>{let n=[],t=i=>qh[Math.max(0,Math.min(qh.length-1,i))];for(let i=0;i<qh.length-1;i++)for(let s=0;s<10;s++){let r=s/10,[a,o,l,c]=[t(i-1),t(i),t(i+1),t(i+2)];n.push([0,1].map(h=>.5*(2*o[h]+(l[h]-a[h])*r+(2*a[h]-5*o[h]+4*l[h]-c[h])*r*r+(3*o[h]-a[h]-3*l[h]+c[h])*r**3)))}n.push(qh.at(-1));let e=[0];for(let i=1;i<n.length;i++)e.push(e[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));return{points:n,far:e,long:e.at(-1)}})(),nf=Ws.points,Qm=(n,t,e)=>nf.some(([i,s],r)=>r%3===0&&Math.abs(s-t)<e&&Math.hypot(i-n,s-t)<e),Yh=.42,Zh={x:540,y:-430},Ym={x:440,y:350},Jb={sled:{label:"Tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F6F7}",lasts:10500},glide:{label:"D\xF9 l\u01B0\u1EE3n",icon:"\u{1FA82}",lasts:12500}};function Cd({kind:n,at:t},e){let i=Math.max(0,Math.min(1,(e-t)/Jb[n].lasts));if(n==="sled"){let o=i<.85?i*i*.55+i*.62:.924375+(1-((1-i)/.15)**2)*.0756,l=Math.min(1,o),c=l*Ws.long,h=1;for(;h<Ws.far.length-1&&Ws.far[h]<c;)h++;let[u,f]=Ws.points[h-1],[d,p]=Ws.points[h],y=Math.max(0,Math.min(1,(c-Ws.far[h-1])/(Ws.far[h]-Ws.far[h-1]))),m=Math.hypot(d-u,p-f)||1;return{x:u+(d-u)*y,y:f+(p-f)*y,vx:(d-u)/m,vy:(p-f)/m,high:0,done:i>=1}}if(i<Yh){let o=i/Yh,l=yr(Xs.x,Xs.y).h;return{x:Xs.x+Math.sin(o*3)*160,y:Xs.y+1250*o*(.35+o*.65),vx:.5*Math.cos(o*3),vy:.87,high:l+Math.sin(Math.min(1,o*5)*Math.PI/2)*1.1-o*o*2.2,free:!0,done:!1}}let s=(i-Yh)/(1-Yh),r=s*(1.25-.25*s),a=Math.sin(s*Math.PI*2)*130;return{x:Zh.x+(Ym.x-Zh.x)*r+a,y:Zh.y+(Ym.y-Zh.y)*r,vx:Math.cos(s*Math.PI*2)*.5,vy:.87,high:6.4*(1-s**2.4),done:i>=1}}var sf=(()=>{let n=Object.keys(al).flatMap(s=>Array.from({length:40},(r,a)=>Rd(s,al[s].beat*a/40))),t=Qe(8848),e=[],i=[Td,Yr,Di,Vi,Ys,Xs,Xa,qs,ei,{x:830,y:-5555}];for(let[s,{from:r,to:a,left:o,right:l}]of Object.entries(Vn))for(let c=0,h=0;h<{camp:26,spring:20,cave:15,summit:5}[s]&&c<700;c++){let u=Math.round(o+30+t()*(l-o-60)),f=Math.round(r-40-t()*(r-a-80)),d=.75+t()*.65,p=t()*6.28,y=s!=="summit"&&t()<.62,m=Math.round((y?17:26)*d);i.some(x=>Math.hypot(x.x-u,x.y-f)<m+(x.rx??x.r??78)+26)||[...tf,cl].some(x=>Math.hypot(x.x-u,x.y-f)<x.r+m+40)||Ni.some(({from:x,to:_,wall:b,trail:S})=>(Math.abs(f-x)<95||Math.abs(f-_)<95)&&(u>b[0]-30&&u<b[1]+30||S.some(([v])=>Math.abs(v-u)<95)))||Qm(u,f,m+46)||n.some(x=>Math.hypot(x.x-u,x.y-f)<m+40)||e.some(x=>Math.hypot(x.x-u,x.y-f)<x.r+m+42)||(e.push({x:u,y:f,r:m,size:d,turn:p,tree:y,terrace:s}),h++)}return e})(),Kb=[...sf,...tf,cl,{x:Vi.x,y:Vi.y-46,r:16},{x:Ys.x,y:Ys.y-40,r:14},...Array.from({length:7},(n,t)=>{let e=Math.PI*(1.06+t/6*.88);return{x:qs.x+Math.cos(e)*qs.r,y:qs.y+Math.sin(e)*qs.r*.62,r:24}})];var gi=900,xi=560,qa={left:-1100,right:2e3,top:-800,bottom:1400},li={left:348,right:350,top:680,bottom:590},jb=38,rf=28;var Xn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},eg=["squirrel","duck","rabbit","cat","corgi"],_r=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],sn={x:226,y:322,rx:101,ry:73},hn={x:-620,y:420,rx:190,ry:118},Qb=[sn,hn],cn={x:305,y:156,doorY:218};var ng=1250;var $r={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var hl=(n,t)=>Math.hypot((t.x-n.x)/n.rx,(t.y-n.y)/n.ry),Pd=n=>hl(sn,n)<=hl(hn,n)?sn:hn;function Id(n){if(!ig(n)){let s=Pd(n),r=s===hn?.68:.42;return{x:s.x+(n.x-s.x)*r,y:s.y+(n.y-s.y)*r}}let{x:t,y:e}=n,i=Math.hypot(t-Je.x,e-Je.y)||1;return n.ride==="boat"?{x:t+(n.facing||1)*78,y:e+34,sea:!0}:Ld(n)?e>Sn.bottom-60?{x:t,y:e+95,sea:!0}:{x:Sn.x+(t<Sn.x?-115:115),y:e+12,sea:!0}:i<=Je.r?{x:Je.x+(t-Je.x)/i*(Je.r+65),y:Je.y+(e-Je.y)/i*(Je.r+65),sea:!0}:{x:t,y:On(t)+68,sea:!0}}var ig=n=>n.y>1600&&(n.ride==="boat"||!Ui(n)&&(Ld(n)?n.y>On(n.x)+20:n.y<On(n.x)&&On(n.x)-n.y<95||Math.hypot(n.x-Je.x,n.y-Je.y)>Je.r-60&&Math.hypot(n.x-Je.x,n.y-Je.y)<=Je.r));function sg(n){return hl(sn,n)<=1.57||hl(hn,n)<=1.36||ig(n)}var tv=(n,t,[e,i],[s,r])=>{let a=s-e,o=r-i,l=Math.min(1,Math.max(0,((n-e)*a+(t-i)*o)/(a*a+o*o)));return Math.sqrt((n-e-a*l)**2+(t-i-o*l)**2)},ev=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[520,-460],[505,-600],[540,-700]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],nv=n=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,i],s)=>{let[r,a]=t[s];return[[r*.75+e*.25,a*.75+i*.25],[r*.25+e*.75,a*.25+i*.75]]}),t.at(-1)],n),iv=ev.map(nv),sv=iv.map(n=>({steps:n.slice(1).map((t,e)=>[n[e],t]),left:Math.min(...n.map(([t])=>t)),right:Math.max(...n.map(([t])=>t)),top:Math.min(...n.map(([,t])=>t)),bottom:Math.max(...n.map(([,t])=>t))}));function Mr(n,t,e=1/0){let i=e;for(let{steps:s,left:r,right:a,top:o,bottom:l}of sv)if(!(Math.max(r-n,n-a,o-t,t-l)>=i))for(let[c,h]of s)i=Math.min(i,tv(n,t,c,h));return i}var Tn=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([n,t])=>({x:n,y:t})),$s={x:1004,y:880,left:920,right:1088,top:655,bottom:1105},cf=(n,t)=>t<9?{x:Tn[n].x+(t%3-1)*62,y:Tn[n].y-31+Math.floor(t/3)*62}:{x:$s.x+(t-9.5)*100,y:$s.y+(n-2.5)*76},Ss={x:860,y:1230},Zr=1430,Je={x:1240,y:2110,r:120},Sn={x:640,half:30,top:1640,bottom:1905},Ld=({x:n,y:t})=>Math.abs(n-Sn.x)<Sn.half&&t>Sn.top&&t<Sn.bottom;function Ui(n){return n.y>Es.base-40&&!Vs(n)&&n.y>On(n.x)&&!Ld(n)&&Math.hypot(n.x-Je.x,n.y-Je.y)>Je.r}var Wi={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var rg=Object.values(Wi).flatMap(({yard:n})=>n?[n]:[]),as={x:2680,y:1200,rx:500,ry:158,half:46};function br(n){let t=1+Math.sin(n*3)*.045,e=1+Math.cos(n*4)*.07;return{x:as.x+Math.sin(n)*as.rx*t,y:as.y-Math.cos(n)*as.ry*e}}var tg=Array.from({length:160},(n,t)=>({turn:t/160*Math.PI*2,...br(t/160*Math.PI*2)}));function Dd({x:n,y:t}){let e=tg[0],i=1/0;for(let s of tg){let r=Math.hypot(s.x-n,s.y-t);r<i&&(i=r,e=s)}return{turn:e.turn,off:i}}var rv=(n,t)=>Math.hypot((n-as.x)/(as.rx+90),(t-as.y)/(as.ry+80))<1,ci={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"},reef:{label:"R\u1EA1n san h\xF4",icon:"\u{1FAB8}",x:260,y:8180,color:"#5fc8d8",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},kelp:{label:"R\u1EEBng t\u1EA3o b\u1EB9",icon:"\u{1F33F}",x:1590,y:8260,color:"#3f9f8f",zone:"deep",way:"L\u1EB7n \u1EDF B\xE3i bi\u1EC3n"},wreck:{label:"X\xE1c t\xE0u \u0111\u1EAFm",icon:"\u2693",x:2740,y:8260,color:"#33658f",zone:"deep",way:"L\u1EB7n xa v\u1EC1 ph\xEDa \u0111\xF4ng"},camp:{label:"Tr\u1EA1i ch\xE2n n\xFAi",icon:"\u{1F3D5}\uFE0F",x:450,y:-5420,color:"#9fc58a",zone:"peak",way:"C\u1ED5ng n\xFAi sau R\u1EEBng Th\xF4ng"},spring:{label:"Su\u1ED1i n\u01B0\u1EDBc n\xF3ng",icon:"\u2668\uFE0F",x:560,y:-6520,color:"#c9dcd2",zone:"peak",way:"Leo t\u1EEB Tr\u1EA1i ch\xE2n n\xFAi"},cave:{label:"Hang pha l\xEA",icon:"\u{1F4A0}",x:880,y:-7180,color:"#d5e2f3",zone:"peak",way:"T\u1EA7ng ba c\u1EE7a ng\u1ECDn n\xFAi"},summit:{label:"\u0110\u1EC9nh n\xFAi",icon:"\u{1F3D4}\uFE0F",x:530,y:-7960,color:"#f2f8ff",zone:"peak",way:"Tr\xEAn c\xF9ng ng\u1ECDn n\xFAi"}},hf=n=>Vs(n)?"deep":Zs(n)?"peak":"land";function ws({x:n,y:t}){return Vs({y:t})?Ga(n):Zs({y:t})?jm(t):n>-40&&n<gi+40&&t>-40&&t<xi+40?"village":t>Zr?"beach":n>2040?"park":n<0?t>700?"mushroom":"maple":n>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var av=[Wn.x-66,Wn.x+66],ov=(n,t)=>av.some(e=>Math.hypot(n-e,t-Wn.y)<15+Oe),Bn={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var ag=(n,t,e)=>n>Bn.wall[0]-e&&n<Bn.wall[2]+e&&t>Bn.wall[1]-e&&t<Bn.wall[3]+e,ff=(()=>{let n=Qe(77),t=[];for(let i=qa.top+40;i<qa.bottom-20;i+=86)for(let s=qa.left+40;s<qa.right-20;s+=90){let r=Math.round(s+(n()-.5)*52),a=Math.round(i+(n()-.5)*50),o=n(),l=.85+n()*.4,c=n()*6.28,h=ws({x:r,y:a}),{tree:u}=ci[h];r>-70&&r<gi+70&&a>-70&&a<xi+70||h==="farm"&&(a<1150||o>.4)||o>(h==="savanna"?.42:.8)||Mr(r,a)<52||Math.hypot(r-Wn.x,a-Wn.y)<115||hl(hn,{x:r,y:a})<1.3||Math.abs(r-Ss.x)<190&&a>Ss.y-110||ag(r,a,50)||r>$s.left-20&&r<$s.right+20&&a>$s.top-20&&a<$s.bottom+20||Object.values(ci).some(f=>f.r&&Math.hypot(r-f.x,a-f.y)<f.r+20)||t.push({x:r,y:a,size:l,turn:c,kind:u??"leafy"})}let e=Qe(78);for(let i=Le.top+40;i<Zr-20;i+=88)for(let s=qa.right+20;s<Le.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),a=Math.round(i+(e()-.5)*46),o=e(),l=.8+e()*.35,c=e()*6.28,h=a<-330||r>3270||r<2110;o>(h?.7:.3)||Mr(r,a,60)<52||rv(r,a)||a>Zr-40||rg.some(([u,f,d,p])=>r>u-46&&r<d+46&&a>f-46&&a<p+70)||t.push({x:r,y:a,size:l,turn:c,kind:"leafy"})}for(let i=Le.left+60;i<Le.right-60;i+=135){let s=Math.round(i+(e()-.5)*90),r=Math.round(1475+e()*150),a=.85+e()*.35,o=e()*6.28;e()>.72||Mr(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:a,turn:o,kind:"palm"})}return t})(),lf=80,of=new Map,lv=13;for(let n of ff){let t=Math.floor(n.x/lf)+","+Math.floor(n.y/lf);of.has(t)||of.set(t,[]),of.get(t).push(n)}function cv(n,t){let e=lv+Oe,i=Math.floor(n/lf),s=Math.floor(t/lf);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)for(let o of of.get(i+r+","+(s+a))??[])if(Math.hypot(n-o.x,t-o.y)<e)return!0;return!1}var af=(n,t)=>Math.abs(n-t)<jb-Oe/2;function hv(n,t){let e=rf,i=gi-rf,s=rf,r=xi-rf;return n<e-Oe||n>i+Oe||t<s-Oe||t>r+Oe?!1:Math.abs(n-e)<Oe?!af(t,li.left):Math.abs(n-i)<Oe?!af(t,li.right):Math.abs(t-s)<Oe?!af(n,li.top):Math.abs(t-r)<Oe?!af(n,li.bottom):!1}function uf(n,t){if(Vs({y:t}))return Md(n,t);if(Zs({y:t}))return Ad(n,t);if(n<Le.left+Oe||n>Le.right-Oe||t<Le.top+Oe||t>Le.bottom-Oe||hv(n,t))return!1;if(n>qa.right){for(let[e,i,s,r]of rg)if(n>e-Oe&&n<s+Oe&&t>i-Oe&&t<r+Oe)return!1}for(let e of Qb)if(((n-e.x)/(e.rx+Oe))**2+((t-e.y)/(e.ry+Oe))**2<1)return!1;return n<0||n>gi||t<0||t>xi?!cv(n,t)&&!ov(n,t)&&!(Math.abs(n-Ss.x)<66+Oe&&Math.abs(t-Ss.y)<46+Oe)&&!ag(n,t,Oe):Math.abs(n-cn.x)<55+Oe&&t>cn.y-55-Oe&&t<cn.y+36+Oe||_r.some(([e,i])=>Math.hypot(n-e,t-i)<24+Oe)?!1:!Object.values(Xn).some(e=>Math.hypot(n-e.x,t-e.y)<43+Oe)}var og={swim:.62,bike:1.8,boat:1.45,dive:.8};var yi={x:174,y:444};var df=[null,"#ff8fb3","#6fb7f2","#8fd06a","#ffd25e","#b99af2","#ff9d6b"];var Ya={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:"toss"},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:"toss"},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:"toss"},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:"toss"},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:"toss"},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:"toss"},divehelm:{slot:"hat",label:"M\u0169 l\u1EB7n \u0111\u1ED3ng",icon:"\u{1FA96}",price:45,hint:"L\u1EB7n s\xE2u kh\xF4ng b\u1ECB \xE9p n\u01B0\u1EDBc"},climbhelm:{slot:"hat",label:"M\u0169 leo n\xFAi",icon:"\u26D1\uFE0F",price:18},glowcap:{slot:"hat",label:"M\u0169 n\u1EA5m ph\xE1t s\xE1ng",icon:"\u{1F344}",price:26},ricecooker:{slot:"hat",label:"N\u1ED3i c\u01A1m \u0111i\u1EC7n",icon:"\u{1F35A}",price:17},turban:{slot:"hat",label:"Kh\u0103n \u0111\xF3ng",icon:"\u{1F38E}",price:15},santa:{slot:"hat",label:"M\u0169 \xF4ng gi\xE0 Noel",icon:"\u{1F385}",price:12},headset:{slot:"hat",label:"Tai nghe tai m\xE8o",icon:"\u{1F3A7}",price:21},captain:{slot:"hat",label:"M\u0169 thuy\u1EC1n tr\u01B0\u1EDFng",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:60,prize:"chest"},summitcap:{slot:"hat",label:"M\u0169 chinh ph\u1EE5c \u0111\u1EC9nh",icon:"\u{1F3D4}\uFE0F",price:60,prize:"summit"},explorer:{slot:"hat",label:"M\u0169 nh\xE0 th\xE1m hi\u1EC3m",icon:"\u{1F9ED}",price:60,prize:"notebook"},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},swim:{slot:"eyes",label:"K\xEDnh b\u01A1i",icon:"\u{1F97D}",price:8},ski:{slot:"eyes",label:"K\xEDnh tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F3BF}",price:14},starry:{slot:"eyes",label:"K\xEDnh ng\xF4i sao",icon:"\u{1F929}",price:11},heromask:{slot:"eyes",label:"M\u1EB7t n\u1EA1 si\xEAu anh h\xF9ng",icon:"\u{1F3AD}",price:13},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},aodai:{slot:"top",label:"\xC1o d\xE0i",icon:"\u{1F3EE}",color:"#e2473f",price:24},puffer:{slot:"top",label:"\xC1o phao b\xE9o",icon:"\u{1F9E5}",color:"#ff8a5c",price:20},wool:{slot:"top",label:"\xC1o len",icon:"\u{1F9F6}",color:"#5f9f86",price:13},super:{slot:"top",label:"\xC1o si\xEAu anh h\xF9ng",icon:"\u{1F9B8}\u200D\u2642\uFE0F",color:"#3f78d8",price:18},raincoat:{slot:"top",label:"\xC1o m\u01B0a",icon:"\u2614",color:"#ffd23e",price:16},hoodie:{slot:"top",label:"\xC1o hoodie",icon:"\u{1F9E2}",color:"#a58be0",price:15},aloha:{slot:"top",label:"\xC1o hoa \u0111i bi\u1EC3n",icon:"\u{1F33A}",color:"#3fb8b0",price:12},tux:{slot:"top",label:"\xC1o vest th\u1EAFt n\u01A1",icon:"\u{1F935}",color:"#3b3a4a",price:25},wetsuit:{slot:"top",label:"\xC1o l\u1EB7n",icon:"\u{1F30A}",color:"#3a4456",price:16},plaid:{slot:"top",label:"\xC1o k\u1EBB ca r\xF4",icon:"\u{1F9D1}\u200D\u{1F33E}",color:"#e2574c",price:11},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},skirt:{slot:"pants",label:"Ch\xE2n v\xE1y x\xF2e",icon:"\u{1F457}",color:"#ff8fb3",price:14},dungarees:{slot:"pants",label:"Qu\u1EA7n y\u1EBFm",icon:"\u{1F468}\u200D\u{1F33E}",color:"#5f8fc4",price:15},mermaid:{slot:"pants",label:"\u0110u\xF4i ti\xEAn c\xE1",icon:"\u{1F9DC}\u200D\u2640\uFE0F",color:"#3fb8c8",price:38},tutu:{slot:"pants",label:"V\xE1y m\xFAa ba l\xEA",icon:"\u{1FA70}",color:"#ffb3d1",price:19},jogger:{slot:"pants",label:"Qu\u1EA7n th\u1EC3 thao",icon:"\u{1F3C3}",color:"#4b5a78",price:9},silk:{slot:"pants",label:"Qu\u1EA7n l\u1EE5a",icon:"\u{1F38B}",color:"#fffaf0",price:10},wetpants:{slot:"pants",label:"Qu\u1EA7n l\u1EB7n",icon:"\u{1F40B}",color:"#3a4456",price:12},snowpants:{slot:"pants",label:"Qu\u1EA7n tuy\u1EBFt",icon:"\u26F7\uFE0F",color:"#5b7fd0",price:14},grip:{slot:"shoes",label:"Gi\xE0y b\xE1m \u0111\xE1",icon:"\u{1F97E}",color:"#ff7a3a",price:20,hint:"Leo v\xE1ch \u0111\u1EE1 m\u1ECFi"},flippers:{slot:"shoes",label:"Ch\xE2n v\u1ECBt",icon:"\u{1F438}",color:"#3f9bdc",price:18,hint:"B\u01A1i v\xE0 l\u1EB7n nhanh h\u01A1n"},beeslip:{slot:"shoes",label:"D\xE9p ong b\xF4ng",icon:"\u{1F41D}",color:"#ffd04a",price:11},glowshoe:{slot:"shoes",label:"Gi\xE0y ph\xE1t s\xE1ng",icon:"\u{1F45F}",color:"#7ff0ff",price:22},boots:{slot:"shoes",label:"\u1EE6ng \u0111i m\u01B0a",icon:"\u{1F462}",color:"#ffce3a",price:9},clogs:{slot:"shoes",label:"Gu\u1ED1c m\u1ED9c",icon:"\u{1FA74}",color:"#c98f5e",price:8},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18},tank:{slot:"back",label:"B\xECnh d\u01B0\u1EE1ng kh\xED",icon:"\u{1F93F}",price:40,hint:"L\u1EB7n \u0111\u01B0\u1EE3c 2 ph\xFAt"},climbbag:{slot:"back",label:"Ba l\xF4 leo n\xFAi",icon:"\u{1F392}",price:21},sharkfin:{slot:"back",label:"V\xE2y c\xE1 m\u1EADp",icon:"\u{1F988}",price:17},guitar:{slot:"back",label:"\u0110\xE0n ghi ta",icon:"\u{1F3B8}",price:23},crab:{slot:"friend",label:"Cua con",icon:"\u{1F980}",price:28},penguin:{slot:"friend",label:"C\xE1nh c\u1EE5t con",icon:"\u{1F427}",price:45},firefly:{slot:"friend",label:"\u0110om \u0111\xF3m",icon:"\u2728",price:34},starfriend:{slot:"friend",label:"Sao bi\u1EC3n con",icon:"\u{1F31F}",price:26},chick:{slot:"friend",label:"G\xE0 con",icon:"\u{1F424}",price:22}};var lg={x:Sn.x+170,y:Sn.bottom+90},uv={x:330,y:On(330)+62},dv={farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F331}",doing:"tr\u1ED3ng c\xE2y",acts:["pour","dig","pour"],wear:{hat:"straw"}},pond:{label:"b\u1EDD h\u1ED3",icon:"\u{1F3A3}",doing:"c\xE2u c\xE1",at:{x:345,y:388},near:20,far:150,acts:["fish"],ok:sg,look:Pd,wear:{hat:"cone"}},village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F98B}",doing:"\u0111u\u1ED5i b\u01B0\u1EDBm",at:{x:560,y:330},near:50,far:170,acts:["cheer","wave","reach"],wear:{hat:"propeller"}},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F330}",doing:"nh\u1EB7t qu\u1EA3 th\xF4ng",near:60,far:180,acts:["dig","reach"],wear:{hat:"explorer"}},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38D}",doing:"t\xECm m\u0103ng",near:60,far:180,acts:["dig","cheer"],wear:{hat:"cone"}},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",doing:"h\xE1i n\u1EA5m",near:60,far:170,acts:["dig","reach"],wear:{hat:"glowcap"}},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",doing:"tung l\xE1 phong",near:60,far:180,acts:["cheer","dig"],wear:{hat:"beret"}},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",doing:"ch\u01A1i v\u1EDBi voi",near:80,far:240,acts:["wave","cheer","think"],wear:{hat:"explorer"}},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",doing:"xem v\xF2ng quay",near:40,far:150,acts:["cheer","wave","think"],wear:{hat:"party"}},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",doing:"ngh\u1ECBch c\xE1t",at:{x:860,y:1560},near:40,far:150,acts:["dig","cheer","dig"],ok:({x:n,y:t})=>!Ui({x:n,y:t+16}),wear:{hat:"straw"}},sea:{label:"bi\u1EC3n",icon:"\u{1F3CA}",doing:"t\u1EAFm bi\u1EC3n",at:uv,near:40,far:170,acts:["swim"],ok:({x:n,y:t})=>Ui({x:n,y:t-16}),wear:{back:"duckring"}},reef:{label:"R\u1EA1n san h\xF4",icon:"\u{1F93F}",doing:"l\u1EB7n ng\u1EAFm c\xE1",near:60,far:260,acts:["dive"],wear:{hat:"divehelm",back:"tank"}},summit:{label:"\u0110\u1EC9nh n\xFAi",icon:"\u26C4",doing:"ngh\u1ECBch tuy\u1EBFt",near:50,far:200,acts:["dig","cheer","dig"],ok:n=>ll(n)==="flat",wear:{top:"puffer"}}},cT=Object.keys(dv);var hT={deep:{inside:Hm(lg),outside:lg},peak:{inside:Td,outside:{x:Wn.x,y:Wn.y+48}}};var cg={hug:{label:"\xD4m h\xF4n",icon:"\u{1F917}",lasts:2900,busy:2700},spank:{label:"\u0110\xE1nh m\xF4ng",icon:"\u270B",lasts:2500,busy:1250,hits:[330,760]},kick:{label:"\u0110\xE1",icon:"\u{1F9B6}",lasts:4600,busy:850,hits:[280]}};var Nd;function hg(n="/models.bin"){return Nd??=fetch(n).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(pv).catch(t=>{throw Nd=void 0,t}),Nd}function pv(n){let t=new DataView(n).getUint32(4,!0),{unit:e,meshes:i,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),r=Math.ceil((8+t)/4)*4,a={};for(let o of i){let l=new He,c=new Int16Array(n,r+o.p,o.v*3);if(l.setAttribute("position",new $e(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new $e(new Int8Array(n,r+o.n,o.v*3),3,!0)),l.setIndex(new $e(new Uint16Array(n,r+o.x,o.i),1)),o.j!==void 0&&(l.setAttribute("skinIndex",new $e(new Uint8Array(n,r+o.j,o.v*4),4)),l.setAttribute("skinWeight",new $e(new Uint8Array(n,r+o.w,o.v*4),4,!0))),o.c!==void 0){let h=new Uint8Array(n,r+o.c,o.v*3);l.setAttribute("color",new $e(Float32Array.from(h,u=>u<10?u/255/12.92:((u/255+.055)/1.055)**2.4),3))}a[o.name]=l}return{...s,geometry:a}}var Jr;function mv(){if(Jr)return Jr;let n=64,t=new Uint8Array(n*4),e=(i,s,r)=>{let a=Math.min(1,Math.max(0,(r-i)/(s-i)));return a*a*(3-2*a)};for(let i=0;i<n;i++){let s=i/(n-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),i*4,i*4+4)}return Jr=new is(t,n,1),Jr.minFilter=Jr.magFilter=Pn,Jr.needsUpdate=!0,Jr}var ul=n=>Number(n).toFixed(4),Fd=n=>"vec3("+n.map(ul).join(",")+")",Od=n=>Fd(new Gt(n).toArray());function jt({color:n="#ffffff",vertexColors:t=!1,paint:e="",rim:i=.22,sway:s=0,key:r="",...a}={}){let o=new hr({color:n,vertexColors:t,gradientMap:mv(),...a});return o.onBeforeCompile=l=>{l.uniforms.uTime=ni,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${ul(s)};
        transformed.z += cos(bend * .8) * lift * ${ul(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${ul(i)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>[e,i,s,r].join("|"),o}var gv=new Gt,pf={},fl={};function mf(n,t){return!df[t]||(n.getHSL(fl,an),fl.s<.22||fl.l>.93)?n:(gv.set(df[t]).getHSL(pf,an),n.setHSL(pf.h,Math.min(1,fl.s*.35+pf.s*.65),fl.l*.6+pf.l*.4,an))}var fg=(n,t)=>"#"+mf(new Gt(n),t).getHexString(),ni={value:0},Ud=new WeakMap;function hi(n){if(!Ud.has(n)){let t=n.clone();t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,Ud.set(n,t)}return Ud.get(n)}var qn={repeated:new Ur,boned:new Ur};function ug(n){return`diffuseColor.rgb = ${Od(n.coat)};`+n.paint.map(([t,e,i,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Od(i)}, blob(${r?"p":"m"}, ${Fd(t)}, ${Fd(e)}, ${ul(s)}));`).join(`
`)}var Te=(n,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${Od(n)}, ${t});`,dg={vest:Te("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Te("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+Te("#4f8f45","smoothstep(.1,.5,s)")+Te("#ff7d7a","smoothstep(.5,.485,p.y)")+Te("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:Te("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+Te("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+Te("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:Te("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+Te("#3f6fb5","smoothstep(.76,.78,p.y)")+Te("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:Te("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+Te("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+Te("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:Te("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+Te("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+Te("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+Te("#e9fbff","smoothstep(.12,.07,wave)")+Te("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+Te("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+Te("#6b4226","smoothstep(.36,.31,d)")+Te("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);",aodai:Te("#ffd35e","smoothstep(.02,.012,abs(p.y-.84))")+"vec2 q = vec2(atan(p.x, p.z) * 2.6, p.y * 6.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float turn = atan(g.y, g.x);"+Te("#ffd98a","smoothstep(.02,-.02,length(g) - .2 - sin(turn * 5.) * .05)")+Te("#e2473f","smoothstep(.09,.07,length(g))"),puffer:Te("#ffffff","smoothstep(.45,.5,abs(fract(p.y * 7.7) - .5)) * .35"),wool:"float knit = sin(atan(p.x, p.z) * 26. + step(.5, fract(p.y * 14.)) * 3.14) * sin(p.y * 88.);"+Te("#ffffff","smoothstep(.1,.9,knit) * .3")+Te("#fff6e8","smoothstep(.055,.045,abs(p.y - .7 + abs(fract(atan(p.x, p.z) * 2.5) - .5) * .09))")+Te("#fff6e8","smoothstep(.46,.44,p.y)"),super:Te("#ffd94a","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .13) * step(0., p.z)")+Te("#e8433f","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .075) * step(0., p.z)")+Te("#e8433f","smoothstep(.79,.8,p.y)"),raincoat:Te("#fff3a8","smoothstep(.025,.018,abs(p.x)) * step(0., p.z)"),hoodie:Te("#ffffff","smoothstep(.46,.45,p.y) * .4"),aloha:"vec2 q = vec2(atan(p.x, p.z) * 2.4, p.y * 6.5); vec2 c = floor(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float petal = length(g) - .24 - cos(atan(g.y, g.x) * 5.) * .09;"+Te("#fff6e8","smoothstep(.03,-.03,petal)")+Te("#ff8fae","smoothstep(.03,-.03,petal) * step(.5, fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5))")+Te("#ffd35e","smoothstep(.1,.07,length(g))"),tux:Te("#ffffff","smoothstep(.02,-.02,abs(p.x) - (p.y - .5) * .42) * step(0., p.z)")+Te("#33303a","smoothstep(.022,.014,length(vec2(p.x, fract(p.y * 9.) / 9. - .055))) * step(0., p.z)"),wetsuit:Te("#5fd0f0","smoothstep(.02,.012,abs(abs(p.x) - .17)) * step(0., p.z)")+Te("#5fd0f0","smoothstep(.74,.75,p.y)"),plaid:"float across = atan(p.x, p.z) * 3.2;"+Te("#fff3e4","smoothstep(.2,.17,abs(fract(across) - .5)) * .55")+Te("#fff3e4","smoothstep(.2,.17,abs(fract(p.y * 6.5) - .5)) * .55")+Te("#5b2a2a","smoothstep(.05,.03,abs(fract(across) - .5))")+Te("#5b2a2a","smoothstep(.05,.03,abs(fract(p.y * 6.5) - .5))"),dungarees:Te("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))"),jogger:Te("#ffffff","smoothstep(.05,.04,abs(p.z)) * smoothstep(.16,.18,m.x)")+Te("#ffffff","smoothstep(.43,.44,p.y) * .6"),silk:Te("#ffd98a","smoothstep(.23,.215,p.y)"),wetpants:Te("#5fd0f0","smoothstep(.03,.02,abs(p.z)) * smoothstep(.16,.18,m.x)")+Te("#ffc93c","smoothstep(.41,.42,p.y)"),snowpants:Te("#ffffff","smoothstep(.44,.49,abs(fract(p.y * 8.) - .5)) * .45")+Te("#ff9d5c","smoothstep(.02,.01,abs(p.x - .22)) * step(0., p.z)")};var Se=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ue(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),Mi=(n,t,e,i=0,s=0,r=0,a=16)=>new Qt(n,t,e,a).translate(i,s,r),pg=(n,t,e,i=0,s=0,r=0,a=20)=>new Qt(n,t,e,a,1,!0).translate(i,s,r),Xi=(n,t,e=0,i=0,s=0,r=14)=>new _e(n,t,r).translate(e,i,s),$a=(n,t,e=0,i=0,s=0,r=20)=>new Kt(n,t,6,r).rotateX(Math.PI/2).translate(e,i,s),gn=(n,t,e,i=0,s=0,r=0)=>new xn(n,t,e).translate(i,s,r),gf=(n,t=1,e=0)=>new ue(n,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,t,1).translate(0,e,0),yf=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),yn=n=>[1,-1].flatMap(n),Kr=(n,t=.03)=>{let e=new Gn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ci(e,{depth:t,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:8}).translate(0,0,-t/2)},dl=(n,t=.06)=>Kr(Array.from({length:11},(e,i)=>{let s=i/10*Math.PI*2,r=n*(i%2?.46:1);return[Math.sin(s)*r,Math.cos(s)*r]}),t),xv=(n,t=1.32)=>yn(e=>[[new Rn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]]),mg=(n,t=1.3,e=.035)=>[new Kt(.585,e,6,34).rotateX(Math.PI/2).scale(1.06,1.4,1).translate(0,t,.02),n],gg={divehelm:{at:[0,1.36,.03],pieces:()=>[[new Kt(.6,.06,6,22).rotateX(Math.PI/2).translate(0,-.42,0),"#d99a3c"],[new ue(.72,18,7,0,Math.PI*2,0,1.05).translate(0,.02,-.02),"#e8ad4b"],[new ue(.715,14,8,2.75,3.93,.9,1.35).translate(0,.02,-.02),"#d99a3c"],[new Kt(.4,.055,6,22).scale(1.22,.92,1).translate(0,-.08,.55),"#f4c566"],...yf(8,n=>[Se(.035,Math.cos(n)*.49,-.08+Math.sin(n)*.37,.59,1,1,.6,5),"#b57a2c"]),[Mi(.09,.12,.14,0,.75,0,12),"#c98a34"],...yn(n=>[[new Kt(.14,.035,6,16).rotateY(Math.PI/2).translate(n*.7,-.02,0),"#f4c566"]])]},climbhelm:{at:[0,1.62,.01],turn:[-.12,0,0],pieces:()=>[[gf(.53,.78),"#ff7a3a"],[$a(.53,.035,0,0,0,28),"#d95a24"],...[-.2,0,.2].map(n=>[new Kt(.42-Math.abs(n)*.3,.028,5,16,2.4).rotateY(Math.PI/2).rotateX(-.37).translate(n,.02,0),"#ffb07a"]),[gn(.2,.13,.1,0,.16,.5),"#5b606e"],[Se(.07,0,.16,.57,1,1,.6,10),"#fff6b8"]]},glowcap:{at:[0,1.7,.02],turn:[-.08,0,.06],glow:!0,pieces:()=>[[Mi(.15,.19,.22,0,.08,0,12),"#fff4dc"],[new ue(.5,18,9,0,Math.PI*2,0,1.65).scale(1,.78,1).translate(0,.17,0),"#2fa9cf"],...[[.2,.5,.2,.08],[-.24,.44,.16,.07],[.02,.42,.4,.075],[.33,.3,.24,.055],[-.1,.54,-.1,.08],[-.36,.3,-.12,.06],[.3,.36,-.2,.06]].map(([n,t,e,i])=>[Se(i,n,t,e,1,.7,1,8),"#e9ffff"])]},ricecooker:{at:[0,1.68,.02],turn:[-.08,0,.05],pieces:()=>[[Mi(.4,.37,.34,0,.16,0,22),"#fff6f0"],[$a(.4,.03,0,.33,0),"#ff9db5"],[gf(.39,.45,.33),"#ffd9e2"],[gn(.17,.05,.1,0,.52,0),"#ff7f9d"],[gn(.2,.13,.03,0,.14,.385),"#5b606e"],[Se(.028,-.05,.14,.405,1,1,.5,6),"#ff5d4d"],[Se(.028,.05,.14,.405,1,1,.5,6),"#8fe07a"],...yn(n=>[[gn(.09,.05,.14,n*.42,.2,0),"#ff9db5"]])],moving:[{at:[.18,.52,-.12],pieces:()=>[[Se(.07,0,0,0,1,1,1,7),"#ffffff"],[Se(.05,.05,.1,0,1,1,1,7),"#ffffff"]],move:(n,t)=>{let e=t*.8%1;n.position.y=.5+e*.45,n.scale.setScalar(Math.sin(e*Math.PI)+.01)}}]},turban:{at:[0,1.66,.02],turn:[-.16,0,0],pieces:()=>[0,1,2,3].map(n=>[new Kt(.44-n*.018,.058,6,22).rotateX(Math.PI/2+(n%2?.05:-.05)).translate(0,n*.062,-.01),n%2?"#c93a34":"#e2473f"]).concat([[Kr([[-.1,0],[0,.1],[.1,0],[0,-.08]],.04).translate(0,.14,.47),"#ffd35e"]])},santa:{at:[0,1.7,.02],turn:[-.12,0,.06],pieces:()=>[[new Kt(.4,.085,6,22).rotateX(Math.PI/2),"#ffffff"],[Xi(.39,.4,0,.2,0,18),"#e8433f"],[Xi(.22,.42,0,0,0,14).rotateZ(-.7).translate(.14,.42,0),"#e8433f"],[Se(.1,.34,.47,0),"#ffffff"]]},headset:{at:[0,1.36,0],pieces:()=>[[new Kt(.62,.05,6,22,Math.PI),"#6c5bd0"],...yn(n=>[[new Qt(.17,.17,.12,16).rotateZ(Math.PI/2).translate(n*.64,0,0),"#8a7ae8"],[new Kt(.13,.04,6,16).rotateY(Math.PI/2).translate(n*.71,0,0),"#7ff0d8"],[Xi(.13,.22,n*.27,.66,0,4),"#8a7ae8"]])]},captain:{at:[0,1.7,.02],turn:[-.12,0,.04],pieces:()=>[[new ue(.56,20,8,0,Math.PI*2,0,1.5).scale(1.12,.55,.92).translate(0,.12,0),"#2f3a5c"],...yn(n=>[[Kr([[0,0],[.35,.34,.66,.1],[.4,.06,0,-.02]],.05).scale(n,1,1).translate(0,.1,.42),"#25304e"]]),[new Kt(.5,.035,6,28).rotateX(Math.PI/2).scale(1.08,1,.9).translate(0,.1,0),"#ffd35e"],[Se(.1,0,.26,.45,1,1,.5,9),"#fbf8ee"],...yn(n=>[[Se(.026,n*.04,.27,.5,1,1,.6,6),"#33303a"],[new Rn(.02,.24,3,5).rotateZ(n*.9).translate(0,.15,.47),"#fbf8ee"]])]},summitcap:{at:[0,1.66,.02],turn:[-.12,0,0],pieces:()=>[[gf(.5,.85),"#f6f8ff"],[new Kt(.48,.09,6,22).rotateX(Math.PI/2),"#cfe0f5"],[Se(.13,0,.48,0),"#cfe0f5"],...yn(n=>[[Se(.14,n*.5,-.2,0,.5,1.3,.9),"#cfe0f5"]]),[Xi(.13,.2,0,.2,.46,4).scale(1,1,.4).translate(0,0,.28),"#5b9bd8"],[Xi(.06,.08,0,.26,.475,4).scale(1,1,.5).translate(0,0,.25),"#ffffff"]]},explorer:{at:[0,1.68,.02],turn:[-.1,0,.04],pieces:()=>[[Mi(.62,.66,.04,0,0,0,26),"#d8b478"],[gf(.42,.8),"#e6c78f"],[$a(.425,.045,0,.05,0),"#8a5a3a"],[Se(.06,0,.36,0,1,.6,1,8),"#c79a5c"],[new Qt(.1,.1,.04,14).rotateX(Math.PI/2).translate(0,.12,.43),"#ffd35e"],[gn(.02,.12,.02,0,.12,.46),"#e8433f"]]}},yv=(n,t,e=.05)=>new Qt(t,t*.92,e,18).rotateX(Math.PI/2).rotateY(n*.34).translate(n*.24,1.27,.615),xg={swim:()=>[...yn(n=>[[new Kt(.15,.04,6,20).scale(1.15,.85,1).rotateY(n*.34).translate(n*.24,1.28,.61),"#2f7fc4"],[yv(n,.14),"#a9ecff"]]),[gn(.12,.04,.04,0,1.3,.66),"#2f7fc4"],mg("#2f7fc4",1.32)],ski:()=>[[new ue(.46,20,9,.55,2.05,1.18,.62).scale(1.22,1,1.05).translate(0,1.27,.23),"#ff8f5c"],[new ue(.46,20,9,.66,1.83,1.27,.46).scale(1.24,1,1.09).translate(0,1.27,.23),"#8a6bf0"],[Se(.05,-.2,1.36,.69,1.8,.5,.3,7),"#e8ddff"],mg("#4b4a5c",1.3,.045)],starry:()=>[...yn(n=>[[dl(.2,.05).rotateY(n*.32).translate(n*.26,1.28,.62),"#ffd23e"],[dl(.12,.03).rotateY(n*.32).translate(n*.27,1.28,.66),"#fff3b0"]]),...xv("#ffb52e"),[gn(.1,.03,.03,0,1.31,.66),"#ffb52e"]],heromask:()=>[...yn(n=>[[new Kt(.17,.07,5,20).scale(1.15,.9,.5).rotateY(n*.36).translate(n*.23,1.28,.6),"#3f5fd0"],[Xi(.07,.16,0,0,0,4).scale(1,1,.4).rotateZ(n*-1).translate(n*.5,1.42,.46),"#3f5fd0"]]),[Se(.09,0,1.3,.65,1.1,.8,.4,8),"#3f5fd0"]]},yg={tank:{at:[0,.68,-.42],pieces:()=>[...yn(n=>[[new Rn(.13,.4,5,14).translate(n*.14,0,0),"#ffc93c"],[Mi(.135,.135,.05,n*.14,-.08,0,14),"#4b5a6c"],[Mi(.04,.05,.1,n*.14,.38,0,8),"#8a93a2"]]),[new Kt(.14,.025,6,14,Math.PI).translate(0,.42,0),"#4b5a6c"],...yn(n=>[[new Kt(.34,.022,5,14,1.6).rotateY(Math.PI/2).rotateX(-.2).translate(n*.27,-.02,.3),"#4b5a6c"]])]},climbbag:{at:[0,.68,-.42],pieces:()=>[[Se(.3,0,0,0,1,1.15,.7,14),"#4fa36b"],[Se(.2,0,-.12,-.17,1.1,.8,.6,12),"#66bd80"],[new Rn(.09,.42,4,12).rotateZ(Math.PI/2).translate(0,.37,.02),"#ff9d5c"],[new Kt(.14,.035,6,18).rotateY(.6).translate(.24,-.06,-.12),"#ffd35e"],...yn(n=>[[Mi(.012,.012,.12,n*.16,.2,-.12,5),"#ffd35e"]]),[gn(.05,.62,.04,-.32,.06,-.04),"#a97a50"],[Kr([[-.18,0],[0,.09,.2,-.03],[0,.03,-.18,0]],.03).translate(-.32,.38,-.04),"#aeb6c6"]]},sharkfin:{at:[0,.7,-.33],pieces:()=>[[Kr([[.12,-.3],[-.1,.1,-.34,.28],[-.3,-.05,-.26,-.3],[0,-.36,.12,-.3]],.06).rotateY(Math.PI/2).translate(0,.05,-.06),"#7f97ae"],...[-.12,0,.12].map(n=>[gn(.012,.05,.02,.05,n-.14,-.12),"#5f7488"])]},guitar:{at:[0,.68,-.4],turn:[0,0,.55],pieces:()=>[[Se(.24,0,-.22,0,1,.95,.32,14),"#e08a3c"],[Se(.18,0,.06,0,1,.95,.4,14),"#e08a3c"],[new Qt(.075,.075,.02,14).rotateX(Math.PI/2).translate(0,-.08,-.085),"#5b3a26"],[gn(.07,.62,.05,0,.5,-.03),"#8a5a3a"],[gn(.13,.17,.05,0,.87,-.03),"#6b4226"],[gn(.17,.03,.03,0,-.28,-.09),"#5b3a26"],...[-.02,0,.02].map(n=>[gn(.005,1.05,.005,n,.25,-.1),"#fff6e8"])]}},Bd={aodai:{bone:"hips",moving:[1,-1].map(n=>({at:[0,.44,n*.29],pieces:()=>[[gn(.44,.36,.02,0,-.17,0),"#e2473f"],[gn(.46,.03,.024,0,-.34,0),"#ffd35e"],[dl(.06,.02).translate(0,-.2,n*.02),"#ffd35e"]],move:(t,e,i)=>{t.rotation.x=n*-(.12+i*.3+Math.sin(e*6)*i*.2)}}))},puffer:{bone:"chest",pieces:()=>[.52,.65,.78].map((n,t)=>[new Kt(.3-t*.012,.085,6,22).rotateX(Math.PI/2).scale(1.08,.9,1).translate(0,n,.02),"@"]).concat([[gn(.03,.36,.03,0,.65,.42),"#fff6e8"]])},raincoat:{bone:"hips",pieces:()=>[[pg(.36,.52,.26,0,.36,.01,20),"@"],...[.32,.45].map(n=>[Se(.03,0,n,.47-(n-.32)*.8,1,1,.5,6),"#ffffff"])]},hoodie:{bone:"chest",pieces:()=>[[new Kt(.3,.1,6,20,Math.PI*1.1).rotateX(Math.PI/2).rotateY(Math.PI*-.05).scale(1.05,.9,1).translate(0,.84,-.06),"@"],[gn(.26,.13,.05,0,.56,.34),"@"],...yn(n=>[[Mi(.012,.012,.16,n*.08,.74,.33,5),"#ffffff"]])]},tux:{bone:"chest",pieces:()=>[...yn(n=>[[Xi(.075,.13,0,0,0,4).rotateZ(n*1.571).translate(n*.065,.8,.34),"#e8433f"]]),[Se(.03,0,.8,.36,1,1,1,7),"#c93a34"]]},skirt:{bone:"hips",alone:!0,pieces:()=>[[pg(.33,.56,.27,0,.34,0,24),"@"],[$a(.555,.02,0,.21,0,26),"#fff6e8"],[$a(.335,.03,0,.47,0,20),"#fff6e8"]]},tutu:{bone:"hips",alone:!0,pieces:()=>[0,1,2].map(n=>[new _e(.62-n*.05,.13,26,1,!0).translate(0,.37+n*.035,0),n%2?"#ffffff":"@"]).concat(yf(9,n=>[Se(.03,Math.sin(n)*.36,.46,Math.cos(n)*.36,1,1,1,6),"#fff3b0"]))},dungarees:{bone:"chest",pieces:()=>[[new ue(.355,12,6,1.02,1.1,1.05,.8).scale(1,1,1.05).translate(0,.57,.02),"@"],...yn(n=>[[new Kt(.34,.032,5,14,2.5).rotateY(Math.PI/2).translate(n*.17,.55,.02),"@"],[Se(.03,n*.16,.71,.34,1,1,.5,7),"#ffd35e"]]),[gn(.13,.09,.02,0,.56,.395),"#fff3d0"]]},mermaid:{bone:"hips",alone:!0,legless:!0,pieces:()=>[[new ue(.36,18,10).scale(1,.78,.95).translate(0,.3,0),"@"],[new Qt(.24,.13,.3,14).rotateX(-1.05).translate(0,.1,.22),"@"],...yf(9,n=>[Se(.06,Math.sin(n)*.335,.4,Math.cos(n)*.32,1,.8,.6,7),"#fff3b0"]),...yn(n=>[[Kr([[0,0],[.4,.02,.5,.36],[.22,.34,0,.12]],.035).scale(n,1,1).rotateX(-.5).translate(0,.04,.36),"#7ff0d8"]])]}},Za=n=>yn(t=>n(t).map(([e,i])=>[e,i,t])),zd={grip:()=>Za(n=>[[Se(.165,n*.185,.1,.09,.95,.72,1.28,12),"#ff7a3a"],[gn(.25,.05,.43,n*.185,.02,.1),"#3a3a44"],[Mi(.15,.155,.13,n*.18,.19,.01,12),"#ff9d5c"],...[-.05,.03,.11].map(t=>[gn(.13,.018,.02,n*.185,.215-t*.5,t+.08),"#fff6e8"])]),flippers:()=>Za(n=>[[Se(.155,n*.185,.09,.06,1,.7,1.15,10),"#2f7fc4"],[Kr([[-.1,0],[-.22,.2,-.2,.46],[0,.54,.2,.46],[.22,.2,.1,0]],.025).rotateX(Math.PI/2).translate(n*.2,.035,.14),"#4fb0ea"],...[-.07,.07].map(t=>[gn(.022,.03,.36,n*.2+t,.06,.38),"#8fdcff"])]),beeslip:()=>Za(n=>[[Se(.18,n*.185,.1,.1,.98,.7,1.3,12),"#ffd04a"],...[.02,.14].map(t=>[new Kt(.13,.025,5,12,Math.PI).translate(n*.185,.09,t+.06),"#3a3038"]),...[-.05,.05].map(t=>[Se(.022,n*.185+t,.16,.27,1,1,.7,6),"#3a3038"]),...[-.05,.05].map(t=>[Mi(.008,.008,.1,n*.185+t,.25,.22,4),"#3a3038"]),...[-.05,.05].map(t=>[Se(.022,n*.185+t,.3,.22,1,1,1,6),"#ff8f3a"])]),glowshoe:()=>Za(n=>[[Se(.165,n*.185,.11,.09,.95,.7,1.28,12),"#ffffff"],[gn(.26,.055,.44,n*.185,.025,.1),"#7ff0ff"],[new Kt(.12,.02,5,14).rotateX(1.2).translate(n*.185,.19,.04),"#ff7fe0"],[dl(.05,.02).rotateY(n*1.4).translate(n*.335,.11,.08),"#fff06a"]]),boots:()=>Za(n=>[[Se(.17,n*.185,.1,.09,.95,.75,1.28,12),"#ffce3a"],[Mi(.155,.15,.26,n*.175,.22,0,14),"#ffce3a"],[$a(.155,.028,n*.175,.34,0,16),"#ffe58a"],[gn(.24,.035,.42,n*.185,.015,.1),"#e09a24"]]),clogs:()=>Za(n=>[[gn(.25,.05,.44,n*.185,.075,.1),"#c98f5e"],...[-.02,.2].map(t=>[gn(.22,.06,.06,n*.185,.03,t),"#a8713f"]),[new Kt(.13,.032,5,14,Math.PI).scale(1,.75,1).translate(n*.185,.1,.16),"#e8433f"]])},xf=(n,t,e,i=.03)=>yn(s=>[[Se(i,s*n,t,e,1,1,.7,7),"#33303a"],[Se(i*.36,s*n-i*.25,t+i*.4,e+i*.55,1,1,1,5),"#ffffff"]]),pl={crab:{gait:"scuttle",pieces:()=>[[Se(.2,0,.17,0,1.25,.72,.9),"#ff6b4a"],[Se(.17,0,.13,.06,1.1,.5,.85,10),"#ff9a7a"],...yn(n=>[[Mi(.02,.02,.1,n*.08,.32,.1,6),"#ff6b4a"],[Se(.05,n*.08,.39,.1),"#ffffff"],[Se(.028,n*.08,.4,.14,1,1,.7,7),"#33303a"],[Se(.085,n*.31,.25,.12,1,1,.7,10),"#ff5236"],[Xi(.045,.12,0,0,0,5).rotateZ(n*-.5).translate(n*.34,.35,.12),"#ff5236"],[Xi(.035,.1,0,0,0,5).rotateZ(n*.4).translate(n*.27,.34,.12),"#ff5236"],...[-.06,.04].map(t=>[Mi(.018,.012,.16,0,0,0,5).rotateZ(n*1).translate(n*.25,.06,t),"#e2472e"])])]},penguin:{gait:"waddle",pieces:()=>[[Se(.2,0,.26,0,1,1.2,.95),"#3f4a66"],[Se(.16,0,.22,.07,1,1.15,.85),"#ffffff"],[Se(.17,0,.5,.02),"#3f4a66"],...yn(n=>[[Se(.085,n*.06,.51,.1,1,1.1,.7,9),"#ffffff"]]),[Xi(.045,.1,0,0,0,7).rotateX(1.571).translate(0,.47,.21),"#ff9d3a"],...yn(n=>[[Se(.07,n*.1,.03,.07,1,.4,1.4,8),"#ff9d3a"],[Se(.09,n*.21,.27,0,.35,1.4,.9,8),"#35405a"],[Se(.035,n*.12,.46,.14,1,.7,.5,7),"#ffb3b8"]]),...xf(.065,.53,.165,.026),[new Kt(.15,.035,6,16).rotateX(1.571).translate(0,.38,.02),"#ff6b7f"]]},firefly:{gait:"fly",high:.85,glow:!0,pieces:()=>[[Se(.1,0,.1,.06),"#4b3f5a"],[Se(.13,0,.06,-.12,1,.95,1.25),"#fff06a"],...xf(.045,.13,.14,.03),...yn(n=>[[Se(.13,n*.15,.19,-.02,1.1,.2,.65,9),"#d8f4ff"],[Mi(.007,.007,.1,n*.04,.22,.1,4),"#4b3f5a"],[Se(.02,n*.045,.28,.11,1,1,1,5),"#fff06a"]])]},starfriend:{gait:"spin",high:.12,pieces:()=>[[dl(.24,.1).translate(0,.24,0),"#ffb03a"],...yf(5,n=>[Se(.022,Math.sin(n)*.14,.24+Math.cos(n)*.14,.07,1,1,.6,5),"#fff0d8"]),...xf(.055,.26,.075,.028),[new Kt(.035,.009,4,8,Math.PI).rotateZ(Math.PI).translate(0,.215,.075),"#8a4a2a"]]},chick:{gait:"hop",pieces:()=>[[Se(.18,0,.17,0,1,.95,1.05),"#ffe068"],[Se(.14,0,.36,.05),"#ffe884"],[Xi(.035,.07,0,0,0,6).rotateX(1.571).translate(0,.35,.21),"#ff9b3d"],...xf(.055,.39,.165,.024),...yn(n=>[[Se(.08,n*.17,.19,-.02,.4,.8,1.2,7),"#ffd24a"],[Se(.04,n*.07,.01,.05,1,.4,1.4,6),"#ff9b3d"]]),...[-.03,0,.03].map(n=>[Xi(.014,.09,n,.52,.03,4),"#ffd24a"])]}};var be=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ue(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),As=(n,t,e,i=0,s=0,r=0,a=14)=>new Qt(n,t,e,a).translate(i,s,r),os=(n,t,e=0,i=0,s=0,r=14)=>new _e(n,t,r).translate(e,i,s),jr=(n,t,e=0,i=0,s=0)=>new Kt(n,t,6,20).rotateX(Math.PI/2).translate(e,i,s),Ts=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),Hd=(n,t=.03)=>{let e=new Gn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new Ci(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:7}).translate(0,0,-t/2)},_g=(n,t,e,i,s=0)=>Hd([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(n,n,n).rotateY(s).translate(t,e,i),ml=(n,t=1.32)=>[1,-1].map(e=>[new Rn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]),kd={...gg,beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(n,t)=>{n.rotation.z=Math.sin(t*3.1)*.07,n.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(n,t)=>{n.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(n=>[[be(.075,n*.24,.37,.19,1,1,.6),"#ffffff"],[be(.045,n*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new Kt(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[As(.32,.29,.17,0,.07,0,24),"#ffc93c"],[jr(.3,.035,0,0,0),"#ffe07a"],...Ts(6,n=>[os(.085,.22,Math.sin(n)*.28,.24,Math.cos(n)*.28,8),"#ffc93c"]),...Ts(6,(n,t)=>[be(.042,Math.sin(n)*.28,.36,Math.cos(n)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...Ts(6,(n,t)=>[be(.04,Math.sin(n+.52)*.32,.06,Math.cos(n+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[As(.56,.58,.045,0,0,0,28),"#5a4bb0"],[os(.36,.5,0,.25,0,20),"#6c5bd0"],[os(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[jr(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([n,t,e])=>[new kn(.05).translate(n,t,e),"#ffe27a"]),[be(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[os(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((n,t)=>[jr(.23-t*.062,.024,0,n,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...Ts(7,(n,t)=>[be(.055,Math.cos(n)*.05,.57+t%3*.035,Math.sin(n)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[As(.3,.29,.24,0,.1,0,22),"#ffffff"],...Ts(6,n=>[be(.2,Math.sin(n)*.2,.32,Math.cos(n)*.2),"#fdfbf5"]),[be(.23,0,.42,0),"#ffffff"],[jr(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[As(.66,.7,.035,0,0,0,30),"#f2d58a"],[new Kt(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new ue(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[jr(.372,.045,0,.06,0),"#ff6f8f"],[be(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...Ts(5,n=>[be(.05,.33+Math.cos(n)*.07,.16+Math.sin(n)*.07,.2,1,1,.6,7),"#fff6e8"]),[be(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([n,[t,e,i,s=t]])=>["plush"+n,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,a)=>{r.rotation.z=.06+Math.sin(a*2.6)*.05},pieces:()=>[...n==="lion"?Ts(10,r=>[be(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[be(.23,0,.16,0,1,.92,.95),t],[be(.15,0,.15,.12,1,1,.7),e],[be(.22,0,.5,.02),t],[be(.1,0,.44,.18,1.15,.8,.8,10),n==="pig"?"#ff8fab":e],[be(.03,0,.47,.26,1.3,.9,1,7),n==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[be(.075,r*.16,.5+i*.5+.14,0,1,n==="bunny"?2.6:n==="koala"?1.3:1,.6,9),s],[be(n==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[be(.012,r*.08,.555,n==="panda"?.222:.206,1,1,1,5),"#ffffff"],[be(.085,r*.23,.2,.08,1,1,1,9),s],[be(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...Ts(6,(n,t)=>[new ue(.4,6,9,n,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new Qt(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[As(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[be(.045,0,0,0,1,1,1,8),"#ff6b5e"],[be(.17,.17,0,0,1,.1,.32),"#ffd54a"],[be(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(n,t,e)=>{n.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let n=[[jr(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,i=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let a=r/5*Math.PI*2;n.push([be(.05,i+Math.cos(a)*.055*Math.cos(e),.04+Math.sin(a)*.055,s-Math.cos(a)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}n.push([be(.036,i*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return n}}},Mf=(n,t,e,i=.05)=>new Qt(t,e,i,18).rotateX(Math.PI/2).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.615),Gd={...xg,shades:()=>[[Mf(1,.165,.145),"#2d2b38"],[Mf(-1,.165,.145),"#2d2b38"],...ml("#2d2b38"),[new Rn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(n=>[be(.045,n*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[Mf(1,.18,.15),"#ff8f3a"],[Mf(-1,.18,.15),"#ff8f3a"],...[1,-1].map(n=>[new Kt(.17,.028,6,20).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.63),"#fff6e8"]),...ml("#fff6e8"),[new Rn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(n=>[be(.045,n*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(n=>[[new Kt(.15,.034,6,20).rotateY(n*.3).translate(n*.24,1.28,.61),"#6cb84e"],[be(.14,n*.24,1.28,.56,1,1,.62),"#ffffff"],[be(.065,n*.2,1.25,.645,1,1,.4),"#33303a"],[be(.02,n*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...ml("#6cb84e"),[new Rn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(n=>[[_g(.175,n*.25,1.28,.62,n*.32),"#ff4d7a"],[be(.035,n*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...ml("#ff8fae"),[new Rn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[be(.12,0,1.165,.69),"#ff3b3b"],[be(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(n=>Ts(5,(t,e)=>[be(.13,n*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(n=>[[be(.1,n*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[be(.075,n*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[be(.045,n*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[be(.03,n*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new Qt(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[be(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new Kt(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new Kt(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new Qt(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[be(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[As(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[be(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new Rn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...ml("#3b3a46",1.3)]},Mg=(n,t,e,i)=>[[Hd(t.map(s=>s.map((r,a)=>a%2?r:r*n))),e],...i],Vd={...yg,angel:{at:[0,.74,-.36],moving:[1,-1].map(n=>({at:[n*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>Ts(4,(e,i)=>[be(.1+(3-t)*.018,n*(.12+i*.13),.16+i*.07-t*.13-i*t*.035,-.01*t,1.5,.62,.35,7),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=n*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(n=>({at:[n*.04,0,0],pieces:()=>[...Mg(n,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...Mg(n,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[be(.1,n*.5,.4,0,1,1,.4,10),"#fff0a6"],[be(.055,n*.66,.27,0,1,1,.6,8),"#ffffff"],[be(.07,n*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=n*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[be(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new Kt(.41,.05,6,20).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([n,t,e])=>[be(e,n,t,-.2+(n*n+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new Kt(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[be(.2,0,.3,.55),"#ffd54a"],[os(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(n=>[[be(.035,n*.1,.36,.71,1,1,.7,8),"#33303a"],[be(.13,n*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[os(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[be(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[be(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[be(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[os(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[As(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[Hd([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[_g(.1,0,-.36,-.03),"#ffd94a"]],move:(n,t,e)=>{n.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(n=>[[As(.12,.12,.4,n*.15,0,0,16),"#eef1f6"],[os(.12,.18,n*.15,.29,0,16),"#ff5d4d"],[As(.07,.1,.09,n*.15,-.24,0,12),"#7d8495"],[jr(.122,.018,n*.15,.08,0),"#5fb3f0"],[be(.04,n*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new xn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(n=>({at:[n*.15,-.3,0],pieces:()=>[[os(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[os(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,i)=>{t.scale.set(1,.35+i*.9+Math.sin(e*40+n)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([n,t,e,i])=>({at:[0,0,0],pieces:()=>[[be(.19,n,t,-.12,1,1.18,1,14),e],[os(.04,.05,n,t-.24,-.12,7),e],[be(.045,n-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[As(.007,.007,Math.hypot(n,t-.25),0,Math.hypot(n,t-.25)/2,0,4).rotateZ(-Math.atan2(n,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,a)=>{s.rotation.z=Math.sin(r*1.4+i)*.07,s.rotation.x=-a*.3+Math.cos(r*1.1+i)*.05}}))}};var Wd=new Map,ta=(n,t)=>(Wd.has(n)||Wd.set(n,t()),Wd.get(n)),_f=()=>ta("plain",()=>jt({vertexColors:!0,rim:.2})),Mv=()=>ta("sewn",()=>jt({vertexColors:!0,rim:.2})),_v=()=>ta("face",()=>new en({vertexColors:!0})),Qr=new C,Xd=new Gt,bg=new Pe;function $d(n,t=!1){let e=0,i=0;for(let{shape:u}of n)e+=u.attributes.position.count,i+=(u.index??u.attributes.position).count;let s={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*3)},r=t&&new Uint8Array(e*4),a=t&&new Uint8Array(e*4),o=new(e>65535?Uint32Array:Uint16Array)(i),l=0,c=0;for(let{shape:u,color:f,dye:d=0,glow:p=1,place:y,bone:m}of n){let{position:g,normal:x,color:_}=u.attributes,b=u.index;y&&bg.getNormalMatrix(y),f&&mf(Xd.set(f),d).multiplyScalar(p);for(let S=0;S<g.count;S++){let v=l+S;Qr.fromBufferAttribute(g,S),y&&Qr.applyMatrix4(y),Qr.toArray(s.position,v*3),Qr.fromBufferAttribute(x,S),y&&Qr.applyMatrix3(bg).normalize(),Qr.toArray(s.normal,v*3),f||mf(Xd.fromBufferAttribute(_,S),d).multiplyScalar(p),Xd.toArray(s.color,v*3),t&&(r[v*4]=m(Qr.fromBufferAttribute(g,S)),a[v*4]=255)}for(let S=0,v=(b??g).count;S<v;S++)o[c++]=l+(b?b.getX(S):S);l+=g.count}let h=new He().setIndex(new $e(o,1));for(let[u,f]of Object.entries(s))h.setAttribute(u,new $e(f,3));return t&&(h.setAttribute("skinIndex",new $e(r,4)),h.setAttribute("skinWeight",new $e(a,4,!0))),h}var qd=new Map;function Js(n,t,{base:e="#ffffff",dye:i=0,glow:s=1}={}){return qd.has(n)||qd.set(n,$d(t().map(([r,a])=>({shape:r,color:a==="@"?e:a,dye:i,glow:s})))),qd.get(n)}var Yd=(n,t,e,i,s=1,r=1,a=1,o=14)=>new ue(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i);function bv(n){return Js("scarf-"+n.scarf+!!n.bell,()=>{let t=new Kt(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(n.bell)return[[t.scale(1,.8,1).translate(0,.16,0),n.scarf],[Yd(.085,0,.77,.33),"#ffce45"],[Yd(.02,0,.745,.41),"#8a5a2b"]];let e=i=>new _e(.095,.2,10).scale(1,1,.5).rotateZ(i*.45).translate(i*.075,.7,.33);return[[t,n.scarf],[Yd(.07,0,.81,.32),n.scarf],[e(1),n.scarf],[e(-1),n.scarf]]})}var vv={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},Zd=new Map;function Ev(n,{index:t,attributes:e}){if(!Zd.has(n)){let i=new He().setIndex(t);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);Zd.set(n,i)}return Zd.get(n)}var Eg=Math.PI*2,Sg=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],vg=()=>Object.fromEntries(Sg.map(n=>[n,[0,0,0]])),Sv=["hat","eyes","top","pants","shoes","back"],qi=class{constructor(t,e,{lite:i=!1,tiny:s=!1,seed:r=Math.random()*100}={}){let a=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=a,this.seed=r,this.root=new Me,this.body=new Me,this.root.add(this.body),this.bones={};let o=[];for(let[l,c]of Object.entries(t.bones)){let h=new Pa,u=t.bones[c.parent];h.position.fromArray(c.at.map((f,d)=>f-(u?.at[d]??0))),(this.bones[c.parent]??this.body).add(h),this.bones[l]=h,o.push(h)}this.root.updateMatrixWorld(!0),this.skeleton=new To(o),this.coat=ta("coat-"+this.animal,()=>jt({paint:ug(a),rim:.3})),this.skin=this.wear(this.animal+(i?"-lite":""),this.coat),this.tiny=s,s||this.shade(),this.scarf=this.pin("chest",bv(a),_f()),this.scarf.castShadow=!s,this.faces={};for(let l of t.moods){let c=this.pin("head",t.geometry[this.animal+"-"+l],_v());c.visible=l==="calm",c.castShadow=!1,this.faces[l]=c}this.hand=new Me,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=vg(),this.lift=0,this.squash=1,this.phase=r,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let i=new Ca(this.library.geometry[t],e);return i.bind(this.skeleton,new se),i.frustumCulled=!1,this.body.add(i),i}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=Ev(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=qn.boned,this.shadow=t}pin(t,e,i){let s=new bt(e,i);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=t.dye??{},i=[...Sv.map(o=>(t[o]??"")+(e[o]??"")),this.animal].join();if(i===this.outfitKey)return;this.outfitKey=i,this.undress();let s=[],r=o=>Object.hasOwn(Bd,t[o]??"")?Bd[t[o]]:void 0;for(let o of["top","pants"]){let l=t[o],c=Ya[l],h=r(o);c&&(h?.alone||(this.garments[o]=this.wear(this.animal+"-"+o,ta("cloth-"+l+(e[o]??""),()=>jt({color:fg(c.color,e[o]),paint:dg[l],rim:.18})))),h&&this.hang(s,h.bone,"cut-"+l,{at:this.library.bones[h.bone].at,...h,loose:!0},e[o],c.color))}kd[t.hat]&&this.hang(s,"head","hat-"+t.hat,kd[t.hat],e.hat),Vd[t.back]&&this.hang(s,"chest","back-"+t.back,Vd[t.back]),Gd[t.eyes]&&s.push({shape:Js("eyes-"+t.eyes,Gd[t.eyes]),bone:"head"});let a=this.legless=!!r("pants")?.legless;for(let o of[this.bones.legL,this.bones.legR])o.scale.setScalar(a?.01:1);!a&&Object.hasOwn(zd,t.shoes??"")&&s.push({shape:Js("shoes-"+t.shoes,zd[t.shoes]),bone:"legs",dye:e.shoes}),this.scarf.visible=!s.length,s.length&&this.sew([...s,{shape:this.scarf.geometry,bone:"chest"}].sort((o,l)=>!!l.outline-!!o.outline))}undress(){for(let t of Object.values(this.garments))t.removeFromParent();this.trim?.geometry.dispose(),this.trim=void 0,this.garments={},this.moving=[]}sew(t){let e=Object.keys(this.library.bones),i=e.indexOf("legL"),s=e.indexOf("legR"),r=$d(t.map(l=>({...l,bone:l.bone==="legs"?c=>c.x>0?s:i:()=>e.indexOf(l.bone)})),!0),a=this.trim=this.garments.trim=new Ca(r,Mv());a.bind(this.skeleton,new se),a.frustumCulled=!1;let o=t.filter(l=>l.outline).reduce((l,{shape:c})=>l+(c.index??c.attributes.position).count,0);a.castShadow=o>0&&!this.tiny,a.onBeforeShadow=()=>r.setDrawRange(0,o),a.onBeforeRender=()=>r.setDrawRange(0,1/0),a.customDepthMaterial=qn.boned,this.body.add(a)}hang(t,e,i,{prop:s,pieces:r,at:a,turn:o=[0,0,0],size:l=1,move:c,moving:h=[],glow:u,loose:f},d=0,p){let y=new C(...a),m=new An(...o),g=u?1.6:1,x=[...s?[this.library.geometry["prop-"+s]]:[],...r?[Js(i,r,{base:p,glow:g})]:[]];if(!c){let S=f?void 0:new se().compose(y,new Xe().setFromEuler(m),new C().setScalar(l));for(let v of x)t.push({shape:v,bone:e,place:S,dye:d,outline:!f});if(!h.length)return}let _=new Me;f||(_.position.copy(y),_.rotation.copy(m),_.scale.setScalar(l)),_.position.sub(new C(...this.library.bones[e].at));let b=(S,v=[0,0,0])=>{let M=new bt(S,_f());return M.position.fromArray(v),M.castShadow=!!c,_.add(M),M};if(c)for(let[S,v]of x.entries())b(d?ta(i+"-dye"+d+S,()=>$d([{shape:v,dye:d}])):v);h.forEach((S,v)=>{let M=b(Js(i+v+"-dye"+d,S.pieces,{dye:d}),S.at);this.moving.push(E=>S.move(M,E,this.pace))}),c&&this.moving.push(S=>c(_,S,this.pace)),this.bones[e].add(_),this.garments[i]=_}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,i]of Object.entries(this.faces))i.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let i=e.userData.solid??=e.material;e.material=t?i:ta(i.uuid+"-faded",()=>{let s=jt({color:"#ffffff"});return s.copy(i),s.onBeforeCompile=i.onBeforeCompile,s.customProgramCacheKey=i.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,i={}){let r={target:vg(),lift:0,squash:1,lean:0,spin:0,mood:i.mood,rate:20},a=i.speed??0;this.pace=(this.pace??0)+(a-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let o=vv[this.animal];this.phase=(this.phase+t*o.rate*(.45+.55*a)*(a>.02?1:0))%(Eg*8),a>.02?this.walk(r,o,a):this.idle(r,e,i.kind?0:1),i.kind&&wv[i.kind]?.(r,i.time??e,this,i),this.settle(r,t,e)}walk({target:t},e,i){let s=Math.sin(this.phase),r=arguments[0],a=.35+.65*i;if(e.hop||this.legless){let o=Math.max(0,s);r.lift=o*(e.hop?e.bounce:.16)*a,r.squash=1+o*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*a,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*a,t.legR[0]=-s*e.leg*a,t.armL[0]=-s*.75*a,t.armR[0]=s*.75*a,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*a,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*a,t.hips[1]=s*.12*a,t.hips[0]=.09*i;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,i){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!i)return;let a=r%9,o=Math.sin(Math.min(1,Math.max(0,(a-5.4)/2.4))*Math.PI);if(a<5.4||a>7.8)return;let l=Math.min(1,o*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,i){let s=1-Math.exp(-e*t.rate);for(let f of Sg){let d=this.pose[f],p=t.target[f];for(let y=0;y<3;y++)d[y]+=(p[y]-d[y])*s;this.bones[f].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let a=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=a,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let o=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(o,this.squash,o);let l=this.spring,c=Math.min(e,.033);if(c>0){let f=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-f*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-a/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let u=(i+this.seed*977)%4300;this.mood(t.mood??(u<120||u>260&&u<350?"sleepy":"calm"))}dispose(){this.hold(null),this.undress(),this.root.removeFromParent(),this.skeleton.dispose()}},Rs=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)},wv={wave({target:n},t){n.armR=[-.55,0,1.45+Math.sin(t/75)*.4],n.head[2]=-.14,arguments[0].mood??="happy"},sit(n,t){let{target:e}=n;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,n.lift=-.14},ride(n,t,e,i){let{target:s}=n,r=i.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,n.lift=0,n.rate=30,i.quick&&(n.mood??="happy")},whee(n,t,e,i){let{target:s}=n,r=i.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],i.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,n.mood??=r?"happy":void 0,n.lift=-.1},aim(n,t,e,i){let{target:s}=n,r=i.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,n.rate=24},row(n,t,e,i){let{target:s}=n,r=Math.sin(i.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,n.rate=18},perch(n,t){let{target:e}=n;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,n.lift=Math.abs(Math.sin(t/210))*.02,n.mood??="happy"},swim(n,t,e,i){let{target:s}=n,r=t/(i.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=i.quick?.5:.08,s.head[0]=i.quick?-.5:-.06,n.lift=Math.sin(t/480)*.05,n.rate=14},dive(n,t,e,i){let{target:s}=n,r=i.quick?1:0,a=Math.sin(t/(r?105:380)),o=t/(r?330:900);s.hips[0]=r*1.02+.06,s.head[0]=r*-.86,s.hips[2]=Math.sin(t/760)*.06,s.legL[0]=a*(r?.55:.25)+r*.2,s.legR[0]=-a*(r?.55:.25)+r*.2,s.armL=[-.5-r*.7+Math.sin(o)*.5,0,-.75-Math.cos(o)*.5],s.armR=[-.5-r*.7+Math.sin(o)*.5,0,.75+Math.cos(o)*.5],i.reach&&(s.armL=[-1.7,0,.15],s.armR=[-1.7,0,-.15],s.hips[0]=.7),i.stung&&(s.hips[2]=Math.sin(t/40)*.16,n.mood="dizzy"),n.lift=r*.12,n.rate=9},climb(n,t,e,i){let{target:s}=n,r=i.quick?Math.sin(t/170):Math.sin(t/1300)*.15,a=i.tired?Math.sin(t/28)*.07:0;s.armL=[-2.55-r*.55,0,.3+a],s.armR=[-2.55+r*.55,0,-.3+a],s.legL=[-.75+r*.5,0,-.34],s.legR=[-.75-r*.5,0,.34],s.hips[2]=r*.1,s.head[0]=-.38,s.head[2]=a,n.lift=Math.abs(r)*.04,n.rate=16,i.tired&&(n.mood="dizzy")},sled(n,t){let{target:e}=n;e.legL=[-1.42,0,-.14],e.legR=[-1.42,0,.14],e.armL=[-2.5+Math.sin(t/130)*.2,0,-.35],e.armR=[-2.5-Math.sin(t/130)*.2,0,.35],e.hips[0]=-.14,n.lift=-.14,n.mood??="happy"},hang(n,t){let{target:e}=n;e.armL=[-2.85,0,.16],e.armR=[-2.85,0,-.16],e.legL[0]=.3+Math.sin(t/460)*.22,e.legR[0]=.3-Math.sin(t/460)*.22,e.head[0]=.16,e.head[2]=Math.sin(t/900)*.1,n.mood??="happy",n.rate=10},fish(n,t){let{target:e}=n,i=Math.min(1,t/520),s=i<1?Math.sin(i*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.hips[0]=.5*e,n.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],n.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],n.target.head[0]=-.1*e,n.squash=1-.1*e,n.mood="happy"},pour(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.armR=[-1.5+e*.2,0,.1],n.target.armL[2]=-.3,n.target.hips[0]=.16*e,n.mood="happy"},carry({target:n}){n.armR=[-1.15,0,.1]},haul({target:n}){n.armR[2]=.15,n.hips[2]+=-.07},cuddle(n,t){let{target:e}=n,i=Rs((t-1050)/200)*(1-Rs((t-1500)/220));e.armR=[-1.4,0,-.42],e.armL=[-1.4,0,.42],e.hips[0]=-.05+i*.2,e.head[0]=.12+i*.32,e.head[2]=Math.sin(t/260)*.12*(1-i),n.mood=i>.4?"happy":"love",n.squash=1+Math.sin(t/190)*.02},cuddled(n,t){let{target:e}=n;e.armR=[-1.7,0,-.3],e.armL=[-1.7,0,.3],e.legL[0]=-.5+Math.sin(t/130)*.3,e.legR[0]=-.5-Math.sin(t/130)*.3,e.head[2]=-.16+Math.sin(t/260)*.1,n.mood="love"},smack(n,t){let e=Rs(Math.max(...[330,760].map(i=>1-Math.abs(t-i)/190)));n.target.hips[0]=.34,n.target.hips[1]=.3-e*.55,n.target.armR=[-.35-e*.95,0,.75-e*1.15],n.target.armL=[-.2,0,-.3],n.mood="happy",n.rate=36},spanked(n,t){let{target:e}=n,i=Math.max(...[330,760].map(r=>t>r&&t<r+330?Math.sin((t-r)/330*Math.PI):0)),s=Rs((t-1100)/200);n.lift=i*.3,n.squash=1+i*.12,e.hips[0]=.42*(1-s)-.06,e.head[0]=-.3,e.armL=[.55+s*.35,0,-.35-i],e.armR=[.55+s*.35,0,.35+i],e.hips[1]=s*Math.sin(t/70)*.22,n.mood=t<1500?"wow":"happy",n.rate=34},kick(n,t){let e=Rs(t/170),i=Rs((t-190)/110),s=1-Rs((t-480)/260);n.target.legR[0]=(e*.8-i*2.1)*s,n.target.hips[0]=(-.16*e+-.12*i)*s,n.target.armL=[-.5*e*s,0,-.9*e*s],n.target.armR=[.4*i*s,0,.9*e*s],n.lift=Math.sin(Math.min(1,i)*Math.PI)*.05,n.mood="happy",n.rate=40},tumble(n){let{target:t}=n;t.legL[0]=t.legR[0]=-1.75,t.armL=[-1.5,0,.5],t.armR=[-1.5,0,-.5],t.head[0]=.5,t.hips[0]=.3,n.squash=.9,n.mood="wow",n.rate=40},dizzy(n,t){let{target:e}=n;e.legL=[-1.35,0,-.2],e.legR=[-1.35,0,.2],e.armL[2]=-.5,e.armR[2]=.5,e.head[2]=Math.sin(t/110)*.34,e.head[0]=Math.cos(t/110)*.16,n.lift=-.14,n.mood=t<650?"dizzy":"happy"},reach(n,t){let e=Math.abs(Math.sin(t/420));n.target.armL=[-2.5-e*.4,0,.2],n.target.armR=[-2.5-e*.4,0,-.2],n.target.head[0]=-.32,n.lift=e*.16,n.squash=1+e*.07,n.mood="happy"},hug(n,t){let{target:e}=n;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,n.mood??="love",n.squash=1+Math.sin(t/170)*.035},bonk(n,t,e,i){let s=i.depth??0;n.target.armR=[-2.75+s*1.7,0,.1],n.target.armL=[-1.1,0,.2],n.target.hips[0]=-.12+s*.3,n.mood??="happy",n.rate=34},bonked(n,t,e,i){let s=i.depth??0;n.squash=1-s*.24,n.target.armL[2]=-.9*s,n.target.armR[2]=.9*s,n.target.head[0]=.3*s,n.mood="dizzy",n.rate=34},toss(n,t){let e=t/420,i=Math.sin(Math.min(1,e)*Math.PI);n.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],n.target.hips[1]=.35-Math.min(1,e)*.6,n.lift=i*.06,n.rate=30},splat(n,t){let e=Math.max(0,1-t/900);n.target.head[2]=Math.sin(t/55)*.26*e,n.target.armL[2]=-.8*e,n.target.armR[2]=.8*e,n.squash=1-e*.12,n.mood="dizzy",n.rate=30},smitten(n,t){let e=Math.max(0,1-t/1250);n.lift=Math.abs(Math.sin(t/130))*.24*e,n.target.armL=[-.4*e,0,-1.4*e],n.target.armR=[-.4*e,0,1.4*e],n.mood="love"},squat(n,t){let e=Rs(t/180)*(1-Rs((t-1060)/180));n.target.legL=[-1*e,0,-.4*e],n.target.legR=[-1*e,0,.4*e],n.target.hips[0]=.3*e,n.target.armL[0]=n.target.armR[0]=-.9*e,n.target.head[2]=Math.sin(t/38)*.06*e,n.lift=-.13*e,n.squash=1-.1*e,n.mood=t<1e3?"sleepy":"happy"},cheer(n,t,e){let i=Math.abs(Math.sin(t/190));n.lift=i*.42,n.squash=1+i*.08-(i<.2?.12:0),n.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],n.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],n.target.legL[2]=-.25*i,n.target.legR[2]=.25*i,n.spin=Rs(t%2280/900)*Eg,n.mood="happy",n.rate=30},hold(n,t){n.target.armL=[-1.25,0,.35],n.target.armR=[-1.25,0,-.35],n.target.head[0]=.12+Math.sin(t/900)*.04},write(n,t){n.target.armL=[-1.1,0,.3],n.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],n.target.head[0]=.28},deal(n,t){n.target.armL=[-1.2,0,.3],n.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],n.rate=30},slam(n,t){let e=Math.min(1,t/650),i=Math.sin(Math.min(1,e/.55)*Math.PI);n.target.armR=[e<.4?-2.9:-1.1,0,-.1],n.lift=i*.3,n.squash=e>.5&&e<.72?.86:1,n.target.hips[0]=e>.4?.22:-.1,n.mood="happy",n.rate=30},draw(n,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);n.target.armR=[-.9-e*.7,0,-.2],n.target.hips[0]=e*.2},shake(n,t){n.target.armL=[-1.7,0,.5],n.target.armR=[-1.7,0,-.5],n.target.armL[0]+=Math.sin(t/48)*.35,n.target.armR[0]+=Math.sin(t/48)*.35,n.target.hips[2]=Math.sin(t/96)*.1,n.mood="happy",n.rate=34},think({target:n},t){n.armR=[-2.05,0,-.7],n.head[2]=.13+Math.sin(t/600)*.04,n.head[0]=.06}};var gl=class{constructor(t,e){let{pieces:i,gait:s,high:r=0,glow:a}=pl[t];Object.assign(this,{id:t,gait:s,high:r,x:void 0,z:0,heading:0,pace:0,phase:Math.random()*6}),this.root=new bt(Js("buddy-"+t,i,{glow:a?1.35:1}),_f()),this.root.castShadow=!r,this.root.rotation.order="YXZ",this.scale=e*1.25,this.root.scale.setScalar(this.scale)}follow(t,e,i,s,r,a=0){let l=r+2.45,c=i+Math.sin(l)*.72,h=s+Math.cos(l)*.72;(this.x===void 0||Math.hypot(c-this.x,h-this.z)>4)&&(this.x=c,this.z=h);let u=Math.hypot(c-this.x,h-this.z),f=u>.06?u*(1-Math.exp(-t*4.2)):0;if(f){let d=Math.atan2(c-this.x,h-this.z);this.x+=(c-this.x)/u*f,this.z+=(h-this.z)/u*f,this.heading+=Math.atan2(Math.sin(d-this.heading),Math.cos(d-this.heading))*(1-Math.exp(-t*9))}else this.heading+=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading))*(1-Math.exp(-t*2));this.pace+=(Math.min(1,f/Math.max(t,.001)/1.6)-this.pace)*Math.min(1,t*8),this.phase+=t*(4+this.pace*12),this.floor=this.floor===void 0?a:this.floor+(a-this.floor)*(1-Math.exp(-t*8)),this.pose(e/1e3)}pose(t){let{root:e,phase:i,pace:s,scale:r}=this,a=Math.sin(i),o=0,l=0,c=0,h=0,u=1;switch(this.gait){case"scuttle":l=Math.PI/2*Math.min(1,s*1.6),c=a*.1*s,o=Math.abs(a)*.03*s,u=1+Math.sin(t*3)*.03;break;case"waddle":c=a*.2*s+Math.sin(t*1.4)*.03,o=Math.abs(a)*.03*s;break;case"fly":o=Math.sin(t*2.3)*.13,l=Math.sin(t*1.1)*.5*(1-s),h=s*.25,c=Math.sin(t*17)*.05;break;case"spin":o=Math.abs(Math.sin(i*.5))*.16*(.25+s),c=Math.sin(t*1.6)*.16,l=s>.3?Math.sin(i*.5)*.7:0;break;default:o=Math.max(0,a)*.16*s,u=1+a*.08*s+Math.sin(t*3.4)*.02}e.position.set(this.x,this.floor+this.high*r+o,this.z),e.rotation.set(h,this.heading+l,c),e.scale.set(r/Math.sqrt(u),r*u,r/Math.sqrt(u))}dispose(){this.root.removeFromParent()}};var xl=new C;function Yi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;xl.copy(t),xl[i]=0,xl.normalize();let c=.5*a/(a+o),h=1-xl.angleTo(n)/l;return Math.sign(xl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ja=class n extends xn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,h=new C(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,y=new C,m=.5/a;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[x+0]=Yi(y,c,"z","y",r,i),d[x+1]=1-Yi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[x+0]=1-Yi(y,c,"z","y",r,i),d[x+1]=1-Yi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[x+0]=1-Yi(y,c,"x","z",r,t),d[x+1]=Yi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[x+0]=1-Yi(y,c,"x","z",r,t),d[x+1]=1-Yi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[x+0]=1-Yi(y,c,"x","y",r,t),d[x+1]=1-Yi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[x+0]=Yi(y,c,"x","y",r,t),d[x+1]=1-Yi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ka(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=wg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=wg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function wg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?jn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $e(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Tv=new Float64Array(1),CT=new Int32Array(Tv.buffer);var xe=40,mt=n=>(n-gi/2)/xe,At=n=>(n-xi/2)/xe,Fi=n=>n*xe+gi/2,Cs=n=>n*xe+xi/2,rn=({x:n,y:t})=>Zs({y:t})?{x:mt(n),...yr(n,t)}:{x:mt(n),h:0,z:At(t)},ja=.66,Tg=.4;function bf(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yl(n,t,e){let i=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:n.x+Math.cos(i)*58,y:n.y+Math.sin(i)*54,heading:Math.atan2(-Math.cos(i),-Math.sin(i))}}var Ps={width:40,depth:30},vf=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function Av(n,t){n.beginPath(),n.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[i,s]=t[e],[r,a]=t[e+1];n.quadraticCurveTo(i,s,e===t.length-2?r:(i+r)/2,e===t.length-2?a:(s+a)/2)}t.length===2&&n.lineTo(...t[1])}function Ag(n=1){let t=document.createElement("canvas");t.width=2048*n,t.height=1536*n;let e=t.getContext("2d"),i=t.width/(Ps.width*xe);e.scale(i,i),e.translate(-Fi(-Ps.width/2),-Cs(-Ps.depth/2));let s=Fi(-Ps.width/2),r=Cs(-Ps.depth/2),a=Ps.width*xe,o=Ps.depth*xe,l=bf(11);e.fillStyle="#a5d46a",e.fillRect(s,r,a,o);for(let f=0;f<520;f++){let d=s+l()*a,p=r+l()*o,y=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,y),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-y,p-y,y*2,y*2)}e.lineCap=e.lineJoin="round";for(let f=0;f<6200;f++){let d=s+l()*a,p=r+l()*o,y=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-y*.6,d+(l()-.5)*4,p-y),e.stroke()}for(let[f,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=f,e.lineWidth=d;for(let p of vf)Av(e,p),e.stroke()}let c=[...Object.values(Xn).map(({x:f,y:d})=>[f,d,88]),[cn.x,cn.doorY+8,34],[yi.x,yi.y+10,62]];for(let[f,d,p]of c)for(let[y,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(f,d,p+y,(p+y)*.92,0,0,Math.PI*2),e.fill();for(let f=0;f<700;f++){let d=vf[Math.floor(l()*vf.length)],p=Math.floor(l()*(d.length-1)),y=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*y+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*y+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[f,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(sn.x,sn.y,sn.rx+f,sn.ry+f,0,0,Math.PI*2),e.fill();let h=(f,d,p,y,m=.3)=>{e.save(),e.translate(f+p*.28,d-y*.3),e.scale(p,y);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[f,d]of _r)h(f,d,58,48,.36);for(let f of Object.values(Xn))h(f.x,f.y,62,56,.34);h(cn.x,cn.y,94,74,.4),h(yi.x,yi.y-12,70,40,.36);for(let f=0;f<420;f++){let[d,p]=_r[Math.floor(l()*_r.length)],y=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(y,m,2.6,1.6,l()*3,0,7),e.fill()}let u=new Ai(t);return u.colorSpace=an,u.anisotropy=4,u}function Jd(n,t){return Math.hypot((n-sn.x)/(sn.rx+26),(t-sn.y)/(sn.ry+26))<1||Object.values(Xn).some(e=>Math.hypot(e.x-n,e.y-t)<94)||Math.abs(n-cn.x)<72&&Math.abs(t-cn.y)<78||Math.hypot(n-yi.x,t-yi.y)<72?!1:!vf.some(e=>e.some((i,s)=>{if(!s)return!1;let r=e[s-1],a=i[0]-r[0],o=i[1]-r[1],l=Math.min(1,Math.max(0,((n-r[0])*a+(t-r[1])*o)/(a*a+o*o)));return Math.hypot(n-r[0]-a*l,t-r[1]-o*l)<38}))}var pt=(n,t,e,i=0,s=0,r=0,a=.05,o=2)=>new Ja(n,t,e,o,Math.min(a,n/2.01,t/2.01,e/2.01)).translate(i,s,r),Et=(n,t,e,i=0,s=0,r=0,a=20)=>new Qt(n,t,e,a).translate(i,s,r),qt=(n,t=0,e=0,i=0,s=12)=>new ue(n,s,Math.ceil(s*.7)).translate(t,e,i);function _t(n){return Ka(n.map(([t,e])=>{let i=t.index?t.toNonIndexed():t,s=new Gt(e).toArray(),r=new Float32Array(i.attributes.position.count*3);for(let a=0;a<r.length;a+=3)r.set(s,a);return i.setAttribute("color",new $e(r,3)),i.deleteAttribute("uv"),i}))}var Ef={point:{value:new qe(0,0,0,0)}};function Ln(n){let t=n.onBeforeCompile;n.onBeforeCompile=i=>{t(i),i.uniforms.uFocus=Ef.point,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=n.customProgramCacheKey;return n.customProgramCacheKey=()=>e()+"|see",n}function Zi(n,t,e){let i=new Ye(n,hi(t),e.length),s=new se,r=new Xe,a=new C(0,1,0);return e.forEach(({x:o,y:l=0,z:c,turn:h=0,size:u=1,tall:f=u,color:d},p)=>{i.setMatrixAt(p,s.compose(new C(o,l,c),r.setFromAxisAngle(a,h),new C(u,f,u))),d&&i.setColorAt(p,new Gt(d))}),i.computeBoundingSphere(),i}function Kd(n){let t=new In({uniforms:{uTime:ni},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(n.rx/xe).toFixed(3)}, ${(n.ry/xe).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new Kn(1,56).rotateX(-Math.PI/2).scale(n.rx/xe,1,n.ry/xe),i=new bt(e,t);return i.position.set(mt(n.x),.035,At(n.y)),i}function $i(n,{width:t=256,height:e=72,ink:i="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,t,e),o.fillStyle=i,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(n,t/2,e/2+2,t-12);let l=new Ai(a);return l.colorSpace=an,new en({map:l})}function Rv(n){let t=Xn[n].color,e=new Gt(t),i="#"+e.clone().lerp(new Gt("#ffffff"),.3).getHexString(),s=[[Et(.98,1,.1,0,.6,0,36),"#c98f5b"],[Et(.88,.88,.03,0,.66,0,36),t],[Et(.68,.68,.012,0,.68,0,36),i],[Et(.64,.64,.014,0,.681,0,36),t],[Et(.12,.17,.56,0,.3,0),"#a87148"],[Et(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(n==="baucua"&&s.push([Et(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new ue(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[qt(.05,0,r+.28,0),"#f3c45b"]),n==="loto"&&(s.push([pt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[pt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[Et(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((a,o)=>s.push([qt(.065,Math.cos(o*1.26)*.085,r+.22,-.15+Math.sin(o*1.26)*.085,10),a]))),n==="blackjack"||n==="tienlen"){s.push([pt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[pt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let a=0;a<4;a++)s.push([pt(.2,.01,.28).rotateY((a-1.5)*-.3).translate(.05+a*.16,r+.012+a*.008,.06+Math.abs(a-1.5)*.05),a%2?"#fffdf5":"#fff5dd"])}return _t(s)}var Cv=n=>_t([[Et(.25,.22,.08,0,.26,0),"#b77d50"],[new ue(.24,16,8).scale(1,.28,1).translate(0,.31,0),n],...[0,1,2].map(t=>[Et(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function Pv(n,t,e,i,s,r){let a=new Gn([new Ft(-n/2,0),new Ft(n/2,0),new Ft(0,t)]);return new Ci(a,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(i,s,r-(e-.16)/2)}function Iv(n){let t=new Me,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let u=(l+.5)/5;e.push([pt(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-u*1.32),1.32+u*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let i=new bt(_t([[pt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[pt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[Pv(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[pt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[pt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[pt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[pt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[pt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[qt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[pt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[pt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[qt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[qt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[pt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),jt({vertexColors:!0})),s=new en({color:"#9fd8e0"}),r=new bt(_t([-.76,.76].map(l=>[pt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),a=new bt(_t([-.76,.76].flatMap(l=>[[pt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[pt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),jt({vertexColors:!0})),o=new bt(n.geometry["prop-heart"],jt({vertexColors:!0,rim:.4}));return o.scale.setScalar(1.35),o.position.set(0,1.5,.92),t.add(i,r,a,o),t.position.set(mt(cn.x),0,At(cn.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:o}}function Lv(n){let t=new Me,e=[];for(let o=0;o<8;o++){let l=-1.05+o*.3,c=o%2?"#fff6e2":"#ef7a63";e.push([pt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[qt(.15,l,2.11,.62,10),c])}let i=n.geometry["prop-fish"],s=new bt(_t([[pt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[pt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(o=>[pt(.46,.5,.05,o,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(o=>[[Et(.05,.055,2.32,o,1.16,.55,9),"#96633f"],[Et(.05,.055,2.5,o,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(o=>[pt(.7,.16,.46,o,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(o=>[pt(.6,.05,.36,o,.95,.32,.02),"#eefaff"])]),jt({vertexColors:!0}));t.add(s);let r=jt({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([o,l],c)=>{let h=new bt(i,r);h.position.set(o,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let a=new bt(new nn(1.15,.32),$i("QU\u1EA6Y H\xC0NG"));return a.position.set(0,.42,.655),t.add(a),t.position.set(mt(yi.x),0,At(yi.y)-.55),t}function Dv(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},n}function Rg(n,{detail:t=1}={}){let e=new Me,i=bf(5),s=new bt(new nn(Ps.width,Ps.depth).rotateX(-Math.PI/2),Dv(new Pi({map:Ag(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=jt({vertexColors:!0}),a=Ln(jt({vertexColors:!0,sway:.022,rim:.34})),o=Ln(jt({vertexColors:!0})),l=t<1?new Proxy(n.geometry,{get:(O,I)=>O[I+"-far"]??O[I]}):n.geometry,c=_r.map(([O,I],B)=>({x:mt(O),z:At(I),turn:i()*6,size:(I>380?.62:.78)+i()*.12,pink:B%3!==1}));e.add(Zi(l["prop-trunk"],o,c),Zi(l["prop-sakura"],a,c.filter(O=>O.pink)),Zi(l["prop-leafy"],a,c.filter(O=>!O.pink)));let h=c.filter(O=>!O.pink).flatMap(O=>Array.from({length:7},()=>{let I=i()*6.28,B=i();return{x:O.x+Math.cos(I)*O.size*(1.05-B*.3),y:O.size*(1.5+B),z:O.z+Math.sin(I)*O.size*(1.05-B*.3),size:.1}}));e.add(Zi(qt(1,0,0,0,9),Ln(jt({color:"#ec5b4d"})),h));let u=[],f=[];for(let O=0;O<34;O++){let I=O%2?1:-1;u.push(O<22?{x:-11.6+O*1.12,z:-7.35-i()*.5,turn:i()*6,size:.8+i()*.5}:{x:I*(11.9+i()*.5),z:-6+(O-22)*1.05,turn:i()*6,size:.8+i()*.5})}for(let O=0;O<30;O++){let I=O/30*Math.PI*2;f.push({x:mt(sn.x+Math.cos(I)*(sn.rx+7)),z:At(sn.y+Math.sin(I)*(sn.ry+7)),turn:i()*6,size:.38+i()*.3})}let d=({x:O,z:I})=>Math.hypot(O-mt(li.top),I+7)>2&&Math.hypot(O-11.5,I-At(li.right))>2&&Math.hypot(O+11.5,I-At(li.left))>2;e.add(Zi(l["prop-bush"],a,u.filter(d)),Zi(l["prop-rock"],r,f));let p=(O,I,B,Q,ft)=>new xn(O,I,B).translate(Q,ft,0),y=_t([[Et(.06,.075,.72,0,.34,0,8),"#d9a46c"],[qt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,x=(O,I,B,Q)=>{let ft=Math.max(1,Math.round((I-O)/g));for(let Y=0;Y<ft;Y++){let W=O+(I-O)*Y/ft;m.push(Q?{x:B,z:W+g,turn:Q}:{x:W,z:B})}},_=1.05;for(let[O,I]of[["top",-6.3],["bottom",6.3]]){let B=mt(li[O]);x(-10.55,B-_,I,0),x(B+_,10.55,I,0)}for(let[O,I]of[["left",-10.55],["right",10.55]]){let B=At(li[O]);x(-6.3,B-_,I,Math.PI/2),x(B+_,6.3,I,Math.PI/2)}e.add(Zi(y,r,m));let b=Ka([-.05,0,.05].map((O,I)=>new _e(.022,.17+I%2*.07,3).translate(O,.09,I%2*.03))),S=Array.from({length:5},(O,I)=>[new ue(.052,5,2).scale(1,.45,1).translate(Math.cos(I*1.257)*.06,.2,Math.sin(I*1.257)*.06),"#ffffff"]),v=_t([...S,[qt(.036,0,.215,0,4),"#ffc845"],[Et(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),M=[],E=[];for(;M.length<620*t;){let O=i()*960-30,I=i()*600-20;Jd(O,I)&&M.push({x:mt(O),z:At(I),turn:i()*6,size:.8+i()*.7,color:i()>.5?"#86c955":"#a5dc67"})}for(;E.length<150*t;){let O=30+i()*840,I=30+i()*500;if(!Jd(O,I))continue;let B=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(i()*4)];for(let Q=0;Q<3;Q++)E.push({x:mt(O+i()*26),z:At(I+i()*20),turn:i()*6,size:.8+i()*.5,color:B})}e.add(Zi(b,jt({sway:.35,rim:.1}),M),Zi(v,jt({vertexColors:!0,sway:.16,rim:.1}),E));let P=Kd(sn);e.add(P);let R=_t([[new Qt(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[qt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[qt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(Zi(R,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([O,I,B],Q)=>({x:mt(sn.x+O),y:.05,z:At(sn.y+I),size:B,turn:Q*2}))));let A=_t([...[0,1,2].map(O=>[Et(.012,.018,.7+O*.12,(O-1)*.1,.35,O%2*.08,5),"#6fa650"]),...[0,1,2].map(O=>[new Rn(.04,.13,3,7).translate((O-1)*.1,.72+O*.1,O%2*.08),"#9b6a45"])]);e.add(Zi(A,jt({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([O,I],B)=>({x:mt(sn.x+O),z:At(sn.y+I),turn:B,size:1}))));let U=[0,1,2].map(O=>{let I=new bt(l["prop-fish"],r);return I.scale.setScalar(1.05-O*.15),e.add(I),I}),N=[];for(let[O,I]of Object.entries(Xn)){let B=new bt(Rv(O),r);B.position.set(mt(I.x),0,At(I.y)),e.add(B);for(let Q=0;Q<I.capacity;Q++){let ft=yl(I,Q,I.capacity);N.push({x:mt(ft.x),z:At(ft.y),color:I.color})}}e.add(Zi(Cv("#fff1dc"),r,N.map(({color:O,...I})=>I)));let z=Iv(n);e.add(z.group,Lv(n));let H=new bt(_t([[pt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[pt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[pt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[pt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(O=>[[pt(.09,.42,.46,O,.21,0,.03),"#96633f"],[pt(.09,.66,.08,O,.72,-.31,.03),"#96633f"]])]),r);H.position.set(mt(415),0,At(80));let q=new bt(_t([[Et(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[Et(.15,.18,.1,0,.05,0,12),"#5c5a63"],[Et(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[Et(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);q.position.set(mt(448),0,At(78));let V=new bt(new ue(.14,12,9).translate(0,2.12,0),new en({color:"#ffe9a3"}));return V.position.copy(q.position),e.add(H,q,V),e.traverse(O=>{O.isMesh&&(O.matrixAutoUpdate=U.includes(O)||O===z.heart,O.updateMatrix())}),{group:e,update(O,I){U.forEach((Q,ft)=>{let Y=O/(4200+ft*900)+ft*2.1,W=.42+ft*.16;Q.position.set(mt(sn.x)+Math.cos(Y)*sn.rx/xe*W,-.1,At(sn.y)+Math.sin(Y)*sn.ry/xe*W),Q.rotation.y=-Y+Math.sin(O/160+ft)*.12});let B=I.houseActive?1.35+Math.abs(Math.sin(O/170))*.35:1.35+Math.sin(O/900)*.04;z.heart.scale.setScalar(B),z.glass.color.set(I.houseActive||I.visitors.length?"#ffd978":"#9fd8e0")}}}var Qa=1e3,_i={left:Le.left-Qa,top:Le.top-Qa,width:Le.right-Le.left+Qa*2,height:Le.bottom-Le.top+Qa*2},Nv=(n,t)=>Tn.some(e=>Math.abs(n-e.x)<122&&Math.abs(t-e.y-31)<123)||Math.abs(n-Ss.x)<100&&Math.abs(t-Ss.y)<84,Uv=(n,t,e=1.16)=>Math.hypot((n-hn.x)/hn.rx,(t-hn.y)/hn.ry)<e,Fv=(n,t)=>n>-14&&n<gi+14&&t>-14&&t<xi+14;function Ov(n){let t=n<1?16:12,e=Math.ceil(_i.width/t),i=Math.ceil(_i.height/t),s=new Uint8Array(e*i*4),r=Object.fromEntries(Object.entries(ci).map(([u,{color:f}])=>[u,new Gt(f).convertLinearToSRGB().toArray()])),a=Object.values(ci).filter(({r:u})=>u),o=(u,f,d)=>{let p=Math.min(1,Math.max(0,(d-u)/(f-u)));return p*p*(3-2*p)},l=Qe(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let u=0;u<i;u++)for(let f=0;f<e;f++){let d=_i.left+(f+.5)*t,p=_i.top+(u+.5)*t,y=[0,0,0],m=(u*e+f)*4,g=Math.sin(p/130)*46,x=Math.sin(d/150)*46;for(let[S,v]of c)r[ws({x:d+S+g,y:p+v+x})].forEach((M,E)=>{y[E]+=M/c.length});let _=(.97+l()*.05)*255,b=.8*Math.max(0,...a.map(S=>1-o(S.r*.5,S.r+24,Math.hypot(d-S.x,p-S.y))));for(let S=0;S<3;S++)s[m+S]=Math.min(255,y[S]*_*(1+b*.05)+b*[13,13,4][S]);s[m+3]=Math.min(255,Mr(d,p,128)*2)}let h=new is(s,e,i);return h.magFilter=h.minFilter=Pn,h.needsUpdate=!0,h}function Bv(){let n=Qe(5),t=new Uint8Array(256*256*4);for(let i=0;i<t.length;i+=4)t.fill(n()*256,i,i+4);let e=new is(t,256,256);return e.wrapS=e.wrapT=ba,e.magFilter=e.minFilter=Pn,e.needsUpdate=!0,e}function zv(n){let t=new Pi({color:"#ffffff"}),e={value:Ov(n)},i={value:Bv()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=i,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${xe}. + vec2(${gi/2}., ${xi/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${_i.left}., ${_i.top}.)) / vec2(${_i.width}., ${_i.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${hn.x}., ${hn.y}.)) / vec2(${hn.rx}., ${hn.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${Zr-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${Es.base}.${Es.waves.map(([u,f])=>` + sin(at.x / ${f}.) * ${u}.`).join("")}), distance(at, vec2(${Je.x}., ${Je.y}.)) - ${Je.r}.);
        float dry = smoothstep(${Zr-40}., ${Zr+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,a,o]=[mt(_i.left),mt(_i.left+_i.width),At(_i.top),At(_i.top+_i.height)],l={x:11.2,z:6.9},c=new bt(Ka([[s,r,a,-l.z],[s,r,l.z,o],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,u,f,d])=>new nn(u-h,d-f).rotateX(-Math.PI/2).translate((h+u)/2,0,(f+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function Hv(){let n=Qe(31),t=[],e=ci.beach.tree;for(let i=Le.top-560;i<Le.bottom+380;i+=84)for(let s=Le.left-620;s<Le.right+620;s+=92){if(s>Le.left+10&&s<Le.right-10&&i>Le.top+10&&i<Le.bottom-10)continue;let r={x:s+(n()-.5)*60,y:i+(n()-.5)*54,size:1+n()*.5,turn:n()*6.28},a=ci[ws(r)].tree??"leafy";(a!==e||r.y<On(r.x)-90)&&t.push({...r,kind:a})}return t}var kv=()=>_t([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([n,t,e,i],s)=>{let r=(s-2)*.035,a=[];for(let o=0;o<e;o+=.55)a.push([new Qt(i*.93,i,.53,7,1,o+.55<e).translate(n+r*o,o+.27,t),s%2?"#8cc65a":"#7ab84e"],[new Qt(i*1.12,i*1.12,.05,7,1,!0).translate(n+r*o,o+.53,t),"#c5e08a"]);for(let o=0;o<7;o++){let l=o*2.4+s,c=e*(.52+o*.075),h=.24+o%3*.07;a.push([new ue(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(n+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),o%2?"#6fb34b":"#9bd062"])}return a})),Gv=()=>_t([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([n,t,e,i],s)=>[[new Qt(i*.9,i,e,4,1,!0).translate(n,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let a=r*1.7+s,o=e*(.55+r*.13);return[new kn(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-a).translate(n+Math.cos(a)*.3,o,t+Math.sin(a)*.3),r%2?"#6fb34b":"#9bd062"]})])),Vv=()=>_t([[new Qt(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,i)=>[new kn(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(i/7*6.283).translate(.92,2.62,0),i%2?"#58b26a":"#6cc77a"])]),Wv=8.5;function ii(n,t,e,{tall:i=2.6,wide:s=1.4,far:r=!1}={}){let a=(m,g,x,_)=>{let b=new Ye(m,hi(g),_);return b.customDepthMaterial=qn.repeated,b.frustumCulled=!1,b.count=0,b.visible=!1,b.castShadow=!!x,b},o=n.map(([m,g,x])=>a(m,g,x,e)),l=r?n.map(([m,g,,x])=>a(x??m,g,!1,e*3)):[],c=new se,h=new Xe,u=new C(0,1,0),f=new C,d=new C,p=new Gt,y=new ui;return{meshes:[...o,...l],refill(m){let g=0,x=0;for(let _ of typeof t=="function"?t(m):t){let b=mt(_.x),S=At(_.y),v=_.size??1;if(Math.abs(b-m.x)>m.wide||S<m.z-m.deep||S>m.z+m.near)continue;y.center.set(b,i*v*.5,S),y.radius=Math.max(i*.5,s)*v+m.slack;let M=m.frustum.intersectsSphere(y),E=!r||Math.hypot(b-m.x,S-m.z)<Wv;if(!(!M&&!(r&&E&&o[0].castShadow))&&!(E?g>=e:x>=e*3)){c.compose(f.set(b,_.h??0,S),h.setFromAxisAngle(u,_.turn??0),d.setScalar(v));for(let P of E?o:l)P.setMatrixAt(E?g:x,c),_.color&&P.setColorAt(g,p.set(_.color));E?g++:x++}}for(let _ of o)_.count=g;for(let _ of l)_.count=x;for(let _ of[...o,...l])_.visible=_.count>0,_.visible&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,_.count*16),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.clearUpdateRanges(),_.instanceColor.addUpdateRange(0,_.count*3),_.instanceColor.needsUpdate=!0))}}}function Xv(){let t=Le.left-Qa,e=Le.right+Qa,i=Es.base-70,s=Le.bottom+1500,r=new In({uniforms:{uTime:ni,uAir:{value:new Gt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${xe}. + vec2(${gi/2}., ${xi/2}.);
        float line = at.y - (${Es.base}.${Es.waves.map(([o,l])=>` + sin(at.x / ${l}.) * ${o}.`).join("")});
        float tide = min(line, distance(at, vec2(${Je.x}., ${Je.y}.)) - ${Je.r}.);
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
      }`}),a=new bt(new nn((e-t)/xe,(s-i)/xe).rotateX(-Math.PI/2).translate(mt((t+e)/2),.02,At((i+s)/2)),r);return a.renderOrder=1,a}var qv=()=>{let n=[],t=0,e=0;for(let i=0;i<8;i++){let s=i*.035;n.push([new Qt(.13-i*.007,.15-i*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),i%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let i=0;i<8;i++){let s=i/8*6.283;for(let r=0;r<4;r++)n.push([new ue(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(i+r)%2?"#58b26a":"#6cc77a"])}for(let[i,s]of[[.14,.1],[-.12,.12],[.02,-.15]])n.push([qt(.11,t+i,e-.08,s,8),"#8a5a3a"]);return _t(n)},Yv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},Zv=[Bn.wall,...Object.values(Wi).flatMap(({yard:n})=>n?[n]:[])],$v=(n,t)=>Zv.some(([e,i,s,r])=>n>e-24&&n<s+24&&t>i-24&&t<r+40),Jv=[];function Cg(n,t,e,i){let r=new Map,a=(l,c)=>{let h=l*4096+c,u=r.get(h);return u||(u=[...o(l,c)],r.set(h,u.length?u:Jv)),u};function*o(l,c){let h=Qe(l*73856093^c*19349663^e*1e3),u=(l+h())*44,f=(c+h())*44,d=ws({x:u,y:f}),p=Yv[d];if(!p||Fv(u,f)||h()>e*p.many*t||Mr(u,f,40)<31||Uv(u,f)||Nv(u,f)||d==="park"&&($v(u,f)||Dd({x:u,y:f}).off<70))return;let y=p[n],m=new Gt(y[Math.floor(h()*y.length)]);for(let g=n==="bloom"?3:2;g;g--)yield{x:u+(h()-.5)*30,y:f+(h()-.5)*26,turn:h()*6,size:i*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),u=Math.min(12,l.near),f=Math.floor(Fi(l.x-c)/44),d=Math.ceil(Fi(l.x+c)/44),p=Math.floor(Cs(l.z-h)/44),y=Math.ceil(Cs(l.z+u)/44);for(let m=p;m<=y;m++)for(let g=f;g<=d;g++)yield*a(g,m)}}var Pg={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},Ig={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function Kv(n){let t=[],e=(Sn.bottom-Sn.top)/xe;for(let s=0;s*.32<e;s++)t.push([pt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([Et(.07,.08,.9,r,.1,s,8),"#96633f"],[qt(.085,r,.56,s,7),"#e8b679"]);let i=new bt(_t(t),n);return i.position.set(mt(Sn.x),0,At(Sn.top)),i.castShadow=i.receiveShadow=!0,i}function jv({x:n,y:t,turn:e,text:i}){let s=new Me;s.add(new bt(_t([...[-1.12,1.12].flatMap(a=>[[Et(.13,.16,2.3,a,1.15,0,10),"#b77d4f"],[qt(.2,a,2.36,0,10),"#e8b679"],[Et(.2,.24,.16,a,.08,0,10),"#96633f"]]),[pt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[pt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(a,o)=>[qt(.12+o%3*.03,-1.15+o*.165,2.2+Math.sin(o/14*Math.PI)*.22,o%2*.08-.04,8),o%4===1?"#ffb3cb":o%4===3?"#ffe07a":"#7dbf58"])]),jt({vertexColors:!0})));let r=$i(i,{width:384,height:88,font:"bold 46px system-ui"});for(let a of[0,Math.PI]){let o=new bt(new nn(1.76,.4),r);o.position.set(0,1.68,a?-.05:.09),o.rotation.y=a,s.add(o)}return s.position.set(mt(n),0,At(t)),s.rotation.y=e,s}function Lg(n,t,e,{detail:i=1}={}){let s=new Me,r=i<1?new Proxy(n.geometry,{get:(I,B)=>I[B+"-far"]??I[B]}):n.geometry,a=Ln(jt({vertexColors:!0})),o=Ln(jt({vertexColors:!0})),l=jt({vertexColors:!0}),c=Ln(jt({vertexColors:!0,sway:.02,rim:.3})),h=Ln(jt({vertexColors:!0,sway:.035,rim:.2})),u=[...ff,...Hv()],f=I=>u.filter(B=>B.kind===I),d=Et(.16,.24,.9,0,.4,0,9),p=Ka([-.06,0,.06].map((I,B)=>new _e(.026,.2+B%2*.1,3).translate(I,.1,B%2*.03))),y=_t([...Array.from({length:5},(I,B)=>[new ue(.056,5,2).scale(1,.45,1).translate(Math.cos(B*1.257)*.065,.22,Math.sin(B*1.257)*.065),"#ffffff"]),[qt(.038,0,.235,0,4),"#ffc845"],[Et(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],x=[],_=Qe(23);for(let{x:I,y:B,r:Q}of Object.values(ci))if(Q)for(let ft=0;ft<16;ft++){let Y=_()*6.28,W=Q+8+_()*46,ct={x:I+Math.cos(Y)*W,y:B+Math.sin(Y)*W*.96,turn:_()*6,size:.5+_()*.6};Mr(ct.x,ct.y)>46&&(ft%3?g:m).push(ct)}for(let I=0;I<40;I++){let B=Le.left+60+_()*(Le.right-Le.left-120);m.push({x:B,y:On(B)+14+_()*26,turn:_()*6,size:.35+_()*.55})}for(let I=0;I<22;I++){let B=I/22*6.283+_()*.2;m.push({x:Je.x+Math.cos(B)*(Je.r+6),y:Je.y+Math.sin(B)*(Je.r+4),turn:_()*6,size:.45+_()*.5})}for(let I=0;I<34;I++){let B=I/34*6.283;m.push({x:hn.x+Math.cos(B)*(hn.rx+14),y:hn.y+Math.sin(B)*(hn.ry+12),turn:_()*6,size:.5+_()*.45})}for(let I of f("shroom"))for(let B=0;B<3;B++){let Q=_()*6.28;x.push({x:I.x+Math.cos(Q)*40,y:I.y+Math.sin(Q)*36,turn:Q,size:.9+_()*1.3})}let b=I=>n.geometry[I+"-far"],S={far:!0,tall:3.4,wide:1.6},v=[r["prop-trunk"],a,!0,b("prop-trunk")],M=[ii([[d,E(),!0,d],[r["prop-pine"],c,!0,b("prop-pine")]],f("pine"),60,S),ii([[kv(),h,!0,Gv()]],f("bamboo"),50,{...S,tall:4}),ii([v,[r["prop-maple"],c,!0,b("prop-maple")]],f("maple"),60,S),ii([[r["prop-shroom"],o,!0,b("prop-shroom")]],f("shroom"),50,S),ii([[r["prop-acacia"],c,!0,b("prop-acacia")]],f("acacia"),40,S),ii([v,[r["prop-leafy"],c,!0,b("prop-leafy")]],f("leafy"),50,S),ii([[qv(),c,!0,Vv()]],[...f("palm"),{x:Je.x-34,y:Je.y-30,size:1.15,turn:1},{x:Je.x+38,y:Je.y-14,size:.95,turn:4}],30,S),ii([[b("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),ii([[b("prop-bush"),jt({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),ii([[r["prop-morel"],l,!1]],x,60,{tall:.8,wide:.4}),ii([[p,jt({sway:.3,rim:.1}),!1]],Cg("tuft",i,.5,1.05),900,{tall:.3,wide:.2}),ii([[y,jt({vertexColors:!0,sway:.16,rim:.1}),!1]],Cg("bloom",i,.13,1),320,{tall:.3,wide:.2})];function E(){return Ln(jt({color:"#94694c"}))}for(let{meshes:I}of M)s.add(...I);let P=Xv();s.add(zv(i),Kd(hn),P,Kv(l));let R=[{x:li.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:li.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:li.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:li.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let I of R)s.add(jv(I));let A=[0,1,2,3].map(I=>{let B=new bt(r["prop-fish"],l);return B.scale.setScalar(1.5-I*.2),B.visible=!1,s.add(B),B});t.add(s);let U={x:1e9,z:1e9},N=new di,z=new se,H=1.7,q=[],V=new Gt(Pg.village),O=new Gt;return{group:s,air:V,update(I,B,Q,ft,Y,W){let ct={x:Q.x,z:Q.z,...W,tilt:Q.tilt??0,slack:H};Q.reach&&Object.assign(ct,{wide:Q.reach,deep:Q.reach,near:Q.reach});let St=Math.hypot(ct.x-U.x,ct.z-U.z);if((!q.length&&(St>1.3||Math.abs(ct.wide-U.wide)>.8||Math.abs(ct.tilt-U.tilt)>.06)||St>4)&&(Object.assign(U,ct),ct.frustum=N.setFromProjectionMatrix(z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),q=M.map(at=>()=>at.refill(ct)),St>4||Q.filming)){for(let at of q)at();q=[]}for(let at of q.splice(0,3))at();let Bt=ws({x:Fi(Q.x),y:Cs(Q.z)});if(V.lerp(O.set(Pg[Bt]),1-Math.exp(-I*1.4)),P.material.uniforms.uAir.value.copy(V),P.visible=Q.z>20||Q.reach>40,!ft&&Ig[Bt]&&Math.random()<I*(Bt==="maple"?9:5)){let at=Ig[Bt],Ht=at[Math.floor(Math.random()*at.length)],Nt=Q.x+(Math.random()-.4)*16,Rt=Q.z+(Math.random()-.6)*10;Bt==="mushroom"?e.add("puff",Nt,.3+Math.random()*1.6,Rt,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:Ht}):e.add("flake",Nt,5,Rt,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:Ht})}Math.abs(Q.x-mt(hn.x))<20&&A.forEach((at,Ht)=>{let Nt=B/(5200+Ht*1100)+Ht*1.7,Rt=.3+Ht*.15;at.position.set(mt(hn.x)+Math.cos(Nt)*hn.rx/xe*Rt,-.12,At(hn.y)+Math.sin(Nt)*hn.ry/xe*Rt),at.rotation.y=-Nt});let It=Math.abs(Q.x-mt(hn.x))<20;for(let at of A)at.visible=It}}}var si=6e4,Ks={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:si},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*si},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*si},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*si},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*si},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*si},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*si},sweetpotato:{label:"Khoai lang",icon:"\u{1F360}",seed:3,sell:9,grow:3.5*si},chili:{label:"\u1EDAt",icon:"\u{1F336}\uFE0F",seed:4,sell:12,grow:5*si},pineapple:{label:"D\u1EE9a",icon:"\u{1F34D}",seed:7,sell:19,grow:8*si},dragonfruit:{label:"Thanh long",icon:"\u{1F409}",seed:9,sell:28,grow:12*si},lavender:{label:"O\u1EA3i h\u01B0\u01A1ng",icon:"\u{1FABB}",seed:4,sell:10,grow:4.5*si,calm:!0},grape:{label:"Nho",icon:"\u{1F347}",seed:14,sell:13,grow:5*si,place:"vine",harvests:3},passion:{label:"Chanh d\xE2y",icon:"\u{1F7E3}",seed:18,sell:18,grow:7.5*si,place:"vine",harvests:3},orange:{label:"Cam",icon:"\u{1F34A}",seed:45,sell:6,grow:20*si,place:"tree",gives:4},mango:{label:"Xo\xE0i",icon:"\u{1F96D}",seed:60,sell:8,grow:20*si,place:"tree",gives:4}},Qv=3;var t3=Object.fromEntries(Object.entries(Ks).filter(([,{place:n}])=>n!=="tree").map(([n,{label:t,icon:e,sell:i}])=>["giant-"+n,{label:t+" kh\u1ED5ng l\u1ED3",icon:"\u{1F31F}"+e,sell:i*Qv}])),jd={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12},coral:{label:"San h\xF4 r\u1EE5ng",icon:"\u{1FAB8}",sell:2,region:"reef"},pearl:{label:"Ng\u1ECDc trai",icon:"\u{1FAE7}",sell:3,region:"kelp"},oldcoin:{label:"\u0110\u1ED3ng ti\u1EC1n c\u1ED5",icon:"\u{1FA99}",sell:4,region:"wreck"},mountainherb:{label:"Th\u1EA3o m\u1ED9c n\xFAi",icon:"\u{1F331}",sell:2,region:"camp"},edelweiss:{label:"Hoa nhung tuy\u1EBFt",icon:"\u{1F4AE}",sell:2,region:"spring"},quartz:{label:"Th\u1EA1ch anh",icon:"\u{1F4A0}",sell:3,region:"cave"}},e3=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([n,[t,e]])=>["meat-"+n,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),t5={...Ks,...jd,...e3,...t3};var n3=6,ea=9,Sf=ea+2;var Qd=n=>n>=ea,tp=(n,t)=>Qd(t)||t<(n??n3);function ep(n,t){if(!n)return null;let{grow:e,place:i}=Ks[n.crop],s=n.auto||i==="tree",r=n.pest?e*n.pest:e,a=Math.min(r,n.growth+Math.max(0,(s?t:Math.min(t,n.wetUntil))-n.at)),o=a>=e,l=!!n.pest&&a>=r;return{growth:a,share:a/e,ripe:o,worm:l,dry:!o&&!s&&t>=n.wetUntil,left:e-a}}function Dg(n,t,e){if(!n)return e?"sow":null;let i=ep(n,t);return i.ripe?e?"harvest":null:i.worm?"worm":i.dry?"water":null}var Ji=(n,t,e,i,s=.16,r=.7,a="#6fb84d")=>[new ue(1,5,3).scale(s,.03,s*.4).translate(s*.8,0,0).rotateZ(r).rotateY(i).translate(n,t,e),a],fn=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),ls=(n,t,e,i,s=1,r=1,a=1)=>new ue(n,7,5).scale(s,r,a).translate(t,e,i),Ng=(n,t)=>()=>Array.from({length:16},(e,i)=>{let s=-.56+i%8*.16,r=i<8?.98:.56;return Ji(s,r,.02,i*2.1,.2,.5-i%3*.5,i%2?n:t)}),Ug=(n,t)=>()=>[[Et(.09,.14,.95,0,.47,0,7),"#94694c"],...[[0,1.62,0,.52],[.4,1.25,.1,.42],[-.4,1.28,-.05,.43],[.05,1.22,.38,.4],[-.05,1.25,-.38,.4]].map(([e,i,s,r],a)=>[new ue(r,9,7).translate(e,i,s),a%2?n:t])],Fg=(n,t,e)=>()=>fn(9,(i,s)=>{let r=.66-s%3*.06,a=1.08+s%3*.32;return[ls(.1,Math.sin(i)*r,a,Math.cos(i)*r,1,e,1),s%3?n:t]}),wf=[[0,0]],i3={carrot:[()=>fn(7,(n,t)=>Ji(0,.04,0,n,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new _e(.1,.26,7).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[ls(.1,0,.15,0),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>fn(9,(n,t)=>Ji(0,.08,0,n,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a")),()=>fn(5,n=>[new _e(.075,.15,6).rotateX(Math.PI).translate(Math.cos(n)*.22,.12,Math.sin(n)*.22),"#f0455a"]).concat(fn(5,n=>[new kn(.055).translate(Math.cos(n)*.22,.2,Math.sin(n)*.22),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[Et(.02,.03,.8,0,.4,0,5),"#b98350"],...fn(12,(n,t)=>Ji(0,.16+t*.05,0,n*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>fn(6,(n,t)=>[ls(.095,Math.cos(n)*.17,.24+t%3*.19,Math.sin(n)*.17),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]],!0],corn:[()=>[[Et(.035,.05,1.15,0,.57,0,6),"#7cbb52"],...fn(8,(n,t)=>Ji(0,.15+t*.11,0,n*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[ls(.05,0,1.18,0),"#f3d98b"]],()=>[0,2.6].flatMap((n,t)=>[[ls(.08,0,0,0,1,2,1).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(n),"#ffd447"],[ls(.075,0,0,0,1,1.3,1).rotateZ(-.3).translate(.085,.46+t*.2,0).rotateY(n),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]],!0],sunflower:[()=>[[Et(.03,.045,1.15,0,.57,0,6),"#6fae4a"],...fn(5,(n,t)=>Ji(0,.25+t*.15,0,n*2,.24,.3))],()=>[[new Qt(.15,.13,.08,11).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...fn(12,n=>[new kn(1).scale(.13,.06,.03).translate(.21,0,0).rotateZ(n).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]],!0],pumpkin:[()=>[...fn(7,(n,t)=>Ji(Math.cos(n)*.15,.1,Math.sin(n)*.15,n,.2,.3,t%2?"#5c9f48":"#78b95a")),[new Kt(.3,.02,4,12).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...fn(7,n=>[ls(.17,Math.cos(n)*.13,.2,Math.sin(n)*.13),n>3?"#f58a2e":"#ff9b3d"]),[Et(.025,.045,.14,0,.43,0,5),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>fn(8,(n,t)=>Ji(Math.cos(n)*.2,.08,Math.sin(n)*.2,n,.19,.25,t%2?"#4f9c4a":"#6cb65a")),()=>[[new ue(.27,13,9).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...fn(6,n=>[new Kt(.262,.022,3,9,Math.PI).rotateY(n/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]],sweetpotato:[()=>fn(9,(n,t)=>Ji(Math.cos(n)*.12,.07,Math.sin(n)*.12,n,.19,.2+t%3*.2,t%3?"#6aa84f":"#9a6aa8")),()=>fn(3,(n,t)=>[ls(.095,0,0,0,1.75,1,1).rotateY(n+.4).translate(Math.cos(n)*.2,.07,Math.sin(n)*.2),t?"#c5597c":"#b0486f"]),[[-.4,-.2],[.06,.2],[.42,-.18]]],chili:[()=>[[Et(.02,.03,.42,0,.21,0,5),"#7a9a48"],...fn(11,(n,t)=>Ji(0,.18+t%4*.09,0,n*3,.2,.35,t%2?"#4f9f48":"#70bb58"))],()=>fn(7,(n,t)=>[new _e(.042,.2,5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(n)*.2,.26+t%3*.1,Math.sin(n)*.2),t%4?"#f03b32":"#ff8a2e"]),[[-.42,-.2],[.02,-.22],[.42,-.16],[-.22,.24],[.24,.24]]],pineapple:[()=>fn(11,(n,t)=>[new _e(.045,.42,4).translate(0,.21,0).rotateZ(-.5-t%3*.28).rotateY(n*2).translate(0,.04,0),t%2?"#5b9d6a":"#7cb87a"]),()=>[[new ue(.15,8,7).scale(1,1.45,1).translate(0,.4,0),"#f2b23a"],...fn(9,(n,t)=>[new kn(.035).translate(Math.cos(n*2)*.145,.3+t%3*.1,Math.sin(n*2)*.145),"#d98a24"]),...fn(6,(n,t)=>[new _e(.035,.26,4).translate(0,.12,0).rotateZ(-.2-t%2*.35).rotateY(n).translate(0,.59,0),"#67ad5c"])],[[-.4,-.1],[.04,.14],[.44,-.12]]],dragonfruit:[()=>[[Et(.05,.06,.85,0,.42,0,6),"#a97a50"],...fn(7,(n,t)=>[new Kt(.26,.045,4,7,2.5).rotateY(-n).translate(Math.cos(n)*.24,.72+t%2*.08,Math.sin(n)*.24),t%2?"#4fa35c":"#6cbb68"])],()=>fn(5,(n,t)=>[[ls(.1,0,0,0,1,1.25,1),"#ff4f93"],...[0,2.1,4.2].map(e=>[new _e(.028,.13,4).rotateZ(-.7).rotateY(e).translate(Math.cos(e)*.09,.07,-Math.sin(e)*.09),"#b9e07a"])].map(([e,i])=>[e.translate(Math.cos(n)*.45,.5+t%2*.22,Math.sin(n)*.45),i])).flat(),[[-.34,0],[.36,.02]],!0],lavender:[()=>fn(8,(n,t)=>[new Qt(.008,.014,.4+t%3*.06,3,1,!0).translate(0,.2,0).rotateZ(-.22).rotateY(n),t%2?"#7fae6a":"#94bf7c"]),()=>fn(8,(n,t)=>[new kn(1).scale(.035,.13,.035).translate(0,.46+t%3*.06,0).rotateZ(-.22).rotateY(n),t%3?"#9a7be0":"#b79bf0"]),[[-.44,-.24],[0,-.26],[.44,-.24],[-.44,.24],[0,.22],[.44,.24]]],grape:[Ng("#5fa548","#86c25e"),()=>[-.45,-.12,.2,.5].flatMap((n,t)=>Array.from({length:7},(e,i)=>[new cr(.055).translate(n+[0,-.06,.06,-.03,.04,0,0][i],.82-[0,0,0,.08,.08,.15,.22][i]-t%2*.3,.1+i%2*.04),i%3?"#7a4fc0":"#9a72dc"])),wf,!0],passion:[Ng("#4f9a55","#79bd63"),()=>[[-.48,.82],[-.2,.42],[.05,.86],[.3,.4],[.52,.78]].flatMap(([n,t],e)=>[[ls(.1,n,t,.11),e%2?"#6f3d86":"#8a4fa0"],[new kn(.04).translate(n,t+.1,.11),"#a9cf6a"]]),wf,!0],orange:[Ug("#4f9f48","#6cb65a"),Fg("#ff9a2e","#ffb14d",1),wf,!0],mango:[Ug("#3f8f4c","#5fae5a"),Fg("#ffb52e","#ff8a4d",1.35),wf,!0]};function s3(n){let t=["\u{1F4A7}","\u{1F41B}","\u{1FAB5}","\u{1F331}",...Object.values(Ks).map(({icon:u})=>u)],e=Math.ceil(Math.sqrt(t.length)),i=96,s=document.createElement("canvas");s.width=s.height=e*i;let r=s.getContext("2d");r.strokeStyle="#8b6a4c",r.lineWidth=5,r.font="46px system-ui",r.textAlign="center",r.textBaseline="middle",t.forEach((u,f)=>{let d=f%e*i+48,p=Math.floor(f/e)*i+46;r.fillStyle="#fffdf6",r.beginPath(),r.arc(d,p,38,0,7),r.fill(),r.stroke(),r.fillStyle="#4b3a33",r.fillText(u,d,p+4)});let a=new Ai(s),o=new nn(1,1),l=new lr(new Float32Array(n*2),2);a.colorSpace=an,o.setAttribute("aCell",l);let c=new Ye(o,new In({uniforms:{uMap:{value:a},uSide:{value:e},uTime:ni},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,fragmentShader:`varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; 
#include <colorspace_fragment>
}`}),n);c.frustumCulled=!1,c.renderOrder=4,c.count=0;let h=new se;return{mesh:c,begin(){c.count=0},add(u,f,d,p){let y=t.indexOf(u),m=c.count++;l.setXY(m,y%e,Math.floor(y/e)),c.setMatrixAt(m,h.makeTranslation(f,d,p))},end(){c.visible=c.count>0,c.instanceMatrix.needsUpdate=l.needsUpdate=!0}}}function r3(){let n=new Me,t=jt({vertexColors:!0}),e=(s,r,a)=>{let o=new Gn([new Ft(-s/2,0),new Ft(s/2,0),new Ft(s*.34,r*.62),new Ft(0,r),new Ft(-s*.34,r*.62)]);return new Ci(o,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2)};n.add(new bt(_t([[pt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[pt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[pt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[pt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[pt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[pt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[pt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[pt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[pt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[pt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[Et(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new ue(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new Kt(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,a])=>[new Qt(.3,.3,.56,14).rotateZ(1.57).translate(s,r,a),"#f0cc6a"])]),t));let i=new bt(_t([...fn(4,s=>[pt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[qt(.13,0,0,.03,9),"#b98350"]]),t);return i.position.set(2.05,2.75,.5),n.add(i),n.position.set(mt(Ss.x),0,At(Ss.y)),{group:n,mill:i}}var a3=(n,t,e,i,s,r)=>new xn(n,t,e).translate(i,s,r),o3=()=>_t([[Et(.045,.05,1.5,0,.75,0,6),"#a97a50"],[Et(.035,.035,1.2,0,0,0,6).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[pt(.5,.56,.26,0,.86,0,.1,1),"#5f9fd0"],...[-.34,.34].map(n=>[pt(.44,.2,.22,n,1.02,0,.08,1),"#5f9fd0"]),[qt(.24,0,1.4,0,10),"#f4d9a0"],[Et(.42,.44,.04,0,1.55,0,13),"#dcae5c"],[Et(.16,.24,.24,0,1.68,0,10),"#e7bd6c"],...[.09,-.09].map(n=>[qt(.032,n,1.43,.22,5),"#4a3a33"]),[new _e(.035,.13,5).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[a3(.13,.13,.03,.12,.8,.14),"#ffd35e"]]);function Og(n,t){let e=new Me,i=jt({vertexColors:!0}),s=jt({vertexColors:!0,sway:.04}),r=Ln(jt({vertexColors:!0,sway:.02,key:"airy"})),a=_t([[pt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(B=>[new Qt(.05,.1,1.2,5,1,!0).rotateZ(Math.PI/2).scale(1,.8,1).translate(0,.11,B),"#ffffff"])]),o=_t([[pt(5.5,.05,5.45,0,.005,.775,.02),"#d9b878"],...[-1.93,3.48].map(B=>[pt(5.6,.1,.1,0,.06,B,.04),"#b98350"]),...[-1,1].map(B=>[pt(.1,.1,5.45,B*2.76,.06,.775,.04),"#b98350"])]),l=Tn.length*Sf,c=new Ye(o,hi(i),Tn.length),h=new Ye(a,jt(),Tn.length*ea),u=new Ye(_t([[Et(.62,.68,.12,0,.05,0,18),"#ffffff"],[new Kt(.64,.06,5,18).rotateX(Math.PI/2).translate(0,.1,0),"#d8c7a4"]]),h.material,Tn.length*2);h.receiveShadow=c.receiveShadow=u.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1;let f=new se,d=new Xe,p=new C(0,1,0),y=new Gt,m=new C,g=new C,x=(B,Q,ft,Y,W,ct,St)=>B.setMatrixAt(Q,f.compose(m.set(ft,Y,W),d.setFromAxisAngle(p,ct),g.setScalar(St)));Tn.forEach((B,Q)=>x(c,Q,mt(B.x),0,At(B.y),0,1));for(let B of[h,u])for(let Q=0;Q<B.instanceMatrix.count;Q++)B.setColorAt(Q,y);c.computeBoundingSphere(),e.add(c,h,u);let _=(B,Q,ft,Y=s)=>{let W=new Ye(B,Y,Q);return W.count=0,W.frustumCulled=!1,W.castShadow=!!ft,W.customDepthMaterial=qn.repeated,e.add(W),W},b={};for(let[B,[Q,ft,Y,W]]of Object.entries(i3)){let ct=(Ks[B].place==="tree"?2:ea)*Tn.length*Y.length,St=Ks[B].place==="tree"?r:s;b[B]={places:Y,meshes:[_(_t(Q()),ct,W,St),_(_t(ft()),ct,!1,St)]}}let S=_(_t([...[-.62,.62].map(B=>[Et(.035,.045,1.15,B,.57,0,6),"#a97a50"]),...[1.06,.62].map(B=>[new Qt(.02,.02,1.3,5,1,!0).rotateZ(Math.PI/2).translate(0,B,0),"#c89a66"])]),Tn.length*ea,!0),v=_(_t([[Et(.03,.04,.34,0,.17,0,6),"#8fa3b5"],[Et(.09,.05,.06,0,.36,0,8),"#5fb3f0"],[ls(.045,0,.42,0),"#ff9d4d"]]),Tn.length*ea),M=new Ye(_t([[Et(.02,.025,.14,0,.07,0,5),"#8ccb62"],Ji(0,.13,0,.3,.1,.4,"#93d468"),Ji(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);M.count=0,M.frustumCulled=!1;let E=_t([[Et(.04,.05,.8,0,.4,0,7),"#96633f"],[pt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),P=(B,Q,ft)=>{let Y=new Me,W=new bt(new nn(1.26,.32));return W.position.set(0,.86,.04),Y.add(new bt(E,i),W),Y.position.set(mt(B),0,At(Q)),Y.scale.setScalar(ft),Y.visible=!1,Y.face=W,e.add(Y),Y},R=Tn.map(({x:B,y:Q})=>P(B-88,Q-82,1)),A=P($s.x,$s.top-14,1.25),U=_(o3(),Tn.length,!0),N=s3(l);U.geometry.scale(.9,.9,.9),e.add(N.mesh);let{group:z,mill:H}=r3();e.add(M,z),z.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),t.add(e);let q=0,V=(B,Q,ft)=>Math.abs(B-ft.x)<Math.max(7+Math.max(0,ft.z-Q)*.4,ft.reach??0)&&Q-ft.z<5.5&&ft.z-Q<Math.max(13.5,ft.reach??0);function O(B,Q,ft,Y){let W=0,ct=0,St=0,Bt=0,It=0,at=0,Ht=Object.fromEntries(Object.keys(b).map(Rt=>[Rt,0]));R.forEach(Rt=>{Rt.visible=!1}),N.begin();let Nt=new Map(B.fields.map(Rt=>[Rt.field,Rt]));for(let Rt=0;Rt<Tn.length;Rt++){let{id:Ut,beds:nt=[],open:Pt,sprinklers:$=[],scarecrow:dt}=Nt.get(Rt)??{},X=Ut===ft&&Ut!==void 0;R[Rt].visible=Ut!==void 0&&V(mt(Tn[Rt].x),At(Tn[Rt].y),Y),dt&&x(U,at++,mt(Tn[Rt].x+96),0,At(Tn[Rt].y-84),-.25,.8);for(let j=0;j<Sf;j++){let tt=cf(Rt,j),ut=mt(tt.x),Tt=At(tt.y),Dt=Qd(j);if(!V(ut,Tt,Y)||!tp(Pt,j)&&!(X&&j===Pt))continue;let F=nt[j],ye=ep(F,Q),pe=Dt?u:h,he=Dt?St++:ct++,Lt=!tp(Pt,j);if(x(pe,he,ut,Lt?-.06:0,Tt,0,1),pe.setColorAt(he,y.set(Dt&&X?"#f0b04c":Lt?"#cbb98a":F?F.fed?ye.dry?"#8a5f45":"#67442f":ye.dry?"#b07b50":"#83593e":X?"#b98358":"#c0946a")),Lt){N.add("\u{1FAB5}",ut,.75,Tt);continue}if(!Dt&&$.includes(j)&&x(v,It++,ut+.62,.1,Tt-.46,0,1),!F){Dt&&X&&N.add("\u{1F331}",ut,.8,Tt);continue}let{place:Be}=Ks[F.crop],{places:ce,meshes:ge}=b[F.crop],L=F.times>0;Be==="vine"&&x(S,Bt++,ut,.1,Tt,0,1),ce.forEach(([vt,wt],Wt)=>{let Yt=(Rt*Sf+j)*1.3+Wt*2.1,xt=["sunflower","grape","passion"].includes(F.crop)?0:Yt;if(ye.share<.16&&!L){W<220&&x(M,W++,ut+vt,.14,Tt+wt,Yt,(.7+ye.share*4)*(Dt?2:1));return}let yt=(L?1:.38+.62*Math.min(1,ye.share*1.08))*(Dt?.76:1),Xt=Ht[F.crop]++,fe=F.big&&ye.ripe&&!Wt?1.9:1;x(ge[0],Xt,ut+vt,.13,Tt+wt,xt,yt),x(ge[1],Xt,ut+vt,.13,Tt+wt,xt,yt*fe*Math.min(1,Math.max(.001,(ye.share-.55)/.42)))});let T=Dg(F,Q,X),et={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:Ks[F.crop].icon}[T];et&&N.add(et,ut,Dt?1.95:1.25,Tt)}}N.end();for(let[Rt,{meshes:Ut}]of Object.entries(b))for(let nt of Ut)I(nt,Ht[Rt]);for(let[Rt,Ut]of[[M,W],[h,ct],[u,St],[S,Bt],[v,It],[U,at]])I(Rt,Ut);h.instanceColor.needsUpdate=u.instanceColor.needsUpdate=!0}function I(B,Q){B.count=Q,B.visible=Q>0,B.instanceMatrix.needsUpdate=!0}return{refresh(){q=0},update(B,Q,ft,Y,W,ct){let St=e.visible=ft.z>0&&ft.z<38&&ft.x>-28&&ft.x<32||ft.reach>40;if(H.rotation.z=B/1400,St&&B-q>400){q=B,O(Y,Q,ct,ft),A.visible=V(A.position.x,A.position.z,ft),A.face.text||(A.face.text="\u{1F34A} V\u01B0\u1EDDn c\xE2y",A.face.material=$i(A.face.text,{width:320,height:80,font:"bold 38px system-ui"}));for(let{id:Bt,field:It}of Y.fields){let at=Bt===ct?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":W.get(Bt)??"",{face:Ht}=R[It];Ht.text!==at&&(Ht.text=at,Ht.material.map?.dispose(),Ht.material.dispose(),Ht.material=$i(at,{width:320,height:80,font:"bold 38px system-ui"}))}}}}}var Mn={net:330,left:190,right:470,top:1520,bottom:1645};var Bg=({x:n,y:t},e=0)=>n>Mn.left-e&&n<Mn.right+e&&t>Mn.top-e&&t<Mn.bottom+e;var c5=5*6e4;var Oi={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},_l=Object.entries(Oi).flatMap(([n,{region:t,count:e}])=>Array.from({length:e},(i,s)=>({id:n+"-"+s,kind:n,region:t})));var np=9e3,zg=(n,t,e)=>Qe(n*7919+t*104729+e*31)();function Hg(n,t){let{region:e,kind:i}=_l[n],s=ci[e],r=zg(n,t,1)*Math.PI*2,a=Math.sqrt(zg(n,t,2))*(s.r-(Oi[i].big?55:20));return{x:s.x+Math.cos(r)*a,y:s.y+Math.sin(r)*a}}function Tf(n,t){let e=t+n*2371,i=Math.floor(e/np),s=e-i*np,r=Hg(n,i),a=Hg(n,i+1),o=Math.hypot(a.x-r.x,a.y-r.y),l=Oi[_l[n].kind].pace,c=Math.min(np*.8,o/l*1e3),h=Math.min(1,s/c),u=h<1;return{x:r.x+(a.x-r.x)*h,y:r.y+(a.y-r.y)*h,vx:(a.x-r.x)/(o||1),vy:(a.y-r.y)/(o||1),speed:u?o/c*1e3:0}}var kg=15e4;function l3(n,t){let e=Qe(4712+t.length*97+t.charCodeAt(0)),i=ci[t],s=[];for(let r=0;s.length<8&&r<600;r++){let a=Math.round(i.x+(e()-.5)*1300),o=Math.round(i.y+(e()-.5)*760);!uf(a,o)||ws({x:a,y:o})!==t||!(i.zone==="deep"?qm:ef)(a,o)||s.some(l=>Math.hypot(l.x-a,l.y-o)<150)||s.push({x:a,y:o,kind:n,region:t})}return s}var Ml=(()=>{let n=Qe(4711),t=[];for(let[e,{region:i}]of Object.entries(jd)){if(!i)continue;let s=ci[i];if(s.zone){t.push(...l3(e,i));continue}for(let r=0,a=0;a<(i==="beach"?5:9)&&r<400;r++){let o=n()*Math.PI*2,l=60+n()*400,c=Math.round(s.x+Math.cos(o)*l),h=Math.round(s.y+Math.sin(o)*l);i==="beach"&&(h<1450||Ui({x:c,y:h})||Bg({x:c,y:h},20)||Math.abs(c-Sn.x)<50)||!uf(c,h)||t.some(u=>Math.hypot(u.x-c,u.y-h)<70)||(t.push({x:c,y:h,kind:e,region:i}),a++)}}return t})();function Gg(n,t){let e=Math.floor((t+n*13007)/(ci[Ml[n].region].zone?kg*2.4:kg));return{cycle:e,kind:Qe(n*599+e*8191)()<.09?"crystal":Ml[n].kind}}var c3=900;var Vg=n=>n/c3*1e3;function Wg(n,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...Tf(n,t),speed:0,gone:!0};let i=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!i||t<i.start||t>=i.back)return Tf(n,t);let s=t<i.end,r=s?i.to:Tf(n,i.back),a=s?i:i.to,o=s?i.start:i.end,l=s?i.end:i.back,c=(t-o)/(l-o),h=Math.hypot(r.x-a.x,r.y-a.y);return{x:a.x+(r.x-a.x)*c,y:a.y+(r.y-a.y)*c,vx:(r.x-a.x)/(h||1),vy:(r.y-a.y)/(h||1),speed:h/(l-o)*1e3,scared:s}}var h3={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},Xg=(n,t,e,i)=>new ue(n,12,9).translate(t,e,i);function qg(n,t){let e=Ln(jt({vertexColors:!0,rim:.3})),i=_l.map(({id:s,kind:r},a)=>{let o=h3[r],l=new Me,c=R=>n.geometry["beast-"+r+"-"+R],h=(R,A)=>{let U=new bt(c(R),e);return U.castShadow=!0,A.add(U),U},u=h("body",l),f=h("head",l);f.position.set(...o.neck);let[d,p,y,m]=o.eyes,[g,x,_]=o.blush,b=new bt(Js("eyes-"+r,()=>[1,-1].flatMap(R=>[[Xg(m,R*d,p,y).scale(1,1,1),"#33262b"],[Xg(m*.36,R*d-m*.25,p+m*.42,y+m*.78),"#ffffff"],[new ue(1,10,6).scale(m*1.1,m*.65,m*.5).translate(R*g,x,_),"#ff9d94"]])),e);f.add(b);let[S,v,M,E]=o.legs,P=(r==="monkey"?[[1,M],[-1,M]]:[[1,M],[-1,M],[1,E],[-1,E]]).map(([R,A])=>{let U=h("leg",l);return U.position.set(R*S,v,A),U.castShadow=v>.3,U});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:a,root:l,body:u,head:f,legs:P,heading:a,phase:0,happy:0,look:0}});return{list:i,cheer(s,r){let a=i.find(o=>o.id===s);return a&&(a.happy=r+2200),a},update(s,r,a,o,l,c,h,u){for(let f of i){let d=Wg(f.index,a,h.beasts[f.id]),p=mt(d.x),y=At(d.y),{root:m,head:g,legs:x,kind:_}=f;if(f.x=d.x,f.y=d.y,m.visible=!d.gone&&Math.abs(p-o.x)<20&&Math.abs(y-o.z)<24,u(f.id,a)&&m.visible&&(f.born=r),!m.visible)continue;let{tall:b,big:S}=Oi[_],v=d.speed>0,M=r<f.happy,E=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,P=v?Math.atan2(d.vx,d.vy):M&&l?Math.atan2(l.x-d.x,l.y-d.y):f.heading;f.heading+=Math.atan2(Math.sin(P-f.heading),Math.cos(P-f.heading))*(1-Math.exp(-s*(S?3.5:7))),f.phase+=s*(v?d.speed/(S?9:6.5):0);let R=Math.sin(f.phase),A=r/1e3+f.index*1.7;x.forEach((O,I)=>{O.rotation.x+=((v?R*(I===0||I===3?.5:-.5):0)-O.rotation.x)*Math.min(1,s*12)});let U=M?Math.abs(Math.sin(r/150))*(S?.12:.3):v?Math.abs(R)*.04:0;m.position.set(p,U,y),m.rotation.set(0,f.heading,v?R*.025:0);let N=(r-(f.born??-9999))/420,z=f.size??=m.scale.x;m.scale.setScalar(z*(N<1?Math.max(.05,N*(2-N)):1));let H=1+Math.sin(A*2)*.012;f.body.scale.set(H,H,1);let q=E&&!v?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-f.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-f.heading)))):Math.sin(A*.6)*.25;f.look+=(q-f.look)*Math.min(1,s*4);let V=!v&&!E&&Math.sin(A*.35)>.55&&_!=="monkey"&&_!=="giraffe"?.45:0;g.rotation.y=f.look,g.rotation.x+=((M?-.18+Math.sin(r/110)*.12:V+Math.sin(A*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=M?Math.sin(r/130)*.1:0,c.add(p,y,S?1.25:b>1.2?.62:.5)}}}}var Af={puff:130,heart:48,flake:180};function Rf(n,t){let e=new nn(.11,.07),i={puff:new Ye(new ue(.1,9,7),jt({rim:.1}),Af.puff),heart:new Ye(n.geometry["prop-heart"],new en({vertexColors:!0}),Af.heart),flake:new Ye(e,new en({side:on}),Af.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(i))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(Gr),t.add(d);let r=new se,a=new Xe,o=new An,l=new C,c=new C,h=new Gt;function u(d,p,y,m,{vx:g=0,vy:x=0,vz:_=0,life:b=1,size:S=1,color:v="#ffffff",gravity:M=0,drag:E=0,grow:P=0}={}){s[d].length>=Af[d]&&s[d].shift(),s[d].push({x:p,y,z:m,vx:g,vy:x,vz:_,life:b,age:0,size:S,color:v,gravity:M,drag:E,grow:P,spin:Math.random()*6})}let f=d=>(Math.random()-.5)*2*d;return{add:u,dust(d,p,y=0){u("puff",d+f(.06),y+.06,p+f(.06),{vx:f(.25),vy:.35,vz:f(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},steam(d,p,y){u("puff",d,p,y,{vx:.12+f(.1),vy:.55,vz:f(.1),life:1.7,size:.55,color:"#ffffff",grow:1.5})},burst(d,p,y,m,g=9){for(let x=0;x<g;x++)u("puff",d,p,y,{vx:f(1.7),vy:.5+Math.random()*1.6,vz:f(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[x%m.length],gravity:3.4})},hearts(d,p,y,m=1){for(let g=0;g<m;g++)u("heart",d+f(.45),p+Math.random()*.3,y+f(.3),{vx:f(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,y,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let x=0;x<m;x++)u("flake",d+f(.7),p+Math.random()*.4,y+f(.5),{vx:f(.9),vy:1.5+Math.random()*1.6,vz:f(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,y){u("flake",d,p,y,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,y]of Object.entries(s)){let m=i[p];if(m.visible=y.length>0,!!m.visible){for(let g=y.length-1;g>=0;g--){let x=y[g];if(x.age+=d,x.age>=x.life||x.y<-.05){y.splice(g,1);continue}x.vy-=x.gravity*d;let _=Math.exp(-x.drag*d);x.vx*=_,x.vz*=_,x.drag&&(x.vy*=_),x.x+=x.vx*d,x.y+=x.vy*d,x.z+=x.vz*d}y.forEach((g,x)=>{let _=g.age/g.life,b=g.size*(1+g.grow*_)*Math.min(1,_*9,(1-_)*3.2);p==="flake"?o.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?o.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):o.set(0,0,0),m.setMatrixAt(x,r.compose(l.set(g.x,g.y,g.z),a.setFromEuler(o),c.setScalar(Math.max(.001,b)))),p!=="heart"&&m.setColorAt(x,h.set(g.color))}),m.count=y.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,y.length*g.itemSize),g.needsUpdate=!0)}}}}}var un=(n,t,e,i,s,r)=>{n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fillStyle=r,n.fill()};function to(n,t,e){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function na(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)n.bezierCurveTo(...t.slice(s,s+3).flat());n.lineCap="round",n.lineWidth=e,n.strokeStyle=i,n.stroke()}var L5=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function Yg(n,t,e,i,s){n.save(),n.translate(e,i),n.scale(s/48,s/48);let r="#443d32",a="#e6b954",o="#c95d47",l="#59845d";if(t==="bau")na(n,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),un(n,5,-16,4,2,l),un(n,0,-6,7,7,"#b3974e"),un(n,0,7,11,10,"#cfab54"),un(n,-2,-7,4,5,"#e4c572"),un(n,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])na(n,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,o);un(n,c*13,-7,5,5,o),to(n,[[c*17,-7],[c*18,-16],[c*12,-10]],o),to(n,[[c*13,-9],[c*10,-15],[c*10,-8]],o)}un(n,0,2,12,8,o),un(n,-2,0,7,4,"#df8060");for(let c of[-4,4])un(n,c,-5,1.6,1.8,r)}else if(t==="tom"){na(n,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])un(n,c,h,1.2,2.5,"#b9654f");to(n,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],o),un(n,-10,-7,5,4,"#e69578"),un(n,-12,-8,1.2,1.2,r),na(n,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,o)}else if(t==="ca")to(n,[[-8,0],[-18,-8],[-17,8]],"#458579"),to(n,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),un(n,2,0,13,8,"#75a894"),un(n,6,2,7,4,"#b5cba3"),un(n,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])un(n,c,-3+c/4,3,7,l);un(n,-1,3,11,8,"#cb8954"),un(n,-4,1,6,4,"#e0ae65"),un(n,8,-5,6,7,"#edc680"),un(n,8,-12,5,2.7,o),to(n,[[13,-6],[19,-4],[13,-2]],a),un(n,10,-7,1.2,1.2,r);for(let c of[-3,3])na(n,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])na(n,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),na(n,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),un(n,c*9,-3,5,3,"#bc885b");un(n,0,3,8,11,"#c39764"),un(n,0,9,5,4,"#ebd0a0");for(let c of[-3,3])un(n,c,1,1.3,1.6,r);un(n,0,8,2,1.6,r)}n.restore()}var ip=760,bl=390;var f3={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},Zg={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},Cf;function $g(n){if(Cf)return Cf;let t=jt({vertexColors:!0}),e=new Map,i=new bt(_t([[Et(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[Et(.036,.036,.2,0,.06,0,8),"#6b4a35"],[qt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new bt(_t([[Et(.075,.04,.8,0,.4,0,9),"#b98350"],[qt(.076,0,.8,0,9),"#cb9762"]]),t),r=new bt(_t([[Et(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[Et(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[Et(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[Et(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new Kt(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),a=new bt(_t([[Et(.19,.14,.2,0,.1,0,12),"#d9a45f"],[Et(.2,.2,.035,0,.2,0,12),"#b98048"],[new Kt(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[qt(.08,.07,.24,.03,8),"#f2503f"],[qt(.075,-.07,.24,.05,8),"#ff9b3d"],[qt(.07,0,.25,-.07,8),"#8fcb61"]]),t),o=new bt(_t([...[0,1,2,3,4].map(u=>[new ue(.09,9,7).scale(1,.5,1).translate(Math.cos(u*1.257)*.1,0,Math.sin(u*1.257)*.1),"#ff9dbb"]),[qt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new bt(_t([[Et(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new _e(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new bt(_t([[pt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(u=>[pt(.07,.012,.15,u,.012,0,.004),"#e88b72"])]),t),h=new bt(_t([[new Kt(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new Kt(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[Et(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(u=>[qt(.04,.2,u*.455,0,7),"#ffd35e"])]),t);return Cf={paint:t,rod:i,bow:h,club:s,can:r,blossom:o,pen:l,ticket:c,make(u){if(u==="\u{1F9FA}")return a.clone();if(u==="\u{1F338}"||u==="flower")return o.clone();let f={slipper:"slipper",poop:"poop"}[u]??f3[u];if(f)return new bt(n.geometry["prop-"+f],t);let d=Zg[u]?u:"\u{1F420}";if(!e.has(d)){let[p,y]=Zg[d];e.set(d,jt({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${y}), smoothstep(.36, .66, pale));`}))}return new bt(n.geometry["prop-fish"],e.get(d))}},Cf}var js={carry:n=>(n.rotation.set(1.15,.3,0),n.position.set(.02,.04,.2),n.scale.setScalar(1.45),n),haul:n=>(n.rotation.set(0,0,-.2),n.position.set(.06,-.34,0),n.scale.setScalar(1.35),n),rod:n=>(n.rotation.set(2.18,0,0),n.position.set(-.06,0,0),n),can:n=>(n.rotation.set(1.3,0,0),n.position.set(-.05,-.02,.12),n.scale.setScalar(1.35),n),club:n=>(n.rotation.set(2.5,0,0),n),bow:n=>(n.setRotationFromMatrix(new se().makeBasis(new C(0,-1,0),new C(0,0,1),new C(-1,0,0))),n.position.set(0,.6,.02),n.scale.setScalar(1.3),n),pen:n=>(n.rotation.set(.9,0,.4),n.position.set(-.05,-.02,.08),n)};var u3=["\u2660","\u2663","\u2666","\u2665"],d3=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],vr=.62;function Pf(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new Ai(i);return s.colorSpace=an,s.anisotropy=4,s}function p3(){let n=new Gn,t=.29,e=.41,i=.045;n.moveTo(-t+i,-e),n.lineTo(t-i,-e),n.quadraticCurveTo(t,-e,t,-e+i),n.lineTo(t,e-i),n.quadraticCurveTo(t,e,t-i,e),n.lineTo(-t+i,e),n.quadraticCurveTo(-t,e,-t,e-i),n.lineTo(-t,-e+i),n.quadraticCurveTo(-t,-e,-t+i,-e);let s=new Ho(n,4),r=s.attributes.uv,a=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,(a.getX(u)+t)/(2*t),(a.getY(u)+e)/(2*e));let o=s.clone().rotateY(Math.PI),l=(u,f)=>{u.fillStyle=f,u.fillRect(0,0,128,180)},c=new en({map:Pf(128,180,u=>{l(u,"#fff6df"),u.fillStyle="#d9606b",u.beginPath(),u.roundRect(9,9,110,162,12),u.fill(),u.fillStyle="#f2a0a4";for(let f=0;f<6;f++)for(let d=0;d<4;d++)u.beginPath(),u.arc(26+d*25,27+f*25,6,0,7),u.fill();u.fillStyle="#fff6df",u.beginPath(),u.arc(64,90,25,0,7),u.fill(),u.fillStyle="#d9606b",u.font="34px system-ui",u.textAlign="center",u.fillText("\u273F",64,102)})}),h=new Map;return u=>{if(u!==void 0&&!h.has(u)){let y=d3[Math.floor(u/4)],m=u3[u%4];h.set(u,new en({map:Pf(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=u%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(y,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let f=new Me,d=new bt(s,u===void 0?c:h.get(u)),p=new bt(o,c);return d.position.z=.004,f.add(d,p),f}}function Jg({library:n,items:t,contactShadows:e,lights:i}){let s=new ar;i(s).position.set(-4,7,7);let a=new Hn(30,ip/bl,.5,60);a.position.set(0,4.9,10.4),a.lookAt(0,.62,0),a.updateMatrixWorld();let o=e(s,12),l=Rf(n,s),c=p3(),h=new Me,u=new Me;s.add(h,u);let f=jt({vertexColors:!0}),d=new Ye(_t([[new ue(.62,26,10).scale(1,.16,1),"#ffffff"]]),jt({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,y=new Map,m=[],g=new Fr,x=new C,_=new se,b,S=[],v,M=new Map,E=1,P=new C,R=1,A=!1,U="",N=[],z,H,q=[],V="",O=0,I,B;function Q($,dt,X){return g.setFromCamera(new Ft($/ip*2-1,1-dt/bl*2),a),g.ray.intersectPlane(new ri(new C(0,1,0),-X),new C)}function ft(){if(h.clear(),!b)return;let $=Xn[b].color,dt=Q(380,120,vr),X=Q(380,{baucua:338,loto:252}[b]??304,vr);P=dt.clone().lerp(X,.5);let j=(X.z-dt.z)/2,tt=P.clone().project(a),ut=Q(b==="baucua"?606:590,(1-tt.y)/2*bl,vr).x,Tt=new Gt($),Dt="#"+Tt.clone().lerp(new Gt("#fff"),.28).getHexString(),F=new bt(_t([[Et(1,1.01,.14,0,0,0,64),"#b77a4a"],[Et(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[Et(.94,.94,.02,0,.075,0,64),Dt],[Et(.925,.925,.022,0,.076,0,64),$],[Et(.8,.8,.024,0,.0765,0,64),Dt],[Et(.79,.79,.026,0,.0768,0,64),$],[Et(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),f);F.scale.set(ut,1,j),F.position.set(P.x,vr-.09,P.z),h.add(F);let ye=Q(380,96,0),pe=Q(380,378,0),he=new bt(_t([[Et(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[Et(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[Et(.93,.93,.02,0,-.024,0,72),"#a9c481"],[Et(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),f),Lt=ye.z+(pe.z-ye.z)/2,Be=new C(0,0,Lt).project(a);if(he.scale.set(Q(738,(1-Be.y)/2*bl,0).x,1,(pe.z-ye.z)/2),he.position.z=Lt,h.add(he),R=Math.min(1.25,ut/3),b==="baucua"){I??=new qi(n,"panda",{seed:8}),I.dress({hat:"cone",top:"vest"});let ce=Q(380,122,0);I.root.position.set(ce.x,.12,ce.z),I.root.scale.setScalar(E*.96),s.add(I.root);let ge=Q(380,158,vr),L=new bt(_t([[Et(.62,.5,.07,0,.03,0,32),"#fff2d8"],[Et(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),f);L.position.copy(ge),h.add(L),B=new bt(_t([[new ue(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new Kt(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[qt(.09,0,.53,0),"#f4c65f"]]),f),B.userData.home=ge,h.add(B)}else I?.root.removeFromParent(),B=null}function Y(){a.updateMatrixWorld();let $=Q(380,318,0),dt=$.clone().applyMatrix4(a.matrixWorldInverse).z;E=.275*2*-dt*Math.tan(a.fov/2*Math.PI/180)/1.9,M=new Map(S.map(X=>{let j=Q(X.x,X.y,0),tt=X.y>300;return[X.id,{x:j.x,z:j.z,heading:tt?X.x>380?-.75:.75:Math.atan2(-j.x*.75,3.4-j.z*.4)}]})),ft(),U=V="",z=void 0}let W=$=>(y.has($)||y.set($,{}),y.get($));function ct(){y.clear();for(let $ of m)$.mesh?.removeFromParent();m.length=0,u.clear(),N=[],q=[],H=null,U=V="",z=void 0}function St($,dt,X){(b!==$||v?.round!==X?.round)&&ct();let j=$+JSON.stringify(dt.map(({id:ut,x:Tt,y:Dt})=>[ut,Tt,Dt])),tt=j!==St.layout;if(St.layout=j,b=$,S=dt,v=X,!b){for(let ut of p.values())ut.dispose();p.clear(),l.clear();return}tt&&Y()}function Bt($,dt){if(!S.some(j=>j.id===$.id))return;let X=W($.id);if(($.kind==="slam"||$.kind==="draw")&&(X.motion={start:dt,kind:$.kind}),$.kind==="draw"&&m.push({icon:"card",target:$.id,at:dt,duration:420,arc:.8}),$.kind==="mark"&&(X.writing=dt+850),$.kind==="emoji"&&(X.emoji={value:$.value,until:dt+2450,since:dt}),$.kind==="deal"){let j=Math.min(13,$.count);X.dealing=dt+650+j*$.targets.length*27;for(let tt=0;tt<j;tt++)$.targets.forEach((ut,Tt)=>m.push({icon:"card",id:$.id,target:ut,at:dt+130+(tt*$.targets.length+Tt)*27,duration:370,arc:.55}))}$.kind==="kinh"&&(X.cheering=dt+1350,X.since=dt,$.targets.forEach((j,tt)=>m.push({icon:"poop",id:$.id,target:j,at:dt+410+tt*410,duration:450,arc:1.3,hit:"poop"}))),$.kind==="prank"&&Object.hasOwn($r,$.action)&&(X.toss=dt,m.push({icon:$.action,id:$.id,target:$.target,at:dt+120,duration:470,arc:1.4,hit:$.action}))}function It($){let dt=b==="tienlen"&&v?.last?.cards||[],X=dt.join();if(X!==U){U=X;for(let Dt of N)Dt.mesh.removeFromParent();let j=M.get(v?.last?.id)??{x:0,z:3},tt=1.4*R*Math.min(1,2/a.aspect),ut=Q(380,228,vr),Tt=Math.min(.5*tt,4.4*R/Math.max(1,dt.length));N=dt.map((Dt,F)=>{let ye=c(Dt),pe=F-(dt.length-1)/2;return u.add(ye),{mesh:ye,from:j,size:tt,x:ut.x+pe*Tt,z:ut.z+Math.abs(pe)*.015,tilt:-pe*.035,order:F,at:$+F*28}})}for(let j of N){let tt=Math.min(1,Math.max(0,($-j.at)/330)),ut=1-(1-tt)**3;j.mesh.position.set(j.from.x+(j.x-j.from.x)*ut,vr+.26*j.size+j.order*.006+Math.sin(ut*Math.PI)*.9,j.from.z+(j.z-j.from.z)*ut),j.mesh.rotation.set(-.72,(1-ut)*5,j.tilt),j.mesh.scale.setScalar((.5+ut*.5)*j.size)}}function at($){let dt=b==="loto"&&v?.status==="playing"?v.called.at(-1):void 0;if(dt!==z&&(z=dt,H?.mesh.removeFromParent(),H=null,dt!==void 0)){let tt=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],ut=Pf(256,128,Dt=>{Dt.fillStyle=tt[dt%5],Dt.fillRect(0,0,256,128);for(let F of[64,192])Dt.fillStyle="#fffaf0",Dt.beginPath(),Dt.arc(F,64,37,0,7),Dt.fill(),Dt.fillStyle="#3a3340",Dt.font="bold 44px system-ui",Dt.textAlign="center",Dt.fillText(dt,F,80)}),Tt=new bt(new ue(.46,28,18).rotateY(Math.PI),new hr({map:ut,gradientMap:f.gradientMap}));u.add(Tt),H={mesh:Tt,born:$,map:ut}}if(!H)return;let X=($-H.born)/700,j=X<1?Math.abs(Math.cos(X*Math.PI*2.5))*(1-X)*1.5:0;H.mesh.position.set(P.x,vr+.46+j,P.z+.1),H.mesh.rotation.set(-.32,X<1?(1-X)*7:Math.sin($/900)*.16,0)}function Ht($,dt){if(b!=="baucua")return;let X=v?.phase==="shake",j=v?.phase==="result"&&v.dice,tt=B.userData.home,ut=X&&!A?Math.sin($/48):0,Tt=j?v.round+v.dice.join():"";if(Tt!==V){V=Tt,O=$;for(let ye of q)ye.removeFromParent();q=[],j&&(q=v.dice.map((ye,pe)=>{let he=Rt.get(ye)??Pf(128,128,ce=>{ce.fillStyle="#fff8e8",ce.fillRect(0,0,128,128),Yg(ce,ye,64,66,118)});Rt.set(ye,he);let Lt=new hr({map:he,gradientMap:f.gradientMap}),Be=new bt(Nt,Lt);return Be.userData={x:tt.x+(pe-1)*.78,z:tt.z+.12},u.add(Be),Be}))}let Dt=Math.min(1,($-O)/420),F=j?1-(1-Dt)**3:0;B.position.set(tt.x+ut*.14+F*1.7,tt.y+.08+Math.abs(ut)*.16+Math.sin(F*Math.PI)*.8,tt.z-F*.25),B.rotation.set(0,0,ut*.16-F*.3),q.forEach((ye,pe)=>{let he=Math.max(0,1-($-O-120-pe*90)/520);ye.position.set(ye.userData.x,tt.y+.36+Math.abs(Math.sin(he*7))*he*.8,ye.userData.z),ye.rotation.set(-.26+he*9,(pe-1)*-.1+he*7,0),ye.scale.setScalar(1.12)}),I.heading=0,I.update(dt,$,X?{kind:"shake",time:$}:j?{mood:"happy"}:{})}let Nt=new Ja(.56,.56,.56,3,.09),Rt=new Map;function Ut($){for(let dt=m.length-1;dt>=0;dt--){let X=m[dt];if($<X.at)continue;let j=M.get(X.id)??{x:P.x-1.3,z:P.z},tt=M.get(X.target),ut=($-X.at)/X.duration;if(!tt||ut>=1){X.mesh?.removeFromParent(),m.splice(dt,1),tt&&X.hit&&(W(X.target).impact={value:X.hit,since:$,until:$+1050},X.hit==="flower"?l.hearts(tt.x,1.7*E,tt.z,7):l.burst(tt.x,1.4*E,tt.z,X.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}X.mesh||(X.mesh=X.icon==="card"?c():t.make(X.icon),X.mesh.scale.setScalar(X.icon==="card"?.72:2.1),u.add(X.mesh));let Tt=ut*ut*(3-2*ut);X.mesh.position.set(j.x+(tt.x-j.x)*Tt,.95+Math.sin(ut*Math.PI)*X.arc,j.z+(tt.z-j.z)*Tt),X.icon==="card"?X.mesh.rotation.set(-1.3,0,ut*6):X.mesh.rotation.set(ut*8,ut*5,0)}}function nt($,dt){if($.fanCount===dt||($.fanCount=dt,$.fan?.removeFromParent(),$.fan=null,!dt))return;let X=new Me;for(let j=0;j<dt;j++){let tt=c(),ut=j-(dt-1)/2;tt.position.set(ut*.14,-Math.abs(ut)*.02,j*.008),tt.rotation.z=-ut*.17,X.add(tt)}X.scale.setScalar(.8),X.position.set(0,.55,.72),X.rotation.x=-.15,X.rotation.y=Math.PI,$.body.add(X),$.fan=X}function Pt($,dt){let X=new Set;o.begin(),b==="baucua"&&o.add(I.root.position.x,I.root.position.z,.8);let j=0;for(let tt of S){let ut=M.get(tt.id),Tt=W(tt.id);if(!ut)continue;X.add(tt.id);let Dt=p.get(tt.id);Dt&&Dt.animal!==tt.animal&&(Dt.dispose(),p.delete(tt.id),Dt=null),Dt||(Dt=new qi(n,tt.animal),s.add(Dt.root),p.set(tt.id,Dt)),Dt.root.position.set(ut.x,.12,ut.z),Dt.root.scale.setScalar(E),Dt.heading=ut.heading,Dt.dress(tt.outfit),Dt.fade(tt.online);let F=b!=="loto"&&b!=="baucua"&&v?.status==="finished"&&v.winners?.includes(tt.id),ye=v?.status==="playing",pe=ye&&v.hands?.[tt.id],he={};Tt.impact?.until>$?he={kind:Tt.impact.value==="flower"?"smitten":"splat",time:$-Tt.impact.since}:F&&!A?he={kind:"cheer",time:$}:Tt.cheering>$?he={kind:"cheer",time:$-Tt.since}:Tt.toss&&$-Tt.toss<430?he={kind:"toss",time:$-Tt.toss}:Tt.motion&&$-Tt.motion.start<650?he={kind:Tt.motion.kind,time:$-Tt.motion.start}:Tt.dealing>$?he={kind:"deal",time:$}:Tt.writing>$?he={kind:"write",time:$}:Tt.emoji?.until>$?he=Tt.emoji.value==="\u{1F44B}"?{kind:"wave",time:$}:Tt.emoji.value==="\u{1F389}"?{kind:"cheer",time:$-Tt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Tt.emoji.value]??"happy"}:ye&&v.turn===tt.id?he={kind:pe?"hold":"think",time:$}:pe?he={kind:"hold",time:$}:v?.status==="finished"&&v.winners?.length&&(he={mood:"sleepy"});let Lt=he.kind==="write"?"pen":"";Dt.gear!==Lt&&(Dt.gear=Lt,Dt.hold(Lt?js.pen(t.pen.clone()):null)),nt(Dt,he.kind==="hold"?Math.min(5,pe):0),Dt.update(dt,$,he),F&&Math.random()<dt*12&&l.confetti(ut.x,2.1*E,ut.z,2),o.add(ut.x,ut.z,.82*E+.1,.015);let Be=ye&&v.turn===tt.id,ce=Be?1.06+Math.sin($/240)*.04:1;d.setMatrixAt(j,_.makeScale(ce*E,1,ce*E).setPosition(ut.x,.06,ut.z)),d.setColorAt(j++,new Gt(Be?"#ffcf5c":"#f3e2bf")),tt.symbol=Tt.cheering>$?"\u{1F389} Kinh!":Tt.impact?.until>$?$r[Tt.impact.value].impact:Tt.emoji?.until>$?Tt.emoji.value:F?"\u{1F3C6}":""}d.count=j,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),o.end();for(let[tt,ut]of p)X.has(tt)||(ut.dispose(),p.delete(tt))}return{update:St,effect:Bt,resize($){Math.abs($-a.aspect)<.005||(a.aspect=$,a.updateProjectionMatrix(),b&&Y())},render($,dt){if(!b)return;let{now:X,delta:j}=dt;A=dt.still,Pt(X,j),It(X),at(X),Ht(X,j),Ut(X),l.update(j),dt.marks?.(S.map(tt=>{let ut=M.get(tt.id);return!tt.symbol||!ut?null:(x.set(ut.x,2.3*E,ut.z).project(a),{id:tt.id,text:tt.symbol,x:(x.x+1)*50,y:Math.max(4,(1-x.y)*50)})}).filter(Boolean)),$.setClearColor(0,0),$.render(s,a)}}}function Kg(n){let t=new Map,e=0;function i(a,o){let l=t.get(a);if(!l){let c=document.createElement("div");c.className="tag "+o,n.append(c),l={element:c,text:null},t.set(a,l)}return l.frame=e,l}let s=(a,o)=>{a.text!==o&&(a.text=o,a.element.textContent=o)},r=(a,o,l)=>{let c="translate3d("+o.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";a.spot!==c&&(a.element.style.transform=a.spot=c)};return{begin(){e++},name(a,o,l){let c=i("n"+a.id,"tag-name"+(l?" own":""));s(c,a.name),r(c,o.x,o.y),c.online!==a.online&&(c.online=a.online,c.element.style.opacity=a.online?"":".55")},speech(a,o,l,c,h){let u=i("s"+a,"tag-speech"+(c?" own":""));s(u,l),r(u,Math.max(88,Math.min(h-88,o.x)),Math.max(74,o.y-24))},mark(a,o,l,c){let h=i("m"+a,"tag-mark");s(h,l),r(h,o.x+(c?58:0),o.y-20)},place(a,o,l){let c=i("p"+a,"tag-place");s(c,l),r(c,o.x,o.y)},end(){for(let[a,o]of t)o.frame!==e&&(o.element.remove(),t.delete(a))},clear(){for(let{element:a}of t.values())a.remove();t.clear()}}}var jg={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var eo=.3,Qg=.52,bi=(n,t,e=.03,i=7)=>{let s=new C(...n),r=new C(...t);return new Qt(e,e,s.distanceTo(r),i).applyQuaternion(new Xe().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},t1=(n,t=.62)=>[[qt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,n),"#6b4a35"]],m3=_t([[new Kt(eo,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new Kt(eo-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(n=>[new Qt(.009,.009,eo*1.9,4).rotateX(n*Math.PI/4),"#e8e4d8"]),[qt(.05,0,0,0,7),"#c9c4b6"]]),g3=_t([[bi([-.1,0,0],[.1,0,0],.02),"#8a8794"],[bi([.1,0,0],[.1,.13,0],.017),"#8a8794"],[bi([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[pt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[pt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),n1={};function x3(n){let{frame:t,trim:e}=jg[n],i=n==="tandem"?.2:0,s=-Qg-i,r=Qg,a=[[bi([0,.3,s],[0,.62,s+.3],.03),t],[bi([0,.3,0],[0,.58,-.18],.034),t],[bi([0,.3,0],[0,.72,r-.16],.036),t],[bi([0,.58,-.18],[0,.7,r-.17],.03),t],[bi([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(o=>[bi([o,.3,r],[o*.5,.84,r-.2],.022),"#d8d4c8"]),[bi([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[bi([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(o=>[qt(.04,o,.95,r-.32,8),e]),...t1(-.18),...i?[...t1(-.62,.6),[bi([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[bi([0,.6,-.3],[0,.84,-.4],.02),t]]:[[pt(.26,.06,.36,0,.56,-.56,.03),e],[bi([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(o=>[new Kt(eo+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,o),e]),[qt(.055,0,.84,r-.1,8),"#fff6c8"]];return n==="basket"&&(a.push([Et(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[Et(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((o,l)=>a.push([qt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),o]))),i&&a.push([qt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),n1[n]??={body:_t(a),back:s,front:r}}var e1;function i1(n){e1??=jt({vertexColors:!0});let{body:t,back:e,front:i}=n1[n]??x3(n),s=new Me,r=l=>{let c=new bt(l,e1);return c.castShadow=!0,s.add(c),c};r(t);let a=[i,e].map(l=>{let c=r(m3);return c.position.set(0,eo,l),c}),o=r(g3);return o.position.set(0,.3,0),{id:n,root:s,spin:0,roll(l){this.spin+=l/eo;for(let c of a)c.rotation.x=this.spin;o.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var Qs={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Er={x:2590,r:1.75,low:.9,from:-212,to:-160},y3=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(n,t)=>{let e=t/12*Math.PI*2;return[Er.x-Math.sin(e)*Er.r*40,Er.from+(Er.to-Er.from)*t/12,Er.low+Er.r-Math.cos(e)*Er.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],s1=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],If=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},sp;function rp(){if(sp)return sp;let n=y3.map(([f,d,p,y])=>({p:[f/40,p,d/40],up:y??[0,1,0]})),t=n.length,e=[];for(let f=0;f<t;f++){let[d,p,y,m]=[-1,0,1,2].map(g=>n[(f+g+t)%t]);for(let g=0;g<40;g++){let x=g/40,_=x*x,b=_*x;e.push({p:p.p.map((S,v)=>.5*(2*p.p[v]+(y.p[v]-d.p[v])*x+(2*d.p[v]-5*p.p[v]+4*y.p[v]-m.p[v])*_+(3*p.p[v]-d.p[v]-3*y.p[v]+m.p[v])*b)),up:p.up.map((S,v)=>S+(y.up[v]-S)*x)})}}let i=0;e.forEach((f,d)=>{f.s=i;let p=e[(d+1)%e.length];i+=Math.hypot(...p.p.map((y,m)=>y-f.p[m]))});let s=1200,r=[];for(let f=0,d=0;f<s;f++){let p=f/s*i;for(;d<e.length-1&&e[d+1].s<=p;)d++;let y=e[d],m=e[(d+1)%e.length],g=(p-y.s)/((d+1<e.length?m.s:i)-y.s);r.push({p:y.p.map((x,_)=>x+(m.p[_]-x)*g),up:y.up.map((x,_)=>x+(m.up[_]-x)*g)})}let a=f=>r[(f+s)%s];r.forEach((f,d)=>{f.t=If(a(d+2).p.map((p,y)=>p-a(d-2).p[y]))});let o=r.map((f,d)=>{let p=a(d+14).t.map((y,m)=>y-a(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((f,d)=>{let p=Math.max(0,f.up[1]),y=f.up.map((g,x)=>g+o[d][x]*.75*p),m=If(s1(f.t,y));f.u=s1(m,f.t)});let l=r.reduce((f,{p:d},p)=>d[1]>r[f].p[1]?p:f,0),c=r[l].p[1],h=[0],u=i/s;for(let f=0;f<s;f++){let d=f*u,p=i-d,y=f<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[f].p[1]-(f-l)/s*.8)));y=Math.min(y,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[f]+u/y)}return sp={length:i,count:s,samples:r,times:h,duration:h[s]*1e3}}var r1=()=>rp();function ap(n){let{times:t,count:e,length:i}=rp(),s=n/1e3;if(s<=0)return 0;if(s>=t[e])return i;let r=0,a=e;for(;a-r>1;){let o=r+a>>1;t[o]<=s?r=o:a=o}return(r+(s-t[r])/(t[a]-t[r]))/e*i}function a1(n){let{length:t,count:e,samples:i}=rp(),s=(n%t+t)%t/t*e,r=Math.floor(s),a=s-r,o=i[r%e],l=i[(r+1)%e],c=h=>o[h].map((u,f)=>u+(l[h][f]-u)*a);return{p:c("p"),t:If(c("t")),u:If(c("u"))}}var o1=1.28,l1=n=>({car:Math.floor(n/2),side:n%2?-1:1}),Is=Array.from({length:6},(n,t)=>({x:2424+t*38.5,y:622,targetY:335}));var tA=5*6e4,op=(n,t)=>{let e=br(n),i=br(n+.01),s=Math.hypot(i.x-e.x,i.y-e.y);return{x:e.x+(i.y-e.y)/s*t,y:e.y-(i.x-e.x)/s*t}},c1=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([n,t])=>op(n,t)),Lf=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([n,t])=>({...op(n,t),r:25}));var eA=Array.from({length:6},(n,t)=>op(-.05-Math.floor(t/2)*.075,t%2?-17:17));var nA=og.bike;var Sr=8,M3=45e3,ia={x:3060,y:480,r:5.4,hub:6.7};function h1(n){let t=Math.max(0,Math.min(1,n/M3)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var lp=(n,t)=>{let e=t+n/Sr*Math.PI*2;return{x:Math.sin(e)*ia.r,h:ia.hub-Math.cos(e)*ia.r}},f1=n=>[0,1,Sr-1][Math.floor(n/2)],Bi={left:2562,top:712,right:2918,bottom:888};var iA=Array.from({length:6},(n,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((Bi.left+Bi.right)/2+Math.cos(e)*125),y:Math.round((Bi.top+Bi.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var u1=Array.from({length:15},(n,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var d1=[-34,0,34].map(n=>({x:Wi.toss.x+n,y:Wi.toss.y-18}));var cp=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],Df=(n,t,e=.05,i=6)=>{let s=new C(...n),r=new C(...t);return new Qt(e,e,s.distanceTo(r),i).applyQuaternion(new Xe().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},_3={t:[0,0,1],u:[0,1,0]};function b3(n){let{r:t,hub:e}=ia,i=new Me,s=new Me,r=mt(ia.x),a=At(ia.y);i.position.set(r,0,a);let o=[];for(let u of[-1,1]){for(let f of[-1,1])o.push([Df([f*2.6,0,u*.95],[0,e,u*.7],.12,8),"#fff6e8"],[Et(.32,.38,.16,f*2.6,.08,u*.95,10),"#e9e2cf"]);o.push([Df([-1.35,e*.48,u*.83],[1.35,e*.48,u*.83],.06),"#ff8fae"])}o.push([pt(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[pt(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new bt(_t(o),n),c=[[Et(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[qt(.34,0,0,.86,12),"#ff6f91"]];for(let u of[-.55,.55]){c.push([new Kt(t,.075,6,56).translate(0,0,u),"#ff6f91"],[new Kt(t*.62,.05,5,40).translate(0,0,u),"#7fd0e8"]);for(let f=0;f<Sr;f++){let d=f/Sr*Math.PI*2;c.push([Df([0,0,u],[Math.sin(d)*t,-Math.cos(d)*t,u],.045),"#fff6e8"],[qt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,u*1.12,7),cp[f%6]])}}for(let u=0;u<Sr;u++){let f=u/Sr*Math.PI*2;c.push([Df([Math.sin(f)*t,-Math.cos(f)*t,-.6],[Math.sin(f)*t,-Math.cos(f)*t,.6],.05),"#8a8794"])}s.add(new bt(_t(c),n)),s.position.y=e;let h=Array.from({length:Sr},(u,f)=>{let d=cp[f%6],p=new bt(_t([[new Qt(.62,.5,.5,14).translate(0,-.98,0),d],[new Kt(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[Et(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(y=>[Et(.03,.03,.85,Math.cos(y*1.571+.785)*.55,-.32,Math.sin(y*1.571+.785)*.55,5),"#fff6e8"]),[new _e(.8,.42,14).translate(0,.28,0),d],[qt(.09,0,.52,0,7),"#ffd35e"]]),n);return i.add(p),p});return i.add(l,s),i.traverse(u=>{u.castShadow=u.isMesh}),{group:i,spin:s,cars:h,x:r,z:a}}function v3(n,t){let e=new bt(_t([[pt(.86,.2,1.1,0,.22,0,.1),t],[new Rn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new Rn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(i=>[new Rn(.1,.95,4,8).rotateX(Math.PI/2).translate(i*.46,.16,0),"#4b4550"]),[pt(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[pt(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(i=>[qt(.085,i*.25,.38,.56,8),"#fff2a8"]),[new Kt(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[Et(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[qt(.07,0,1.9,-.5,7),"#ffd35e"]]),n);return e.castShadow=!0,e}var Yn={x:Wi.toss.x,y:465,top:.78};function E3(n){let t=mt(Yn.x),e=At(Yn.y),i=[[pt(3.1,.1,1.7,t,Yn.top-.05,e,.04),"#fff1cf"],[pt(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,a)=>[pt(.25,.7,1.57,t-1.25+a*.5,.35,e,.03),"#fff6e8"])];u1.forEach((r,a)=>{let o=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][a%3];i.push([Et(.095,.105,.22,o,Yn.top+.11,l,10),c],[Et(.036,.09,.1,o,Yn.top+.27,l,10),c],[Et(.036,.036,.12,o,Yn.top+.37,l,8),c],[Et(.044,.044,.04,o,Yn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])i.push([Et(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);i.push([pt(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)i.push([pt(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[qt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,a)=>{let o=t-1.25+a*.5,l=1.76,c=e-.93;i.push([qt(.15,o,l+.13,c,10),r],[qt(.14,o,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[qt(.055,o+h*.1,l+.48,c,7),r],[qt(.02,o+h*.05,l+.39,c+.145,5),"#33303a"]]),[qt(.045,o,l+.33,c+.14,7),"#fff6e8"])});let s=new bt(_t(i),n);return s.castShadow=s.receiveShadow=!0,s}function p1(n,t){let e=new Me,i=b3(n),s=E3(n),r=cp.map(v=>v3(n,v)),a=(Bi.right-Bi.left)/xe,o=(Bi.bottom-Bi.top)/xe,l={x:mt((Bi.left+Bi.right)/2),z:At((Bi.top+Bi.bottom)/2)},c=[[pt(a+.5,.05,o+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let v=0;v<9;v++)for(let M=0;M<4;M++)(v+M)%2&&c.push([pt(a/9,.052,o/4,l.x+(v-4)*a/9,.012,l.z+(M-1.5)*o/4,.01),"#6b7a99"]);let h=new bt(_t(c),n);h.receiveShadow=!0;let u=new Ye(new Kt(.135,.026,7,20).rotateX(Math.PI/2),n.clone(),40),f=new Gt;u.material.vertexColors=!1;for(let v=0;v<40;v++)u.setColorAt(v,f.set(["#ff5d7a","#ffb52e","#4fb0ea"][v%3]));u.count=0,u.frustumCulled=!1,u.castShadow=!0,u.customDepthMaterial=qn.repeated,e.add(i.group,s,h,u,...r);let d=new se,p=new Xe,y=new An,m=new C(1,1,1),g=new C,x=new WeakSet,_=0,b=[],S=({x:v,y:M},E)=>g.set(mt(Yn.x)+v,E,At(Yn.y)-M);return{group:e,karts:r,moving:[i.spin,...i.cars,...r,u],get cars(){return b},aimPoint:v=>S(v,Yn.top+.36).clone(),seat(v,M){if(v.fun?.kind==="wheel"&&v.fun.seat!==void 0){let{x:P,h:R}=lp(f1(v.fun.seat),_);return{rails:_3,position:new C(i.x+P+(v.fun.seat%2?.24:-.24),R-.72,i.z)}}let E=v.fun?.kind==="karts"&&b.find(({id:P})=>P===v.id);return E?{rails:{t:[Math.sin(E.a),0,Math.cos(E.a)],u:[0,1,0]},position:new C(mt(E.x)-Math.sin(E.a)*.12,.3,At(E.y)-Math.cos(E.a)*.12),hits:E.hits}:null},shot(v,M,E,P){let{kind:R}=v.fun,A=Math.max(1,1.75/E);if(R==="wheel"){let{position:U}=this.seat(v);if(!M)return{eye:new C(i.x,7,i.z+21*A),look:new C(i.x,6.2,i.z),fov:38,reach:26,far:!0};let N=-2.05+Math.sin(P/9e3)*.75;return{eye:U.clone().add(new C(0,.95,.3)),look:U.clone().add(new C(Math.sin(N)*20,-3.4-U.y*.28,Math.cos(N)*-20+8)),fov:52,reach:66,far:!0}}if(R==="karts")return{eye:new C(l.x,10.4*A,l.z+8.6*A),look:new C(l.x,0,l.z+.35),fov:34,reach:17};if(R==="toss")return{eye:new C(mt(Yn.x)+.1,3.35,At(Yn.y)+3.7*Math.max(1,1.2/E)),look:new C(mt(Yn.x),.98,At(Yn.y)-.12),fov:32}},update(v,M,E){let{state:P,fair:R}=M;_=P.wheel.phase==="run"?h1(E-P.wheel.startedAt):0,i.spin.rotation.z=_,i.cars.forEach((U,N)=>{let{x:z,h:H}=lp(N,_);U.position.set(z,H,0),U.rotation.z=Math.sin(v/900+N)*.035}),{cars:b}=R,r.forEach((U,N)=>{let z=b.find(({spot:q})=>q===N),H=!z;U.position.set(H?l.x-2.6+N*1.04:mt(z.x),.02,H?l.z-o/2+.75:At(z.y)),U.rotation.y=H?0:z.a,U.visible=!H||!b.length});for(let U of R.bumps)x.has(U)||(x.add(U),t.burst(mt(U.x),.5,At(U.y),["#ffe27a","#ffffff","#ff9d6b"],8));let A=0;for(let[U,{thrown:N}]of Object.entries(P.toss))N.forEach((z,H)=>{if(A>=36||R.rings.some(V=>V.id===U&&V.index===H))return;let q=z.bottle<0&&(Math.abs(z.x)>1.5||Math.abs(z.y)>.8);u.setMatrixAt(A++,d.compose(S(z,z.bottle>=0?Yn.top+.25:q?.04:Yn.top+.03),p.setFromEuler(y.set(z.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:U,hit:N,started:z,caught:H}of R.rings){let q=Math.min(1,(v-z)/520),V=d1[U],O=S(N,Yn.top+(H?.3:.04)).clone(),I=g.set(mt(V.x),.85,At(V.y)-.4).lerp(O,q);I.y+=Math.sin(q*Math.PI)*.85,u.setMatrixAt(A++,d.compose(I,p.setFromEuler(y.set(Math.sin(q*9)*.25*(1-q),q*9,0)),m))}u.count=A,u.instanceMatrix.needsUpdate=!0}}}var mp=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function S3([n,t,e,i],s){let r=[],a=(o,l,c,h)=>{let u=Math.hypot(c-o,h-l),f=Math.max(1,Math.round(u/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<f;p++){let y=o+(c-o)*(p+.5)/f,m=l+(h-l)*(p+.5)/f;if(s&&Math.abs(m-i)<2&&Math.abs(y-s.x)<s.half)continue;let g=u/f/xe;for(let x of[.22,.46])r.push([new xn(g,.07,.05).rotateY(d).translate(mt(y),x,At(m)),"#fff6e8"]);r.push([new xn(.12,.66,.08).rotateY(d).translate(mt(y),.33,At(m)),mp[p%5]],[qt(.075,mt(y),.7,At(m),6),"#fff6e8"])}};return a(n,t,e,t),a(n,i,e,i),a(n,t,n,i),a(e,t,e,i),_t(r)}function El({label:n,icon:t,x:e,y:i},s){let r=new Me,a=t+" "+n,o=new bt(_t([[Et(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[Et(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[pt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...mp.map((c,h)=>[qt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new bt(new nn(1.84,.4),$i(a,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),o.castShadow=!0,r.add(o,l),r.position.set(mt(e),0,At(i)),r}function w3(n){let e=(c,h,u,f)=>{let d=[],p=[],y=[],m=new Gt;for(let x=0;x<=120;x++){let _=x/120*Math.PI*2,b=br(_),S=br(_+.01),v=Math.hypot(S.x-b.x,S.y-b.y),M=(S.y-b.y)/v,E=-(S.x-b.x)/v;for(let P of[c,h])d.push(mt(b.x+M*P),u,At(b.y+E*P)),m.set(f[x%f.length]).toArray(p,p.length);x<120&&y.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let g=new He;return g.setAttribute("position",new Ee(d,3)),g.setAttribute("color",new Ee(p,3)),g.setIndex(y),g.computeVertexNormals(),g},i=new Me,s=new Pi({vertexColors:!0,side:on}),{half:r}=as,a=c=>{let h=new bt(c,s);h.receiveShadow=!0,i.add(h)};a(e(-r,r,.012,["#e9bd90","#e6b888"])),a(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),a(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let o=br(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new xn(.17,.012,.165).translate(mt(o.x)+h*.17,.024,At(o.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return i.add(new bt(_t(l),n)),i}var Uf=gi/2/xe,Ff=xi/2/xe,up=n=>new C(n[0]-Uf,n[1],n[2]-Ff),T3=new se,hp=new C,Nf=new C,vl=new C;function dp(n,{t,u:e}){Nf.set(...t),vl.set(...e),hp.crossVectors(vl,Nf).normalize(),vl.crossVectors(Nf,hp),n.quaternion.setFromRotationMatrix(T3.makeBasis(hp,vl,Nf))}function m1(n,t,e,i,s,r){let a=[],o=[],l=[],c=[],h=Math.floor(n.length/t);for(let f=0;f<h;f++){let{p:d,t:p,u:y}=n[f*t],m=[y[1]*p[2]-y[2]*p[1],y[2]*p[0]-y[0]*p[2],y[0]*p[1]-y[1]*p[0]],g=s(d,m,y);for(let x=0;x<e;x++){let _=x/e*Math.PI*2,b=m.map((v,M)=>v*Math.cos(_)+y[M]*Math.sin(_));a.push(g[0]+b[0]*i-Uf,g[1]+b[1]*i,g[2]+b[2]*i-Ff),o.push(...b);let S=(f+1)%h;l.push(f*e+x,f*e+(x+1)%e,S*e+x,f*e+(x+1)%e,S*e+(x+1)%e,S*e+x)}}let u=new He;return u.setAttribute("position",new Ee(a,3)),u.setAttribute("normal",new Ee(o,3)),u.setIndex(l),[u,r]}var fp=.27;function A3(n){let t=new Me,{samples:e,length:i}=r1(),s=e.length/i,r=(_,b,S,v,M)=>_.map((E,P)=>E+b[P]*v+S[P]*M),a=[...[-fp,fp].map(_=>m1(e,3,5,.05,(b,S,v)=>r(b,S,v,_,0),"#ff6f91")),m1(e,4,5,.075,(_,b,S)=>r(_,b,S,0,-.2),"#ffd35e")],o=new se,l=new Nn;for(let _=0;_<i;_+=.62){let b=e[Math.floor(_*s)%e.length];dp(l,b),l.position.copy(up(b.p)),l.updateMatrix(),a.push([new xn(fp*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let _=.8;_<i;_+=2.1){let{p:b,u:S}=e[Math.floor(_*s)%e.length],v=b[1]-.22;S[1]<.55||v<.5||e.some(({p:M})=>M[1]<b[1]-.8&&Math.hypot(M[0]-b[0],M[2]-b[2])<.5)||c.push([Et(.07,.1,v,b[0]-Uf,v/2,b[2]-Ff,7),"#8fd8f5"],[Et(.2,.24,.1,b[0]-Uf,.05,b[2]-Ff,9),"#e9e2cf"])}let h=new bt(_t(a),n),u=new bt(_t(c),n);h.castShadow=u.castShadow=!0;let f=mt(2730),d=At(97),p=[];for(let _=0;_<12;_++)p.push([pt(.5,.07,2,f-2.75+_*.5,2.75,d-.5,.03,1),_%2?"#fff6e8":"#ff8fae"],[qt(.25,f-2.75+_*.5,2.72,d+.5,8).scale(1,1,1),_%2?"#fff6e8":"#ff8fae"]);let y=new bt(_t([[pt(6.4,.62,.8,f,.31,d+.12,.06),"#f3d79b"],[pt(6.4,.1,.86,f,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(_=>[[Et(.06,.07,2.7,f+_,1.35,d+.3,8),"#fff6e8"],[Et(.06,.07,2.7,f+_,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(_=>[pt(1.6,.2*(3-_),.3,f-.25,.1*(3-_),d+.68+_*.28,.03),"#dba872"])]),n);y.castShadow=y.receiveShadow=!0,t.add(h,u,y);let m=_t([[pt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[pt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[pt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[pt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(_=>[Et(.09,.09,.1,_,.1,.52,10).rotateX(0),"#ffd35e"]),[new Kt(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=_t([[qt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(_=>[[new _e(.15,.3,5).rotateZ(_*-.3).translate(_*.27,.76,.52),"#4a90e2"],[qt(.07,_*.17,.42,.92,8),"#2f2a3a"],[qt(.025,_*.17-.02,.45,.98,6),"#ffffff"],[qt(.07,_*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[qt(.045,0,.33,.96,7),"#ff7a93"]]),x=[0,1,2].map(_=>{let b=new Me,S=v=>{let M=new bt(v,n);M.castShadow=!0,b.add(M)};return S(m),_||S(g),t.add(b),b});return{group:t,cars:x,matrix:o}}var pp=1.35,no=.85;function R3(n){let t=new Me,i=_t([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,y)=>[new Qt(no*(1-y/10),no*(1-y/10),.05,30).rotateX(Math.PI/2).translate(0,pp,-.03+y*.006),p]),[new Qt(no+.06,no+.06,.12,30).rotateX(Math.PI/2).translate(0,pp,-.09),"#e3c07f"],...[-1,1].map(p=>[Et(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[Et(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Ye(i,hi(n),Is.length),r=new se;Is.forEach(({x:p,targetY:y},m)=>s.setMatrixAt(m,r.setPosition(mt(p),0,At(y)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=qn.repeated;let[a,o,l,c]=Wi.archery.yard,h=(a+l)/2,u=new bt(_t([...Array.from({length:5},(p,y)=>[pt(1.25,1.1,.7,mt(a+24+y*48),.55,At(o+12),.2,1),y%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,y)=>[pt(1.25,.8,.6,mt(a+48+y*48),1.45,At(o+10),.2,1),"#e3bb5f"]),[pt((l-a)/xe,.1,.3,mt(h),.86,At(c+6),.04),"#dba872"],...[a+8,h,l-8].map(p=>[Et(.06,.07,.84,mt(p),.42,At(c+6),8),"#96633f"]),...Is.map(({x:p},y)=>[new Kn(.36,20).rotateX(-Math.PI/2).translate(mt(p),.014,At(622)),mp[y%5]])]),n);u.castShadow=u.receiveShadow=!0;let f=new bt(_t([[Et(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[qt(.07,0,2.62,0,7),"#ff5d4d"]]),n),d=new bt(new _e(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new Pi({color:"#ff8f3a",side:on}));return f.position.set(mt(a-6),0,At(470)),d.position.set(mt(a-6),2.4,At(470)),t.add(s,u,f,d),{group:t,ribbon:d}}var gp=()=>_t([[Et(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new _e(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(n=>[new xn(.006,.09,.16).translate(0,.045,-.32).rotateZ(n*2.094),n?"#fff6e8":"#ff5d4d"])]);function g1(n,t,e){let i=new Me,s=jt({vertexColors:!0});for(let{yard:A}of Object.values(Wi))if(A){let U=new bt(S3(A),s);U.castShadow=!0,i.add(U)}for(let A of Object.values(Wi))i.add(El({...A,x:A.sign?.[0]??A.x-74,y:A.sign?.[1]??A.y-14},s));let r=A3(s),a=R3(s),o=p1(s,e);i.add(w3(s),r.group,a.group,o.group);let l=new Ye(new Kn(1,22).rotateX(-Math.PI/2),new Pi({color:"#7a5335"}),Lf.length),c=new Ye(new Kn(1,14).rotateX(-Math.PI/2),new en({color:"#a97650"}),Lf.length),h=new se;Lf.forEach(({x:A,y:U,r:N},z)=>{l.setMatrixAt(z,h.makeScale(N/xe*1.1,1,N/xe*.86).setPosition(mt(A),.02,At(U))),c.setMatrixAt(z,h.makeScale(N/xe*.5,1,N/xe*.26).setPosition(mt(A)-.1,.026,At(U)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let u=new Ci(new Gn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([A,U])=>new Ft(A,U))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),f=new en({color:"#ffd52e"}),d=c1.map(({x:A,y:U})=>{let N=new bt(u,f);return N.position.set(mt(A),.7,At(U)),N.moves=!0,i.add(N),N});i.add(l,c);let p=gp(),y=new Ye(p,hi(s),48);y.count=0,y.frustumCulled=!1,i.add(y);let m=new Set([...o.moving,...r.cars,a.ribbon,...d]);i.traverse(A=>{!m.has(A)&&!m.has(A.parent)&&(A.matrixAutoUpdate=!1,A.updateMatrix())}),t.add(i);let g=new se,x=new Xe,_=new C(1,1,1),b=new C,S=new C,v=new C(0,0,1),M=null,E=0,P=(A,U,N)=>b.set(mt(Is[A].x)+U*no,pp+N*no,At(Is[A].targetY)+.04),R=A=>a1(E+1.6-A*o1);return{group:i,orient:dp,speed:0,get cars(){return o.cars},aimPoint:({kind:A,lane:U},N)=>A==="toss"?o.aimPoint(N):P(U,N.x,N.y).clone(),seat(A){if(A.fun?.kind!=="coaster"||A.fun.seat===void 0)return o.seat(A);let{car:U,side:N}=l1(A.fun.seat),z=R(U),{p:H,t:q,u:V}=z,O=[V[1]*q[2]-V[2]*q[1],V[2]*q[0]-V[0]*q[2],V[0]*q[1]-V[1]*q[0]];return{rails:z,position:up(H.map((I,B)=>I+O[B]*N*.25+V[B]*.22-q[B]*.12))}},shot(A,U,N,z){if(!A?.fun)return null;if(["wheel","karts","toss"].includes(A.fun.kind))return o.shot(A,U,N,z);if(A.fun.kind==="archery"){let B=mt(A.x),Q=At(A.y);return{eye:new C(B+.66,1.95,Q+2.5),look:new C(mt(Is[A.fun.lane].x)+.12,1.15,At(Is[A.fun.lane].targetY)),fov:25}}let H=this.seat(A);if(!H)return null;let{t:q,u:V}=H.rails,O=S.set(...q),I=new C(...V);return U?{eye:H.position.clone().addScaledVector(I,1.08).addScaledVector(O,.16),look:H.position.clone().addScaledVector(O,6).addScaledVector(I,.5),up:I,fov:62,reach:26,quick:!0}:{eye:H.position.clone().add(new C(0,4.4,10.5)),look:H.position.clone(),fov:34,reach:20}},update(A,U,N,z){if(M=N?.state,i.visible=U.x>24&&U.z<44,!i.visible||!M)return;o.update(A,N,z),E=M.coaster.phase==="run"?ap(z-M.coaster.startedAt):0,this.speed=M.coaster.phase==="run"?(ap(z-M.coaster.startedAt+200)-E)*5:0,r.cars.forEach((V,O)=>{let I=R(O);V.position.copy(up(I.p)).addScaledVector(vl.set(...I.u),.02),dp(V,I)});let H=N.own?.wind??Math.sin(A/5e3)*.5;a.ribbon.rotation.set(0,H<0?0:Math.PI,0),a.ribbon.scale.set(.35+Math.abs(H)*.8,1,1),a.ribbon.rotation.y+=Math.sin(A/130)*.12,d.forEach((V,O)=>{V.visible=z>=M.race.taken[O],V.rotation.y=A/420+O,V.position.y=.7+Math.sin(A/260+O)*.08});let q=0;for(let{lane:V,hits:O}of Object.values(M.archery))O.forEach(({x:I,y:B},Q)=>{if(q>=40||N.flights.some(Y=>Y.lane===V&&Y.index===Q))return;let ft=P(V,I,B);Math.hypot(I,B)>1.05&&(ft.z-=1.1,ft.y=Math.min(ft.y,.5)),y.setMatrixAt(q++,g.compose(ft.add(S.set(0,0,.24)),x.setFromUnitVectors(v,S.set(.05*(Q-2),-.12,-1).normalize()),_))});for(let{lane:V,hit:O,started:I}of N.flights){let B=Math.min(1,(A-I)/380),Q=P(V,O.x,O.y).clone(),ft=S.set(mt(Is[V].x),1.05,At(Is[V].y)-.5).clone(),Y=ft.clone().lerp(Q,B);Y.y+=Math.sin(B*Math.PI)*.35,y.setMatrixAt(q++,g.compose(Y,x.setFromUnitVectors(v,Q.sub(ft).normalize()),_))}y.count=q,y.instanceMatrix.needsUpdate=!0}}}var Sl=(n,t,e=.03,i=6)=>{let s=new C(...n),r=new C(...t);return new Qt(e,e,s.distanceTo(r),i).applyQuaternion(new Xe().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function wl(n,t,e,i=0){let a=[],o=[];for(let c=0;c<=14;c++){let h=c/14*2-1,u=(n+i)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,f=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+i)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let y=Math.PI+p/9*Math.PI;a.push(Math.cos(y)*u,f+e+Math.sin(y)*d,h*(t+i))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let u=c*10+h,f=u+9+1;o.push(u,f,u+1,u+1,f,f+1)}let l=new He;return l.setAttribute("position",new Ee(a,3)),l.setIndex(i<0?o.reverse():o),l.computeVertexNormals(),l}var C3=(n,t,e,i)=>{let s=[];for(let r of[1,-1])for(let a=0;a<20;a++){let o=(a/20*2-1)*r;s.push(new C(r*(n*Math.pow(Math.max(0,1-Math.abs(o)**2.6),.62)+.015),Math.max(0,Math.abs(o)-.35)**2*.42+e,o*t))}return new Hs(new ys(s,!0),60,i,6,!0)},x1,y1,P3=()=>(x1??=_t([[wl(.62,1.35,.42),"#f2f7fa"],[wl(.62,1.35,.42,-.05),"#c98f5e"],[C3(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((n,t)=>[pt(t===2?.86:1.08,.06,.26,0,.3,n,.025),"#e8b679"]),[qt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(n=>[Et(.05,.05,.1,n*.62,.46,-.1,8),"#8a8794"])]),y1??=_t([[Sl([-.35,0,0],[1.25,0,0],.028),"#dba872"],[pt(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:x1,oarShape:y1}),Of=jt({vertexColors:!0,side:on});function yp(){let{boatShape:n,oarShape:t}=P3(),e=new Me,i=new bt(n,Of);i.castShadow=!0;let s=[1,-1].map(a=>{let o=new Me,l=new bt(t,Of);return a<0&&(l.rotation.y=Math.PI),o.position.set(a*.6,.5,-.1),o.add(l),e.add(o),{holder:o,k:a}});e.add(i);let r=0;return{root:e,id:"boat",roll(a){r+=a*2.6},get stroke(){return r},row(a){for(let{holder:o,k:l}of s)o.rotation.y=l*Math.sin(r)*.55,o.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(a/760)*.035,e.rotation.x=Math.sin(a/990)*.025},dispose(){e.removeFromParent()}}}var sa={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},Mp=-.02,xp="#edd49c",M1="#dcbd80";function I3(n){let t=(i,s,r,a)=>[[Et(a*.86,a,r,i,r/2,s,12),xp],[Et(a,a*.9,.07,i,r+.02,s,12),M1],...n>3?[[new _e(a*.95,.24,12).translate(i,r+.17,s),"#f4e0b0"]]:[]],e=[[new ue(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+n*.04,.12,.5+n*.03),M1],[pt(.62,.26,.5,0,.2,0,.06),xp]];return n>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),n>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[pt(.5,.16,.12,0,.42,.2,.03),xp]),n>3&&e.push(...t(0,0,.82,.2),[pt(.17,.24,.03,0,.16,.265,.02),"#a98654"]),n>4&&e.push([Et(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[pt(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(i=>[qt(.05,i,.84,.2,7),"#ffb7a3"]),[qt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),_t(e)}function _1(n,t){let e=new Me,i=x=>mt(x),s=x=>At(x),r=1.75,a=(x,_,b,S)=>[pt(Math.abs(b-x)/xe+.07,.02,Math.abs(S-_)/xe+.07,i((x+b)/2),.018,s((_+S)/2),.005),"#ffffff"],o=s(Mn.top),l=s(Mn.bottom),c=i(Mn.net),h=[a(Mn.left,Mn.top,Mn.right,Mn.top),a(Mn.left,Mn.bottom,Mn.right,Mn.bottom),a(Mn.left,Mn.top,Mn.left,Mn.bottom),a(Mn.right,Mn.top,Mn.right,Mn.bottom),...[o-.25,l+.25].flatMap(x=>[[Et(.06,.075,r,c,r/2,x,9),"#5fb3f0"],[qt(.09,c,r+.02,x,8),"#ffd35e"]]),[Sl([c,r-.06,o-.25],[c,r-.06,l+.25],.028),"#ffffff"],[Sl([c,r-.62,o-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let x=1;x<16;x++){let _=o-.25+(l-o+.5)*x/16;h.push([Sl([c,r-.62,_],[c,r-.06,_],.009,4),"#ffffff"])}for(let x=1;x<4;x++)h.push([Sl([c,r-.06-x*.14,o-.25],[c,r-.06-x*.14,l+.25],.009,4),"#ffffff"]);let u=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[x,_,b]of u){h.push([Et(.035,.04,2,i(x),1,s(_),7),"#fff6e8"],[qt(.06,i(x),2.06,s(_),7),b],[pt(.74,.03,1.5,i(x)+.72,.03,s(_)+.2,.01),b],[pt(.74,.034,.22,i(x)+.72,.034,s(_)+.55,.01),"#fff6e8"],[pt(.74,.034,.22,i(x)+.72,.034,s(_)-.1,.01),"#fff6e8"]);for(let S=0;S<8;S++)h.push([new ue(1.15,5,5,S*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(i(x),1.42,s(_)),S%2?"#fff6e8":b])}let f=new bt(_t(h),Ln(jt({vertexColors:!0,side:on})));f.castShadow=f.receiveShadow=!0;let d=[-1,1].map(x=>{let _=yp();return _.root.position.set(i(Sn.x+x*58),Mp,s(Sn.bottom-70+x*12)),_.root.rotation.y=x*.2,_});e.add(f,El({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:Sn.x-62,y:Sn.top-24},jt({vertexColors:!0})),...d.map(({root:x})=>x)),n.add(e);let p=[],y=new Map,m=new bt(_t([[qt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(x=>[new Kt(.198,.013,5,24).rotateY(x*1.05),x?"#5fb3f0":"#ffb52e"])]),Of);m.castShadow=!0;let g=new bt(new Nr(.42,.52,26).rotateX(-Math.PI/2),new en({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return n.add(m,g),{update(x,_,b,S){let v=_.z>18;e.visible=v;for(let A of d)v&&A.row(x);let M=new Set;if(v)for(let{id:A,x:U,y:N,stage:z}of b.castles){M.add(A);let H=y.get(A);H||(H={mesh:new bt(void 0,Of),stage:0},H.mesh.position.set(i(U),0,s(N)),H.mesh.castShadow=H.mesh.receiveShadow=!0,n.add(H.mesh),y.set(A,H)),H.stage!==z&&(H.stage=z,H.at=x,H.mesh.geometry=p[z]??=I3(z),z===5&&t.confetti(i(U),1.2,s(N),14));let q=Math.min(1,(x-H.at)/300);H.mesh.scale.set(1.15,1.15*(.6+.4*q+Math.sin(q*Math.PI)*.15),1.15)}for(let[A,{mesh:U}]of y)M.has(A)||(U.removeFromParent(),y.delete(A));let E=b.now;if(m.visible=g.visible=!!(v&&E),!m.visible)return;m.position.set(i(E.x),.2+(E.resting?0:.85)+E.high*.9,s(E.y)),m.rotation.set(x/260*!E.resting,0,x/340*!E.resting),S.add(i(E.x),s(E.y),.24);let{to:P,rally:R}=b.ball;g.visible=!E.resting,g.position.set(i(P.x),.03,s(P.y)),g.scale.setScalar(1+E.high*.16),this.rally=R>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+R}:null},rally:null}}var fi=n=>[1,-1].flatMap(n),Ue=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ue(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),Bf=(n,t,e,i)=>fi(s=>[[Ue(i,s*n,t,e,.8,1,.8,7),"#2f2a38"],[Ue(i*.38,s*(n+i*.3),t+i*.4,e+i*.6,1,1,1,5),"#ffffff"]]),_p=(n,t,e=5)=>new Hs(new ys(n.map(i=>new C(...i))),n.length*3,t,e),Tl={reef:{air:"#4fc3dc",near:10,far:31,sky:"#d2f6ff",ground:"#a9dcd6",glow:1.7,sun:"#fdf6de",light:1.6},kelp:{air:"#2f8f92",near:12,far:30,sky:"#bdf0dd",ground:"#6fae8c",glow:1.45,sun:"#d8ffd6",light:1.35},wreck:{air:"#1f4f7d",near:11,far:27,sky:"#9cc7f2",ground:"#4d6f96",glow:1.35,sun:"#bfe0ff",light:.95}};function L3(){let n=Le.left-700,t=Le.right+700,e=1450,i=3150,s=120,r=40,a=new nn(1,1,s,r).rotateX(-Math.PI/2),o=a.attributes.position,l=new Float32Array(o.count*3),c=Qe(91),h=[new Gt("#efdfb4"),new Gt("#a3b894"),new Gt("#8296ad")],u=new Gt;for(let p=0;p<o.count;p++){let y=n+(o.getX(p)+.5)*(t-n),m=e+(o.getZ(p)+.5)*(i-e),g=Math.max(0,On(y)+45-m)/xe,x=Math.max(0,m-2790)/xe,_=Math.sin(y/83)*Math.cos(m/61)*.09+Math.sin(y/31+m/47)*.035;o.setXYZ(p,mt(y),g*1.25+x*-.18+_,At(m+ti));let b=Math.min(1,Math.max(0,(y-700)/700)),S=Math.min(1,Math.max(0,(y-1900)/700));u.copy(h[0]).lerp(h[1],b).lerp(h[2],S).multiplyScalar(.94+c()*.1),u.toArray(l,p*3)}a.deleteAttribute("uv"),a.setAttribute("color",new $e(l,3)),a.computeVertexNormals();let f=`vec2 q = p.xz * 1.15; float one = sin(q.x * 1.6 + uTime * .7 + sin(q.y * 1.4 + uTime * .5) * 1.5), two = sin(q.y * 1.8 - uTime * .6 + sin(q.x * 1.2 - uTime * .4) * 1.6);
    float web = pow(smoothstep(.6, 1., 1. - abs(one + two) * .62), 2.2); float ripple = sin(p.z * 5.2 + sin(p.x * .9) * 1.8 + sin(p.x * 2.3) * .4);
    diffuseColor.rgb *= 1. - smoothstep(.55, 1., ripple) * .06; diffuseColor.rgb += vec3(.24, .3, .3) * web * (1. - smoothstep(10., 62., p.x) * .82);`,d=new bt(a,jt({vertexColors:!0,paint:f,rim:0}));return d.receiveShadow=!0,d.frustumCulled=!1,d}var D3={branch:()=>_t(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.1+t%3*.1,s=.5+t%4*.16;return[[_p([[Math.cos(e)*.04,0,Math.sin(e)*.04],[Math.cos(e)*i,s*.5,Math.sin(e)*i],[Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1]],.05),t%2?"#ffffff":"#e6e0ea"],[Ue(.075,Math.cos(e)*i*2.1,s,Math.sin(e)*i*2.1,1,1,1,6),"#ffffff"]]}).flat()),tubes:()=>_t([[0,0,.62,.13],[.22,.06,.44,.11],[-.2,.1,.5,.12],[.05,-.22,.36,.1],[-.12,-.16,.7,.1],[.2,-.16,.3,.09]].flatMap(([n,t,e,i])=>[[Et(i*1.15,i*.8,e,n,e/2,t,9),"#f4eef8"],[new Kt(i*1.02,i*.28,5,10).rotateX(Math.PI/2).translate(n,e,t),"#ffffff"],[new Kn(i,9).rotateX(-Math.PI/2).translate(n,e+.005,t),"#6b5672"]])),fan:()=>_t([[Et(.05,.07,.3,0,.13,0,6),"#d8c8dc"],...[-.95,-.55,-.18,.18,.55,.95].flatMap((n,t)=>[[new Qt(.022,.035,.8,5).translate(0,.4,0).rotateZ(n).translate(0,.22,0),"#ffffff"],[Ue(.2,0,.74,0,.72,1.35,.12,8).rotateZ(n).translate(0,.2,t%2*.03),t%2?"#f3e8f6":"#ffffff"]])]),brain:()=>_t([[Ue(.36,0,.14,0,1.15,.78,1,12),"#ffffff"],...Array.from({length:7},(n,t)=>[new Kt(.35,.022,4,16,Math.PI).rotateY(t/7*Math.PI).scale(1.17,.8,1.02).translate(0,.14,0),"#d9cfe0"])]),plate:()=>_t([[Et(.06,.12,.34,0,.16,0,8),"#e3d7e8"],[Et(.5,.16,.1,0,.36,0,14),"#ffffff"],[Et(.34,.1,.08,.08,.56,.05,12),"#f1e9f5"],[Et(.05,.08,.2,.05,.46,.03,7),"#e3d7e8"]]),grass:()=>_t(Array.from({length:7},(n,t)=>{let e=t*2.4,i=.05+t*.025,s=.4+t%3*.16;return[new _e(.035,s,4).translate(Math.cos(e)*i,s/2,Math.sin(e)*i),t%2?"#ffffff":"#dfe8d2"]}))},N3=()=>_t([0,1,2].flatMap(n=>{let t=Math.cos(n*2.1)*.28,e=Math.sin(n*2.1)*.28,i=3.4+n*.75,s=[[new Qt(.03,.05,i,5,5).translate(t,i/2,e),"#5b8f3a"]];for(let r=0;r*.42+.4<i;r++)s.push([new ue(1,5,3).scale(.34,.05,.11).rotateZ(.5).translate(.3,0,0).rotateY(r*2.3+n).translate(t,.4+r*.42,e),r%2?"#86b547":"#6da23f"]);return s.push([Ue(.09,t,i,e,1,1.4,1,6),"#c9cf6a"]),s}));function U3(n){let t=Qe(77001),e=[],i={branch:[],tubes:[],fan:[],brain:[],plate:[],grass:[],kelp:[]},s=["#ff7f9d","#ff9d5c","#ffd25e","#c58cf0","#7fd6f5","#ff6f8f","#8fe0a8"],r=["#a98fc4","#7fa8c9","#8fb7a8"],a=["branch","tubes","fan","brain","plate"];for(let{x:o,y:l,r:c,size:h,turn:u}of yd){let f=Ga(o),d=f==="reef"?6:f==="kelp"?3:2;e.push({x:o,y:l,size:h*1.06,turn:u,color:f==="reef"?"#e9d8ce":f==="kelp"?"#b9c7ae":"#8fa3bd"});for(let p=0;p<d;p++){let y=u+p/d*6.283+t()*.5,m=p%3?c*1.02:c*.42,g=a[Math.floor(t()*a.length)],x=f==="wreck"?r:s;i[g].push({x:o+Math.cos(y)*m,y:l+Math.sin(y)*m,h:p%3?0:h*.62,turn:t()*6.283,size:.75+t()*.75,color:x[Math.floor(t()*x.length)]})}}for(let o=0;o<620*n;o++){let l=Le.left+40+t()*(Le.right-Le.left-80),c=ti+On(l)+20+t()*(2760-On(l)),h=Ga(l),u=t();Math.hypot(l-Li.x,c-Li.y)<70||xr.some(f=>Math.hypot(f.x-l,f.y-c)<60)||Math.hypot(l-mi.x,(c-mi.y)*2.2)<mi.long*.56||(h==="kelp"&&u<.42?i.kelp.push({x:l,y:c,turn:t()*6.283,size:.75+t()*.5}):h==="reef"&&u<.26?i[a[Math.floor(t()*a.length)]].push({x:l,y:c,turn:t()*6.283,size:.5+t()*.55,color:s[Math.floor(t()*s.length)]}):u<.75&&i.grass.push({x:l,y:c,turn:t()*6.283,size:.8+t()*.9,color:h==="reef"?"#7fd08a":h==="kelp"?"#7fae52":"#5f8fa0"}))}return{rocks:e,sets:i}}function F3(){let n=["#7d6552","#6b5648","#8a725c"],t=[[wl(1.9,6.6,1.9),"#6f5a4a"],[wl(1.9,6.6,1.9,-.12),"#4d4038"]];for(let s=0;s<9;s++)s!==5&&t.push([pt(3.3-Math.abs(s-4)**2*.1,.08,.92,0,1.55+s%3*.03,(s-4)*1.02,.02),n[s%3]]);t.push([new Qt(.13,.19,3.6,8).rotateX(.22).rotateZ(-.18).translate(.2,3.1,1.2),"#8a6b4f"],[new Qt(.07,.09,2.8,7).rotateZ(1.42).translate(.32,4,1.45),"#8a6b4f"],[new Qt(.11,.15,2.6,7).rotateX(1.35).translate(.9,1.8,-3.2),"#7d6048"]),t.push([pt(2.5,1.3,1.7,0,2.2,-4.6,.08),"#8a6e55"],[pt(2.8,.16,2,0,2.9,-4.6,.06),"#a5533f"],...fi(s=>[[pt(.5,.5,.06,s*.65,2.3,-3.73,.04),"#2b3a4c"],[pt(.6,.08,.08,s*.65,2.05,-3.72,.02),"#c9a56b"]])),t.push([new nn(1.5,1.7,3,3).rotateY(.4).translate(.55,3.1,1.5),"#d7dccb"],[qt(.3,0,1.5,6.55,9),"#c9a56b"],...[-2.6,-.6,1.4,3.2].flatMap(s=>fi(r=>[[qt(.13,r*1.72*(1-Math.abs(s)*.045),1.35,s,7),"#3b3230"]])));for(let[s,r,a,o]of[[1.4,1.75,2.8,.3],[-1.2,1.7,-1.6,.26],[-.6,3,-4.2,.22]])t.push([Ue(o,s,r,a,1.3,.5,1,8),"#6f9f6a"]);let e=t.map(([s,r])=>(s.attributes.normal||s.computeVertexNormals(),[s,r])),i=new bt(_t(e),Ln(jt({vertexColors:!0,side:on})));return i.position.set(mt(mi.x),-.55,At(mi.y)),i.rotation.set(0,Math.PI/2+mi.turn,0),i.rotateZ(.2),i.castShadow=i.receiveShadow=!0,i}function O3(){let n=jt({vertexColors:!0,rim:.4}),t=new Me,e=new bt(_t([[pt(1.1,.5,.7,0,.27,0,.05),"#a8693c"],...fi(s=>[[pt(.1,.54,.74,s*.4,.27,0,.02),"#e8b84f"]]),[pt(1,.06,.6,0,.52,0,.02),"#ffd45e"],...[[-.3,.1],[.05,-.1],[.3,.12],[-.1,.16],[.2,-.16]].map(([s,r])=>[Et(.09,.09,.03,s,.56,r,9),"#fff0a0"])]),n),i=new bt(_t([[new Qt(.36,.36,1.12,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).scale(1,.8,1).translate(0,0,.35),"#b97845"],...fi(s=>[[new Kt(.36,.045,5,12,Math.PI).rotateY(Math.PI/2).scale(1,.82,1).translate(s*.4,0,.35),"#e8b84f"]]),[pt(.2,.22,.08,0,-.02,.72,.03),"#ffd45e"]]),n);return i.position.set(0,.53,-.35),e.castShadow=i.castShadow=!0,t.add(e,i),t.position.set(mt(Li.x),0,At(Li.y)),t.rotation.y=.3,t.scale.setScalar(1.15),{root:t,lid:i}}var B3={seaturtle:{size:.95,body:()=>[[Ue(.62,0,.1,0,1,.5,1.18,14),"#5f9f5a"],[Ue(.6,0,-.02,0,.96,.34,1.12,12),"#f0dfa2"],...[[0,.36,0,.24],[.3,.27,.3,.17],[-.3,.27,.3,.17],[.32,.27,-.26,.17],[-.32,.27,-.26,.17],[0,.3,.5,.15],[0,.3,-.48,.15]].map(([n,t,e,i])=>[Ue(i,n,t,e,1,.32,1,7),"#8cc870"]),[Ue(.27,0,.1,.92,.95,.9,1.1,10),"#a9d98c"],...Bf(.17,.16,1.08,.065),...fi(n=>[[Ue(.2,n*.5,-.02,-.62,.8,.2,1.2,8).rotateY(n*.5),"#a9d98c"],[Ue(.045,n*.2,.04,1.12,1,.6,.6,6),"#ffb3b0"]])],parts:fi(n=>[{at:[n*.5,.02,.42],pieces:[[Ue(.42,n*.4,0,-.12,1.15,.16,.5,9).rotateY(n*.35),"#a9d98c"]],move:(t,e)=>{t.rotation.z=n*(Math.sin(e*2)*.5+.1),t.rotation.y=n*Math.cos(e*2)*.25}}])},octopus:{size:1.05,body:()=>[[Ue(.52,0,.82,-.06,1,1.12,.98,14),"#d98adf"],[Ue(.4,0,.4,0,1.1,.6,1,12),"#c876d2"],...[[.26,1.2,.2],[-.3,1.08,.24],[.1,1.32,-.1]].map(([n,t,e])=>[Ue(.08,n,t,e,1,.8,1,6),"#efb4f0"]),...fi(n=>[[Ue(.12,n*.2,.72,.42,1,1.15,.6,9),"#ffffff"],[Ue(.065,n*.2,.72,.5,1,1.1,.6,7),"#2f2a38"],[Ue(.06,n*.32,.56,.42,1,.6,.5,6),"#ff9db5"]]),[new Kt(.05,.014,4,8,Math.PI).rotateZ(Math.PI).translate(0,.57,.46),"#7a3f86"]],parts:[0,1].map(n=>({at:[0,.3,0],pieces:Array.from({length:4},(t,e)=>{let i=(e*2+n)/8*6.283+.2,s=Math.cos(i),r=Math.sin(i);return[_p([[s*.2,.05,r*.2],[s*.55,.02,r*.55],[s*.85,-.24,r*.85],[s*1.12,-.2,r*1.12],[s*1.22,-.02,r*1.22]],.085,6),n?"#d98adf":"#c876d2"]}),move:(t,e)=>{t.rotation.y=Math.sin(e*1.3+n*2)*.16,t.scale.y=1+Math.sin(e*2+n*3)*.3}}))},dolphin:{size:1,body:()=>[[Ue(.42,0,0,.1,.92,.95,2.1,14),"#7fb4d8"],[Ue(.38,0,-.09,.18,.9,.8,1.95,12),"#eef8ff"],[Ue(.3,0,.06,.78,1,.95,1.05,10),"#7fb4d8"],[Ue(.13,0,-.04,1.18,.8,.6,1.5,8),"#a5cde8"],...Bf(.24,.06,.92,.05),...fi(n=>[[Ue(.05,n*.24,-.04,.96,1,.6,.7,6),"#ffb3c0"],[Ue(.2,n*.42,-.18,.32,1.3,.16,.6,7).rotateZ(n*-.5),"#6ba3c9"]]),[new _e(.2,.42,5).scale(.3,1,1).rotateX(-.5).translate(0,.5,-.05),"#6ba3c9"]],parts:[{at:[0,0,-.62],pieces:[[new Qt(.07,.26,.72,9).rotateX(-Math.PI/2).translate(0,0,-.28),"#7fb4d8"],...fi(n=>[[Ue(.26,n*.22,0,-.68,1.1,.16,.6,7).rotateY(n*-.35),"#6ba3c9"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*7)*.32}}]},ray:{size:1.15,body:()=>[[Ue(.4,0,0,0,1,.32,1.35,12),"#7f8fc9"],[Ue(.36,0,-.05,.02,1,.26,1.25,10),"#f3efff"],...Bf(.2,.12,.36,.06),[new Qt(.012,.04,1.4,5).rotateX(Math.PI/2).translate(0,.02,-1.15),"#6a78b4"],...[[.1,.11,-.1],[-.12,.11,-.2],[0,.13,.08]].map(([n,t,e])=>[Ue(.05,n,t,e,1,.4,1,6),"#b8c4f2"])],parts:fi(n=>[{at:[n*.24,0,0],pieces:[[new _e(.52,1,3).scale(1,1,.14).rotateX(Math.PI/2).rotateY(n*Math.PI/2).rotateX(0).translate(n*.42,0,0),"#7f8fc9"],[Ue(.3,n*.3,-.03,0,1.4,.14,1.2,8),"#8f9fd8"]],move:(t,e)=>{t.rotation.z=n*Math.sin(e*2.4)*.5}}])},whale:{size:3,body:()=>[[Ue(.78,0,0,.2,1,.92,2.1,18),"#4f7fb8"],[Ue(.74,0,-.12,.34,.97,.78,2,16),"#dcecf7"],...Array.from({length:5},(n,t)=>[new Kt(.7,.012,4,12,1.5).rotateZ(3.93).rotateY(0).scale(1,.84,1).translate(0,-.1,1.25-t*.24),"#a9c4dc"]),...Bf(.6,.02,1.16,.07),...fi(n=>[[Ue(.09,n*.62,-.12,1.2,.5,.6,1,6),"#ffb3c0"],[Ue(.4,n*.85,-.4,.42,1.3,.14,.5,8).rotateZ(n*-.35),"#44709f"]]),[new _e(.14,.3,5).scale(.4,1,1.2).rotateX(-.6).translate(0,.72,-.8),"#44709f"]],parts:[{at:[0,0,-1.2],pieces:[[new Qt(.12,.5,1.2,10).rotateX(-Math.PI/2).translate(0,0,-.45),"#4f7fb8"],...fi(n=>[[Ue(.46,n*.42,.02,-1.16,1.15,.13,.55,8).rotateY(n*-.4),"#44709f"]])],move:(n,t)=>{n.rotation.x=Math.sin(t*1.5)*.24}}]}},b1=["#ff9f43","#ffd84f","#5fb8f5","#ff7f9d","#b98cf0","#6fe0b8"],z3=(()=>{let n=Qe(9090);return Array.from({length:22},(t,e)=>({x:Le.left+150+e*195+n()*60,y:ti+1980+n()*620,wide:110+n()*130,high:1+n()*1.6,beat:17e3+n()*15e3,many:8+Math.floor(n()*7),color:b1[e%b1.length],turn:n()*6.28}))})();function v1(n,{detail:t=1}={}){let e=new Me,i=jt({vertexColors:!0}),s=Ln(jt({vertexColors:!0,sway:.1,rim:.3}));e.visible=!1;let{rocks:r,sets:a}=U3(t),o=_t([[Ue(.92,0,.12,0,1,.72,.95,11),"#ffffff"],[Ue(.5,.5,.06,.3,1,.7,1,8),"#e8e2e0"],[Ue(.42,-.5,.08,-.26,1,.9,1,8),"#f2eeec"]]),l=[ii([[o,i,!0]],r,26,{tall:.9,wide:1}),...Object.entries(D3).map(([Y,W])=>ii([[W(),Y==="grass"?jt({vertexColors:!0,sway:.22}):i,Y==="branch"||Y==="fan"]],a[Y],Y==="grass"?110:44,{tall:1.1,wide:.6})),ii([[N3(),s,!1]],a.kelp,46,{tall:4.6,wide:.8})];for(let{meshes:Y}of l)e.add(...Y);let c=F3(),{root:h,lid:u}=O3();e.add(L3(),c,h);let f=(Y,W,ct,St)=>{let Bt=new Ye(Y,hi(W),ct);return Bt.customDepthMaterial=qn.repeated,Bt.frustumCulled=!1,Bt.count=0,Bt.castShadow=!!St,Bt.instanceMatrix.setUsage(Gr),e.add(Bt),Bt},d=f(_t([[Ue(.13,0,0,.02,.62,.95,1.35,7),"#ffffff"],[new _e(.1,.15,4).scale(.3,1,1).rotateX(Math.PI/2).translate(0,0,-.2),"#e8e8e8"],[new _e(.06,.1,4).scale(.3,1,1).translate(0,.14,0),"#e8e8e8"],...fi(Y=>[[Ue(.026,Y*.066,.03,.12,.6,1,1,5),"#2f2a38"]])]),i,150),p=f(_t([[new ue(.34,14,7,0,6.283,0,1.75).scale(1,.85,1),"#ffc2e6"],[new ue(.24,10,5,0,6.283,0,1.6).scale(1,.8,1).translate(0,.02,0),"#ff8fce"],...fi(Y=>[[Ue(.04,Y*.12,.08,.31,1,1.1,.6,6),"#5b3a5c"]]),...Array.from({length:6},(Y,W)=>{let ct=W/6*6.283;return[_p([[Math.cos(ct)*.2,0,Math.sin(ct)*.2],[Math.cos(ct)*.24,-.25,Math.sin(ct)*.2],[Math.cos(ct)*.15,-.5,Math.sin(ct)*.22],[Math.cos(ct)*.22,-.75,Math.sin(ct)*.16]],.02,4),"#ffd9ef"]})]),jt({vertexColors:!0,transparent:!0,opacity:.82,rim:.7,sway:0}),Xh.length),y=f(new ue(.1,8,6),jt({color:"#eefcff",transparent:!0,opacity:.62,rim:1.2,depthWrite:!1}),110),m=f(_t(Array.from({length:8},(Y,W)=>{let ct=W/8*6.283;return[Ue(.2+W%3*.05,Math.cos(ct)*.55,.04,Math.sin(ct)*.5,1,.7,1,7),W%2?"#8fa6b0":"#a9bcc2"]})),i,xr.length);xr.forEach(({x:Y,y:W},ct)=>m.setMatrixAt(ct,new se().setPosition(mt(Y),0,At(W)))),m.count=xr.length;let g=Object.fromEntries(Object.entries(B3).map(([Y,{body:W,parts:ct,size:St}])=>{let Bt=new Me,It=new bt(_t(W()),i),at=ct.map(({at:Ht,pieces:Nt,move:Rt})=>{let Ut=new bt(_t(Nt),i);return Ut.position.fromArray(Ht),Ut.castShadow=!0,Bt.add(Ut),nt=>Rt(Ut,nt)});return It.castShadow=!0,Bt.add(It),Bt.scale.setScalar(St),Bt.visible=!1,e.add(Bt),[Y,{root:Bt,moving:at,turn:0}]})),x=new bt(new He,new en({color:"#dffcff",transparent:!0,opacity:.075,blending:Yo,depthWrite:!1,side:on,fog:!1})),_=Array.from({length:7},(Y,W)=>new nn(.7+W%3*.55,13).rotateZ(-.32).translate(-10+W*3.4,4.5,-5+W%3*3.2));x.geometry=_t(_.map(Y=>[Y,"#ffffff"])),x.frustumCulled=!1,x.renderOrder=3;let b=new He,S=[30,9,22],v=Qe(5),M=Math.round(150*t);b.setAttribute("position",new $e(Float32Array.from({length:M*3},(Y,W)=>v()*S[W%3]),3));let E=new Lr(b,new In({uniforms:{uTime:ni,uEye:{value:new C}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform vec3 uEye; varying float vGlow; const vec3 room = vec3(${S.map(Y=>Y.toFixed(1)).join(",")});
      void main(){ vec3 at = mod(position + vec3(uTime * .12, uTime * .07 + sin(uTime * .5 + position.x) * .1, 0.) - uEye, room) - room * vec3(.5, 0., .6) + uEye; at.y = mod(position.y + uTime * .07, room.y); vec4 eye = viewMatrix * vec4(at, 1.); vGlow = fract(position.x * 7.3) * .5 + .25; gl_PointSize = (1.2 + fract(position.z * 3.1) * 2.4) * 22. / -eye.z; gl_Position = projectionMatrix * eye; }`,fragmentShader:"varying float vGlow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., .94, vGlow * smoothstep(.5, .1, d)); }"}));E.frustumCulled=!1,E.renderOrder=3,e.add(x,E),n.add(e);let P=new se,R=new Xe,A=new An(0,0,0,"YXZ"),U=new C,N=new C,z=new Gt,H=(Y,W,ct,St,Bt,It,at,Ht=0,Nt=at)=>Y.setMatrixAt(W,P.compose(U.set(ct,St,Bt),R.setFromEuler(A.set(Ht,It,0)),N.set(at,Nt,at))),q={x:1e9,z:1e9},V=new di,O=new se,I=[],B={air:new Gt(Tl.reef.air),sky:new Gt(Tl.reef.sky),ground:new Gt(Tl.reef.ground),sun:new Gt(Tl.reef.sun),glow:1.7,light:1.7,near:13,far:34},Q=-1e9,ft=!0;return{group:e,mood:B,open(Y){Q=Y},breathe(Y,W,ct,St=1){for(let Bt=0;Bt<St&&I.length<70;Bt++)I.push({x:Y+(Math.random()-.5)*.2,y:W,z:ct+(Math.random()-.5)*.2,size:.4+Math.random()*.7,sway:Math.random()*6})},leave(){ft=!0,I.length=0},update(Y,W,ct,St,Bt,It,at){let Ht=Ga(Fi(St.x)),Nt=Tl[Ht],Rt=ft?1:1-Math.exp(-Y*1.3);for(let X of["air","sky","ground","sun"])B[X].lerp(z.set(Nt[X]),Rt);for(let X of["glow","light","near","far"])B[X]+=(Nt[X]-B[X])*Rt;let Ut=ft;if(ft=!1,Ut||Math.hypot(St.x-q.x,St.z-q.z)>1.2||Math.abs(It.wide-q.wide)>.8){let X={x:St.x,z:St.z,...It,slack:1.7,frustum:V.setFromProjectionMatrix(O.multiplyMatrices(Bt.projectionMatrix,Bt.matrixWorldInverse))};Ut&&(X.frustum={intersectsSphere:()=>!0}),Object.assign(q,{x:Ut?1e9:X.x,z:X.z,wide:X.wide});for(let j of l)j.refill(X)}let nt=(X,j,tt=0)=>Math.abs(X-St.x)<It.wide+tt&&j>St.z-It.deep-tt&&j<St.z+It.near+tt;c.visible=nt(c.position.x,c.position.z,8),h.visible=nt(h.position.x,h.position.z,1);let Pt=Math.min(1,(W-Q)/500)*(1-Math.min(1,Math.max(0,(W-Q-5e3)/800)));u.rotation.x=-Pt*1.7-(W-Q>6e3?Math.max(0,Math.sin(W/900))*.04:0),Pt>.2&&h.visible&&Math.random()<Y*26&&this.breathe(h.position.x,.9,h.position.z);let $=0;for(let X of z3){let j=ct/X.beat*6.283+X.turn,tt=mt(X.x+Math.cos(j)*X.wide),ut=At(X.y+Math.sin(j*2)*X.wide*.4);if(!nt(tt,ut,2))continue;let Tt=Math.atan2(-Math.sin(j)*X.wide,Math.cos(j*2)*X.wide*.8);z.set(X.color);for(let Dt=0;Dt<X.many&&$<150;Dt++){let F=Dt*2.4,ye=.28+Math.sqrt(Dt)*.3,pe=Math.sin(W/90+Dt*1.7)*.22,he=tt+Math.cos(F)*ye*1.2+Math.sin(W/1300+Dt)*.14,Lt=ut+Math.sin(F)*ye,Be=he-St.x,ce=Lt-St.z,ge=Math.hypot(Be,ce);ge<1.3&&(he+=Be/(ge||1)*(1.3-ge),Lt+=ce/(ge||1)*(1.3-ge)),H(d,$,he,X.high+Math.sin(F*1.7)*.4+Math.sin(W/700+Dt)*.06,Lt,Tt+pe,1+Dt%3*.16),d.setColorAt($++,z)}}d.count=$,d.visible=$>0;let dt=0;if(Xh.forEach((X,j)=>{let tt=Wm(j,ct),ut=mt(tt.x),Tt=At(tt.y);if(!nt(ut,Tt,1))return;let Dt=Math.sin(W/420+j*1.3);H(p,dt++,ut,1.15+Math.sin(W/900+j)*.14,Tt,Math.sin(W/1700+j)*.5,1.05-Dt*.09,0,1.05+Dt*.14)}),p.count=dt,p.visible=dt>0,!at)for(let{x:X,y:j}of xr)nt(mt(X),At(j),1)&&Math.random()<Y*16&&this.breathe(mt(X)+(Math.random()-.5)*.7,.1,At(j)+(Math.random()-.5)*.6);for(let X=I.length-1;X>=0;X--){let j=I[X];if(j.y+=Y*(1.1+j.size*.7),j.y>6.5){I.splice(X,1);continue}}I.forEach((X,j)=>H(y,j,X.x+Math.sin(W/260+X.sway)*.07,X.y,X.z,0,X.size*Math.min(1,(6.5-X.y)*1.2))),y.count=I.length,y.visible=I.length>0;for(let X of[d,p,y])X.visible&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0));for(let[X,j]of Object.entries(g)){let tt=Xm(X,ct),{root:ut}=j,Tt=X==="whale"?9:2;if(ut.visible=!!tt&&nt(mt(tt.x),At(tt.y),Tt),!ut.visible)continue;let Dt=Math.atan2(tt.vx,tt.vy);j.turn+=Math.atan2(Math.sin(Dt-j.turn),Math.cos(Dt-j.turn))*Math.min(1,Y*3),ut.position.set(mt(tt.x),tt.high,At(tt.y)),ut.rotation.y=X==="octopus"?Math.sin(W/2600)*.6:j.turn;for(let F of j.moving)F(W/1e3);j.x=tt.x,j.y=tt.y,j.high=tt.high}x.visible=B.light>1.1,x.position.set(Math.round(St.x/3.4)*3.4+Math.sin(W/5200)*.8,0,St.z),x.material.opacity=(.05+Math.sin(W/1900)*.018)*Math.min(1,(B.light-.95)*1.6),E.material.uniforms.uEye.value.set(St.x,0,St.z)},get beasts(){return Object.entries(g).filter(([,{root:Y}])=>Y.visible).map(([Y,{root:W,x:ct,y:St}])=>({id:Y,x:ct,y:St,high:W.position.y,..._d[Y]}))},cheer(Y){return g[Y]?.root.visible?g[Y].root.position:null}}}var tr=n=>[1,-1].flatMap(n),dn=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ue(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),E1=(n,t,e,i)=>tr(s=>[[dn(i,s*n,t,e,.8,1,.8,7),"#2f2a38"],[dn(i*.38,s*(n+i*.3),t+i*.4,e+i*.6,1,1,1,5),"#ffffff"]]),H3=(n,t,e,i,s,r)=>[[new Qt(i,i*.8,e,7).translate(n,-e/2,t),s],[new Qt(i*.95,i,e*.24,7).translate(n,-e*.9,t),r]],bp=[{at:0,air:"#bfe0ee",sky:"#fff9ef",ground:"#b9cf9c",sun:"#fff0d6",glow:1.5,light:1.85,near:26,far:62},{at:11,air:"#c6e0f2",sky:"#f6fbff",ground:"#bccbd0",sun:"#fff3e2",glow:1.45,light:1.8,near:26,far:64},{at:24,air:"#aed4f4",sky:"#ffffff",ground:"#c4d6ee",sun:"#fff6ea",glow:1.4,light:1.85,near:28,far:70}],zf=qr.map(({slope:n},t)=>n?null:[qr[t].left,qr[t].right]);function k3(n,t){let[e,i]=zf[n]??zf[n-1];if(zf[n])return[e,i];let[s,r]=zf[n+1];return[e+(s-e)*t,i+(r-i)*t]}var S1=(n,t)=>Math.sin(n/97+Math.sin(t/61)*1.4)*.45+Math.sin(t/83+n/211)*.35+Math.sin(n/37-t/53)*.2;function G3(){let i=[],s=Qe(3131);for(let x=0;x<7;x++)i.push({y:Vn.camp.from+700-x*100,strip:0,share:0});qr.forEach((x,_)=>{let b=x.slope?13:11;for(let S=0;S<b;S++)i.push({y:x.from+(x.to-x.from)*S/b,strip:_,share:S/b})});for(let x=0;x<6;x++)i.push({y:Vn.summit.to-x*110,strip:qr.length-1,share:1,over:x});let r=[],a=Object.fromEntries(Object.entries({grass:"#93bf77",moss:"#86ad72",gravel:"#c9bd93",rock:"#ab9f97",dark:"#857b84",cold:"#a3a9bf",snow:"#f8fbff",shade:"#d8e5f5"}).map(([x,_])=>[x,new Gt(_)]));for(let{y:x,strip:_,share:b,over:S=0}of i){let{slope:v,high:M,up:E,back:P,deep:R}=qr[_],A=x>Vn.camp.from,[U,N]=k3(_,b);for(let z=0;z<=150;z++){let H=-2e3+4900*z/150,q=A?0:b,V=M+E*q,O=(Vn.camp.from-280)/xe-R-P*q-(A?(Vn.camp.from-x)/xe:0)-S*110/xe,I=Math.max(0,U-60-H,H-N-60)/xe,B=v?H>v.wall[0]-40&&H<v.wall[1]+40:I===0,Q=v?Math.sin(V*3.1+H/160)*.5+(s()-.5):0,ft=v&&q>0,Y=v?(s()-.5)*(B?.1:.3):S1(H,x)*.05+(s()-.5)*.03,W=ft?Q*(B?.1:.42):0;I&&(Y+=_<1?Math.min(4,I*.42)+(s()-.3)*Math.min(.9,I*.2):-Math.min(V+1.5,I*.75+I*I*.02)+(s()-.5)*Math.min(1.2,I*.4)),S&&(Y-=S*S*.9),A&&!I&&(Y-=Math.max(0,(x-Vn.camp.from-60)/xe)*.12),r.push({x:mt(H)+(s()-.5)*(B&&!v?.3:.45),y:V+Y-(v&&!B?.1:.05),z:O+W+(v?0:(s()-.5)*.25*(q>0?1:0)),h:V,beyond:I,wave:S1(H,x),layer:Q,chance:s()})}}let o=151,l=[],c=[],h=new C,u=new C,f=new C,d=new C,p=new Gt,y=(x,_,b)=>{h.copy(x),d.copy(u.copy(_)).sub(h),f.copy(b).sub(h),d.cross(f).normalize();let S=Math.abs(d.y),v=(x.h+_.h+b.h)/3,M=(x.wave+_.wave+b.wave)/3;if(S>.84){let E=Math.max(0,Math.min(1,v<5?0:v<12?.72+M*.9:1));p.copy(a.grass).lerp(a.moss,x.beyond?.8:Math.max(0,M)*.7).lerp(a.gravel,Math.max(0,-M)*(v<5?.75:.4)).lerp(a.shade,E),p.lerp(a.snow,E*(.55+M*.45)).multiplyScalar(.985+x.chance*.03)}else p.copy(a.rock).lerp(a.dark,Math.max(0,Math.min(1,.35-x.layer*.5+(x.chance-.5)*.3))).lerp(a.cold,Math.min(1,v/22)),v>5&&S>.64&&p.lerp(a.snow,Math.min(.55,(S-.64)*5));for(let E of[x,_,b])l.push(E.x,E.y,E.z),c.push(p.r,p.g,p.b)};for(let x=0;x<i.length-1;x++)for(let _=0;_<150;_++){let b=x*o+_,S=r[b],v=r[b+1],M=r[b+o],E=r[b+o+1];(_+x)%2?(y(S,v,E),y(S,E,M)):(y(S,v,M),y(v,E,M))}let m=new He;m.setAttribute("position",new Ee(l,3)),m.setAttribute("color",new Ee(c,3)),m.computeVertexNormals();let g=new bt(m,jt({vertexColors:!0,rim:0}));return g.receiveShadow=!0,g.frustumCulled=!1,g}function Al(n,t){let e=[],i=[],s=t(n[0],0).length;n.forEach((a,o)=>{for(let l of t(a,o))e.push(...l)});for(let a=0;a<n.length-1;a++)for(let o=0;o<s-1;o++){let l=a*s+o,c=l+s;i.push(l,c,l+1,c,c+1,l+1)}let r=new He;return r.setAttribute("position",new Ee(e,3)),r.setIndex(i),r.computeVertexNormals(),r}function V3(){let n=[],t=Xr/xe;Ni.forEach(({trail:i,ledges:s},r)=>{let a=["#d8c39a","#d9d2c4","#e9eef5"][r],o=["#a58f6f","#9c938c","#a9b1c4"][r];i.slice(1).forEach(([l,c],h)=>{let[u,f]=i[h],d=13,p=Array.from({length:d+1},(y,m)=>{let g=m/d,x=u+(l-u)*g,_=f+(c-f)*g,b=yr(x,_);return{x:mt(x),h:b.h,z:b.z,wave:Math.sin(m*2.1+h)*.05}});u>l&&p.reverse(),n.push([Al(p,({x:y,h:m,z:g,wave:x})=>[[y,m+.035,g+t+.12+x],[y,m+.035,g-t-.3]]),a],[Al(p,({x:y,h:m,z:g,wave:x})=>[[y,m-1.15,g+t*.3],[y,m-.16,g+t+.05+x],[y,m+.035,g+t+.12+x]]),o]);for(let y=1;y<d;y+=2){let{x:m,h:g,z:x}=p[y];if(n.push([new Qt(.035,.045,.5,5).translate(m,g+.24,x+t+.02),"#8a6242"]),y+2<d){let{x:_,h:b}=p[y+2],S=Math.hypot(_-m,b-g);n.push([new Qt(.018,.018,S,4).rotateZ(Math.PI/2+Math.atan2(b-g,_-m)).translate((m+_)/2,(g+b)/2+.4,x+t+.02),"#e8d9b0"])}}});for(let[l,c]of s){let{h,z:u}=yr(l,c),f=Wa.wide/xe;n.push([pt(f*2,.34,1.35,mt(l),h-.17,u+.02,.1),"#9a93a0"],[pt(f*2-.16,.1,1.2,mt(l),h,u+.02,.05),r?"#f3f8ff":"#b9cf9c"]);for(let d of[-1,0,1])n.push([new zs(.42).scale(1.3,.8,.9).translate(mt(l)+d*f*.7,h-.5,u+.1),d?"#8a8390":"#948c96"])}});let e=new bt(_t(n.map(([i,s])=>[i,s])),jt({vertexColors:!0,rim:.1}));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e}function W3(){let n=nf.filter((o,l)=>l%3===0||l===nf.length-1).map(([o,l])=>({x:mt(o),...yr(o,l)})),t=new C,e=new C,i=new C,s=new C(0,1,0),r=o=>(l,c)=>{let h=n[Math.max(0,c-1)],u=n[Math.min(n.length-1,c+1)];return e.set(u.x-h.x,u.h-h.h,u.z-h.z).normalize(),t.crossVectors(s,e).normalize(),i.crossVectors(e,t).normalize(),o.map(([f,d])=>[l.x+t.x*f+i.x*d,l.h+t.y*f+i.y*d,l.z+t.z*f+i.z*d])},a=new bt(_t([[Al(n,r([[.52,.16],[.3,.09],[-.3,.09],[-.52,.16]])),"#bfe6ff"],[Al(n,r([[.95,-.12],[.82,.34],[.62,.36],[.52,.16]])),"#ffffff"],[Al(n,r([[-.52,.16],[-.62,.36],[-.82,.34],[-.95,-.12]])),"#ffffff"]]),jt({vertexColors:!0,rim:.3,side:on}));return a.receiveShadow=!0,a.frustumCulled=!1,a}function X3(){let n=[],t=(a,o)=>{let{x:l,h:c,z:h}=rn(a);for(let[u,f]of o)n.push([u.translate(l,c,h),f])},e="#9b6b43",i="#c98f5e";tf.forEach((a,o)=>{let[l,c]=[["#f0704f","#fff0d0"],["#3f9bdc","#ffe08a"]][o],h=a.r/xe;t(a,[[new Qt(h*1.12,h*1.12,2.5,3,1).rotateX(Math.PI/2).rotateZ(Math.PI).scale(1,1.05,1).translate(0,h*.55,-.1),l],[new _e(.5,1.15,3,1).rotateY(Math.PI/6).scale(1,1,.1).translate(0,.56,1.17),"#5b3a3a"],[pt(.12,.12,2.7,0,h*1.72,-.1,.04),c],...tr(u=>[[new Qt(.05,.05,1.9,5).rotateZ(u*.62).translate(u*.6,.85,1.2),c]])])}),t(cl,[...Array.from({length:8},(a,o)=>{let l=o/8*6.283;return[dn(.15,Math.cos(l)*.5,.06,Math.sin(l)*.5,1,.8,1,6),o%2?"#9a93a0":"#b5aeb8"]}),...[0,1,2].map(a=>[new Qt(.06,.07,.7,6).rotateZ(1.2).rotateY(a*2.1).translate(0,.16,0),e]),...[[-1.5,.5,.5],[1.45,.7,-.6]].map(([a,o,l])=>[new Qt(.2,.2,1.3,9).rotateZ(Math.PI/2).rotateY(l).translate(a,.2,o),i])]);let s={x:(Di.wall[0]+Di.wall[2])/2,y:(Di.wall[1]+Di.wall[3])/2};t(s,[[pt(3.1,.9,.7,0,.45,.45,.06),i],[pt(3.3,.12,.9,0,.95,.45,.04),"#fff1cf"],...tr(a=>[[pt(.14,2.5,.14,a*1.5,1.25,.75,.04),e],[pt(.14,2.7,.14,a*1.5,1.35,-.7,.04),e]]),[pt(3.1,1.6,.12,0,1.2,-.75,.04),"#b98350"],...Array.from({length:6},(a,o)=>[pt(.58,.1,2,-1.45+o*.58,2.62,.1,.04).rotateX(.12),o%2?"#fff6e2":"#e4703a"]),...[-.9,0,.9].map((a,o)=>[new Kt(.24,.07,6,14).translate(a,1.35,-.6),["#ffce3a","#ff7f9d","#7fd6a8"][o]]),...tr(a=>[[pt(.2,.3,.16,a*.16-.6,1.16,.5,.06),"#ff7a3a"],[pt(.2,.12,.34,a*.16-.6,1.07,.58,.05),"#4b3a33"]]),[new Kt(.22,.06,6,14).rotateX(Math.PI/2).translate(.55,1.07,.5),"#ffce3a"],[new Kt(.2,.06,6,14).rotateX(Math.PI/2).translate(.55,1.17,.5),"#ffdb6b"]]);for(let a of[-1,1])t({x:Yr.x+a*62,y:Yr.y+10},[[new Qt(.12,.15,1.9,7).translate(0,.95,0),e],[qt(.17,0,1.95,0,8),"#ffce3a"]]);for(let a=0;a<20;a++){let o=a/20*6.283,l=1+a%3*.05;t({x:ei.x+Math.cos(o)*ei.rx*l,y:ei.y+Math.sin(o)*ei.ry*l},[[new zs(.3+a%4*.05).scale(1.2,.7,1).rotateY(a),a%2?"#b3a9a6":"#988f94"],...a%3?[]:[[dn(.24,0,.17,0,1.2,.5,1,7),"#ffffff"]]])}t(ei,[[new Kn(1,30).rotateX(-Math.PI/2).scale(ei.rx/xe,1,ei.ry/xe).translate(0,.012,0),"#6b8f97"]]),t({x:Vi.x,y:Vi.y-46},[[new Qt(.05,.07,3.4,7).translate(0,1.7,0),"#f3f6fb"],[qt(.11,0,3.45,0,8),"#ffce3a"],...[0,1,2,3,4].map(a=>[new zs(.34-a*.02).scale(1.2,.8,1).translate(Math.cos(a*1.26)*.42,.12,Math.sin(a*1.26)*.36),a%2?"#a8adc0":"#c3c8d8"])]),t({x:Ys.x,y:Ys.y-40},[...[0,1,2].map(a=>[new Qt(.035,.045,1.2,5).translate(0,-.55,0).rotateZ(.32).rotateY(a*2.09).translate(0,1.15,0),e]),[new Qt(.13,.17,1.1,10).rotateX(1.2).translate(0,1.35,.05),"#e8b84f"],[new Qt(.19,.19,.12,10).rotateX(1.2).translate(0,1.54,.55),"#a5533f"]]),t({x:Xa.x+5,y:Xa.y-6},tr(a=>[[new Qt(.07,.09,2,6).translate(a*.85,1,0),"#e4574d"],[pt(.5,.3,.06,a*.62,1.85,0,.02),"#ffffff"]])),t(Xs,[[pt(2.6,.12,1.8,0,.04,.6,.05),i],...[-1,0,1].map(a=>[pt(.06,.02,1.7,a*.7,.12,.6,.01),"#8a6242"]),[new Qt(.04,.05,2.4,6).translate(-1.6,1.2,0),"#f3f6fb"],[new _e(.2,.9,9,1,!0).rotateZ(Math.PI/2+.2).translate(-1.12,2.25,0),"#ff8438"]]);let r=new bt(_t(n),jt({vertexColors:!0,rim:.15,side:on}));return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}function q3(){let n=Qe(606),t=[],e=["#8fd8ff","#b79aff","#ff9ddb","#9af0e0"],{x:i,h:s,z:r}=rn(qs);for(let o=0;o<46;o++){let l=Math.PI*(1.03+n()*.94),c=.92+n()*.36,h=.35+n()*.75,u=h*(1.7+n()*1.3),f=Math.cos(l)*qs.r*c/xe,d=Math.sin(l)*qs.r*.62*c/xe;t.push([_t([[new Qt(h*.26,h*.32,u,6).translate(0,u/2,0),"#ffffff"],[new _e(h*.26,h*.55,6).translate(0,u+h*.27,0),"#ffffff"]]).rotateZ((n()-.5)*.8).rotateX((n()-.5)*.5).translate(i+f,s-.1,r+d),e[Math.floor(n()*4)]])}let a=new bt(_t(t),jt({vertexColors:!0,rim:1.1,emissive:"#5a4a9c",emissiveIntensity:.55}));return a.castShadow=!0,a}var Y3=()=>_t([[new Qt(.1,.15,.5,6).translate(0,.25,0),"#7a5638"],...[[.78,1,.85],[.62,.9,1.4],[.42,.8,1.95]].flatMap(([n,t,e],i)=>[[new _e(n,t,8).translate(0,e,0),["#3f7f62","#478a6a","#529674"][i]],[new _e(n*.72,t*.6,8).translate(0,e+t*.24,0),"#f4faff"]])]),Z3=()=>_t([[new cr(.68,0).scale(1.1,.95,1).translate(0,.3,0),"#a39ca6"],[new cr(.42,0).scale(1,.8,1).translate(.5,.14,.3),"#b5aeb8"],[dn(.5,-.02,.72,-.05,1.1,.4,1,8),"#fbfdff"]]),w1={goat:["#f6f1e6","#d9cfc0","#6b5a50"],leopard:["#eef0f5","#ffffff","#6f7488"]},T1={goat:{size:.8,tall:1.5,body:()=>{let[n,t,e]=w1.goat;return[[dn(.44,0,.86,0,.95,.92,1.45,14),n],[dn(.3,0,1.12,.52,.82,1.1,.85,10),n],[dn(.27,0,1.42,.72,.9,.92,1.1,12),n],[dn(.15,0,1.33,.97,.95,.8,.9,9),"#ffe1d2"],[dn(.035,0,1.39,1.11,1.2,.8,.8,6),"#6b4a4a"],...E1(.15,1.48,.91,.055),[new _e(.09,.3,6).rotateX(Math.PI-.2).translate(0,1.12,.95),t],...tr(i=>[[new Kt(.24,.06,6,9,2.3).rotateY(Math.PI/2+i*.3).rotateX(-.5).translate(i*.12,1.6,.5),e],[dn(.1,i*.28,1.46,.66,1.5,.5,.7,7),t],[dn(.06,i*.17,1.37,.9,1,.6,.4,6),"#ffb7a8"]]),[dn(.12,0,1.08,-.66,.8,1.2,.8,7),t],[dn(.34,0,.66,.1,.9,.5,1.3,9),t]]},legs:[[.24,.4],[-.24,.4],[.24,-.4],[-.24,-.4]],leg:[.6,.1,"#f6f1e6","#6b5a50"],hip:.62},leopard:{size:.84,tall:1.35,body:()=>{let[n,t,e]=w1.leopard;return[[dn(.4,0,.72,0,.95,.9,1.6,14),n],[dn(.3,0,.6,.1,.9,.7,1.35,10),t],[dn(.4,0,1.08,.74,1,.88,.9,14),n],[dn(.17,0,.98,1.06,1.15,.75,.7,9),t],[dn(.05,0,1.05,1.17,1.2,.8,.7,6),"#ff9db5"],...E1(.17,1.14,1.03,.065),...tr(i=>[[dn(.13,i*.27,1.42,.66,1,1,.6,8),n],[dn(.08,i*.27,1.41,.71,1,1,.5,7),"#ffb7c5"],[dn(.055,i*.23,1.02,1.03,1,.6,.4,6),"#ffb7c5"],...[[.3,.9,.35],[.36,.7,.05],[.33,.92,-.2],[.3,.72,-.42],[.2,1.05,.1],[.16,1.05,-.35],[.3,1.25,.5]].map(([s,r,a],o)=>[new Kt(.065-o%2*.012,.022,5,8).rotateY(i*1.25).translate(i*s,r,a),e])])]},legs:[[.22,.42],[-.22,.42],[.22,-.42],[-.22,-.42]],leg:[.5,.125,"#eef0f5","#ffffff"],hip:.52,tail:!0}};function A1(n,{detail:t=1}={}){let e=new Me,i=jt({vertexColors:!0});e.visible=!1;let s=q3();e.add(G3(),V3(),W3(),X3(),s);let r=(at,Ht,Nt,Rt)=>{let Ut=new Ye(at,hi(Ht),Nt);return Ut.customDepthMaterial=qn.repeated,Ut.frustumCulled=!1,Ut.castShadow=!!Rt,Ut.receiveShadow=!1,e.add(Ut),Ut},a=new se,o=new Xe,l=new An(0,0,0,"YXZ"),c=new C,h=new C,u=new Gt,f=(at,Ht,Nt,Rt,Ut,nt,Pt,$=0,dt=Pt)=>at.setMatrixAt(Ht,a.compose(c.set(Nt,Rt,Ut),o.setFromEuler(l.set($,nt,0)),h.set(Pt,dt,Pt))),d=Qe(4242),p=sf.filter(({tree:at})=>at).map(at=>({...rn(at),size:at.size,turn:at.turn}));for(let at=0;at<110*t;at++){let Ht=d()<.5,Nt=Ht?Vn.camp.left-40-d()*900:Vn.camp.right+60+d()*900,Rt=Vn.camp.from+260-d()*860,Ut=Math.max(0,Vn.camp.left-60-Nt,Nt-Vn.camp.right-60)/xe;p.push({x:mt(Nt),h:Math.min(4,Ut*.42)-.1,z:At(Rt),size:.9+d()*.7,turn:d()*6})}let y=r(Y3(),Ln(jt({vertexColors:!0})),p.length,!0),m=sf.filter(({tree:at})=>!at),g=r(Z3(),i,m.length,!0);p.forEach(({x:at,h:Ht,z:Nt,size:Rt,turn:Ut},nt)=>f(y,nt,at,Ht,Nt,Ut,Rt)),m.forEach((at,Ht)=>{let{x:Nt,h:Rt,z:Ut}=rn(at);f(g,Ht,Nt,Rt,Ut,at.turn,at.size)});let x=[],_=[];for(let[at,{from:Ht,to:Nt,left:Rt,right:Ut}]of Object.entries(Vn))for(let nt=0;nt<{camp:210,spring:110,cave:40,summit:26}[at]*t;nt++){let Pt=Rt+20+d()*(Ut-Rt-40),$=Ht-14-d()*(Ht-Nt-28),dt={x:mt(Pt),...wd($),turn:d()*6,size:.7+d()*.8};ef(Pt,$)&&(at==="camp"||at==="spring"&&d()<.45?x.push({...dt,color:["#7fb866","#8cc473","#ffe08a","#f5a9c8","#9fc6f5"][d()<.7?Math.floor(d()*2):2+Math.floor(d()*3)]}):_.push(dt))}let b=r(_t([0,1,2,3,4].map(at=>[new _e(.045,.3+at%3*.1,4).translate(0,.15,0).rotateZ((at-2)*.28).rotateY(at*1.3).translate(Math.cos(at*1.3)*.08,0,Math.sin(at*1.3)*.08),"#ffffff"])),jt({vertexColors:!0,sway:.12}),x.length);x.forEach(({x:at,h:Ht,z:Nt,turn:Rt,size:Ut,color:nt},Pt)=>{f(b,Pt,at,Ht-.03,Nt,Rt,Ut),b.setColorAt(Pt,u.set(nt))});let S=r(_t([[dn(.5,0,0,0,1.5,.34,1,14),"#eef4fd"],[dn(.34,.5,-.02,.2,1.2,.4,1,11),"#e6eefa"]]),i,_.length);_.forEach(({x:at,h:Ht,z:Nt,turn:Rt,size:Ut},nt)=>f(S,nt,at,Ht-.04,Nt,Rt,Ut)),S.receiveShadow=!0;let v=r(new zs(.2).scale(1.25,.8,.75),jt({rim:.3}),jh.flat().length,!0),M=["#ff8a5c","#ffd25e","#7fd6a8","#7fb8f5","#f59ac5"],E=0;jh.forEach((at,Ht)=>{let{up:Nt,back:Rt}=Ni[Ht],Ut=Math.atan2(Rt,Nt);for(let nt of at){let{h:Pt,z:$}=yr(nt.x,nt.y);f(v,E,mt(nt.x),Pt+.06,$+.09,0,nt.size*1.15,-Ut),v.setColorAt(E++,u.set(M[(E*7+Ht)%M.length]))}});let P=new bt(new Kn(1,40).rotateX(-Math.PI/2).scale(ei.rx/xe,1,ei.ry/xe),jt({color:"#6fd6d8",transparent:!0,opacity:.8,rim:0,paint:"float ring = sin(length(p.xz * vec2(1., 1.7)) * 5. - uTime * 1.6) + sin(p.x * 3.1 + uTime * .9); diffuseColor.rgb += vec3(.32) * smoothstep(1.25, 1.75, ring);"})),R=rn(ei);P.position.set(R.x,R.h+.14,R.z);let A=new bt(_t([[new _e(.26,.8,7).translate(0,.4,0),"#ff8a2c"],[new _e(.16,.55,7).translate(.02,.3,.1),"#ffe06a"],[new _e(.14,.5,6).rotateZ(.25).translate(-.16,.28,0),"#ffb03a"]]),new en({vertexColors:!0})),U=rn(cl);A.position.set(U.x,U.h+.14,U.z);let N=new nn(1.9,.95,12,3).translate(.95,0,0),z=N.attributes.position.array.slice(),H=rn({x:Vi.x,y:Vi.y-46}),q=new bt(N,$i("\u0110\u1EC9nh n\xFAi",{back:"#e4574d",ink:"#ffffff",height:128})),V="";q.material.side=on,q.position.set(H.x+.06,H.h+2.85,H.z),q.castShadow=!0;let O=new He,I=[30,14,26],B=Math.round(260*t),Q=Qe(17);O.setAttribute("position",new $e(Float32Array.from({length:B*3},(at,Ht)=>Q()*I[Ht%3]),3));let ft=new Lr(O,new In({uniforms:{uTime:ni,uEye:{value:new C},uShow:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime; uniform vec3 uEye; const vec3 room = vec3(${I.map(at=>at.toFixed(1)).join(",")});
      void main(){ vec3 at = mod(position + vec3(uTime * .55 + sin(uTime * .7 + position.y) * .4, -uTime * 1.15, uTime * .2) - uEye, room) - room * vec3(.5, .2, .55) + uEye; vec4 eye = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * eye; gl_PointSize = 62. / -eye.z * (.7 + fract(position.x) * .7); }`,fragmentShader:"uniform float uShow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., 1., uShow * smoothstep(.5, .15, d)); }"}));ft.frustumCulled=!1,ft.renderOrder=3,e.add(P,A,q,ft);let Y=new Map,W=jt({color:"#ffd25e",rim:.3});function ct({slope:at,x:Ht}){let{from:Nt,to:Rt}=Ni[at],Ut=Array.from({length:15},(Pt,$)=>{let dt=wd(Rt-22+(Nt-Rt+16)*$/14);return new C(mt(Ht)+Math.sin($*1.4)*.05,dt.h+.16,dt.z+.2)}),nt=new bt(_t([[new Hs(new ys(Ut),42,.055,5),"#ffffff"],...[2,4,6,8,10,12].map(Pt=>[qt(.1,Ut[Pt].x,Ut[Pt].y,Ut[Pt].z,7),"#ffffff"]),[new Qt(.06,.09,.6,6).translate(Ut[0].x,Ut[0].y+.1,Ut[0].z-.1),"#e4574d"]]),W);return nt.castShadow=!0,nt.frustumCulled=!1,e.add(nt),nt}let St=Object.fromEntries(Object.entries(T1).map(([at,{size:Ht,body:Nt,legs:Rt,leg:[Ut,nt,Pt,$],hip:dt,tail:X}])=>{let j=new Me,tt=new bt(_t(Nt()),i),ut=Rt.map(([Tt,Dt])=>{let F=new bt(_t(H3(0,0,Ut,nt,Pt,$)),i);return F.position.set(Tt,dt,Dt),F.castShadow=!0,j.add(F),F});if(X){let Tt=new bt(_t(Array.from({length:7},(Dt,F)=>[dn(.13+F*.008,0,Math.sin(F*.5)*.16,-F*.16,1,1,1.1,8),F%2?"#c9cedb":"#eef0f5"])),i);Tt.position.set(0,.82,-.58),j.add(Tt),ut.tail=Tt}return tt.castShadow=!0,j.add(tt),j.scale.setScalar(Ht),j.visible=!1,e.add(j),[at,{root:j,parts:ut,turn:0,step:0}]}));n.add(e);let Bt={air:new Gt,sky:new Gt,ground:new Gt,sun:new Gt,glow:1.5,light:1.8,near:26,far:62};function It(at){let Ht=at<bp[1].at?0:1,Nt=bp[Ht],Rt=bp[Ht+1],Ut=Math.max(0,Math.min(1,(at-Nt.at)/(Rt.at-Nt.at)));for(let nt of["air","sky","ground","sun"])Bt[nt].set(Nt[nt]).lerp(u.set(Rt[nt]),Ut);for(let nt of["glow","light","near","far"])Bt[nt]=Nt[nt]+(Rt[nt]-Nt[nt])*Ut}return It(0),{group:e,mood:Bt,shine:It,leave(){},update(at,Ht,Nt,Rt,{ropes:Ut,flag:nt},Pt,$,dt){It(Rt.y);let X=(j,tt=0)=>Math.abs(j.x-Rt.x)<13+tt&&Math.abs(j.z-Rt.z)<16+tt;if(V!==(nt?.name??"")){V=nt?.name??"";let j=q.material;q.material=$i(V||"\u0110\u1EC9nh n\xFAi",{back:"#e4574d",ink:"#ffffff",height:128}),q.material.side=on,j.map.dispose(),j.dispose()}if(q.visible=X(H,6),q.visible){let j=N.attributes.position;for(let tt=0;tt<j.count;tt++){let ut=z[tt*3];j.setXYZ(tt,ut,z[tt*3+1]+Math.sin(Ht/420+ut)*.03*ut,Math.sin(Ht/190+ut*2.6)*.13*Math.min(1,ut))}j.needsUpdate=!0}if(A.visible=X(U,2),A.scale.set(1+Math.sin(Ht/90)*.08,1+Math.sin(Ht/130)*.16+Math.sin(Ht/47)*.07,1),A.rotation.y=Ht/700,!Pt&&X(R,1)&&Math.random()<at*7){let j=Math.random()*6.283,tt=Math.random();dt.steam(R.x+Math.cos(j)*tt*2.8,R.h+.3,R.z+Math.sin(j)*tt*1.5)}s.material.emissiveIntensity=.5+Math.sin(Ht/900)*.16,ft.visible=!Pt&&Rt.y>5,ft.material.uniforms.uShow.value=Math.min(.9,(Rt.y-5)/6),ft.material.uniforms.uEye.value.set(Rt.x,Rt.y,Rt.z);for(let{id:j,slope:tt,x:ut}of Ut){let Tt=j+tt+ut;Y.has(Tt)||Y.set(Tt,ct({slope:tt,x:ut}))}for(let[j,tt]of Y)Ut.some(({id:ut,slope:Tt,x:Dt})=>ut+Tt+Dt===j)||(tt.removeFromParent(),tt.geometry.dispose(),Y.delete(j));for(let[j,tt]of Object.entries(St)){let ut=Rd(j,Nt),Tt=rn(ut),{root:Dt,parts:F}=tt;if(Dt.visible=X(Tt,2),!Dt.visible)continue;tt.step+=at*ut.speed*7;let ye=ut.speed?Math.atan2(ut.vx,ut.vy):tt.turn,pe=ut.speed?Math.sin(tt.step)*.55:0;tt.turn+=Math.atan2(Math.sin(ye-tt.turn),Math.cos(ye-tt.turn))*Math.min(1,at*4),Dt.position.set(Tt.x,Tt.h+Math.abs(Math.sin(tt.step))*(ut.speed?.05:0),Tt.z),Dt.rotation.y=tt.turn,F.forEach((he,Lt)=>{he.rotation.x=Lt===0||Lt===3?pe:-pe}),F.tail&&(F.tail.rotation.y=Math.sin(Ht/600)*.5,F.tail.rotation.x=-.3+Math.sin(Ht/900)*.15),Object.assign(tt,{x:ut.x,y:ut.y}),$.add(Tt.x,Tt.z,.5,Tt.h+.03)}},get beasts(){return Object.entries(St).filter(([,{root:at}])=>at.visible).map(([at,{root:Ht,x:Nt,y:Rt}])=>({id:at,x:Nt,y:Rt,spot:Ht.position,tall:T1[at].tall,...al[at]}))},cheer(at){return St[at]?.root.visible?St[at].root.position:null}}}function R1(n){let t=[],e=[mt(Wn.x),0,At(Wn.y)],i="#f7fbff",s=Qe(99);for(let o of[-1,1])t.push([pt(.62,2.7,.62,o*1.65,1.35,0,.12),"#a39ca6"],[pt(.82,.3,.82,o*1.65,2.75,0,.1),"#b5aeb8"],[dn(.44,o*1.65,2.95,0,1,.5,1,9),i],[new zs(.5).translate(o*2.25,.2,.25),"#948c96"]);t.push([pt(4.3,.42,.5,0,3.12,0,.1),"#9b6b43"],[pt(4,.14,.56,0,3.38,0,.06),i]);for(let[o,l,c,h]of[[-9,-17,9,9],[1,-21,12,14],[11,-18,9,8.5]]){let u=new _e(c,h,9,4),f=u.attributes.position;for(let d=0;d<f.count;d++)f.getY(d)<h/2-.1&&f.setXYZ(d,f.getX(d)*(.86+s()*.28),f.getY(d),f.getZ(d)*(.86+s()*.28));t.push([u.translate(o,h/2-1,l),"#9aa3b5"],[new _e(c*.46,h*.46,9).translate(o,h*.77-.95,l+.05),i])}let r=new bt(_t(t),jt({vertexColors:!0,rim:.12}));r.position.set(...e),r.castShadow=!0;let a=new bt(new nn(2.6,.5),$i("N\xFAi Tuy\u1EBFt",{width:320,height:64,back:"#fff1cf"}));return a.position.set(e[0],3.12,e[2]+.27),n.add(r,a),{mesh:r,sign:a}}function C1(n){let t=new Me,e=jt({vertexColors:!0,side:on,rim:.3});return t.add(new bt(n==="sled"?_t([[pt(.72,.09,1.35,0,.24,0,.04),"#e4703a"],...tr(i=>[[pt(.07,.07,1.5,i*.3,.05,0,.03),"#8a5a3a"],[pt(.07,.24,.07,i*.3,.15,.4,.02),"#8a5a3a"],[pt(.07,.24,.07,i*.3,.15,-.4,.02),"#8a5a3a"],[new Kt(.17,.035,5,8,2.2).rotateY(Math.PI/2).translate(i*.3,.22,.74),"#8a5a3a"]]),[pt(.6,.06,.5,0,.31,-.3,.03),"#ffd25e"]]):_t([...Array.from({length:9},(i,s)=>{let r=(s-4)*.2;return[new nn(.62,1.35,2,3).rotateX(-Math.PI/2+.1).translate(0,0,0).rotateZ(-r*.9).translate(Math.sin(r)*2.9,Math.cos(r)*1.7+1,-.1),["#ff6f61","#fff6e2","#ffd25e"][s%3]]}),...tr(i=>[-.4,.4].flatMap(s=>[1.05,2.1].map(r=>{let a=new C(i*r,2.62-r*r*.13,s),o=new C(i*.22,.95,0),l=a.distanceTo(o);return[new Qt(.012,.012,l,3).translate(0,l/2,0).applyQuaternion(new Xe().setFromUnitVectors(new C(0,1,0),a.clone().sub(o).normalize())).translate(o.x,o.y,o.z),"#ffffff"]})))]),e)),t.children[0].castShadow=!0,{id:n,root:t,dispose(){t.removeFromParent(),t.children[0].geometry.dispose(),e.dispose()}}}function P1(n,t){let e={pinecone:n.geometry["prop-pinecone"],mushroom:n.geometry["prop-morel"],bamboo:_t([[new _e(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new _e(.14,.22,9).translate(0,.11,0),"#a5764c"],[new _e(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:_t([[new ue(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new ue(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[Et(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:_t([...[-1.1,-.55,0,.55,1.1].map((a,o)=>[new _e(.09,.3-Math.abs(o-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(a).translate(0,.16,0),o%2?"#f0683a":"#e44c35"]),[Et(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:_t([...[-2,-1,0,1,2].map(a=>[new ue(1,8,6).scale(.055,.19-Math.abs(a)*.018,.07).translate(0,.15,0).rotateZ(a*-.36).translate(0,.03,0),a%2?"#ffb7a3":"#ffe1d2"]),[qt(.07,0,.05,0,8),"#ff9d86"]]),starfish:_t([...[0,1,2,3,4].map(a=>[new _e(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(a*1.2566),a%2?"#ff9a4d":"#ff8438"]),[qt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(a=>[qt(.018,Math.sin(a*-1.2566)*.13,Math.cos(a*1.2566)*.13,.045,5),"#fff0d8"])].map(([a,o])=>[a.translate(0,.24,0),o])),crystal:_t([[new kn(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new kn(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new kn(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]]),coral:_t([...[-.7,0,.7].flatMap((a,o)=>[[new Qt(.03,.055,.34+o%2*.1,6).translate(0,.18,0).rotateZ(a).translate(0,.02,0),o%2?"#ff7f9d":"#ff9db5"],[qt(.055,-Math.sin(a)*(.36+o%2*.1),.02+Math.cos(a)*(.36+o%2*.1),0,7),"#ffd0da"]])]),pearl:_t([...[0,1].map(a=>[new ue(.24,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,.5,.9).rotateX(a?-.95:Math.PI).translate(0,a?.16:.13,a?-.08:0),a?"#cdb4e6":"#b79ad6"]),[qt(.095,0,.17,.05,11),"#ffffff"]]),mountainherb:_t([...[0,1,2,3,4].map(a=>{let o=a*1.256;return[new ue(1,8,5).scale(.06,.17,.03).translate(0,.16,0).rotateZ(.55).rotateY(o),a%2?"#6fbf5e":"#8fd672"]}),[qt(.05,0,.3,0,7),"#ffe27a"]]),edelweiss:_t([[new Qt(.018,.025,.24,5).translate(0,.12,0),"#8fb58a"],...Array.from({length:8},(a,o)=>[new ue(1,7,5).scale(.045,.035,.13).translate(0,0,.13).rotateY(o*.785).translate(0,.26+o%2*.02,0),o%2?"#ffffff":"#eef3ff"]),...[0,1,2].map(a=>[qt(.045,Math.cos(a*2.1)*.045,.3,Math.sin(a*2.1)*.045,7),"#ffd84f"])]),quartz:_t([[-.12,.3,-.3,"#c6a8ff"],[.02,.46,.05,"#e3d2ff"],[.15,.26,.42,"#a98cf0"]].flatMap(([a,o,l,c])=>[[new Qt(.06,.075,o,6).translate(0,o/2,0).rotateZ(-l).translate(a,0,0),c],[new _e(.06,.12,6).translate(0,o+.06,0).rotateZ(-l).translate(a,0,0),"#f6efff"]])),oldcoin:_t([[Et(.17,.17,.05,0,0,0,16).rotateX(Math.PI/2).translate(0,.2,0),"#f0b93a"],[Et(.125,.125,.06,0,0,0,14).rotateX(Math.PI/2).translate(0,.2,0),"#ffd96a"],[pt(.07,.07,.066,0,.2,0,.008),"#b8842a"]])},i=jt({vertexColors:!0,rim:.6}),s=Ml.map(rn),r=Ml.map((a,o)=>{let l=new bt(e[a.kind],i);return l.position.set(s[o].x,s[o].h,s[o].z),t.add(l),l});return{update(a,o,l,c){r.forEach((h,u)=>{let{x:f,z:d}=h.position;if(Math.abs(f-l.x)>17||Math.abs(d-l.z)>20){h.visible=!1;return}let{cycle:p,kind:y}=Gg(u,o);h.visible=c[u]!==p,h.geometry=e[y],h.position.y=s[u].h+.06+Math.abs(Math.sin(a/420+u))*.09,h.rotation.y=a/1300+u,h.scale.setScalar(y==="crystal"?1.5:1.35)})}}}function $3(n){let[t,e,i,s]=Bn.wall,r=(i-t)/xe,a=(s-e)/xe,o=mt((t+i)/2),l=At((e+s)/2),c=f=>f%2?"#b77d4f":"#a56c41",h=[];for(let f=0;f<7;f++){let d=.14+f*.27,p=f>2;h.push([Et(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l-a/2),c(f)]);for(let y of[-1,1])h.push([Et(.135,.135,a+.3,0,0,0,8).rotateX(Math.PI/2).translate(o+y*r/2,d+.02,l),c(f+1)]);p||h.push([Et(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l+a/2),c(f)])}h.push([pt(r+.4,.1,.5,o,.86,l+a/2+.06,.04),"#e3b374"],[pt(r,.06,a,o,.05,l,.02),"#7d5a3c"]);for(let f of[-1,1])for(let d=0;d<(f>0?3:5);d++)h.push([new xn(r+.9,.07,.42).rotateX(f*.62).translate(o,2.72-d*.235,l+f*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([Et(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(o,2.86,l),"#3f7449"]),h.push([Et(.24,.2,.5,o-r/2-.45,.25,l+a/2+.15,12),"#b98048"],[Et(.25,.25,.05,o-r/2-.45,.42,l+a/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((f,d)=>[Et(.015,.015,.5,o-r/2-.45+f,.62,l+a/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((f,d)=>[qt(.045,o-r/2-.45+f,.88,l+a/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((f,d)=>[new Qt(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(o+r/2+.62,.5-d*.001,l+a/2+.1+d*.012),f]));let u=new bt(_t(h),n);return u.castShadow=u.receiveShadow=!0,u}var J3=()=>_t([[qt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[qt(.13,-.12,.32,.05,9),"#e58f70"],[Et(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[qt(.065,.41,.47,.03,7),"#fff6e4"],[qt(.065,.43,.4,-.03,7),"#fff6e4"]]);function I1(n,t,e,i){let s=jt({vertexColors:!0}),r=new Me,a=$3(s),o=El({label:Bn.label,icon:Bn.icon,x:Bn.wall[0]-62,y:Bn.y-8},s),l=new qi(n,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(mt((Bn.wall[0]+Bn.wall[2])/2)+.55,.5,At(Bn.wall[3])-.5),r.add(a,o,l.root);let c=(E,P,R)=>{let A=new Ye(E,hi(P),R);return A.customDepthMaterial=qn.repeated,A.count=0,A.frustumCulled=!1,A.instanceMatrix.setUsage(Gr),t.add(A),A},h=c(gp(),s,16),u=c(J3(),s,24),f=c(new Kn(.075,12).rotateX(-Math.PI/2),new en({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new Nr(.3,.38,24).rotateX(-Math.PI/2),new en({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);f.renderOrder=6,u.castShadow=h.castShadow=!0,t.add(r);let p=new se,y=new Xe,m=new C,g=new C(1,1,1),x=new C(0,1,0),_=new C(0,0,1),b=new C,S=new Set,v=new Map;return{update(E,P,R,A,U,N){r.visible=Math.hypot(A.x-mt(Bn.x),A.z-At(Bn.y))<24,r.visible&&l.update(E,P,N&&Math.hypot(N.x-Bn.x,N.y-Bn.y)<130?{kind:"wave",time:P}:{});let z=0;for(let{from:q,way:V,far:O,time:I,beast:B,x:Q,y:ft,down:Y,safe:W}of U.flights){let ct=(R-I)/Vg(O),St=I+":"+q.x;if(ct>=1&&!S.has(St)){S.add(St);let Bt=mt(Q??q.x+V.x*O),It=At(ft??q.y+V.y*O);B?W?i.hearts(Bt,1.4,It,4):i.burst(Bt,.9,It,["#ffffff","#fff6d5","#ffe27a"],Y?6:9):i.dust(Bt,It),Y&&M(Bt,It,1.4)}if(!(ct<0||ct>=1)&&(b.set(V.x,.12-ct*.24,V.y).normalize(),h.setMatrixAt(z++,p.compose(m.set(mt(q.x+V.x*O*ct),.78+Math.sin(ct*Math.PI)*.12,At(q.y+V.y*O*ct)),y.setFromUnitVectors(_,b),g)),z>=16))break}h.count=z,h.instanceMatrix.needsUpdate=!0,S.size>60&&S.clear();for(let[q,{back:V}]of Object.entries(U.beasts))V>R&&v.set(q,V);z=0;let H=0;for(let{x:q,y:V,born:O,until:I,owner:B,free:Q,kind:ft}of U.meat){if(R<O||z>=24)continue;let Y=mt(q),W=At(V),ct=Math.min(1,(R-O)/350),St=ct*(I-R<8e3&&Math.sin(P/90)>.3?.6:1)*(Oi[ft].big?1.35:.95);Math.abs(Y-A.x)>20||Math.abs(W-A.z)>22||(u.setMatrixAt(z++,p.compose(m.set(Y,.12+Math.abs(Math.sin(P/380+q))*.12+Math.sin(ct*Math.PI)*.7,W),y.setFromAxisAngle(x,P/900+q),g.setScalar(Math.max(.01,St)))),(B===U.own||R>=Q)&&d.setMatrixAt(H++,p.compose(m.set(Y,.03,W),y.identity(),g.setScalar(1+Math.sin(P/220)*.08))))}if(g.setScalar(1),u.count=z,u.instanceMatrix.needsUpdate=!0,d.count=H,d.instanceMatrix.needsUpdate=!0,z=0,U.aim&&N)for(let q=34+P/9%20;q<U.aim.far&&z<22;q+=20)f.setMatrixAt(z++,p.compose(m.set(mt(N.x+U.aim.x*q),.05,At(N.y+U.aim.y*q)),y.identity(),g.setScalar(1.25-q/800)));g.setScalar(1),f.count=z,f.instanceMatrix.needsUpdate=!0},returned(E,P){return P>=v.get(E)?(v.delete(E),!0):!1},puff:M};function M(E,P,R=1){for(let A=0;A<16;A++){let U=A/16*Math.PI*2,N=.5+Math.random()*.7;i.add("puff",E+Math.cos(U)*.25,.3+Math.random()*.8,P+Math.sin(U)*.25,{vx:Math.cos(U)*N,vy:.35+Math.random()*.5,vz:Math.sin(U)*N,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*R,color:A%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function L1({last:n,start:t=0}){let e=Math.min(n,Math.max(0,t)),i=[],s=0,r=null,a=0,o=12,l=0,c=90,h=!1,u=f=>(e=f,i=[],a=s,e);return{get level(){return e},step(f){if(!(f>0)||f>1){i=[];return}if(s+=f,i.push(f),i.length<45)return;let d=i.sort((y,m)=>y-m).slice(0,41),p=d.reduce((y,m)=>y+m,0)/d.length;if(i=[],p>.02){if(a=s,h)return h=!1,o=Math.min(600,o*4),u(e+1);if(s<l)return;if(e<n)return r??={level:e,pace:p},u(Math.min(n,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:y}=r;return r=null,l=s+c,c=Math.min(1200,c*3),u(y)}r=null;return}if(p>.0182){a=s;return}if(r=null,h&&s-a>6&&(h=!1),e>0&&s-a>o)return h=!0,u(e-1)}}}var Rl=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],D1={get(){try{let n=localStorage.getItem("vuon/quality");return n===null?NaN:Number(n)}catch{return NaN}},set(n){try{localStorage.setItem("vuon/quality",String(n))}catch{}}},N1=.69;function K3(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var io={sky:"#fffaf4",ground:"#bcd99a",glow:1.55,sun:"#fff3df",light:1.9};function vp(n){let t=new Vo(io.sky,io.ground,io.glow),e=new qo(io.sun,io.light);return n.add(t,e,e.target),e.userData.sky=t,e}async function j3({canvas:n,overlay:t,stage:e,still:i}){let s=await hg(),r=matchMedia("(pointer: coarse)").matches,a=D1.get(),o=Rl[a]?a:r?1:0,l=L1({last:Rl.length-1,start:o}),c=new Gh({canvas:n,antialias:o<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=an,c.shadowMap.enabled=!0,c.shadowMap.type=Or,c.info.autoReset=!1;let h=$g(s),u=new ar;u.background=new Gt("#bfe6f5"),u.fog=new So("#cdebd9",24,46);let f=vp(u);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,f.shadow.radius=5,f.shadow.intensity=.55;let d=new Hn(30,1.6,.5,120),p=new Me;u.add(p);let y=Rg(s,{detail:r?.6:1});p.add(y.group);let m=Rf(s,u),g=Lg(s,p,m,{detail:r?.6:1}),x=Og(s,p),_=qg(s,p),b=g1(s,p,m),S=I1(s,p,h,m),v=_1(p,m),M=P1(s,u),E=Kg(t),P,R,A="land",U=()=>R??=A1(u,{detail:r?.6:1});R1(p);let N=()=>P??=v1(u,{detail:r?.6:1}),z=new qi(s,"panda",{seed:3,lite:!0});z.root.scale.setScalar(ja),z.root.position.set(mt(yi.x),.4,At(yi.y)-.72),z.dress({hat:"cone"}),p.add(z.root);let H=F1(u,72),q=Jg({library:s,items:h,contactShadows:F1,lights:vp}),V=Q3(s),O={width:900,height:560},I=n.parentElement,B=!1,Q=!1,ft=0,Y={x:0,y:0,z:0,distance:17,ready:!1},W=new Map,ct=new Map,St=new Map,Bt=new Map,It=new Map,at=new Map,Ht=new Map,Nt=new Map,Rt=new Map,Ut=new C,nt=new Fr,Pt=new ri(new C(0,1,0),0),$=new di,dt=new se,X=new Ti(new C(-16,-1,-12),new C(16,6,12)),j=[],tt=[],ut=0,Tt=U1(Y);n.addEventListener("webglcontextlost",D=>{D.preventDefault(),Q=!0}),n.addEventListener("webglcontextrestored",()=>{Q=!1});function Dt(){let{ratio:D,shadow:J,pixels:K}=Rl[o];c.setPixelRatio(Math.min(devicePixelRatio||1,D,Math.sqrt(K*1e6/(O.width*O.height)))),c.setSize(O.width,O.height,!1),f.castShadow=J>0,J&&f.shadow.mapSize.x!==J&&(f.shadow.mapSize.set(J,J),f.shadow.map?.dispose(),f.shadow.map=null)}function F(){let D=n.getBoundingClientRect();!D.width||!D.height||(O={width:D.width,height:D.height},d.aspect=O.width/O.height,d.updateProjectionMatrix(),q.resize(O.width/O.height),Dt())}function ye(D){document.hidden||l.step(D)===void 0||({level:o}=l,D1.set(o),Dt())}function pe(D){D!==B&&(B=D,D?e.prepend(n):I.prepend(n),n.classList.toggle("at-table",D),E.clear(),F())}function he(D,J,K,lt,Mt){let it=D.get(J);return it&&it.animal!==K&&(it.dispose(),D.delete(J),it=null),it||(it=new qi(s,K,lt),it.root.scale.setScalar(Mt),u.add(it.root),D.set(J,it)),it}function Lt(D,J){for(let[K,lt]of D)J.has(K)||(lt.dispose(),D.delete(K))}let Be=new C,ce=new C(0,1,0),ge=new C(0,1,0);function L(D,J,K,lt=1){Y.filming&&(Object.assign(Y,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let Mt=O.height>520,it=J?Mt?15:11.2:20,Ct=K?it*.7:it,kt=J?J.x:Math.sin(ni.value*.07)*1.4,ne=J?J.z-.3:-.4,le=J?.y??0,ze=!Y.ready||i.matches||Math.hypot(kt-Y.x,ne-Y.z)>9,Ie=ze?1:1-Math.exp(-D*4.5*lt);Y.y+=(le-Y.y)*Ie;let w=ze?1:1-Math.exp(-D*5.5*lt);Y.x+=(kt-Y.x)*w,Y.z+=(ne-Y.z)*w,Y.distance+=(Ct-Y.distance)*(Y.ready?1-Math.exp(-D*3):1),Y.ready=!0,Y.aspect=d.aspect,d.position.set(Y.x,Y.y+.5+Math.sin(N1)*Y.distance,Y.z+Math.cos(N1)*Y.distance),d.lookAt(Y.x,Y.y+.5,Y.z),d.updateMatrixWorld(),et()}function T(D,J){let K=Y.filming?1-Math.exp(-D*(J.quick?26:9)):1;Y.filming=!0,Y.y=0,d.position.lerp(J.eye,K),Be.lerp(J.look,K),ce.lerp(J.up??ge,K).normalize(),d.up.copy(ce),d.lookAt(Be),d.up.set(0,1,0),Object.assign(u.fog,J.far?{near:48,far:118}:{near:24,far:46}),d.fov!==J.fov&&(d.fov=J.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let lt=J.reach?J.eye:J.look;Object.assign(Y,{x:lt.x,z:lt.z,reach:J.reach,tilt:Math.atan2(Be.x-d.position.x,Be.z-d.position.z)+d.position.y*.1}),J.reach||(Y.x=J.eye.x,Y.z=J.eye.z-5),et()}function et(){let D=.021484375,J=Math.round(Y.x/D)*D,K=Math.round(Y.z/D)*D,lt=Math.round(Y.y/D)*D;f.target.position.set(J,lt,K),f.position.set(J-6,lt+13,K+6.5),f.target.updateMatrixWorld()}function vt(D,J,K){Ut.set(D,J,K).project(d);let lt=(Ut.x+1)/2*O.width,Mt=(1-Ut.y)/2*O.height;return{x:lt,y:Mt,seen:Ut.z<1,inside:Ut.z<1&&lt>-140&&lt<O.width+140&&Mt>-20&&Mt<O.height+90}}function wt(D,J){let{now:K}=J,lt=D.gesture;if(lt)return lt;if(Vs(D)&&J.works.has(D.id)&&K-J.works.get(D.id).started<500)return{kind:"dive",time:K,reach:!0};let Mt=K-J.poops.get(D.id);if(Mt<ng)return{kind:"squat",time:Mt};let it=J.impacts.get(D.id);if(it&&K-it.started<1320)return{kind:it.action==="flower"?"smitten":"splat",time:K-it.started};let Ct=J.works.get(D.id);if(Ct&&K-Ct.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[Ct.kind]??"dig",time:K-Ct.started,heading:Math.atan2(Ct.x-D.x,Ct.y-D.y)};for(let le of J.projectiles)if(le.id===D.id&&K-le.started<460&&K>=le.started)return{kind:"toss",time:K-le.started};if(D.fishing)return{kind:"fish",time:K-D.fishingSince};if(D.seat)return{kind:"sit",time:K};if(D.fun?.kind==="coaster")return{kind:"whee",time:K,quick:J.fun?.state?.coaster.phase==="run"&&b.speed>3.4};if(D.fun?.kind==="wheel")return{kind:"whee",time:K};if(D.fun?.kind==="karts")return{kind:"whee",time:K,driving:!0};if(D.fun?.kind==="toss")return{kind:D.id===J.identity&&J.fun?.pull===1?"aim":"free",time:K,heading:Math.PI};if(D.fun?.kind==="archery")return{kind:"aim",time:K,pull:D.id===J.identity?J.fun?.pull:.5,heading:Math.PI};if(D.trip)return{kind:D.trip.kind==="sled"?"sled":"hang",time:K};if(D.behind)return{kind:"perch",time:K};if(D.ride==="boat")return{kind:"row",time:K,stroke:at.get(D.id)?.stroke??0};if(D.ride&&!Ui(D))return{kind:"ride",time:K,turn:(at.get(D.id)?.spin??0)*.45,quick:D.speed>.6};if(Zs(D)){if(Sd(D)&&ll(D)!=="ledge")return{kind:"climb",time:K,quick:D.speed>.04,tired:D.grip&&Km(D.grip,J.time)<.3,heading:Math.PI};if(Qh(D))return{kind:"swim",time:K}}let kt=D.id===J.identity&&J.hunt.aim;if(D.bow&&(kt||!D.speed))return{kind:"aim",time:K,pull:kt?1:.1,still:!0,heading:kt?Math.atan2(kt.x,kt.y):void 0};if(Vs(D))return{kind:"dive",time:K,quick:D.speed>.1,stung:D.stung>J.time};if(Ui(D))return{kind:"swim",time:K,quick:D.speed>.1};let ne=J.reactions.get(D.id);return ne?.expires>K&&!D.speed?ne.value==="\u{1F44B}"?{kind:"wave",time:K}:ne.value==="\u{1F389}"?{kind:"cheer",time:2400-(ne.expires-K)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[ne.value]??"happy"}:D.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(D.carrying)?"haul":"carry",time:K}:{}}function Wt(D,J,K){let lt=J.kind==="fish"?"rod":J.kind==="bonk"?"club":J.kind==="pour"?"can":J.kind==="aim"&&K.fun?.kind!=="toss"||K.bow?"bow":J.kind==="carry"||J.kind==="haul"?K.carrying:"";D.gear!==lt&&(D.gear=lt,D.hold(lt?lt==="rod"?js.rod(h.rod.clone()):lt==="club"?js.club(h.club.clone()):lt==="can"?js.can(h.can.clone()):lt==="bow"?js.bow(h.bow.clone()):js[J.kind](h.make(lt)):null))}let Yt=new Ia({color:"#fdfdf0",transparent:!0,opacity:.85}),xt=new ue(.075,10,8),yt=new Pi({color:"#f0604f"});function Xt(D,J,K){let lt=It.get(J.id);if(!lt){let w=new He;w.setAttribute("position",new $e(new Float32Array(42),3)),lt={rope:new Ao(w,Yt),bob:new bt(xt,yt)},lt.rope.frustumCulled=!1,u.add(lt.rope,lt.bob),It.set(J.id,lt)}let Mt=Math.min(1,Math.max(0,(K-J.fishingSince-260)/420));D.root.updateWorldMatrix(!1,!0);let it=D.held.localToWorld(new C(0,1.24,0)),Ct=Id(J),kt=mt(Ct.x),ne=At(Ct.y),le=Math.sin(K/260)*.02+(Math.sin(K/900)>.8?Math.sin(K/45)*.03:0),ze=new C(it.x+(kt-it.x)*Mt,it.y+(.06+le-it.y)*Mt+Math.sin(Mt*Math.PI)*.5,it.z+(ne-it.z)*Mt),Ie=lt.rope.geometry.attributes.position;for(let w=0;w<14;w++){let G=w/13;Ie.setXYZ(w,it.x+(ze.x-it.x)*G,it.y+(ze.y-it.y)*G-Math.sin(G*Math.PI)*.22*Mt,it.z+(ze.z-it.z)*G)}Ie.needsUpdate=!0,lt.bob.position.copy(ze)}function fe(D,J,K,lt,Mt,it,Ct){let kt=D.outfit?.friend,ne=Ht.get(D.id);ne&&ne.id!==kt&&(ne.dispose(),Ht.delete(D.id),ne=void 0),Object.hasOwn(pl,kt??"")&&(ne||(ne=new gl(kt,ja),u.add(ne.root),Ht.set(D.id,ne)),ne.root.visible=!D.behind&&!D.ride&&!D.seat,ne.follow(K,lt,Mt,it,J.turn??J.heading,Ct),ne.root.visible&&H.add(ne.x,ne.z,.2,Ct+.02))}function k(D,J,K,lt){let Mt=at.get(J.id);Mt?.id!==J.ride&&(Mt?.dispose(),Mt=i1(J.ride),Mt.root.scale.setScalar(.92),u.add(Mt.root),at.set(J.id,Mt),Mt.at={x:K,z:lt});let it=Math.hypot(K-Mt.at.x,lt-Mt.at.z),Ct=Math.max(-.22,Math.min(.22,Math.sin(D.heading-D.turn)*.5));Mt.at={x:K,z:lt},it<3&&Mt.roll(it),Mt.root.position.set(K,0,lt),Mt.root.rotation.set(0,D.turn,-Ct,"YXZ"),D.root.position.set(K-Math.sin(D.turn)*Qs.driver.back,Qs.driver.up,lt-Math.cos(D.turn)*Qs.driver.back)}function gt(D,J,K,lt,Mt){let it=at.get(J.id);it?.id!=="boat"&&(it?.dispose(),it=yp(),u.add(it.root),at.set(J.id,it),it.at={x:K,z:lt});let Ct=Math.hypot(K-it.at.x,lt-it.at.z);it.at={x:K,z:lt},Ct<3&&it.roll(Ct),it.turn=J.fishing?it.turn??D.turn:D.turn,it.root.position.set(K,Mp+Math.sin(Mt/700)*.03,lt),it.root.rotation.y=it.turn,it.row(Mt),D.root.position.set(K+Math.sin(it.turn)*sa.driver.front,sa.driver.up+Math.sin(Mt/700)*.03,lt+Math.cos(it.turn)*sa.driver.front),J.speed>.4&&(it.wake??0)<Mt&&(it.wake=Mt+150,m.burst(K-Math.sin(it.turn)*1.3,.05,lt-Math.cos(it.turn)*1.3,["#ffffff","#c8f0ff"],2))}function zt(D){let J=W.get(D.id),K=W.get(D.behind),lt=j.find(kt=>kt.player===D);if(!K)return;let Mt=at.get(D.behind);if(Mt?.id==="boat"){J.heading=J.turn=Mt.turn+Math.PI,J.root.position.set(Mt.at.x+Math.sin(Mt.turn)*sa.passenger.front,sa.passenger.up,Mt.at.z+Math.cos(Mt.turn)*sa.passenger.front),Object.assign(lt,{x:J.root.position.x,z:J.root.position.z,height:0});return}let{x:it,z:Ct}=Mt?.at??{x:lt.x,z:lt.z};J.heading=J.turn=K.turn,J.root.position.set(it-Math.sin(K.turn)*Qs.passenger.back,Qs.passenger.up,Ct-Math.cos(K.turn)*Qs.passenger.back),Object.assign(lt,{x:J.root.position.x,z:J.root.position.z,height:Qs.passenger.up})}function Vt(D){let J=D?hf(D):"land";if(J!==A){A=J,p.visible=A==="land",P?.leave(),A==="deep"&&N(),P&&(P.group.visible=A==="deep"),A==="peak"&&U(),R&&(R.group.visible=A==="peak");let{x:Mt,h:it,z:Ct}=D?rn(D):{x:0,h:0,z:0};Object.assign(Y,{ready:!1,x:Mt,y:it,z:Ct-.3}),A==="peak"&&R.shine(it),E.clear(),H.tint({deep:"#22384a",peak:"#5a6a8c"}[A]??"#ffffff")}let{sky:K}=f.userData,lt=A==="deep"?P.mood:A==="peak"?R.mood:io;K.color.set(lt.sky),K.groundColor.set(lt.ground),K.intensity=lt.glow,f.color.set(lt.sun),f.intensity=lt.light,A!=="land"?(u.fog.color.copy(lt.air),u.background.copy(lt.air),Object.assign(u.fog,{near:lt.near,far:lt.far})):Y.filming||Object.assign(u.fog,{near:24+Y.y*1.4,far:46+Y.y*1.6})}let $t=.85;function te(D,J,K,lt,Mt,it,Ct){if((J.breathAt??0)>Ct||i.matches)return;if(it&&A==="deep"){J.breathAt=Ct+(D.speed>.1?420:900)+Math.random()*300,P.breathe(K+Math.sin(J.turn??0)*.4,Mt+.95,lt+Math.cos(J.turn??0)*.4,2);return}let kt=km(D),ne=mt(kt.x),le=At(kt.y);A!=="land"||Math.abs(ne-Y.x)>Tt.wide||Math.abs(le-Y.z)>Tt.deep||(J.breathAt=Ct+380,m.burst(ne+(Math.random()-.5)*.5,.04,le+(Math.random()-.5)*.4,["#ffffff","#d8f6ff"],3))}function Ae(D,J,K,{now:lt,time:Mt,delta:it}){if(K)return{x:mt(K.x),z:At(K.y),h:0};if(D.trip){let Ie=Cd(D.trip,Mt),w=rn(Ie),G=Cd(D.trip,Mt+90),ot=rn(G),st=D.trip.kind==="sled";return{...w,h:(Ie.free?0:w.h)+Ie.high,ride:{sled:st,dx:ot.x-w.x,dz:ot.z-w.z,dy:st?ot.h-w.h:G.high-Ie.high,vx:Ie.vx,vy:Ie.vy}}}let Ct=rn(D);if(A!=="peak")return J.ground=void 0,Ct;let kt=Rt.get(D.id),ne=kt&&(lt-kt.started)/460;if(kt&&ne>=1)Rt.delete(D.id),m.burst(Ct.x,Ct.h+.1,Ct.z,["#ffffff","#e6edf7","#d8d2cc"],9);else if(kt){let Ie=ne*ne;return J.ground=void 0,{x:Ct.x,h:kt.from.h+(Ct.h-kt.from.h)*Ie,z:kt.from.z+(Ct.z-kt.from.z)*Ie+Math.sin(ne*Math.PI)*.7}}let le=J.ground,ze=!le||Math.abs(le.h-Ct.h)>3?1:1-Math.exp(-it*15);return J.ground={h:ze===1?Ct.h:le.h+(Ct.h-le.h)*ze,z:ze===1?Ct.z:le.z+(Ct.z-le.z)*ze},{x:Ct.x,...J.ground}}let Ot=new An(0,0,0,"YXZ");function De(D,J,K,lt,Mt){let{up:it,back:Ct}=Ni.find(({from:ne,to:le})=>D.y<=ne&&D.y>=le),kt=Math.atan2(Ct,it);J.root.position.set(K,lt-.1+Math.sin(kt)*.34,Mt+Math.cos(kt)*.34),J.root.quaternion.setFromEuler(Ot.set(-kt,0,0))}let me=.24,ee=new C;function Fe(D,J,K){let lt=he(ct,D.id,D.animal,{lite:!0,tiny:!0},Tg),{x:Mt,z:it,h:Ct}=rn(D),kt=D.act==="swim"||A==="land"&&Ui(D),ne=A==="deep",le=D.act?{kind:D.act,time:["pour","dig"].includes(D.act)?D.since%1500:D.since}:kt||ne?{kind:ne?"dive":"swim",time:K,quick:D.speed>.1}:{};D.speed>.02||D.act==="tumble"?lt.heading=Math.atan2(D.vx,D.vy):D.look?lt.heading=Math.atan2(D.look.x-D.x,D.look.y-D.y):["wave","cheer","dizzy"].includes(D.act)&&(lt.heading*=.9);let ze={pour:"can",fish:"rod"}[D.act]??"";lt.gear!==ze&&(lt.gear=ze,lt.hold(ze?js[ze](h[ze].clone()):null)),(!D.away||ne)&&lt.dress(D.haunt.wear);let Ie=Ct+D.high+(kt&&!D.high?-.22:ne?$t*.8+Math.sin(K/560+Mt)*.08:0);if(lt.root.visible=!0,lt.root.position.set(Mt,Ie,it),lt.root.quaternion.identity(),lt.update(J,K,{...le,speed:kt||ne?0:D.speed,mood:D.mood??(D.speed?"happy":void 0)}),D.act==="tumble"){let G=Math.atan2(D.vx,D.vy),ot=D.roll;lt.turn=lt.heading,lt.root.rotation.set(0,0,0),lt.root.quaternion.setFromAxisAngle(ee.set(Math.cos(G),0,-Math.sin(G)),ot),lt.root.position.set(Mt-Math.sin(G)*Math.sin(ot)*me,Ie+me-Math.cos(ot)*me,it-Math.cos(G)*Math.sin(ot)*me)}let w=(lt.beatAt??0)<K;if(D.play==="hug"&&D.since>500&&D.since<2300&&w&&(lt.beatAt=K+(D.since>1150&&D.since<1550?60:260),m.hearts(Mt,Ie+.75,it)),D.play==="spank")for(let G of cg.spank.hits)D.since>G&&D.since<G+200&&lt.hitAt!==G&&(lt.hitAt=G,m.burst(Mt,Ie+.3,it,["#ffe27a","#fff6d5","#ff9d7a"],7));D.play!=="spank"&&(lt.hitAt=void 0),D.act==="tumble"&&w&&(lt.beatAt=K+90,m.dust(Mt,it,Ct)),D.act==="dizzy"&&w&&(lt.beatAt=K+230,m.burst(Mt+Math.sin(K/160)*.2,Ie+.72,it+Math.cos(K/160)*.2,["#ffe27a","#ffffff"],1)),D.act==="dig"&&w&&!ne&&(lt.beatAt=K+420,m.dust(Mt,it+.15,Ct)),kt||H.add(Mt,it,.28/(1+D.high*.6),Ct+(A==="peak"?.07:.02)),tt.push({child:D,x:Mt,z:it,height:Ie})}function wn(D,J,{sled:K,dx:lt,dy:Mt,dz:it,vx:Ct,vy:kt},ne){let le=Nt.get(D.id);le&&le.id!==D.trip.kind&&(le.dispose(),le=void 0),le||(le=C1(D.trip.kind),u.add(le.root),Nt.set(D.id,le),le.turn=Math.atan2(Ct,kt));let ze=K?Math.atan2(lt,it):Math.atan2(Ct*.6,kt),Ie=Math.atan2(Math.sin(ze-le.turn),Math.cos(ze-le.turn));le.turn+=Ie*.18,le.root.visible=ne,le.root.position.copy(J.root.position),K&&(le.root.position.y+=.1),le.root.quaternion.setFromEuler(Ot.set(K?-Math.atan2(Mt,Math.hypot(lt,it)):.08,le.turn,K?-Ie*.5:-Ct*.32)),J.heading=J.turn=0,J.root.quaternion.copy(le.root.quaternion),K&&(J.root.position.y+=.42),K&&ne&&(le.snowAt??0)<ni.value&&(le.snowAt=ni.value+.06,m.burst(le.root.position.x,le.root.position.y+.1,le.root.position.z,["#ffffff","#e4f1ff"],2))}let vi=[["stall",{x:Di.x,y:Di.y-80},2.9,"\u{1F97E} Gi\xE0y v\xE0 d\xE2y leo"],["exit",{x:Yr.x+165,y:Yr.y+10},1.5,"\u{1F3E1} L\u1ED1i v\u1EC1 v\u01B0\u1EDDn"],["flag",{x:Vi.x,y:Vi.y-46},3.9,"\u{1F6A9} C\u1ED9t c\u1EDD"],["scope",{x:Ys.x,y:Ys.y-40},2,"\u{1F52D} \u1ED0ng nh\xF2m"],["sledge",Xa,2.4,"\u{1F6F7} M\xE1ng tr\u01B0\u1EE3t"],["launch",Xs,2.7,"\u{1FA82} D\xF9 l\u01B0\u1EE3n"]];function Cl(D){let{now:J,delta:K,players:lt,identity:Mt}=D,it=Y.reach??0,Ct=(Z,ht,Zt=0)=>Math.abs(Z-Y.x)<Math.max(it,Tt.wide)+Zt&&ht>Y.z-Math.max(it,Tt.deep)-Zt&&ht<Y.z+Math.max(it,Tt.near)+Zt;Tt=U1(Y,A==="land"?Y.y:0),$.setFromProjectionMatrix(dt.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),Vt(lt.find(Z=>Z.id===Mt));let kt=A==="land";y.group.visible=!Y.ready||$.intersectsBox(X),kt&&(y.group.visible&&y.update(J,D.garden),b.update(J,Y,D.fun,D.time)),H.begin();let ne=new Set,le=new Set,ze=new Set;j=[];let Ie=lt.find(Z=>Z.id===Mt)??{x:Fi(Y.x),y:Cs(Y.z)},w=Z=>Math.hypot(Z.x-Ie.x,Z.y-Ie.y),G=new Set([Ie,...lt.filter(Z=>Z!==Ie).sort((Z,ht)=>w(Z)-w(ht)).slice(0,2)]);for(let Z of lt){ne.add(Z.id);let ht=he(W,Z.id,Z.animal,{lite:r&&Z.id!==Mt},ja);ht.simplify(Rl[o].simple>(Z.id===Mt?1:0)||r&&Z.id!==Mt||!G.has(Z));let Zt=Z.seat&&yl(Xn[Z.seat.kind],Z.seat.index,Xn[Z.seat.kind].capacity),{x:re,z:ve,h:ie,ride:Ce}=Ae(Z,ht,Zt,D),Ve=wt(Z,D),je=Ve.kind==="swim",Ze=Vs(Z),_n=ie+(Zt?.24:je?A==="peak"?-.3:-.5:Ze?$t+Math.sin(J/620+re)*.07:0);if(Z.fishing){let Ne=Id(Z);ht.heading=Math.atan2(Ne.x-Z.x,Ne.y-Z.y)}else Zt?ht.heading=Zt.heading:Ve.heading!==void 0?ht.heading=Ve.heading:Z.fun?.kind==="race"&&!Z.fun.free?ht.heading=Math.PI/2:Z.speed>.02?ht.heading=Math.atan2(Z.vx,Z.vy):(Ve.kind==="wave"||Ve.mood)&&(ht.heading*=.9);let oe=Z.id===Mt||Ct(re,ve,2);Ze&&te(Z,ht,re,ve,_n,oe,J),Wt(ht,Ve,Z),ht.dress(Z.outfit),ht.fade(Z.online);let ln=b.seat(Z);if(ht.root.position.set(re,_n,ve),Ce){wn(Z,ht,Ce,oe),ze.add(Z.id),j.push({player:Z,x:re,z:ve,height:_n+(Ce.sled?.3:0)}),oe?(ht.root.visible=!0,ht.update(K,J,{...Ve,speed:0}),Ce.sled&&H.add(re,ve,.6,ie+.12)):ht.root.visible=!1;let Ne=Ht.get(Z.id);Ne&&(Ne.root.visible=!1);continue}if(ln?(ht.root.position.copy(ln.position),b.orient(ht.root,ln.rails),ht.heading=ht.turn=0):Ve.kind==="climb"?De(Z,ht,re,ie,ve):ht.root.quaternion.identity(),ht.root.visible=oe&&!(ln&&Z.id===Mt&&D.fun?.seatView),oe?ht.update(K,J,{...Ve,speed:Zt||["fish","row","ride","perch","swim","dive","whee","aim","climb"].includes(Ve.kind)?0:Z.speed}):ht.turn=ht.heading,Ve.kind==="ride"&&(ze.add(Z.id),k(ht,Z,re,ve)),Z.ride==="boat"&&(ze.add(Z.id),gt(ht,Z,re,ve,J)),ze.has(Z.id)&&(at.get(Z.id).root.visible=oe),!oe||ln){let Ne=Ht.get(Z.id);Ne&&(Ne.root.visible=!1)}if(!oe){j.push({player:Z,x:re,z:ve,height:_n});continue}if(ln){j.push({player:Z,x:ln.position.x,z:ln.position.z,height:ln.position.y,hits:ln.hits});continue}if(Ve.kind==="climb"){j.push({player:Z,x:re,z:ve+.3,height:_n});let Ne=Ht.get(Z.id);Ne&&(Ne.root.visible=!1);continue}!je&&!Ui(Z)?H.add(re,ve,Ve.kind==="ride"?.7:Ze?.4:.46-ht.lift*.2,ie+(Ze?.05:A==="peak"?.07:.02)):je&&Z.speed>.1&&(ht.dustAt??0)<J&&(ht.dustAt=J+170,m.burst(re,ie+.1,ve,["#ffffff","#c8f0ff"],3)),Z.fishing&&(le.add(Z.id),Xt(ht,Z,J)),!je&&!Ze&&!Z.behind&&Z.ride!=="boat"&&Z.speed>.5&&(ht.dustAt??0)<J&&(ht.dustAt=J+190,m.dust(re,ve,ie)),fe(Z,ht,K,J,re,ve,ie+(je?-.3:Ze?$t*.75:0)),j.push({player:Z,x:re,z:ve,height:Ve.kind==="ride"?Qs.driver.up:_n})}for(let{player:Z}of j)Z.behind&&zt(Z);for(let[Z,ht]of at)ze.has(Z)||(ht.dispose(),at.delete(Z));for(let[Z,ht]of It)le.has(Z)||(ht.rope.removeFromParent(),ht.rope.geometry.dispose(),ht.bob.removeFromParent(),It.delete(Z));for(let[Z,ht]of Object.entries(D.bots))for(let{id:Zt,index:re}of ht){let ve=Z+Zt,ie=yl(Xn[Z],re,Xn[Z].capacity);ne.add(ve);let Ce=he(W,ve,eg[Number(Zt.split("-").at(-1))],{lite:!0},ja);Ce.heading=ie.heading,Ce.root.position.set(mt(ie.x),.24,At(ie.y)),(Ce.root.visible=Ct(mt(ie.x),At(ie.y),2))&&(Ce.update(K,J,{kind:"sit",time:J}),H.add(mt(ie.x),At(ie.y),.4))}if(kt){for(let Z of b.cars)if(Z.bot&&Ct(mt(Z.x),At(Z.y),3)){ne.add(Z.id);let ht=he(W,Z.id,Z.animal,{lite:!0},ja),Zt=b.seat({id:Z.id,fun:{kind:"karts"}});ht.root.position.copy(Zt.position),b.orient(ht.root,Zt.rails),ht.heading=ht.turn=0,ht.update(K,J,{kind:"whee",time:J,driving:!0}),j.push({player:{id:Z.id,name:Z.name,bot:!0},x:Zt.position.x,z:Zt.position.z,height:Zt.position.y,hits:Z.hits})}}Lt(W,ne),Lt(Ht,ne),Lt(Nt,new Set(lt.flatMap(({id:Z,trip:ht})=>ht?[Z]:[])));let ot=new Set;tt=[];let st=lt.filter(Z=>Ct(mt(Z.x),rn(Z).z,2)).length,rt=Math.max(3,9-st),Jt=D.children.filter(Z=>hf(Z)===A&&Ct(mt(Z.x),rn(Z).z,2)).sort((Z,ht)=>w(Z)-w(ht)).slice(0,rt);for(let Z of Jt)ot.add(Z.id),Fe(Z,K,J);Lt(ct,ot),z.root.visible=kt&&Ct(z.root.position.x,z.root.position.z,2),z.root.visible&&z.update(K,J,D.marketThrowing?{kind:"toss",time:J%520,mood:"dizzy"}:{});for(let Z of D.garden.piles)if(!St.has(Z.id)){let ht=h.make("poop");ht.position.set(mt(Z.x),0,At(Z.y)),ht.castShadow=!0,u.add(ht),St.set(Z.id,{mesh:ht,born:J})}for(let[Z,ht]of St){if(!D.garden.piles.some(re=>re.id===Z)){ht.mesh.removeFromParent(),St.delete(Z);continue}let Zt=(J-ht.born)/420;ht.mesh.scale.setScalar(1.15*(Zt<1?Math.max(.01,1+Math.sin(Zt*9)*.25*(1-Zt))*Math.min(1,Zt*3):1))}so(D),D.garden.houseActive&&Math.random()<K*7&&m.hearts(mt(cn.x),2.1,At(cn.y)+.7);for(let Z of D.gestures){if(Z.action==="hug"&&Math.random()<K*8){let{x:ht,h:Zt,z:re}=rn(Z.pose.center);m.hearts(ht,Zt+1.25,re)}if(Z.action==="bonk"&&Z.pose.hit&&ut+200<J){ut=J;let{x:ht,h:Zt,z:re}=rn(Z.pose.target);m.burst(ht,Zt+1.2,re,["#ffe27a","#fff6d5","#ffb24d"],7)}}kt&&!i.matches&&Math.abs(Y.x)<13&&Math.abs(Y.z)<9&&Math.random()<K*5&&m.petal(Y.x+(Math.random()-.3)*14,5,Y.z+(Math.random()-.6)*9);let de=lt.find(Z=>Z.id===Mt);if(M.update(J,D.time,Y,D.farm.taken),A==="deep"&&P.update(K,J,D.time,Y,d,Tt,i.matches),A==="peak"&&R.update(K,J,D.time,Y,D.peak,i.matches,H,m),!kt){H.end();return}S.update(K,J,D.time,Y,D.hunt,de),_.update(K,J,D.time,Y,de,H,D.hunt,(Z,ht)=>{if(!S.returned(Z,ht))return!1;let Zt=_.list.find(re=>re.id===Z);return S.puff(mt(Zt.x),At(Zt.y)),!0}),x.update(J,D.time,Y,D.farm,new Map(lt.map(Z=>[Z.id,Z.name])),Mt),v.update(J,Y,D.beach,H),g.update(K,J,Y,i.matches,d,Tt),u.fog.color.copy(g.air),u.background.copy(g.air),H.end()}function so(D){let{now:J,projectiles:K,players:lt}=D,Mt=new Set;for(let it of K){let Ct=(J-it.started)/480;if(Ct<0||Ct>=1)continue;Mt.add(it);let kt=Bt.get(it);kt||(kt=h.make(it.icon??$r[it.action].icon),kt.scale.setScalar(1.3),kt.castShadow=!0,u.add(kt),Bt.set(it,kt));let ne=lt.find(Ie=>Ie.id===it.target)??it.to,le=rn(it.from),ze=rn(ne);kt.position.set(le.x+(ze.x-le.x)*Ct,le.h+(ze.h-le.h)*Ct+.75+Math.sin(Ct*Math.PI)*1.35,le.z+(ze.z-le.z)*Ct),kt.rotation.set(Ct*9,Ct*6,0)}for(let[it,Ct]of Bt)if(!Mt.has(it)){Ct.removeFromParent(),Bt.delete(it);let kt=j.find(ne=>ne.player.id===it.target);if(!kt||J-it.started>900)continue;it.action==="flower"?m.hearts(kt.x,kt.height+1.1,kt.z,6):m.burst(kt.x,kt.height+.9,kt.z,it.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let zi=(D,J,K)=>{J.inside&&E.place(D,J,K)};function Pl(D){E.begin();let{now:J,identity:K}=D;for(let{player:lt,x:Mt,z:it,height:Ct,hits:kt}of j){let ne=vt(Mt,Ct+1.52,it);if(!ne.seen)continue;let le=D.speech.get(lt.id),ze=le?.expires>J;if(ze&&E.speech(lt.id,ne,le.value,lt.id===K,O.width),!ne.inside)continue;kt!==void 0&&E.place("hits"+lt.id,vt(Mt,Ct+1.95,it),"\u{1F4A5} "+kt),E.name(lt,ne,lt.id===K);let Ie=D.impacts.get(lt.id),w=D.reactions.get(lt.id),G=Ie&&J-Ie.started<1320?$r[Ie.action].impact:w?.expires>J?w.value:"";G&&E.mark(lt.id,ne,G,ze)}if(K){let lt=j.find(({player:it})=>it.id===K);if(lt)for(let{child:it,x:Ct,z:kt,height:ne}of tt)Math.hypot(Ct-lt.x,kt-lt.z)<(it.play?9:4.6)&&zi("kid"+it.id,vt(Ct,ne+1.02,kt),it.text);if(A==="land")for(let[it,Ct]of Object.entries(Xn))zi(it,vt(mt(Ct.x),1.62,At(Ct.y)),Ct.label);let Mt=j.find(({player:it})=>it.id===K)?.player;if(Mt&&A==="land")for(let it of _.list)it.root.visible&&Math.hypot(it.x-Mt.x,it.y-Mt.y)<(Mt.bow?420:190)&&zi(it.id,vt(mt(it.x),Oi[it.kind].tall+.3,At(it.y)),Oi[it.kind].label+(D.hunt.left(it)&&" "+D.hunt.left(it)));if(A==="deep"&&Mt){for(let it of P.beasts)Math.hypot(it.x-Mt.x,it.y-Mt.y)<it.reach+60&&zi(it.id,vt(mt(it.x),it.high+(it.id==="whale"?2.4:1),At(it.y)),it.label);Math.hypot(Li.x-Mt.x,Li.y-Mt.y)<420&&zi("chest",vt(mt(Li.x),1.35,At(Li.y)),"\u{1F381} R\u01B0\u01A1ng kho b\xE1u")}if(A==="peak"&&Mt){for(let it of R.beasts)Math.hypot(it.x-Mt.x,it.y-Mt.y)<230&&zi(it.id,vt(it.spot.x,it.spot.y+it.tall,it.spot.z),it.icon+" "+it.label);for(let[it,Ct,kt,ne]of vi)if(Math.hypot(Ct.x-Mt.x,Ct.y-Mt.y)<330){let{x:le,h:ze,z:Ie}=rn(Ct);zi(it,vt(le,ze+kt,Ie),ne)}}A==="land"&&Mt&&Math.hypot(Wn.x-Mt.x,Wn.y-Mt.y)<500&&zi("gate",vt(mt(Wn.x),3.75,At(Wn.y)),"\u{1F3D4}\uFE0F C\u1ED5ng n\xFAi"),A==="land"&&v.rally&&zi("ball",vt(v.rally.x,v.rally.y,v.rally.z),v.rally.text),zi("house",vt(mt(cn.x),3.35,At(cn.y)),"Nh\xE0 t\xECnh y\xEAu")}E.end()}function Il(D){if(Q)return;let J=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,ni.value=i.matches?0:D.now/1e3,ye(D.rawDelta),V.paint(c,O,D),B){q.render(c,D);return}let K=D.players.find(kt=>kt.id===D.identity),lt=D.garden.visitors.includes(D.identity);Cl(D);let Mt=K&&j.find(({player:kt})=>kt.id===K.id),it=K?A==="peak"||K.trip?{x:Mt?.x??mt(K.x),y:Math.max(0,Mt?.height??0),z:Mt?.z??rn(K).z}:{x:mt(K.x),y:0,z:At(K.y)}:lt?{x:mt(cn.x),z:At(cn.doorY)}:null,Ct=b.shot(K,D.fun?.seatView,d.aspect,D.now);Ct?T(D.delta,Ct):L(D.delta,it,lt||!!(K?.gesture&&K.gesture.kind),K?.trip?3:1),K&&!Ct?(Ut.set(it.x,it.y+.7,it.z).applyMatrix4(d.matrixWorldInverse),Ef.point.value.set(Ut.x/-Ut.z,Ut.y/-Ut.z,-Ut.z,.15)):Ef.point.value.w=0,m.update(D.delta),Pl(D),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(ft++%Rl[o].every),c.render(u,d),cs.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:o,cpu:performance.now()-J}}let cs={stats:null,scene:u,library:s,resize:F,render:Il,setTable:pe,table:q,preview:V.set,pick(D,J,K){let lt=j.filter(({player:Ct})=>Ct.id!==K&&Ct.online).sort((Ct,kt)=>kt.z-Ct.z);for(let{player:Ct,x:kt,z:ne,height:le}of lt){let ze=vt(kt,le+1.5,ne),Ie=vt(kt,le,ne),w=(Ie.y-ze.y)*.38+6;if(Math.abs(D-Ie.x)<w&&J>ze.y-4&&J<Ie.y+10)return{player:Ct}}let Mt=vt(mt(cn.x),3,At(cn.y)),it=vt(mt(cn.x),0,At(cn.doorY));if(Math.abs(D-it.x)<(it.y-Mt.y)*.42&&J>Mt.y&&J<it.y+12)return{house:!0};for(let Ct of _.list){if(!Ct.root.visible)continue;let kt=Oi[Ct.kind].tall,ne=vt(mt(Ct.x),kt,At(Ct.y)),le=vt(mt(Ct.x),0,At(Ct.y));if(Math.abs(D-le.x)<(le.y-ne.y)*.42+10&&J>ne.y-6&&J<le.y+12)return{beast:Ct.id}}if(nt.setFromCamera(new Ft(D/O.width*2-1,1-J/O.height*2),d),A==="peak"){let{origin:Ct,direction:kt}=nt.ray,ne=Jm(Ct,kt);return ne?{ground:{x:Fi(Ct.x+kt.x*ne.t),y:ne.y}}:{}}return nt.ray.intersectPlane(Pt,Ut)?{ground:{x:Fi(Ut.x),y:Cs(Ut.z)}}:{}},soil(){x.refresh()},work({kind:D,x:J,y:K,crop:lt}){let{x:Mt,h:it,z:Ct}=rn({x:J,y:K});if(x.refresh(),D==="water")for(let kt=0;kt<3;kt++)setTimeout(()=>m.burst(Mt,.7,Ct,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+kt*170);else D==="harvest"?(m.burst(Mt,.5,Ct,["#ffe27a","#fff6d5","#a9dc6a"],12),m.confetti(Mt,.8,Ct,8)):D==="worm"?m.burst(Mt,.4,Ct,["#a8d86a","#86c24a"],6):D==="pick"?m.burst(Mt,it+.4,Ct,["#fff6d5","#ffe27a","#ffffff"],9):D==="sand"?m.burst(Mt,.3,Ct,["#f3dfae","#e6c98c","#fff3d0"],9):m.burst(Mt,.25,Ct,["#a97650","#8a5a3a","#c79a6c"],8)},sea({act:D,animal:J},K){if(!P||A!=="deep")return;D==="chest"&&(P.open(K),m.confetti(mt(Li.x),1.2,At(Li.y),24));let lt=D==="pet"&&P.cheer(J);lt&&m.hearts(lt.x,lt.y+.8,lt.z,7)},peak({act:D,animal:J,id:K,from:lt},Mt){if(D==="slip"&&Rt.set(K,{from:rn(lt),started:Mt}),!R||A!=="peak")return;if(D==="flag"){let{x:Ct,h:kt,z:ne}=rn(Vi);m.confetti(Ct,kt+1.4,ne,26)}let it=D==="pet"&&R.cheer(J);it&&m.hearts(it.x,it.y+1.2,it.z,7)},cheerBeast(D,J){let K=_.cheer(D,J);K&&m.hearts(mt(K.x),Oi[K.kind].tall*.85,At(K.y),7)},sight(D,J){let{x:K,y:lt,z:Mt}=b.aimPoint(D,J);return vt(K,lt,Mt)},locate(D){let J=j.find(({player:K})=>K.id===D);return J&&vt(J.x,J.height+.8,J.z)},clear(){for(let D of[W,ct,Ht])Lt(D,new Set);for(let D of at.values())D.dispose();at.clear();for(let{mesh:D}of St.values())D.removeFromParent();St.clear(),Lt(Nt,new Set),Rt.clear(),m.clear(),E.clear(),Y.ready=!1}};async function ro(){let D=[],J=[];u.traverse(K=>{K.isLight||K===u||!K.isObject3D||(D.push([K,K.visible,K.frustumCulled]),K.visible=!0,K.frustumCulled=!1,K.isInstancedMesh&&!K.count&&(J.push(K),K.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(u,d),new Promise(K=>{setTimeout(K,4e3)})]),c.setViewport(0,0,1,1),c.render(u,d),c.setViewport(0,0,O.width,O.height);for(let[K,lt,Mt]of D)K.visible=lt,K.frustumCulled=Mt;for(let K of J)K.count=0}function Ll(){let D=Object.entries(Ya).filter(([,{slot:lt}])=>lt==="top"||lt==="pants");D.push(["party",Ya.party]);let J=new qi(s,"corgi",{lite:!0}),K=()=>{let[lt,{slot:Mt}]=D.pop();J.dress({[Mt]:lt}),Q||c.compileAsync(J.root,d,u),D.length?setTimeout(K,250):J.dispose()};setTimeout(K,1500)}return I=n.parentElement,F(),await ro(),Ll(),setTimeout(()=>{if(Q)return;let{group:D}=N(),J=D.visible;D.visible=!0,c.compileAsync(D,d,u),D.visible=J,setTimeout(()=>{if(Q)return;let{group:K}=U(),lt=K.visible;K.visible=!0,c.compileAsync(K,d,u),K.visible=lt},5e3)},r?14e3:9e3),cs}var U1=({distance:n,aspect:t=1.6},e=0,i=n+e*1.5)=>({wide:i*.42*Math.max(1,t)+4.2,deep:i*.72+3.5,near:i*.3+5});function F1(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Ye(new nn(2,2).rotateX(-Math.PI/2),new en({map:new Ai(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,n.add(r);let a=new se,o=0;return{begin(){o=0},tint(l){r.material.color.set(l)},add(l,c,h,u=.02){o<t&&r.setMatrixAt(o++,a.makeScale(h,1,h*.85).setPosition(l,u,c))},end(){r.count=o,r.instanceMatrix.needsUpdate=!0}}}function Q3(n){let t=new ar;vp(t).position.set(-3,5,6);let i=new Hn(22,1,.1,40),s=new Map,r=new Map,a;return{set(o,l){l?s.set(o,Object.assign(l,{fresh:!0})):s.delete(o)},paint(o,l,c){for(let[h,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let f=h.id||u.animal,d=r.get(f);(!d||d.animal!==u.animal)&&(d?.dispose(),d=new qi(n,u.animal,{seed:1.2}),r.set(f,d),t.add(d.root));for(let M of r.values())M.root.visible=M===d;d.dress(u.outfit);let p=Object.hasOwn(pl,u.outfit?.friend??"")?u.outfit.friend:void 0;a?.id!==p&&(a?.dispose(),a=p&&new gl(p,1),a&&t.add(a.root)),a&&(a.root.visible=!u.close,Object.assign(a,{x:.62,z:.5,floor:0,heading:-.2}),a.pose((u.live?c.now:1500)/1e3)),d.heading=u.turn?.(c.now)??.22;let y=u.live?1:40;for(let M=0;M<y;M++)d.update(u.live?c.delta:.03,u.live?c.now:1500,u.act?.(c.now)??{});let m=o.getPixelRatio(),g=Math.min(1/m,l.width/h.width,l.height/h.height),x=h.width*g,_=h.height*g;i.aspect=x/_,i.updateProjectionMatrix();let b=u.close?4.7:7;i.position.set(0,u.close?1.55:1.8,b),i.lookAt(0,u.close?1.42:1.16,0);let S=o.domElement;o.setViewport(0,0,x,_),o.setScissor(0,0,x,_),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,i);let v=h.getContext("2d");v.clearRect(0,0,h.width,h.height),v.drawImage(S,0,S.height-_*m,x*m,_*m,0,0,h.width,h.height),o.setScissorTest(!1),o.setViewport(0,0,l.width,l.height)}}}}export{j3 as createView,K3 as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

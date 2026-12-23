var kd=0,ff=1,Gd=2;var or=1,Vd=2,ia=3,Os=0,Gn=1,En=2,lr=0,sa=1,uf=2,df=3,pf=4,Wd=5;var cr=100,Xd=101,qd=102,Yd=103,Zd=104,$d=200,Jd=201,Kd=202,jd=203,mf=204,gf=205,Qd=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,xl=0,yl=1,_l=2,kr=3,Ml=4,vl=5,bl=6,Sl=7,jl=0,lp=1,cp=2,Zi=0,xf=1,yf=2,_f=3,Mf=4,vf=5,bf=6,Sf=7,jh="attached",hp="detached",Ef=300,ds=301,Bs=302,co=303,ho=304,Gr=1e3,Gi=1001,El=1002,on=1003,Ql=1004;var wf=1005;var pn=1006,fp=1007;var hr=1008;var Xn=1009,Tf=1010,Af=1011,ra=1012,tc=1013,Di=1014,Un=1015,Ni=1016,ec=1017,nc=1018,fr=1020,Rf=35902,Cf=35899,Pf=1021,If=1022,mi=1023,Xi=1026,$i=1027,ic=1028,sc=1029,zs=1030,rc=1031;var ac=1033,fo=33776,uo=33777,po=33778,mo=33779,oc=35840,lc=35841,cc=35842,hc=35843,fc=36196,uc=37492,dc=37496,pc=37488,mc=37489,go=37490,gc=37491,xc=37808,yc=37809,_c=37810,Mc=37811,vc=37812,bc=37813,Sc=37814,Ec=37815,wc=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,xo=36285,Fc=36286;var La=2300,wl=2301,ml=2302,Qh=2303,tf=2400,ef=2401,nf=2402;var up=3200;var yo=0,dp=1,ps="",Ve="srgb",Da="srgb-linear",Na="linear",Be="srgb";var gl=7680;var pp=519,mp=512,gp=513,xp=514,Lf=515,yp=516,_p=517,Df=518,Nf=519,Mp=35044,_o=35048;var Uf="300 es",di=2e3,Vr=2001;function z0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var H0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H0.Float16Array=Float16Array);function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vp(){let n=Ua("canvas");return n.style.display="block",n}var ju={},Wr=null;function Ff(...n){let t="THREE."+n.shift();Wr?Wr("log",t,...n):console.log(t,...n)}function bp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=bp(n);let t="THREE."+n.shift();if(Wr)Wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=bp(n);let t="THREE."+n.shift();if(Wr)Wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vi(...n){let t=n.join(" ");t in ju||(ju[t]=!0,ue(...n))}function Sp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ep={[xl]:xl,[_l]:bl,[Ml]:Ml,[kr]:vl,[yl]:yl,[bl]:_l,[Sl]:Sl,[vl]:kr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,Tl=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function G0(n,t){return(n%t+t)%t}function Sh(n,t,e){return(1-e)*n+e*t}function Oc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Of(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function W0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eh=new L,Qu=new Fe,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*m+o*M+l*b,r[6]=a*g+o*v+l*x,r[1]=c*y+h*_+u*E,r[4]=c*m+h*M+u*b,r[7]=c*g+h*v+u*x,r[2]=f*y+d*_+p*E,r[5]=f*m+d*M+p*b,r[8]=f*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new _e,td=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:t,whitePoint:i,transfer:Na,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var Ce=X0();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=Ua("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Y0=0,Ah=new L,Hn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=pn,a=hr,o=mi,l=Xn,c=n.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ur(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Ef;Hn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(g+1)/2,b=(h+f)/4,x=(u+y)/4,S=(p+m)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=x/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fa=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,$0)}lookAt(t,e,i){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),As.crossVectors(i,Qn),As.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),As.crossVectors(i,Qn)),As.normalize(),Bo.crossVectors(Qn,As),s[0]=As.x,s[4]=Bo.x,s[8]=Qn.x,s[1]=As.y,s[5]=Bo.y,s[9]=Qn.y,s[2]=As.z,s[6]=Bo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],E=i[15],b=s[0],x=s[4],S=s[8],P=s[12],A=s[1],R=s[5],U=s[9],N=s[13],k=s[2],W=s[6],O=s[10],V=s[14],H=s[3],D=s[7],q=s[11],it=s[15];return r[0]=a*b+o*A+l*k+c*H,r[4]=a*x+o*R+l*W+c*D,r[8]=a*S+o*U+l*O+c*q,r[12]=a*P+o*N+l*V+c*it,r[1]=h*b+u*A+f*k+d*H,r[5]=h*x+u*R+f*W+d*D,r[9]=h*S+u*U+f*O+d*q,r[13]=h*P+u*N+f*V+d*it,r[2]=p*b+y*A+m*k+g*H,r[6]=p*x+y*R+m*W+g*D,r[10]=p*S+y*U+m*O+g*q,r[14]=p*P+y*N+m*V+g*it,r[3]=_*b+M*A+v*k+E*H,r[7]=_*x+M*R+v*W+E*D,r[11]=_*S+M*U+v*O+E*q,r[15]=_*P+M*N+v*V+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15],_=l*d-c*f,M=o*d-c*u,v=o*f-l*u,E=a*d-c*h,b=a*f-l*h,x=a*u-o*h;return e*(y*_-m*M+g*v)-i*(p*_-m*E+g*b)+s*(p*M-y*E+g*x)-r*(p*v-y*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],_=e*o-i*a,M=e*l-s*a,v=e*c-r*a,E=i*l-s*o,b=i*c-r*o,x=s*c-r*l,S=h*y-u*p,P=h*m-f*p,A=h*g-d*p,R=u*m-f*y,U=u*g-d*y,N=f*g-d*m,k=_*N-M*U+v*R+E*A-b*P+x*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*N-l*U+c*R)*W,t[1]=(s*U-i*N-r*R)*W,t[2]=(y*x-m*b+g*E)*W,t[3]=(f*b-u*x-d*E)*W,t[4]=(l*A-a*N-c*P)*W,t[5]=(e*N-s*A+r*P)*W,t[6]=(m*v-p*x-g*M)*W,t[7]=(h*x-f*v+d*M)*W,t[8]=(a*U-o*A+c*S)*W,t[9]=(i*A-e*U-r*S)*W,t[10]=(p*b-y*v+g*_)*W,t[11]=(u*v-h*b-d*_)*W,t[12]=(o*P-a*R-l*S)*W,t[13]=(e*R-i*P+s*S)*W,t[14]=(y*M-p*E-m*_)*W,t[15]=(h*E-u*M+f*_)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,y=a*h,m=a*u,g=o*u,_=l*c,M=l*h,v=l*u,E=i.x,b=i.y,x=i.z;return s[0]=(1-(y+g))*E,s[1]=(d+v)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===di)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ar=new L,Ai=new Jt,Z0=new L(0,0,0),$0=new L(1,1,1),As=new L,Bo=new L,Qn=new L,nd=new Jt,id=new Fe,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,sd=new L,Rr=new Fe,as=new Jt,zo=new L,Ma=new L,K0=new L,j0=new Fe,rd=new L(1,0,0),ad=new L(0,1,0),od=new L(0,0,1),ld={type:"added"},Q0={type:"removed"},Cr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ph=!0,Sn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new kn,i=new Fe,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new _e}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(rd,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(od,t)}translateOnAxis(t,e){return sd.copy(t).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rd,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zo.copy(t):zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ma,zo,this.up):as.lookAt(zo,Ma,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(as),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};Sn.DEFAULT_UP=new L(0,1,0);var xe=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function Ih(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=G0(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Ce.workingToColorSpace(Dn.copy(this),t),Math.round(Ee(Dn.r*255,0,255))*65536+Math.round(Ee(Dn.g*255,0,255))*256+Math.round(Ee(Dn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ve){Ce.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ks),Ri.s===0&&(Ri.h=Ks.h),Ks.s===0&&(Ks.h=Ri.h);let i=Sh(Ri.h,Ks.h,e),s=Sh(Ri.s,Ks.s,e),r=Sh(Ri.l,Ks.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Xt;Xt.NAMES=wp;var Oa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new L,os=new L,Lh=new L,ls=new L,Pr=new L,Ir=new L,cd=new L,Dh=new L,Nh=new L,Uh=new L,Fh=new Pe,Oh=new Pe,Bh=new Pe,Ba=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),os.subVectors(i,e),Lh.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(os),l=Ci.dot(Lh),c=os.dot(os),h=os.dot(Lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),Bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),os.subVectors(t,e),Ci.cross(os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,i),Ir.subVectors(r,i),Dh.subVectors(t,i);let l=Pr.dot(Dh),c=Ir.dot(Dh);if(l<=0&&c<=0)return e.copy(i);Nh.subVectors(t,s);let h=Pr.dot(Nh),u=Ir.dot(Nh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Pr,a);Uh.subVectors(t,r);let d=Pr.dot(Uh),p=Ir.dot(Uh);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ir,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return cd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(cd,o);let g=1/(m+y+f);return a=y*g,o=f*g,e.copy(i).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(va),ko.subVectors(this.max,va),Lr.subVectors(t.a,va),Dr.subVectors(t.b,va),Nr.subVectors(t.c,va),!zh(eg,Lr,Dr,Nr,ko)))return!1;Rs.subVectors(Dr,Lr),Cs.subVectors(Nr,Dr),js.subVectors(Lr,Nr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-js.z,js.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,js.z,0,-js.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-js.y,js.x,0];return zh(e,Lr,Dr,Nr,ko)?(Go.crossVectors(Rs,Cs),e=[Go.x,Go.y,Go.z],zh(e,Lr,Dr,Nr,ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],Pi=new L,Ho=new ni,Lr=new L,Dr=new L,Nr=new L,Rs=new L,Cs=new L,js=new L,va=new L,ko=new L,Go=new L,Qs=new L,eg=[1,0,0,0,1,0,0,0,1];function zh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qs.fromArray(n,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new L,Vo=new vt,ng=0,ze=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mp,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):V0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):W0(t,this.array)}};var Zr=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},ig=new ni,ba=new L,Hh=new L,ii=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ig.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Hh)),this.expandByPoint(ba.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sg=0,ui=new Jt,kh=new Sn,Ur=new L,ti=new ni,Sa=new ni,Hi=new L,Wo=new L,Xo=new L,De=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,ti.min),Xo.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(ti.min,Sa.min),Xo.addVectors(ti.max,Sa.max),ti.expandByPoint(Wo),ti.expandByPoint(Xo)):(ti.expandByPoint(Sa.min),ti.expandByPoint(Sa.max))}ti.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hi.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(t,c),Hi.add(Ur)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let h=new L,u=new L,f=new L,d=new vt,p=new vt,y=new vt,m=new L,g=new L;function _(P,A,R){c[P]=c[A]=c[R]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(m),o[A].add(m),o[R].add(m),l[P].add(g),l[A].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let R=M[P],U=R.start,N=R.count;for(let k=U,W=Math.min(t.count,U+N);k<W;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new L,E=new L,b=new L,x=new L;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let A=o[P];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,A);let U=E.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ze(f,h,u)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new L,rg=new L,ag=new _e,zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gh.subVectors(i,e).cross(rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ag.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},og=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=sa,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mf,this.blendDst=gf,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new L,Vh=new L,qo=new L,Yo=new L,nr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vh.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,S,P,A,R,U,N,k,W,O,V,H;if(v>=E&&v>=b?(P=l,U=u,W=p,H=g,l>=0?(x=c,S=h,A=f,R=d,N=y,k=m,O=_,V=M):(x=h,S=c,A=d,R=f,N=m,k=y,O=M,V=_)):E>=b?(P=c,U=f,W=y,H=_,c>=0?(x=h,S=l,A=d,R=u,N=m,k=p,O=M,V=g):(x=l,S=h,A=u,R=d,N=p,k=m,O=g,V=M)):(P=h,U=d,W=m,H=M,h>=0?(x=l,S=c,A=u,R=f,N=p,k=y,O=g,V=_):(x=c,S=l,A=f,R=u,N=y,k=p,O=_,V=g)),P===0)return null;let D=x/P,q=S/P,it=1/P,pt=A-D*U,st=R-q*U,Y=N-D*W,at=k-q*W,wt=O-D*H,It=V-q*H,Ct=wt*at-It*Y,Ot=pt*It-st*wt,ie=Y*st-at*pt;if(s){if(Ct<0||Ot<0||ie<0)return null}else if((Ct<0||Ot<0||ie<0)&&(Ct>0||Ot>0||ie>0))return null;let Vt=Ct+Ot+ie;if(Vt===0)return null;let te=it*(Ct*U+Ot*W+ie*H);return(Vt>0?te<0:te>0)?null:this.at(te/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hd=new Jt,tr=new nr,Zo=new ii,fd=new L,$o=new L,Jo=new L,Ko=new L,ud=new L,dd=new L,pd=new L,jo=new vt,Qo=new vt,tl=new vt,Wh=new Pe,el=new Pe,md=new L,nl=new L,Et=class extends Sn{constructor(t=new De,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Wh.fromBufferAttribute(a[c],e),o?el.addScaledVector(Wh,u):el.addScaledVector(Wh.sub(i),u))}i.add(el)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Zo.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Zo,fd)===null||tr.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(hd.copy(r).invert(),tr.copy(t.ray).applyMatrix4(hd),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let b=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=il(this,g,t,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=il(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let b=v,x=v+1,S=v+2;s=il(this,g,t,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=m,M=m+1,v=m+2;s=il(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lg(n,t,e,i,s,r,a,o){let l;if(t.side===Gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Os,o),l===null)return null;nl.copy(o),nl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:n}}function il(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,$o),n.getVertexAttribute("position",l,Jo),n.getVertexAttribute("position",c,Ko);let h=lg(n,t,e,i,$o,Jo,Ko,md);if(h){let u=new L;Ba.getBarycoord(md,$o,Jo,Ko,u),s&&(n.getVertexAttribute("uv",o,jo),n.getVertexAttribute("uv",l,Qo),n.getVertexAttribute("uv",c,tl),h.uv=new vt().addScaledVector(jo,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),r&&(n.getVertexAttribute("uv1",o,jo),n.getVertexAttribute("uv1",l,Qo),n.getVertexAttribute("uv1",c,tl),h.uv1=new vt().addScaledVector(jo,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),a&&(n.getVertexAttribute("normal",o,ud),n.getVertexAttribute("normal",l,dd),n.getVertexAttribute("normal",c,pd),h.normal=new L().addScaledVector(ud,u.x).addScaledVector(dd,u.y).addScaledVector(pd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Ba.getNormal($o,Jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var Ea=new Pe,gd=new Pe,xd=new Pe,yd=new Pe,wa=new Pe,sl=new L,Xh=new ii,_d=new Jt,qh=new nr,Jr=class extends Et{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,sl),this.boundingSphere.expandByPoint(sl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),t.ray.intersectsSphere(Xh)!==!1&&(_d.copy(s).invert(),qh.copy(t.ray).applyMatrix4(_d),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(wa.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,wa),i.x=wa.x,i.y=wa.y,i.z=wa.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,t),xd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ea.copy(e),e.set(0,0,0,0)):(Ea.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ea.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=xd.getComponent(r);if(a!==0){let o=gd.getComponent(r);yd.copy(Ea).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(yd,a)}}return e.isVector4&&(e.w=Ea.w),e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends Hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=on,h=on,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new Jt,cg=new Jt,za=class n{constructor(t=[],e=[]){this.uuid=ur(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:cg;Md.multiplyMatrices(o,e[r]),Md.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ii(e,t,t,mi,Un);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(ue("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Ls=class extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Jt,vd=new Jt,rl=[],bd=new ni,hg=new Jt,Ta=new Et,Aa=new ii,Oe=class extends Et{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),bd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),Aa.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),vd.multiplyMatrices(i,Fr),Ta.matrixWorld=vd,Ta.raycast(t,rl);for(let a=0,o=rl.length;a<o;a++){let l=rl[a];l.instanceId=r,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,ic,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new ii,fg=new vt(.5,.5),al=new L,pi=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-_).normalize(),s[1].setComponents(c+a,d+h,g+p,E+_).normalize(),s[2].setComponents(c+o,d+u,g+y,E+M).normalize(),s[3].setComponents(c-o,d-u,g-y,E-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,g-m,E-v).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-v).normalize(),e===di)s[5].setComponents(c+l,d+f,g+m,E+v).normalize();else if(e===Vr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=fg.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new Jt,Pl=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new pi),i[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jr=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Il=new L,Ll=new L,Ed=new Jt,Ra=new nr,ol=new ii,Yh=new L,wd=new L,Ha=class extends Sn{constructor(t=new De,e=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Il.fromBufferAttribute(e,s-1),Ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Il.distanceTo(Ll);t.setAttribute("lineDistance",new ge(i,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;Ed.copy(s).invert(),Ra.copy(t.ray).applyMatrix4(Ed);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),M=ll(this,t,Ra,l,g,_,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=ll(this,t,Ra,l,y,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){let g=ll(this,t,Ra,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=ll(this,t,Ra,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ll(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Il.fromBufferAttribute(o,s),Ll.fromBufferAttribute(o,r),e.distanceSqToSegment(Il,Ll,Yh,wd)>i)return;Yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yh);if(!(c<t.near||c>t.far))return{distance:c,point:wd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ka=class extends Hn{constructor(t=[],e=ds,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends Hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Hn{constructor(t,e,i=Di,s,r,a,o=on,l=on,c,h=Xi,u=1){if(h!==Xi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends us{constructor(t,e=Di,i=ds,s,r,a=on,o=on,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(y,m,g,_,M,v,E,b,x,S,P){let A=v/x,R=E/S,U=v/2,N=E/2,k=b/2,W=x+1,O=S+1,V=0,H=0,D=new L;for(let q=0;q<O;q++){let it=q*R-N;for(let pt=0;pt<W;pt++){let st=pt*A-U;D[y]=st*_,D[m]=it*M,D[g]=k,c.push(D.x,D.y,D.z),D[y]=0,D[m]=0,D[g]=b>0?1:-1,h.push(D.x,D.y,D.z),u.push(pt/x),u.push(1-q/S),V+=1}}for(let q=0;q<S;q++)for(let it=0;it<x;it++){let pt=f+it+W*q,st=f+it+W*(q+1),Y=f+(it+1)+W*(q+1),at=f+(it+1)+W*q;l.push(pt,st,at),l.push(st,Y,at),H+=6}o.addGroup(d,H,P),d+=H,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hn=class n extends De{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,y=s+1,m=new L,g=new L;for(let _=0;_<=p;_++){let M=0,v=0,E=0,b=0;if(_<=i){let P=_/i,A=P*Math.PI/2;v=-h-t*Math.cos(A),E=t*Math.sin(A),b=-t*Math.cos(A),M=P*u}else if(_<=i+r){let P=(_-i)/r;v=-h+P*e,E=t,b=0,M=u+P*f}else{let P=(_-i-r)/i,A=P*Math.PI/2;v=h+t*Math.sin(A),E=t*Math.cos(A),b=t*Math.sin(A),M=u+f+P*u}let x=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let P=0;P<=s;P++){let A=P/s,R=A*Math.PI*2,U=Math.sin(R),N=Math.cos(R);g.x=-E*N,g.y=v,g.z=E*U,o.push(g.x,g.y,g.z),m.set(-E*N,b,E*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(_>0){let P=(_-1)*y;for(let A=0;A<s;A++){let R=P+A,U=P+A+1,N=_*y+A,k=_*y+A+1;a.push(R,U,N),a.push(U,k,N)}}}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Li=class n extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Me=class n extends De{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function _(){let v=new L,E=new L,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,R=A*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,k=N*l+o,W=Math.sin(k),O=Math.cos(k);E.x=R*W,E.y=-A*i+m,E.z=R*O,u.push(E.x,E.y,E.z),v.set(W,x,O).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-A),P.push(p++)}y.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=y[P][S],R=y[P+1][S],U=y[P+1][S+1],N=y[P][S+1];(t>0||P!==0)&&(h.push(A,R,N),b+=3),(e>0||P!==r-1)&&(h.push(R,U,N),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let E=p,b=new vt,x=new L,S=0,P=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let k=U/s*l+o,W=Math.cos(k),O=Math.sin(k);x.x=P*O,x.y=m*A,x.z=P*W,u.push(x.x,x.y,x.z),f.push(0,A,0),b.x=W*.5+.5,b.y=O*.5*A+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){let N=E+U,k=R+U;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},we=class n extends Me{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class n extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new L,v=new L,E=new L;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],E),l(M,v,E,_)}function l(_,M,v,E){let b=E+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=_.clone().lerp(v,S/b),A=M.clone().lerp(v,S/b),R=b-S;for(let U=0;U<=R;U++)U===0&&S===b?x[S][U]=P:x[S][U]=P.clone().lerp(A,U/R)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let A=Math.floor(P/2);P%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(_){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(v,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],E=a[_+4],b=Math.max(M,v,E),x=Math.min(M,v,E);b>.9&&x<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new L,M=new L,v=new L,E=new L,b=new vt,x=new vt,S=new vt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),b.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(_).add(M).add(v).divideScalar(3);let R=m(E);y(b,A+0,_,R),y(x,A+2,M,R),y(S,A+4,v,R)}}function y(_,M,v,E){E<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new Jt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Qr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Td=new L,Ad=new L,Zh=new Bf,$h=new Bf,Jh=new Bf,ta=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Zh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),$h.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),Jh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$h.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Zh.calc(l),$h.calc(l),Jh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function ug(n,t){let e=1-n;return e*e*t}function dg(n,t){return 2*(1-n)*n*t}function pg(n,t){return n*n*t}function Pa(n,t,e,i){return ug(n,t)+dg(n,e)+pg(n,i)}function mg(n,t){let e=1-n;return e*e*e*t}function gg(n,t){let e=1-n;return 3*e*e*n*t}function xg(n,t){return 3*(1-n)*n*n*t}function yg(n,t){return n*n*n*t}function Ia(n,t,e,i,s){return mg(n,t)+gg(n,e)+xg(n,i)+yg(n,s)}var Xa=class extends ri{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends ri{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y),Ia(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends ri{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends ri{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ri{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends ri{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y),Pa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Rd(o,l.x,c.x,h.x,u.x),Rd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:ta,CubicBezierCurve:Xa,CubicBezierCurve3:Nl,EllipseCurve:Qr,LineCurve:qa,LineCurve3:Ul,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Za,SplineCurve:$a}),Ol=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qa(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ya(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Xa(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Qr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends Ja{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}};function _g(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Tp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Eg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ka(r,a,e,o,l,c,0),a}function Tp(n,t,e,i,s){let r;if(s===Ug(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Cd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Cd(a/i|0,n[a],n[a+1],r);return r&&ea(r,r.next)&&(Qa(r),r=r.next),r}function ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ea(e,e.next)||an(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ka(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Cg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?vg(n,i,s,r):Mg(n)){t.push(l.i,n.i,c.i),Qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=bg(ir(n),t),Ka(n,t,e,i,s,r,2)):a===2&&Sg(n,t,e,i,s,r):Ka(ir(n),t,e,i,s,r,1);break}}}function Mg(n){let t=n.prev,e=n,i=n.next;if(an(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ca(s,o,r,l,a,c,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),g=sf(d,p,t,e,i),_=sf(y,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ca(o,h,l,u,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ca(o,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ca(o,h,l,u,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ca(o,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function bg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ea(i,s)&&Rp(i,e,e.next,s)&&ja(i,s)&&ja(s,i)&&(t.push(i.i,e.i,s.i),Qa(e),Qa(e.next),e=n=s),e=e.next}while(e!==n);return ir(e)}function Sg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lg(a,o)){let l=Cp(a,o);a=ir(a,a.next),l=ir(l,l.next),Ka(a,t,e,i,s,r,0),Ka(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Eg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Tp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ig(c))}s.sort(wg);for(let r=0;r<s.length;r++)e=Tg(s[r],e);return e}function wg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Tg(n,t){let e=Ag(n,t);if(!e)return t;let i=Cp(e,n);return ir(i,i.next),ir(e,e.next)}function Ag(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ea(n,e))return e;do{if(ea(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ap(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ja(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Rg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Rg(n,t){return an(n.prev,n,t.prev)<0&&an(t.next,n,n.next)<0}function Cg(n,t,e,i){let s=n;do s.z===0&&(s.z=sf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pg(s)}function Pg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function sf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ig(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ap(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ca(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Ap(n,t,e,i,s,r,a,o)}function Lg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dg(n,t)&&(ja(n,t)&&ja(t,n)&&Ng(n,t)&&(an(n.prev,n,t.prev)||an(n,t.prev,t))||ea(n,t)&&an(n.prev,n,n.next)>0&&an(t.prev,t,t.next)>0)}function an(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ea(n,t){return n.x===t.x&&n.y===t.y}function Rp(n,t,e,i){let s=hl(an(n,t,e)),r=hl(an(n,t,i)),a=hl(an(e,i,n)),o=hl(an(e,i,t));return!!(s!==r&&a!==o||s===0&&cl(n,e,t)||r===0&&cl(n,i,t)||a===0&&cl(e,n,i)||o===0&&cl(e,t,i))}function cl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function hl(n){return n>0?1:n<0?-1:0}function Dg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Rp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ja(n,t){return an(n.prev,n,n.next)<0?an(n,t,n.next)>=0&&an(n,n.prev,t)>=0:an(n,t,n.prev)<0||an(n,n.next,t)<0}function Ng(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cp(n,t){let e=rf(n.i,n.x,n.y),i=rf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cd(n,t,e,i){let s=rf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var af=class{static triangulate(t,e,i=2){return _g(t,e,i)}},Wi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Pd(t),Id(i,t);let a=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(i,e[l]);let o=af.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Id(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ai=class n extends De{constructor(t=new Tn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Fg,M,v=!1,E,b,x,S;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ut),b=new L,x=new L,S=new L}f||(m=0,d=0,p=0,y=0);let P=o.extractPoints(c),A=P.shape,R=P.holes;!Wi.isClockWise(A)&&(A=A.reverse());for(let ut=0,gt=R.length;ut<gt;ut++){let Z=R[ut];Wi.isClockWise(Z)&&(R[ut]=Z.reverse())}function N(ut){let Z=10000000000000001e-36,ct=ut[0];for(let Q=1;Q<=ut.length;Q++){let xt=Q%ut.length,ft=ut[xt],At=ft.x-ct.x,Pt=ft.y-ct.y,Ht=At*At+Pt*Pt,z=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(ct.x),Math.abs(ct.y)),qt=Z*z*z;if(Ht<=qt){ut.splice(xt,1),Q--;continue}ct=ft}}N(A),R.forEach(N);let k=R.length,W=A;for(let ut=0;ut<k;ut++){let gt=R[ut];A=A.concat(gt)}function O(ut,gt,Z){return gt||pe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(gt,Z)}let V=A.length;function H(ut,gt,Z){let ct,Q,xt,ft=ut.x-gt.x,At=ut.y-gt.y,Pt=Z.x-ut.x,Ht=Z.y-ut.y,z=ft*ft+At*At,qt=ft*Ht-At*Pt;if(Math.abs(qt)>Number.EPSILON){let Qt=Math.sqrt(z),Yt=Math.sqrt(Pt*Pt+Ht*Ht),bt=gt.x-At/Qt,Te=gt.y+ft/Qt,jt=Z.x-Ht/Yt,le=Z.y+Pt/Yt,I=((jt-bt)*Ht-(le-Te)*Pt)/(ft*Ht-At*Pt);ct=bt+ft*I-ut.x,Q=Te+At*I-ut.y;let w=ct*ct+Q*Q;if(w<=2)return new vt(ct,Q);xt=Math.sqrt(w/2)}else{let Qt=!1;ft>Number.EPSILON?Pt>Number.EPSILON&&(Qt=!0):ft<-Number.EPSILON?Pt<-Number.EPSILON&&(Qt=!0):Math.sign(At)===Math.sign(Ht)&&(Qt=!0),Qt?(ct=-At,Q=ft,xt=Math.sqrt(z)):(ct=ft,Q=At,xt=Math.sqrt(z/2))}return new vt(ct/xt,Q/xt)}let D=[];for(let ut=0,gt=W.length,Z=gt-1,ct=ut+1;ut<gt;ut++,Z++,ct++)Z===gt&&(Z=0),ct===gt&&(ct=0),D[ut]=H(W[ut],W[Z],W[ct]);let q=[],it,pt=D.concat();for(let ut=0,gt=k;ut<gt;ut++){let Z=R[ut];it=[];for(let ct=0,Q=Z.length,xt=Q-1,ft=ct+1;ct<Q;ct++,xt++,ft++)xt===Q&&(xt=0),ft===Q&&(ft=0),it[ct]=H(Z[ct],Z[xt],Z[ft]);q.push(it),pt=pt.concat(it)}let st;if(m===0)st=Wi.triangulateShape(W,R);else{let ut=[],gt=[];for(let Z=0;Z<m;Z++){let ct=Z/m,Q=d*Math.cos(ct*Math.PI/2),xt=p*Math.sin(ct*Math.PI/2)+y;for(let ft=0,At=W.length;ft<At;ft++){let Pt=O(W[ft],D[ft],xt);Ot(Pt.x,Pt.y,-Q),ct===0&&ut.push(Pt)}for(let ft=0,At=k;ft<At;ft++){let Pt=R[ft];it=q[ft];let Ht=[];for(let z=0,qt=Pt.length;z<qt;z++){let Qt=O(Pt[z],it[z],xt);Ot(Qt.x,Qt.y,-Q),ct===0&&Ht.push(Qt)}ct===0&&gt.push(Ht)}}st=Wi.triangulateShape(ut,gt)}let Y=st.length,at=p+y;for(let ut=0;ut<V;ut++){let gt=f?O(A[ut],pt[ut],at):A[ut];v?(x.copy(E.normals[0]).multiplyScalar(gt.x),b.copy(E.binormals[0]).multiplyScalar(gt.y),S.copy(M[0]).add(x).add(b),Ot(S.x,S.y,S.z)):Ot(gt.x,gt.y,0)}for(let ut=1;ut<=h;ut++)for(let gt=0;gt<V;gt++){let Z=f?O(A[gt],pt[gt],at):A[gt];v?(x.copy(E.normals[ut]).multiplyScalar(Z.x),b.copy(E.binormals[ut]).multiplyScalar(Z.y),S.copy(M[ut]).add(x).add(b),Ot(S.x,S.y,S.z)):Ot(Z.x,Z.y,u/h*ut)}for(let ut=m-1;ut>=0;ut--){let gt=ut/m,Z=d*Math.cos(gt*Math.PI/2),ct=p*Math.sin(gt*Math.PI/2)+y;for(let Q=0,xt=W.length;Q<xt;Q++){let ft=O(W[Q],D[Q],ct);Ot(ft.x,ft.y,u+Z)}for(let Q=0,xt=R.length;Q<xt;Q++){let ft=R[Q];it=q[Q];for(let At=0,Pt=ft.length;At<Pt;At++){let Ht=O(ft[At],it[At],ct);v?Ot(Ht.x,Ht.y+M[h-1].y,M[h-1].x+Z):Ot(Ht.x,Ht.y,u+Z)}}}wt(),It();function wt(){let ut=s.length/3;if(f){let gt=0,Z=V*gt;for(let ct=0;ct<Y;ct++){let Q=st[ct];ie(Q[2]+Z,Q[1]+Z,Q[0]+Z)}gt=h+m*2,Z=V*gt;for(let ct=0;ct<Y;ct++){let Q=st[ct];ie(Q[0]+Z,Q[1]+Z,Q[2]+Z)}}else{for(let gt=0;gt<Y;gt++){let Z=st[gt];ie(Z[2],Z[1],Z[0])}for(let gt=0;gt<Y;gt++){let Z=st[gt];ie(Z[0]+V*h,Z[1]+V*h,Z[2]+V*h)}}i.addGroup(ut,s.length/3-ut,0)}function It(){let ut=s.length/3,gt=0;Ct(W,gt),gt+=W.length;for(let Z=0,ct=R.length;Z<ct;Z++){let Q=R[Z];Ct(Q,gt),gt+=Q.length}i.addGroup(ut,s.length/3-ut,1)}function Ct(ut,gt){let Z=ut.length;for(;--Z>=0;){let ct=Z,Q=Z-1;Q<0&&(Q=ut.length-1);for(let xt=0,ft=h+m*2;xt<ft;xt++){let At=V*xt,Pt=V*(xt+1),Ht=gt+ct+At,z=gt+Q+At,qt=gt+Q+Pt,Qt=gt+ct+Pt;Vt(Ht,z,qt,Qt)}}}function Ot(ut,gt,Z){l.push(ut),l.push(gt),l.push(Z)}function ie(ut,gt,Z){te(ut),te(gt),te(Z);let ct=s.length/3,Q=_.generateTopUV(i,s,ct-3,ct-2,ct-1);me(Q[0]),me(Q[1]),me(Q[2])}function Vt(ut,gt,Z,ct){te(ut),te(gt),te(ct),te(gt),te(Z),te(ct);let Q=s.length/3,xt=_.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);me(xt[0]),me(xt[1]),me(xt[3]),me(xt[1]),me(xt[2]),me(xt[3])}function te(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function me(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Og(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fl[s.type]().fromJSON(s)),new n(i,t.options)}},Fg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-u),new vt(f,1-p),new vt(y,1-g)]:[new vt(o,1-l),new vt(h,1-u),new vt(d,1-p),new vt(m,1-g)]}};function Og(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var to=class n extends Wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var An=class n extends Wa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fn=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-_,0),y.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,v=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;d.push(M,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sr=class n extends De{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,p=new vt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,E=_+i+2,b=_+1;o.push(M,v,b),o.push(v,E,b)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eo=class n extends De{constructor(t=new Tn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Wi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Wi.isClockWise(_)===!0&&(p[m]=_.reverse())}let y=Wi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],M=_[0]+u,v=_[1]+u,E=_[2]+u;i.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Bg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ce=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=a+M*o,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(P+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],E=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&d.push(M,v,b),(g!==i-1||l<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kt=class n extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var no=class n extends De{constructor(t=new Za(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new vt,h=new L,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){h=t.getPointAt(M/e,h);let v=a.normals[M],E=a.binormals[M];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+S*E.x,l.y=P*v.y+S*E.y,l.z=P*v.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(E,b,S),p.push(b,x,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ld(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Pp={clone:dr,merge:Fn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends Yi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oi=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rr=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ef:r=t,o=2*e-i;break;case nf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ef:a=t,l=2*i-e;break;case nf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+M*a[l+E]+v*a[u+E];return r}},kl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Gl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],M=u[g+1],v=t*f+p*2,E=h[v],b=h[v+1],x=Vg(i,e,_,E,s);r[p]=Ip(x,y,M,b,m)}return r}};function Ip(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Gg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ip(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Gg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fl(t.settings)&&(i.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fl(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fl(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){pe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=wl;var Us=class extends li{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=La;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fe.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends li{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=La;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new Zl,$l=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ro=class extends so{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kh=new Jt,Ud=new L,Fd=new L,Jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new L,dl=new Fe,ki=new L,ao=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,dl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ul,dl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new L,Od=new vt,Bd=new vt,bn=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Od,Bd),e.subVectors(Bd,Od)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},of=class extends Jl{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new of}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Br=-90,zr=1,na=class extends Sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new bn(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new bn(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new bn(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new bn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new bn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Kl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hf="\\[\\]\\.:\\/",Wg=new RegExp("["+Hf+"]","g"),kf="[^"+Hf+"]",Xg="[^"+Hf.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",kf),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),Jg=new RegExp("^"+qg+Yg+Zg+$g+"$"),Kg=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],lf=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(i)||pl.includes(e.objectIndex)||pl.includes(s)||pl.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=lf;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pb=new Float32Array(1);var zd=new Jt,ar=class{constructor(t,e,i=0,s=1/0){this.ray=new nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(t,e=!0,i=[]){return cf(t,this,i,e),i.sort(Hd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)cf(t[s],this,i,e);return i.sort(Hd),i}};function Hd(n,t){return n.distance-t.distance}function cf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)cf(r[a],t,e,!0)}}var hf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Gf(n,t,e,i){let s=jg(i);switch(e){case Pf:return n*t;case ic:return n*t/s.components*s.byteLength;case sc:return n*t/s.components*s.byteLength;case zs:return n*t*2/s.components*s.byteLength;case rc:return n*t*2/s.components*s.byteLength;case If:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case ac:return n*t*4/s.components*s.byteLength;case fo:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(n,8)*Math.max(t,8)/2;case fc:case uc:case pc:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:case go:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xo:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(n){switch(n){case Xn:case Tf:return{byteLength:1,components:1};case ra:case Af:case Ni:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Di:case tc:case Un:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a1(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M1=`#ifdef USE_IRIDESCENCE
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
#endif`,v1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j1=`#ifdef USE_ANISOTROPY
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,Ey=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:o1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:h1,alphatest_fragment:f1,alphatest_pars_fragment:u1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:y1,bsdfs:_1,iridescence_fragment:M1,bumpmap_pars_fragment:v1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:w1,color_fragment:T1,color_pars_fragment:A1,color_pars_vertex:R1,color_vertex:C1,common:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:L1,displacementmap_vertex:D1,emissivemap_fragment:N1,emissivemap_pars_fragment:U1,colorspace_fragment:F1,colorspace_pars_fragment:O1,envmap_fragment:B1,envmap_common_pars_fragment:z1,envmap_pars_fragment:H1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:j1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:Z1,lights_lambert_fragment:$1,lights_lambert_pars_fragment:J1,lights_pars_begin:K1,lights_toon_fragment:Q1,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ax,lights_fragment_end:ox,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:yx,morphinstance_vertex:_x,morphcolor_vertex:Mx,morphnormal_vertex:vx,morphtarget_pars_vertex:bx,morphtarget_vertex:Sx,normal_fragment_begin:Ex,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Nx,packing:Ux,premultiplied_alpha_fragment:Fx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:zx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:Yx,skinning_vertex:Zx,skinnormal_vertex:$x,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:jx,tonemapping_pars_fragment:Qx,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:fy,depth_vert:uy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:yy,linedashed_frag:_y,meshbasic_vert:My,meshbasic_frag:vy,meshlambert_vert:by,meshlambert_frag:Sy,meshmatcap_vert:Ey,meshmatcap_frag:wy,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:By,sprite_frag:zy},bo=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:lr});r.uniforms.tEquirect.value=e;let a=new Et(s,r),o=e.minFilter;return e.minFilter===hr&&(e.minFilter=pn),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new na(1,10,null),this._boxMesh=new Et(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ds||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(n,t,e){return new bo(n,{minFilter:hr,generateMipmaps:t,type:Ni,colorSpace:Da,depthBuffer:e})}function oa(n,t,e){return new Nn({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Gn,blending:lr,depthTest:!1,depthWrite:!1})}function Dp(n){return oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Np(n){return oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hy=256,Up=256,ky=512,Xf=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oc(6/r),16),Hy),o=Math.min(2*a,Up),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kc(a,!1,!1),i.texture.minFilter=pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Up),ky);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gy(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ki={basic:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Fn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Fn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Fn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Fn([Gt.points,Gt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Fn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Fn([Gt.common,Gt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Fn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Fn([Gt.sprite,Gt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Fn([Gt.common,Gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Fn([Gt.lights,Gt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Ki.physical={uniforms:Fn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Bc={r:0,b:0,g:0},Vy=new Jt,em=new _e;em.set(-1,0,0,0,1,0,0,0,1);function Wy(n,t,e,i,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ds||x===Bs||x===co||x===ho)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Xf(n)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let b=!1,x=y(E);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new Et(new nn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:dr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Be,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Et(new fn(2,2),new Nn({name:"BackgroundMaterial",uniforms:dr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,b){E.getRGB(Bc,zf(n)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:_,dispose:v}}function Xy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(R,U,N,k,W){let O=!1,V=u(R,k,N,U);r!==V&&(r=V,c(r.object)),O=d(R,k,N,W),O&&p(R,k,N,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(R,U,N,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,U,N,k){let W=k.wireframe===!0,O=i[U.id];O===void 0&&(O={},i[U.id]=O);let V=R.isInstancedMesh===!0?R.id:0,H=O[V];H===void 0&&(H={},O[V]=H);let D=H[N.id];D===void 0&&(D={},H[N.id]=D);let q=D[W];return q===void 0&&(q=f(l()),D[W]=q),q}function f(R){let U=[],N=[],k=[];for(let W=0;W<e;W++)U[W]=0,N[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:k,object:R,attributes:{},index:null}}function d(R,U,N,k){let W=r.attributes,O=U.attributes,V=0,H=N.getAttributes();for(let D in H)if(H[D].location>=0){let it=W[D],pt=O[D];if(pt===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor)),it===void 0||it.attribute!==pt||pt&&it.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function p(R,U,N,k){let W={},O=U.attributes,V=0,H=N.getAttributes();for(let D in H)if(H[D].location>=0){let it=O[D];it===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(it=R.instanceColor));let pt={};pt.attribute=it,it&&it.data&&(pt.data=it.data),W[D]=pt,V++}r.attributes=W,r.attributesNum=V,r.index=k}function y(){let R=r.newAttributes;for(let U=0,N=R.length;U<N;U++)R[U]=0}function m(R){g(R,0)}function g(R,U){let N=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;N[R]=1,k[R]===0&&(n.enableVertexAttribArray(R),k[R]=1),W[R]!==U&&(n.vertexAttribDivisor(R,U),W[R]=U)}function _(){let R=r.newAttributes,U=r.enabledAttributes;for(let N=0,k=U.length;N<k;N++)U[N]!==R[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function M(R,U,N,k,W,O,V){V===!0?n.vertexAttribIPointer(R,U,N,W,O):n.vertexAttribPointer(R,U,N,k,W,O)}function v(R,U,N,k){y();let W=k.attributes,O=N.getAttributes(),V=U.defaultAttributeValues;for(let H in O){let D=O[H];if(D.location>=0){let q=W[H];if(q===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let it=q.normalized,pt=q.itemSize,st=t.get(q);if(st===void 0)continue;let Y=st.buffer,at=st.type,wt=st.bytesPerElement,It=at===n.INT||at===n.UNSIGNED_INT||q.gpuType===tc;if(q.isInterleavedBufferAttribute){let Ct=q.data,Ot=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,ie=q.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let Vt=0;Vt<D.locationSize;Vt++)g(D.location+Vt,Ct.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Vt=0;Vt<D.locationSize;Vt++)m(D.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Vt=0;Vt<D.locationSize;Vt++)M(D.location+Vt,pt/D.locationSize,at,it,Ot*wt,(ie+pt/D.locationSize*Vt)*wt,It)}else{if(q.isInstancedBufferAttribute){for(let Ct=0;Ct<D.locationSize;Ct++)g(D.location+Ct,q.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ct=0;Ct<D.locationSize;Ct++)m(D.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ct=0;Ct<D.locationSize;Ct++)M(D.location+Ct,pt/D.locationSize,at,it,pt*wt,pt/D.locationSize*Ct*wt,It)}}else if(V!==void 0){let it=V[H];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(D.location,it);break;case 3:n.vertexAttrib3fv(D.location,it);break;case 4:n.vertexAttrib4fv(D.location,it);break;default:n.vertexAttrib1fv(D.location,it)}}}}_()}function E(){P();for(let R in i){let U=i[R];for(let N in U){let k=U[N];for(let W in k){let O=k[W];for(let V in O)h(O[V].object),delete O[V];delete k[W]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;let U=i[R.id];for(let N in U){let k=U[N];for(let W in k){let O=k[W];for(let V in O)h(O[V].object),delete O[V];delete k[W]}}delete i[R.id]}function x(R){for(let U in i){let N=i[U];for(let k in N){let W=N[k];if(W[R.id]===void 0)continue;let O=W[R.id];for(let V in O)h(O[V].object),delete O[V];delete W[R.id]}}}function S(R){for(let U in i){let N=i[U],k=R.isInstancedMesh===!0?R.id:0,W=N[k];if(W!==void 0){for(let O in W){let V=W[O];for(let H in V)h(V[H].object),delete V[H];delete W[O]}delete N[k],Object.keys(N).length===0&&delete i[U]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function qy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==mi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==Un&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Zy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zn,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=h(p,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Fp=256,$y=3,Jy=20,nm=256,im=16,Ky=3,jy=new L,Qy=new Xt,Gc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Qy));let m=new na(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fp,Oc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Bs?this._setSize(t.image.length===0?Fp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),i=Math.log2(t)-$y;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=e_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/im);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ky)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function t_(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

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
	`)}function e_(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`)}function n_(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function i_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===co||d===ho)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new bo(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===co||d===ho,y=d===ds||d===Bs;if(p||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Gc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Gc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===co?f.mapping=ds:d===ho&&(f.mapping=Bs),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function s_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,M=m.count>=65535?$r:Zr,v=new M(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,P=0;S<_;S+=3){let A=x[S+0],R=x[S+1],U=x[S+2];E[P++]=A,E[P++]=R,E[P++]=R,E[P++]=U,E[P++]=U,E[P++]=A}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,A=x+1,R=x+2;E[S++]=P,E[S++]=A,E[S++]=A,E[S++]=R,E[S++]=R,E[S++]=P}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function a_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,t,e){let i=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),x=new Fa(b,v,E,u);x.type=Un,x.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let R=m[A],U=g[A],N=_[A],k=v*E*4*A;for(let W=0;W<R.count;W++){let O=W*S;d===!0&&(s.fromBufferAttribute(R,W),b[k+O+0]=s.x,b[k+O+1]=s.y,b[k+O+2]=s.z,b[k+O+3]=0),p===!0&&(s.fromBufferAttribute(U,W),b[k+O+4]=s.x,b[k+O+5]=s.y,b[k+O+6]=s.z,b[k+O+7]=0),y===!0&&(s.fromBufferAttribute(N,W),b[k+O+8]=s.x,b[k+O+9]=s.y,b[k+O+10]=s.z,b[k+O+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new vt(v,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var h_={[xf]:"LINEAR_TONE_MAPPING",[yf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[Mf]:"ACES_FILMIC_TONE_MAPPING",[bf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};function f_(n,t,e,i,s,r){let a=new ei(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new De;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Et(h,u),d=new oo(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,M=[],v=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new ei(x,S,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new ei(x,S,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new us(x,S),r===!0&&(c.format=$i,c.type=fr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(x,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Zi&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Zi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let P=a,A=o;for(let R=0;R<M.length;R++){let U=M[R];U.enabled!==!1&&(U.render(b,A,P,S),U.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,u.defines={},Ce.getTransfer(p)===Be&&(u.defines.SRGB_TRANSFER="");let R=h_[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var sm=new Hn,rm=new us(1,1),am=new Ga(1),om=new Fa,lm=new Cl,cm=new ka,Op=[],Bp=[],zp=new Float32Array(16),Hp=new Float32Array(9),kp=new Float32Array(4);function la(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wc(n,t){let e=Bp[t];e===void 0&&(e=new Int32Array(t),Bp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;kp.set(i),n.uniformMatrix2fv(this.addr,!1,kp),_n(e,i)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;Hp.set(i),n.uniformMatrix3fv(this.addr,!1,Hp),_n(e,i)}}function y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;zp.set(i),n.uniformMatrix4fv(this.addr,!1,zp),_n(e,i)}}function __(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function Xc(n){return n.version===0&&(n.compareFunction=Nf,n.needsUpdate=!0),n}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xc(rm):r=sm,e.setTexture2D(t||r,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lm,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xc(am):r=cm,e.setTextureCube(t||r,s)}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||om,s)}function I_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return M_;case 35668:case 35672:return v_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return E_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(n,t){n.uniform1fv(this.addr,t)}function D_(n,t){let e=la(t,this.size,2);n.uniform2fv(this.addr,e)}function N_(n,t){let e=la(t,this.size,3);n.uniform3fv(this.addr,e)}function U_(n,t){let e=la(t,this.size,4);n.uniform4fv(this.addr,e)}function F_(n,t){let e=la(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O_(n,t){let e=la(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B_(n,t){let e=la(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z_(n,t){n.uniform1iv(this.addr,t)}function H_(n,t){n.uniform2iv(this.addr,t)}function k_(n,t){n.uniform3iv(this.addr,t)}function G_(n,t){n.uniform4iv(this.addr,t)}function V_(n,t){n.uniform1uiv(this.addr,t)}function W_(n,t){n.uniform2uiv(this.addr,t)}function X_(n,t){n.uniform3uiv(this.addr,t)}function q_(n,t){n.uniform4uiv(this.addr,t)}function Y_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xc(rm):a=sm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Z_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lm,r[a])}function $_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xc(am):a=cm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function J_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||om,r[a])}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}var qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},Yf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},Zf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function Gp(n,t){n.seq.push(t),n.map[t.id]=t}function j_(n,t,e){let i=n.name,s=i.length;for(Vf.lastIndex=0;;){let r=Vf.exec(i),a=Vf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(e,c===void 0?new qf(o,n,t):new Yf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Zf(o),Gp(e,u)),e=u}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Vp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Q_=37297,tM=0;function eM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wp=new _e;function nM(n){Ce._getMatrix(Wp,Ce.workingColorSpace,n);let t=`mat3( ${Wp.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eM(n.getShaderSource(t),o)}else return r}function iM(n,t){let e=nM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[xf]:"Linear",[yf]:"Reinhard",[_f]:"Cineon",[Mf]:"ACESFilmic",[bf]:"AgX",[Sf]:"Neutral",[vf]:"Custom"};function rM(n,t){let e=sM[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new L;function aM(){Ce.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function lM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vo(n){return n!==""}function qp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(n){return n.replace(hM,fM)}function fM(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $f(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(n){return n.replace(uM,dM)}function dM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var pM={[or]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function mM(n){return pM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[Bs]:"ENVMAP_MODE_REFRACTION"};function xM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[jl]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function _M(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yM[n.combine]||"ENVMAP_BLENDING_NONE"}function MM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xM(e),u=_M(e),f=oM(e),d=lM(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(y=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?be.tonemapping_pars_fragment:"",e.toneMapping!==Zi?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,iM("linearToOutputTexel",e.outputColorSpace),aM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=$f(a),a=qp(a,e),a=Yp(a,e),o=$f(o),o=qp(o,e),o=Yp(o,e),a=Zp(a),o=Zp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,M=g+m+o,v=Vp(s,s.VERTEX_SHADER,_),E=Vp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",k=R.trim(),W=U.trim(),O=N.trim(),V=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,E);else{let D=Xp(s,v,"vertex"),q=Xp(s,E,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+D+`
`+q)}else k!==""?ue("WebGLProgram: Program Info Log:",k):(W===""||O==="")&&(H=!1);H&&(A.diagnostics={runnable:V,programLog:k,vertexShader:{log:W,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(v),s.deleteShader(E),x=new aa(s,p),S=cM(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Q_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var vM=0,Jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kf(t),e.set(t,i)),i}},Kf=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function bM(n){return n===zs||n===go||n===xo}function SM(n,t,e,i,s,r){let a=new qr,o=new Jf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,A,R,U){let N=A.fog,k=R.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||W,O),H=f[x.type],D=i.precision;x.precision!==null&&(D=i.getMaxPrecision(x.precision),D!==x.precision&&ue("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=q!==void 0?q.length:0,pt=0;k.morphAttributes.position!==void 0&&(pt=1),k.morphAttributes.normal!==void 0&&(pt=2),k.morphAttributes.color!==void 0&&(pt=3);let st,Y,at,wt;if(H){let St=Ki[H];st=St.vertexShader,Y=St.fragmentShader}else{st=x.vertexShader,Y=x.fragmentShader;let St=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,St,re),at=St.id,wt=re.id}let It=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Ot=R.isInstancedMesh===!0,ie=R.isBatchedMesh===!0,Vt=!!x.map,te=!!x.matcap,me=!!V,ut=me&&V.isPMREMTexture===!0,gt=!!x.aoMap,Z=!!x.lightMap,ct=!!x.bumpMap&&x.wireframe===!1,Q=!!x.normalMap,xt=!!x.displacementMap,ft=!!x.emissiveMap,At=!!x.metalnessMap,Pt=!!x.roughnessMap,Ht=x.anisotropy>0,z=x.clearcoat>0,qt=x.diffuseRoughness>0,Qt=x.dispersion>0,Yt=x.retroreflectivity>0,bt=x.iridescence>0,Te=x.sheen>0,jt=x.transmission>0,le=Ht&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,K=z&&!!x.clearcoatRoughnessMap,Mt=qt&&!!x.diffuseRoughnessMap,dt=bt&&!!x.iridescenceMap,Dt=bt&&!!x.iridescenceThicknessMap,Lt=Te&&!!x.sheenColorMap,ot=Te&&!!x.sheenRoughnessMap,lt=!!x.specularMap,Nt=!!x.specularColorMap,Zt=!!x.specularIntensityMap,B=jt&&!!x.transmissionMap,C=jt&&!!x.thicknessMap,F=!!x.gradientMap,G=!!x.alphaMap,J=x.alphaTest>0,$=!!x.alphaHash,nt=!!x.extensions,j=Zi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(j=n.toneMapping);let Ut=ut?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Tt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:Y,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:ie,batchingColor:ie&&R._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&R.instanceColor!==null,instancingMorph:Ot&&R.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:te,envMap:me,envMapMode:me&&V.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ut.length-1:null,envMapSize:ut?Ut[0].width:null,aoMap:gt,lightMap:Z,bumpMap:ct,normalMap:Q,displacementMap:xt,emissiveMap:ft,normalMapObjectSpace:Q&&x.normalMapType===dp,normalMapTangentSpace:Q&&x.normalMapType===yo,packedNormalMap:Q&&x.normalMapType===yo&&bM(x.normalMap.format),metalnessMap:At,roughnessMap:Pt,anisotropy:Ht,anisotropyMap:le,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:qt,diffuseRoughnessMap:Mt,dispersion:Qt,retroreflection:Yt,iridescence:bt,iridescenceMap:dt,iridescenceThicknessMap:Dt,sheen:Te,sheenColorMap:Lt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Nt,specularIntensityMap:Zt,transmission:jt,transmissionMap:B,thicknessMap:C,gradientMap:F,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:G,alphaTest:J,alphaHash:$,combine:x.combine,mapUv:Vt&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:Z&&d(x.lightMap.channel),bumpMapUv:ct&&d(x.bumpMap.channel),normalMapUv:Q&&d(x.normalMap.channel),displacementMapUv:xt&&d(x.displacementMap.channel),emissiveMapUv:ft&&d(x.emissiveMap.channel),metalnessMapUv:At&&d(x.metalnessMap.channel),roughnessMapUv:Pt&&d(x.roughnessMap.channel),anisotropyMapUv:le&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(x.sheenRoughnessMap.channel),specularMapUv:lt&&d(x.specularMap.channel),specularColorMapUv:Nt&&d(x.specularColorMap.channel),specularIntensityMapUv:Zt&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:C&&d(x.thicknessMap.channel),alphaMapUv:G&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Q||Ht),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(Vt||G),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&Ce.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],P;if(S){let A=Ki[S];P=Pp.clone(A.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new MM(n,S,x,s),c.push(P),h.set(S,P)),P}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function EM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Jp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,d,p,y,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,y,m,g){let _=o(f,d,p,y,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||wM),i.length>1&&i.sort(d||Jp),s.length>1&&s.sort(d||Jp)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function TM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Kp,n.set(i,[a])):s>=r.length?(a=new Kp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function AM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function RM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var CM=0;function PM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function IM(n){let t=new AM,e=RM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Jt,a=new Jt;function o(c){let h=0,u=0,f=0,d=0,p=0,y=0,m=0,g=0,_=0,M=0,v=0,E=0,b=0,x=0,S=0,P=0;c.sort(PM);for(let R=0,U=c.length;R<U;R++){let N=c[R],k=N.color,W=N.intensity,O=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===zs?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*W,u+=k.g*W,f+=k.b*W;else if(N.isSunLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,q=e.get(N);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=V;let it=D.getViewportCount();for(let pt=0;pt<it;pt++)i.sunShadowMatrix[y+pt]=D.getMatrix(pt),i.sunShadowCascade[y+pt]=D._cascadeData[pt];y+=it,p++}i.sun[d]=H,d++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,q=e.get(N);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,E++}i.directional[m]=H,m++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(k).multiplyScalar(W),H.distance=O,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,i.spot[_]=H;let D=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,D.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=D.matrix,N.castShadow){let q=e.get(N);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=V,x++}_++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(k).multiplyScalar(W),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=H,M++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let D=N.shadow,q=e.get(N);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,q.shadowCameraNear=D.camera.near,q.shadowCameraFar=D.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=N.shadow.matrix,b++}i.point[g]=H,g++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(W),H.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[v]=H,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=S,i.version=CM++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(v.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function jp(n){let t=new IM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jp(n),t.set(s,[o])):r>=a.length?(o=new jp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`,UM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],FM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Qp=new Jt,Mo=new L,Wf=new L;function OM(n,t,e){let i=new pi,s=new vt,r=new vt,a=new Pe,o=new rr,l=new zl,c={},h=e.maxTextureSize,u={[Os]:Gn,[Gn]:Os,[En]:En},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:DM,fragmentShader:NM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vd&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(lr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=b.length;k<W;k++){let O=b[k],V=O.shadow;if(V===void 0){ue("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let H=V.getFrameExtents();s.multiply(H),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,V.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=D,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ia){if(O.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ei(s.x,s.y,{format:zs,type:Ni,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new us(s.x,s.y,Un),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=Xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on}else O.isPointLight?(V.map=new bo(s.x),V.map.depthTexture=new Ga(s.x,Di)):(V.map=new ei(s.x,s.y),V.map.depthTexture=new us(s.x,s.y,Di)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=Xi,this.type===or?(V.map.depthTexture.compareFunction=D?Df:Lf,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,S);let it=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let pt=0;pt<q;pt++){let st=V.getCamera(pt);if(O.isPointLight){let Y=V.camera,at=V.matrix,wt=O.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),Mo.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Mo),Wf.copy(Y.position),Wf.add(UM[pt]),Y.up.copy(FM[pt]),Y.lookAt(Wf),Y.updateMatrixWorld(),at.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Qp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Qp,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(pt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}i=V.getFrustum(pt),v(x,S,st,O,it,this.type)}V.isPointLightShadow!==!0&&this.type===ia&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,A,R)};function _(b,x){let S=t.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ei(s.x,s.y,{format:zs,type:Ni}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,d,y,null)}function M(b,x,S,P){let A=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,N=x.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let W=k[N];W===void 0&&(W=A.clone(),k[N]=W,x.addEventListener("dispose",E)),A=W}if(A.visible=x.visible,A.wireframe=x.wireframe,P===ia?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=S}return A}function v(b,x,S,P,A,R){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===ia)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=t.update(b),W=b.material;if(Array.isArray(W)){let O=k.groups;for(let V=0,H=O.length;V<H;V++){let D=O[V],q=W[D.materialIndex];if(q&&q.visible){let it=M(b,q,P,R);b.onBeforeShadow(n,b,x,S,k,it,D),n.renderBufferDirect(S,null,k,it,b,D),b.onAfterShadow(n,b,x,S,k,it,D)}}}else if(W.visible){let O=M(b,W,P,R);b.onBeforeShadow(n,b,x,S,k,O,null),n.renderBufferDirect(S,null,k,O,b,null),b.onAfterShadow(n,b,x,S,k,O,null)}}let N=b.children;for(let k=0,W=N.length;k<W;k++)v(N[k],x,S,P,A,R)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],A=b.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function BM(n,t){function e(){let B=!1,C=new Pe,F=null,G=new Pe(0,0,0,0);return{setMask:function(J){F!==J&&!B&&(n.colorMask(J,J,J,J),F=J)},setLocked:function(J){B=J},setClear:function(J,$,nt,j,Ut){Ut===!0&&(J*=j,$*=j,nt*=j),C.set(J,$,nt,j),G.equals(C)===!1&&(n.clearColor(J,$,nt,j),G.copy(C))},reset:function(){B=!1,F=null,G.set(-1,0,0,0)}}}function i(){let B=!1,C=!1,F=null,G=null,J=null;return{setReversed:function($){if(C!==$){let nt=t.get("EXT_clip_control");$?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),C=$;let j=J;J=null,this.setClear(j)}},getReversed:function(){return C},setTest:function($){$?Ct(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function($){F!==$&&!B&&(n.depthMask($),F=$)},setFunc:function($){if(C&&($=Ep[$]),G!==$){switch($){case xl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}G=$}},setLocked:function($){B=$},setClear:function($){J!==$&&(J=$,C&&($=1-$),n.clearDepth($))},reset:function(){B=!1,F=null,G=null,J=null,C=!1}}}function s(){let B=!1,C=null,F=null,G=null,J=null,$=null,nt=null,j=null,Ut=null;return{setTest:function(Tt){B||(Tt?Ct(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Tt){C!==Tt&&!B&&(n.stencilMask(Tt),C=Tt)},setFunc:function(Tt,St,re){(F!==Tt||G!==St||J!==re)&&(n.stencilFunc(Tt,St,re),F=Tt,G=St,J=re)},setOp:function(Tt,St,re){($!==Tt||nt!==St||j!==re)&&(n.stencilOp(Tt,St,re),$=Tt,nt=St,j=re)},setLocked:function(Tt){B=Tt},setClear:function(Tt){Ut!==Tt&&(n.clearStencil(Tt),Ut=Tt)},reset:function(){B=!1,C=null,F=null,G=null,J=null,$=null,nt=null,j=null,Ut=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,E=null,b=null,x=null,S=new Xt(0,0,0),P=0,A=!1,R=null,U=null,N=null,k=null,W=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=H>=2);let q=null,it={},pt=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Y=new Pe().fromArray(pt),at=new Pe().fromArray(st);function wt(B,C,F,G){let J=new Uint8Array(4),$=n.createTexture();n.bindTexture(B,$),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<F;nt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,G,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(C+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return $}let It={};It[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(n.DEPTH_TEST),a.setFunc(kr),Q(!1),xt(ff),Ct(n.CULL_FACE),Z(lr);function Ct(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Ot(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function ie(B,C){return B===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===C&&f[n.READ_FRAMEBUFFER]===C?!1:(n.bindFramebuffer(n.FRAMEBUFFER,C),f[n.DRAW_FRAMEBUFFER]=C,f[n.READ_FRAMEBUFFER]=C,!0):f[B]===C?!1:(n.bindFramebuffer(B,C),f[B]=C,!0)}function Vt(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),f[B]||null}function te(B,C){let F=p,G=!1;if(B){F=d.get(C),F===void 0&&(F=[],d.set(C,F));let J=B.textures;if(F.length!==J.length||F[0]!==n.COLOR_ATTACHMENT0){for(let $=0,nt=J.length;$<nt;$++)F[$]=n.COLOR_ATTACHMENT0+$;F.length=J.length,G=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,G=!0);G&&n.drawBuffers(F)}function me(B){return y!==B?(n.useProgram(B),y=B,!0):!1}let ut={[cr]:n.FUNC_ADD,[Xd]:n.FUNC_SUBTRACT,[qd]:n.FUNC_REVERSE_SUBTRACT};ut[Yd]=n.MIN,ut[Zd]=n.MAX;let gt={[$d]:n.ZERO,[Jd]:n.ONE,[Kd]:n.SRC_COLOR,[mf]:n.SRC_ALPHA,[ip]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[jd]:n.ONE_MINUS_SRC_COLOR,[gf]:n.ONE_MINUS_SRC_ALPHA,[np]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[rp]:n.ONE_MINUS_CONSTANT_COLOR,[ap]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(B,C,F,G,J,$,nt,j,Ut,Tt){if(B===lr){m===!0&&(Ot(n.BLEND),m=!1);return}if(m===!1&&(Ct(n.BLEND),m=!0),B!==Wd){if(B!==g||Tt!==A){if((_!==cr||E!==cr)&&(n.blendEquation(n.FUNC_ADD),_=cr,E=cr),Tt)switch(B){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFunc(n.ONE,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",B);break}else switch(B){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case df:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",B);break}M=null,v=null,b=null,x=null,S.set(0,0,0),P=0,g=B,A=Tt}return}J=J||C,$=$||F,nt=nt||G,(C!==_||J!==E)&&(n.blendEquationSeparate(ut[C],ut[J]),_=C,E=J),(F!==M||G!==v||$!==b||nt!==x)&&(n.blendFuncSeparate(gt[F],gt[G],gt[$],gt[nt]),M=F,v=G,b=$,x=nt),(j.equals(S)===!1||Ut!==P)&&(n.blendColor(j.r,j.g,j.b,Ut),S.copy(j),P=Ut),g=B,A=!1}function ct(B,C){B.side===En?Ot(n.CULL_FACE):Ct(n.CULL_FACE);let F=B.side===Gn;C&&(F=!F),Q(F),B.blending===sa&&B.transparent===!1?Z(lr):Z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let G=B.stencilWrite;o.setTest(G),G&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ct(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(B){R!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),R=B)}function xt(B){B!==kd?(Ct(n.CULL_FACE),B!==U&&(B===ff?n.cullFace(n.BACK):B===Gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),U=B}function ft(B){B!==N&&(V&&n.lineWidth(B),N=B)}function At(B,C,F){B?(Ct(n.POLYGON_OFFSET_FILL),(k!==C||W!==F)&&(k=C,W=F,a.getReversed()&&(C=-C,F=-F),n.polygonOffset(C,F))):Ot(n.POLYGON_OFFSET_FILL)}function Pt(B){B?Ct(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function Ht(B){B===void 0&&(B=n.TEXTURE0+O-1),q!==B&&(n.activeTexture(B),q=B)}function z(B,C,F){F===void 0&&(q===null?F=n.TEXTURE0+O-1:F=q);let G=it[F];G===void 0&&(G={type:void 0,texture:void 0},it[F]=G),(G.type!==B||G.texture!==C)&&(q!==F&&(n.activeTexture(F),q=F),n.bindTexture(B,C||It[B]),G.type=B,G.texture=C)}function qt(){let B=it[q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Qt(){try{n.compressedTexImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function bt(){try{n.texSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Te(){try{n.texSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function jt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function I(){try{n.texStorage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function w(){try{n.texStorage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function K(){try{n.texImage2D(...arguments)}catch(B){pe("WebGLState:",B)}}function Mt(){try{n.texImage3D(...arguments)}catch(B){pe("WebGLState:",B)}}function dt(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function Dt(B,C){u[B]!==C&&(n.pixelStorei(B,C),u[B]=C)}function Lt(B){Y.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function ot(B){at.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),at.copy(B))}function lt(B,C){let F=c.get(C);F===void 0&&(F=new WeakMap,c.set(C,F));let G=F.get(B);G===void 0&&(G=n.getUniformBlockIndex(C,B.name),n.uniformBlockBinding(C,G,G),F.set(B,G))}function Nt(B,C,F){let J=c.get(C).get(B);l[J]!==F&&(n.bindBufferBase(n.UNIFORM_BUFFER,J,F),l[J]=F)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,it={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,E=null,b=null,x=null,S=new Xt(0,0,0),P=0,A=!1,R=null,U=null,N=null,k=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:Ot,bindFramebuffer:ie,getBoundFramebuffer:Vt,drawBuffers:te,useProgram:me,setBlending:Z,setMaterial:ct,setFlipSided:Q,setCullFace:xt,setLineWidth:ft,setPolygonOffset:At,setScissorTest:Pt,activeTexture:Ht,bindTexture:z,unbindTexture:qt,compressedTexImage2D:Qt,compressedTexImage3D:Yt,texImage2D:K,texImage3D:Mt,pixelStorei:Dt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:Nt,texStorage2D:I,texStorage3D:w,texSubImage2D:bt,texSubImage3D:Te,compressedTexSubImage2D:jt,compressedTexSubImage3D:le,scissor:Lt,viewport:ot,reset:Zt}}function zM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Ua("canvas")}function _(I,w,K){let Mt=1,dt=le(I);if((dt.width>K||dt.height>K)&&(Mt=K/Math.max(dt.width,dt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Dt=Math.floor(Mt*dt.width),Lt=Math.floor(Mt*dt.height);f===void 0&&(f=g(Dt,Lt));let ot=w?g(Dt,Lt):f;return ot.width=Dt,ot.height=Lt,ot.getContext("2d").drawImage(I,0,0,Dt,Lt),ue("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Dt+"x"+Lt+")."),ot}else return"data"in I&&ue("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function M(I){return I.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,w,K,Mt,dt,Dt=!1){if(I!==null){if(n[I]!==void 0)return n[I];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Lt;Mt&&(Lt=t.get("EXT_texture_norm16"),Lt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=w;if(w===n.RED&&(K===n.FLOAT&&(ot=n.R32F),K===n.HALF_FLOAT&&(ot=n.R16F),K===n.UNSIGNED_BYTE&&(ot=n.R8),K===n.UNSIGNED_SHORT&&Lt&&(ot=Lt.R16_EXT),K===n.SHORT&&Lt&&(ot=Lt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.R8UI),K===n.UNSIGNED_SHORT&&(ot=n.R16UI),K===n.UNSIGNED_INT&&(ot=n.R32UI),K===n.BYTE&&(ot=n.R8I),K===n.SHORT&&(ot=n.R16I),K===n.INT&&(ot=n.R32I)),w===n.RG&&(K===n.FLOAT&&(ot=n.RG32F),K===n.HALF_FLOAT&&(ot=n.RG16F),K===n.UNSIGNED_BYTE&&(ot=n.RG8),K===n.UNSIGNED_SHORT&&Lt&&(ot=Lt.RG16_EXT),K===n.SHORT&&Lt&&(ot=Lt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RG8UI),K===n.UNSIGNED_SHORT&&(ot=n.RG16UI),K===n.UNSIGNED_INT&&(ot=n.RG32UI),K===n.BYTE&&(ot=n.RG8I),K===n.SHORT&&(ot=n.RG16I),K===n.INT&&(ot=n.RG32I)),w===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),K===n.UNSIGNED_INT&&(ot=n.RGB32UI),K===n.BYTE&&(ot=n.RGB8I),K===n.SHORT&&(ot=n.RGB16I),K===n.INT&&(ot=n.RGB32I)),w===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),K===n.UNSIGNED_INT&&(ot=n.RGBA32UI),K===n.BYTE&&(ot=n.RGBA8I),K===n.SHORT&&(ot=n.RGBA16I),K===n.INT&&(ot=n.RGBA32I)),w===n.RGB&&(K===n.UNSIGNED_SHORT&&Lt&&(ot=Lt.RGB16_EXT),K===n.SHORT&&Lt&&(ot=Lt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),w===n.RGBA){let lt=Dt?Na:Ce.getTransfer(dt);K===n.FLOAT&&(ot=n.RGBA32F),K===n.HALF_FLOAT&&(ot=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ot=lt===Be?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Lt&&(ot=Lt.RGBA16_EXT),K===n.SHORT&&Lt&&(ot=Lt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(I,w){let K;return I?w===null||w===Di||w===fr?K=n.DEPTH24_STENCIL8:w===Un?K=n.DEPTH32F_STENCIL8:w===ra&&(K=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===fr?K=n.DEPTH_COMPONENT24:w===Un?K=n.DEPTH_COMPONENT32F:w===ra&&(K=n.DEPTH_COMPONENT16),K}function S(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);i.get(I).__ref=w,p.add(w),y.register(I,w,w)}function A(I){let w=i.get(I).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function R(I){N(I.target)}function U(I){k(I.target)}function N(I){I.removeEventListener("dispose",R),A(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function k(I){I.removeEventListener("dispose",U),A(I),H(I)}function W(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):N(w))}p.clear(),u.clear()}function O(I){let w=i.get(I);if(w.__webglInit===void 0)return;let K=I.source,Mt=d.get(K);if(Mt){let dt=Mt[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&V(I),Object.keys(Mt).length===0&&d.delete(K)}i.remove(I)}function V(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let K=I.source,Mt=d.get(K);delete Mt[w.__cacheKey],a.memory.textures--}function H(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&N(K),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(w.__webglFramebuffer[dt]))for(let Dt=0;Dt<w.__webglFramebuffer[dt].length;Dt++)n.deleteFramebuffer(w.__webglFramebuffer[dt][Dt]);else n.deleteFramebuffer(w.__webglFramebuffer[dt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[dt])}else{if(Array.isArray(w.__webglFramebuffer))for(let dt=0;dt<w.__webglFramebuffer.length;dt++)n.deleteFramebuffer(w.__webglFramebuffer[dt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let dt=0;dt<w.__webglColorRenderbuffer.length;dt++)w.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[dt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Mt=I.textures;for(let dt=0,Dt=Mt.length;dt<Dt;dt++){let Lt=i.get(Mt[dt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(Mt[dt])}i.remove(I)}let D=0;function q(){D=0}function it(){return D}function pt(I){D=I}function st(){let I=D;return I>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function at(I,w){let K=i.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Mt=I.image;if(Mt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,I,w);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function wt(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Z(K,I,w);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function It(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Z(K,I,w);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function Ct(I,w){let K=i.get(I);if(I.version>0&&K.__version!==I.version){ct(K,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}let Ot={[Gr]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[El]:n.MIRRORED_REPEAT},ie={[on]:n.NEAREST,[Ql]:n.NEAREST_MIPMAP_NEAREST,[wf]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[fp]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},Vt={[mp]:n.NEVER,[Nf]:n.ALWAYS,[gp]:n.LESS,[Lf]:n.LEQUAL,[xp]:n.EQUAL,[Df]:n.GEQUAL,[yp]:n.GREATER,[_p]:n.NOTEQUAL};function te(I,w){let K=w.magFilter,Mt=w.minFilter;if(w.type===Un&&w.format!==Xi&&w.format!==$i&&t.has("OES_texture_float_linear")===!1&&((K!==on||Mt!==on&&Mt!==Ql)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=on,Mt=Mt!==on&&Mt!==pn&&w.mipmaps.length>0?Ql:on),n.texParameteri(I,n.TEXTURE_WRAP_S,Ot[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ot[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ot[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ie[K]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ie[Mt]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==wf&&w.minFilter!==hr||w.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function me(I,w){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",R),P(w));let Mt=w.source,dt=d.get(Mt);dt===void 0&&(dt={},d.set(Mt,dt));let Dt=Y(w);if(Dt!==I.__cacheKey){dt[Dt]===void 0&&(dt[Dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),dt[Dt].usedTimes++;let Lt=dt[I.__cacheKey];Lt!==void 0&&(dt[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&V(w)),I.__cacheKey=Dt,I.__webglTexture=dt[Dt].texture}return K}function ut(I,w,K){return Math.floor(Math.floor(I/K)/w)}function gt(I,w,K,Mt){let Dt=I.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,K,Mt,w.data);else{Dt.sort((Zt,B)=>Zt.start-B.start);let Lt=0;for(let Zt=1;Zt<Dt.length;Zt++){let B=Dt[Lt],C=Dt[Zt],F=B.start+B.count,G=ut(C.start,w.width,4),J=ut(B.start,w.width,4);C.start<=F+1&&G===J&&ut(C.start+C.count-1,w.width,4)===G?B.count=Math.max(B.count,C.start+C.count-B.start):(++Lt,Dt[Lt]=C)}Dt.length=Lt+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Zt=0,B=Dt.length;Zt<B;Zt++){let C=Dt[Zt],F=Math.floor(C.start/4),G=Math.ceil(C.count/4),J=F%w.width,$=Math.floor(F/w.width),nt=G,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,J,$,nt,j,K,Mt,w.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Z(I,w,K){let Mt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Mt=n.TEXTURE_3D);let dt=me(I,w),Dt=w.source;e.bindTexture(Mt,I.__webglTexture,n.TEXTURE0+K);let Lt=i.get(Dt);if(Dt.version!==Lt.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let j=Ce.getPrimaries(Ce.workingColorSpace),Ut=w.colorSpace===ps?null:Ce.getPrimaries(w.colorSpace),Tt=w.colorSpace===ps||j===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let lt=_(w.image,!1,s.maxTextureSize);lt=jt(w,lt);let Nt=r.convert(w.format,w.colorSpace),Zt=r.convert(w.type),B=b(w.internalFormat,Nt,Zt,w.normalized,w.colorSpace,w.isVideoTexture);te(Mt,w);let C,F=w.mipmaps,G=w.isVideoTexture!==!0,J=Lt.__version===void 0||dt===!0,$=Dt.dataReady,nt=S(w,lt);if(w.isDepthTexture)B=x(w.format===$i,w.type),J&&(G?e.texStorage2D(n.TEXTURE_2D,1,B,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Nt,Zt,null));else if(w.isDataTexture)if(F.length>0){G&&J&&e.texStorage2D(n.TEXTURE_2D,nt,B,F[0].width,F[0].height);for(let j=0,Ut=F.length;j<Ut;j++)C=F[j],G?$&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,C.width,C.height,Nt,Zt,C.data):e.texImage2D(n.TEXTURE_2D,j,B,C.width,C.height,0,Nt,Zt,C.data);w.generateMipmaps=!1}else G?(J&&e.texStorage2D(n.TEXTURE_2D,nt,B,lt.width,lt.height),$&&gt(w,lt,Nt,Zt)):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Nt,Zt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,B,F[0].width,F[0].height,lt.depth);for(let j=0,Ut=F.length;j<Ut;j++)if(C=F[j],w.format!==mi)if(Nt!==null)if(G){if($)if(w.layerUpdates.size>0){let Tt=Gf(C.width,C.height,w.format,w.type);for(let St of w.layerUpdates){let re=C.data.subarray(St*Tt/C.data.BYTES_PER_ELEMENT,(St+1)*Tt/C.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,St,C.width,C.height,1,Nt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,C.width,C.height,lt.depth,Nt,C.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,B,C.width,C.height,lt.depth,0,C.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,C.width,C.height,lt.depth,Nt,Zt,C.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,B,C.width,C.height,lt.depth,0,Nt,Zt,C.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{G&&J&&e.texStorage2D(n.TEXTURE_2D,nt,B,F[0].width,F[0].height);for(let j=0,Ut=F.length;j<Ut;j++)C=F[j],w.format!==mi?Nt!==null?G?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,C.width,C.height,Nt,C.data):e.compressedTexImage2D(n.TEXTURE_2D,j,B,C.width,C.height,0,C.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?$&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,C.width,C.height,Nt,Zt,C.data):e.texImage2D(n.TEXTURE_2D,j,B,C.width,C.height,0,Nt,Zt,C.data)}else if(w.isDataArrayTexture)if(G){if(J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,B,lt.width,lt.height,lt.depth),$)if(w.layerUpdates.size>0){let j=Gf(lt.width,lt.height,w.format,w.type);for(let Ut of w.layerUpdates){let Tt=lt.data.subarray(Ut*j/lt.data.BYTES_PER_ELEMENT,(Ut+1)*j/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,lt.width,lt.height,1,Nt,Zt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,lt.width,lt.height,lt.depth,0,Nt,Zt,lt.data);else if(w.isData3DTexture)G?(J&&e.texStorage3D(n.TEXTURE_3D,nt,B,lt.width,lt.height,lt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,B,lt.width,lt.height,lt.depth,0,Nt,Zt,lt.data);else if(w.isFramebufferTexture){if(J)if(G)e.texStorage2D(n.TEXTURE_2D,nt,B,lt.width,lt.height);else{let j=lt.width,Ut=lt.height;for(let Tt=0;Tt<nt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,B,j,Ut,0,Nt,Zt,null),j>>=1,Ut>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==j){j.appendChild(lt),u.add(w),j.onpaint=re=>{let Ae=re.changedElements;for(let Xe of u)Ae.includes(Xe.image)&&(Xe.needsUpdate=!0)},j.requestPaint();return}let Ut;try{Ut=j.getElementImageDefaultSize(lt)}catch(re){if(re.name!=="InvalidStateError")throw re;j.requestPaint();return}let Tt=Math.ceil(Ut.width),St=Math.ceil(Ut.height);if(Tt===0||St===0)return;(J||I.__width!==Tt||I.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Tt,I.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Tt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(F.length>0){if(G&&J){let j=le(F[0]);e.texStorage2D(n.TEXTURE_2D,nt,B,j.width,j.height)}for(let j=0,Ut=F.length;j<Ut;j++)C=F[j],G?$&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Nt,Zt,C):e.texImage2D(n.TEXTURE_2D,j,B,Nt,Zt,C);w.generateMipmaps=!1}else if(G){if(J){let j=le(lt);e.texStorage2D(n.TEXTURE_2D,nt,B,j.width,j.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,B,Nt,Zt,lt);M(w)&&w.mipmapsAutoUpdate===!0&&v(Mt),Lt.__version=Dt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ct(I,w,K){if(w.image.length!==6)return;let Mt=me(I,w),dt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let Dt=i.get(dt);if(dt.version!==Dt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+K);let Lt=Ce.getPrimaries(Ce.workingColorSpace),ot=w.colorSpace===ps?null:Ce.getPrimaries(w.colorSpace),lt=w.colorSpace===ps||Lt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Nt=w.isCompressedTexture||w.image[0].isCompressedTexture,Zt=w.image[0]&&w.image[0].isDataTexture,B=[];for(let St=0;St<6;St++)!Nt&&!Zt?B[St]=_(w.image[St],!0,s.maxCubemapSize):B[St]=Zt?w.image[St].image:w.image[St],B[St]=jt(w,B[St]);let C=B[0],F=r.convert(w.format,w.colorSpace),G=r.convert(w.type),J=b(w.internalFormat,F,G,w.normalized,w.colorSpace),$=w.isVideoTexture!==!0,nt=Dt.__version===void 0||Mt===!0,j=dt.dataReady,Ut=S(w,C);te(n.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(J=x(w.format===$i,w.type),nt)if($)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,J,C.width,C.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,J,C.width,C.height,0,F,G,null)}else if(Nt){$&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,J,C.width,C.height);for(let St=0;St<6;St++){Tt=B[St].mipmaps;for(let re=0;re<Tt.length;re++){let Ae=Tt[re];w.format!==mi?F!==null?$?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,Ae.width,Ae.height,F,Ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,J,Ae.width,Ae.height,0,Ae.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,Ae.width,Ae.height,F,G,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,J,Ae.width,Ae.height,0,F,G,Ae.data)}}}else{if(Tt=w.mipmaps,$&&nt){Tt.length>0&&Ut++;let St=le(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,J,St.width,St.height)}for(let St=0;St<6;St++)if(Zt){$?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,B[St].width,B[St].height,F,G,B[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,J,B[St].width,B[St].height,0,F,G,B[St].data);for(let re=0;re<Tt.length;re++){let Xe=Tt[re].image[St].image;$?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,Xe.width,Xe.height,F,G,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,J,Xe.width,Xe.height,0,F,G,Xe.data)}}else{$?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,F,G,B[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,J,F,G,B[St]);for(let re=0;re<Tt.length;re++){let Ae=Tt[re];$?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,F,G,Ae.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,J,F,G,Ae.image[St])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Dt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Q(I,w,K,Mt,dt,Dt){let Lt=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),lt=b(K.internalFormat,Lt,ot,K.normalized,K.colorSpace),Nt=i.get(w),Zt=i.get(K);if(Zt.__renderTarget=w,!Nt.__hasExternalTextures){let B=Math.max(1,w.width>>Dt),C=Math.max(1,w.height>>Dt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Dt,lt,B,C,w.depth,0,Lt,ot,null):e.texImage2D(dt,Dt,lt,B,C,0,Lt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),bt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,dt,Zt.__webglTexture,0,Yt(w)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,dt,Zt.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(I,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Mt=w.depthTexture,dt=Mt&&Mt.isDepthTexture?Mt.type:null,Dt=x(w.stencilBuffer,dt),Lt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(w),Dt,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(w),Dt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,I)}else{let Mt=w.textures;for(let dt=0;dt<Mt.length;dt++){let Dt=Mt[dt],Lt=r.convert(Dt.format,Dt.colorSpace),ot=r.convert(Dt.type),lt=b(Dt.internalFormat,Lt,ot,Dt.normalized,Dt.colorSpace);bt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(w),lt,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(w),lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(I,w,K){let Mt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(w.depthTexture);dt.__renderTarget=w;let Dt=Mt?w.depthTexture.image[0]:w.depthTexture.image;(!dt.__webglTexture||Dt.width!==w.width||Dt.height!==w.height)&&(Dt.width=w.width,Dt.height=w.height,w.depthTexture.needsUpdate=!0),Mt?Ct(w.depthTexture,0):at(w.depthTexture,0);let Lt=dt.__webglTexture,ot=Yt(w),lt=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Nt=w.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xi)bt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,lt,Lt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,lt,Lt,0);else if(w.depthTexture.format===$i)bt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,lt,Lt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,lt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(I){let w=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Mt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Mt){let dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Mt.removeEventListener("dispose",dt)};Mt.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=Mt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let Mt=0;Mt<6;Mt++)ft(w.__webglFramebuffer[Mt],I,Mt);else I.texture.mipmaps.length>0?ft(w.__webglFramebuffer[0],I,0):ft(w.__webglFramebuffer,I,0);else if(K){w.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Mt]),w.__webglDepthbuffer[Mt]===void 0)w.__webglDepthbuffer[Mt]=n.createRenderbuffer(),xt(w.__webglDepthbuffer[Mt],I,!1);else{let dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=w.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Dt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),xt(w.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(I,w,K){let Mt=i.get(I);w!==void 0&&Q(Mt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&At(I)}function Ht(I){let w=I.texture,K=i.get(I),Mt=i.get(w);I.addEventListener("dispose",U),P(I);let dt=I.textures,Dt=I.isWebGLCubeRenderTarget===!0,Lt=dt.length>1;if(Lt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=w.version,a.memory.textures++),Dt){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let lt=0;lt<w.mipmaps.length;lt++)K.__webglFramebuffer[ot][lt]=n.createFramebuffer()}else K.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)K.__webglFramebuffer[ot]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ot=0,lt=dt.length;ot<lt;ot++){let Nt=i.get(dt[ot]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let lt=dt[ot];K.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let Nt=r.convert(lt.format,lt.colorSpace),Zt=r.convert(lt.type),B=b(lt.internalFormat,Nt,Zt,lt.normalized,lt.colorSpace,I.isXRRenderTarget===!0),C=Yt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,C,B,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),te(n.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)Q(K.__webglFramebuffer[ot][lt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else Q(K.__webglFramebuffer[ot],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ot=0,lt=dt.length;ot<lt;ot++){let Nt=dt[ot],Zt=i.get(Nt),B=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,Zt.__webglTexture),te(B,Nt),Q(K.__webglFramebuffer,I,Nt,n.COLOR_ATTACHMENT0+ot,B,0),M(Nt)&&v(B)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Mt.__webglTexture),te(ot,w),w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)Q(K.__webglFramebuffer[lt],I,w,n.COLOR_ATTACHMENT0,ot,lt);else Q(K.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ot,0);M(w)?v(ot):w.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&At(I)}function z(I){let w=I.textures;for(let K=0,Mt=w.length;K<Mt;K++){let dt=w[K];if(M(dt)&&dt.mipmapsAutoUpdate===!0){let Dt=E(I),Lt=i.get(dt).__webglTexture;e.bindTexture(Dt,Lt),v(Dt),e.unbindTexture()}}}let qt=[];function Qt(I){if(I.samples>0){if(bt(I)===!1){let w=I.textures,K=I.width,Mt=I.height,dt=n.COLOR_BUFFER_BIT,Dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(I),ot=w.length>1;if(ot)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let Zt=i.get(w[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,K,Mt,0,0,K,Mt,dt,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qt.push(Dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let Zt=i.get(w[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Yt(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function jt(I,w){let K=I.colorSpace,Mt=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Da&&K!==ps&&(Ce.getTransfer(K)===Be?(Mt!==mi||dt!==Xn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",K)),w}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=pt,this.setTexture2D=at,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=Ct,this.rebindTextures=Pt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=bt,this.dispose=W}function HM(n,t){function e(i,s=ps){let r,a=Ce.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===Af)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===tc)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===If)return n.RGB;if(i===mi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===ic)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===ac)return n.RGBA_INTEGER;if(i===fo||i===uo||i===po||i===mo)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===uc||i===dc||i===pc||i===mc||i===go||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fc||i===uc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pc)return r.COMPRESSED_R11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xc||i===yc||i===_c||i===Mc||i===vc||i===bc||i===Sc||i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ac)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Lc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Uc||i===xo||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Nn({vertexShader:kM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new jf,g={},_=e.getContextAttributes(),M=null,v=null,E=[],b=[],x=new vt,S=null,P=null,A=new bn;A.viewport=new Pe;let R=new bn;R.viewport=new Pe;let U=[A,R],N=new Kl,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=E[Y];return at===void 0&&(at=new Yr,E[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=E[Y];return at===void 0&&(at=new Yr,E[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=E[Y];return at===void 0&&(at=new Yr,E[Y]=at),at.getHandSpace()};function O(Y){let at=b.indexOf(Y.inputSource);if(at===-1)return;let wt=E[at];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<E.length;Y++){let at=b[Y];at!==null&&(b[Y]=null,E[Y].disconnect(at))}k=null,W=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?$i:Xi,It=_.stencil?fr:Di);let Ot={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ei(f.textureWidth,f.textureHeight,{format:mi,type:Xn,depthTexture:new us(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ei(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let at=0;at<Y.removed.length;at++){let wt=Y.removed[at],It=b.indexOf(wt);It>=0&&(b[It]=null,E[It].disconnect(wt))}for(let at=0;at<Y.added.length;at++){let wt=Y.added[at],It=b.indexOf(wt);if(It===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=b.length){b.push(wt),It=Ot;break}else if(b[Ot]===null){b[Ot]=wt,It=Ot;break}if(It===-1)break}let Ct=E[It];Ct&&Ct.connect(wt)}}function D(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,wt=Y.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=R.near=A.near=at,N.far=R.far=A.far=wt,(k!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,W=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let It=Y.parent,Ct=N.cameras;D(N,It);for(let Ot=0;Ot<Ct.length;Ot++)D(Ct[Ot],It);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,N,It)};function q(Y,at,wt){wt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let it=null;function pt(Y,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let It=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Vt=0;Vt<wt.length;Vt++){let te=wt[Vt],me=null;if(d!==null)me=d.getViewport(te);else{let gt=u.getViewSubImage(f,te);me=gt.viewport,Vt===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let ut=U[Vt];ut===void 0&&(ut=new bn,ut.layers.enable(Vt),ut.viewport=new Pe,U[Vt]=ut),ut.matrix.fromArray(te.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(te.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(me.x,me.y,me.width,me.height),Vt===0&&(N.matrix.copy(ut.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(ut)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Vt=u.getDepthInformation(wt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<wt.length;Vt++){let te=wt[Vt].camera;if(te){let me=g[te];me||(me=new Va,g[te]=me);let ut=u.getCameraImage(te);me.sourceTexture=ut}}}}for(let wt=0;wt<E.length;wt++){let It=b[wt],Ct=E[wt];It!==null&&Ct!==void 0&&Ct.update(It,at,c||a)}it&&it(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let st=new tm;st.setAnimationLoop(pt),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},VM=new Jt,hm=new _e;hm.set(-1,0,0,0,1,0,0,0,1);function WM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,zf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XM(n,t,e,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),v=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],b,P,E);else h(S,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,E){if(f(_,M,v,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let A=x[P],R=y(A,!0);u(A,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,E){let b=_.value,x=M+"_"+v;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let S=E[x],P=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(P=!0);return P}return d(b,E,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let E=M[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,E=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,R=P.length;A<R;A++){let U=P[A],N=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(M[x])||Array.isArray(U.value),W=v;for(let V=0,H=N.length;V<H;V++){let D=N[V],q=y(D,k),it=v%E,pt=it%q.boundary,st=it+pt;v+=pt,st!==0&&E-st<q.storage&&(v+=E-st),V===0&&(W=v),v+=q.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((v-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let b=v%E;return b>0&&(v+=E-b),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function YM(){return Ji===null&&(Ji=new Ii(qM,16,16,zs,Ni),Ji.name="DFG_LUT",Ji.minFilter=pn,Ji.magFilter=pn,Ji.wrapS=Gi,Ji.wrapT=Gi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Vc=class{constructor(t={}){let{canvas:e=vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,m=new Set([ac,rc,sc]),g=new Set([Xn,Di,ra,fr,ec,nc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,U=null,N=null,k=null,W=null;this._outputColorSpace=Ve;let O=0,V=0,H=null,D=-1,q=null,it=new Pe,pt=new Pe,st=null,Y=new Xt(0),at=0,wt=e.width,It=e.height,Ct=1,Ot=null,ie=null,Vt=new Pe(0,0,wt,It),te=new Pe(0,0,wt,It),me=!1,ut=new pi,gt=new Pl,Z=!1,ct=!1,Q=new Jt,xt=new L,ft=new Pe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ht(){return H===null?Ct:1}let z=i;function qt(T,X){return e.getContext(T,X)}let Qt,Yt,bt,Te,jt,le,I,w,K,Mt,dt,Dt,Lt,ot,lt,Nt,Zt,B,C,F,G,J,$;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let X="webgl2";if(z=qt(X,T),z===null)throw qt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(T){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),pe("WebGLRenderer: "+T.message),T}function nt(){Qt=new s_(z),Qt.init(),G=new HM(z,Qt),Yt=new Yy(z,Qt,t,G),bt=new BM(z,Qt),Yt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),N=z.createFramebuffer(),k=z.createFramebuffer(),W=z.createFramebuffer(),Te=new o_(z),jt=new EM,le=new zM(z,Qt,bt,jt,Yt,G,Te),I=new i_(A),w=new a1(z),J=new Xy(z,w),K=new r_(z,w,Te,J),Mt=new c_(z,K,w,J,Te),B=new l_(z,Yt,le),lt=new Zy(jt),dt=new SM(A,I,Qt,Yt,J,lt),Dt=new WM(A,jt),Lt=new TM,ot=new LM(Qt),Zt=new Wy(A,I,bt,Mt,p,l),Nt=new OM(A,Mt,Yt),$=new XM(z,Te,Yt,bt),C=new qy(z,Qt,Te),F=new a_(z,Qt,Te),Te.programs=dt.programs,A.capabilities=Yt,A.extensions=Qt,A.properties=jt,A.renderLists=Lt,A.shadowMap=Nt,A.state=bt,A.info=Te}y!==Xn&&(P=new f_(y,e.width,e.height,o,s,r));let j=new Qf(A,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(T){T===void 0||T===Ct||(Ct=T,this.setSize(wt,It,!1))},this.getSize=function(T){return T.set(wt,It)},this.setSize=function(T,X,rt=!0){if(j.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,It=X,e.width=Math.floor(T*Ct),e.height=Math.floor(X*Ct),rt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(wt*Ct,It*Ct).floor()},this.setDrawingBufferSize=function(T,X,rt){wt=T,It=X,Ct=rt,e.width=Math.floor(T*rt),e.height=Math.floor(X*rt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(y===Xn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,X,rt,tt){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,X,rt,tt),bt.viewport(it.copy(Vt).multiplyScalar(Ht()).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,X,rt,tt){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,X,rt,tt),bt.scissor(pt.copy(te).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){bt.setScissorTest(me=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,rt=!0){let tt=0;if(T){let et=!1;if(H!==null){let Bt=H.texture.format;et=m.has(Bt)}if(et){let Bt=H.texture.type,ee=g.has(Bt),zt=Zt.getClearColor(),Wt=Zt.getClearAlpha(),he=zt.r,ye=zt.g,Re=zt.b;ee?(_[0]=he,_[1]=ye,_[2]=Re,_[3]=Wt,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=he,M[1]=ye,M[2]=Re,M[3]=Wt,z.clearBufferiv(z.COLOR,0,M))}else tt|=z.COLOR_BUFFER_BIT}X&&(tt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Zt.dispose(),Lt.dispose(),ot.dispose(),le.dispose(),jt.dispose(),I.dispose(),Mt.dispose(),K.dispose(),J.dispose(),$.dispose(),dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",$t),j.removeEventListener("sessionend",Ne),en.stop()};function Ut(T){T.preventDefault(),Ff("WebGLRenderer: Context Lost."),R=!0}function Tt(){Ff("WebGLRenderer: Context Restored."),R=!1;let T=Te.autoReset,X=Nt.enabled,rt=Nt.autoUpdate,tt=Nt.needsUpdate,et=Nt.type;nt(),Te.autoReset=T,Nt.enabled=X,Nt.autoUpdate=rt,Nt.needsUpdate=tt,Nt.type=et}function St(T){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let X=T.target;X.removeEventListener("dispose",re),Ae(X)}function Ae(T){Xe(T),jt.remove(T)}function Xe(T){let X=jt.get(T).programs;X!==void 0&&(X.forEach(function(rt){dt.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,rt,tt,et,Bt){X===null&&(X=At);let ee=et.isMesh&&et.matrixWorld.determinantAffine()<0,zt=F0(T,X,rt,tt,et);bt.setMaterial(tt,ee);let Wt=rt.index,he=1;if(tt.wireframe===!0){if(Wt=K.getWireframeAttribute(rt),Wt===void 0)return;he=2}let ye=rt.drawRange,Re=rt.attributes.position,se=ye.start*he,Se=(ye.start+ye.count)*he;Bt!==null&&(se=Math.max(se,Bt.start*he),Se=Math.min(Se,(Bt.start+Bt.count)*he)),Wt!==null?(se=Math.max(se,0),Se=Math.min(Se,Wt.count)):Re!=null&&(se=Math.max(se,0),Se=Math.min(Se,Re.count));let cn=Se-se;if(cn<0||cn===1/0)return;J.setup(et,tt,zt,rt,Wt);let qe,Ge=C;if(Wt!==null&&(qe=w.get(Wt),Ge=F,Ge.setIndex(qe)),et.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*Ht()),Ge.setMode(z.LINES)):Ge.setMode(z.TRIANGLES);else if(et.isLine){let Pn=tt.linewidth;Pn===void 0&&(Pn=1),bt.setLineWidth(Pn*Ht()),et.isLineSegments?Ge.setMode(z.LINES):et.isLineLoop?Ge.setMode(z.LINE_LOOP):Ge.setMode(z.LINE_STRIP)}else et.isPoints?Ge.setMode(z.POINTS):et.isSprite&&Ge.setMode(z.TRIANGLES);if(et.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Pn=et._multiDrawStarts,ne=et._multiDrawCounts,Bn=et._multiDrawCount,Ue=Wt?w.get(Wt).bytesPerElement:1,$s=jt.get(tt).currentProgram.getUniforms();for(let In=0;In<Bn;In++)$s.setValue(z,"_gl_DrawID",In),Ge.render(Pn[In]/Ue,ne[In])}else if(et.isInstancedMesh)Ge.renderInstances(se,cn,et.count);else if(rt.isInstancedBufferGeometry){let Pn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ne=Math.min(rt.instanceCount,Pn);Ge.renderInstances(se,cn,ne)}else Ge.render(se,cn)};function Jn(T,X,rt,tt){U!==null&&T.isNodeMaterial&&U.setObject(tt,T),Z===!0&&lt.setState(T,rt,!1),T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=Gn,T.needsUpdate=!0,wi(T,X,tt),T.side=Os,T.needsUpdate=!0,wi(T,X,tt),T.side=En):wi(T,X,tt)}this.compile=function(T,X,rt=null){rt===null&&(rt=T),U!==null&&U.renderStart(T,X,rt),b=ot.get(rt),b.init(X),S.push(b),rt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),T!==rt&&T.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),ct=this.localClippingEnabled,Z=lt.init(this.clippingPlanes,ct),Z===!0&&lt.setGlobalState(this.clippingPlanes,X),U!==null&&Nt.render(b.state.shadowsArray,rt,X);let tt=new Set;return T.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Bt=et.material;if(Bt)if(Array.isArray(Bt))for(let ee=0;ee<Bt.length;ee++){let zt=Bt[ee];Jn(zt,rt,X,et),tt.add(zt)}else Jn(Bt,rt,X,et),tt.add(Bt)}),b=S.pop(),U!==null&&U.renderEnd(),tt},this.compileAsync=function(T,X,rt=null){let tt=this.compile(T,X,rt);return new Promise(et=>{function Bt(){if(tt.forEach(function(ee){let Wt=jt.get(ee).currentProgram;(Wt===void 0||Wt.isReady())&&tt.delete(ee)}),tt.size===0){et(T);return}setTimeout(Bt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let wr=null;function ht(T){wr&&wr(T)}function $t(){en.stop()}function Ne(){en.start()}let en=new tm;en.setAnimationLoop(ht),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(T){wr=T,j.setAnimationLoop(T),T===null?en.stop():en.start()},j.addEventListener("sessionstart",$t),j.addEventListener("sessionend",Ne),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(T,X);let rt=j.enabled===!0&&j.isPresenting===!0,tt=P!==null&&(H===null||rt)&&P.begin(A,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(X),X=j.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,X,H),b=ot.get(T,S.length),b.init(X),b.state.textureUnits=le.getTextureUnits(),S.push(b),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?gt.setFromArrayCamera(X):ut.setFromProjectionMatrix(Q,di,X.reversedDepth),ct=this.localClippingEnabled,Z=lt.init(this.clippingPlanes,ct),E=Lt.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let ee=A.xr.getDepthSensingMesh();ee!==null&&wn(ee,X,-1/0,A.sortObjects)}wn(T,X,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Ot,ie),Pt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Pt&&Zt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Z===!0&&lt.beginShadows();let et=b.state.shadowsArray;if(Nt.render(et,T,X),Z===!0&&lt.endShadows(),(tt&&P.hasRenderPass())===!1){let ee=E.opaque,zt=E.transmissive;if(b.setupLights(),X.isArrayCamera){let Wt=X.cameras;if(zt.length>0)for(let he=0,ye=Wt.length;he<ye;he++){let Re=Wt[he];Kn(ee,zt,T,Re)}Pt&&Zt.render(T);for(let he=0,ye=Wt.length;he<ye;he++){let Re=Wt[he];ln(E,T,Re,Re.viewport)}}else zt.length>0&&Kn(ee,zt,T,X),Pt&&Zt.render(T),ln(E,T,X)}H!==null&&V===0&&(le.updateMultisampleRenderTarget(H),le.updateRenderTargetMipmap(H)),tt&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,X),J.resetDefaultState(),D=-1,q=null,S.pop(),S.length>0?(b=S[S.length-1],le.setTextureUnits(b.state.textureUnits),Z===!0&&lt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function wn(T,X,rt,tt){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let ee=X.isArrayCamera?gt:ut;if(!T.frustumCulled||T.intersectsFrustum(ee)){tt&&ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let zt=Mt.update(T),Wt=T.material;Wt.visible&&E.push(T,zt,Wt,rt,ft.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let ee=X.isArrayCamera?gt:ut;if(!T.frustumCulled||T.intersectsFrustum(ee)){let zt=Mt.update(T),Wt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ft.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),ft.copy(zt.boundingSphere.center)),ft.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(Wt)){let he=zt.groups;for(let ye=0,Re=he.length;ye<Re;ye++){let se=he[ye],Se=Wt[se.materialIndex];Se&&Se.visible&&E.push(T,zt,Se,rt,ft.z,se,X)}}else Wt.visible&&E.push(T,zt,Wt,rt,ft.z,null,X)}}}let Bt=T.children;for(let ee=0,zt=Bt.length;ee<zt;ee++)wn(Bt[ee],X,rt,tt)}function ln(T,X,rt,tt){let{opaque:et,transmissive:Bt,transparent:ee}=T;b.setupLightsView(rt),Z===!0&&lt.setGlobalState(A.clippingPlanes,rt),tt&&bt.viewport(it.copy(tt)),et.length>0&&Es(et,X,rt),Bt.length>0&&Es(Bt,X,rt),ee.length>0&&Es(ee,X,rt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Kn(T,X,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let se=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new ei(1,1,{generateMipmaps:!0,type:se?Ni:Xn,minFilter:hr,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[tt.id],ee=tt.viewport||it;Bt.setSize(ee.z*A.transmissionResolutionScale,ee.w*A.transmissionResolutionScale);let zt=A.getRenderTarget(),Wt=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(Bt),A.getClearColor(Y),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),Pt&&Zt.render(rt);let ye=A.toneMapping;A.toneMapping=Zi;let Re=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),Z===!0&&lt.setGlobalState(A.clippingPlanes,tt),Es(T,rt,tt),le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Se=0,cn=X.length;Se<cn;Se++){let qe=X[Se],{object:Ge,geometry:Pn,material:ne,group:Bn}=qe;if(ne.side===En&&Ge.layers.test(tt.layers)){let Ue=ne.side;ne.side=Gn,ne.needsUpdate=!0,ws(Ge,rt,tt,Pn,ne,Bn),ne.side=Ue,ne.needsUpdate=!0,se=!0}}se===!0&&(le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt))}A.setRenderTarget(zt,Wt,he),A.setClearColor(Y,at),Re!==void 0&&(tt.viewport=Re),A.toneMapping=ye}function Es(T,X,rt){let tt=X.isScene===!0?X.overrideMaterial:null;for(let et=0,Bt=T.length;et<Bt;et++){let ee=T[et],{object:zt,geometry:Wt,group:he}=ee,ye=ee.material;ye.allowOverride===!0&&tt!==null&&(ye=tt),zt.layers.test(rt.layers)&&ws(zt,X,rt,Wt,ye,he)}}function ws(T,X,rt,tt,et,Bt){U!==null&&et.isNodeMaterial&&U.setObject(T,et),T.onBeforeRender(A,X,rt,tt,et,Bt),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),et.onBeforeRender(A,X,rt,tt,T,Bt),et.transparent===!0&&et.side===En&&et.forceSinglePass===!1?(et.side=Gn,et.needsUpdate=!0,A.renderBufferDirect(rt,X,tt,et,T,Bt),et.side=Os,et.needsUpdate=!0,A.renderBufferDirect(rt,X,tt,et,T,Bt),et.side=En):A.renderBufferDirect(rt,X,tt,et,T,Bt),T.onAfterRender(A,X,rt,tt,et,Bt)}function jn(T){let X=0;for(let rt of T)rt.texture!==null&&X++;return X}function wi(T,X,rt){X.isScene!==!0&&(X=At);let tt=jt.get(T),et=b.state.lights,Bt=b.state.shadowsArray,ee=et.state.version,zt=dt.getParameters(T,et.state,Bt,X,rt,b.state.lightProbeGridArray),Wt=dt.getProgramCacheKey(zt),he=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,tt.fog=X.fog;let ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=I.get(T.envMap||tt.environment,ye),tt.envMapRotation=tt.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,he===void 0&&(T.addEventListener("dispose",re),he=new Map,tt.programs=he,tt.programVariants=new Map);let Re=he.get(Wt);if(Re!==void 0){if(tt.currentProgram===Re&&tt.lightsStateVersion===ee)return $u(T,zt),Re}else zt.uniforms=dt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,rt,zt),T.onBeforeCompile(zt,A),Re=dt.acquireProgram(zt,Wt),he.set(Wt,Re),tt.uniforms=zt.uniforms;let se=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(se.clippingPlanes=lt.uniform),$u(T,zt),tt.needsLights=B0(T),tt.lightsStateVersion=ee,tt.needsLights&&(se.ambientLightColor.value=et.state.ambient,se.sunLights.value=et.state.sun,se.sunLightShadows.value=et.state.sunShadow,se.directionalLights.value=et.state.directional,se.directionalLightShadows.value=et.state.directionalShadow,se.spotLights.value=et.state.spot,se.spotLightShadows.value=et.state.spotShadow,se.rectAreaLights.value=et.state.rectArea,se.ltc_1.value=et.state.rectAreaLTC1,se.ltc_2.value=et.state.rectAreaLTC2,se.pointLights.value=et.state.point,se.pointLightShadows.value=et.state.pointShadow,se.hemisphereLights.value=et.state.hemi,se.sunShadowMatrix.value=et.state.sunShadowMatrix,se.sunShadowCascade.value=et.state.sunShadowCascade,se.directionalShadowMatrix.value=et.state.directionalShadowMatrix,se.spotLightMatrix.value=et.state.spotLightMatrix,se.spotLightMap.value=et.state.spotLightMap,se.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=jn(b.state.lightProbeGridArray),tt.currentProgram=Re,tt.uniformsList=null,Re}function U0(T,X,rt,tt,et){let Bt=jt.get(T),ee=Bt.currentProgram.id+","+tt+","+et,zt=Bt.programVariants.get(ee);return zt===void 0?(zt=wi(T,X,rt),Bt.programVariants.set(ee,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=tt,Bt.toneMapping=et),zt}function Zu(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=aa.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function $u(T,X){let rt=jt.get(T);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function F0(T,X,rt,tt,et){X.isScene!==!0&&(X=At),le.resetTextureUnits();let Bt=X.fog,ee=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?X.environment:null,zt=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ce.workingColorSpace,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,he=I.get(tt.envMap||ee,Wt),ye=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Re=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),se=!!rt.morphAttributes.position,Se=!!rt.morphAttributes.normal,cn=!!rt.morphAttributes.color,qe=Zi;tt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qe=A.toneMapping);let Ge=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Pn=Ge!==void 0?Ge.length:0,ne=jt.get(tt),Bn=b.state.lights;if(Z===!0&&(ct===!0||T!==q)){let Je=T===q&&tt.id===D;lt.setState(tt,T,Je)}let Ue=!1,$s=!1;tt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Bn.state.version||et.isBatchedMesh&&ne.batching===!1||!et.isBatchedMesh&&ne.batching===!0||et.isBatchedMesh&&ne.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&ne.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&ne.instancing===!1||!et.isInstancedMesh&&ne.instancing===!0||et.isSkinnedMesh&&ne.skinning===!1||!et.isSkinnedMesh&&ne.skinning===!0||et.isInstancedMesh&&ne.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ne.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ne.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ne.instancingMorph===!1&&et.morphTexture!==null||ne.envMap!==he||tt.fog===!0&&ne.fog!==Bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==lt.numPlanes||ne.numIntersection!==lt.numIntersection)||ne.vertexAlphas!==ye||ne.vertexTangents!==Re||ne.morphTargets!==se||ne.morphNormals!==Se||ne.morphColors!==cn||ne.morphTargetsCount!==Pn||ne.numLightProbeGrids!==jn(b.state.lightProbeGridArray)?Ue=!0:(ne.outputColorSpace!==zt||ne.toneMapping!==qe)&&($s=!0):(Ue=!0,ne.__version=tt.version);let In=ne.currentProgram;(Ue===!0||$s===!0)&&(In=$s===!0?U0(tt,X,et,zt,qe):wi(tt,X,et),U&&tt.isNodeMaterial&&U.onUpdateProgram(tt,In,ne));let Oo=!1,Ts=!1,Js=!1,Le=In.getUniforms(),vn=ne.uniforms;if(bt.useProgram(In.program)&&(Oo=!0,Ts=!0,Js=!0),tt.id!==D&&(D=tt.id,Ts=!0),Oo||q!==T){bt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Le.setValue(z,"projectionMatrix",T.projectionMatrix),Le.setValue(z,"viewMatrix",T.matrixWorldInverse);let xn=Le.map.cameraPosition;xn!==void 0&&xn.setValue(z,xt.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&Le.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Le.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Ts=!0,Js=!0)}if(ne.needsLights&&(Bn.state.sunShadowMap.length>0&&Le.setValue(z,"sunShadowMap",Bn.state.sunShadowMap,le),Bn.state.directionalShadowMap.length>0&&Le.setValue(z,"directionalShadowMap",Bn.state.directionalShadowMap,le),Bn.state.spotShadowMap.length>0&&Le.setValue(z,"spotShadowMap",Bn.state.spotShadowMap,le),Bn.state.pointShadowMap.length>0&&Le.setValue(z,"pointShadowMap",Bn.state.pointShadowMap,le)),et.isSkinnedMesh){Le.setOptional(z,et,"bindMatrix"),Le.setOptional(z,et,"bindMatrixInverse");let Je=et.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Le.setValue(z,"boneTexture",Je.boneTexture,le))}et.isBatchedMesh&&(Le.setOptional(z,et,"batchingTexture"),Le.setValue(z,"batchingTexture",et._matricesTexture,le),Le.setOptional(z,et,"batchingIdTexture"),Le.setValue(z,"batchingIdTexture",et._indirectTexture,le),Le.setOptional(z,et,"batchingColorTexture"),et._colorsTexture!==null&&Le.setValue(z,"batchingColorTexture",et._colorsTexture,le));let Ti=rt.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&B.update(et,rt,In),(Ts||ne.receiveShadow!==et.receiveShadow)&&(ne.receiveShadow=et.receiveShadow,Le.setValue(z,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&X.environment!==null&&(vn.envMapIntensity.value=X.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=YM()),Ts){if(Le.setValue(z,"toneMappingExposure",A.toneMappingExposure),ne.needsLights&&O0(vn,Js),Bt&&tt.fog===!0&&Dt.refreshFogUniforms(vn,Bt),Dt.refreshMaterialUniforms(vn,tt,Ct,It,b.state.transmissionRenderTarget[T.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Je=v,xn=0;for(let zi of b.state.lightProbeGridArray)zi.texture!==null&&(Je.textures[xn]=zi.texture,Je.min[xn]=zi.boundingBox.min,Je.max[xn]=zi.boundingBox.max,Je.resolution[xn]=zi.resolution,Je.intensity[xn]=zi.intensity,xn++);for(let zi in Je)Je[zi].length=xn;vn.probesSH.value=Je.textures,vn.probesMin.value=Je.min,vn.probesMax.value=Je.max,vn.probesResolution.value=Je.resolution,vn.probesIntensity.value=Je.intensity}aa.upload(z,Zu(ne),vn,le)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(aa.upload(z,Zu(ne),vn,le),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Le.setValue(z,"center",et.center),Le.setValue(z,"modelViewMatrix",et.modelViewMatrix),Le.setValue(z,"normalMatrix",et.normalMatrix),Le.setValue(z,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Je=tt.uniformsGroups;for(let xn=0,zi=Je.length;xn<zi;xn++){let Ku=Je[xn];$.update(Ku,In),$.bind(Ku,In)}}return In}function O0(T,X){T.ambientLightColor.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function B0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,X,rt){let tt=jt.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),jt.get(T.texture).__webglTexture=X,jt.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let rt=jt.get(T);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,rt=0){H=T,O=X,V=rt;let tt=null,et=!1,Bt=!1;if(T){let zt=jt.get(T);if(zt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(z.FRAMEBUFFER,zt.__webglFramebuffer),it.copy(T.viewport),pt.copy(T.scissor),st=T.scissorTest,bt.viewport(it),bt.scissor(pt),bt.setScissorTest(st),D=-1;return}else if(zt.__webglFramebuffer===void 0)le.setupRenderTarget(T);else if(zt.__hasExternalTextures)le.rebindTextures(T,jt.get(T.texture).__webglTexture,jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ye=T.depthTexture;if(zt.__boundDepthTexture!==ye){if(ye!==null&&jt.has(ye)&&(T.width!==ye.image.width||T.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);let he=jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(he[X])?tt=he[X][rt]:tt=he[X],et=!0):T.samples>0&&le.useMultisampledRTT(T)===!1?tt=jt.get(T).__webglMultisampledFramebuffer:Array.isArray(he)?tt=he[rt]:tt=he,it.copy(T.viewport),pt.copy(T.scissor),st=T.scissorTest}else it.copy(Vt).multiplyScalar(Ct).round(),pt.copy(te).multiplyScalar(Ct).round(),st=me;if(rt!==0&&(tt=N),bt.bindFramebuffer(z.FRAMEBUFFER,tt)&&bt.drawBuffers(T,tt),bt.viewport(it),bt.scissor(pt),bt.setScissorTest(st),et){let zt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,zt.__webglTexture,rt)}else if(Bt){let zt=X;for(let Wt=0;Wt<T.textures.length;Wt++){let he=jt.get(T.textures[Wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Wt,he.__webglTexture,rt,zt)}}else if(T!==null&&rt!==0){let zt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,rt)}D=-1};function Ju(T){let X=jt.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Yt.textureFormatReadable(T.format),X.__typeReadable=Yt.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,rt,tt,et,Bt,ee,zt=0){if(!(T&&T.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Wt=Wt[ee]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let he=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);try{let ye=T.textures[zt],Re=ye.format,se=ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Se=Ju(ye);if(Se.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-tt&&rt>=0&&rt<=T.height-et&&z.readPixels(X,rt,tt,et,G.convert(Re),G.convert(se),Bt)}finally{bt.bindFramebuffer(z.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(T,X,rt,tt,et,Bt,ee,zt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Wt=Wt[ee]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(X>=0&&X<=T.width-tt&&rt>=0&&rt<=T.height-et){let he=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let ye=T.textures[zt],Re=ye.format,se=ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Se=Ju(ye);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,cn),z.bufferData(z.PIXEL_PACK_BUFFER,Bt.byteLength,z.STREAM_READ),z.readPixels(X,rt,tt,et,G.convert(Re),G.convert(se),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(z.READ_FRAMEBUFFER,he);let qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sp(z,qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,cn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(cn),z.deleteSync(qe),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,rt=0){let tt=Math.pow(2,-rt),et=Math.floor(T.image.width*tt),Bt=Math.floor(T.image.height*tt),ee=X!==null?X.x:0,zt=X!==null?X.y:0;le.setTexture2D(T,0),bt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,rt,0,0,ee,zt,et,Bt),bt.unbindTexture()},this.copyTextureToTexture=function(T,X,rt=null,tt=null,et=0,Bt=0){let ee,zt,Wt,he,ye,Re,se,Se,cn,qe=T.isCompressedTexture?T.mipmaps[Bt]:T.image;if(rt!==null)ee=rt.max.x-rt.min.x,zt=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,he=rt.min.x,ye=rt.min.y,Re=rt.isBox3?rt.min.z:0;else{let Le=Math.pow(2,-et);ee=Math.floor(T.width*Le),zt=Math.floor(T.height*Le),T.isDataArrayTexture?Wt=qe.depth:T.isData3DTexture?Wt=Math.floor(qe.depth*Le):Wt=1,he=0,ye=0,Re=0}tt!==null?(se=tt.x,Se=tt.y,cn=tt.z):(se=0,Se=0,cn=0);let Ge=G.convert(X.format),Pn=G.convert(X.type),ne;X.isData3DTexture?(le.setTexture3D(X,0),ne=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(le.setTexture2DArray(X,0),ne=z.TEXTURE_2D_ARRAY):(le.setTexture2D(X,0),ne=z.TEXTURE_2D),bt.activeTexture(z.TEXTURE0),bt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),bt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),bt.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Bn=bt.getParameter(z.UNPACK_ROW_LENGTH),Ue=bt.getParameter(z.UNPACK_IMAGE_HEIGHT),$s=bt.getParameter(z.UNPACK_SKIP_PIXELS),In=bt.getParameter(z.UNPACK_SKIP_ROWS),Oo=bt.getParameter(z.UNPACK_SKIP_IMAGES);bt.pixelStorei(z.UNPACK_ROW_LENGTH,qe.width),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qe.height),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,he),bt.pixelStorei(z.UNPACK_SKIP_ROWS,ye),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,Re);let Ts=T.isDataArrayTexture||T.isData3DTexture,Js=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let Le=jt.get(T),vn=jt.get(X),Ti=jt.get(Le.__renderTarget),Je=jt.get(vn.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Ti.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let xn=0;xn<Wt;xn++)Ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,et,Re+xn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(X).__webglTexture,Bt,cn+xn)),z.blitFramebuffer(he,ye,he+ee,ye+zt,se,Se,se+ee,Se+zt,z.DEPTH_BUFFER_BIT,z.NEAREST);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(et!==0||T.isRenderTargetTexture||jt.has(T)){let Le=jt.get(T),vn=jt.get(X);bt.bindFramebuffer(z.READ_FRAMEBUFFER,k),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Ti=0;Ti<Wt;Ti++)Ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.__webglTexture,et,Re+Ti):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,et),Js?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,Bt,cn+Ti):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,Bt),et!==0?z.blitFramebuffer(he,ye,he+ee,ye+zt,se,Se,se+ee,Se+zt,z.COLOR_BUFFER_BIT,z.NEAREST):Js?z.copyTexSubImage3D(ne,Bt,se,Se,cn+Ti,he,ye,ee,zt):z.copyTexSubImage2D(ne,Bt,se,Se,he,ye,ee,zt);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Js?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(ne,Bt,se,Se,cn,ee,zt,Wt,Ge,Pn,qe.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(ne,Bt,se,Se,cn,qe.width,qe.height,Wt,Ge,qe.data):z.texSubImage3D(ne,Bt,se,Se,cn,ee,zt,Wt,Ge,Pn,qe):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Bt,se,Se,ee,zt,Ge,Pn,qe.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Bt,se,Se,qe.width,qe.height,Ge,qe.data):z.texSubImage2D(z.TEXTURE_2D,Bt,se,Se,ee,zt,Ge,Pn,qe);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Bn),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ue),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,$s),bt.pixelStorei(z.UNPACK_SKIP_ROWS,In),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,Oo),Bt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&z.generateMipmap(ne),bt.unbindTexture()},this.initRenderTarget=function(T){jt.get(T).__webglFramebuffer===void 0&&le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?le.setTextureCube(T,0):T.isData3DTexture?le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?le.setTexture2DArray(T,0):le.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){O=0,V=0,H=null,bt.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var He={left:-1100,right:3320,top:-800,bottom:2350},ca={left:-1100,right:2e3,top:-800,bottom:1400},Vn={left:348,right:350,top:680,bottom:590},ZM=38,qc=28,ke=14;var Rn={baucua:{label:"B\u1EA7u cua",x:157,y:161,color:"#9f4a39",capacity:6,botLimit:0},loto:{label:"L\xF4 t\xF4",x:485,y:142,color:"#a95545",capacity:6,botLimit:5},blackjack:{label:"X\xEC d\xE1ch",x:665,y:196,color:"#427865",capacity:3,botLimit:2},tienlen:{label:"Ti\u1EBFn l\xEAn",x:762,y:373,color:"#63548a",capacity:6,botLimit:5,humanLimit:4}},um=["squirrel","duck","rabbit","cat","corgi"],ks=[[74,71],[155,63],[260,65],[354,55],[560,66],[802,70],[836,126],[836,279],[822,476],[724,508],[457,502],[345,508],[104,500],[58,508],[60,265],[71,152]],We={x:226,y:322,rx:101,ry:73},Qe={x:-620,y:420,rx:190,ry:118},$M=[We,Qe],je={x:305,y:156,doorY:218};var dm=1250;var mr={poop:{label:"Ch\u1ECDi c\u1EE9t",icon:"\u{1F4A9}",impact:"\u{1F635}",color:"#925c3b"},flower:{label:"Th\u1EA3 hoa",icon:"\u{1F338}",impact:"\u{1F496}",color:"#eb89a8"},slipper:{label:"Ch\u1ECDi d\xE9p l\xE0o",icon:"\u{1FA74}",impact:"\u{1F4AB}",color:"#f5bb56"}};var tu=(n,t)=>Math.hypot((t.x-n.x)/n.rx,(t.y-n.y)/n.ry),JM=n=>tu(We,n)<=tu(Qe,n)?We:Qe;function eu(n){if(!KM(n)){let s=JM(n),r=s===Qe?.68:.42;return{x:s.x+(n.x-s.x)*r,y:s.y+(n.y-s.y)*r}}let{x:t,y:e}=n,i=Math.hypot(t-Ie.x,e-Ie.y)||1;return n.ride==="boat"?{x:t+(n.facing||1)*78,y:e+34,sea:!0}:iu(n)?e>gn.bottom-60?{x:t,y:e+95,sea:!0}:{x:gn.x+(t<gn.x?-115:115),y:e+12,sea:!0}:i<=Ie.r?{x:Ie.x+(t-Ie.x)/i*(Ie.r+65),y:Ie.y+(e-Ie.y)/i*(Ie.r+65),sea:!0}:{x:t,y:gs(t)+68,sea:!0}}var KM=n=>n.y>1600&&(n.ride==="boat"||!ys(n)&&(iu(n)?n.y>gs(n.x)+20:n.y<gs(n.x)&&gs(n.x)-n.y<95||Math.hypot(n.x-Ie.x,n.y-Ie.y)>Ie.r-60&&Math.hypot(n.x-Ie.x,n.y-Ie.y)<=Ie.r));var jM=(n,t,[e,i],[s,r])=>{let a=s-e,o=r-i,l=Math.min(1,Math.max(0,((n-e)*a+(t-i)*o)/(a*a+o*o)));return Math.sqrt((n-e-a*l)**2+(t-i-o*l)**2)},QM=[[[680,60],[680,-110],[570,-290],[520,-460]],[[570,-290],[900,-390],[1240,-380],[1450,-270]],[[840,350],[1030,330],[1250,190],[1440,-70],[1450,-270]],[[1030,330],[1190,560],[1400,780],[1520,960]],[[590,500],[590,660],[590,1180]],[[590,1180],[240,1195],[-190,1090],[-560,1040]],[[590,1180],[980,1130],[1300,1040],[1520,960]],[[60,348],[-120,350],[-330,240],[-560,20]],[[-330,240],[-370,470],[-480,660],[-560,860],[-560,1040]],[[520,-460],[180,-400],[-220,-210],[-560,20]],[[1520,960],[1760,900],[1930,640],[2080,400],[2250,290]],[[1450,-270],[1700,-230],[1900,60],[2080,240],[2250,290]],[[2250,290],[2420,215],[2720,195],[3e3,215],[3200,330],[3250,500],[3160,610],[3060,610]],[[2250,290],[2300,470],[2330,640],[2520,665],[2480,800],[2480,940],[2680,962],[3e3,950],[3010,760],[3060,610]],[[590,1180],[600,1320],[620,1480],[640,1660]],[[1520,960],[1560,1240],[1450,1480],[1320,1580]],[[-560,1040],[-470,1300],[-300,1500],[0,1590]],[[2330,640],[2150,860],[2050,1150],[2010,1480]]],tv=n=>[0,1].reduce(t=>[t[0],...t.slice(1).flatMap(([e,i],s)=>{let[r,a]=t[s];return[[r*.75+e*.25,a*.75+i*.25],[r*.25+e*.75,a*.25+i*.75]]}),t.at(-1)],n),ev=QM.map(tv),nv=ev.map(n=>({steps:n.slice(1).map((t,e)=>[n[e],t]),left:Math.min(...n.map(([t])=>t)),right:Math.max(...n.map(([t])=>t)),top:Math.min(...n.map(([,t])=>t)),bottom:Math.max(...n.map(([,t])=>t))}));function Hs(n,t,e=1/0){let i=e;for(let{steps:s,left:r,right:a,top:o,bottom:l}of nv)if(!(Math.max(r-n,n-a,o-t,t-l)>=i))for(let[c,h]of s)i=Math.min(i,jM(n,t,c,h));return i}var un=[[170,730],[420,730],[800,730],[170,950],[420,950],[800,950]].map(([n,t])=>({x:n,y:t})),ms={x:1004,y:880,left:920,right:1088,top:655,bottom:1105},nu=(n,t)=>t<9?{x:un[n].x+(t%3-1)*62,y:un[n].y-31+Math.floor(t/3)*62}:{x:ms.x+(t-9.5)*100,y:ms.y+(n-2.5)*76},ji={x:860,y:1230},xs={base:1740,waves:[[28,230],[9,97]]},gs=n=>xs.base+xs.waves.reduce((t,[e,i])=>t+Math.sin(n/i)*e,0),pr=1430,Ie={x:1240,y:2110,r:120},gn={x:640,half:30,top:1640,bottom:1905},iu=({x:n,y:t})=>Math.abs(n-gn.x)<gn.half&&t>gn.top&&t<gn.bottom;function ys(n){return n.y>xs.base-40&&n.y>gs(n.x)&&!iu(n)&&Math.hypot(n.x-Ie.x,n.y-Ie.y)>Ie.r}var yi={coaster:{label:"T\xE0u si\xEAu t\u1ED1c",icon:"\u{1F3A2}",x:2720,y:165,yard:[2340,-250,3100,110]},archery:{label:"B\u1EAFn cung",icon:"\u{1F3AF}",x:2520,y:640,sign:[2340,600],yard:[2400,300,2640,585]},toss:{label:"N\xE9m v\xF2ng",icon:"\u2B55",x:2190,y:545,sign:[2078,500],yard:[2130,440,2250,490]},wheel:{label:"V\xF2ng quay",icon:"\u{1F3A1}",x:3060,y:575,yard:[2970,450,3150,510]},karts:{label:"Xe \u0111i\u1EC7n \u0111\u1EE5ng",icon:"\u{1F697}",x:2505,y:800,yard:[2540,690,2940,910]},race:{label:"\u0110ua xe \u0111\u1EA1p",icon:"\u{1F6B4}",x:2680,y:965}};var pm=Object.values(yi).flatMap(({yard:n})=>n?[n]:[]),Ui={x:2680,y:1200,rx:500,ry:158,half:46};function Gs(n){let t=1+Math.sin(n*3)*.045,e=1+Math.cos(n*4)*.07;return{x:Ui.x+Math.sin(n)*Ui.rx*t,y:Ui.y-Math.cos(n)*Ui.ry*e}}var fm=Array.from({length:160},(n,t)=>({turn:t/160*Math.PI*2,...Gs(t/160*Math.PI*2)}));function su({x:n,y:t}){let e=fm[0],i=1/0;for(let s of fm){let r=Math.hypot(s.x-n,s.y-t);r<i&&(i=r,e=s)}return{turn:e.turn,off:i}}var iv=(n,t)=>Math.hypot((n-Ui.x)/(Ui.rx+90),(t-Ui.y)/(Ui.ry+80))<1,gi={village:{label:"V\u01B0\u1EDDn nh\xE0",icon:"\u{1F3E1}",x:450,y:280,color:"#a5d46a"},farm:{label:"N\xF4ng tr\u1EA1i",icon:"\u{1F33E}",x:480,y:850,color:"#c3d86c"},pine:{label:"R\u1EEBng Th\xF4ng",icon:"\u{1F332}",x:520,y:-470,r:205,color:"#7dbb6d",tree:"pine"},bamboo:{label:"R\u1EEBng Tr\xFAc",icon:"\u{1F38B}",x:1450,y:-270,r:205,color:"#a9d38a",tree:"bamboo"},savanna:{label:"\u0110\u1ED3ng Voi",icon:"\u{1F418}",x:1520,y:960,r:270,color:"#e3cd7c",tree:"acacia"},mushroom:{label:"R\u1EEBng N\u1EA5m",icon:"\u{1F344}",x:-560,y:1040,r:190,color:"#8fc3a0",tree:"shroom"},maple:{label:"R\u1EEBng Phong",icon:"\u{1F341}",x:-560,y:20,r:200,color:"#dfb56c",tree:"maple"},park:{label:"Khu vui ch\u01A1i",icon:"\u{1F3A1}",x:2250,y:290,color:"#b9dd8c",tree:"leafy"},beach:{label:"B\xE3i bi\u1EC3n",icon:"\u{1F3D6}\uFE0F",x:640,y:1560,color:"#f3e0ae",tree:"palm"}};function Vs({x:n,y:t}){return n>-40&&n<940&&t>-40&&t<600?"village":t>pr?"beach":n>2040?"park":n<0?t>700?"mushroom":"maple":n>1e3?t>480?"savanna":"bamboo":t<300?"pine":"farm"}var Mn={label:"Ch\xF2i th\u1EE3 s\u0103n",icon:"\u{1F3F9}",x:790,y:-72,wall:[728,-176,852,-100]};var mm=(n,t,e)=>n>Mn.wall[0]-e&&n<Mn.wall[2]+e&&t>Mn.wall[1]-e&&t<Mn.wall[3]+e;function xi(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Jc=(()=>{let n=xi(77),t=[];for(let i=ca.top+40;i<ca.bottom-20;i+=86)for(let s=ca.left+40;s<ca.right-20;s+=90){let r=Math.round(s+(n()-.5)*52),a=Math.round(i+(n()-.5)*50),o=n(),l=.85+n()*.4,c=n()*6.28,h=Vs({x:r,y:a}),{tree:u}=gi[h];r>-70&&r<970&&a>-70&&a<630||h==="farm"&&(a<1150||o>.4)||o>(h==="savanna"?.42:.8)||Hs(r,a)<52||tu(Qe,{x:r,y:a})<1.3||Math.abs(r-ji.x)<190&&a>ji.y-110||mm(r,a,50)||r>ms.left-20&&r<ms.right+20&&a>ms.top-20&&a<ms.bottom+20||Object.values(gi).some(f=>f.r&&Math.hypot(r-f.x,a-f.y)<f.r+20)||t.push({x:r,y:a,size:l,turn:c,kind:u??"leafy"})}let e=xi(78);for(let i=He.top+40;i<pr-20;i+=88)for(let s=ca.right+20;s<He.right-20;s+=92){let r=Math.round(s+(e()-.5)*50),a=Math.round(i+(e()-.5)*46),o=e(),l=.8+e()*.35,c=e()*6.28,h=a<-330||r>3270||r<2110;o>(h?.7:.3)||Hs(r,a,60)<52||iv(r,a)||a>pr-40||pm.some(([u,f,d,p])=>r>u-46&&r<d+46&&a>f-46&&a<p+70)||t.push({x:r,y:a,size:l,turn:c,kind:"leafy"})}for(let i=He.left+60;i<He.right-60;i+=135){let s=Math.round(i+(e()-.5)*90),r=Math.round(1475+e()*150),a=.85+e()*.35,o=e()*6.28;e()>.72||Hs(s,r,60)<52||Math.abs(s-330)<190||t.push({x:s,y:r,size:a,turn:o,kind:"palm"})}return t})(),$c=80,Zc=new Map,sv=13;for(let n of Jc){let t=Math.floor(n.x/$c)+","+Math.floor(n.y/$c);Zc.has(t)||Zc.set(t,[]),Zc.get(t).push(n)}function rv(n,t){let e=sv+ke,i=Math.floor(n/$c),s=Math.floor(t/$c);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)for(let o of Zc.get(i+r+","+(s+a))??[])if(Math.hypot(n-o.x,t-o.y)<e)return!0;return!1}var Yc=(n,t)=>Math.abs(n-t)<ZM-ke/2;function av(n,t){let e=qc,i=900-qc,s=qc,r=560-qc;return n<e-ke||n>i+ke||t<s-ke||t>r+ke?!1:Math.abs(n-e)<ke?!Yc(t,Vn.left):Math.abs(n-i)<ke?!Yc(t,Vn.right):Math.abs(t-s)<ke?!Yc(n,Vn.top):Math.abs(t-r)<ke?!Yc(n,Vn.bottom):!1}function gm(n,t){if(n<He.left+ke||n>He.right-ke||t<He.top+ke||t>He.bottom-ke||av(n,t))return!1;if(n>ca.right){for(let[e,i,s,r]of pm)if(n>e-ke&&n<s+ke&&t>i-ke&&t<r+ke)return!1}for(let e of $M)if(((n-e.x)/(e.rx+ke))**2+((t-e.y)/(e.ry+ke))**2<1)return!1;return n<0||n>900||t<0||t>560?!rv(n,t)&&!(Math.abs(n-ji.x)<66+ke&&Math.abs(t-ji.y)<46+ke)&&!mm(n,t,ke):Math.abs(n-je.x)<55+ke&&t>je.y-55-ke&&t<je.y+36+ke||ks.some(([e,i])=>Math.hypot(n-e,t-i)<24+ke)?!1:!Object.values(Rn).some(e=>Math.hypot(n-e.x,t-e.y)<43+ke)}var xm={swim:.62,bike:1.8,boat:1.45};var qn={x:174,y:444};var Kc=[null,"#ff8fb3","#6fb7f2","#8fd06a","#ffd25e","#b99af2","#ff9d6b"];var ha={beret:{slot:"hat",label:"M\u0169 d\xE2u",icon:"\u{1F353}",price:6},cone:{slot:"hat",label:"N\xF3n \xFAp n\u1ED3i",icon:"\u{1F963}",price:5},blossom:{slot:"hat",label:"N\xF3n hoa",icon:"\u{1F33C}",price:8},straw:{slot:"hat",label:"M\u0169 r\u01A1m",icon:"\u{1F452}",price:8},propeller:{slot:"hat",label:"M\u0169 chong ch\xF3ng",icon:"\u{1F681}",price:14},duckling:{slot:"hat",label:"V\u1ECBt con ng\u1ED3i \u0111\u1EA7u",icon:"\u{1F425}",price:18},frog:{slot:"hat",label:"M\u0169 \u1EBFch",icon:"\u{1F438}",price:12},crown:{slot:"hat",label:"V\u01B0\u01A1ng mi\u1EC7n",icon:"\u{1F451}",price:40},wizard:{slot:"hat",label:"M\u0169 ph\xF9 th\u1EE7y",icon:"\u{1F9D9}",price:20},party:{slot:"hat",label:"M\u0169 sinh nh\u1EADt",icon:"\u{1F973}",price:9},chef:{slot:"hat",label:"M\u0169 \u0111\u1EA7u b\u1EBFp",icon:"\u{1F468}\u200D\u{1F373}",price:11},toilet:{slot:"hat",label:"C\xE2y ch\xE0 \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1FAA0}",price:13},poopy:{slot:"hat",label:"M\u0169 c\u1EE5c ph\xE2n",icon:"\u{1F4A9}",price:15},plushbear:{slot:"hat",label:"G\u1EA5u b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F9F8}",price:30,prize:"toss"},plushpanda:{slot:"hat",label:"G\u1EA5u tr\xFAc b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F43C}",price:30,prize:"toss"},plushbunny:{slot:"hat",label:"Th\u1ECF b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F430}",price:30,prize:"toss"},plushpig:{slot:"hat",label:"Heo b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F437}",price:30,prize:"toss"},plushkoala:{slot:"hat",label:"Koala b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F428}",price:30,prize:"toss"},plushlion:{slot:"hat",label:"S\u01B0 t\u1EED b\xF4ng \u0111\u1ED9i \u0111\u1EA7u",icon:"\u{1F981}",price:30,prize:"toss"},divehelm:{slot:"hat",label:"M\u0169 l\u1EB7n \u0111\u1ED3ng",icon:"\u{1FA96}",price:45,hint:"L\u1EB7n s\xE2u kh\xF4ng b\u1ECB \xE9p n\u01B0\u1EDBc"},climbhelm:{slot:"hat",label:"M\u0169 leo n\xFAi",icon:"\u26D1\uFE0F",price:18},glowcap:{slot:"hat",label:"M\u0169 n\u1EA5m ph\xE1t s\xE1ng",icon:"\u{1F344}",price:26},ricecooker:{slot:"hat",label:"N\u1ED3i c\u01A1m \u0111i\u1EC7n",icon:"\u{1F35A}",price:17},turban:{slot:"hat",label:"Kh\u0103n \u0111\xF3ng",icon:"\u{1F38E}",price:15},santa:{slot:"hat",label:"M\u0169 \xF4ng gi\xE0 Noel",icon:"\u{1F385}",price:12},headset:{slot:"hat",label:"Tai nghe tai m\xE8o",icon:"\u{1F3A7}",price:21},captain:{slot:"hat",label:"M\u0169 thuy\u1EC1n tr\u01B0\u1EDFng",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:60,prize:"chest"},summitcap:{slot:"hat",label:"M\u0169 chinh ph\u1EE5c \u0111\u1EC9nh",icon:"\u{1F3D4}\uFE0F",price:60,prize:"summit"},explorer:{slot:"hat",label:"M\u0169 nh\xE0 th\xE1m hi\u1EC3m",icon:"\u{1F9ED}",price:60,prize:"notebook"},shades:{slot:"eyes",label:"K\xEDnh \u0111en",icon:"\u{1F576}\uFE0F",price:5},sunny:{slot:"eyes",label:"K\xEDnh r\xE2m",icon:"\u{1F60E}",price:9},googly:{slot:"eyes",label:"K\xEDnh m\u1EAFt \u1EBFch",icon:"\u{1F978}",price:7},lovely:{slot:"eyes",label:"K\xEDnh tr\xE1i tim",icon:"\u{1F60D}",price:10},clown:{slot:"eyes",label:"M\u0169i h\u1EC1",icon:"\u{1F921}",price:8},mustache:{slot:"eyes",label:"Ria m\xE9p qu\xFD \xF4ng",icon:"\u{1F468}",price:9},pirate:{slot:"eyes",label:"B\u1ECBt m\u1EAFt c\u01B0\u1EDBp bi\u1EC3n",icon:"\u{1F3F4}\u200D\u2620\uFE0F",price:11},diver:{slot:"eyes",label:"K\xEDnh l\u1EB7n",icon:"\u{1F93F}",price:12},swim:{slot:"eyes",label:"K\xEDnh b\u01A1i",icon:"\u{1F97D}",price:8},ski:{slot:"eyes",label:"K\xEDnh tr\u01B0\u1EE3t tuy\u1EBFt",icon:"\u{1F3BF}",price:14},starry:{slot:"eyes",label:"K\xEDnh ng\xF4i sao",icon:"\u{1F929}",price:11},heromask:{slot:"eyes",label:"M\u1EB7t n\u1EA1 si\xEAu anh h\xF9ng",icon:"\u{1F3AD}",price:13},vest:{slot:"top",label:"\xC1o \u0111\xE0o",icon:"\u{1F338}",color:"#f0a5ad",price:7},melon:{slot:"top",label:"\xC1o d\u01B0a h\u1EA5u",icon:"\u{1F349}",color:"#88bb71",price:8},sailor:{slot:"top",label:"\xC1o th\u1EE7y th\u1EE7",icon:"\u2693",color:"#fbfbf6",price:10},bee:{slot:"top",label:"\xC1o ong v\xE0ng",icon:"\u{1F41D}",color:"#ffd04a",price:12},bones:{slot:"top",label:"\xC1o b\u1ED9 x\u01B0\u01A1ng",icon:"\u{1F9B4}",color:"#3a3846",price:14},galaxy:{slot:"top",label:"\xC1o d\u1EA3i ng\xE2n h\xE0",icon:"\u{1F30C}",color:"#4b3f8f",price:22},aodai:{slot:"top",label:"\xC1o d\xE0i",icon:"\u{1F3EE}",color:"#e2473f",price:24},puffer:{slot:"top",label:"\xC1o phao b\xE9o",icon:"\u{1F9E5}",color:"#ff8a5c",price:20},wool:{slot:"top",label:"\xC1o len",icon:"\u{1F9F6}",color:"#5f9f86",price:13},super:{slot:"top",label:"\xC1o si\xEAu anh h\xF9ng",icon:"\u{1F9B8}\u200D\u2642\uFE0F",color:"#3f78d8",price:18},raincoat:{slot:"top",label:"\xC1o m\u01B0a",icon:"\u2614",color:"#ffd23e",price:16},hoodie:{slot:"top",label:"\xC1o hoodie",icon:"\u{1F9E2}",color:"#a58be0",price:15},aloha:{slot:"top",label:"\xC1o hoa \u0111i bi\u1EC3n",icon:"\u{1F33A}",color:"#3fb8b0",price:12},tux:{slot:"top",label:"\xC1o vest th\u1EAFt n\u01A1",icon:"\u{1F935}",color:"#3b3a4a",price:25},wetsuit:{slot:"top",label:"\xC1o l\u1EB7n",icon:"\u{1F30A}",color:"#3a4456",price:16},plaid:{slot:"top",label:"\xC1o k\u1EBB ca r\xF4",icon:"\u{1F9D1}\u200D\u{1F33E}",color:"#e2574c",price:11},denim:{slot:"pants",label:"Qu\u1EA7n b\xF2",icon:"\u{1F456}",color:"#688aac",price:5},trunks:{slot:"pants",label:"Qu\u1EA7n b\u01A1i",icon:"\u{1FA73}",color:"#35a9cf",price:7},polka:{slot:"pants",label:"Qu\u1EA7n ch\u1EA5m bi",icon:"\u{1F344}",color:"#db7060",price:6},hearts:{slot:"pants",label:"Qu\u1EA7n \u0111\xF9i tr\xE1i tim",icon:"\u{1F498}",color:"#fff4f2",price:10},leopard:{slot:"pants",label:"Qu\u1EA7n da beo",icon:"\u{1F406}",color:"#e8b45c",price:13},rainbow:{slot:"pants",label:"Qu\u1EA7n c\u1EA7u v\u1ED3ng",icon:"\u{1F308}",color:"#ffffff",price:16},skirt:{slot:"pants",label:"Ch\xE2n v\xE1y x\xF2e",icon:"\u{1F457}",color:"#ff8fb3",price:14},dungarees:{slot:"pants",label:"Qu\u1EA7n y\u1EBFm",icon:"\u{1F468}\u200D\u{1F33E}",color:"#5f8fc4",price:15},mermaid:{slot:"pants",label:"\u0110u\xF4i ti\xEAn c\xE1",icon:"\u{1F9DC}\u200D\u2640\uFE0F",color:"#3fb8c8",price:38},tutu:{slot:"pants",label:"V\xE1y m\xFAa ba l\xEA",icon:"\u{1FA70}",color:"#ffb3d1",price:19},jogger:{slot:"pants",label:"Qu\u1EA7n th\u1EC3 thao",icon:"\u{1F3C3}",color:"#4b5a78",price:9},silk:{slot:"pants",label:"Qu\u1EA7n l\u1EE5a",icon:"\u{1F38B}",color:"#fffaf0",price:10},wetpants:{slot:"pants",label:"Qu\u1EA7n l\u1EB7n",icon:"\u{1F40B}",color:"#3a4456",price:12},snowpants:{slot:"pants",label:"Qu\u1EA7n tuy\u1EBFt",icon:"\u26F7\uFE0F",color:"#5b7fd0",price:14},grip:{slot:"shoes",label:"Gi\xE0y b\xE1m \u0111\xE1",icon:"\u{1F97E}",color:"#ff7a3a",price:20,hint:"Leo v\xE1ch \u0111\u1EE1 m\u1ECFi"},flippers:{slot:"shoes",label:"Ch\xE2n v\u1ECBt",icon:"\u{1F438}",color:"#3f9bdc",price:18,hint:"B\u01A1i v\xE0 l\u1EB7n nhanh h\u01A1n"},beeslip:{slot:"shoes",label:"D\xE9p ong b\xF4ng",icon:"\u{1F41D}",color:"#ffd04a",price:11},glowshoe:{slot:"shoes",label:"Gi\xE0y ph\xE1t s\xE1ng",icon:"\u{1F45F}",color:"#7ff0ff",price:22},boots:{slot:"shoes",label:"\u1EE6ng \u0111i m\u01B0a",icon:"\u{1F462}",color:"#ffce3a",price:9},clogs:{slot:"shoes",label:"Gu\u1ED1c m\u1ED9c",icon:"\u{1FA74}",color:"#c98f5e",price:8},angel:{slot:"back",label:"C\xE1nh thi\xEAn th\u1EA7n",icon:"\u{1FABD}",price:24},butterfly:{slot:"back",label:"C\xE1nh b\u01B0\u1EDBm",icon:"\u{1F98B}",price:22},shell:{slot:"back",label:"Mai r\xF9a",icon:"\u{1F422}",price:15},duckring:{slot:"back",label:"Phao v\u1ECBt",icon:"\u{1F986}",price:16},surf:{slot:"back",label:"V\xE1n l\u01B0\u1EDBt s\xF3ng",icon:"\u{1F3C4}",price:26},hero:{slot:"back",label:"\xC1o cho\xE0ng si\xEAu nh\xE2n",icon:"\u{1F9B8}",price:20},rocket:{slot:"back",label:"Ba l\xF4 t\xEAn l\u1EEDa",icon:"\u{1F680}",price:35},balloons:{slot:"back",label:"Ch\xF9m b\xF3ng bay",icon:"\u{1F388}",price:18},tank:{slot:"back",label:"B\xECnh d\u01B0\u1EE1ng kh\xED",icon:"\u{1F93F}",price:40,hint:"L\u1EB7n \u0111\u01B0\u1EE3c 2 ph\xFAt"},climbbag:{slot:"back",label:"Ba l\xF4 leo n\xFAi",icon:"\u{1F392}",price:21},sharkfin:{slot:"back",label:"V\xE2y c\xE1 m\u1EADp",icon:"\u{1F988}",price:17},guitar:{slot:"back",label:"\u0110\xE0n ghi ta",icon:"\u{1F3B8}",price:23},crab:{slot:"friend",label:"Cua con",icon:"\u{1F980}",price:28},penguin:{slot:"friend",label:"C\xE1nh c\u1EE5t con",icon:"\u{1F427}",price:45},firefly:{slot:"friend",label:"\u0110om \u0111\xF3m",icon:"\u2728",price:34},starfriend:{slot:"friend",label:"Sao bi\u1EC3n con",icon:"\u{1F31F}",price:26},chick:{slot:"friend",label:"G\xE0 con",icon:"\u{1F424}",price:22}};var ru;function ym(n="/models.bin"){return ru??=fetch(n).then(t=>{if(!t.ok)throw new Error("models "+t.status);return t.arrayBuffer()}).then(ov).catch(t=>{throw ru=void 0,t}),ru}function ov(n){let t=new DataView(n).getUint32(4,!0),{unit:e,meshes:i,...s}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),r=Math.ceil((8+t)/4)*4,a={};for(let o of i){let l=new De,c=new Int16Array(n,r+o.p,o.v*3);if(l.setAttribute("position",new ze(Float32Array.from(c,h=>h/e),3)),l.setAttribute("normal",new ze(new Int8Array(n,r+o.n,o.v*3),3,!0)),l.setIndex(new ze(new Uint16Array(n,r+o.x,o.i),1)),o.j!==void 0&&(l.setAttribute("skinIndex",new ze(new Uint8Array(n,r+o.j,o.v*4),4)),l.setAttribute("skinWeight",new ze(new Uint8Array(n,r+o.w,o.v*4),4,!0))),o.c!==void 0){let h=new Uint8Array(n,r+o.c,o.v*3);l.setAttribute("color",new ze(Float32Array.from(h,u=>u<10?u/255/12.92:((u/255+.055)/1.055)**2.4),3))}a[o.name]=l}return{...s,geometry:a}}var gr;function lv(){if(gr)return gr;let n=64,t=new Uint8Array(n*4),e=(i,s,r)=>{let a=Math.min(1,Math.max(0,(r-i)/(s-i)));return a*a*(3-2*a)};for(let i=0;i<n;i++){let s=i/(n-1),r=.5+.27*e(.34,.52,s)+.23*e(.62,.84,s);t.fill(Math.round(r*255),i*4,i*4+4)}return gr=new Ii(t,n,1),gr.minFilter=gr.magFilter=pn,gr.needsUpdate=!0,gr}var Eo=n=>Number(n).toFixed(4),ou=n=>"vec3("+n.map(Eo).join(",")+")",lu=n=>ou(new Xt(n).toArray());function oe({color:n="#ffffff",vertexColors:t=!1,paint:e="",rim:i=.22,sway:s=0,key:r="",...a}={}){let o=new Ds({color:n,vertexColors:t,gradientMap:lv(),...a});return o.onBeforeCompile=l=>{l.uniforms.uTime=Qi,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.x += sin(bend) * lift * ${Eo(s)};
        transformed.z += cos(bend * .8) * lift * ${Eo(s*.6)};`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${e} }`).replace("#include <opaque_fragment>",`
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${Eo(i)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>[e,i,s,r].join("|"),o}var cv=new Xt,jc={},So={};function Qc(n,t){return!Kc[t]||(n.getHSL(So,Ve),So.s<.22||So.l>.93)?n:(cv.set(Kc[t]).getHSL(jc,Ve),n.setHSL(jc.h,Math.min(1,So.s*.35+jc.s*.65),So.l*.6+jc.l*.4,Ve))}var _m=(n,t)=>"#"+Qc(new Xt(n),t).getHexString(),Qi={value:0},au=new WeakMap;function Fi(n){if(!au.has(n)){let t=n.clone();t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,au.set(n,t)}return au.get(n)}var ci={repeated:new rr,boned:new rr};function Mm(n){return`diffuseColor.rgb = ${lu(n.coat)};`+n.paint.map(([t,e,i,s,r])=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${lu(i)}, blob(${r?"p":"m"}, ${ou(t)}, ${ou(e)}, ${Eo(s)}));`).join(`
`)}var de=(n,t)=>`diffuseColor.rgb = mix(diffuseColor.rgb, ${lu(n)}, ${t});`,vm={vest:de("#fff3ee","smoothstep(.03,.022,abs(p.x)) * step(0., p.z)")+"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+de("#fff6f0","smoothstep(.2,.14,length(g))"),melon:"float s = sin(atan(p.x, p.z) * 9.);"+de("#4f8f45","smoothstep(.1,.5,s)")+de("#ff7d7a","smoothstep(.5,.485,p.y)")+de("#fff5e6","smoothstep(.02,.008,abs(p.y-.51))"),denim:de("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))")+de("#4f74a3","smoothstep(.4,.45,p.y) * .5"),polka:"vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;"+de("#fff7e8","smoothstep(.27,.2,length(g))"),sailor:de("#3f6fb5","step(.5, fract(p.y * 9.)) * step(p.y, .74)")+de("#3f6fb5","smoothstep(.76,.78,p.y)")+de("#e84c4c","smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)"),bee:de("#3a3038","smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))"),bones:"float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);"+de("#fbf8ee","max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))")+de("#fbf8ee","smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)"),galaxy:de("#c763c9","smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75")+de("#4fb0ea","smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6")+"vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);"+de("#fff8d8","step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))"),trunks:"vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);"+de("#e9fbff","smoothstep(.12,.07,wave)")+de("#ff9b6b","smoothstep(.41,.42,p.y)"),hearts:"vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;"+de("#f2456e","smoothstep(.27,.22,length(g))"),leopard:"vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));"+de("#6b4226","smoothstep(.36,.31,d)")+de("#c98436","smoothstep(.2,.15,d)"),rainbow:"float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);",aodai:de("#ffd35e","smoothstep(.02,.012,abs(p.y-.84))")+"vec2 q = vec2(atan(p.x, p.z) * 2.6, p.y * 6.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float turn = atan(g.y, g.x);"+de("#ffd98a","smoothstep(.02,-.02,length(g) - .2 - sin(turn * 5.) * .05)")+de("#e2473f","smoothstep(.09,.07,length(g))"),puffer:de("#ffffff","smoothstep(.45,.5,abs(fract(p.y * 7.7) - .5)) * .35"),wool:"float knit = sin(atan(p.x, p.z) * 26. + step(.5, fract(p.y * 14.)) * 3.14) * sin(p.y * 88.);"+de("#ffffff","smoothstep(.1,.9,knit) * .3")+de("#fff6e8","smoothstep(.055,.045,abs(p.y - .7 + abs(fract(atan(p.x, p.z) * 2.5) - .5) * .09))")+de("#fff6e8","smoothstep(.46,.44,p.y)"),super:de("#ffd94a","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .13) * step(0., p.z)")+de("#e8433f","smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .075) * step(0., p.z)")+de("#e8433f","smoothstep(.79,.8,p.y)"),raincoat:de("#fff3a8","smoothstep(.025,.018,abs(p.x)) * step(0., p.z)"),hoodie:de("#ffffff","smoothstep(.46,.45,p.y) * .4"),aloha:"vec2 q = vec2(atan(p.x, p.z) * 2.4, p.y * 6.5); vec2 c = floor(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float petal = length(g) - .24 - cos(atan(g.y, g.x) * 5.) * .09;"+de("#fff6e8","smoothstep(.03,-.03,petal)")+de("#ff8fae","smoothstep(.03,-.03,petal) * step(.5, fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5))")+de("#ffd35e","smoothstep(.1,.07,length(g))"),tux:de("#ffffff","smoothstep(.02,-.02,abs(p.x) - (p.y - .5) * .42) * step(0., p.z)")+de("#33303a","smoothstep(.022,.014,length(vec2(p.x, fract(p.y * 9.) / 9. - .055))) * step(0., p.z)"),wetsuit:de("#5fd0f0","smoothstep(.02,.012,abs(abs(p.x) - .17)) * step(0., p.z)")+de("#5fd0f0","smoothstep(.74,.75,p.y)"),plaid:"float across = atan(p.x, p.z) * 3.2;"+de("#fff3e4","smoothstep(.2,.17,abs(fract(across) - .5)) * .55")+de("#fff3e4","smoothstep(.2,.17,abs(fract(p.y * 6.5) - .5)) * .55")+de("#5b2a2a","smoothstep(.05,.03,abs(fract(across) - .5))")+de("#5b2a2a","smoothstep(.05,.03,abs(fract(p.y * 6.5) - .5))"),dungarees:de("#f2c56b","smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))"),jogger:de("#ffffff","smoothstep(.05,.04,abs(p.z)) * smoothstep(.16,.18,m.x)")+de("#ffffff","smoothstep(.43,.44,p.y) * .6"),silk:de("#ffd98a","smoothstep(.23,.215,p.y)"),wetpants:de("#5fd0f0","smoothstep(.03,.02,abs(p.z)) * smoothstep(.16,.18,m.x)")+de("#ffc93c","smoothstep(.41,.42,p.y)"),snowpants:de("#ffffff","smoothstep(.44,.49,abs(fract(p.y * 8.) - .5)) * .45")+de("#ff9d5c","smoothstep(.02,.01,abs(p.x - .22)) * step(0., p.z)")};var fe=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ce(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),Yn=(n,t,e,i=0,s=0,r=0,a=16)=>new Me(n,t,e,a).translate(i,s,r),bm=(n,t,e,i=0,s=0,r=0,a=20)=>new Me(n,t,e,a,1,!0).translate(i,s,r),_i=(n,t,e=0,i=0,s=0,r=14)=>new we(n,t,r).translate(e,i,s),ua=(n,t,e=0,i=0,s=0,r=20)=>new Kt(n,t,6,r).rotateX(Math.PI/2).translate(e,i,s),tn=(n,t,e,i=0,s=0,r=0)=>new nn(n,t,e).translate(i,s,r),th=(n,t=1,e=0)=>new ce(n,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,t,1).translate(0,e,0),nh=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),sn=n=>[1,-1].flatMap(n),xr=(n,t=.03)=>{let e=new Tn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new ai(e,{depth:t,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:8}).translate(0,0,-t/2)},wo=(n,t=.06)=>xr(Array.from({length:11},(e,i)=>{let s=i/10*Math.PI*2,r=n*(i%2?.46:1);return[Math.sin(s)*r,Math.cos(s)*r]}),t),hv=(n,t=1.32)=>sn(e=>[[new hn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]]),Sm=(n,t=1.3,e=.035)=>[new Kt(.585,e,6,34).rotateX(Math.PI/2).scale(1.06,1.4,1).translate(0,t,.02),n],Em={divehelm:{at:[0,1.36,.03],pieces:()=>[[new Kt(.6,.06,6,22).rotateX(Math.PI/2).translate(0,-.42,0),"#d99a3c"],[new ce(.72,18,7,0,Math.PI*2,0,1.05).translate(0,.02,-.02),"#e8ad4b"],[new ce(.715,14,8,2.75,3.93,.9,1.35).translate(0,.02,-.02),"#d99a3c"],[new Kt(.4,.055,6,22).scale(1.22,.92,1).translate(0,-.08,.55),"#f4c566"],...nh(8,n=>[fe(.035,Math.cos(n)*.49,-.08+Math.sin(n)*.37,.59,1,1,.6,5),"#b57a2c"]),[Yn(.09,.12,.14,0,.75,0,12),"#c98a34"],...sn(n=>[[new Kt(.14,.035,6,16).rotateY(Math.PI/2).translate(n*.7,-.02,0),"#f4c566"]])]},climbhelm:{at:[0,1.62,.01],turn:[-.12,0,0],pieces:()=>[[th(.53,.78),"#ff7a3a"],[ua(.53,.035,0,0,0,28),"#d95a24"],...[-.2,0,.2].map(n=>[new Kt(.42-Math.abs(n)*.3,.028,5,16,2.4).rotateY(Math.PI/2).rotateX(-.37).translate(n,.02,0),"#ffb07a"]),[tn(.2,.13,.1,0,.16,.5),"#5b606e"],[fe(.07,0,.16,.57,1,1,.6,10),"#fff6b8"]]},glowcap:{at:[0,1.7,.02],turn:[-.08,0,.06],glow:!0,pieces:()=>[[Yn(.15,.19,.22,0,.08,0,12),"#fff4dc"],[new ce(.5,18,9,0,Math.PI*2,0,1.65).scale(1,.78,1).translate(0,.17,0),"#2fa9cf"],...[[.2,.5,.2,.08],[-.24,.44,.16,.07],[.02,.42,.4,.075],[.33,.3,.24,.055],[-.1,.54,-.1,.08],[-.36,.3,-.12,.06],[.3,.36,-.2,.06]].map(([n,t,e,i])=>[fe(i,n,t,e,1,.7,1,8),"#e9ffff"])]},ricecooker:{at:[0,1.68,.02],turn:[-.08,0,.05],pieces:()=>[[Yn(.4,.37,.34,0,.16,0,22),"#fff6f0"],[ua(.4,.03,0,.33,0),"#ff9db5"],[th(.39,.45,.33),"#ffd9e2"],[tn(.17,.05,.1,0,.52,0),"#ff7f9d"],[tn(.2,.13,.03,0,.14,.385),"#5b606e"],[fe(.028,-.05,.14,.405,1,1,.5,6),"#ff5d4d"],[fe(.028,.05,.14,.405,1,1,.5,6),"#8fe07a"],...sn(n=>[[tn(.09,.05,.14,n*.42,.2,0),"#ff9db5"]])],moving:[{at:[.18,.52,-.12],pieces:()=>[[fe(.07,0,0,0,1,1,1,7),"#ffffff"],[fe(.05,.05,.1,0,1,1,1,7),"#ffffff"]],move:(n,t)=>{let e=t*.8%1;n.position.y=.5+e*.45,n.scale.setScalar(Math.sin(e*Math.PI)+.01)}}]},turban:{at:[0,1.66,.02],turn:[-.16,0,0],pieces:()=>[0,1,2,3].map(n=>[new Kt(.44-n*.018,.058,6,22).rotateX(Math.PI/2+(n%2?.05:-.05)).translate(0,n*.062,-.01),n%2?"#c93a34":"#e2473f"]).concat([[xr([[-.1,0],[0,.1],[.1,0],[0,-.08]],.04).translate(0,.14,.47),"#ffd35e"]])},santa:{at:[0,1.7,.02],turn:[-.12,0,.06],pieces:()=>[[new Kt(.4,.085,6,22).rotateX(Math.PI/2),"#ffffff"],[_i(.39,.4,0,.2,0,18),"#e8433f"],[_i(.22,.42,0,0,0,14).rotateZ(-.7).translate(.14,.42,0),"#e8433f"],[fe(.1,.34,.47,0),"#ffffff"]]},headset:{at:[0,1.36,0],pieces:()=>[[new Kt(.62,.05,6,22,Math.PI),"#6c5bd0"],...sn(n=>[[new Me(.17,.17,.12,16).rotateZ(Math.PI/2).translate(n*.64,0,0),"#8a7ae8"],[new Kt(.13,.04,6,16).rotateY(Math.PI/2).translate(n*.71,0,0),"#7ff0d8"],[_i(.13,.22,n*.27,.66,0,4),"#8a7ae8"]])]},captain:{at:[0,1.7,.02],turn:[-.12,0,.04],pieces:()=>[[new ce(.56,20,8,0,Math.PI*2,0,1.5).scale(1.12,.55,.92).translate(0,.12,0),"#2f3a5c"],...sn(n=>[[xr([[0,0],[.35,.34,.66,.1],[.4,.06,0,-.02]],.05).scale(n,1,1).translate(0,.1,.42),"#25304e"]]),[new Kt(.5,.035,6,28).rotateX(Math.PI/2).scale(1.08,1,.9).translate(0,.1,0),"#ffd35e"],[fe(.1,0,.26,.45,1,1,.5,9),"#fbf8ee"],...sn(n=>[[fe(.026,n*.04,.27,.5,1,1,.6,6),"#33303a"],[new hn(.02,.24,3,5).rotateZ(n*.9).translate(0,.15,.47),"#fbf8ee"]])]},summitcap:{at:[0,1.66,.02],turn:[-.12,0,0],pieces:()=>[[th(.5,.85),"#f6f8ff"],[new Kt(.48,.09,6,22).rotateX(Math.PI/2),"#cfe0f5"],[fe(.13,0,.48,0),"#cfe0f5"],...sn(n=>[[fe(.14,n*.5,-.2,0,.5,1.3,.9),"#cfe0f5"]]),[_i(.13,.2,0,.2,.46,4).scale(1,1,.4).translate(0,0,.28),"#5b9bd8"],[_i(.06,.08,0,.26,.475,4).scale(1,1,.5).translate(0,0,.25),"#ffffff"]]},explorer:{at:[0,1.68,.02],turn:[-.1,0,.04],pieces:()=>[[Yn(.62,.66,.04,0,0,0,26),"#d8b478"],[th(.42,.8),"#e6c78f"],[ua(.425,.045,0,.05,0),"#8a5a3a"],[fe(.06,0,.36,0,1,.6,1,8),"#c79a5c"],[new Me(.1,.1,.04,14).rotateX(Math.PI/2).translate(0,.12,.43),"#ffd35e"],[tn(.02,.12,.02,0,.12,.46),"#e8433f"]]}},fv=(n,t,e=.05)=>new Me(t,t*.92,e,18).rotateX(Math.PI/2).rotateY(n*.34).translate(n*.24,1.27,.615),wm={swim:()=>[...sn(n=>[[new Kt(.15,.04,6,20).scale(1.15,.85,1).rotateY(n*.34).translate(n*.24,1.28,.61),"#2f7fc4"],[fv(n,.14),"#a9ecff"]]),[tn(.12,.04,.04,0,1.3,.66),"#2f7fc4"],Sm("#2f7fc4",1.32)],ski:()=>[[new ce(.46,20,9,.55,2.05,1.18,.62).scale(1.22,1,1.05).translate(0,1.27,.23),"#ff8f5c"],[new ce(.46,20,9,.66,1.83,1.27,.46).scale(1.24,1,1.09).translate(0,1.27,.23),"#8a6bf0"],[fe(.05,-.2,1.36,.69,1.8,.5,.3,7),"#e8ddff"],Sm("#4b4a5c",1.3,.045)],starry:()=>[...sn(n=>[[wo(.2,.05).rotateY(n*.32).translate(n*.26,1.28,.62),"#ffd23e"],[wo(.12,.03).rotateY(n*.32).translate(n*.27,1.28,.66),"#fff3b0"]]),...hv("#ffb52e"),[tn(.1,.03,.03,0,1.31,.66),"#ffb52e"]],heromask:()=>[...sn(n=>[[new Kt(.17,.07,5,20).scale(1.15,.9,.5).rotateY(n*.36).translate(n*.23,1.28,.6),"#3f5fd0"],[_i(.07,.16,0,0,0,4).scale(1,1,.4).rotateZ(n*-1).translate(n*.5,1.42,.46),"#3f5fd0"]]),[fe(.09,0,1.3,.65,1.1,.8,.4,8),"#3f5fd0"]]},Tm={tank:{at:[0,.68,-.42],pieces:()=>[...sn(n=>[[new hn(.13,.4,5,14).translate(n*.14,0,0),"#ffc93c"],[Yn(.135,.135,.05,n*.14,-.08,0,14),"#4b5a6c"],[Yn(.04,.05,.1,n*.14,.38,0,8),"#8a93a2"]]),[new Kt(.14,.025,6,14,Math.PI).translate(0,.42,0),"#4b5a6c"],...sn(n=>[[new Kt(.34,.022,5,14,1.6).rotateY(Math.PI/2).rotateX(-.2).translate(n*.27,-.02,.3),"#4b5a6c"]])]},climbbag:{at:[0,.68,-.42],pieces:()=>[[fe(.3,0,0,0,1,1.15,.7,14),"#4fa36b"],[fe(.2,0,-.12,-.17,1.1,.8,.6,12),"#66bd80"],[new hn(.09,.42,4,12).rotateZ(Math.PI/2).translate(0,.37,.02),"#ff9d5c"],[new Kt(.14,.035,6,18).rotateY(.6).translate(.24,-.06,-.12),"#ffd35e"],...sn(n=>[[Yn(.012,.012,.12,n*.16,.2,-.12,5),"#ffd35e"]]),[tn(.05,.62,.04,-.32,.06,-.04),"#a97a50"],[xr([[-.18,0],[0,.09,.2,-.03],[0,.03,-.18,0]],.03).translate(-.32,.38,-.04),"#aeb6c6"]]},sharkfin:{at:[0,.7,-.33],pieces:()=>[[xr([[.12,-.3],[-.1,.1,-.34,.28],[-.3,-.05,-.26,-.3],[0,-.36,.12,-.3]],.06).rotateY(Math.PI/2).translate(0,.05,-.06),"#7f97ae"],...[-.12,0,.12].map(n=>[tn(.012,.05,.02,.05,n-.14,-.12),"#5f7488"])]},guitar:{at:[0,.68,-.4],turn:[0,0,.55],pieces:()=>[[fe(.24,0,-.22,0,1,.95,.32,14),"#e08a3c"],[fe(.18,0,.06,0,1,.95,.4,14),"#e08a3c"],[new Me(.075,.075,.02,14).rotateX(Math.PI/2).translate(0,-.08,-.085),"#5b3a26"],[tn(.07,.62,.05,0,.5,-.03),"#8a5a3a"],[tn(.13,.17,.05,0,.87,-.03),"#6b4226"],[tn(.17,.03,.03,0,-.28,-.09),"#5b3a26"],...[-.02,0,.02].map(n=>[tn(.005,1.05,.005,n,.25,-.1),"#fff6e8"])]}},cu={aodai:{bone:"hips",moving:[1,-1].map(n=>({at:[0,.44,n*.29],pieces:()=>[[tn(.44,.36,.02,0,-.17,0),"#e2473f"],[tn(.46,.03,.024,0,-.34,0),"#ffd35e"],[wo(.06,.02).translate(0,-.2,n*.02),"#ffd35e"]],move:(t,e,i)=>{t.rotation.x=n*-(.12+i*.3+Math.sin(e*6)*i*.2)}}))},puffer:{bone:"chest",pieces:()=>[.52,.65,.78].map((n,t)=>[new Kt(.3-t*.012,.085,6,22).rotateX(Math.PI/2).scale(1.08,.9,1).translate(0,n,.02),"@"]).concat([[tn(.03,.36,.03,0,.65,.42),"#fff6e8"]])},raincoat:{bone:"hips",pieces:()=>[[bm(.36,.52,.26,0,.36,.01,20),"@"],...[.32,.45].map(n=>[fe(.03,0,n,.47-(n-.32)*.8,1,1,.5,6),"#ffffff"])]},hoodie:{bone:"chest",pieces:()=>[[new Kt(.3,.1,6,20,Math.PI*1.1).rotateX(Math.PI/2).rotateY(Math.PI*-.05).scale(1.05,.9,1).translate(0,.84,-.06),"@"],[tn(.26,.13,.05,0,.56,.34),"@"],...sn(n=>[[Yn(.012,.012,.16,n*.08,.74,.33,5),"#ffffff"]])]},tux:{bone:"chest",pieces:()=>[...sn(n=>[[_i(.075,.13,0,0,0,4).rotateZ(n*1.571).translate(n*.065,.8,.34),"#e8433f"]]),[fe(.03,0,.8,.36,1,1,1,7),"#c93a34"]]},skirt:{bone:"hips",alone:!0,pieces:()=>[[bm(.33,.56,.27,0,.34,0,24),"@"],[ua(.555,.02,0,.21,0,26),"#fff6e8"],[ua(.335,.03,0,.47,0,20),"#fff6e8"]]},tutu:{bone:"hips",alone:!0,pieces:()=>[0,1,2].map(n=>[new we(.62-n*.05,.13,26,1,!0).translate(0,.37+n*.035,0),n%2?"#ffffff":"@"]).concat(nh(9,n=>[fe(.03,Math.sin(n)*.36,.46,Math.cos(n)*.36,1,1,1,6),"#fff3b0"]))},dungarees:{bone:"chest",pieces:()=>[[new ce(.355,12,6,1.02,1.1,1.05,.8).scale(1,1,1.05).translate(0,.57,.02),"@"],...sn(n=>[[new Kt(.34,.032,5,14,2.5).rotateY(Math.PI/2).translate(n*.17,.55,.02),"@"],[fe(.03,n*.16,.71,.34,1,1,.5,7),"#ffd35e"]]),[tn(.13,.09,.02,0,.56,.395),"#fff3d0"]]},mermaid:{bone:"hips",alone:!0,legless:!0,pieces:()=>[[new ce(.36,18,10).scale(1,.78,.95).translate(0,.3,0),"@"],[new Me(.24,.13,.3,14).rotateX(-1.05).translate(0,.1,.22),"@"],...nh(9,n=>[fe(.06,Math.sin(n)*.335,.4,Math.cos(n)*.32,1,.8,.6,7),"#fff3b0"]),...sn(n=>[[xr([[0,0],[.4,.02,.5,.36],[.22,.34,0,.12]],.035).scale(n,1,1).rotateX(-.5).translate(0,.04,.36),"#7ff0d8"]])]}},fa=n=>sn(t=>n(t).map(([e,i])=>[e,i,t])),hu={grip:()=>fa(n=>[[fe(.165,n*.185,.1,.09,.95,.72,1.28,12),"#ff7a3a"],[tn(.25,.05,.43,n*.185,.02,.1),"#3a3a44"],[Yn(.15,.155,.13,n*.18,.19,.01,12),"#ff9d5c"],...[-.05,.03,.11].map(t=>[tn(.13,.018,.02,n*.185,.215-t*.5,t+.08),"#fff6e8"])]),flippers:()=>fa(n=>[[fe(.155,n*.185,.09,.06,1,.7,1.15,10),"#2f7fc4"],[xr([[-.1,0],[-.22,.2,-.2,.46],[0,.54,.2,.46],[.22,.2,.1,0]],.025).rotateX(Math.PI/2).translate(n*.2,.035,.14),"#4fb0ea"],...[-.07,.07].map(t=>[tn(.022,.03,.36,n*.2+t,.06,.38),"#8fdcff"])]),beeslip:()=>fa(n=>[[fe(.18,n*.185,.1,.1,.98,.7,1.3,12),"#ffd04a"],...[.02,.14].map(t=>[new Kt(.13,.025,5,12,Math.PI).translate(n*.185,.09,t+.06),"#3a3038"]),...[-.05,.05].map(t=>[fe(.022,n*.185+t,.16,.27,1,1,.7,6),"#3a3038"]),...[-.05,.05].map(t=>[Yn(.008,.008,.1,n*.185+t,.25,.22,4),"#3a3038"]),...[-.05,.05].map(t=>[fe(.022,n*.185+t,.3,.22,1,1,1,6),"#ff8f3a"])]),glowshoe:()=>fa(n=>[[fe(.165,n*.185,.11,.09,.95,.7,1.28,12),"#ffffff"],[tn(.26,.055,.44,n*.185,.025,.1),"#7ff0ff"],[new Kt(.12,.02,5,14).rotateX(1.2).translate(n*.185,.19,.04),"#ff7fe0"],[wo(.05,.02).rotateY(n*1.4).translate(n*.335,.11,.08),"#fff06a"]]),boots:()=>fa(n=>[[fe(.17,n*.185,.1,.09,.95,.75,1.28,12),"#ffce3a"],[Yn(.155,.15,.26,n*.175,.22,0,14),"#ffce3a"],[ua(.155,.028,n*.175,.34,0,16),"#ffe58a"],[tn(.24,.035,.42,n*.185,.015,.1),"#e09a24"]]),clogs:()=>fa(n=>[[tn(.25,.05,.44,n*.185,.075,.1),"#c98f5e"],...[-.02,.2].map(t=>[tn(.22,.06,.06,n*.185,.03,t),"#a8713f"]),[new Kt(.13,.032,5,14,Math.PI).scale(1,.75,1).translate(n*.185,.1,.16),"#e8433f"]])},eh=(n,t,e,i=.03)=>sn(s=>[[fe(i,s*n,t,e,1,1,.7,7),"#33303a"],[fe(i*.36,s*n-i*.25,t+i*.4,e+i*.55,1,1,1,5),"#ffffff"]]),To={crab:{gait:"scuttle",pieces:()=>[[fe(.2,0,.17,0,1.25,.72,.9),"#ff6b4a"],[fe(.17,0,.13,.06,1.1,.5,.85,10),"#ff9a7a"],...sn(n=>[[Yn(.02,.02,.1,n*.08,.32,.1,6),"#ff6b4a"],[fe(.05,n*.08,.39,.1),"#ffffff"],[fe(.028,n*.08,.4,.14,1,1,.7,7),"#33303a"],[fe(.085,n*.31,.25,.12,1,1,.7,10),"#ff5236"],[_i(.045,.12,0,0,0,5).rotateZ(n*-.5).translate(n*.34,.35,.12),"#ff5236"],[_i(.035,.1,0,0,0,5).rotateZ(n*.4).translate(n*.27,.34,.12),"#ff5236"],...[-.06,.04].map(t=>[Yn(.018,.012,.16,0,0,0,5).rotateZ(n*1).translate(n*.25,.06,t),"#e2472e"])])]},penguin:{gait:"waddle",pieces:()=>[[fe(.2,0,.26,0,1,1.2,.95),"#3f4a66"],[fe(.16,0,.22,.07,1,1.15,.85),"#ffffff"],[fe(.17,0,.5,.02),"#3f4a66"],...sn(n=>[[fe(.085,n*.06,.51,.1,1,1.1,.7,9),"#ffffff"]]),[_i(.045,.1,0,0,0,7).rotateX(1.571).translate(0,.47,.21),"#ff9d3a"],...sn(n=>[[fe(.07,n*.1,.03,.07,1,.4,1.4,8),"#ff9d3a"],[fe(.09,n*.21,.27,0,.35,1.4,.9,8),"#35405a"],[fe(.035,n*.12,.46,.14,1,.7,.5,7),"#ffb3b8"]]),...eh(.065,.53,.165,.026),[new Kt(.15,.035,6,16).rotateX(1.571).translate(0,.38,.02),"#ff6b7f"]]},firefly:{gait:"fly",high:.85,glow:!0,pieces:()=>[[fe(.1,0,.1,.06),"#4b3f5a"],[fe(.13,0,.06,-.12,1,.95,1.25),"#fff06a"],...eh(.045,.13,.14,.03),...sn(n=>[[fe(.13,n*.15,.19,-.02,1.1,.2,.65,9),"#d8f4ff"],[Yn(.007,.007,.1,n*.04,.22,.1,4),"#4b3f5a"],[fe(.02,n*.045,.28,.11,1,1,1,5),"#fff06a"]])]},starfriend:{gait:"spin",high:.12,pieces:()=>[[wo(.24,.1).translate(0,.24,0),"#ffb03a"],...nh(5,n=>[fe(.022,Math.sin(n)*.14,.24+Math.cos(n)*.14,.07,1,1,.6,5),"#fff0d8"]),...eh(.055,.26,.075,.028),[new Kt(.035,.009,4,8,Math.PI).rotateZ(Math.PI).translate(0,.215,.075),"#8a4a2a"]]},chick:{gait:"hop",pieces:()=>[[fe(.18,0,.17,0,1,.95,1.05),"#ffe068"],[fe(.14,0,.36,.05),"#ffe884"],[_i(.035,.07,0,0,0,6).rotateX(1.571).translate(0,.35,.21),"#ff9b3d"],...eh(.055,.39,.165,.024),...sn(n=>[[fe(.08,n*.17,.19,-.02,.4,.8,1.2,7),"#ffd24a"],[fe(.04,n*.07,.01,.05,1,.4,1.4,6),"#ff9b3d"]]),...[-.03,0,.03].map(n=>[_i(.014,.09,n,.52,.03,4),"#ffd24a"])]}};var ae=(n,t,e,i,s=1,r=1,a=1,o=10)=>new ce(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i),es=(n,t,e,i=0,s=0,r=0,a=14)=>new Me(n,t,e,a).translate(i,s,r),Oi=(n,t,e=0,i=0,s=0,r=14)=>new we(n,t,r).translate(e,i,s),yr=(n,t,e=0,i=0,s=0)=>new Kt(n,t,6,20).rotateX(Math.PI/2).translate(e,i,s),ts=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),fu=(n,t=.03)=>{let e=new Tn;e.moveTo(...n[0]);for(let i of n.slice(1))i.length===2?e.lineTo(...i):e.quadraticCurveTo(...i);return new ai(e,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:7}).translate(0,0,-t/2)},Rm=(n,t,e,i,s=0)=>fu([[0,-.9],[-1.15,-.05,-.95,.52],[-.55,1.02,0,.42],[.55,1.02,.95,.52],[1.15,-.05,0,-.9]],.22).scale(n,n,n).rotateY(s).translate(t,e,i),Ao=(n,t=1.32)=>[1,-1].map(e=>[new hn(.017,.46,3,6).rotateX(Math.PI/2).rotateY(e*-.42).translate(e*.54,t,.34),n]),uu={...Em,beret:{prop:"beret",at:[.03,1.76,.02],turn:[-.06,0,-.12]},cone:{prop:"pothat",at:[0,1.76,.04],turn:[-.08,0,0]},duckling:{prop:"duckling",at:[0,1.79,.04],size:1.15,turn:[-.06,0,0],move:(n,t)=>{n.rotation.z=Math.sin(t*3.1)*.07,n.scale.y=1.15+Math.abs(Math.sin(t*6.2))*.06}},poopy:{prop:"poop",at:[0,1.76,.04],size:1.75,turn:[-.08,0,.06]},toilet:{prop:"plunger",at:[.02,1.74,.03],size:1.5,turn:[-.08,0,.1],move:(n,t)=>{n.rotation.z=.1+Math.sin(t*5)*.05}},frog:{prop:"froghat",at:[0,1.66,.02],size:.95,turn:[-.1,0,0],pieces:()=>[1,-1].flatMap(n=>[[ae(.075,n*.24,.37,.19,1,1,.6),"#ffffff"],[ae(.045,n*.235,.37,.235,1,1,.5,9),"#33303a"]]).concat([[new Kt(.16,.018,6,16,Math.PI).rotateZ(Math.PI).translate(0,.2,.45),"#3f7d2c"]])},crown:{at:[0,1.74,.03],turn:[-.08,0,.08],pieces:()=>[[es(.32,.29,.17,0,.07,0,24),"#ffc93c"],[yr(.3,.035,0,0,0),"#ffe07a"],...ts(6,n=>[Oi(.085,.22,Math.sin(n)*.28,.24,Math.cos(n)*.28,8),"#ffc93c"]),...ts(6,(n,t)=>[ae(.042,Math.sin(n)*.28,.36,Math.cos(n)*.28,1,1,1,8),t%2?"#ff5d7a":"#59c3f0"]),...ts(6,(n,t)=>[ae(.04,Math.sin(n+.52)*.32,.06,Math.cos(n+.52)*.32,1,1,1,8),t%2?"#7be08a":"#ff6b6b"])]},wizard:{at:[0,1.72,.02],turn:[-.12,0,.04],pieces:()=>[[es(.56,.58,.045,0,0,0,28),"#5a4bb0"],[Oi(.36,.5,0,.25,0,20),"#6c5bd0"],[Oi(.2,.38,0,0,0,16).rotateZ(-.35).translate(.07,.6,0),"#7a69e0"],[yr(.34,.04,0,.05,0),"#ffd35e"],...[[.15,.22,.24],[-.18,.3,.16],[.02,.42,.2]].map(([n,t,e])=>[new An(.05).translate(n,t,e),"#ffe27a"]),[ae(.05,.15,.79,0,1,1,1,8),"#ffd35e"]]},party:{at:[0,1.74,.03],turn:[-.08,0,-.14],pieces:()=>[[Oi(.25,.56,0,.26,0,22),"#ff7fa8"],...[.1,.24,.38].map((n,t)=>[yr(.23-t*.062,.024,0,n,0),["#ffe27a","#7fd6f5","#a6e07a"][t]]),...ts(7,(n,t)=>[ae(.055,Math.cos(n)*.05,.57+t%3*.035,Math.sin(n)*.05,1,1,1,7),["#ffe27a","#ffffff","#7fd6f5"][t%3]])]},chef:{at:[0,1.72,.02],turn:[-.1,0,-.05],pieces:()=>[[es(.3,.29,.24,0,.1,0,22),"#ffffff"],...ts(6,n=>[ae(.2,Math.sin(n)*.2,.32,Math.cos(n)*.2),"#fdfbf5"]),[ae(.23,0,.42,0),"#ffffff"],[yr(.297,.02,0,0,0),"#e2ded2"]]},straw:{at:[0,1.7,.02],turn:[-.12,0,.05],pieces:()=>[[es(.66,.7,.035,0,0,0,30),"#f2d58a"],[new Kt(.68,.03,6,34).rotateX(Math.PI/2),"#e3bf6c"],[new ce(.37,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.82,1),"#f7df9c"],[yr(.372,.045,0,.06,0),"#ff6f8f"],[ae(.07,.36,.1,.12,1,1,.7,8),"#ff6f8f"],...ts(5,n=>[ae(.05,.33+Math.cos(n)*.07,.16+Math.sin(n)*.07,.2,1,1,.6,7),"#fff6e8"]),[ae(.04,.34,.16,.23,1,1,.6,7),"#ffd35e"]]},...Object.fromEntries(Object.entries({bear:["#c98f5e","#f0d3a8",.1],panda:["#fbfbf8","#fbfbf8",.1,"#3a3542"],bunny:["#ffe6ee","#ffffff",.3],pig:["#ffb0c3","#ffd3de",.08],koala:["#a9b0bf","#e6e9ef",.13],lion:["#f5bd58","#ffe3a6",.07]}).map(([n,[t,e,i,s=t]])=>["plush"+n,{at:[0,1.74,.04],turn:[-.08,0,.06],move:(r,a)=>{r.rotation.z=.06+Math.sin(a*2.6)*.05},pieces:()=>[...n==="lion"?ts(10,r=>[ae(.1,Math.cos(r)*.22,.5+Math.sin(r)*.2,-.04,1,1,.7,8),"#d9813a"]):[],[ae(.23,0,.16,0,1,.92,.95),t],[ae(.15,0,.15,.12,1,1,.7),e],[ae(.22,0,.5,.02),t],[ae(.1,0,.44,.18,1.15,.8,.8,10),n==="pig"?"#ff8fab":e],[ae(.03,0,.47,.26,1.3,.9,1,7),n==="pig"?"#e8708f":"#33303a"],...[1,-1].flatMap(r=>[[ae(.075,r*.16,.5+i*.5+.14,0,1,n==="bunny"?2.6:n==="koala"?1.3:1,.6,9),s],[ae(n==="panda"?.055:.028,r*.085,.54,.185,1,1,.6,8),"#33303a"],[ae(.012,r*.08,.555,n==="panda"?.222:.206,1,1,1,5),"#ffffff"],[ae(.085,r*.23,.2,.08,1,1,1,9),s],[ae(.09,r*.13,.03,.19,1,.9,1.1,9),s]])]}])),propeller:{at:[0,1.7,.02],turn:[-.1,0,0],pieces:()=>[...ts(6,(n,t)=>[new ce(.4,6,9,n,Math.PI/3,0,Math.PI/2).scale(1,.62,1),["#ff6b5e","#ffd54a","#5fb3f0"][t%3]]),[new Me(.24,.24,.035,18,1,!1,-1.571,3.1416).scale(1,1,1.05).translate(0,.02,.32),"#5fb3f0"],[es(.02,.02,.15,0,.3,0,7),"#8a8794"]],moving:[{at:[0,.38,0],pieces:()=>[[ae(.045,0,0,0,1,1,1,8),"#ff6b5e"],[ae(.17,.17,0,0,1,.1,.32),"#ffd54a"],[ae(.17,-.17,0,0,1,.1,.32),"#7be08a"]],move:(n,t,e)=>{n.rotation.y=t*7+e*0}}]},blossom:{at:[0,1.7,.03],turn:[-.12,0,0],pieces:()=>{let n=[[yr(.36,.035),"#78ad57"]];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,i=Math.sin(e)*.36,s=Math.cos(e)*.36;for(let r=0;r<5;r++){let a=r/5*Math.PI*2;n.push([ae(.05,i+Math.cos(a)*.055*Math.cos(e),.04+Math.sin(a)*.055,s-Math.cos(a)*.055*Math.sin(e),1,1,1,7),t%3?t%3===1?"#fff4da":"#ffb1c7":"#ffd75e"])}n.push([ae(.036,i*1.12,.04,s*1.12,1,1,1,7),t%3?"#f5b93e":"#e58b3a"])}return n}}},ih=(n,t,e,i=.05)=>new Me(t,e,i,18).rotateX(Math.PI/2).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.615),du={...wm,shades:()=>[[ih(1,.165,.145),"#2d2b38"],[ih(-1,.165,.145),"#2d2b38"],...Ao("#2d2b38"),[new hn(.02,.12,3,6).rotateZ(Math.PI/2).translate(0,1.31,.655),"#2d2b38"],...[1,-1].map(n=>[ae(.045,n*.24-.05,1.32,.648,1,.5,.2,8),"#8a86a8"])],sunny:()=>[[ih(1,.18,.15),"#ff8f3a"],[ih(-1,.18,.15),"#ff8f3a"],...[1,-1].map(n=>[new Kt(.17,.028,6,20).scale(1,.88,1).rotateY(n*.34).translate(n*.24,1.27,.63),"#fff6e8"]),...Ao("#fff6e8"),[new hn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.665),"#fff6e8"],...[1,-1].map(n=>[ae(.045,n*.24-.05,1.33,.665,1.3,.6,.3,7),"#ffd9b0"])],googly:()=>[...[1,-1].flatMap(n=>[[new Kt(.15,.034,6,20).rotateY(n*.3).translate(n*.24,1.28,.61),"#6cb84e"],[ae(.14,n*.24,1.28,.56,1,1,.62),"#ffffff"],[ae(.065,n*.2,1.25,.645,1,1,.4),"#33303a"],[ae(.02,n*.2-.02,1.275,.67,1,1,.5,7),"#ffffff"]]),...Ao("#6cb84e"),[new hn(.024,.1,3,6).rotateZ(Math.PI/2).translate(0,1.3,.65),"#6cb84e"]],lovely:()=>[...[1,-1].flatMap(n=>[[Rm(.175,n*.25,1.28,.62,n*.32),"#ff4d7a"],[ae(.035,n*.25-.07,1.34,.665,1,.7,.3,7),"#ffd0dc"]]),...Ao("#ff8fae"),[new hn(.02,.1,3,6).rotateZ(Math.PI/2).translate(0,1.31,.66),"#ff8fae"]],clown:()=>[[ae(.12,0,1.165,.69),"#ff3b3b"],[ae(.03,-.045,1.215,.79,1,.8,.5,7),"#ffd0d0"],...[1,-1].flatMap(n=>ts(5,(t,e)=>[ae(.13,n*(.56+Math.cos(t)*.1),1.44+Math.sin(t)*.13,-.02+e%2*.08),["#ff9d2e","#ffc13d","#ff7f3a"][e%3]]))],mustache:()=>[...[1,-1].flatMap(n=>[[ae(.1,n*.085,1.035,.7,1.2,.62,.5),"#5b3a26"],[ae(.075,n*.2,1.04,.665,1.25,.5,.5).rotateZ(0),"#5b3a26"],[ae(.045,n*.29,1.085,.625,1,.9,.7,9),"#6d472f"],[ae(.03,n*.325,1.13,.6,1,1,.8,8),"#6d472f"]])],pirate:()=>[[new Me(.165,.15,.045,22).rotateX(Math.PI/2).rotateY(.34).translate(.24,1.27,.625),"#2b2a33"],[ae(.05,.245,1.28,.655,1,1,.3,9),"#f3f0e6"],[new Kt(.575,.022,6,40).rotateX(Math.PI/2).rotateZ(-.24).scale(1.08,1,1.02).translate(0,1.42,.02),"#2b2a33"]],diver:()=>[[new Kt(.2,.05,10,30).scale(1.75,.98,1).translate(0,1.27,.61),"#ff9f2e"],[new Me(.19,.19,.03,26).rotateX(Math.PI/2).scale(1.75,.95,1).translate(0,1.27,.6),"#9fe3f7"],[ae(.05,-.2,1.35,.62,1.6,.5,.2,8),"#ffffff"],[es(.04,.04,.75,.52,1.5,.3,9),"#ff9f2e"],[ae(.05,.52,1.88,.3,1,1,1,9),"#ff6b3a"],[new hn(.038,.26,4,8).rotateZ(1.2).translate(.42,1.09,.42),"#ff9f2e"],...Ao("#3b3a46",1.3)]},Am=(n,t,e,i)=>[[fu(t.map(s=>s.map((r,a)=>a%2?r:r*n))),e],...i],pu={...Tm,angel:{at:[0,.74,-.36],moving:[1,-1].map(n=>({at:[n*.06,0,0],pieces:()=>[0,1,2].flatMap(t=>ts(4,(e,i)=>[ae(.1+(3-t)*.018,n*(.12+i*.13),.16+i*.07-t*.13-i*t*.035,-.01*t,1.5,.62,.35,7),t?"#f4f7ff":"#ffffff"])),move:(t,e)=>{t.rotation.y=n*(.35+Math.sin(e*3.4)*.28)}}))},butterfly:{at:[0,.72,-.36],moving:[1,-1].map(n=>({at:[n*.04,0,0],pieces:()=>[...Am(n,[[0,0],[.1,.62,.55,.62],[.86,.5,.62,.12],[.4,-.02,0,0]],"#ff9ad0",[]),...Am(n,[[0,0],[.42,-.02,.52,-.24],[.46,-.52,.22,-.42],[.05,-.3,0,0]],"#8fd3ff",[]),[ae(.1,n*.5,.4,0,1,1,.4,10),"#fff0a6"],[ae(.055,n*.66,.27,0,1,1,.6,8),"#ffffff"],[ae(.07,n*.33,-.22,0,1,1,.5,9),"#fff0a6"]],move:(t,e)=>{t.rotation.y=n*(.2+Math.abs(Math.sin(e*4.2))*.8)}}))},shell:{at:[0,.6,-.34],pieces:()=>[[ae(.42,0,0,0,1,1.08,.58,20),"#5fa24f"],[new Kt(.41,.05,6,20).scale(1,1.08,1).translate(0,0,.03),"#ecd08a"],...[[0,.02,.13],[.21,.17,.09],[-.21,.17,.09],[.21,-.15,.09],[-.21,-.15,.09],[0,.3,.08],[0,-.27,.08]].map(([n,t,e])=>[ae(e,n,t,-.2+(n*n+t*t)*.7,1,1,.4,7),"#86c96f"])]},duckring:{at:[0,.44,.02],pieces:()=>[[new Kt(.5,.15,12,30).rotateX(Math.PI/2),"#ffd54a"],[ae(.2,0,.3,.55),"#ffd54a"],[Oi(.1,.2,0,0,0,10).rotateX(Math.PI/2).scale(1.2,.5,1).translate(0,.27,.8),"#ff8f3a"],...[1,-1].flatMap(n=>[[ae(.035,n*.1,.36,.71,1,1,.7,8),"#33303a"],[ae(.13,n*.58,.1,-.05,.5,.7,1.3,10),"#ffe27a"]]),[Oi(.1,.22,0,0,0,8).rotateX(-1).translate(0,.16,-.62),"#ffe27a"]]},surf:{at:[0,.72,-.42],turn:[0,0,.3],pieces:()=>[[ae(1,0,0,0,.24,.92,.05,22),"#5fc8ea"],[ae(1,0,0,-.012,.075,.85,.05,16),"#fff6e8"],[ae(1,0,-.42,-.012,.19,.12,.05,14),"#ff8f6b"],[Oi(.07,.2,0,0,0,8).scale(.3,1,1).rotateX(-Math.PI/2).translate(0,-.68,-.12),"#ff8f6b"]]},hero:{at:[0,.84,-.27],pieces:()=>[[es(.05,.05,.04,0,0,0,6),"#e8433f"]],moving:[{at:[0,.02,0],pieces:()=>[[fu([[-.27,0],[-.36,-.4,-.5,-.72],[-.25,-.8,0,-.72],[.25,-.8,.5,-.72],[.36,-.4,.27,0],[0,.05,-.27,0]],.025),"#e8433f"],[Rm(.1,0,-.36,-.03),"#ffd94a"]],move:(n,t,e)=>{n.rotation.x=.16+e*.75+Math.sin(t*5)*(.04+e*.1)}}]},rocket:{at:[0,.64,-.42],pieces:()=>[1,-1].flatMap(n=>[[es(.12,.12,.4,n*.15,0,0,16),"#eef1f6"],[Oi(.12,.18,n*.15,.29,0,16),"#ff5d4d"],[es(.07,.1,.09,n*.15,-.24,0,12),"#7d8495"],[yr(.122,.018,n*.15,.08,0),"#5fb3f0"],[ae(.04,n*.15,0,-.11,1,1,.5,8),"#5fb3f0"]]).concat([[new nn(.16,.2,.12),"#aeb6c6"]]),moving:[1,-1].map(n=>({at:[n*.15,-.3,0],pieces:()=>[[Oi(.07,.26,0,-.1,0,10).rotateX(0).scale(1,-1,1).translate(0,-.2,0),"#ffb52e"],[Oi(.04,.15,0,-.06,0,9).scale(1,-1,1).translate(0,-.14,0),"#fff0a0"]],move:(t,e,i)=>{t.scale.set(1,.35+i*.9+Math.sin(e*40+n)*.12,1)}}))},balloons:{at:[0,.8,-.32],moving:[[-.28,1.15,"#ff6b7f",0],[.02,1.42,"#ffd54a",1.3],[.3,1.1,"#6cc3f5",2.6],[.16,.98,"#9be07a",3.6]].map(([n,t,e,i])=>({at:[0,0,0],pieces:()=>[[ae(.19,n,t,-.12,1,1.18,1,14),e],[Oi(.04,.05,n,t-.24,-.12,7),e],[ae(.045,n-.07,t+.09,.02,1,1.3,.5,7),"#ffffff"],[es(.007,.007,Math.hypot(n,t-.25),0,Math.hypot(n,t-.25)/2,0,4).rotateZ(-Math.atan2(n,t-.25)).translate(0,0,-.06),"#ffffff"]],move:(s,r,a)=>{s.rotation.z=Math.sin(r*1.4+i)*.07,s.rotation.x=-a*.3+Math.cos(r*1.1+i)*.05}}))}};var mu=new Map,Mr=(n,t)=>(mu.has(n)||mu.set(n,t()),mu.get(n)),sh=()=>Mr("plain",()=>oe({vertexColors:!0,rim:.2})),uv=()=>Mr("sewn",()=>oe({vertexColors:!0,rim:.2})),dv=()=>Mr("face",()=>new Ye({vertexColors:!0})),_r=new L,gu=new Xt,Cm=new _e;function vu(n,t=!1){let e=0,i=0;for(let{shape:u}of n)e+=u.attributes.position.count,i+=(u.index??u.attributes.position).count;let s={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*3)},r=t&&new Uint8Array(e*4),a=t&&new Uint8Array(e*4),o=new(e>65535?Uint32Array:Uint16Array)(i),l=0,c=0;for(let{shape:u,color:f,dye:d=0,glow:p=1,place:y,bone:m}of n){let{position:g,normal:_,color:M}=u.attributes,v=u.index;y&&Cm.getNormalMatrix(y),f&&Qc(gu.set(f),d).multiplyScalar(p);for(let E=0;E<g.count;E++){let b=l+E;_r.fromBufferAttribute(g,E),y&&_r.applyMatrix4(y),_r.toArray(s.position,b*3),_r.fromBufferAttribute(_,E),y&&_r.applyMatrix3(Cm).normalize(),_r.toArray(s.normal,b*3),f||Qc(gu.fromBufferAttribute(M,E),d).multiplyScalar(p),gu.toArray(s.color,b*3),t&&(r[b*4]=m(_r.fromBufferAttribute(g,E)),a[b*4]=255)}for(let E=0,b=(v??g).count;E<b;E++)o[c++]=l+(v?v.getX(E):E);l+=g.count}let h=new De().setIndex(new ze(o,1));for(let[u,f]of Object.entries(s))h.setAttribute(u,new ze(f,3));return t&&(h.setAttribute("skinIndex",new ze(r,4)),h.setAttribute("skinWeight",new ze(a,4,!0))),h}var xu=new Map;function _s(n,t,{base:e="#ffffff",dye:i=0,glow:s=1}={}){return xu.has(n)||xu.set(n,vu(t().map(([r,a])=>({shape:r,color:a==="@"?e:a,dye:i,glow:s})))),xu.get(n)}var yu=(n,t,e,i,s=1,r=1,a=1,o=14)=>new ce(n,o,Math.ceil(o*.7)).scale(s,r,a).translate(t,e,i);function pv(n){return _s("scarf-"+n.scarf+!!n.bell,()=>{let t=new Kt(.3,.062,9,26).rotateX(Math.PI/2).scale(1,1.05,.92).translate(0,.84,.02);if(n.bell)return[[t.scale(1,.8,1).translate(0,.16,0),n.scarf],[yu(.085,0,.77,.33),"#ffce45"],[yu(.02,0,.745,.41),"#8a5a2b"]];let e=i=>new we(.095,.2,10).scale(1,1,.5).rotateZ(i*.45).translate(i*.075,.7,.33);return[[t,n.scarf],[yu(.07,0,.81,.32),n.scarf],[e(1),n.scarf],[e(-1),n.scarf]]})}var mv={corgi:{rate:13,bounce:.055,roll:.09,leg:.75},cat:{rate:11.5,bounce:.04,roll:.05,leg:.7},rabbit:{rate:9.5,bounce:.2,roll:.02,leg:.55,hop:!0},panda:{rate:10,bounce:.05,roll:.14,leg:.6},duck:{rate:13,bounce:.045,roll:.2,leg:.6},fox:{rate:12,bounce:.055,roll:.05,leg:.8},squirrel:{rate:14.5,bounce:.07,roll:.05,leg:.75}},_u=new Map;function gv(n,{index:t,attributes:e}){if(!_u.has(n)){let i=new De().setIndex(t);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);_u.set(n,i)}return _u.get(n)}var Im=Math.PI*2,Lm=["hips","chest","head","armL","armR","legL","legR","earL","earR","tail1","tail2"],Pm=()=>Object.fromEntries(Lm.map(n=>[n,[0,0,0]])),xv=["hat","eyes","top","pants","shoes","back"],Mi=class{constructor(t,e,{lite:i=!1,seed:s=Math.random()*100}={}){let r=t.pets[e]??t.pets.corgi;this.library=t,this.animal=t.pets[e]?e:"corgi",this.spec=r,this.seed=s,this.root=new xe,this.body=new xe,this.root.add(this.body),this.bones={};let a=[];for(let[o,l]of Object.entries(t.bones)){let c=new Kr,h=t.bones[l.parent];c.position.fromArray(l.at.map((u,f)=>u-(h?.at[f]??0))),(this.bones[l.parent]??this.body).add(c),this.bones[o]=c,a.push(c)}this.root.updateMatrixWorld(!0),this.skeleton=new za(a),this.coat=Mr("coat-"+this.animal,()=>oe({paint:Mm(r),rim:.3})),this.skin=this.wear(this.animal+(i?"-lite":""),this.coat),this.shade(),this.scarf=this.pin("chest",pv(r),sh()),this.faces={};for(let o of t.moods){let l=this.pin("head",t.geometry[this.animal+"-"+o],dv());l.visible=o==="calm",l.castShadow=!1,this.faces[o]=l}this.hand=new xe,this.hand.position.set(.24,-.27,.1),this.bones.armR.add(this.hand),this.heading=0,this.turn=void 0,this.pose=Pm(),this.lift=0,this.squash=1,this.phase=s,this.spring={ear:0,earV:0,tail:0,tailV:0,lastY:0,lastTurn:0},this.outfit={},this.outfitKey="",this.garments={},this.moving=[]}wear(t,e){let i=new Jr(this.library.geometry[t],e);return i.bind(this.skeleton,new Jt),i.frustumCulled=!1,this.body.add(i),i}shade(){let t=this.wear(this.animal+"-lite",this.coat),e=t.geometry=gv(this.animal,t.geometry);t.onBeforeShadow=()=>e.setDrawRange(0,1/0),t.onBeforeRender=()=>e.setDrawRange(0,0),t.castShadow=!0,t.customDepthMaterial=ci.boned,this.shadow=t}pin(t,e,i){let s=new Et(e,i);return s.position.fromArray(this.library.bones[t].at).negate(),s.castShadow=!0,this.bones[t].add(s),s}dress(t={}){let e=t.dye??{},i=[...xv.map(o=>(t[o]??"")+(e[o]??"")),this.animal].join();if(i===this.outfitKey)return;this.outfitKey=i,this.undress();let s=[],r=o=>Object.hasOwn(cu,t[o]??"")?cu[t[o]]:void 0;for(let o of["top","pants"]){let l=t[o],c=ha[l],h=r(o);c&&(h?.alone||(this.garments[o]=this.wear(this.animal+"-"+o,Mr("cloth-"+l+(e[o]??""),()=>oe({color:_m(c.color,e[o]),paint:vm[l],rim:.18})))),h&&this.hang(s,h.bone,"cut-"+l,{at:this.library.bones[h.bone].at,...h,loose:!0},e[o],c.color))}uu[t.hat]&&this.hang(s,"head","hat-"+t.hat,uu[t.hat],e.hat),pu[t.back]&&this.hang(s,"chest","back-"+t.back,pu[t.back]),du[t.eyes]&&s.push({shape:_s("eyes-"+t.eyes,du[t.eyes]),bone:"head"});let a=this.legless=!!r("pants")?.legless;for(let o of[this.bones.legL,this.bones.legR])o.scale.setScalar(a?.01:1);!a&&Object.hasOwn(hu,t.shoes??"")&&s.push({shape:_s("shoes-"+t.shoes,hu[t.shoes]),bone:"legs",dye:e.shoes}),this.scarf.visible=!s.length,s.length&&this.sew([...s,{shape:this.scarf.geometry,bone:"chest"}].sort((o,l)=>!!l.outline-!!o.outline))}undress(){for(let t of Object.values(this.garments))t.removeFromParent();this.trim?.geometry.dispose(),this.trim=void 0,this.garments={},this.moving=[]}sew(t){let e=Object.keys(this.library.bones),i=e.indexOf("legL"),s=e.indexOf("legR"),r=vu(t.map(l=>({...l,bone:l.bone==="legs"?c=>c.x>0?s:i:()=>e.indexOf(l.bone)})),!0),a=this.trim=this.garments.trim=new Jr(r,uv());a.bind(this.skeleton,new Jt),a.frustumCulled=!1;let o=t.filter(l=>l.outline).reduce((l,{shape:c})=>l+(c.index??c.attributes.position).count,0);a.castShadow=o>0,a.onBeforeShadow=()=>r.setDrawRange(0,o),a.onBeforeRender=()=>r.setDrawRange(0,1/0),a.customDepthMaterial=ci.boned,this.body.add(a)}hang(t,e,i,{prop:s,pieces:r,at:a,turn:o=[0,0,0],size:l=1,move:c,moving:h=[],glow:u,loose:f},d=0,p){let y=new L(...a),m=new kn(...o),g=u?1.6:1,_=[...s?[this.library.geometry["prop-"+s]]:[],...r?[_s(i,r,{base:p,glow:g})]:[]];if(!c){let E=f?void 0:new Jt().compose(y,new Fe().setFromEuler(m),new L().setScalar(l));for(let b of _)t.push({shape:b,bone:e,place:E,dye:d,outline:!f});if(!h.length)return}let M=new xe;f||(M.position.copy(y),M.rotation.copy(m),M.scale.setScalar(l)),M.position.sub(new L(...this.library.bones[e].at));let v=(E,b=[0,0,0])=>{let x=new Et(E,sh());return x.position.fromArray(b),x.castShadow=!!c,M.add(x),x};if(c)for(let[E,b]of _.entries())v(d?Mr(i+"-dye"+d+E,()=>vu([{shape:b,dye:d}])):b);h.forEach((E,b)=>{let x=v(_s(i+b+"-dye"+d,E.pieces,{dye:d}),E.at);this.moving.push(S=>E.move(x,S,this.pace))}),c&&this.moving.push(E=>c(M,E,this.pace)),this.bones[e].add(M),this.garments[i]=M}simplify(t){this.simple!==t&&(this.simple=t,this.skin.geometry=this.library.geometry[this.animal+(t?"-lite":"")])}hold(t){this.held!==t&&(this.held&&this.held.removeFromParent(),this.held=t,t&&this.hand.add(t))}mood(t){for(let[e,i]of Object.entries(this.faces))i.visible=e===t}fade(t){if(this.faded!==!t){this.faded=!t;for(let e of this.body.children)if(e.isSkinnedMesh&&e!==this.shadow){let i=e.userData.solid??=e.material;e.material=t?i:Mr(i.uuid+"-faded",()=>{let s=oe({color:"#ffffff"});return s.copy(i),s.onBeforeCompile=i.onBeforeCompile,s.customProgramCacheKey=i.customProgramCacheKey,s.transparent=!0,s.opacity=.5,s})}}}update(t,e,i={}){let r={target:Pm(),lift:0,squash:1,lean:0,spin:0,mood:i.mood,rate:20},a=i.speed??0;this.pace=(this.pace??0)+(a-(this.pace??0))*Math.min(1,t*6);for(let l of this.moving)l(e/1e3+this.seed);let o=mv[this.animal];this.phase=(this.phase+t*o.rate*(.45+.55*a)*(a>.02?1:0))%(Im*8),a>.02?this.walk(r,o,a):this.idle(r,e,i.kind?0:1),i.kind&&yv[i.kind]?.(r,i.time??e,this,i),this.settle(r,t,e)}walk({target:t},e,i){let s=Math.sin(this.phase),r=arguments[0],a=.35+.65*i;if(e.hop||this.legless){let o=Math.max(0,s);r.lift=o*(e.hop?e.bounce:.16)*a,r.squash=1+o*.07-Math.max(0,-s)*.09,t.legL[0]=t.legR[0]=(-s*.6+.1)*a,t.armL[0]=t.armR[0]=-.5-s*.35,t.hips[0]=.1+s*.06}else t.legL[0]=s*e.leg*a,t.legR[0]=-s*e.leg*a,t.armL[0]=-s*.75*a,t.armR[0]=s*.75*a,r.lift=Math.abs(Math.cos(this.phase))*e.bounce*a,r.squash=1+Math.abs(Math.cos(this.phase))*.04-.02,t.hips[2]=s*e.roll*a,t.hips[1]=s*.12*a,t.hips[0]=.09*i;t.head[2]=-t.hips[2]*.8,t.head[0]=-.05+Math.abs(s)*.04,t.tail1[1]=s*.35,r.rate=26}idle(t,e,i){let{target:s}=t,r=e/1e3+this.seed;if(t.squash=1+Math.sin(r*2.3)*.012,s.head[2]=Math.sin(r*.8)*.045,s.head[1]=Math.sin(r*.47)*.16,s.armL[2]=s.armR[2]=0,s.tail1[1]=Math.sin(r*2.1)*.25,s.tail2[2]=Math.sin(r*2.1+1)*.16,!i)return;let a=r%9,o=Math.sin(Math.min(1,Math.max(0,(a-5.4)/2.4))*Math.PI);if(a<5.4||a>7.8)return;let l=Math.min(1,o*2.4),c=Math.sin(r*15);switch(this.animal){case"corgi":s.hips[1]=c*.3*l,s.head[1]=-c*.2*l,t.mood??="happy";break;case"cat":s.armR=[-2.05*l,0,-.75*l],s.head=[.18*l,-.2*l,-.2*l+c*.03],t.mood??="sleepy";break;case"rabbit":s.earR[2]=c*.16*l,s.earL[2]=-Math.abs(c)*.2*l,s.head[0]=-.16*l,s.head[1]=.35*Math.sin(r*2)*l;break;case"panda":s.head[0]=.32*l+Math.sin(r*2.6)*.1,s.hips[2]=Math.sin(r*1.5)*.06,t.mood??="sleepy";break;case"duck":s.armR[2]=(.85+c*.55)*l,s.armL[2]=-s.armR[2],t.lift=Math.abs(c)*.035*l,t.mood??="happy";break;case"fox":s.tail1[1]=1.25*l,s.tail2[1]=.7*l,s.head[1]=.5*l,s.head[2]=.16*l,t.mood??="happy";break;default:s.armR=[-1.75*l+c*.1,0,-.95*l],s.armL=[-1.75*l-c*.1,0,.95*l],s.head[0]=(.1+c*.05)*l;break}}settle(t,e,i){let s=1-Math.exp(-e*t.rate);for(let f of Lm){let d=this.pose[f],p=t.target[f];for(let y=0;y<3;y++)d[y]+=(p[y]-d[y])*s;this.bones[f].rotation.set(...d)}this.lift+=(t.lift-this.lift)*s,this.squash+=(t.squash-this.squash)*s,this.turn??=this.heading;let a=Math.atan2(Math.sin(this.heading-this.turn),Math.cos(this.heading-this.turn))*(1-Math.exp(-e*13));this.turn+=a,this.body.rotation.y=this.turn+t.spin,this.body.position.y=this.lift;let o=1/Math.sqrt(Math.max(.4,this.squash));this.body.scale.set(o,this.squash,o);let l=this.spring,c=Math.min(e,.033);if(c>0){let f=(this.lift-l.lastY)/c;l.lastY=this.lift,l.earV+=(-l.ear*190-l.earV*11-f*26)*c,l.ear+=l.earV*c,l.tailV+=(-l.tail*90-l.tailV*8-a/c*7)*c,l.tail+=l.tailV*c}let h=Math.max(-.5,Math.min(.5,l.ear));this.bones.earL.rotation.x+=h,this.bones.earR.rotation.x+=h,this.bones.earL.rotation.z-=h*.3,this.bones.earR.rotation.z+=h*.3,this.bones.tail1.rotation.y+=Math.max(-.9,Math.min(.9,l.tail)),this.bones.tail1.rotation.x-=h*.6;let u=(i+this.seed*977)%4300;this.mood(t.mood??(u<120||u>260&&u<350?"sleepy":"calm"))}dispose(){this.hold(null),this.undress(),this.root.removeFromParent(),this.skeleton.dispose()}},Mu=n=>{let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)},yv={wave({target:n},t){n.armR=[-.55,0,1.45+Math.sin(t/75)*.4],n.head[2]=-.14,arguments[0].mood??="happy"},sit(n,t){let{target:e}=n;e.legL[0]=e.legR[0]=-1.35,e.legL[2]=-.12,e.legR[2]=.12,e.armL[0]=e.armR[0]=-.7+Math.sin(t/700)*.04,n.lift=-.14},ride(n,t,e,i){let{target:s}=n,r=i.turn??0;s.legL=[-1.05+Math.sin(r)*.42,0,-.06],s.legR=[-1.05-Math.sin(r)*.42,0,.06],s.armL=[-1.32,0,.12],s.armR=[-1.32,0,-.12],s.hips[0]=.16,s.hips[2]=Math.sin(r)*.03,s.head[0]=-.12,n.lift=0,n.rate=30,i.quick&&(n.mood??="happy")},whee(n,t,e,i){let{target:s}=n,r=i.quick?1:0;s.legL[0]=s.legR[0]=-1.35,s.armL=[-.9-r*1.9,0,-.25*r],s.armR=[-.9-r*1.9,0,.25*r],i.driving&&(s.armL=[-1.2,0,.25],s.armR=[-1.2,0,-.25]),s.head[2]=Math.sin(t/90)*.06*r,n.mood??=r?"happy":void 0,n.lift=-.1},aim(n,t,e,i){let{target:s}=n,r=i.pull??.4;s.armL=[-1.55,0,-.1],s.armR=[-1.5,0,-.35-r*.3],s.hips[1]=-.35,s.head[1]=.3,s.legL[2]=-.12,s.legR[2]=.12,n.rate=24},row(n,t,e,i){let{target:s}=n,r=Math.sin(i.stroke);s.armL=[-1.25+r*.45,0,.1],s.armR=[-1.25+r*.45,0,-.1],s.legL=[-1.45,0,-.16],s.legR=[-1.45,0,.16],s.hips[0]=r*.16,s.head[0]=-r*.1,n.rate=18},perch(n,t){let{target:e}=n;e.legL=[-1.3,0,-.3],e.legR=[-1.3,0,.3],e.armL=[-1.35,0,.3],e.armR=[-1.35,0,-.3],e.head[2]=Math.sin(t/420)*.08,n.lift=Math.abs(Math.sin(t/210))*.02,n.mood??="happy"},swim(n,t,e,i){let{target:s}=n,r=t/(i.quick?190:420);s.armL=[-1.5+Math.sin(r)*.7,0,-.7-Math.cos(r)*.4],s.armR=[-1.5+Math.sin(r)*.7,0,.7+Math.cos(r)*.4],s.legL[0]=Math.sin(r*2)*.5,s.legR[0]=-Math.sin(r*2)*.5,s.hips[0]=i.quick?.5:.08,s.head[0]=i.quick?-.5:-.06,n.lift=Math.sin(t/480)*.05,n.rate=14},fish(n,t){let{target:e}=n,i=Math.min(1,t/520),s=i<1?Math.sin(i*Math.PI)*1.3:0;e.armR=[-1.25-s+Math.sin(t/420)*.05,0,-.32],e.armL=[-1.2-s+Math.sin(t/420)*.05,0,.5],e.head[0]=.1,e.hips[0]=-.06-s*.1},dig(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.hips[0]=.5*e,n.target.armL=[-1.5+Math.sin(t/70)*.3,0,.2],n.target.armR=[-1.5-Math.sin(t/70)*.3,0,-.2],n.target.head[0]=-.1*e,n.squash=1-.1*e,n.mood="happy"},pour(n,t){let e=Math.sin(Math.min(1,t/900)*Math.PI);n.target.armR=[-1.5+e*.2,0,.1],n.target.armL[2]=-.3,n.target.hips[0]=.16*e,n.mood="happy"},carry({target:n}){n.armR=[-1.15,0,.1]},haul({target:n}){n.armR[2]=.15,n.hips[2]+=-.07},hug(n,t){let{target:e}=n;e.armR=[-1.45,0,-.35],e.armL=[-1.45,0,.35],e.head[2]=.2,n.mood??="love",n.squash=1+Math.sin(t/170)*.035},bonk(n,t,e,i){let s=i.depth??0;n.target.armR=[-2.75+s*1.7,0,.1],n.target.armL=[-1.1,0,.2],n.target.hips[0]=-.12+s*.3,n.mood??="happy",n.rate=34},bonked(n,t,e,i){let s=i.depth??0;n.squash=1-s*.24,n.target.armL[2]=-.9*s,n.target.armR[2]=.9*s,n.target.head[0]=.3*s,n.mood="dizzy",n.rate=34},toss(n,t){let e=t/420,i=Math.sin(Math.min(1,e)*Math.PI);n.target.armR=[-2.7+Math.min(1,e)*2.1,0,.3],n.target.hips[1]=.35-Math.min(1,e)*.6,n.lift=i*.06,n.rate=30},splat(n,t){let e=Math.max(0,1-t/900);n.target.head[2]=Math.sin(t/55)*.26*e,n.target.armL[2]=-.8*e,n.target.armR[2]=.8*e,n.squash=1-e*.12,n.mood="dizzy",n.rate=30},smitten(n,t){let e=Math.max(0,1-t/1250);n.lift=Math.abs(Math.sin(t/130))*.24*e,n.target.armL=[-.4*e,0,-1.4*e],n.target.armR=[-.4*e,0,1.4*e],n.mood="love"},squat(n,t){let e=Mu(t/180)*(1-Mu((t-1060)/180));n.target.legL=[-1*e,0,-.4*e],n.target.legR=[-1*e,0,.4*e],n.target.hips[0]=.3*e,n.target.armL[0]=n.target.armR[0]=-.9*e,n.target.head[2]=Math.sin(t/38)*.06*e,n.lift=-.13*e,n.squash=1-.1*e,n.mood=t<1e3?"sleepy":"happy"},cheer(n,t,e){let i=Math.abs(Math.sin(t/190));n.lift=i*.42,n.squash=1+i*.08-(i<.2?.12:0),n.target.armL=[-.4,0,-1.4-Math.sin(t/90)*.3],n.target.armR=[-.4,0,1.4+Math.sin(t/90)*.3],n.target.legL[2]=-.25*i,n.target.legR[2]=.25*i,n.spin=Mu(t%2280/900)*Im,n.mood="happy",n.rate=30},hold(n,t){n.target.armL=[-1.25,0,.35],n.target.armR=[-1.25,0,-.35],n.target.head[0]=.12+Math.sin(t/900)*.04},write(n,t){n.target.armL=[-1.1,0,.3],n.target.armR=[-1.2+Math.sin(t/60)*.12,0,-.3+Math.sin(t/80)*.12],n.target.head[0]=.28},deal(n,t){n.target.armL=[-1.2,0,.3],n.target.armR=[-1.3,0,-.2+Math.sin(t/62)*.55],n.rate=30},slam(n,t){let e=Math.min(1,t/650),i=Math.sin(Math.min(1,e/.55)*Math.PI);n.target.armR=[e<.4?-2.9:-1.1,0,-.1],n.lift=i*.3,n.squash=e>.5&&e<.72?.86:1,n.target.hips[0]=e>.4?.22:-.1,n.mood="happy",n.rate=30},draw(n,t){let e=Math.sin(Math.min(1,t/650)*Math.PI);n.target.armR=[-.9-e*.7,0,-.2],n.target.hips[0]=e*.2},shake(n,t){n.target.armL=[-1.7,0,.5],n.target.armR=[-1.7,0,-.5],n.target.armL[0]+=Math.sin(t/48)*.35,n.target.armR[0]+=Math.sin(t/48)*.35,n.target.hips[2]=Math.sin(t/96)*.1,n.mood="happy",n.rate=34},think({target:n},t){n.armR=[-2.05,0,-.7],n.head[2]=.13+Math.sin(t/600)*.04,n.head[0]=.06}};var Ro=class{constructor(t,e){let{pieces:i,gait:s,high:r=0,glow:a}=To[t];Object.assign(this,{id:t,gait:s,high:r,x:void 0,z:0,heading:0,pace:0,phase:Math.random()*6}),this.root=new Et(_s("buddy-"+t,i,{glow:a?1.35:1}),sh()),this.root.castShadow=!r,this.root.rotation.order="YXZ",this.scale=e*1.25,this.root.scale.setScalar(this.scale)}follow(t,e,i,s,r,a=0){let l=r+2.45,c=i+Math.sin(l)*.72,h=s+Math.cos(l)*.72;(this.x===void 0||Math.hypot(c-this.x,h-this.z)>4)&&(this.x=c,this.z=h);let u=Math.hypot(c-this.x,h-this.z),f=u>.06?u*(1-Math.exp(-t*4.2)):0;if(f){let d=Math.atan2(c-this.x,h-this.z);this.x+=(c-this.x)/u*f,this.z+=(h-this.z)/u*f,this.heading+=Math.atan2(Math.sin(d-this.heading),Math.cos(d-this.heading))*(1-Math.exp(-t*9))}else this.heading+=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading))*(1-Math.exp(-t*2));this.pace+=(Math.min(1,f/Math.max(t,.001)/1.6)-this.pace)*Math.min(1,t*8),this.phase+=t*(4+this.pace*12),this.floor=this.floor===void 0?a:this.floor+(a-this.floor)*(1-Math.exp(-t*8)),this.pose(e/1e3)}pose(t){let{root:e,phase:i,pace:s,scale:r}=this,a=Math.sin(i),o=0,l=0,c=0,h=0,u=1;switch(this.gait){case"scuttle":l=Math.PI/2*Math.min(1,s*1.6),c=a*.1*s,o=Math.abs(a)*.03*s,u=1+Math.sin(t*3)*.03;break;case"waddle":c=a*.2*s+Math.sin(t*1.4)*.03,o=Math.abs(a)*.03*s;break;case"fly":o=Math.sin(t*2.3)*.13,l=Math.sin(t*1.1)*.5*(1-s),h=s*.25,c=Math.sin(t*17)*.05;break;case"spin":o=Math.abs(Math.sin(i*.5))*.16*(.25+s),c=Math.sin(t*1.6)*.16,l=s>.3?Math.sin(i*.5)*.7:0;break;default:o=Math.max(0,a)*.16*s,u=1+a*.08*s+Math.sin(t*3.4)*.02}e.position.set(this.x,this.floor+this.high*r+o,this.z),e.rotation.set(h,this.heading+l,c),e.scale.set(r/Math.sqrt(u),r*u,r/Math.sqrt(u))}dispose(){this.root.removeFromParent()}};var Co=new L;function vi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Co.copy(t),Co[i]=0,Co.normalize();let c=.5*a/(a+o),h=1-Co.angleTo(n)/l;return Math.sign(Co[e])===1?h*c:o/(a+o)+c+c*(1-h)}var da=class n extends nn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,y=new L,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[_+0]=vi(y,c,"z","y",r,i),d[_+1]=1-vi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-vi(y,c,"z","y",r,i),d[_+1]=1-vi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-vi(y,c,"x","z",r,t),d[_+1]=vi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[_+0]=1-vi(y,c,"x","z",r,t),d[_+1]=1-vi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[_+0]=1-vi(y,c,"x","y",r,t),d[_+1]=1-vi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=vi(y,c,"x","y",r,t),d[_+1]=1-vi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function pa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=Dm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ze(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var _v=new Float64Array(1),HE=new Int32Array(_v.buffer);var ve=40,yt=n=>(n-900/2)/ve,_t=n=>(n-560/2)/ve,ns=n=>n*ve+900/2,is=n=>n*ve+560/2,ma=.66,Nm=.4;function rh(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Po(n,t,e){let i=Math.PI/2+t/e*Math.PI*2+(e===3?0:Math.PI/6);return{x:n.x+Math.cos(i)*58,y:n.y+Math.sin(i)*54,heading:Math.atan2(-Math.cos(i),-Math.sin(i))}}var ss={width:40,depth:30},ah=[[[-160,350],[30,348],[76,396],[90,452],[174,492],[300,440],[410,372],[560,306],[720,296],[872,350],[1060,338]],[[680,-140],[680,28],[688,110],[668,180]],[[590,700],[590,532],[578,420],[560,306]],[[410,372],[398,300],[350,244],[305,226]],[[350,244],[260,222],[178,216]],[[560,306],[520,250],[486,200]],[[690,296],[676,262],[666,246]],[[720,296],[752,320],[758,330]]];function Mv(n,t){n.beginPath(),n.moveTo(...t[0]);for(let e=1;e<t.length-1;e++){let[i,s]=t[e],[r,a]=t[e+1];n.quadraticCurveTo(i,s,e===t.length-2?r:(i+r)/2,e===t.length-2?a:(s+a)/2)}t.length===2&&n.lineTo(...t[1])}function Um(n=1){let t=document.createElement("canvas");t.width=2048*n,t.height=1536*n;let e=t.getContext("2d"),i=t.width/(ss.width*ve);e.scale(i,i),e.translate(-ns(-ss.width/2),-is(-ss.depth/2));let s=ns(-ss.width/2),r=is(-ss.depth/2),a=ss.width*ve,o=ss.depth*ve,l=rh(11);e.fillStyle="#a5d46a",e.fillRect(s,r,a,o);for(let f=0;f<520;f++){let d=s+l()*a,p=r+l()*o,y=24+l()*80,m=e.createRadialGradient(d,p,0,d,p,y),g=l()>.5?"184,224,118":"138,196,92";m.addColorStop(0,"rgba("+g+",.32)"),m.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=m,e.fillRect(d-y,p-y,y*2,y*2)}e.lineCap=e.lineJoin="round";for(let f=0;f<6200;f++){let d=s+l()*a,p=r+l()*o,y=3+l()*4;e.strokeStyle=l()>.5?"rgba(200,234,136,.5)":"rgba(108,170,72,.4)",e.lineWidth=1.1,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d,p-y*.6,d+(l()-.5)*4,p-y),e.stroke()}for(let[f,d]of[["rgba(92,146,62,.35)",66],["#dcb877",58],["#f3d79b",50],["#f8e2ae",36]]){e.strokeStyle=f,e.lineWidth=d;for(let p of ah)Mv(e,p),e.stroke()}let c=[...Object.values(Rn).map(({x:f,y:d})=>[f,d,88]),[je.x,je.doorY+8,34],[qn.x,qn.y+10,62]];for(let[f,d,p]of c)for(let[y,m]of[[5,"rgba(92,146,62,.3)"],[1,"#dcb877"],[-4,"#f3d79b"],[-14,"#f8e2ae"]])e.fillStyle=m,e.beginPath(),e.ellipse(f,d,p+y,(p+y)*.92,0,0,Math.PI*2),e.fill();for(let f=0;f<700;f++){let d=ah[Math.floor(l()*ah.length)],p=Math.floor(l()*(d.length-1)),y=l(),m=d[p][0]+(d[p+1][0]-d[p][0])*y+(l()-.5)*34,g=d[p][1]+(d[p+1][1]-d[p][1])*y+(l()-.5)*34;e.fillStyle=l()>.5?"rgba(206,168,104,.4)":"rgba(255,244,210,.6)",e.beginPath(),e.ellipse(m,g,1.2+l()*2.2,1+l()*1.4,l()*3,0,7),e.fill()}for(let[f,d]of[[24,"rgba(92,146,62,.35)"],[19,"#dcc28a"],[12,"#efdca9"],[2,"#5cb3bd"]])e.fillStyle=d,e.beginPath(),e.ellipse(We.x,We.y,We.rx+f,We.ry+f,0,0,Math.PI*2),e.fill();let h=(f,d,p,y,m=.3)=>{e.save(),e.translate(f+p*.28,d-y*.3),e.scale(p,y);let g=e.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,"rgba(46,92,60,"+m+")"),g.addColorStop(.62,"rgba(46,92,60,"+m*.8+")"),g.addColorStop(1,"rgba(46,92,60,0)"),e.fillStyle=g,e.fillRect(-1,-1,2,2),e.restore()};for(let[f,d]of ks)h(f,d,58,48,.36);for(let f of Object.values(Rn))h(f.x,f.y,62,56,.34);h(je.x,je.y,94,74,.4),h(qn.x,qn.y-12,70,40,.36);for(let f=0;f<420;f++){let[d,p]=ks[Math.floor(l()*ks.length)],y=d+(l()-.5)*210,m=p+(l()-.5)*170;e.fillStyle=l()>.5?"rgba(255,190,210,.85)":"rgba(255,224,233,.85)",e.beginPath(),e.ellipse(y,m,2.6,1.6,l()*3,0,7),e.fill()}let u=new si(t);return u.colorSpace=Ve,u.anisotropy=4,u}function bu(n,t){return Math.hypot((n-We.x)/(We.rx+26),(t-We.y)/(We.ry+26))<1||Object.values(Rn).some(e=>Math.hypot(e.x-n,e.y-t)<94)||Math.abs(n-je.x)<72&&Math.abs(t-je.y)<78||Math.hypot(n-qn.x,t-qn.y)<72?!1:!ah.some(e=>e.some((i,s)=>{if(!s)return!1;let r=e[s-1],a=i[0]-r[0],o=i[1]-r[1],l=Math.min(1,Math.max(0,((n-r[0])*a+(t-r[1])*o)/(a*a+o*o)));return Math.hypot(n-r[0]-a*l,t-r[1]-o*l)<38}))}var Rt=(n,t,e,i=0,s=0,r=0,a=.05,o=2)=>new da(n,t,e,o,Math.min(a,n/2.01,t/2.01,e/2.01)).translate(i,s,r),mt=(n,t,e,i=0,s=0,r=0,a=20)=>new Me(n,t,e,a).translate(i,s,r),kt=(n,t=0,e=0,i=0,s=12)=>new ce(n,s,Math.ceil(s*.7)).translate(t,e,i);function Ft(n){return pa(n.map(([t,e])=>{let i=t.index?t.toNonIndexed():t,s=new Xt(e).toArray(),r=new Float32Array(i.attributes.position.count*3);for(let a=0;a<r.length;a+=3)r.set(s,a);return i.setAttribute("color",new ze(r,3)),i.deleteAttribute("uv"),i}))}var oh={point:{value:new Pe(0,0,0,0)}};function Wn(n){let t=n.onBeforeCompile;n.onBeforeCompile=i=>{t(i),i.uniforms.uFocus=oh.point,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`)};let e=n.customProgramCacheKey;return n.customProgramCacheKey=()=>e()+"|see",n}function bi(n,t,e){let i=new Oe(n,Fi(t),e.length),s=new Jt,r=new Fe,a=new L(0,1,0);return e.forEach(({x:o,y:l=0,z:c,turn:h=0,size:u=1,tall:f=u,color:d},p)=>{i.setMatrixAt(p,s.compose(new L(o,l,c),r.setFromAxisAngle(a,h),new L(u,f,u))),d&&i.setColorAt(p,new Xt(d))}),i.computeBoundingSphere(),i}function Su(n){let t=new Nn({uniforms:{uTime:Qi},transparent:!0,vertexShader:"varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(n.rx/ve).toFixed(3)}, ${(n.ry/ve).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`}),e=new Li(1,56).rotateX(-Math.PI/2).scale(n.rx/ve,1,n.ry/ve),i=new Et(e,t);return i.position.set(yt(n.x),.035,_t(n.y)),i}function Ws(n,{width:t=256,height:e=72,ink:i="#6b4226",back:s="#fff1cf",font:r="bold 40px system-ui"}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,t,e),o.fillStyle=i,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(n,t/2,e/2+2,t-12);let l=new si(a);return l.colorSpace=Ve,new Ye({map:l})}function vv(n){let t=Rn[n].color,e=new Xt(t),i="#"+e.clone().lerp(new Xt("#ffffff"),.3).getHexString(),s=[[mt(.98,1,.1,0,.6,0,36),"#c98f5b"],[mt(.88,.88,.03,0,.66,0,36),t],[mt(.68,.68,.012,0,.68,0,36),i],[mt(.64,.64,.014,0,.681,0,36),t],[mt(.12,.17,.56,0,.3,0),"#a87148"],[mt(.44,.5,.09,0,.05,0),"#a87148"]],r=.69;if(n==="baucua"&&s.push([mt(.3,.3,.03,0,r+.01,0),"#fff4dc"],[new ce(.24,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,r+.02,0),"#d8604c"],[kt(.05,0,r+.28,0),"#f3c45b"]),n==="loto"&&(s.push([Rt(.42,.02,.28,-.4,r+.01,.22,.01),"#fff8e6"],[Rt(.42,.02,.28,.36,r+.01,.3,.01),"#ffe4c9"],[mt(.17,.12,.2,0,r+.1,-.15),"#e7b765"]),["#f28b7d","#7cc4d8","#ffd35e","#93cd7c","#c79be0"].forEach((a,o)=>s.push([kt(.065,Math.cos(o*1.26)*.085,r+.22,-.15+Math.sin(o*1.26)*.085,10),a]))),n==="blackjack"||n==="tienlen"){s.push([Rt(.2,.09,.28,-.3,r+.05,-.05,.02),"#f8f3e6"],[Rt(.205,.012,.285,-.3,r+.1,-.05,.006),"#d9574e"]);for(let a=0;a<4;a++)s.push([Rt(.2,.01,.28).rotateY((a-1.5)*-.3).translate(.05+a*.16,r+.012+a*.008,.06+Math.abs(a-1.5)*.05),a%2?"#fffdf5":"#fff5dd"])}return Ft(s)}var bv=n=>Ft([[mt(.25,.22,.08,0,.26,0),"#b77d50"],[new ce(.24,16,8).scale(1,.28,1).translate(0,.31,0),n],...[0,1,2].map(t=>[mt(.035,.045,.26,Math.cos(t*2.1)*.15,.13,Math.sin(t*2.1)*.15,7),"#95613f"])]);function Sv(n,t,e,i,s,r){let a=new Tn([new vt(-n/2,0),new vt(n/2,0),new vt(0,t)]);return new ai(a,{depth:e-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:2}).translate(i,s,r-(e-.16)/2)}function Ev(n){let t=new xe,e=[];for(let l=0;l<5;l++)for(let c of[-1,1])for(let h=0;h<6;h++){let u=(l+.5)/5;e.push([Rt(.38,.07,.34,0,0,0,.035,1).rotateZ(-c*.72).translate(c*(1.42-u*1.32),1.32+u*1.18,-.86+(h+.5)*.32+l%2*.06),(l+h)%3?"#f07f97":"#f79bae"])}let i=new Et(Ft([[Rt(2.3,1.5,1.6,0,.75,0,.12),"#fff0dc"],[Rt(2.42,.24,1.72,0,.12,0,.08),"#d9b591"],[Sv(2.5,1.12,1.62,0,1.36,0),"#fbe3cc"],...e,[Rt(.16,.12,2.02,0,2.55,0,.05),"#d9637c"],[Rt(.36,.8,.36,.7,2.2,-.3,.06),"#e8b48b"],[Rt(.46,.1,.46,.7,2.6,-.3,.04),"#c98a63"],[Rt(.74,1.04,.12,0,.5,.8,.06),"#ffffff"],[Rt(.58,.94,.12,0,.47,.84,.05),"#c56a56"],[kt(.045,.19,.46,.92,8),"#ffd76a"],...[-.76,.76].flatMap(l=>[[Rt(.5,.5,.1,l,.82,.79,.06),"#ffffff"],[Rt(.6,.13,.2,l,.5,.86,.04),"#b97b53"],...[-.18,0,.18].flatMap((c,h)=>[[kt(.085,l+c,.61,.9,8),h%2?"#ffd35e":"#ff9ab5"],[kt(.07,l+c+.08,.57,.93,7),"#7fbf5c"]])]),[Rt(.9,.06,.5,0,.03,1.08,.03),"#e6c79c"]]),oe({vertexColors:!0})),s=new Ye({color:"#9fd8e0"}),r=new Et(Ft([-.76,.76].map(l=>[Rt(.38,.38,.06,l,.82,.83,.03),"#ffffff"])),s),a=new Et(Ft([-.76,.76].flatMap(l=>[[Rt(.04,.38,.06,l,.82,.85,.01),"#ffffff"],[Rt(.38,.04,.06,l,.82,.85,.01),"#ffffff"]])),oe({vertexColors:!0})),o=new Et(n.geometry["prop-heart"],oe({vertexColors:!0,rim:.4}));return o.scale.setScalar(1.35),o.position.set(0,1.5,.92),t.add(i,r,a,o),t.position.set(yt(je.x),0,_t(je.y)-.05),t.scale.setScalar(1.12),{group:t,glass:s,heart:o}}function wv(n){let t=new xe,e=[];for(let o=0;o<8;o++){let l=-1.05+o*.3,c=o%2?"#fff6e2":"#ef7a63";e.push([Rt(.3,.06,1.15,l,0,0,.02).rotateX(.28).translate(0,2.3,.06),c],[kt(.15,l,2.11,.62,10),c])}let i=n.geometry["prop-fish"],s=new Et(Ft([[Rt(2.2,.72,.62,0,.36,.3,.06),"#b77d4f"],[Rt(2.36,.1,.78,0,.76,.3,.04),"#dba86f"],...[-.8,-.27,.27,.8].map(o=>[Rt(.46,.5,.05,o,.37,.62,.03),"#c98f5e"]),...[-1.08,1.08].flatMap(o=>[[mt(.05,.055,2.32,o,1.16,.55,9),"#96633f"],[mt(.05,.055,2.5,o,1.25,-.4,9),"#96633f"]]),...e,...[-.7,.7].map(o=>[Rt(.7,.16,.46,o,.87,.32,.04),"#8ec9dd"]),...[-.7,.7].map(o=>[Rt(.6,.05,.36,o,.95,.32,.02),"#eefaff"])]),oe({vertexColors:!0}));t.add(s);let r=oe({vertexColors:!0});[[-.86,.15],[-.62,.4],[.56,.2],[.82,.42]].forEach(([o,l],c)=>{let h=new Et(i,r);h.position.set(o,.98,l),h.rotation.set(0,1.2+c,Math.PI/2-.2),h.scale.setScalar(.8),t.add(h)});let a=new Et(new fn(1.15,.32),Ws("QU\u1EA6Y H\xC0NG"));return a.position.set(0,.42,.655),t.add(a),t.position.set(yt(qn.x),0,_t(qn.y)-.55),t}function Tv(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));`)},n}function Fm(n,{detail:t=1}={}){let e=new xe,i=rh(5),s=new Et(new fn(ss.width,ss.depth).rotateX(-Math.PI/2),Tv(new oi({map:Um(t<1?.5:1),transparent:!0})));s.renderOrder=-1,s.receiveShadow=!0,e.add(s);let r=oe({vertexColors:!0}),a=Wn(oe({vertexColors:!0,sway:.022,rim:.34})),o=Wn(oe({vertexColors:!0})),l=t<1?new Proxy(n.geometry,{get:(H,D)=>H[D+"-far"]??H[D]}):n.geometry,c=ks.map(([H,D],q)=>({x:yt(H),z:_t(D),turn:i()*6,size:(D>380?.62:.78)+i()*.12,pink:q%3!==1}));e.add(bi(l["prop-trunk"],o,c),bi(l["prop-sakura"],a,c.filter(H=>H.pink)),bi(l["prop-leafy"],a,c.filter(H=>!H.pink)));let h=c.filter(H=>!H.pink).flatMap(H=>Array.from({length:7},()=>{let D=i()*6.28,q=i();return{x:H.x+Math.cos(D)*H.size*(1.05-q*.3),y:H.size*(1.5+q),z:H.z+Math.sin(D)*H.size*(1.05-q*.3),size:.1}}));e.add(bi(kt(1,0,0,0,9),Wn(oe({color:"#ec5b4d"})),h));let u=[],f=[];for(let H=0;H<34;H++){let D=H%2?1:-1;u.push(H<22?{x:-11.6+H*1.12,z:-7.35-i()*.5,turn:i()*6,size:.8+i()*.5}:{x:D*(11.9+i()*.5),z:-6+(H-22)*1.05,turn:i()*6,size:.8+i()*.5})}for(let H=0;H<30;H++){let D=H/30*Math.PI*2;f.push({x:yt(We.x+Math.cos(D)*(We.rx+7)),z:_t(We.y+Math.sin(D)*(We.ry+7)),turn:i()*6,size:.38+i()*.3})}let d=({x:H,z:D})=>Math.hypot(H-yt(Vn.top),D+7)>2&&Math.hypot(H-11.5,D-_t(Vn.right))>2&&Math.hypot(H+11.5,D-_t(Vn.left))>2;e.add(bi(l["prop-bush"],a,u.filter(d)),bi(l["prop-rock"],r,f));let p=(H,D,q,it,pt)=>new nn(H,D,q).translate(it,pt,0),y=Ft([[mt(.06,.075,.72,0,.34,0,8),"#d9a46c"],[kt(.09,0,.72,0,7),"#e8bd87"],[p(1.1,.09,.06,.55,.5),"#e3b27b"],[p(1.1,.09,.06,.55,.26),"#e3b27b"]]),m=[],g=1.1,_=(H,D,q,it)=>{let pt=Math.max(1,Math.round((D-H)/g));for(let st=0;st<pt;st++){let Y=H+(D-H)*st/pt;m.push(it?{x:q,z:Y+g,turn:it}:{x:Y,z:q})}},M=1.05;for(let[H,D]of[["top",-6.3],["bottom",6.3]]){let q=yt(Vn[H]);_(-10.55,q-M,D,0),_(q+M,10.55,D,0)}for(let[H,D]of[["left",-10.55],["right",10.55]]){let q=_t(Vn[H]);_(-6.3,q-M,D,Math.PI/2),_(q+M,6.3,D,Math.PI/2)}e.add(bi(y,r,m));let v=pa([-.05,0,.05].map((H,D)=>new we(.022,.17+D%2*.07,3).translate(H,.09,D%2*.03))),E=Array.from({length:5},(H,D)=>[new ce(.052,5,2).scale(1,.45,1).translate(Math.cos(D*1.257)*.06,.2,Math.sin(D*1.257)*.06),"#ffffff"]),b=Ft([...E,[kt(.036,0,.215,0,4),"#ffc845"],[mt(.01,.012,.2,0,.1,0,4),"#6fae4e"]]),x=[],S=[];for(;x.length<620*t;){let H=i()*960-30,D=i()*600-20;bu(H,D)&&x.push({x:yt(H),z:_t(D),turn:i()*6,size:.8+i()*.7,color:i()>.5?"#86c955":"#a5dc67"})}for(;S.length<150*t;){let H=30+i()*840,D=30+i()*500;if(!bu(H,D))continue;let q=["#ffffff","#ffd0de","#fff0a6","#e9d3ff"][Math.floor(i()*4)];for(let it=0;it<3;it++)S.push({x:yt(H+i()*26),z:_t(D+i()*20),turn:i()*6,size:.8+i()*.5,color:q})}e.add(bi(v,oe({sway:.35,rim:.1}),x),bi(b,oe({vertexColors:!0,sway:.16,rim:.1}),S));let P=Su(We);e.add(P);let A=Ft([[new Me(.26,.24,.025,18,1,!1,.3,5.7),"#79bf62"],[kt(.09,.05,.06,0,8).scale(1,.8,1),"#ffb4cb"],[kt(.045,.05,.1,0,7),"#ffe07a"]]);e.add(bi(A,r,[[-62,-24,1],[-44,-38,.8],[58,30,1.1],[34,44,.8],[70,-12,.7]].map(([H,D,q],it)=>({x:yt(We.x+H),y:.05,z:_t(We.y+D),size:q,turn:it*2}))));let R=Ft([...[0,1,2].map(H=>[mt(.012,.018,.7+H*.12,(H-1)*.1,.35,H%2*.08,5),"#6fa650"]),...[0,1,2].map(H=>[new hn(.04,.13,3,7).translate((H-1)*.1,.72+H*.1,H%2*.08),"#9b6a45"])]);e.add(bi(R,oe({vertexColors:!0,sway:.05}),[[-104,-20],[-96,22],[-60,-64],[92,-34],[20,-74]].map(([H,D],q)=>({x:yt(We.x+H),z:_t(We.y+D),turn:q,size:1}))));let U=[0,1,2].map(H=>{let D=new Et(l["prop-fish"],r);return D.scale.setScalar(1.05-H*.15),e.add(D),D}),N=[];for(let[H,D]of Object.entries(Rn)){let q=new Et(vv(H),r);q.position.set(yt(D.x),0,_t(D.y)),e.add(q);for(let it=0;it<D.capacity;it++){let pt=Po(D,it,D.capacity);N.push({x:yt(pt.x),z:_t(pt.y),color:D.color})}}e.add(bi(bv("#fff1dc"),r,N.map(({color:H,...D})=>D)));let k=Ev(n);e.add(k.group,wv(n));let W=new Et(Ft([[Rt(1.5,.08,.22,0,.42,.14,.03),"#d19a63"],[Rt(1.5,.08,.22,0,.42,-.12,.03),"#dba872"],[Rt(1.5,.16,.07,0,.72,-.26,.03),"#d19a63"],[Rt(1.5,.16,.07,0,.95,-.3,.03),"#dba872"],...[-.62,.62].flatMap(H=>[[Rt(.09,.42,.46,H,.21,0,.03),"#96633f"],[Rt(.09,.66,.08,H,.72,-.31,.03),"#96633f"]])]),r);W.position.set(yt(415),0,_t(80));let O=new Et(Ft([[mt(.045,.06,1.9,0,.95,0,9),"#5c5a63"],[mt(.15,.18,.1,0,.05,0,12),"#5c5a63"],[mt(.2,.05,.12,0,2.3,0,8),"#5c5a63"],[mt(.1,.05,.1,0,1.95,0,8),"#5c5a63"]]),r);O.position.set(yt(448),0,_t(78));let V=new Et(new ce(.14,12,9).translate(0,2.12,0),new Ye({color:"#ffe9a3"}));return V.position.copy(O.position),e.add(W,O,V),e.traverse(H=>{H.isMesh&&(H.matrixAutoUpdate=U.includes(H)||H===k.heart,H.updateMatrix())}),{group:e,update(H,D){U.forEach((it,pt)=>{let st=H/(4200+pt*900)+pt*2.1,Y=.42+pt*.16;it.position.set(yt(We.x)+Math.cos(st)*We.rx/ve*Y,-.1,_t(We.y)+Math.sin(st)*We.ry/ve*Y),it.rotation.y=-st+Math.sin(H/160+pt)*.12});let q=D.houseActive?1.35+Math.abs(Math.sin(H/170))*.35:1.35+Math.sin(H/900)*.04;k.heart.scale.setScalar(q),k.glass.color.set(D.houseActive||D.visitors.length?"#ffd978":"#9fd8e0")}}}var ga=1e3,Zn={left:He.left-ga,top:He.top-ga,width:He.right-He.left+ga*2,height:He.bottom-He.top+ga*2},Av=(n,t)=>un.some(e=>Math.abs(n-e.x)<122&&Math.abs(t-e.y-31)<123)||Math.abs(n-ji.x)<100&&Math.abs(t-ji.y)<84,Rv=(n,t,e=1.16)=>Math.hypot((n-Qe.x)/Qe.rx,(t-Qe.y)/Qe.ry)<e,Cv=(n,t)=>n>-14&&n<914&&t>-14&&t<574;function Pv(n){let t=n<1?16:12,e=Math.ceil(Zn.width/t),i=Math.ceil(Zn.height/t),s=new Uint8Array(e*i*4),r=Object.fromEntries(Object.entries(gi).map(([u,{color:f}])=>[u,new Xt(f).convertLinearToSRGB().toArray()])),a=Object.values(gi).filter(({r:u})=>u),o=(u,f,d)=>{let p=Math.min(1,Math.max(0,(d-u)/(f-u)));return p*p*(3-2*p)},l=xi(9),c=[[0,0],[90,20],[-80,50],[20,-90],[-40,-70],[60,80]];for(let u=0;u<i;u++)for(let f=0;f<e;f++){let d=Zn.left+(f+.5)*t,p=Zn.top+(u+.5)*t,y=[0,0,0],m=(u*e+f)*4,g=Math.sin(p/130)*46,_=Math.sin(d/150)*46;for(let[E,b]of c)r[Vs({x:d+E+g,y:p+b+_})].forEach((x,S)=>{y[S]+=x/c.length});let M=(.97+l()*.05)*255,v=.8*Math.max(0,...a.map(E=>1-o(E.r*.5,E.r+24,Math.hypot(d-E.x,p-E.y))));for(let E=0;E<3;E++)s[m+E]=Math.min(255,y[E]*M*(1+v*.05)+v*[13,13,4][E]);s[m+3]=Math.min(255,Hs(d,p,128)*2)}let h=new Ii(s,e,i);return h.magFilter=h.minFilter=pn,h.needsUpdate=!0,h}function Iv(){let n=xi(5),t=new Uint8Array(256*256*4);for(let i=0;i<t.length;i+=4)t.fill(n()*256,i,i+4);let e=new Ii(t,256,256);return e.wrapS=e.wrapT=Gr,e.magFilter=e.minFilter=pn,e.needsUpdate=!0,e}function Lv(n){let t=new oi({color:"#ffffff"}),e={value:Pv(n)},i={value:Iv()};t.onBeforeCompile=h=>{h.uniforms.uLand=e,h.uniforms.uNoise=i,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = position.xz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace("#include <color_fragment>",`
      vec2 at = vPlace * ${ve}. + vec2(${900/2}., ${560/2}.);
      vec4 land = texture2D(uLand, (at - vec2(${Zn.left}., ${Zn.top}.)) / vec2(${Zn.width}., ${Zn.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${Qe.x}., ${Qe.y}.)) / vec2(${Qe.rx}., ${Qe.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${pr-80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${xs.base}.${xs.waves.map(([u,f])=>` + sin(at.x / ${f}.) * ${u}.`).join("")}), distance(at, vec2(${Ie.x}., ${Ie.y}.)) - ${Ie.r}.);
        float dry = smoothstep(${pr-40}., ${pr+30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`)};let[s,r,a,o]=[yt(Zn.left),yt(Zn.left+Zn.width),_t(Zn.top),_t(Zn.top+Zn.height)],l={x:11.2,z:6.9},c=new Et(pa([[s,r,a,-l.z],[s,r,l.z,o],[s,-l.x,-l.z,l.z],[l.x,r,-l.z,l.z]].map(([h,u,f,d])=>new fn(u-h,d-f).rotateX(-Math.PI/2).translate((h+u)/2,0,(f+d)/2))),t);return c.position.y=-.02,c.renderOrder=1,c.receiveShadow=!0,c}function Dv(){let n=xi(31),t=[],e=gi.beach.tree;for(let i=He.top-560;i<He.bottom+380;i+=84)for(let s=He.left-620;s<He.right+620;s+=92){if(s>He.left+10&&s<He.right-10&&i>He.top+10&&i<He.bottom-10)continue;let r={x:s+(n()-.5)*60,y:i+(n()-.5)*54,size:1+n()*.5,turn:n()*6.28},a=gi[Vs(r)].tree??"leafy";(a!==e||r.y<gs(r.x)-90)&&t.push({...r,kind:a})}return t}var Nv=()=>Ft([[0,0,2.9,.09],[.34,.2,3.5,.1],[-.3,.24,3.2,.085],[.1,-.34,2.6,.08],[-.2,-.22,3.7,.09]].flatMap(([n,t,e,i],s)=>{let r=(s-2)*.035,a=[];for(let o=0;o<e;o+=.55)a.push([new Me(i*.93,i,.53,7,1,o+.55<e).translate(n+r*o,o+.27,t),s%2?"#8cc65a":"#7ab84e"],[new Me(i*1.12,i*1.12,.05,7,1,!0).translate(n+r*o,o+.53,t),"#c5e08a"]);for(let o=0;o<7;o++){let l=o*2.4+s,c=e*(.52+o*.075),h=.24+o%3*.07;a.push([new ce(1,5,3).scale(.32,.04,.1).rotateZ(-.35).rotateY(-l).translate(n+r*c+Math.cos(l)*h,c,t+Math.sin(l)*h),o%2?"#6fb34b":"#9bd062"])}return a})),Uv=()=>Ft([[0,0,2.9,.1],[.34,.2,3.5,.11],[-.3,.24,3.2,.1],[-.2,-.22,3.7,.1]].flatMap(([n,t,e,i],s)=>[[new Me(i*.9,i,e,4,1,!0).translate(n,e/2,t),s%2?"#8cc65a":"#7ab84e"],...[0,1,2,3].map(r=>{let a=r*1.7+s,o=e*(.55+r*.13);return[new An(1).scale(.42,.06,.15).rotateZ(-.35).rotateY(-a).translate(n+Math.cos(a)*.3,o,t+Math.sin(a)*.3),r%2?"#6fb34b":"#9bd062"]})])),Fv=()=>Ft([[new Me(.08,.15,2.75,5,1,!0).rotateZ(-.33).translate(.92*.48,2.62*.5,0),"#b1824f"],...Array.from({length:7},(e,i)=>[new An(1).scale(.78,.05,.2).rotateZ(-.32).translate(.72,.02,0).rotateY(i/7*6.283).translate(.92,2.62,0),i%2?"#58b26a":"#6cc77a"])]),Ov=8.5;function Si(n,t,e,{tall:i=2.6,wide:s=1.4,far:r=!1}={}){let a=(m,g,_,M)=>{let v=new Oe(m,Fi(g),M);return v.customDepthMaterial=ci.repeated,v.frustumCulled=!1,v.count=0,v.visible=!1,v.castShadow=!!_,v},o=n.map(([m,g,_])=>a(m,g,_,e)),l=r?n.map(([m,g,,_])=>a(_??m,g,!1,e*3)):[],c=new Jt,h=new Fe,u=new L(0,1,0),f=new L,d=new L,p=new Xt,y=new ii;return{meshes:[...o,...l],refill(m){let g=0,_=0;for(let M of typeof t=="function"?t(m):t){let v=yt(M.x),E=_t(M.y),b=M.size??1;if(Math.abs(v-m.x)>m.wide||E<m.z-m.deep||E>m.z+m.near)continue;y.center.set(v,i*b*.5,E),y.radius=Math.max(i*.5,s)*b+m.slack;let x=m.frustum.intersectsSphere(y),S=!r||Math.hypot(v-m.x,E-m.z)<Ov;if(!(!x&&!(r&&S&&o[0].castShadow))&&!(S?g>=e:_>=e*3)){c.compose(f.set(v,0,E),h.setFromAxisAngle(u,M.turn??0),d.setScalar(b));for(let P of S?o:l)P.setMatrixAt(S?g:_,c),M.color&&P.setColorAt(g,p.set(M.color));S?g++:_++}}for(let M of o)M.count=g;for(let M of l)M.count=_;for(let M of[...o,...l])M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,M.count*3),M.instanceColor.needsUpdate=!0))}}}function Bv(){let t=He.left-ga,e=He.right+ga,i=xs.base-70,s=He.bottom+1500,r=new Nn({uniforms:{uTime:Qi,uAir:{value:new Xt("#bfe9f2")}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }",fragmentShader:`varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${ve}. + vec2(${900/2}., ${560/2}.);
        float line = at.y - (${xs.base}.${xs.waves.map(([o,l])=>` + sin(at.x / ${l}.) * ${o}.`).join("")});
        float tide = min(line, distance(at, vec2(${Ie.x}., ${Ie.y}.)) - ${Ie.r}.);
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
      }`}),a=new Et(new fn((e-t)/ve,(s-i)/ve).rotateX(-Math.PI/2).translate(yt((t+e)/2),.02,_t((i+s)/2)),r);return a.renderOrder=1,a}var zv=()=>{let n=[],t=0,e=0;for(let i=0;i<8;i++){let s=i*.035;n.push([new Me(.13-i*.007,.15-i*.007,.36,7).rotateZ(-s).translate(t,e+.16,0),i%2?"#b98a5c":"#a97a4e"]),t+=Math.sin(s)*.33,e+=.33}for(let i=0;i<8;i++){let s=i/8*6.283;for(let r=0;r<4;r++)n.push([new ce(1,6,4).scale(.3,.035,.17-r*.022).rotateZ(.25-r*.42).translate(.26+r*.37,.1+[0,.06,-.06,-.3][r],0).rotateY(s).translate(t,e,0),(i+r)%2?"#58b26a":"#6cc77a"])}for(let[i,s]of[[.14,.1],[-.12,.12],[.02,-.15]])n.push([kt(.11,t+i,e-.08,s,8),"#8a5a3a"]);return Ft(n)},Hv={farm:{tuft:["#a9cf57","#c2dd6d"],bloom:["#fff3a6","#ffffff","#ffcf7a"],many:1},pine:{tuft:["#5fa45c","#7dbc68"],bloom:["#cfe3ff","#ffffff","#b9c8ff"],many:1.1},bamboo:{tuft:["#8fc867","#a8d97b"],bloom:["#ffe3f0","#ffffff","#fff0a6"],many:1},savanna:{tuft:["#d8b957","#ecd07a"],bloom:["#ffb25c","#fff0a6","#ff8f6b"],many:1.6},mushroom:{tuft:["#6fae8c","#8cc7a4"],bloom:["#d9b3ff","#b3e6ff","#ffc4ee"],many:1},maple:{tuft:["#cf9b4c","#b9b45c"],bloom:["#ff9b5c","#ffd27a","#e9664c"],many:1.2},park:{tuft:["#a5d46a","#c0e283"],bloom:["#ff9dbb","#ffffff","#ffe07a","#c79be0","#8fd8f5"],many:1.1}},kv=[Mn.wall,...Object.values(yi).flatMap(({yard:n})=>n?[n]:[])],Gv=(n,t)=>kv.some(([e,i,s,r])=>n>e-24&&n<s+24&&t>i-24&&t<r+40),Vv=[];function Om(n,t,e,i){let r=new Map,a=(l,c)=>{let h=l*4096+c,u=r.get(h);return u||(u=[...o(l,c)],r.set(h,u.length?u:Vv)),u};function*o(l,c){let h=xi(l*73856093^c*19349663^e*1e3),u=(l+h())*44,f=(c+h())*44,d=Vs({x:u,y:f}),p=Hv[d];if(!p||Cv(u,f)||h()>e*p.many*t||Hs(u,f,40)<31||Rv(u,f)||Av(u,f)||d==="park"&&(Gv(u,f)||su({x:u,y:f}).off<70))return;let y=p[n],m=new Xt(y[Math.floor(h()*y.length)]);for(let g=n==="bloom"?3:2;g;g--)yield{x:u+(h()-.5)*30,y:f+(h()-.5)*26,turn:h()*6,size:i*(.8+h()*.6),color:m}}return function*(l){let c=Math.min(16,l.wide),h=Math.min(18,l.deep),u=Math.min(12,l.near),f=Math.floor(ns(l.x-c)/44),d=Math.ceil(ns(l.x+c)/44),p=Math.floor(is(l.z-h)/44),y=Math.ceil(is(l.z+u)/44);for(let m=p;m<=y;m++)for(let g=f;g<=d;g++)yield*a(g,m)}}var Bm={village:"#cdebd9",farm:"#dcefcd",pine:"#b9dccb",bamboo:"#d5edc4",savanna:"#f6e4b4",mushroom:"#bcd6dc",maple:"#f3d7b4",park:"#d3eef5",beach:"#bfe9f2"},zm={pine:["#d9f0dc","#ffffff"],bamboo:["#a9d97b","#c8e89a"],savanna:["#fff0b8","#f7d98a"],mushroom:["#c8fff0","#e3c8ff","#fff6b0"],maple:["#f29a3f","#e2663a","#f9c45c"],farm:["#fff3c0","#ffffff"],park:["#ffb3cb","#ffe07a","#8fd8f5"]};function Wv(n){let t=[],e=(gn.bottom-gn.top)/ve;for(let s=0;s*.32<e;s++)t.push([Rt(1.62,.09,.28,0,.1+s%3*.008,s*.32+.14,.03),s%2?"#c98f5e":"#dba872"]);for(let s=.3;s<e;s+=1.5)for(let r of[-.82,.82])t.push([mt(.07,.08,.9,r,.1,s,8),"#96633f"],[kt(.085,r,.56,s,7),"#e8b679"]);let i=new Et(Ft(t),n);return i.position.set(yt(gn.x),0,_t(gn.top)),i.castShadow=i.receiveShadow=!0,i}function Xv({x:n,y:t,turn:e,text:i}){let s=new xe;s.add(new Et(Ft([...[-1.12,1.12].flatMap(a=>[[mt(.13,.16,2.3,a,1.15,0,10),"#b77d4f"],[kt(.2,a,2.36,0,10),"#e8b679"],[mt(.2,.24,.16,a,.08,0,10),"#96633f"]]),[Rt(2.7,.16,.2,0,2.02,0,.06),"#c98f5e"],[Rt(1.9,.5,.12,0,1.68,.02,.08),"#dba872"],...Array.from({length:15},(a,o)=>[kt(.12+o%3*.03,-1.15+o*.165,2.2+Math.sin(o/14*Math.PI)*.22,o%2*.08-.04,8),o%4===1?"#ffb3cb":o%4===3?"#ffe07a":"#7dbf58"])]),oe({vertexColors:!0})));let r=Ws(i,{width:384,height:88,font:"bold 46px system-ui"});for(let a of[0,Math.PI]){let o=new Et(new fn(1.76,.4),r);o.position.set(0,1.68,a?-.05:.09),o.rotation.y=a,s.add(o)}return s.position.set(yt(n),0,_t(t)),s.rotation.y=e,s}function Hm(n,t,e,{detail:i=1}={}){let s=new xe,r=i<1?new Proxy(n.geometry,{get:(D,q)=>D[q+"-far"]??D[q]}):n.geometry,a=Wn(oe({vertexColors:!0})),o=Wn(oe({vertexColors:!0})),l=oe({vertexColors:!0}),c=Wn(oe({vertexColors:!0,sway:.02,rim:.3})),h=Wn(oe({vertexColors:!0,sway:.035,rim:.2})),u=[...Jc,...Dv()],f=D=>u.filter(q=>q.kind===D),d=mt(.16,.24,.9,0,.4,0,9),p=pa([-.06,0,.06].map((D,q)=>new we(.026,.2+q%2*.1,3).translate(D,.1,q%2*.03))),y=Ft([...Array.from({length:5},(D,q)=>[new ce(.056,5,2).scale(1,.45,1).translate(Math.cos(q*1.257)*.065,.22,Math.sin(q*1.257)*.065),"#ffffff"]),[kt(.038,0,.235,0,4),"#ffc845"],[mt(.01,.012,.22,0,.11,0,4),"#6fae4e"]]),m=[],g=[],_=[],M=xi(23);for(let{x:D,y:q,r:it}of Object.values(gi))if(it)for(let pt=0;pt<16;pt++){let st=M()*6.28,Y=it+8+M()*46,at={x:D+Math.cos(st)*Y,y:q+Math.sin(st)*Y*.96,turn:M()*6,size:.5+M()*.6};Hs(at.x,at.y)>46&&(pt%3?g:m).push(at)}for(let D=0;D<40;D++){let q=He.left+60+M()*(He.right-He.left-120);m.push({x:q,y:gs(q)+14+M()*26,turn:M()*6,size:.35+M()*.55})}for(let D=0;D<22;D++){let q=D/22*6.283+M()*.2;m.push({x:Ie.x+Math.cos(q)*(Ie.r+6),y:Ie.y+Math.sin(q)*(Ie.r+4),turn:M()*6,size:.45+M()*.5})}for(let D=0;D<34;D++){let q=D/34*6.283;m.push({x:Qe.x+Math.cos(q)*(Qe.rx+14),y:Qe.y+Math.sin(q)*(Qe.ry+12),turn:M()*6,size:.5+M()*.45})}for(let D of f("shroom"))for(let q=0;q<3;q++){let it=M()*6.28;_.push({x:D.x+Math.cos(it)*40,y:D.y+Math.sin(it)*36,turn:it,size:.9+M()*1.3})}let v=D=>n.geometry[D+"-far"],E={far:!0,tall:3.4,wide:1.6},b=[r["prop-trunk"],a,!0,v("prop-trunk")],x=[Si([[d,S(),!0,d],[r["prop-pine"],c,!0,v("prop-pine")]],f("pine"),60,E),Si([[Nv(),h,!0,Uv()]],f("bamboo"),50,{...E,tall:4}),Si([b,[r["prop-maple"],c,!0,v("prop-maple")]],f("maple"),60,E),Si([[r["prop-shroom"],o,!0,v("prop-shroom")]],f("shroom"),50,E),Si([[r["prop-acacia"],c,!0,v("prop-acacia")]],f("acacia"),40,E),Si([b,[r["prop-leafy"],c,!0,v("prop-leafy")]],f("leafy"),50,E),Si([[zv(),c,!0,Fv()]],[...f("palm"),{x:Ie.x-34,y:Ie.y-30,size:1.15,turn:1},{x:Ie.x+38,y:Ie.y-14,size:.95,turn:4}],30,E),Si([[v("prop-rock"),l,!1]],m,60,{tall:.6,wide:.5}),Si([[v("prop-bush"),oe({vertexColors:!0,sway:.02}),!1]],g,50,{tall:1,wide:.9}),Si([[r["prop-morel"],l,!1]],_,60,{tall:.8,wide:.4}),Si([[p,oe({sway:.3,rim:.1}),!1]],Om("tuft",i,.5,1.05),900,{tall:.3,wide:.2}),Si([[y,oe({vertexColors:!0,sway:.16,rim:.1}),!1]],Om("bloom",i,.13,1),320,{tall:.3,wide:.2})];function S(){return Wn(oe({color:"#94694c"}))}for(let{meshes:D}of x)s.add(...D);let P=Bv();s.add(Lv(i),Su(Qe),P,Wv(l));let A=[{x:Vn.top,y:28,turn:0,text:"\u{1F332} R\u1EEBng Th\xF4ng"},{x:Vn.bottom,y:532,turn:0,text:"\u{1F33E} N\xF4ng tr\u1EA1i"},{x:2275,y:283,turn:Math.PI/2,text:"\u{1F3A1} Khu vui ch\u01A1i"},{x:612,y:1452,turn:0,text:"\u{1F3D6}\uFE0F B\xE3i bi\u1EC3n"},{x:28,y:Vn.left,turn:Math.PI/2,text:"\u{1F341} R\u1EEBng Phong"},{x:872,y:Vn.right,turn:Math.PI/2,text:"\u{1F38B} R\u1EEBng Tr\xFAc"}];for(let D of A)s.add(Xv(D));let R=[0,1,2,3].map(D=>{let q=new Et(r["prop-fish"],l);return q.scale.setScalar(1.5-D*.2),q.visible=!1,s.add(q),q});t.add(s);let U={x:1e9,z:1e9},N=new pi,k=new Jt,W=1.7,O=[],V=new Xt(Bm.village),H=new Xt;return{group:s,update(D,q,it,pt,st,Y){let at={x:it.x,z:it.z,...Y,tilt:it.tilt??0,slack:W};it.reach&&Object.assign(at,{wide:it.reach,deep:it.reach,near:it.reach});let wt=Math.hypot(at.x-U.x,at.z-U.z);if((!O.length&&(wt>1.3||Math.abs(at.wide-U.wide)>.8||Math.abs(at.tilt-U.tilt)>.06)||wt>4)&&(Object.assign(U,at),at.frustum=N.setFromProjectionMatrix(k.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse)),O=x.map(Ot=>()=>Ot.refill(at)),wt>4||it.filming)){for(let Ot of O)Ot();O=[]}for(let Ot of O.splice(0,3))Ot();let It=Vs({x:ns(it.x),y:is(it.z)});if(V.lerp(H.set(Bm[It]),1-Math.exp(-D*1.4)),t.fog.color.copy(V),t.background.copy(V),P.material.uniforms.uAir.value.copy(V),P.visible=it.z>20||it.reach>40,!pt&&zm[It]&&Math.random()<D*(It==="maple"?9:5)){let Ot=zm[It],ie=Ot[Math.floor(Math.random()*Ot.length)],Vt=it.x+(Math.random()-.4)*16,te=it.z+(Math.random()-.6)*10;It==="mushroom"?e.add("puff",Vt,.3+Math.random()*1.6,te,{vx:(Math.random()-.5)*.3,vy:.16,vz:0,life:4,size:.5,color:ie}):e.add("flake",Vt,5,te,{vx:-.5,vy:-.5,vz:.15,life:7,size:1.7,color:ie})}Math.abs(it.x-yt(Qe.x))<20&&R.forEach((Ot,ie)=>{let Vt=q/(5200+ie*1100)+ie*1.7,te=.3+ie*.15;Ot.position.set(yt(Qe.x)+Math.cos(Vt)*Qe.rx/ve*te,-.12,_t(Qe.y)+Math.sin(Vt)*Qe.ry/ve*te),Ot.rotation.y=-Vt});let Ct=Math.abs(it.x-yt(Qe.x))<20;for(let Ot of R)Ot.visible=Ct}}}var On=6e4,bs={carrot:{label:"C\xE0 r\u1ED1t",icon:"\u{1F955}",seed:1,sell:3,grow:On},berry:{label:"D\xE2u t\xE2y",icon:"\u{1F353}",seed:2,sell:5,grow:2*On},tomato:{label:"C\xE0 chua",icon:"\u{1F345}",seed:3,sell:8,grow:3*On},corn:{label:"B\u1EAFp",icon:"\u{1F33D}",seed:4,sell:11,grow:4.5*On},sunflower:{label:"H\u01B0\u1EDBng d\u01B0\u01A1ng",icon:"\u{1F33B}",seed:5,sell:14,grow:5.5*On},pumpkin:{label:"B\xED ng\xF4",icon:"\u{1F383}",seed:6,sell:17,grow:7*On},melon:{label:"D\u01B0a h\u1EA5u",icon:"\u{1F349}",seed:8,sell:24,grow:10*On},sweetpotato:{label:"Khoai lang",icon:"\u{1F360}",seed:3,sell:9,grow:3.5*On},chili:{label:"\u1EDAt",icon:"\u{1F336}\uFE0F",seed:4,sell:12,grow:5*On},pineapple:{label:"D\u1EE9a",icon:"\u{1F34D}",seed:7,sell:19,grow:8*On},dragonfruit:{label:"Thanh long",icon:"\u{1F409}",seed:9,sell:28,grow:12*On},lavender:{label:"O\u1EA3i h\u01B0\u01A1ng",icon:"\u{1FABB}",seed:4,sell:10,grow:4.5*On,calm:!0},grape:{label:"Nho",icon:"\u{1F347}",seed:14,sell:13,grow:5*On,place:"vine",harvests:3},passion:{label:"Chanh d\xE2y",icon:"\u{1F7E3}",seed:18,sell:18,grow:7.5*On,place:"vine",harvests:3},orange:{label:"Cam",icon:"\u{1F34A}",seed:45,sell:6,grow:20*On,place:"tree",gives:4},mango:{label:"Xo\xE0i",icon:"\u{1F96D}",seed:60,sell:8,grow:20*On,place:"tree",gives:4}},qv=3;var Yv=Object.fromEntries(Object.entries(bs).filter(([,{place:n}])=>n!=="tree").map(([n,{label:t,icon:e,sell:i}])=>["giant-"+n,{label:t+" kh\u1ED5ng l\u1ED3",icon:"\u{1F31F}"+e,sell:i*qv}])),Eu={pinecone:{label:"Qu\u1EA3 th\xF4ng",icon:"\u{1F330}",sell:2,region:"pine"},bamboo:{label:"M\u0103ng tre",icon:"\u{1F38D}",sell:3,region:"bamboo"},feather:{label:"L\xF4ng v\u0169",icon:"\u{1FAB6}",sell:4,region:"savanna"},mushroom:{label:"N\u1EA5m th\u01A1m",icon:"\u{1F344}",sell:3,region:"mushroom"},leaf:{label:"L\xE1 phong",icon:"\u{1F341}",sell:2,region:"maple"},shell:{label:"V\u1ECF s\xF2",icon:"\u{1F41A}",sell:2,region:"beach"},starfish:{label:"Sao bi\u1EC3n",icon:"\u2B50",sell:3,region:"beach"},crystal:{label:"Pha l\xEA",icon:"\u{1F48E}",sell:12}},Zv=Object.fromEntries(Object.entries({turtle:["r\xF9a",3],hedgehog:["nh\xEDm",4],monkey:["kh\u1EC9",6],deer:["nai",7],boar:["heo r\u1EEBng",10],buffalo:["tr\xE2u",15],bear:["g\u1EA5u",19],giraffe:["h\u01B0\u01A1u cao c\u1ED5",20],elephant:["voi",26]}).map(([n,[t,e]])=>["meat-"+n,{label:"Th\u1ECBt "+t,icon:"\u{1F969}",sell:e}])),h3={...bs,...Eu,...Zv,...Yv};var $v=6,vr=9,lh=vr+2;var wu=n=>n>=vr,Tu=(n,t)=>wu(t)||t<(n??$v);function Au(n,t){if(!n)return null;let{grow:e,place:i}=bs[n.crop],s=n.auto||i==="tree",r=n.pest?e*n.pest:e,a=Math.min(r,n.growth+Math.max(0,(s?t:Math.min(t,n.wetUntil))-n.at)),o=a>=e,l=!!n.pest&&a>=r;return{growth:a,share:a/e,ripe:o,worm:l,dry:!o&&!s&&t>=n.wetUntil,left:e-a}}function km(n,t,e){if(!n)return e?"sow":null;let i=Au(n,t);return i.ripe?e?"harvest":null:i.worm?"worm":i.dry?"water":null}var rn={net:330,left:190,right:470,top:1520,bottom:1645};var Gm=({x:n,y:t},e=0)=>n>rn.left-e&&n<rn.right+e&&t>rn.top-e&&t<rn.bottom+e;var d3=5*6e4;var hi={deer:{label:"Nai",icon:"\u{1F98C}",region:"pine",likes:"carrot",pace:62,count:3,tall:2.3},bear:{label:"G\u1EA5u n\xE2u",icon:"\u{1F43B}",region:"pine",likes:"berry",pace:40,count:1,tall:2.5,big:!0},monkey:{label:"Kh\u1EC9",icon:"\u{1F412}",region:"bamboo",likes:"corn",pace:75,count:3,tall:1.5},buffalo:{label:"Tr\xE2u",icon:"\u{1F403}",region:"bamboo",likes:"melon",pace:36,count:2,tall:2.1,big:!0},elephant:{label:"Voi",icon:"\u{1F418}",region:"savanna",likes:"melon",pace:40,count:2,tall:3.4,big:!0},giraffe:{label:"H\u01B0\u01A1u cao c\u1ED5",icon:"\u{1F992}",region:"savanna",likes:"sunflower",pace:46,count:2,tall:4.4,big:!0},turtle:{label:"R\xF9a",icon:"\u{1F422}",region:"mushroom",likes:"tomato",pace:18,count:2,tall:.9},hedgehog:{label:"Nh\xEDm",icon:"\u{1F994}",region:"mushroom",likes:"berry",pace:42,count:3,tall:.8},boar:{label:"Heo r\u1EEBng",icon:"\u{1F417}",region:"maple",likes:"pumpkin",pace:58,count:3,tall:1.3}},Io=Object.entries(hi).flatMap(([n,{region:t,count:e}])=>Array.from({length:e},(i,s)=>({id:n+"-"+s,kind:n,region:t})));var Ru=9e3,Vm=(n,t,e)=>xi(n*7919+t*104729+e*31)();function Wm(n,t){let{region:e,kind:i}=Io[n],s=gi[e],r=Vm(n,t,1)*Math.PI*2,a=Math.sqrt(Vm(n,t,2))*(s.r-(hi[i].big?55:20));return{x:s.x+Math.cos(r)*a,y:s.y+Math.sin(r)*a}}function ch(n,t){let e=t+n*2371,i=Math.floor(e/Ru),s=e-i*Ru,r=Wm(n,i),a=Wm(n,i+1),o=Math.hypot(a.x-r.x,a.y-r.y),l=hi[Io[n].kind].pace,c=Math.min(Ru*.8,o/l*1e3),h=Math.min(1,s/c),u=h<1;return{x:r.x+(a.x-r.x)*h,y:r.y+(a.y-r.y)*h,vx:(a.x-r.x)/(o||1),vy:(a.y-r.y)/(o||1),speed:u?o/c*1e3:0}}var Jv=15e4,Cu=(()=>{let n=xi(4711),t=[];for(let[e,{region:i}]of Object.entries(Eu)){if(!i)continue;let s=gi[i];for(let r=0,a=0;a<(i==="beach"?5:9)&&r<400;r++){let o=n()*Math.PI*2,l=60+n()*400,c=Math.round(s.x+Math.cos(o)*l),h=Math.round(s.y+Math.sin(o)*l);i==="beach"&&(h<1450||ys({x:c,y:h})||Gm({x:c,y:h},20)||Math.abs(c-gn.x)<50)||!gm(c,h)||t.some(u=>Math.hypot(u.x-c,u.y-h)<70)||(t.push({x:c,y:h,kind:e,region:i}),a++)}}return t})();function Xm(n,t){let e=Math.floor((t+n*13007)/Jv);return{cycle:e,kind:xi(n*599+e*8191)()<.09?"crystal":Cu[n].kind}}var Ei=(n,t,e,i,s=.16,r=.7,a="#6fb84d")=>[new ce(1,5,3).scale(s,.03,s*.4).translate(s*.8,0,0).rotateZ(r).rotateY(i).translate(n,t,e),a],Ze=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*Math.PI*2,i)),Bi=(n,t,e,i,s=1,r=1,a=1)=>new ce(n,7,5).scale(s,r,a).translate(t,e,i),qm=(n,t)=>()=>Array.from({length:16},(e,i)=>{let s=-.56+i%8*.16,r=i<8?.98:.56;return Ei(s,r,.02,i*2.1,.2,.5-i%3*.5,i%2?n:t)}),Ym=(n,t)=>()=>[[mt(.09,.14,.95,0,.47,0,7),"#94694c"],...[[0,1.62,0,.52],[.4,1.25,.1,.42],[-.4,1.28,-.05,.43],[.05,1.22,.38,.4],[-.05,1.25,-.38,.4]].map(([e,i,s,r],a)=>[new ce(r,9,7).translate(e,i,s),a%2?n:t])],Zm=(n,t,e)=>()=>Ze(9,(i,s)=>{let r=.66-s%3*.06,a=1.08+s%3*.32;return[Bi(.1,Math.sin(i)*r,a,Math.cos(i)*r,1,e,1),s%3?n:t]}),hh=[[0,0]],Kv={carrot:[()=>Ze(7,(n,t)=>Ei(0,.04,0,n,.15,1+t%2*.3,t%2?"#5fae4a":"#7cc65c")),()=>[[new we(.1,.26,7).rotateX(Math.PI).translate(0,.04,0),"#ff8f3a"],[Bi(.1,0,.15,0),"#ff9d4d"]],[[-.42,-.24],[0,-.24],[.42,-.24],[-.42,.24],[0,.24],[.42,.24]]],berry:[()=>Ze(9,(n,t)=>Ei(0,.08,0,n,.17,.35+t%3*.25,t%2?"#58a848":"#78c25a")),()=>Ze(5,n=>[new we(.075,.15,6).rotateX(Math.PI).translate(Math.cos(n)*.22,.12,Math.sin(n)*.22),"#f0455a"]).concat(Ze(5,n=>[new An(.055).translate(Math.cos(n)*.22,.2,Math.sin(n)*.22),"#7cc65c"])),[[-.34,-.2],[.34,-.2],[-.34,.24],[.34,.24]]],tomato:[()=>[[mt(.02,.03,.8,0,.4,0,5),"#b98350"],...Ze(12,(n,t)=>Ei(0,.16+t*.05,0,n*5,.19,.3,t%2?"#58a848":"#74bd57"))],()=>Ze(6,(n,t)=>[Bi(.095,Math.cos(n)*.17,.24+t%3*.19,Math.sin(n)*.17),t%3?"#f2503f":"#ff7a4d"]),[[-.38,-.12],[.05,.16],[.42,-.14]],!0],corn:[()=>[[mt(.035,.05,1.15,0,.57,0,6),"#7cbb52"],...Ze(8,(n,t)=>Ei(0,.15+t*.11,0,n*3,.3,.55,t%2?"#6db24d":"#8bcc62")),[Bi(.05,0,1.18,0),"#f3d98b"]],()=>[0,2.6].flatMap((n,t)=>[[Bi(.08,0,0,0,1,2,1).rotateZ(-.3).translate(.1,.55+t*.2,0).rotateY(n),"#ffd447"],[Bi(.075,0,0,0,1,1.3,1).rotateZ(-.3).translate(.085,.46+t*.2,0).rotateY(n),"#93cf68"]]),[[-.42,-.12],[0,.12],[.42,-.1]],!0],sunflower:[()=>[[mt(.03,.045,1.15,0,.57,0,6),"#6fae4a"],...Ze(5,(n,t)=>Ei(0,.25+t*.15,0,n*2,.24,.3))],()=>[[new Me(.15,.13,.08,11).rotateX(1.1).translate(0,1.2,.06),"#7b4e2e"],...Ze(12,n=>[new An(1).scale(.13,.06,.03).translate(.21,0,0).rotateZ(n).rotateX(-.45).translate(0,1.2,.05),"#ffc928"])],[[-.4,-.1],[.02,.12],[.42,-.12]],!0],pumpkin:[()=>[...Ze(7,(n,t)=>Ei(Math.cos(n)*.15,.1,Math.sin(n)*.15,n,.2,.3,t%2?"#5c9f48":"#78b95a")),[new Kt(.3,.02,4,12).rotateX(Math.PI/2).translate(0,.05,0),"#6fae4a"]],()=>[...Ze(7,n=>[Bi(.17,Math.cos(n)*.13,.2,Math.sin(n)*.13),n>3?"#f58a2e":"#ff9b3d"]),[mt(.025,.045,.14,0,.43,0,5),"#6f8f45"]],[[-.32,0],[.34,.02]]],melon:[()=>Ze(8,(n,t)=>Ei(Math.cos(n)*.2,.08,Math.sin(n)*.2,n,.19,.25,t%2?"#4f9c4a":"#6cb65a")),()=>[[new ce(.27,13,9).scale(1.2,.95,1).translate(0,.23,0),"#4fa252"],...Ze(6,n=>[new Kt(.262,.022,3,9,Math.PI).rotateY(n/2).scale(1.2,.97,1.02).translate(0,.23,0),"#2f7a3d"])],[[-.32,0],[.34,.02]]],sweetpotato:[()=>Ze(9,(n,t)=>Ei(Math.cos(n)*.12,.07,Math.sin(n)*.12,n,.19,.2+t%3*.2,t%3?"#6aa84f":"#9a6aa8")),()=>Ze(3,(n,t)=>[Bi(.095,0,0,0,1.75,1,1).rotateY(n+.4).translate(Math.cos(n)*.2,.07,Math.sin(n)*.2),t?"#c5597c":"#b0486f"]),[[-.4,-.2],[.06,.2],[.42,-.18]]],chili:[()=>[[mt(.02,.03,.42,0,.21,0,5),"#7a9a48"],...Ze(11,(n,t)=>Ei(0,.18+t%4*.09,0,n*3,.2,.35,t%2?"#4f9f48":"#70bb58"))],()=>Ze(7,(n,t)=>[new we(.042,.2,5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(n)*.2,.26+t%3*.1,Math.sin(n)*.2),t%4?"#f03b32":"#ff8a2e"]),[[-.42,-.2],[.02,-.22],[.42,-.16],[-.22,.24],[.24,.24]]],pineapple:[()=>Ze(11,(n,t)=>[new we(.045,.42,4).translate(0,.21,0).rotateZ(-.5-t%3*.28).rotateY(n*2).translate(0,.04,0),t%2?"#5b9d6a":"#7cb87a"]),()=>[[new ce(.15,8,7).scale(1,1.45,1).translate(0,.4,0),"#f2b23a"],...Ze(9,(n,t)=>[new An(.035).translate(Math.cos(n*2)*.145,.3+t%3*.1,Math.sin(n*2)*.145),"#d98a24"]),...Ze(6,(n,t)=>[new we(.035,.26,4).translate(0,.12,0).rotateZ(-.2-t%2*.35).rotateY(n).translate(0,.59,0),"#67ad5c"])],[[-.4,-.1],[.04,.14],[.44,-.12]]],dragonfruit:[()=>[[mt(.05,.06,.85,0,.42,0,6),"#a97a50"],...Ze(7,(n,t)=>[new Kt(.26,.045,4,7,2.5).rotateY(-n).translate(Math.cos(n)*.24,.72+t%2*.08,Math.sin(n)*.24),t%2?"#4fa35c":"#6cbb68"])],()=>Ze(5,(n,t)=>[[Bi(.1,0,0,0,1,1.25,1),"#ff4f93"],...[0,2.1,4.2].map(e=>[new we(.028,.13,4).rotateZ(-.7).rotateY(e).translate(Math.cos(e)*.09,.07,-Math.sin(e)*.09),"#b9e07a"])].map(([e,i])=>[e.translate(Math.cos(n)*.45,.5+t%2*.22,Math.sin(n)*.45),i])).flat(),[[-.34,0],[.36,.02]],!0],lavender:[()=>Ze(8,(n,t)=>[new Me(.008,.014,.4+t%3*.06,3,1,!0).translate(0,.2,0).rotateZ(-.22).rotateY(n),t%2?"#7fae6a":"#94bf7c"]),()=>Ze(8,(n,t)=>[new An(1).scale(.035,.13,.035).translate(0,.46+t%3*.06,0).rotateZ(-.22).rotateY(n),t%3?"#9a7be0":"#b79bf0"]),[[-.44,-.24],[0,-.26],[.44,-.24],[-.44,.24],[0,.22],[.44,.24]]],grape:[qm("#5fa548","#86c25e"),()=>[-.45,-.12,.2,.5].flatMap((n,t)=>Array.from({length:7},(e,i)=>[new to(.055).translate(n+[0,-.06,.06,-.03,.04,0,0][i],.82-[0,0,0,.08,.08,.15,.22][i]-t%2*.3,.1+i%2*.04),i%3?"#7a4fc0":"#9a72dc"])),hh,!0],passion:[qm("#4f9a55","#79bd63"),()=>[[-.48,.82],[-.2,.42],[.05,.86],[.3,.4],[.52,.78]].flatMap(([n,t],e)=>[[Bi(.1,n,t,.11),e%2?"#6f3d86":"#8a4fa0"],[new An(.04).translate(n,t+.1,.11),"#a9cf6a"]]),hh,!0],orange:[Ym("#4f9f48","#6cb65a"),Zm("#ff9a2e","#ffb14d",1),hh,!0],mango:[Ym("#3f8f4c","#5fae5a"),Zm("#ffb52e","#ff8a4d",1.35),hh,!0]};function jv(n){let t=["\u{1F4A7}","\u{1F41B}","\u{1FAB5}","\u{1F331}",...Object.values(bs).map(({icon:u})=>u)],e=Math.ceil(Math.sqrt(t.length)),i=96,s=document.createElement("canvas");s.width=s.height=e*i;let r=s.getContext("2d");r.strokeStyle="#8b6a4c",r.lineWidth=5,r.font="46px system-ui",r.textAlign="center",r.textBaseline="middle",t.forEach((u,f)=>{let d=f%e*i+48,p=Math.floor(f/e)*i+46;r.fillStyle="#fffdf6",r.beginPath(),r.arc(d,p,38,0,7),r.fill(),r.stroke(),r.fillStyle="#4b3a33",r.fillText(u,d,p+4)});let a=new si(s),o=new fn(1,1),l=new Ls(new Float32Array(n*2),2);a.colorSpace=Ve,o.setAttribute("aCell",l);let c=new Oe(o,new Nn({uniforms:{uMap:{value:a},uSide:{value:e},uTime:Qi},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,fragmentShader:`varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; 
#include <colorspace_fragment>
}`}),n);c.frustumCulled=!1,c.renderOrder=4,c.count=0;let h=new Jt;return{mesh:c,begin(){c.count=0},add(u,f,d,p){let y=t.indexOf(u),m=c.count++;l.setXY(m,y%e,Math.floor(y/e)),c.setMatrixAt(m,h.makeTranslation(f,d,p))},end(){c.visible=c.count>0,c.instanceMatrix.needsUpdate=l.needsUpdate=!0}}}function Qv(){let n=new xe,t=oe({vertexColors:!0}),e=(s,r,a)=>{let o=new Tn([new vt(-s/2,0),new vt(s/2,0),new vt(s*.34,r*.62),new vt(0,r),new vt(-s*.34,r*.62)]);return new ai(o,{depth:a,bevelEnabled:!1}).translate(0,0,-a/2)};n.add(new Et(Ft([[Rt(2.7,1.5,1.9,0,.75,0,.08),"#d9594c"],[e(2.7,1.25,1.88).translate(0,1.46,0),"#d9594c"],[Rt(2.8,.16,2,0,.08,0,.05),"#b98a64"],...[-1,1].flatMap(s=>[[Rt(.78,.1,2.2,0,0,0,.04).rotateZ(s*-1.03).translate(s*1.17,1.86,0),"#7c5a56"],[Rt(1.14,.1,2.2,0,0,0,.04).rotateZ(s*-.47).translate(s*.47,2.5,0),"#8f6a64"]]),[Rt(1.02,1.12,.08,0,.58,.95,.03),"#fff6e8"],[Rt(.86,.98,.08,0,.54,.97,.03),"#b9463d"],[Rt(.07,1.24,.06,0,.54,1.01,.02).rotateZ(0),"#fff6e8"],[Rt(.5,.46,.08,0,1.92,.95,.03),"#fff6e8"],[Rt(.36,.32,.08,0,1.92,.97,.03),"#6b4a3f"],...[-1.3,1.3].map(s=>[Rt(.1,1.5,.1,s,.75,.93,.03),"#fff6e8"]),[mt(.56,.6,2.6,2.05,1.3,-.2,18),"#e9eef0"],[new ce(.58,18,9,0,6.3,0,1.6).translate(2.05,2.6,-.2),"#7fb1cf"],...[.6,1.3,2].map(s=>[new Kt(.6,.03,5,24).rotateX(1.571).translate(2.05,s,-.2),"#c5d2d8"]),...[[-1.95,.3,.55],[-2.35,.3,.1],[-2.1,.82,.3]].map(([s,r,a])=>[new Me(.3,.3,.56,14).rotateZ(1.57).translate(s,r,a),"#f0cc6a"])]),t));let i=new Et(Ft([...Ze(4,s=>[Rt(.26,1.1,.05,0,.62,0,.03).rotateZ(s),s%3>1.5?"#fff6e8":"#ffd6c4"]),[kt(.13,0,0,.03,9),"#b98350"]]),t);return i.position.set(2.05,2.75,.5),n.add(i),n.position.set(yt(ji.x),0,_t(ji.y)),{group:n,mill:i}}var tb=(n,t,e,i,s,r)=>new nn(n,t,e).translate(i,s,r),eb=()=>Ft([[mt(.045,.05,1.5,0,.75,0,6),"#a97a50"],[mt(.035,.035,1.2,0,0,0,6).rotateZ(1.571).translate(0,1.02,0),"#a97a50"],[Rt(.5,.56,.26,0,.86,0,.1,1),"#5f9fd0"],...[-.34,.34].map(n=>[Rt(.44,.2,.22,n,1.02,0,.08,1),"#5f9fd0"]),[kt(.24,0,1.4,0,10),"#f4d9a0"],[mt(.42,.44,.04,0,1.55,0,13),"#dcae5c"],[mt(.16,.24,.24,0,1.68,0,10),"#e7bd6c"],...[.09,-.09].map(n=>[kt(.032,n,1.43,.22,5),"#4a3a33"]),[new we(.035,.13,5).rotateX(1.571).translate(0,1.37,.28),"#ff9d4d"],[tb(.13,.13,.03,.12,.8,.14),"#ffd35e"]]);function $m(n,t){let e=new xe,i=oe({vertexColors:!0}),s=oe({vertexColors:!0,sway:.04}),r=Wn(oe({vertexColors:!0,sway:.02,key:"airy"})),a=Ft([[Rt(1.4,.16,1.12,0,.04,0,.07,1),"#ffffff"],...[-.3,0,.3].map(st=>[new Me(.05,.1,1.2,5,1,!0).rotateZ(Math.PI/2).scale(1,.8,1).translate(0,.11,st),"#ffffff"])]),o=Ft([[Rt(5.5,.05,5.45,0,.005,.775,.02),"#d9b878"],...[-1.93,3.48].map(st=>[Rt(5.6,.1,.1,0,.06,st,.04),"#b98350"]),...[-1,1].map(st=>[Rt(.1,.1,5.45,st*2.76,.06,.775,.04),"#b98350"])]),l=un.length*lh,c=new Oe(o,Fi(i),un.length),h=new Oe(a,oe(),un.length*vr),u=new Oe(Ft([[mt(.62,.68,.12,0,.05,0,18),"#ffffff"],[new Kt(.64,.06,5,18).rotateX(Math.PI/2).translate(0,.1,0),"#d8c7a4"]]),h.material,un.length*2);h.receiveShadow=c.receiveShadow=u.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1;let f=new Jt,d=new Fe,p=new L(0,1,0),y=new Xt,m=new L,g=new L,_=(st,Y,at,wt,It,Ct,Ot)=>st.setMatrixAt(Y,f.compose(m.set(at,wt,It),d.setFromAxisAngle(p,Ct),g.setScalar(Ot)));un.forEach((st,Y)=>_(c,Y,yt(st.x),0,_t(st.y),0,1));for(let st of[h,u])for(let Y=0;Y<st.instanceMatrix.count;Y++)st.setColorAt(Y,y);c.computeBoundingSphere(),e.add(c,h,u);let M=(st,Y,at,wt=s)=>{let It=new Oe(st,wt,Y);return It.count=0,It.frustumCulled=!1,It.castShadow=!!at,It.customDepthMaterial=ci.repeated,e.add(It),It},v={};for(let[st,[Y,at,wt,It]]of Object.entries(Kv)){let Ct=(bs[st].place==="tree"?2:vr)*un.length*wt.length,Ot=bs[st].place==="tree"?r:s;v[st]={places:wt,meshes:[M(Ft(Y()),Ct,It,Ot),M(Ft(at()),Ct,!1,Ot)]}}let E=M(Ft([...[-.62,.62].map(st=>[mt(.035,.045,1.15,st,.57,0,6),"#a97a50"]),...[1.06,.62].map(st=>[new Me(.02,.02,1.3,5,1,!0).rotateZ(Math.PI/2).translate(0,st,0),"#c89a66"])]),un.length*vr,!0),b=M(Ft([[mt(.03,.04,.34,0,.17,0,6),"#8fa3b5"],[mt(.09,.05,.06,0,.36,0,8),"#5fb3f0"],[Bi(.045,0,.42,0),"#ff9d4d"]]),un.length*vr),x=new Oe(Ft([[mt(.02,.025,.14,0,.07,0,5),"#8ccb62"],Ei(0,.13,0,.3,.1,.4,"#93d468"),Ei(0,.13,0,3.4,.1,.4,"#93d468")]),s,220);x.count=0,x.frustumCulled=!1;let S=Ft([[mt(.04,.05,.8,0,.4,0,7),"#96633f"],[Rt(1.36,.4,.07,0,.86,0,.05),"#dba872"]]),P=(st,Y,at)=>{let wt=new xe,It=new Et(new fn(1.26,.32));return It.position.set(0,.86,.04),wt.add(new Et(S,i),It),wt.position.set(yt(st),0,_t(Y)),wt.scale.setScalar(at),wt.visible=!1,wt.face=It,e.add(wt),wt},A=un.map(({x:st,y:Y})=>P(st-88,Y-82,1)),R=P(ms.x,ms.top-14,1.25),U=M(eb(),un.length,!0),N=jv(l);U.geometry.scale(.9,.9,.9),e.add(N.mesh);let{group:k,mill:W}=Qv();e.add(x,k),k.traverse(st=>{st.isMesh&&(st.castShadow=!0)});let O={pinecone:n.geometry["prop-pinecone"],mushroom:n.geometry["prop-morel"],bamboo:Ft([[new we(.13,.4,9).translate(0,.2,0),"#b9d98a"],[new we(.14,.22,9).translate(0,.11,0),"#a5764c"],[new we(.1,.24,8).translate(.15,.12,.04),"#c8e29a"]]),feather:Ft([[new ce(1,9,7).scale(.09,.3,.03).rotateZ(-.4).translate(.05,.32,0),"#7fc3e8"],[new ce(1,9,7).scale(.05,.2,.035).rotateZ(-.4).translate(.07,.37,.01),"#fff3c4"],[mt(.012,.012,.3,0,0,0,5).rotateZ(-.4).translate(-.06,.1,0),"#fffaf0"]]),leaf:Ft([...[-1.1,-.55,0,.55,1.1].map((st,Y)=>[new we(.09,.3-Math.abs(Y-2)*.05,4).scale(1,1,.25).translate(0,.15,0).rotateZ(st).translate(0,.16,0),Y%2?"#f0683a":"#e44c35"]),[mt(.014,.014,.18,0,.09,0,5),"#a4532f"]]),shell:Ft([...[-2,-1,0,1,2].map(st=>[new ce(1,8,6).scale(.055,.19-Math.abs(st)*.018,.07).translate(0,.15,0).rotateZ(st*-.36).translate(0,.03,0),st%2?"#ffb7a3":"#ffe1d2"]),[kt(.07,0,.05,0,8),"#ff9d86"]]),starfish:Ft([...[0,1,2,3,4].map(st=>[new we(.075,.26,7).scale(1,1,.6).translate(0,.14,0).rotateZ(st*1.2566),st%2?"#ff9a4d":"#ff8438"]),[kt(.095,0,0,0,9).scale(1,1,.7),"#ffb066"],...[0,1,2,3,4].map(st=>[kt(.018,Math.sin(st*-1.2566)*.13,Math.cos(st*1.2566)*.13,.045,5),"#fff0d8"])].map(([st,Y])=>[st.translate(0,.24,0),Y])),crystal:Ft([[new An(.17).scale(.75,1.5,.75).translate(0,.26,0),"#8fe3ff"],[new An(.1).scale(.8,1.4,.8).rotateZ(-.4).translate(.16,.13,.03),"#c6a8ff"],[new An(.09).scale(.8,1.3,.8).rotateZ(.5).translate(-.15,.11,.05),"#a8f0ff"]])},V=oe({vertexColors:!0,rim:.6}),H=Cu.map(st=>{let Y=new Et(O[st.kind],V);return Y.position.set(yt(st.x),0,_t(st.y)),Y.castShadow=!0,t.add(Y),Y});t.add(e);let D=0,q=(st,Y,at)=>Math.abs(st-at.x)<Math.max(7+Math.max(0,at.z-Y)*.4,at.reach??0)&&Y-at.z<5.5&&at.z-Y<Math.max(13.5,at.reach??0);function it(st,Y,at,wt){let It=0,Ct=0,Ot=0,ie=0,Vt=0,te=0,me=Object.fromEntries(Object.keys(v).map(gt=>[gt,0]));A.forEach(gt=>{gt.visible=!1}),N.begin();let ut=new Map(st.fields.map(gt=>[gt.field,gt]));for(let gt=0;gt<un.length;gt++){let{id:Z,beds:ct=[],open:Q,sprinklers:xt=[],scarecrow:ft}=ut.get(gt)??{},At=Z===at&&Z!==void 0;A[gt].visible=Z!==void 0&&q(yt(un[gt].x),_t(un[gt].y),wt),ft&&_(U,te++,yt(un[gt].x+96),0,_t(un[gt].y-84),-.25,.8);for(let Pt=0;Pt<lh;Pt++){let Ht=nu(gt,Pt),z=yt(Ht.x),qt=_t(Ht.y),Qt=wu(Pt);if(!q(z,qt,wt)||!Tu(Q,Pt)&&!(At&&Pt===Q))continue;let Yt=ct[Pt],bt=Au(Yt,Y),Te=Qt?u:h,jt=Qt?Ot++:Ct++,le=!Tu(Q,Pt);if(_(Te,jt,z,le?-.06:0,qt,0,1),Te.setColorAt(jt,y.set(Qt&&At?"#f0b04c":le?"#cbb98a":Yt?Yt.fed?bt.dry?"#8a5f45":"#67442f":bt.dry?"#b07b50":"#83593e":At?"#b98358":"#c0946a")),le){N.add("\u{1FAB5}",z,.75,qt);continue}if(!Qt&&xt.includes(Pt)&&_(b,Vt++,z+.62,.1,qt-.46,0,1),!Yt){Qt&&At&&N.add("\u{1F331}",z,.8,qt);continue}let{place:I}=bs[Yt.crop],{places:w,meshes:K}=v[Yt.crop],Mt=Yt.times>0;I==="vine"&&_(E,ie++,z,.1,qt,0,1),w.forEach(([Lt,ot],lt)=>{let Nt=(gt*lh+Pt)*1.3+lt*2.1,Zt=["sunflower","grape","passion"].includes(Yt.crop)?0:Nt;if(bt.share<.16&&!Mt){It<220&&_(x,It++,z+Lt,.14,qt+ot,Nt,(.7+bt.share*4)*(Qt?2:1));return}let B=(Mt?1:.38+.62*Math.min(1,bt.share*1.08))*(Qt?.76:1),C=me[Yt.crop]++,F=Yt.big&&bt.ripe&&!lt?1.9:1;_(K[0],C,z+Lt,.13,qt+ot,Zt,B),_(K[1],C,z+Lt,.13,qt+ot,Zt,B*F*Math.min(1,Math.max(.001,(bt.share-.55)/.42)))});let dt=km(Yt,Y,At),Dt={water:"\u{1F4A7}",worm:"\u{1F41B}",harvest:bs[Yt.crop].icon}[dt];Dt&&N.add(Dt,z,Qt?1.95:1.25,qt)}}N.end();for(let[gt,{meshes:Z}]of Object.entries(v))for(let ct of Z)pt(ct,me[gt]);for(let[gt,Z]of[[x,It],[h,Ct],[u,Ot],[E,ie],[b,Vt],[U,te]])pt(gt,Z);h.instanceColor.needsUpdate=u.instanceColor.needsUpdate=!0}function pt(st,Y){st.count=Y,st.visible=Y>0,st.instanceMatrix.needsUpdate=!0}return{refresh(){D=0},update(st,Y,at,wt,It,Ct){let Ot=e.visible=at.z>0&&at.z<38&&at.x>-28&&at.x<32||at.reach>40;if(W.rotation.z=st/1400,Ot&&st-D>400){D=st,it(wt,Y,Ct,at),R.visible=q(R.position.x,R.position.z,at),R.face.text||(R.face.text="\u{1F34A} V\u01B0\u1EDDn c\xE2y",R.face.material=Ws(R.face.text,{width:320,height:80,font:"bold 38px system-ui"}));for(let{id:ie,field:Vt}of wt.fields){let te=ie===Ct?"\u2B50 V\u01B0\u1EDDn c\u1EE7a b\u1EA1n":It.get(ie)??"",{face:me}=A[Vt];me.text!==te&&(me.text=te,me.material.map?.dispose(),me.material.dispose(),me.material=Ws(te,{width:320,height:80,font:"bold 38px system-ui"}))}}H.forEach((ie,Vt)=>{let{x:te,z:me}=ie.position;if(Math.abs(te-at.x)>17||Math.abs(me-at.z)>20){ie.visible=!1;return}let{cycle:ut,kind:gt}=Xm(Vt,Y);ie.visible=wt.taken[Vt]!==ut,ie.geometry=O[gt],ie.position.y=.06+Math.abs(Math.sin(st/420+Vt))*.09,ie.rotation.y=st/1300+Vt,ie.scale.setScalar(gt==="crystal"?1.5:1.35)})}}}var nb=900;var Jm=n=>n/nb*1e3;function Km(n,t,e){if(e?.down!==void 0&&t>=e.down&&t<e.back)return{...ch(n,t),speed:0,gone:!0};let i=t<e?.flee?.start&&e.flee.before?e.flee.before:e?.flee;if(!i||t<i.start||t>=i.back)return ch(n,t);let s=t<i.end,r=s?i.to:ch(n,i.back),a=s?i:i.to,o=s?i.start:i.end,l=s?i.end:i.back,c=(t-o)/(l-o),h=Math.hypot(r.x-a.x,r.y-a.y);return{x:a.x+(r.x-a.x)*c,y:a.y+(r.y-a.y)*c,vx:(r.x-a.x)/(h||1),vy:(r.y-a.y)/(h||1),speed:h/(l-o)*1e3,scared:s}}var ib={elephant:{neck:[0,1.95,.62],legs:[.5,1,.52,-.68],eyes:[.36,.36,.84,.1],blush:[.52,.06,.74]},giraffe:{neck:[0,2.05,.5],legs:[.27,1.36,.42,-.6],eyes:[.24,1.82,.6,.085],blush:[.26,1.62,.66]},deer:{neck:[0,1.14,.42],legs:[.2,.7,.32,-.38],eyes:[.21,.57,.42,.07],blush:[.27,.43,.38]},bear:{neck:[0,1.38,.62],legs:[.42,.7,.42,-.58],eyes:[.26,.3,.74,.075],blush:[.42,.1,.62]},buffalo:{neck:[0,1.18,.72],legs:[.36,.6,.42,-.62],eyes:[.24,.2,.68,.075],blush:[.36,-.02,.56]},monkey:{neck:[0,.92,.04],legs:[.15,.36,.02,.02],eyes:[.12,.3,.37,.062],blush:[.24,.16,.34]},turtle:{neck:[0,.3,.5],legs:[.36,.18,.34,-.34],eyes:[.14,.31,.54,.055],blush:[.2,.2,.5]},hedgehog:{neck:[0,.3,.26],legs:[.2,.13,.2,-.2],eyes:[.115,.17,.3,.045],blush:[.18,.08,.26]},boar:{neck:[0,.78,.46],legs:[.24,.38,.3,-.4],eyes:[.18,.22,.53,.058],blush:[.29,.06,.46]}},jm=(n,t,e,i)=>new ce(n,12,9).translate(t,e,i);function Qm(n,t){let e=Wn(oe({vertexColors:!0,rim:.3})),i=Io.map(({id:s,kind:r},a)=>{let o=ib[r],l=new xe,c=A=>n.geometry["beast-"+r+"-"+A],h=(A,R)=>{let U=new Et(c(A),e);return U.castShadow=!0,R.add(U),U},u=h("body",l),f=h("head",l);f.position.set(...o.neck);let[d,p,y,m]=o.eyes,[g,_,M]=o.blush,v=new Et(_s("eyes-"+r,()=>[1,-1].flatMap(A=>[[jm(m,A*d,p,y).scale(1,1,1),"#33262b"],[jm(m*.36,A*d-m*.25,p+m*.42,y+m*.78),"#ffffff"],[new ce(1,10,6).scale(m*1.1,m*.65,m*.5).translate(A*g,_,M),"#ff9d94"]])),e);f.add(v);let[E,b,x,S]=o.legs,P=(r==="monkey"?[[1,x],[-1,x]]:[[1,x],[-1,x],[1,S],[-1,S]]).map(([A,R])=>{let U=h("leg",l);return U.position.set(A*E,b,R),U});return l.scale.setScalar({elephant:1.12,giraffe:1.05,bear:1.08,turtle:1.1}[r]??1),l.visible=!1,t.add(l),{id:s,kind:r,index:a,root:l,body:u,head:f,legs:P,heading:a,phase:0,happy:0,look:0}});return{list:i,cheer(s,r){let a=i.find(o=>o.id===s);return a&&(a.happy=r+2200),a},update(s,r,a,o,l,c,h,u){for(let f of i){let d=Km(f.index,a,h.beasts[f.id]),p=yt(d.x),y=_t(d.y),{root:m,head:g,legs:_,kind:M}=f;if(f.x=d.x,f.y=d.y,m.visible=!d.gone&&Math.abs(p-o.x)<20&&Math.abs(y-o.z)<24,u(f.id,a)&&m.visible&&(f.born=r),!m.visible)continue;let{tall:v,big:E}=hi[M],b=d.speed>0,x=r<f.happy,S=l&&Math.hypot(l.x-d.x,l.y-d.y)<170,P=b?Math.atan2(d.vx,d.vy):x&&l?Math.atan2(l.x-d.x,l.y-d.y):f.heading;f.heading+=Math.atan2(Math.sin(P-f.heading),Math.cos(P-f.heading))*(1-Math.exp(-s*(E?3.5:7))),f.phase+=s*(b?d.speed/(E?9:6.5):0);let A=Math.sin(f.phase),R=r/1e3+f.index*1.7;_.forEach((H,D)=>{H.rotation.x+=((b?A*(D===0||D===3?.5:-.5):0)-H.rotation.x)*Math.min(1,s*12)});let U=x?Math.abs(Math.sin(r/150))*(E?.12:.3):b?Math.abs(A)*.04:0;m.position.set(p,U,y),m.rotation.set(0,f.heading,b?A*.025:0);let N=(r-(f.born??-9999))/420,k=f.size??=m.scale.x;m.scale.setScalar(k*(N<1?Math.max(.05,N*(2-N)):1));let W=1+Math.sin(R*2)*.012;f.body.scale.set(W,W,1);let O=S&&!b?Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(Math.atan2(l.x-d.x,l.y-d.y)-f.heading),Math.cos(Math.atan2(l.x-d.x,l.y-d.y)-f.heading)))):Math.sin(R*.6)*.25;f.look+=(O-f.look)*Math.min(1,s*4);let V=!b&&!S&&Math.sin(R*.35)>.55&&M!=="monkey"&&M!=="giraffe"?.45:0;g.rotation.y=f.look,g.rotation.x+=((x?-.18+Math.sin(r/110)*.12:V+Math.sin(R*1.3)*.03)-g.rotation.x)*Math.min(1,s*5),g.rotation.z=x?Math.sin(r/130)*.1:0,c.add(p,y,E?1.25:v>1.2?.62:.5)}}}}var fh={puff:130,heart:48,flake:180};function uh(n,t){let e=new fn(.11,.07),i={puff:new Oe(new ce(.1,9,7),oe({rim:.1}),fh.puff),heart:new Oe(n.geometry["prop-heart"],new Ye({vertexColors:!0}),fh.heart),flake:new Oe(e,new Ye({side:En}),fh.flake)},s={puff:[],heart:[],flake:[]};for(let d of Object.values(i))d.count=0,d.frustumCulled=!1,d.instanceMatrix.setUsage(_o),t.add(d);let r=new Jt,a=new Fe,o=new kn,l=new L,c=new L,h=new Xt;function u(d,p,y,m,{vx:g=0,vy:_=0,vz:M=0,life:v=1,size:E=1,color:b="#ffffff",gravity:x=0,drag:S=0,grow:P=0}={}){s[d].length>=fh[d]&&s[d].shift(),s[d].push({x:p,y,z:m,vx:g,vy:_,vz:M,life:v,age:0,size:E,color:b,gravity:x,drag:S,grow:P,spin:Math.random()*6})}let f=d=>(Math.random()-.5)*2*d;return{add:u,dust(d,p){u("puff",d+f(.06),.06,p+f(.06),{vx:f(.25),vy:.35,vz:f(.25),life:.42,size:.55,color:"#f7e8c4",grow:.8})},burst(d,p,y,m,g=9){for(let _=0;_<g;_++)u("puff",d,p,y,{vx:f(1.7),vy:.5+Math.random()*1.6,vz:f(1.7),life:.5+Math.random()*.35,size:.5+Math.random()*.5,color:m[_%m.length],gravity:3.4})},hearts(d,p,y,m=1){for(let g=0;g<m;g++)u("heart",d+f(.45),p+Math.random()*.3,y+f(.3),{vx:f(.15),vy:.75+Math.random()*.5,life:1.15+Math.random()*.5,size:.5+Math.random()*.4})},confetti(d,p,y,m=3){let g=["#ff7b8e","#ffd24d","#61c6a8","#7fb1f2","#c792ea"];for(let _=0;_<m;_++)u("flake",d+f(.7),p+Math.random()*.4,y+f(.5),{vx:f(.9),vy:1.5+Math.random()*1.6,vz:f(.9),life:1.7,size:1,color:g[Math.floor(Math.random()*5)],gravity:2.6,drag:1.4})},petal(d,p,y){u("flake",d,p,y,{vx:-.35-Math.random()*.3,vy:-.42,vz:.15+Math.random()*.2,life:6,size:1.1,color:Math.random()>.5?"#ffc4d5":"#ffe3eb"})},clear(){for(let d of Object.values(s))d.length=0},update(d){for(let[p,y]of Object.entries(s)){let m=i[p];if(m.visible=y.length>0,!!m.visible){for(let g=y.length-1;g>=0;g--){let _=y[g];if(_.age+=d,_.age>=_.life||_.y<-.05){y.splice(g,1);continue}_.vy-=_.gravity*d;let M=Math.exp(-_.drag*d);_.vx*=M,_.vz*=M,_.drag&&(_.vy*=M),_.x+=_.vx*d,_.y+=_.vy*d,_.z+=_.vz*d}y.forEach((g,_)=>{let M=g.age/g.life,v=g.size*(1+g.grow*M)*Math.min(1,M*9,(1-M)*3.2);p==="flake"?o.set(g.spin+g.age*3.1,g.spin*2+g.age*2.3,g.age):p==="heart"?o.set(-.5,Math.sin(g.age*3+g.spin)*.5,0):o.set(0,0,0),m.setMatrixAt(_,r.compose(l.set(g.x,g.y,g.z),a.setFromEuler(o),c.setScalar(Math.max(.001,v)))),p!=="heart"&&m.setColorAt(_,h.set(g.color))}),m.count=y.length;for(let g of[m.instanceMatrix,m.instanceColor])g&&(g.clearUpdateRanges(),g.addUpdateRange(0,y.length*g.itemSize),g.needsUpdate=!0)}}}}}var $e=(n,t,e,i,s,r)=>{n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fillStyle=r,n.fill()};function xa(n,t,e){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function br(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s+=3)n.bezierCurveTo(...t.slice(s,s+3).flat());n.lineCap="round",n.lineWidth=e,n.strokeStyle=i,n.stroke()}var k3=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");function t0(n,t,e,i,s){n.save(),n.translate(e,i),n.scale(s/48,s/48);let r="#443d32",a="#e6b954",o="#c95d47",l="#59845d";if(t==="bau")br(n,[[0,-12],[-3,-18],[5,-20],[9,-17]],2.6,l),$e(n,5,-16,4,2,l),$e(n,0,-6,7,7,"#b3974e"),$e(n,0,7,11,10,"#cfab54"),$e(n,-2,-7,4,5,"#e4c572"),$e(n,-3,5,5,6,"#e9cb74");else if(t==="cua"){for(let c of[-1,1]){for(let h of[1,6,10])br(n,[[c*7,4],[c*12,3],[c*15,h],[c*17,h+3]],2,o);$e(n,c*13,-7,5,5,o),xa(n,[[c*17,-7],[c*18,-16],[c*12,-10]],o),xa(n,[[c*13,-9],[c*10,-15],[c*10,-8]],o)}$e(n,0,2,12,8,o),$e(n,-2,0,7,4,"#df8060");for(let c of[-4,4])$e(n,c,-5,1.6,1.8,r)}else if(t==="tom"){br(n,[[-12,-8],[5,-16],[22,3],[6,12]],7,"#d97f66");for(let[c,h]of[[0,-7],[6,-5],[10,0],[11,5]])$e(n,c,h,1.2,2.5,"#b9654f");xa(n,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],o),$e(n,-10,-7,5,4,"#e69578"),$e(n,-12,-8,1.2,1.2,r),br(n,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,o)}else if(t==="ca")xa(n,[[-8,0],[-18,-8],[-17,8]],"#458579"),xa(n,[[-3,-5],[2,-14],[6,-6]],"#538b7c"),$e(n,2,0,13,8,"#75a894"),$e(n,6,2,7,4,"#b5cba3"),$e(n,8,-2,1.8,1.8,r);else if(t==="ga"){for(let c of[-13,-9,-5])$e(n,c,-3+c/4,3,7,l);$e(n,-1,3,11,8,"#cb8954"),$e(n,-4,1,6,4,"#e0ae65"),$e(n,8,-5,6,7,"#edc680"),$e(n,8,-12,5,2.7,o),xa(n,[[13,-6],[19,-4],[13,-2]],a),$e(n,10,-7,1.2,1.2,r);for(let c of[-3,3])br(n,[[c,9],[c,12],[c,12],[c+2,14]],1.8,r)}else{for(let c of[-1,1])br(n,[[c*5,-6],[c*7,-9],[c*13,-13],[c*12,-18]],2.4,"#835d42"),br(n,[[c*8,-10],[c*8,-12],[c*7,-14],[c*7,-16]],2,"#835d42"),$e(n,c*9,-3,5,3,"#bc885b");$e(n,0,3,8,11,"#c39764"),$e(n,0,9,5,4,"#ebd0a0");for(let c of[-3,3])$e(n,c,1,1.3,1.6,r);$e(n,0,8,2,1.6,r)}n.restore()}var Pu=760,Lo=390;var sb={"\u{1FA74}":"slipper","\u{1F97E}":"boot","\u{1FAA5}":"plunger","\u{1FAA3}":"bucket","\u{1F4A9}":"poop"},e0={"\u{1F41F}":[".24,.52,.78",".86,.96,1."],"\u{1F38F}":[".86,.13,.12","1.,.9,.84"],"\u{1F420}":["1.,.5,.08","1.,.93,.5"]},dh;function n0(n){if(dh)return dh;let t=oe({vertexColors:!0}),e=new Map,i=new Et(Ft([[mt(.016,.028,1.25,0,.62,0,7),"#b87f4c"],[mt(.036,.036,.2,0,.06,0,8),"#6b4a35"],[kt(.045,.05,.22,0,8),"#e2e2ea"]]),t),s=new Et(Ft([[mt(.075,.04,.8,0,.4,0,9),"#b98350"],[kt(.076,0,.8,0,9),"#cb9762"]]),t),r=new Et(Ft([[mt(.15,.17,.26,0,.1,0,14),"#6fc0e0"],[mt(.16,.16,.03,0,.23,0,14),"#a5e0f2"],[mt(.022,.035,.34,0,0,0,7).rotateX(.95).translate(0,.14,.27),"#5aa9cb"],[mt(.07,.04,.05,0,0,0,10).rotateX(.95).translate(0,.25,.42),"#a5e0f2"],[new Kt(.12,.02,6,16,Math.PI).rotateY(Math.PI/2).translate(0,.24,0),"#ffd35e"]]),t),a=new Et(Ft([[mt(.19,.14,.2,0,.1,0,12),"#d9a45f"],[mt(.2,.2,.035,0,.2,0,12),"#b98048"],[new Kt(.17,.02,6,16,Math.PI).translate(0,.2,0),"#b98048"],[kt(.08,.07,.24,.03,8),"#f2503f"],[kt(.075,-.07,.24,.05,8),"#ff9b3d"],[kt(.07,0,.25,-.07,8),"#8fcb61"]]),t),o=new Et(Ft([...[0,1,2,3,4].map(u=>[new ce(.09,9,7).scale(1,.5,1).translate(Math.cos(u*1.257)*.1,0,Math.sin(u*1.257)*.1),"#ff9dbb"]),[kt(.065,0,.03,0,9),"#ffd75e"]]),t),l=new Et(Ft([[mt(.022,.022,.24,0,.14,0,7),"#f0a83e"],[new we(.022,.06,7).rotateX(Math.PI).translate(0,-.01,0),"#4b3a33"]]),t),c=new Et(Ft([[Rt(.34,.02,.22,0,0,0,.008),"#fff6de"],...[-.1,0,.1].map(u=>[Rt(.07,.012,.15,u,.012,0,.004),"#e88b72"])]),t),h=new Et(Ft([[new Kt(.5,.028,6,20,2.3).rotateZ(-1.15),"#a8623a"],[new Kt(.5,.04,6,5,.4).rotateZ(-.2),"#5b3a2a"],[mt(.006,.006,.92,.2,0,0,4),"#fffaf0"],...[-1,1].map(u=>[kt(.04,.2,u*.455,0,7),"#ffd35e"])]),t);return dh={paint:t,rod:i,bow:h,club:s,can:r,blossom:o,pen:l,ticket:c,make(u){if(u==="\u{1F9FA}")return a.clone();if(u==="\u{1F338}"||u==="flower")return o.clone();let f={slipper:"slipper",poop:"poop"}[u]??sb[u];if(f)return new Et(n.geometry["prop-"+f],t);let d=e0[u]?u:"\u{1F420}";if(!e.has(d)){let[p,y]=e0[d];e.set(d,oe({vertexColors:!0,paint:`float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${p}), vec3(${y}), smoothstep(.36, .66, pale));`}))}return new Et(n.geometry["prop-fish"],e.get(d))}},dh}var Xs={carry:n=>(n.rotation.set(1.15,.3,0),n.position.set(.02,.04,.2),n.scale.setScalar(1.45),n),haul:n=>(n.rotation.set(0,0,-.2),n.position.set(.06,-.34,0),n.scale.setScalar(1.35),n),rod:n=>(n.rotation.set(2.18,0,0),n.position.set(-.06,0,0),n),can:n=>(n.rotation.set(1.3,0,0),n.position.set(-.05,-.02,.12),n.scale.setScalar(1.35),n),club:n=>(n.rotation.set(2.5,0,0),n),bow:n=>(n.setRotationFromMatrix(new Jt().makeBasis(new L(0,-1,0),new L(0,0,1),new L(-1,0,0))),n.position.set(0,.6,.02),n.scale.setScalar(1.3),n),pen:n=>(n.rotation.set(.9,0,.4),n.position.set(-.05,-.02,.08),n)};var rb=["\u2660","\u2663","\u2666","\u2665"],ab=["3","4","5","6","7","8","9","10","J","Q","K","A","2"],qs=.62;function ph(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new si(i);return s.colorSpace=Ve,s.anisotropy=4,s}function ob(){let n=new Tn,t=.29,e=.41,i=.045;n.moveTo(-t+i,-e),n.lineTo(t-i,-e),n.quadraticCurveTo(t,-e,t,-e+i),n.lineTo(t,e-i),n.quadraticCurveTo(t,e,t-i,e),n.lineTo(-t+i,e),n.quadraticCurveTo(-t,e,-t,e-i),n.lineTo(-t,-e+i),n.quadraticCurveTo(-t,-e,-t+i,-e);let s=new eo(n,4),r=s.attributes.uv,a=s.attributes.position;for(let u=0;u<r.count;u++)r.setXY(u,(a.getX(u)+t)/(2*t),(a.getY(u)+e)/(2*e));let o=s.clone().rotateY(Math.PI),l=(u,f)=>{u.fillStyle=f,u.fillRect(0,0,128,180)},c=new Ye({map:ph(128,180,u=>{l(u,"#fff6df"),u.fillStyle="#d9606b",u.beginPath(),u.roundRect(9,9,110,162,12),u.fill(),u.fillStyle="#f2a0a4";for(let f=0;f<6;f++)for(let d=0;d<4;d++)u.beginPath(),u.arc(26+d*25,27+f*25,6,0,7),u.fill();u.fillStyle="#fff6df",u.beginPath(),u.arc(64,90,25,0,7),u.fill(),u.fillStyle="#d9606b",u.font="34px system-ui",u.textAlign="center",u.fillText("\u273F",64,102)})}),h=new Map;return u=>{if(u!==void 0&&!h.has(u)){let y=ab[Math.floor(u/4)],m=rb[u%4];h.set(u,new Ye({map:ph(128,180,g=>{l(g,"#fffdf6"),g.strokeStyle="#dcc7a0",g.lineWidth=5,g.strokeRect(2,2,124,176),g.fillStyle=u%4>1?"#d63a45":"#2c3444",g.textAlign="center",g.font="bold 58px Georgia, serif",g.fillText(y,40,58,64),g.font="74px system-ui",g.fillText(m,78,150)})}))}let f=new xe,d=new Et(s,u===void 0?c:h.get(u)),p=new Et(o,c);return d.position.z=.004,f.add(d,p),f}}function i0({library:n,items:t,contactShadows:e,lights:i}){let s=new Is;i(s).position.set(-4,7,7);let a=new bn(30,Pu/Lo,.5,60);a.position.set(0,4.9,10.4),a.lookAt(0,.62,0),a.updateMatrixWorld();let o=e(s,12),l=uh(n,s),c=ob(),h=new xe,u=new xe;s.add(h,u);let f=oe({vertexColors:!0}),d=new Oe(Ft([[new ce(.62,26,10).scale(1,.16,1),"#ffffff"]]),oe({rim:.1}),8);d.frustumCulled=!1,s.add(d);let p=new Map,y=new Map,m=[],g=new ar,_=new L,M=new Jt,v,E=[],b,x=new Map,S=1,P=new L,A=1,R=!1,U="",N=[],k,W,O=[],V="",H=0,D,q;function it(Z,ct,Q){return g.setFromCamera(new vt(Z/Pu*2-1,1-ct/Lo*2),a),g.ray.intersectPlane(new zn(new L(0,1,0),-Q),new L)}function pt(){if(h.clear(),!v)return;let Z=Rn[v].color,ct=it(380,120,qs),Q=it(380,{baucua:338,loto:252}[v]??304,qs);P=ct.clone().lerp(Q,.5);let xt=(Q.z-ct.z)/2,ft=P.clone().project(a),At=it(v==="baucua"?606:590,(1-ft.y)/2*Lo,qs).x,Pt=new Xt(Z),Ht="#"+Pt.clone().lerp(new Xt("#fff"),.28).getHexString(),z=new Et(Ft([[mt(1,1.01,.14,0,0,0,64),"#b77a4a"],[mt(1.015,1.015,.05,0,.05,0,64),"#dca56c"],[mt(.94,.94,.02,0,.075,0,64),Ht],[mt(.925,.925,.022,0,.076,0,64),Z],[mt(.8,.8,.024,0,.0765,0,64),Ht],[mt(.79,.79,.026,0,.0768,0,64),Z],[mt(.3,.4,.55,0,-.32,0,24),"#8f5d3a"]]),f);z.scale.set(At,1,xt),z.position.set(P.x,qs-.09,P.z),h.add(z);let qt=it(380,96,0),Qt=it(380,378,0),Yt=new Et(Ft([[mt(1,1.012,.1,0,-.08,0,72),"#7fa25f"],[mt(.985,.985,.02,0,-.032,0,72),"#f7eccb"],[mt(.93,.93,.02,0,-.024,0,72),"#a9c481"],[mt(.915,.915,.02,0,-.016,0,72),"#dfe5b3"]]),f),bt=qt.z+(Qt.z-qt.z)/2,Te=new L(0,0,bt).project(a);if(Yt.scale.set(it(738,(1-Te.y)/2*Lo,0).x,1,(Qt.z-qt.z)/2),Yt.position.z=bt,h.add(Yt),A=Math.min(1.25,At/3),v==="baucua"){D??=new Mi(n,"panda",{seed:8}),D.dress({hat:"cone",top:"vest"});let jt=it(380,122,0);D.root.position.set(jt.x,.12,jt.z),D.root.scale.setScalar(S*.96),s.add(D.root);let le=it(380,158,qs),I=new Et(Ft([[mt(.62,.5,.07,0,.03,0,32),"#fff2d8"],[mt(.55,.55,.02,0,.07,0,32),"#e9cfa1"]]),f);I.position.copy(le),h.add(I),q=new Et(Ft([[new ce(.5,26,13,0,Math.PI*2,0,Math.PI/2),"#da5e4b"],[new Kt(.49,.04,8,32).rotateX(Math.PI/2),"#f4c65f"],[kt(.09,0,.53,0),"#f4c65f"]]),f),q.userData.home=le,h.add(q)}else D?.root.removeFromParent(),q=null}function st(){a.updateMatrixWorld();let Z=it(380,318,0),ct=Z.clone().applyMatrix4(a.matrixWorldInverse).z;S=.275*2*-ct*Math.tan(a.fov/2*Math.PI/180)/1.9,x=new Map(E.map(Q=>{let xt=it(Q.x,Q.y,0),ft=Q.y>300;return[Q.id,{x:xt.x,z:xt.z,heading:ft?Q.x>380?-.75:.75:Math.atan2(-xt.x*.75,3.4-xt.z*.4)}]})),pt(),U=V="",k=void 0}let Y=Z=>(y.has(Z)||y.set(Z,{}),y.get(Z));function at(){y.clear();for(let Z of m)Z.mesh?.removeFromParent();m.length=0,u.clear(),N=[],O=[],W=null,U=V="",k=void 0}function wt(Z,ct,Q){(v!==Z||b?.round!==Q?.round)&&at();let xt=Z+JSON.stringify(ct.map(({id:At,x:Pt,y:Ht})=>[At,Pt,Ht])),ft=xt!==wt.layout;if(wt.layout=xt,v=Z,E=ct,b=Q,!v){for(let At of p.values())At.dispose();p.clear(),l.clear();return}ft&&st()}function It(Z,ct){if(!E.some(xt=>xt.id===Z.id))return;let Q=Y(Z.id);if((Z.kind==="slam"||Z.kind==="draw")&&(Q.motion={start:ct,kind:Z.kind}),Z.kind==="draw"&&m.push({icon:"card",target:Z.id,at:ct,duration:420,arc:.8}),Z.kind==="mark"&&(Q.writing=ct+850),Z.kind==="emoji"&&(Q.emoji={value:Z.value,until:ct+2450,since:ct}),Z.kind==="deal"){let xt=Math.min(13,Z.count);Q.dealing=ct+650+xt*Z.targets.length*27;for(let ft=0;ft<xt;ft++)Z.targets.forEach((At,Pt)=>m.push({icon:"card",id:Z.id,target:At,at:ct+130+(ft*Z.targets.length+Pt)*27,duration:370,arc:.55}))}Z.kind==="kinh"&&(Q.cheering=ct+1350,Q.since=ct,Z.targets.forEach((xt,ft)=>m.push({icon:"poop",id:Z.id,target:xt,at:ct+410+ft*410,duration:450,arc:1.3,hit:"poop"}))),Z.kind==="prank"&&Object.hasOwn(mr,Z.action)&&(Q.toss=ct,m.push({icon:Z.action,id:Z.id,target:Z.target,at:ct+120,duration:470,arc:1.4,hit:Z.action}))}function Ct(Z){let ct=v==="tienlen"&&b?.last?.cards||[],Q=ct.join();if(Q!==U){U=Q;for(let Ht of N)Ht.mesh.removeFromParent();let xt=x.get(b?.last?.id)??{x:0,z:3},ft=1.4*A*Math.min(1,2/a.aspect),At=it(380,228,qs),Pt=Math.min(.5*ft,4.4*A/Math.max(1,ct.length));N=ct.map((Ht,z)=>{let qt=c(Ht),Qt=z-(ct.length-1)/2;return u.add(qt),{mesh:qt,from:xt,size:ft,x:At.x+Qt*Pt,z:At.z+Math.abs(Qt)*.015,tilt:-Qt*.035,order:z,at:Z+z*28}})}for(let xt of N){let ft=Math.min(1,Math.max(0,(Z-xt.at)/330)),At=1-(1-ft)**3;xt.mesh.position.set(xt.from.x+(xt.x-xt.from.x)*At,qs+.26*xt.size+xt.order*.006+Math.sin(At*Math.PI)*.9,xt.from.z+(xt.z-xt.from.z)*At),xt.mesh.rotation.set(-.72,(1-At)*5,xt.tilt),xt.mesh.scale.setScalar((.5+At*.5)*xt.size)}}function Ot(Z){let ct=v==="loto"&&b?.status==="playing"?b.called.at(-1):void 0;if(ct!==k&&(k=ct,W?.mesh.removeFromParent(),W=null,ct!==void 0)){let ft=["#f07b71","#f4b44a","#7cbf66","#5fb0d6","#a987d8"],At=ph(256,128,Ht=>{Ht.fillStyle=ft[ct%5],Ht.fillRect(0,0,256,128);for(let z of[64,192])Ht.fillStyle="#fffaf0",Ht.beginPath(),Ht.arc(z,64,37,0,7),Ht.fill(),Ht.fillStyle="#3a3340",Ht.font="bold 44px system-ui",Ht.textAlign="center",Ht.fillText(ct,z,80)}),Pt=new Et(new ce(.46,28,18).rotateY(Math.PI),new Ds({map:At,gradientMap:f.gradientMap}));u.add(Pt),W={mesh:Pt,born:Z,map:At}}if(!W)return;let Q=(Z-W.born)/700,xt=Q<1?Math.abs(Math.cos(Q*Math.PI*2.5))*(1-Q)*1.5:0;W.mesh.position.set(P.x,qs+.46+xt,P.z+.1),W.mesh.rotation.set(-.32,Q<1?(1-Q)*7:Math.sin(Z/900)*.16,0)}function ie(Z,ct){if(v!=="baucua")return;let Q=b?.phase==="shake",xt=b?.phase==="result"&&b.dice,ft=q.userData.home,At=Q&&!R?Math.sin(Z/48):0,Pt=xt?b.round+b.dice.join():"";if(Pt!==V){V=Pt,H=Z;for(let qt of O)qt.removeFromParent();O=[],xt&&(O=b.dice.map((qt,Qt)=>{let Yt=te.get(qt)??ph(128,128,jt=>{jt.fillStyle="#fff8e8",jt.fillRect(0,0,128,128),t0(jt,qt,64,66,118)});te.set(qt,Yt);let bt=new Ds({map:Yt,gradientMap:f.gradientMap}),Te=new Et(Vt,bt);return Te.userData={x:ft.x+(Qt-1)*.78,z:ft.z+.12},u.add(Te),Te}))}let Ht=Math.min(1,(Z-H)/420),z=xt?1-(1-Ht)**3:0;q.position.set(ft.x+At*.14+z*1.7,ft.y+.08+Math.abs(At)*.16+Math.sin(z*Math.PI)*.8,ft.z-z*.25),q.rotation.set(0,0,At*.16-z*.3),O.forEach((qt,Qt)=>{let Yt=Math.max(0,1-(Z-H-120-Qt*90)/520);qt.position.set(qt.userData.x,ft.y+.36+Math.abs(Math.sin(Yt*7))*Yt*.8,qt.userData.z),qt.rotation.set(-.26+Yt*9,(Qt-1)*-.1+Yt*7,0),qt.scale.setScalar(1.12)}),D.heading=0,D.update(ct,Z,Q?{kind:"shake",time:Z}:xt?{mood:"happy"}:{})}let Vt=new da(.56,.56,.56,3,.09),te=new Map;function me(Z){for(let ct=m.length-1;ct>=0;ct--){let Q=m[ct];if(Z<Q.at)continue;let xt=x.get(Q.id)??{x:P.x-1.3,z:P.z},ft=x.get(Q.target),At=(Z-Q.at)/Q.duration;if(!ft||At>=1){Q.mesh?.removeFromParent(),m.splice(ct,1),ft&&Q.hit&&(Y(Q.target).impact={value:Q.hit,since:Z,until:Z+1050},Q.hit==="flower"?l.hearts(ft.x,1.7*S,ft.z,7):l.burst(ft.x,1.4*S,ft.z,Q.hit==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"],11));continue}Q.mesh||(Q.mesh=Q.icon==="card"?c():t.make(Q.icon),Q.mesh.scale.setScalar(Q.icon==="card"?.72:2.1),u.add(Q.mesh));let Pt=At*At*(3-2*At);Q.mesh.position.set(xt.x+(ft.x-xt.x)*Pt,.95+Math.sin(At*Math.PI)*Q.arc,xt.z+(ft.z-xt.z)*Pt),Q.icon==="card"?Q.mesh.rotation.set(-1.3,0,At*6):Q.mesh.rotation.set(At*8,At*5,0)}}function ut(Z,ct){if(Z.fanCount===ct||(Z.fanCount=ct,Z.fan?.removeFromParent(),Z.fan=null,!ct))return;let Q=new xe;for(let xt=0;xt<ct;xt++){let ft=c(),At=xt-(ct-1)/2;ft.position.set(At*.14,-Math.abs(At)*.02,xt*.008),ft.rotation.z=-At*.17,Q.add(ft)}Q.scale.setScalar(.8),Q.position.set(0,.55,.72),Q.rotation.x=-.15,Q.rotation.y=Math.PI,Z.body.add(Q),Z.fan=Q}function gt(Z,ct){let Q=new Set;o.begin(),v==="baucua"&&o.add(D.root.position.x,D.root.position.z,.8);let xt=0;for(let ft of E){let At=x.get(ft.id),Pt=Y(ft.id);if(!At)continue;Q.add(ft.id);let Ht=p.get(ft.id);Ht&&Ht.animal!==ft.animal&&(Ht.dispose(),p.delete(ft.id),Ht=null),Ht||(Ht=new Mi(n,ft.animal),s.add(Ht.root),p.set(ft.id,Ht)),Ht.root.position.set(At.x,.12,At.z),Ht.root.scale.setScalar(S),Ht.heading=At.heading,Ht.dress(ft.outfit),Ht.fade(ft.online);let z=v!=="loto"&&v!=="baucua"&&b?.status==="finished"&&b.winners?.includes(ft.id),qt=b?.status==="playing",Qt=qt&&b.hands?.[ft.id],Yt={};Pt.impact?.until>Z?Yt={kind:Pt.impact.value==="flower"?"smitten":"splat",time:Z-Pt.impact.since}:z&&!R?Yt={kind:"cheer",time:Z}:Pt.cheering>Z?Yt={kind:"cheer",time:Z-Pt.since}:Pt.toss&&Z-Pt.toss<430?Yt={kind:"toss",time:Z-Pt.toss}:Pt.motion&&Z-Pt.motion.start<650?Yt={kind:Pt.motion.kind,time:Z-Pt.motion.start}:Pt.dealing>Z?Yt={kind:"deal",time:Z}:Pt.writing>Z?Yt={kind:"write",time:Z}:Pt.emoji?.until>Z?Yt=Pt.emoji.value==="\u{1F44B}"?{kind:"wave",time:Z}:Pt.emoji.value==="\u{1F389}"?{kind:"cheer",time:Z-Pt.emoji.since}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Pt.emoji.value]??"happy"}:qt&&b.turn===ft.id?Yt={kind:Qt?"hold":"think",time:Z}:Qt?Yt={kind:"hold",time:Z}:b?.status==="finished"&&b.winners?.length&&(Yt={mood:"sleepy"});let bt=Yt.kind==="write"?"pen":"";Ht.gear!==bt&&(Ht.gear=bt,Ht.hold(bt?Xs.pen(t.pen.clone()):null)),ut(Ht,Yt.kind==="hold"?Math.min(5,Qt):0),Ht.update(ct,Z,Yt),z&&Math.random()<ct*12&&l.confetti(At.x,2.1*S,At.z,2),o.add(At.x,At.z,.82*S+.1,.015);let Te=qt&&b.turn===ft.id,jt=Te?1.06+Math.sin(Z/240)*.04:1;d.setMatrixAt(xt,M.makeScale(jt*S,1,jt*S).setPosition(At.x,.06,At.z)),d.setColorAt(xt++,new Xt(Te?"#ffcf5c":"#f3e2bf")),ft.symbol=Pt.cheering>Z?"\u{1F389} Kinh!":Pt.impact?.until>Z?mr[Pt.impact.value].impact:Pt.emoji?.until>Z?Pt.emoji.value:z?"\u{1F3C6}":""}d.count=xt,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),o.end();for(let[ft,At]of p)Q.has(ft)||(At.dispose(),p.delete(ft))}return{update:wt,effect:It,resize(Z){Math.abs(Z-a.aspect)<.005||(a.aspect=Z,a.updateProjectionMatrix(),v&&st())},render(Z,ct){if(!v)return;let{now:Q,delta:xt}=ct;R=ct.still,gt(Q,xt),Ct(Q),Ot(Q),ie(Q,xt),me(Q),l.update(xt),ct.marks?.(E.map(ft=>{let At=x.get(ft.id);return!ft.symbol||!At?null:(_.set(At.x,2.3*S,At.z).project(a),{id:ft.id,text:ft.symbol,x:(_.x+1)*50,y:Math.max(4,(1-_.y)*50)})}).filter(Boolean)),Z.setClearColor(0,0),Z.render(s,a)}}}function s0(n){let t=new Map,e=0;function i(a,o){let l=t.get(a);if(!l){let c=document.createElement("div");c.className="tag "+o,n.append(c),l={element:c,text:null},t.set(a,l)}return l.frame=e,l}let s=(a,o)=>{a.text!==o&&(a.text=o,a.element.textContent=o)},r=(a,o,l)=>{let c="translate3d("+o.toFixed(1)+"px,"+l.toFixed(1)+"px,0) translate(-50%,-100%)";a.spot!==c&&(a.element.style.transform=a.spot=c)};return{begin(){e++},name(a,o,l){let c=i("n"+a.id,"tag-name"+(l?" own":""));s(c,a.name),r(c,o.x,o.y),c.online!==a.online&&(c.online=a.online,c.element.style.opacity=a.online?"":".55")},speech(a,o,l,c,h){let u=i("s"+a,"tag-speech"+(c?" own":""));s(u,l),r(u,Math.max(88,Math.min(h-88,o.x)),Math.max(74,o.y-24))},mark(a,o,l,c){let h=i("m"+a,"tag-mark");s(h,l),r(h,o.x+(c?58:0),o.y-20)},place(a,o,l){let c=i("p"+a,"tag-place");s(c,l),r(c,o.x,o.y)},end(){for(let[a,o]of t)o.frame!==e&&(o.element.remove(),t.delete(a))},clear(){for(let{element:a}of t.values())a.remove();t.clear()}}}var r0={bike:{label:"Xe th\u01B0\u1EDDng",icon:"\u{1F6B2}",price:30,frame:"#f0604f",trim:"#fff1cf"},basket:{label:"Xe gi\u1ECF hoa",icon:"\u{1F33C}",price:45,frame:"#7cc4d8",trim:"#ffe07a"},tandem:{label:"Xe \u0111\xF4i",icon:"\u{1F49E}",price:60,frame:"#f79bae",trim:"#fff6e8"}};var ya=.3,a0=.52,$n=(n,t,e=.03,i=7)=>{let s=new L(...n),r=new L(...t);return new Me(e,e,s.distanceTo(r),i).applyQuaternion(new Fe().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},o0=(n,t=.62)=>[[kt(.13,0,0,0,10).scale(1,.45,1.25).translate(0,t,n),"#6b4a35"]],lb=Ft([[new Kt(ya,.042,7,22).rotateY(Math.PI/2),"#4b4550"],[new Kt(ya-.05,.014,5,20).rotateY(Math.PI/2),"#f4efe2"],...[0,1,2,3].map(n=>[new Me(.009,.009,ya*1.9,4).rotateX(n*Math.PI/4),"#e8e4d8"]),[kt(.05,0,0,0,7),"#c9c4b6"]]),cb=Ft([[$n([-.1,0,0],[.1,0,0],.02),"#8a8794"],[$n([.1,0,0],[.1,.13,0],.017),"#8a8794"],[$n([-.1,0,0],[-.1,-.13,0],.017),"#8a8794"],[Rt(.12,.03,.09,.15,.13,0,.01),"#4b4550"],[Rt(.12,.03,.09,-.15,-.13,0,.01),"#4b4550"]]),c0={};function hb(n){let{frame:t,trim:e}=r0[n],i=n==="tandem"?.2:0,s=-a0-i,r=a0,a=[[$n([0,.3,s],[0,.62,s+.3],.03),t],[$n([0,.3,0],[0,.58,-.18],.034),t],[$n([0,.3,0],[0,.72,r-.16],.036),t],[$n([0,.58,-.18],[0,.7,r-.17],.03),t],[$n([0,.3,s],[0,.3,0],.026),t],...[-.06,.06].map(o=>[$n([o,.3,r],[o*.5,.84,r-.2],.022),"#d8d4c8"]),[$n([-.27,.95,r-.3],[.27,.95,r-.3],.022),"#d8d4c8"],[$n([0,.82,r-.19],[0,.95,r-.3],.024),"#d8d4c8"],...[-.27,.27].map(o=>[kt(.04,o,.95,r-.32,8),e]),...o0(-.18),...i?[...o0(-.62,.6),[$n([-.2,.84,-.4],[.2,.84,-.4],.02),"#d8d4c8"],[$n([0,.6,-.3],[0,.84,-.4],.02),t]]:[[Rt(.26,.06,.36,0,.56,-.56,.03),e],[$n([0,.3,s],[0,.55,-.62],.02),"#d8d4c8"]],...[r,s].map(o=>[new Kt(ya+.06,.022,5,14,Math.PI*.8).rotateZ(Math.PI*.1).rotateY(Math.PI/2).translate(0,.3,o),e]),[kt(.055,0,.84,r-.1,8),"#fff6c8"]];return n==="basket"&&(a.push([mt(.2,.15,.2,0,.84,r+.06,12),"#d9a45f"],[mt(.21,.21,.03,0,.94,r+.06,12),"#b98048"]),["#ff9dbb","#ffe07a","#ffffff","#c79be0","#ff8f6b","#8fd8f5"].forEach((o,l)=>a.push([kt(.07,Math.cos(l*1.05)*.11,.99+l%2*.03,r+.06+Math.sin(l*1.05)*.11,7),o]))),i&&a.push([kt(.06,0,.5,.16,8).scale(1,1,.6),"#ff5d7a"]),c0[n]??={body:Ft(a),back:s,front:r}}var l0;function h0(n){l0??=oe({vertexColors:!0});let{body:t,back:e,front:i}=c0[n]??hb(n),s=new xe,r=l=>{let c=new Et(l,l0);return c.castShadow=!0,s.add(c),c};r(t);let a=[i,e].map(l=>{let c=r(lb);return c.position.set(0,ya,l),c}),o=r(cb);return o.position.set(0,.3,0),{id:n,root:s,spin:0,roll(l){this.spin+=l/ya;for(let c of a)c.rotation.x=this.spin;o.rotation.x=this.spin*.45},dispose(){s.removeFromParent()}}}var Ss={driver:{back:.2,up:.3},passenger:{back:.68,up:.28}};var Ys={x:2590,r:1.75,low:.9,from:-212,to:-160},fb=[[2650,70,.9],[2790,70,.9],[2930,66,1],[3030,34,1.5],[3060,-60,2.6],[3025,-160,3.9],[2930,-212,5.2],[2830,-216,6.3],[2760,-216,5.9],[2700,-214,3.2],[2650,-213,1.25],...Array.from({length:13},(n,t)=>{let e=t/12*Math.PI*2;return[Ys.x-Math.sin(e)*Ys.r*40,Ys.from+(Ys.to-Ys.from)*t/12,Ys.low+Ys.r-Math.cos(e)*Ys.r,[Math.sin(e),Math.cos(e),0]]}),[2510,-158,1],[2430,-146,1.7],[2384,-100,2.7],[2400,-46,2.5],[2470,-34,1.2],[2560,-44,2.7],[2650,-52,1.2],[2750,-56,2.9],[2850,-60,1.2],[2930,-58,1.7],[2972,-24,2.1],[2930,8,1.6],[2830,10,1.1],[2720,6,2],[2610,8,1.1],[2500,14,1.7],[2420,24,1.8],[2392,50,1.4],[2440,72,1.1],[2540,71,.9]],f0=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],mh=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Iu;function Lu(){if(Iu)return Iu;let n=fb.map(([f,d,p,y])=>({p:[f/40,p,d/40],up:y??[0,1,0]})),t=n.length,e=[];for(let f=0;f<t;f++){let[d,p,y,m]=[-1,0,1,2].map(g=>n[(f+g+t)%t]);for(let g=0;g<40;g++){let _=g/40,M=_*_,v=M*_;e.push({p:p.p.map((E,b)=>.5*(2*p.p[b]+(y.p[b]-d.p[b])*_+(2*d.p[b]-5*p.p[b]+4*y.p[b]-m.p[b])*M+(3*p.p[b]-d.p[b]-3*y.p[b]+m.p[b])*v)),up:p.up.map((E,b)=>E+(y.up[b]-E)*_)})}}let i=0;e.forEach((f,d)=>{f.s=i;let p=e[(d+1)%e.length];i+=Math.hypot(...p.p.map((y,m)=>y-f.p[m]))});let s=1200,r=[];for(let f=0,d=0;f<s;f++){let p=f/s*i;for(;d<e.length-1&&e[d+1].s<=p;)d++;let y=e[d],m=e[(d+1)%e.length],g=(p-y.s)/((d+1<e.length?m.s:i)-y.s);r.push({p:y.p.map((_,M)=>_+(m.p[M]-_)*g),up:y.up.map((_,M)=>_+(m.up[M]-_)*g)})}let a=f=>r[(f+s)%s];r.forEach((f,d)=>{f.t=mh(a(d+2).p.map((p,y)=>p-a(d-2).p[y]))});let o=r.map((f,d)=>{let p=a(d+14).t.map((y,m)=>y-a(d-14).t[m]);return[p[0],0,p[2]]});r.forEach((f,d)=>{let p=Math.max(0,f.up[1]),y=f.up.map((g,_)=>g+o[d][_]*.75*p),m=mh(f0(f.t,y));f.u=f0(m,f.t)});let l=r.reduce((f,{p:d},p)=>d[1]>r[f].p[1]?p:f,0),c=r[l].p[1],h=[0],u=i/s;for(let f=0;f<s;f++){let d=f*u,p=i-d,y=f<l?2.1:Math.max(2.4,Math.sqrt(3.2+2*3.3*Math.max(0,c-r[f].p[1]-(f-l)/s*.8)));y=Math.min(y,.35+Math.sqrt(2*1.1*d),.3+Math.sqrt(2*1.7*p)),h.push(h[f]+u/y)}return Iu={length:i,count:s,samples:r,times:h,duration:h[s]*1e3}}var u0=()=>Lu();function Du(n){let{times:t,count:e,length:i}=Lu(),s=n/1e3;if(s<=0)return 0;if(s>=t[e])return i;let r=0,a=e;for(;a-r>1;){let o=r+a>>1;t[o]<=s?r=o:a=o}return(r+(s-t[r])/(t[a]-t[r]))/e*i}function d0(n){let{length:t,count:e,samples:i}=Lu(),s=(n%t+t)%t/t*e,r=Math.floor(s),a=s-r,o=i[r%e],l=i[(r+1)%e],c=h=>o[h].map((u,f)=>u+(l[h][f]-u)*a);return{p:c("p"),t:mh(c("t")),u:mh(c("u"))}}var p0=1.28,m0=n=>({car:Math.floor(n/2),side:n%2?-1:1}),rs=Array.from({length:6},(n,t)=>({x:2424+t*38.5,y:622,targetY:335}));var cw=5*6e4,Nu=(n,t)=>{let e=Gs(n),i=Gs(n+.01),s=Math.hypot(i.x-e.x,i.y-e.y);return{x:e.x+(i.y-e.y)/s*t,y:e.y-(i.x-e.x)/s*t}},g0=[[.7,20],[1.45,-22],[2.35,16],[3.2,-18],[4,22],[4.85,-14],[5.6,18]].map(([n,t])=>Nu(n,t)),gh=[[1.05,-6],[1.95,18],[2.8,-20],[3.65,6],[4.45,-20],[5.25,12]].map(([n,t])=>({...Nu(n,t),r:25}));var hw=Array.from({length:6},(n,t)=>Nu(-.05-Math.floor(t/2)*.075,t%2?-17:17));var fw=xm.bike;var Zs=8,ub=45e3,Sr={x:3060,y:480,r:5.4,hub:6.7};function x0(n){let t=Math.max(0,Math.min(1,n/ub)),e=.06;return(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e)*Math.PI*2}var Uu=(n,t)=>{let e=t+n/Zs*Math.PI*2;return{x:Math.sin(e)*Sr.r,h:Sr.hub-Math.cos(e)*Sr.r}},y0=n=>[0,1,Zs-1][Math.floor(n/2)],fi={left:2562,top:712,right:2918,bottom:888};var uw=Array.from({length:6},(n,t)=>{let e=t/6*Math.PI*2+.5;return{x:Math.round((fi.left+fi.right)/2+Math.cos(e)*125),y:Math.round((fi.top+fi.bottom)/2+Math.sin(e)*58),a:Math.atan2(-Math.cos(e),-Math.sin(e))}});var _0=Array.from({length:15},(n,t)=>({x:(t%5-2)*.52+Math.floor(t/5)%2*.13,y:(Math.floor(t/5)-1)*.5}));var M0=[-34,0,34].map(n=>({x:yi.toss.x+n,y:yi.toss.y-18}));var Fu=["#ff8fae","#ffd35e","#7fd0e8","#9fdb84","#c9a3ea","#ff9d6b"],xh=(n,t,e=.05,i=6)=>{let s=new L(...n),r=new L(...t);return new Me(e,e,s.distanceTo(r),i).applyQuaternion(new Fe().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))},db={t:[0,0,1],u:[0,1,0]};function pb(n){let{r:t,hub:e}=Sr,i=new xe,s=new xe,r=yt(Sr.x),a=_t(Sr.y);i.position.set(r,0,a);let o=[];for(let u of[-1,1]){for(let f of[-1,1])o.push([xh([f*2.6,0,u*.95],[0,e,u*.7],.12,8),"#fff6e8"],[mt(.32,.38,.16,f*2.6,.08,u*.95,10),"#e9e2cf"]);o.push([xh([-1.35,e*.48,u*.83],[1.35,e*.48,u*.83],.06),"#ff8fae"])}o.push([Rt(3.4,.24,1.1,0,.12,.95,.06),"#f3d79b"],[Rt(1.2,.12,.4,0,.06,1.7,.03),"#dba872"]);let l=new Et(Ft(o),n),c=[[mt(.3,.3,1.7,0,0,0,16).rotateX(Math.PI/2),"#ffd35e"],[kt(.34,0,0,.86,12),"#ff6f91"]];for(let u of[-.55,.55]){c.push([new Kt(t,.075,6,56).translate(0,0,u),"#ff6f91"],[new Kt(t*.62,.05,5,40).translate(0,0,u),"#7fd0e8"]);for(let f=0;f<Zs;f++){let d=f/Zs*Math.PI*2;c.push([xh([0,0,u],[Math.sin(d)*t,-Math.cos(d)*t,u],.045),"#fff6e8"],[kt(.1,Math.sin(d+.39)*t,-Math.cos(d+.39)*t,u*1.12,7),Fu[f%6]])}}for(let u=0;u<Zs;u++){let f=u/Zs*Math.PI*2;c.push([xh([Math.sin(f)*t,-Math.cos(f)*t,-.6],[Math.sin(f)*t,-Math.cos(f)*t,.6],.05),"#8a8794"])}s.add(new Et(Ft(c),n)),s.position.y=e;let h=Array.from({length:Zs},(u,f)=>{let d=Fu[f%6],p=new Et(Ft([[new Me(.62,.5,.5,14).translate(0,-.98,0),d],[new Kt(.62,.05,6,22).rotateX(Math.PI/2).translate(0,-.73,0),"#fff6e8"],[mt(.55,.55,.04,0,-.74,0,14),"#7a4b52"],...[0,1,2,3].map(y=>[mt(.03,.03,.85,Math.cos(y*1.571+.785)*.55,-.32,Math.sin(y*1.571+.785)*.55,5),"#fff6e8"]),[new we(.8,.42,14).translate(0,.28,0),d],[kt(.09,0,.52,0,7),"#ffd35e"]]),n);return i.add(p),p});return i.add(l,s),i.traverse(u=>{u.castShadow=u.isMesh}),{group:i,spin:s,cars:h,x:r,z:a}}function mb(n,t){let e=new Et(Ft([[Rt(.86,.2,1.1,0,.22,0,.1),t],[new hn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,.56),"#4b4550"],[new hn(.1,.62,4,8).rotateZ(Math.PI/2).translate(0,.16,-.56),"#4b4550"],...[-1,1].map(i=>[new hn(.1,.95,4,8).rotateX(Math.PI/2).translate(i*.46,.16,0),"#4b4550"]),[Rt(.7,.34,.16,0,.46,-.42,.07),"#fff6e8"],[Rt(.62,.2,.34,0,.38,.38,.08),t],...[-1,1].map(i=>[kt(.085,i*.25,.38,.56,8),"#fff2a8"]),[new Kt(.14,.028,5,14).rotateX(-.9).translate(0,.6,.2),"#4b4550"],[mt(.018,.018,1.55,0,1.1,-.5,5),"#c9c4b6"],[kt(.07,0,1.9,-.5,7),"#ffd35e"]]),n);return e.castShadow=!0,e}var Cn={x:yi.toss.x,y:465,top:.78};function gb(n){let t=yt(Cn.x),e=_t(Cn.y),i=[[Rt(3.1,.1,1.7,t,Cn.top-.05,e,.04),"#fff1cf"],[Rt(3,.7,1.55,t,.35,e,.06),"#ff8fae"],...Array.from({length:6},(r,a)=>[Rt(.25,.7,1.57,t-1.25+a*.5,.35,e,.03),"#fff6e8"])];_0.forEach((r,a)=>{let o=t+r.x,l=e-r.y,c=["#6fc7a4","#7fb8ea","#f0a55e"][a%3];i.push([mt(.095,.105,.22,o,Cn.top+.11,l,10),c],[mt(.036,.09,.1,o,Cn.top+.27,l,10),c],[mt(.036,.036,.12,o,Cn.top+.37,l,8),c],[mt(.044,.044,.04,o,Cn.top+.42,l,8),"#fff6e8"])});for(let r of[-1,1])i.push([mt(.06,.07,2.9,t+r*1.65,1.45,e-.95,8),"#fff6e8"]);i.push([Rt(3.2,.08,.4,t,1.72,e-.95,.03),"#e3b374"]);for(let r=0;r<7;r++)i.push([Rt(.5,.07,.9,t-1.5+r*.5,2.9,e-.75,.03,1).translate(0,0,0),r%2?"#fff6e8":"#ff6f91"],[kt(.25,t-1.5+r*.5,2.86,e-.32,8),r%2?"#fff6e8":"#ff6f91"]);["#c98f5e","#f5f5f5","#ffd9e4","#ffb3c4","#b9bcc6","#f3b24f"].forEach((r,a)=>{let o=t-1.25+a*.5,l=1.76,c=e-.93;i.push([kt(.15,o,l+.13,c,10),r],[kt(.14,o,l+.36,c+.02,10),r],...[-1,1].flatMap(h=>[[kt(.055,o+h*.1,l+.48,c,7),r],[kt(.02,o+h*.05,l+.39,c+.145,5),"#33303a"]]),[kt(.045,o,l+.33,c+.14,7),"#fff6e8"])});let s=new Et(Ft(i),n);return s.castShadow=s.receiveShadow=!0,s}function v0(n,t){let e=new xe,i=pb(n),s=gb(n),r=Fu.map(b=>mb(n,b)),a=(fi.right-fi.left)/ve,o=(fi.bottom-fi.top)/ve,l={x:yt((fi.left+fi.right)/2),z:_t((fi.top+fi.bottom)/2)},c=[[Rt(a+.5,.05,o+.5,l.x,.01,l.z,.02),"#5d6a86"]];for(let b=0;b<9;b++)for(let x=0;x<4;x++)(b+x)%2&&c.push([Rt(a/9,.052,o/4,l.x+(b-4)*a/9,.012,l.z+(x-1.5)*o/4,.01),"#6b7a99"]);let h=new Et(Ft(c),n);h.receiveShadow=!0;let u=new Oe(new Kt(.135,.026,7,20).rotateX(Math.PI/2),n.clone(),40),f=new Xt;u.material.vertexColors=!1;for(let b=0;b<40;b++)u.setColorAt(b,f.set(["#ff5d7a","#ffb52e","#4fb0ea"][b%3]));u.count=0,u.frustumCulled=!1,u.castShadow=!0,u.customDepthMaterial=ci.repeated,e.add(i.group,s,h,u,...r);let d=new Jt,p=new Fe,y=new kn,m=new L(1,1,1),g=new L,_=new WeakSet,M=0,v=[],E=({x:b,y:x},S)=>g.set(yt(Cn.x)+b,S,_t(Cn.y)-x);return{group:e,karts:r,moving:[i.spin,...i.cars,...r,u],get cars(){return v},aimPoint:b=>E(b,Cn.top+.36).clone(),seat(b,x){if(b.fun?.kind==="wheel"&&b.fun.seat!==void 0){let{x:P,h:A}=Uu(y0(b.fun.seat),M);return{rails:db,position:new L(i.x+P+(b.fun.seat%2?.24:-.24),A-.72,i.z)}}let S=b.fun?.kind==="karts"&&v.find(({id:P})=>P===b.id);return S?{rails:{t:[Math.sin(S.a),0,Math.cos(S.a)],u:[0,1,0]},position:new L(yt(S.x)-Math.sin(S.a)*.12,.3,_t(S.y)-Math.cos(S.a)*.12),hits:S.hits}:null},shot(b,x,S,P){let{kind:A}=b.fun,R=Math.max(1,1.75/S);if(A==="wheel"){let{position:U}=this.seat(b);if(!x)return{eye:new L(i.x,7,i.z+21*R),look:new L(i.x,6.2,i.z),fov:38,reach:26,far:!0};let N=-2.05+Math.sin(P/9e3)*.75;return{eye:U.clone().add(new L(0,.95,.3)),look:U.clone().add(new L(Math.sin(N)*20,-3.4-U.y*.28,Math.cos(N)*-20+8)),fov:52,reach:66,far:!0}}if(A==="karts")return{eye:new L(l.x,10.4*R,l.z+8.6*R),look:new L(l.x,0,l.z+.35),fov:34,reach:17};if(A==="toss")return{eye:new L(yt(Cn.x)+.1,3.35,_t(Cn.y)+3.7*Math.max(1,1.2/S)),look:new L(yt(Cn.x),.98,_t(Cn.y)-.12),fov:32}},update(b,x,S){let{state:P,fair:A}=x;M=P.wheel.phase==="run"?x0(S-P.wheel.startedAt):0,i.spin.rotation.z=M,i.cars.forEach((U,N)=>{let{x:k,h:W}=Uu(N,M);U.position.set(k,W,0),U.rotation.z=Math.sin(b/900+N)*.035}),{cars:v}=A,r.forEach((U,N)=>{let k=v.find(({spot:O})=>O===N),W=!k;U.position.set(W?l.x-2.6+N*1.04:yt(k.x),.02,W?l.z-o/2+.75:_t(k.y)),U.rotation.y=W?0:k.a,U.visible=!W||!v.length});for(let U of A.bumps)_.has(U)||(_.add(U),t.burst(yt(U.x),.5,_t(U.y),["#ffe27a","#ffffff","#ff9d6b"],8));let R=0;for(let[U,{thrown:N}]of Object.entries(P.toss))N.forEach((k,W)=>{if(R>=36||A.rings.some(V=>V.id===U&&V.index===W))return;let O=k.bottle<0&&(Math.abs(k.x)>1.5||Math.abs(k.y)>.8);u.setMatrixAt(R++,d.compose(E(k,k.bottle>=0?Cn.top+.25:O?.04:Cn.top+.03),p.setFromEuler(y.set(k.bottle>=0?.12:.02,0,.06)),m))});for(let{spot:U,hit:N,started:k,caught:W}of A.rings){let O=Math.min(1,(b-k)/520),V=M0[U],H=E(N,Cn.top+(W?.3:.04)).clone(),D=g.set(yt(V.x),.85,_t(V.y)-.4).lerp(H,O);D.y+=Math.sin(O*Math.PI)*.85,u.setMatrixAt(R++,d.compose(D,p.setFromEuler(y.set(Math.sin(O*9)*.25*(1-O),O*9,0)),m))}u.count=R,u.instanceMatrix.needsUpdate=!0}}}var Gu=["#ff8fae","#ffd35e","#7cc4d8","#93cd7c","#c79be0"];function xb([n,t,e,i],s){let r=[],a=(o,l,c,h)=>{let u=Math.hypot(c-o,h-l),f=Math.max(1,Math.round(u/46)),d=Math.abs(h-l)>1?Math.PI/2:0;for(let p=0;p<f;p++){let y=o+(c-o)*(p+.5)/f,m=l+(h-l)*(p+.5)/f;if(s&&Math.abs(m-i)<2&&Math.abs(y-s.x)<s.half)continue;let g=u/f/ve;for(let _ of[.22,.46])r.push([new nn(g,.07,.05).rotateY(d).translate(yt(y),_,_t(m)),"#fff6e8"]);r.push([new nn(.12,.66,.08).rotateY(d).translate(yt(y),.33,_t(m)),Gu[p%5]],[kt(.075,yt(y),.7,_t(m),6),"#fff6e8"])}};return a(n,t,e,t),a(n,i,e,i),a(n,t,n,i),a(e,t,e,i),Ft(r)}function No({label:n,icon:t,x:e,y:i},s){let r=new xe,a=t+" "+n,o=new Et(Ft([[mt(.06,.08,1.5,-.85,.75,0,8),"#b77d4f"],[mt(.06,.08,1.5,.85,.75,0,8),"#b77d4f"],[Rt(2.05,.56,.1,0,1.4,0,.08),"#ff8fae"],...Gu.map((c,h)=>[kt(.09,-.8+h*.4,1.74,0,8),c])]),s),l=new Et(new fn(1.84,.4),Ws(a,{width:384,height:84,font:"bold 42px system-ui"}));return l.position.set(0,1.4,.06),o.castShadow=!0,r.add(o,l),r.position.set(yt(e),0,_t(i)),r}function yb(n){let e=(c,h,u,f)=>{let d=[],p=[],y=[],m=new Xt;for(let _=0;_<=120;_++){let M=_/120*Math.PI*2,v=Gs(M),E=Gs(M+.01),b=Math.hypot(E.x-v.x,E.y-v.y),x=(E.y-v.y)/b,S=-(E.x-v.x)/b;for(let P of[c,h])d.push(yt(v.x+x*P),u,_t(v.y+S*P)),m.set(f[_%f.length]).toArray(p,p.length);_<120&&y.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}let g=new De;return g.setAttribute("position",new ge(d,3)),g.setAttribute("color",new ge(p,3)),g.setIndex(y),g.computeVertexNormals(),g},i=new xe,s=new oi({vertexColors:!0,side:En}),{half:r}=Ui,a=c=>{let h=new Et(c,s);h.receiveShadow=!0,i.add(h)};a(e(-r,r,.012,["#e9bd90","#e6b888"])),a(e(r-1,r+8,.03,["#ff7f7f","#fff6ec"])),a(e(-r-8,-r+1,.03,["#ff7f7f","#fff6ec"]));let o=Gs(0),l=[];for(let c=0;c<14;c++)for(let h=0;h<2;h++)l.push([new nn(.17,.012,.165).translate(yt(o.x)+h*.17,.024,_t(o.y)+(c-6.5)*.165),(c+h)%2?"#3a3542":"#ffffff"]);return i.add(new Et(Ft(l),n)),i}var _h=900/2/ve,Mh=560/2/ve,zu=n=>new L(n[0]-_h,n[1],n[2]-Mh),_b=new Jt,Ou=new L,yh=new L,Do=new L;function Hu(n,{t,u:e}){yh.set(...t),Do.set(...e),Ou.crossVectors(Do,yh).normalize(),Do.crossVectors(yh,Ou),n.quaternion.setFromRotationMatrix(_b.makeBasis(Ou,Do,yh))}function b0(n,t,e,i,s,r){let a=[],o=[],l=[],c=[],h=Math.floor(n.length/t);for(let f=0;f<h;f++){let{p:d,t:p,u:y}=n[f*t],m=[y[1]*p[2]-y[2]*p[1],y[2]*p[0]-y[0]*p[2],y[0]*p[1]-y[1]*p[0]],g=s(d,m,y);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,v=m.map((b,x)=>b*Math.cos(M)+y[x]*Math.sin(M));a.push(g[0]+v[0]*i-_h,g[1]+v[1]*i,g[2]+v[2]*i-Mh),o.push(...v);let E=(f+1)%h;l.push(f*e+_,f*e+(_+1)%e,E*e+_,f*e+(_+1)%e,E*e+(_+1)%e,E*e+_)}}let u=new De;return u.setAttribute("position",new ge(a,3)),u.setAttribute("normal",new ge(o,3)),u.setIndex(l),[u,r]}var Bu=.27;function Mb(n){let t=new xe,{samples:e,length:i}=u0(),s=e.length/i,r=(M,v,E,b,x)=>M.map((S,P)=>S+v[P]*b+E[P]*x),a=[...[-Bu,Bu].map(M=>b0(e,3,5,.05,(v,E,b)=>r(v,E,b,M,0),"#ff6f91")),b0(e,4,5,.075,(M,v,E)=>r(M,v,E,0,-.2),"#ffd35e")],o=new Jt,l=new Sn;for(let M=0;M<i;M+=.62){let v=e[Math.floor(M*s)%e.length];Hu(l,v),l.position.copy(zu(v.p)),l.updateMatrix(),a.push([new nn(Bu*2+.1,.045,.1).translate(0,-.05,0).applyMatrix4(l.matrix),"#fff6e8"])}let c=[];for(let M=.8;M<i;M+=2.1){let{p:v,u:E}=e[Math.floor(M*s)%e.length],b=v[1]-.22;E[1]<.55||b<.5||e.some(({p:x})=>x[1]<v[1]-.8&&Math.hypot(x[0]-v[0],x[2]-v[2])<.5)||c.push([mt(.07,.1,b,v[0]-_h,b/2,v[2]-Mh,7),"#8fd8f5"],[mt(.2,.24,.1,v[0]-_h,.05,v[2]-Mh,9),"#e9e2cf"])}let h=new Et(Ft(a),n),u=new Et(Ft(c),n);h.castShadow=u.castShadow=!0;let f=yt(2730),d=_t(97),p=[];for(let M=0;M<12;M++)p.push([Rt(.5,.07,2,f-2.75+M*.5,2.75,d-.5,.03,1),M%2?"#fff6e8":"#ff8fae"],[kt(.25,f-2.75+M*.5,2.72,d+.5,8).scale(1,1,1),M%2?"#fff6e8":"#ff8fae"]);let y=new Et(Ft([[Rt(6.4,.62,.8,f,.31,d+.12,.06),"#f3d79b"],[Rt(6.4,.1,.86,f,.64,d+.12,.04),"#fff1cf"],...[-2.9,0,2.9].flatMap(M=>[[mt(.06,.07,2.7,f+M,1.35,d+.3,8),"#fff6e8"],[mt(.06,.07,2.7,f+M,1.35,d-1.35,8),"#fff6e8"]]),...p,...[0,1,2].map(M=>[Rt(1.6,.2*(3-M),.3,f-.25,.1*(3-M),d+.68+M*.28,.03),"#dba872"])]),n);y.castShadow=y.receiveShadow=!0,t.add(h,u,y);let m=Ft([[Rt(1.02,.3,1.12,0,.2,0,.12),"#5fb3f0"],[Rt(1.08,.1,1.16,0,.1,0,.05),"#fff6e8"],[Rt(.96,.52,.14,0,.5,-.48,.06),"#4a90e2"],[Rt(.9,.12,.42,0,.36,-.1,.05),"#7a4b52"],...[-.27,.27].map(M=>[mt(.09,.09,.1,M,.1,.52,10).rotateX(0),"#ffd35e"]),[new Kt(.36,.03,6,14,Math.PI).translate(0,.42,.26),"#ffd35e"]]),g=Ft([[kt(.44,0,.34,.52,14).scale(1,1,1),"#5fb3f0"],...[-1,1].flatMap(M=>[[new we(.15,.3,5).rotateZ(M*-.3).translate(M*.27,.76,.52),"#4a90e2"],[kt(.07,M*.17,.42,.92,8),"#2f2a3a"],[kt(.025,M*.17-.02,.45,.98,6),"#ffffff"],[kt(.07,M*.29,.3,.85,7).scale(1,.7,1),"#ff9d94"]]),[kt(.045,0,.33,.96,7),"#ff7a93"]]),_=[0,1,2].map(M=>{let v=new xe,E=b=>{let x=new Et(b,n);x.castShadow=!0,v.add(x)};return E(m),M||E(g),t.add(v),v});return{group:t,cars:_,matrix:o}}var ku=1.35,_a=.85;function vb(n){let t=new xe,i=Ft([...["#ffffff","#ffffff","#3a3542","#3a3542","#5fb3f0","#5fb3f0","#ff5d4d","#ff5d4d","#ffd35e","#ffd35e"].map((p,y)=>[new Me(_a*(1-y/10),_a*(1-y/10),.05,30).rotateX(Math.PI/2).translate(0,ku,-.03+y*.006),p]),[new Me(_a+.06,_a+.06,.12,30).rotateX(Math.PI/2).translate(0,ku,-.09),"#e3c07f"],...[-1,1].map(p=>[mt(.05,.06,1.75,0,0,0,7).rotateZ(p*.2).translate(p*.46,.82,-.2),"#a97a4e"]),[mt(.05,.06,1.5,0,0,0,7).rotateX(.4).translate(0,.7,-.5),"#a97a4e"]]),s=new Oe(i,Fi(n),rs.length),r=new Jt;rs.forEach(({x:p,targetY:y},m)=>s.setMatrixAt(m,r.setPosition(yt(p),0,_t(y)))),s.computeBoundingSphere(),s.castShadow=!0,s.customDepthMaterial=ci.repeated;let[a,o,l,c]=yi.archery.yard,h=(a+l)/2,u=new Et(Ft([...Array.from({length:5},(p,y)=>[Rt(1.25,1.1,.7,yt(a+24+y*48),.55,_t(o+12),.2,1),y%2?"#e8c36a":"#f0cf7d"]),...Array.from({length:4},(p,y)=>[Rt(1.25,.8,.6,yt(a+48+y*48),1.45,_t(o+10),.2,1),"#e3bb5f"]),[Rt((l-a)/ve,.1,.3,yt(h),.86,_t(c+6),.04),"#dba872"],...[a+8,h,l-8].map(p=>[mt(.06,.07,.84,yt(p),.42,_t(c+6),8),"#96633f"]),...rs.map(({x:p},y)=>[new Li(.36,20).rotateX(-Math.PI/2).translate(yt(p),.014,_t(622)),Gu[y%5]])]),n);u.castShadow=u.receiveShadow=!0;let f=new Et(Ft([[mt(.035,.045,2.6,0,1.3,0,7),"#fff6e8"],[kt(.07,0,2.62,0,7),"#ff5d4d"]]),n),d=new Et(new we(.17,.9,10,1,!0).rotateZ(Math.PI/2).translate(-.45,0,0),new oi({color:"#ff8f3a",side:En}));return f.position.set(yt(a-6),0,_t(470)),d.position.set(yt(a-6),2.4,_t(470)),t.add(s,u,f,d),{group:t,ribbon:d}}var Vu=()=>Ft([[mt(.013,.013,.74,0,0,0,5).rotateX(Math.PI/2),"#c98f5e"],[new we(.032,.1,6).rotateX(Math.PI/2).translate(0,0,.41),"#8a8794"],...[0,1,2].map(n=>[new nn(.006,.09,.16).translate(0,.045,-.32).rotateZ(n*2.094),n?"#fff6e8":"#ff5d4d"])]);function S0(n,t,e){let i=new xe,s=oe({vertexColors:!0});for(let{yard:R}of Object.values(yi))if(R){let U=new Et(xb(R),s);U.castShadow=!0,i.add(U)}for(let R of Object.values(yi))i.add(No({...R,x:R.sign?.[0]??R.x-74,y:R.sign?.[1]??R.y-14},s));let r=Mb(s),a=vb(s),o=v0(s,e);i.add(yb(s),r.group,a.group,o.group);let l=new Oe(new Li(1,22).rotateX(-Math.PI/2),new oi({color:"#7a5335"}),gh.length),c=new Oe(new Li(1,14).rotateX(-Math.PI/2),new Ye({color:"#a97650"}),gh.length),h=new Jt;gh.forEach(({x:R,y:U,r:N},k)=>{l.setMatrixAt(k,h.makeScale(N/ve*1.1,1,N/ve*.86).setPosition(yt(R),.02,_t(U))),c.setMatrixAt(k,h.makeScale(N/ve*.5,1,N/ve*.26).setPosition(yt(R)-.1,.026,_t(U)-.12))}),l.computeBoundingSphere(),c.computeBoundingSphere();let u=new ai(new Tn([[.08,.46],[-.24,-.04],[-.04,-.04],[-.1,-.46],[.25,.1],[.04,.1]].map(([R,U])=>new vt(R,U))),{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-.05),f=new Ye({color:"#ffd52e"}),d=g0.map(({x:R,y:U})=>{let N=new Et(u,f);return N.position.set(yt(R),.7,_t(U)),N.moves=!0,i.add(N),N});i.add(l,c);let p=Vu(),y=new Oe(p,Fi(s),48);y.count=0,y.frustumCulled=!1,i.add(y);let m=new Set([...o.moving,...r.cars,a.ribbon,...d]);i.traverse(R=>{!m.has(R)&&!m.has(R.parent)&&(R.matrixAutoUpdate=!1,R.updateMatrix())}),t.add(i);let g=new Jt,_=new Fe,M=new L(1,1,1),v=new L,E=new L,b=new L(0,0,1),x=null,S=0,P=(R,U,N)=>v.set(yt(rs[R].x)+U*_a,ku+N*_a,_t(rs[R].targetY)+.04),A=R=>d0(S+1.6-R*p0);return{group:i,orient:Hu,speed:0,get cars(){return o.cars},aimPoint:({kind:R,lane:U},N)=>R==="toss"?o.aimPoint(N):P(U,N.x,N.y).clone(),seat(R){if(R.fun?.kind!=="coaster"||R.fun.seat===void 0)return o.seat(R);let{car:U,side:N}=m0(R.fun.seat),k=A(U),{p:W,t:O,u:V}=k,H=[V[1]*O[2]-V[2]*O[1],V[2]*O[0]-V[0]*O[2],V[0]*O[1]-V[1]*O[0]];return{rails:k,position:zu(W.map((D,q)=>D+H[q]*N*.25+V[q]*.22-O[q]*.12))}},shot(R,U,N,k){if(!R?.fun)return null;if(["wheel","karts","toss"].includes(R.fun.kind))return o.shot(R,U,N,k);if(R.fun.kind==="archery"){let q=yt(R.x),it=_t(R.y);return{eye:new L(q+.66,1.95,it+2.5),look:new L(yt(rs[R.fun.lane].x)+.12,1.15,_t(rs[R.fun.lane].targetY)),fov:25}}let W=this.seat(R);if(!W)return null;let{t:O,u:V}=W.rails,H=E.set(...O),D=new L(...V);return U?{eye:W.position.clone().addScaledVector(D,1.08).addScaledVector(H,.16),look:W.position.clone().addScaledVector(H,6).addScaledVector(D,.5),up:D,fov:62,reach:26,quick:!0}:{eye:W.position.clone().add(new L(0,4.4,10.5)),look:W.position.clone(),fov:34,reach:20}},update(R,U,N,k){if(x=N?.state,i.visible=U.x>24&&U.z<44,!i.visible||!x)return;o.update(R,N,k),S=x.coaster.phase==="run"?Du(k-x.coaster.startedAt):0,this.speed=x.coaster.phase==="run"?(Du(k-x.coaster.startedAt+200)-S)*5:0,r.cars.forEach((V,H)=>{let D=A(H);V.position.copy(zu(D.p)).addScaledVector(Do.set(...D.u),.02),Hu(V,D)});let W=N.own?.wind??Math.sin(R/5e3)*.5;a.ribbon.rotation.set(0,W<0?0:Math.PI,0),a.ribbon.scale.set(.35+Math.abs(W)*.8,1,1),a.ribbon.rotation.y+=Math.sin(R/130)*.12,d.forEach((V,H)=>{V.visible=k>=x.race.taken[H],V.rotation.y=R/420+H,V.position.y=.7+Math.sin(R/260+H)*.08});let O=0;for(let{lane:V,hits:H}of Object.values(x.archery))H.forEach(({x:D,y:q},it)=>{if(O>=40||N.flights.some(st=>st.lane===V&&st.index===it))return;let pt=P(V,D,q);Math.hypot(D,q)>1.05&&(pt.z-=1.1,pt.y=Math.min(pt.y,.5)),y.setMatrixAt(O++,g.compose(pt.add(E.set(0,0,.24)),_.setFromUnitVectors(b,E.set(.05*(it-2),-.12,-1).normalize()),M))});for(let{lane:V,hit:H,started:D}of N.flights){let q=Math.min(1,(R-D)/380),it=P(V,H.x,H.y).clone(),pt=E.set(yt(rs[V].x),1.05,_t(rs[V].y)-.5).clone(),st=pt.clone().lerp(it,q);st.y+=Math.sin(q*Math.PI)*.35,y.setMatrixAt(O++,g.compose(st,_.setFromUnitVectors(b,it.sub(pt).normalize()),M))}y.count=O,y.instanceMatrix.needsUpdate=!0}}}var Uo=(n,t,e=.03,i=6)=>{let s=new L(...n),r=new L(...t);return new Me(e,e,s.distanceTo(r),i).applyQuaternion(new Fe().setFromUnitVectors(new L(0,1,0),r.clone().sub(s).normalize())).translate(...s.lerp(r,.5))};function E0(n,t,e,i=0){let a=[],o=[];for(let c=0;c<=14;c++){let h=c/14*2-1,u=(n+i)*Math.pow(Math.max(0,1-Math.abs(h)**2.6),.62)+.015,f=Math.max(0,Math.abs(h)-.35)**2*.42,d=(e+i)*(1-Math.abs(h)**4*.75);for(let p=0;p<=9;p++){let y=Math.PI+p/9*Math.PI;a.push(Math.cos(y)*u,f+e+Math.sin(y)*d,h*(t+i))}}for(let c=0;c<14;c++)for(let h=0;h<9;h++){let u=c*10+h,f=u+9+1;o.push(u,f,u+1,u+1,f,f+1)}let l=new De;return l.setAttribute("position",new ge(a,3)),l.setIndex(i<0?o.reverse():o),l.computeVertexNormals(),l}var bb=(n,t,e,i)=>{let s=[];for(let r of[1,-1])for(let a=0;a<20;a++){let o=(a/20*2-1)*r;s.push(new L(r*(n*Math.pow(Math.max(0,1-Math.abs(o)**2.6),.62)+.015),Math.max(0,Math.abs(o)-.35)**2*.42+e,o*t))}return new no(new ta(s,!0),60,i,6,!0)},w0,T0,Sb=()=>(w0??=Ft([[E0(.62,1.35,.42),"#f2f7fa"],[E0(.62,1.35,.42,-.05),"#c98f5e"],[bb(.62,1.35,.42,.045),"#3f9fd0"],...[-.62,.12,.72].map((n,t)=>[Rt(t===2?.86:1.08,.06,.26,0,.3,n,.025),"#e8b679"]),[kt(.07,0,.74,1.3,8),"#ff6f8f"],...[-1,1].map(n=>[mt(.05,.05,.1,n*.62,.46,-.1,8),"#8a8794"])]),T0??=Ft([[Uo([-.35,0,0],[1.25,0,0],.028),"#dba872"],[Rt(.42,.025,.17,1.35,0,0,.012),"#ff9d6b"]]),{boatShape:w0,oarShape:T0}),vh=oe({vertexColors:!0,side:En});function Xu(){let{boatShape:n,oarShape:t}=Sb(),e=new xe,i=new Et(n,vh);i.castShadow=!0;let s=[1,-1].map(a=>{let o=new xe,l=new Et(t,vh);return a<0&&(l.rotation.y=Math.PI),o.position.set(a*.6,.5,-.1),o.add(l),e.add(o),{holder:o,k:a}});e.add(i);let r=0;return{root:e,id:"boat",roll(a){r+=a*2.6},get stroke(){return r},row(a){for(let{holder:o,k:l}of s)o.rotation.y=l*Math.sin(r)*.55,o.rotation.z=l*(-.36+Math.cos(r)*.16);e.rotation.z=Math.sin(a/760)*.035,e.rotation.x=Math.sin(a/990)*.025},dispose(){e.removeFromParent()}}}var Er={driver:{front:-.12,up:.02},passenger:{front:.62,up:.02}},qu=-.02,Wu="#edd49c",A0="#dcbd80";function Eb(n){let t=(i,s,r,a)=>[[mt(a*.86,a,r,i,r/2,s,12),Wu],[mt(a,a*.9,.07,i,r+.02,s,12),A0],...n>3?[[new we(a*.95,.24,12).translate(i,r+.17,s),"#f4e0b0"]]:[]],e=[[new ce(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(.62+n*.04,.12,.5+n*.03),A0],[Rt(.62,.26,.5,0,.2,0,.06),Wu]];return n>1&&e.push(...t(-.3,.2,.5,.13),...t(.3,.2,.5,.13)),n>2&&e.push(...t(-.3,-.2,.56,.13),...t(.3,-.2,.56,.13),[Rt(.5,.16,.12,0,.42,.2,.03),Wu]),n>3&&e.push(...t(0,0,.82,.2),[Rt(.17,.24,.03,0,.16,.265,.02),"#a98654"]),n>4&&e.push([mt(.012,.012,.42,0,1.22,0,5),"#fff6e8"],[Rt(.24,.15,.02,.13,1.35,0,.005),"#ff5d4d"],...[-.3,.3].map(i=>[kt(.05,i,.84,.2,7),"#ffb7a3"]),[kt(.06,0,.44,.3,8).scale(1,1,.6),"#ff9a4d"]),Ft(e)}function R0(n,t){let e=new xe,i=_=>yt(_),s=_=>_t(_),r=1.75,a=(_,M,v,E)=>[Rt(Math.abs(v-_)/ve+.07,.02,Math.abs(E-M)/ve+.07,i((_+v)/2),.018,s((M+E)/2),.005),"#ffffff"],o=s(rn.top),l=s(rn.bottom),c=i(rn.net),h=[a(rn.left,rn.top,rn.right,rn.top),a(rn.left,rn.bottom,rn.right,rn.bottom),a(rn.left,rn.top,rn.left,rn.bottom),a(rn.right,rn.top,rn.right,rn.bottom),...[o-.25,l+.25].flatMap(_=>[[mt(.06,.075,r,c,r/2,_,9),"#5fb3f0"],[kt(.09,c,r+.02,_,8),"#ffd35e"]]),[Uo([c,r-.06,o-.25],[c,r-.06,l+.25],.028),"#ffffff"],[Uo([c,r-.62,o-.25],[c,r-.62,l+.25],.018),"#ffffff"]];for(let _=1;_<16;_++){let M=o-.25+(l-o+.5)*_/16;h.push([Uo([c,r-.62,M],[c,r-.06,M],.009,4),"#ffffff"])}for(let _=1;_<4;_++)h.push([Uo([c,r-.06-_*.14,o-.25],[c,r-.06-_*.14,l+.25],.009,4),"#ffffff"]);let u=[[765,1610,"#ff6f8f"],[900,1540,"#5fb3f0"],[1060,1540,"#ffd35e"],[90,1590,"#6fd0a8"],[1660,1560,"#ff9d5c"]];for(let[_,M,v]of u){h.push([mt(.035,.04,2,i(_),1,s(M),7),"#fff6e8"],[kt(.06,i(_),2.06,s(M),7),v],[Rt(.74,.03,1.5,i(_)+.72,.03,s(M)+.2,.01),v],[Rt(.74,.034,.22,i(_)+.72,.034,s(M)+.55,.01),"#fff6e8"],[Rt(.74,.034,.22,i(_)+.72,.034,s(M)-.1,.01),"#fff6e8"]);for(let E=0;E<8;E++)h.push([new ce(1.15,5,5,E*Math.PI/4,Math.PI/4,0,Math.PI*.36).scale(1,.62,1).translate(i(_),1.42,s(M)),E%2?"#fff6e8":v])}let f=new Et(Ft(h),Wn(oe({vertexColors:!0,side:En})));f.castShadow=f.receiveShadow=!0;let d=[-1,1].map(_=>{let M=Xu();return M.root.position.set(i(gn.x+_*58),qu,s(gn.bottom-70+_*12)),M.root.rotation.y=_*.2,M});e.add(f,No({label:"Thuy\u1EC1n",icon:"\u{1F6A3}",x:gn.x-62,y:gn.top-24},oe({vertexColors:!0})),...d.map(({root:_})=>_)),n.add(e);let p=[],y=new Map,m=new Et(Ft([[kt(.2,0,0,0,16),"#ffffff"],...[0,1,2].map(_=>[new Kt(.198,.013,5,24).rotateY(_*1.05),_?"#5fb3f0":"#ffb52e"])]),vh);m.castShadow=!0;let g=new Et(new sr(.42,.52,26).rotateX(-Math.PI/2),new Ye({color:"#ff5d4d",transparent:!0,opacity:.75,depthWrite:!1}));return n.add(m,g),{update(_,M,v,E){let b=M.z>18;e.visible=b;for(let R of d)b&&R.row(_);let x=new Set;if(b)for(let{id:R,x:U,y:N,stage:k}of v.castles){x.add(R);let W=y.get(R);W||(W={mesh:new Et(void 0,vh),stage:0},W.mesh.position.set(i(U),0,s(N)),W.mesh.castShadow=W.mesh.receiveShadow=!0,n.add(W.mesh),y.set(R,W)),W.stage!==k&&(W.stage=k,W.at=_,W.mesh.geometry=p[k]??=Eb(k),k===5&&t.confetti(i(U),1.2,s(N),14));let O=Math.min(1,(_-W.at)/300);W.mesh.scale.set(1.15,1.15*(.6+.4*O+Math.sin(O*Math.PI)*.15),1.15)}for(let[R,{mesh:U}]of y)x.has(R)||(U.removeFromParent(),y.delete(R));let S=v.now;if(m.visible=g.visible=!!(b&&S),!m.visible)return;m.position.set(i(S.x),.2+(S.resting?0:.85)+S.high*.9,s(S.y)),m.rotation.set(_/260*!S.resting,0,_/340*!S.resting),E.add(i(S.x),s(S.y),.24);let{to:P,rally:A}=v.ball;g.visible=!S.resting,g.position.set(i(P.x),.03,s(P.y)),g.scale.setScalar(1+S.high*.16),this.rally=A>1?{x:m.position.x,y:m.position.y+.42,z:m.position.z,text:"\u{1F3D0} "+A}:null},rally:null}}function wb(n){let[t,e,i,s]=Mn.wall,r=(i-t)/ve,a=(s-e)/ve,o=yt((t+i)/2),l=_t((e+s)/2),c=f=>f%2?"#b77d4f":"#a56c41",h=[];for(let f=0;f<7;f++){let d=.14+f*.27,p=f>2;h.push([mt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l-a/2),c(f)]);for(let y of[-1,1])h.push([mt(.135,.135,a+.3,0,0,0,8).rotateX(Math.PI/2).translate(o+y*r/2,d+.02,l),c(f+1)]);p||h.push([mt(.135,.135,r+.3,0,0,0,8).rotateZ(Math.PI/2).translate(o,d,l+a/2),c(f)])}h.push([Rt(r+.4,.1,.5,o,.86,l+a/2+.06,.04),"#e3b374"],[Rt(r,.06,a,o,.05,l,.02),"#7d5a3c"]);for(let f of[-1,1])for(let d=0;d<(f>0?3:5);d++)h.push([new nn(r+.9,.07,.42).rotateX(f*.62).translate(o,2.72-d*.235,l+f*(.16+d*.31)),d%2?"#4f8f5b":"#5fa56a"]);h.push([mt(.09,.09,r+1,0,0,0,8).rotateZ(Math.PI/2).translate(o,2.86,l),"#3f7449"]),h.push([mt(.24,.2,.5,o-r/2-.45,.25,l+a/2+.15,12),"#b98048"],[mt(.25,.25,.05,o-r/2-.45,.42,l+a/2+.15,12),"#7a4d32"],...[-.1,0,.1].map((f,d)=>[mt(.015,.015,.5,o-r/2-.45+f,.62,l+a/2+.15+d%2*.08,5),"#e8c79a"]),...[-.1,0,.1].map((f,d)=>[kt(.045,o-r/2-.45+f,.88,l+a/2+.15+d%2*.08,6),["#ff5d4d","#ffd35e","#5fb3f0"][d]]),...["#fff6e8","#ff5d4d","#fff6e8","#ff5d4d"].map((f,d)=>[new Me(.42-d*.1,.42-d*.1,.06,20).rotateX(Math.PI/2-.2).translate(o+r/2+.62,.5-d*.001,l+a/2+.1+d*.012),f]));let u=new Et(Ft(h),n);return u.castShadow=u.receiveShadow=!0,u}var Tb=()=>Ft([[kt(.2,0,.24,0,12).scale(1.1,1,.9),"#d9775a"],[kt(.13,-.12,.32,.05,9),"#e58f70"],[mt(.045,.045,.3,0,0,0,7).rotateZ(-1.1).translate(.27,.38,0),"#fff6e4"],[kt(.065,.41,.47,.03,7),"#fff6e4"],[kt(.065,.43,.4,-.03,7),"#fff6e4"]]);function C0(n,t,e,i){let s=oe({vertexColors:!0}),r=new xe,a=wb(s),o=No({label:Mn.label,icon:Mn.icon,x:Mn.wall[0]-62,y:Mn.y-8},s),l=new Mi(n,"fox",{seed:5,lite:!0});l.root.scale.setScalar(.66),l.root.position.set(yt((Mn.wall[0]+Mn.wall[2])/2)+.55,.5,_t(Mn.wall[3])-.5),r.add(a,o,l.root);let c=(S,P,A)=>{let R=new Oe(S,Fi(P),A);return R.customDepthMaterial=ci.repeated,R.count=0,R.frustumCulled=!1,R.instanceMatrix.setUsage(_o),t.add(R),R},h=c(Vu(),s,16),u=c(Tb(),s,24),f=c(new Li(.075,12).rotateX(-Math.PI/2),new Ye({color:"#ff5d4d",transparent:!0,opacity:.85,depthTest:!1}),22),d=c(new sr(.3,.38,24).rotateX(-Math.PI/2),new Ye({color:"#ffd35e",transparent:!0,opacity:.8,depthWrite:!1}),24);f.renderOrder=6,u.castShadow=h.castShadow=!0,t.add(r);let p=new Jt,y=new Fe,m=new L,g=new L(1,1,1),_=new L(0,1,0),M=new L(0,0,1),v=new L,E=new Set,b=new Map;return{update(S,P,A,R,U,N){r.visible=Math.hypot(R.x-yt(Mn.x),R.z-_t(Mn.y))<24,r.visible&&l.update(S,P,N&&Math.hypot(N.x-Mn.x,N.y-Mn.y)<130?{kind:"wave",time:P}:{});let k=0;for(let{from:O,way:V,far:H,time:D,beast:q,x:it,y:pt,down:st,safe:Y}of U.flights){let at=(A-D)/Jm(H),wt=D+":"+O.x;if(at>=1&&!E.has(wt)){E.add(wt);let It=yt(it??O.x+V.x*H),Ct=_t(pt??O.y+V.y*H);q?Y?i.hearts(It,1.4,Ct,4):i.burst(It,.9,Ct,["#ffffff","#fff6d5","#ffe27a"],st?6:9):i.dust(It,Ct),st&&x(It,Ct,1.4)}if(!(at<0||at>=1)&&(v.set(V.x,.12-at*.24,V.y).normalize(),h.setMatrixAt(k++,p.compose(m.set(yt(O.x+V.x*H*at),.78+Math.sin(at*Math.PI)*.12,_t(O.y+V.y*H*at)),y.setFromUnitVectors(M,v),g)),k>=16))break}h.count=k,h.instanceMatrix.needsUpdate=!0,E.size>60&&E.clear();for(let[O,{back:V}]of Object.entries(U.beasts))V>A&&b.set(O,V);k=0;let W=0;for(let{x:O,y:V,born:H,until:D,owner:q,free:it,kind:pt}of U.meat){if(A<H||k>=24)continue;let st=yt(O),Y=_t(V),at=Math.min(1,(A-H)/350),wt=at*(D-A<8e3&&Math.sin(P/90)>.3?.6:1)*(hi[pt].big?1.35:.95);Math.abs(st-R.x)>20||Math.abs(Y-R.z)>22||(u.setMatrixAt(k++,p.compose(m.set(st,.12+Math.abs(Math.sin(P/380+O))*.12+Math.sin(at*Math.PI)*.7,Y),y.setFromAxisAngle(_,P/900+O),g.setScalar(Math.max(.01,wt)))),(q===U.own||A>=it)&&d.setMatrixAt(W++,p.compose(m.set(st,.03,Y),y.identity(),g.setScalar(1+Math.sin(P/220)*.08))))}if(g.setScalar(1),u.count=k,u.instanceMatrix.needsUpdate=!0,d.count=W,d.instanceMatrix.needsUpdate=!0,k=0,U.aim&&N)for(let O=34+P/9%20;O<U.aim.far&&k<22;O+=20)f.setMatrixAt(k++,p.compose(m.set(yt(N.x+U.aim.x*O),.05,_t(N.y+U.aim.y*O)),y.identity(),g.setScalar(1.25-O/800)));g.setScalar(1),f.count=k,f.instanceMatrix.needsUpdate=!0},returned(S,P){return P>=b.get(S)?(b.delete(S),!0):!1},puff:x};function x(S,P,A=1){for(let R=0;R<16;R++){let U=R/16*Math.PI*2,N=.5+Math.random()*.7;i.add("puff",S+Math.cos(U)*.25,.3+Math.random()*.8,P+Math.sin(U)*.25,{vx:Math.cos(U)*N,vy:.35+Math.random()*.5,vz:Math.sin(U)*N,life:.7+Math.random()*.5,size:(1.6+Math.random()*1.2)*A,color:R%3?"#ffffff":"#eef3f7",grow:.9,drag:1.6})}}}function P0({last:n,start:t=0}){let e=Math.min(n,Math.max(0,t)),i=[],s=0,r=null,a=0,o=12,l=0,c=90,h=!1,u=f=>(e=f,i=[],a=s,e);return{get level(){return e},step(f){if(!(f>0)||f>1){i=[];return}if(s+=f,i.push(f),i.length<45)return;let d=i.sort((y,m)=>y-m).slice(0,41),p=d.reduce((y,m)=>y+m,0)/d.length;if(i=[],p>.02){if(a=s,h)return h=!1,o=Math.min(600,o*4),u(e+1);if(s<l)return;if(e<n)return r??={level:e,pace:p},u(Math.min(n,e+(p>.045?2:1)));if(r&&p>r.pace*.92){let{level:y}=r;return r=null,l=s+c,c=Math.min(1200,c*3),u(y)}r=null;return}if(p>.0182){a=s;return}if(r=null,h&&s-a>6&&(h=!1),e>0&&s-a>o)return h=!0,u(e-1)}}}var Fo=[{ratio:2,shadow:1536,pixels:3.2,every:1,simple:0},{ratio:1.5,shadow:1024,pixels:1.9,every:2,simple:1},{ratio:1.15,shadow:1024,pixels:1.2,every:2,simple:1},{ratio:1,shadow:512,pixels:.8,every:3,simple:2},{ratio:.8,shadow:0,pixels:.55,every:1,simple:2},{ratio:.65,shadow:0,pixels:.38,every:1,simple:2}],I0={get(){try{let n=localStorage.getItem("vuon/quality");return n===null?NaN:Number(n)}catch{return NaN}},set(n){try{localStorage.setItem("vuon/quality",String(n))}catch{}}},L0=.69;function Ab(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function Yu(n){n.add(new ro("#fffaf4","#bcd99a",1.55));let t=new lo("#fff3df",1.9);return n.add(t,t.target),t}async function Rb({canvas:n,overlay:t,stage:e,still:i}){let s=await ym(),r=matchMedia("(pointer: coarse)").matches,a=I0.get(),o=Fo[a]?a:r?1:0,l=P0({last:Fo.length-1,start:o}),c=new Vc({canvas:n,antialias:o<4,alpha:!0,powerPreference:"high-performance"});c.outputColorSpace=Ve,c.shadowMap.enabled=!0,c.shadowMap.type=or,c.info.autoReset=!1;let h=n0(s),u=new Is;u.background=new Xt("#bfe6f5"),u.fog=new Oa("#cdebd9",24,46);let f=Yu(u);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:34}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,f.shadow.radius=5,f.shadow.intensity=.55;let d=new bn(30,1.6,.5,120),p=Fm(s,{detail:r?.6:1});u.add(p.group);let y=uh(s,u),m=Hm(s,u,y,{detail:r?.6:1}),g=$m(s,u),_=Qm(s,u),M=S0(s,u,y),v=C0(s,u,h,y),E=R0(u,y),b=s0(t),x=new Mi(s,"panda",{seed:3,lite:!0});x.root.scale.setScalar(ma),x.root.position.set(yt(qn.x),.4,_t(qn.y)-.72),x.dress({hat:"cone"}),u.add(x.root);let S=N0(u,72),P=i0({library:s,items:h,contactShadows:N0,lights:Yu}),A=Cb(s),R={width:900,height:560},U=n.parentElement,N=!1,k=!1,W=0,O={x:0,z:0,distance:17,ready:!1},V=new Map,H=new Map,D=new Map,q=new Map,it=new Map,pt=new Map,st=new Map,Y=new L,at=new ar,wt=new zn(new L(0,1,0),0),It=new pi,Ct=new Jt,Ot=new ni(new L(-16,-1,-12),new L(16,6,12)),ie=[],Vt=0,te=D0(O);n.addEventListener("webglcontextlost",C=>{C.preventDefault(),k=!0}),n.addEventListener("webglcontextrestored",()=>{k=!1});function me(){let{ratio:C,shadow:F,pixels:G}=Fo[o];c.setPixelRatio(Math.min(devicePixelRatio||1,C,Math.sqrt(G*1e6/(R.width*R.height)))),c.setSize(R.width,R.height,!1),f.castShadow=F>0,F&&f.shadow.mapSize.x!==F&&(f.shadow.mapSize.set(F,F),f.shadow.map?.dispose(),f.shadow.map=null)}function ut(){let C=n.getBoundingClientRect();!C.width||!C.height||(R={width:C.width,height:C.height},d.aspect=R.width/R.height,d.updateProjectionMatrix(),P.resize(R.width/R.height),me())}function gt(C){document.hidden||l.step(C)===void 0||({level:o}=l,I0.set(o),me())}function Z(C){C!==N&&(N=C,C?e.prepend(n):U.prepend(n),n.classList.toggle("at-table",C),b.clear(),ut())}function ct(C,F,G,J,$){let nt=C.get(F);return nt&&nt.animal!==G&&(nt.dispose(),C.delete(F),nt=null),nt||(nt=new Mi(s,G,J),nt.root.scale.setScalar($),u.add(nt.root),C.set(F,nt)),nt}function Q(C,F){for(let[G,J]of C)F.has(G)||(J.dispose(),C.delete(G))}let xt=new L,ft=new L(0,1,0),At=new L(0,1,0);function Pt(C,F,G){O.filming&&(Object.assign(u.fog,{near:24,far:46}),Object.assign(O,{filming:!1,ready:!1,reach:void 0,tilt:0}),d.fov=30,d.updateProjectionMatrix());let J=R.height>520,$=F?J?15:11.2:20,nt=G?$*.7:$,j=F?F.x:Math.sin(Qi.value*.07)*1.4,Ut=F?F.z-.3:-.4,St=!O.ready||i.matches||Math.hypot(j-O.x,Ut-O.z)>9?1:1-Math.exp(-C*5.5);O.x+=(j-O.x)*St,O.z+=(Ut-O.z)*St,O.distance+=(nt-O.distance)*(O.ready?1-Math.exp(-C*3):1),O.ready=!0,O.aspect=d.aspect,d.position.set(O.x,.5+Math.sin(L0)*O.distance,O.z+Math.cos(L0)*O.distance),d.lookAt(O.x,.5,O.z),d.updateMatrixWorld(),z()}function Ht(C,F){let G=O.filming?1-Math.exp(-C*(F.quick?26:9)):1;O.filming=!0,d.position.lerp(F.eye,G),xt.lerp(F.look,G),ft.lerp(F.up??At,G).normalize(),d.up.copy(ft),d.lookAt(xt),d.up.set(0,1,0),Object.assign(u.fog,F.far?{near:48,far:118}:{near:24,far:46}),d.fov!==F.fov&&(d.fov=F.fov,d.updateProjectionMatrix()),d.updateMatrixWorld();let J=F.reach?F.eye:F.look;Object.assign(O,{x:J.x,z:J.z,reach:F.reach,tilt:Math.atan2(xt.x-d.position.x,xt.z-d.position.z)+d.position.y*.1}),F.reach||(O.x=F.eye.x,O.z=F.eye.z-5),z()}function z(){let C=.021484375,F=Math.round(O.x/C)*C,G=Math.round(O.z/C)*C;f.target.position.set(F,0,G),f.position.set(F-6,13,G+6.5),f.target.updateMatrixWorld()}function qt(C,F,G){Y.set(C,F,G).project(d);let J=(Y.x+1)/2*R.width,$=(1-Y.y)/2*R.height;return{x:J,y:$,seen:Y.z<1,inside:Y.z<1&&J>-140&&J<R.width+140&&$>-20&&$<R.height+90}}function Qt(C,F){let{now:G}=F,J=C.gesture;if(J)return J;let $=G-F.poops.get(C.id);if($<dm)return{kind:"squat",time:$};let nt=F.impacts.get(C.id);if(nt&&G-nt.started<1320)return{kind:nt.action==="flower"?"smitten":"splat",time:G-nt.started};let j=F.works.get(C.id);if(j&&G-j.started<900)return{kind:{water:"pour",pet:"wave",feed:"toss"}[j.kind]??"dig",time:G-j.started,heading:Math.atan2(j.x-C.x,j.y-C.y)};for(let St of F.projectiles)if(St.id===C.id&&G-St.started<460&&G>=St.started)return{kind:"toss",time:G-St.started};if(C.fishing)return{kind:"fish",time:G-C.fishingSince};if(C.seat)return{kind:"sit",time:G};if(C.fun?.kind==="coaster")return{kind:"whee",time:G,quick:F.fun?.state?.coaster.phase==="run"&&M.speed>3.4};if(C.fun?.kind==="wheel")return{kind:"whee",time:G};if(C.fun?.kind==="karts")return{kind:"whee",time:G,driving:!0};if(C.fun?.kind==="toss")return{kind:C.id===F.identity&&F.fun?.pull===1?"aim":"free",time:G,heading:Math.PI};if(C.fun?.kind==="archery")return{kind:"aim",time:G,pull:C.id===F.identity?F.fun?.pull:.5,heading:Math.PI};if(C.behind)return{kind:"perch",time:G};if(C.ride==="boat")return{kind:"row",time:G,stroke:pt.get(C.id)?.stroke??0};if(C.ride&&!ys(C))return{kind:"ride",time:G,turn:(pt.get(C.id)?.spin??0)*.45,quick:C.speed>.6};let Ut=C.id===F.identity&&F.hunt.aim;if(C.bow&&(Ut||!C.speed))return{kind:"aim",time:G,pull:Ut?1:.1,still:!0,heading:Ut?Math.atan2(Ut.x,Ut.y):void 0};if(ys(C))return{kind:"swim",time:G,quick:C.speed>.1};let Tt=F.reactions.get(C.id);return Tt?.expires>G&&!C.speed?Tt.value==="\u{1F44B}"?{kind:"wave",time:G}:Tt.value==="\u{1F389}"?{kind:"cheer",time:2400-(Tt.expires-G)}:{mood:{"\u2764\uFE0F":"love","\u{1F602}":"happy","\u{1F62F}":"wow"}[Tt.value]??"happy"}:C.carrying?{kind:"\u{1FAA3}\u{1F9FA}".includes(C.carrying)?"haul":"carry",time:G}:{}}function Yt(C,F,G){let J=F.kind==="fish"?"rod":F.kind==="bonk"?"club":F.kind==="pour"?"can":F.kind==="aim"&&G.fun?.kind!=="toss"||G.bow?"bow":F.kind==="carry"||F.kind==="haul"?G.carrying:"";C.gear!==J&&(C.gear=J,C.hold(J?J==="rod"?Xs.rod(h.rod.clone()):J==="club"?Xs.club(h.club.clone()):J==="can"?Xs.can(h.can.clone()):J==="bow"?Xs.bow(h.bow.clone()):Xs[F.kind](h.make(J)):null))}let bt=new jr({color:"#fdfdf0",transparent:!0,opacity:.85}),Te=new ce(.075,10,8),jt=new oi({color:"#f0604f"});function le(C,F,G){let J=it.get(F.id);if(!J){let Xe=new De;Xe.setAttribute("position",new ze(new Float32Array(42),3)),J={rope:new Ha(Xe,bt),bob:new Et(Te,jt)},J.rope.frustumCulled=!1,u.add(J.rope,J.bob),it.set(F.id,J)}let $=Math.min(1,Math.max(0,(G-F.fishingSince-260)/420));C.root.updateWorldMatrix(!1,!0);let nt=C.held.localToWorld(new L(0,1.24,0)),j=eu(F),Ut=yt(j.x),Tt=_t(j.y),St=Math.sin(G/260)*.02+(Math.sin(G/900)>.8?Math.sin(G/45)*.03:0),re=new L(nt.x+(Ut-nt.x)*$,nt.y+(.06+St-nt.y)*$+Math.sin($*Math.PI)*.5,nt.z+(Tt-nt.z)*$),Ae=J.rope.geometry.attributes.position;for(let Xe=0;Xe<14;Xe++){let Jn=Xe/13;Ae.setXYZ(Xe,nt.x+(re.x-nt.x)*Jn,nt.y+(re.y-nt.y)*Jn-Math.sin(Jn*Math.PI)*.22*$,nt.z+(re.z-nt.z)*Jn)}Ae.needsUpdate=!0,J.bob.position.copy(re)}function I(C,F,G,J,$,nt,j){let Ut=C.outfit?.friend,Tt=st.get(C.id);Tt&&Tt.id!==Ut&&(Tt.dispose(),st.delete(C.id),Tt=void 0),Object.hasOwn(To,Ut??"")&&(Tt||(Tt=new Ro(Ut,ma),u.add(Tt.root),st.set(C.id,Tt)),Tt.root.visible=!C.behind&&!C.ride&&!C.seat,Tt.follow(G,J,$,nt,F.turn??F.heading,j),Tt.root.visible&&S.add(Tt.x,Tt.z,.2,j+.02))}function w(C,F,G,J){let $=pt.get(F.id);$?.id!==F.ride&&($?.dispose(),$=h0(F.ride),$.root.scale.setScalar(.92),u.add($.root),pt.set(F.id,$),$.at={x:G,z:J});let nt=Math.hypot(G-$.at.x,J-$.at.z),j=Math.max(-.22,Math.min(.22,Math.sin(C.heading-C.turn)*.5));$.at={x:G,z:J},nt<3&&$.roll(nt),$.root.position.set(G,0,J),$.root.rotation.set(0,C.turn,-j,"YXZ"),C.root.position.set(G-Math.sin(C.turn)*Ss.driver.back,Ss.driver.up,J-Math.cos(C.turn)*Ss.driver.back)}function K(C,F,G,J,$){let nt=pt.get(F.id);nt?.id!=="boat"&&(nt?.dispose(),nt=Xu(),u.add(nt.root),pt.set(F.id,nt),nt.at={x:G,z:J});let j=Math.hypot(G-nt.at.x,J-nt.at.z);nt.at={x:G,z:J},j<3&&nt.roll(j),nt.turn=F.fishing?nt.turn??C.turn:C.turn,nt.root.position.set(G,qu+Math.sin($/700)*.03,J),nt.root.rotation.y=nt.turn,nt.row($),C.root.position.set(G+Math.sin(nt.turn)*Er.driver.front,Er.driver.up+Math.sin($/700)*.03,J+Math.cos(nt.turn)*Er.driver.front),F.speed>.4&&(nt.wake??0)<$&&(nt.wake=$+150,y.burst(G-Math.sin(nt.turn)*1.3,.05,J-Math.cos(nt.turn)*1.3,["#ffffff","#c8f0ff"],2))}function Mt(C){let F=V.get(C.id),G=V.get(C.behind),J=ie.find(Ut=>Ut.player===C);if(!G)return;let $=pt.get(C.behind);if($?.id==="boat"){F.heading=F.turn=$.turn+Math.PI,F.root.position.set($.at.x+Math.sin($.turn)*Er.passenger.front,Er.passenger.up,$.at.z+Math.cos($.turn)*Er.passenger.front),Object.assign(J,{x:F.root.position.x,z:F.root.position.z,height:0});return}let{x:nt,z:j}=$?.at??{x:J.x,z:J.z};F.heading=F.turn=G.turn,F.root.position.set(nt-Math.sin(G.turn)*Ss.passenger.back,Ss.passenger.up,j-Math.cos(G.turn)*Ss.passenger.back),Object.assign(J,{x:F.root.position.x,z:F.root.position.z,height:Ss.passenger.up})}function dt(C){let{now:F,delta:G,players:J,identity:$}=C,nt=O.reach??0,j=(ht,$t,Ne=0)=>Math.abs(ht-O.x)<Math.max(nt,te.wide)+Ne&&$t>O.z-Math.max(nt,te.deep)-Ne&&$t<O.z+Math.max(nt,te.near)+Ne;te=D0(O),It.setFromProjectionMatrix(Ct.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),p.group.visible=!O.ready||It.intersectsBox(Ot),p.group.visible&&p.update(F,C.garden),M.update(F,O,C.fun,C.time),S.begin();let Ut=new Set,Tt=new Set,St=new Set;ie=[];let re=J.find(ht=>ht.id===$)??{x:ns(O.x),y:is(O.z)},Ae=ht=>Math.hypot(ht.x-re.x,ht.y-re.y),Xe=new Set([re,...J.filter(ht=>ht!==re).sort((ht,$t)=>Ae(ht)-Ae($t)).slice(0,2)]);for(let ht of J){Ut.add(ht.id);let $t=ct(V,ht.id,ht.animal,{lite:r&&ht.id!==$},ma);$t.simplify(Fo[o].simple>(ht.id===$?1:0)||r&&ht.id!==$||!Xe.has(ht));let Ne=ht.seat&&Po(Rn[ht.seat.kind],ht.seat.index,Rn[ht.seat.kind].capacity),en=yt(Ne?Ne.x:ht.x),wn=_t(Ne?Ne.y:ht.y),ln=Qt(ht,C),Kn=ln.kind==="swim",Es=Ne?.24:Kn?-.5:0;if(ht.fishing){let wi=eu(ht);$t.heading=Math.atan2(wi.x-ht.x,wi.y-ht.y)}else Ne?$t.heading=Ne.heading:ln.heading!==void 0?$t.heading=ln.heading:ht.fun?.kind==="race"&&!ht.fun.free?$t.heading=Math.PI/2:ht.speed>.02?$t.heading=Math.atan2(ht.vx,ht.vy):(ln.kind==="wave"||ln.mood)&&($t.heading*=.9);let ws=ht.id===$||j(en,wn,2);Yt($t,ln,ht),$t.dress(ht.outfit),$t.fade(ht.online);let jn=M.seat(ht);if($t.root.position.set(en,Es,wn),jn?($t.root.position.copy(jn.position),M.orient($t.root,jn.rails),$t.heading=$t.turn=0):$t.root.quaternion.identity(),$t.root.visible=ws&&!(jn&&ht.id===$&&C.fun?.seatView),ws?$t.update(G,F,{...ln,speed:Ne||["fish","row","ride","perch","swim","whee","aim"].includes(ln.kind)?0:ht.speed}):$t.turn=$t.heading,ln.kind==="ride"&&(St.add(ht.id),w($t,ht,en,wn)),ht.ride==="boat"&&(St.add(ht.id),K($t,ht,en,wn,F)),St.has(ht.id)&&(pt.get(ht.id).root.visible=ws),!ws||jn){let wi=st.get(ht.id);wi&&(wi.root.visible=!1)}if(!ws){ie.push({player:ht,x:en,z:wn,height:Es});continue}if(jn){ie.push({player:ht,x:jn.position.x,z:jn.position.z,height:jn.position.y,hits:jn.hits});continue}!Kn&&!ys(ht)?S.add(en,wn,ln.kind==="ride"?.7:.46-$t.lift*.2):Kn&&ht.speed>.1&&($t.dustAt??0)<F&&($t.dustAt=F+170,y.burst(en,.1,wn,["#ffffff","#c8f0ff"],3)),ht.fishing&&(Tt.add(ht.id),le($t,ht,F)),!Kn&&!ht.behind&&ht.ride!=="boat"&&ht.speed>.5&&($t.dustAt??0)<F&&($t.dustAt=F+190,y.dust(en,wn)),I(ht,$t,G,F,en,wn,Kn?-.3:0),ie.push({player:ht,x:en,z:wn,height:ln.kind==="ride"?Ss.driver.up:Es})}for(let{player:ht}of ie)ht.behind&&Mt(ht);for(let[ht,$t]of pt)St.has(ht)||($t.dispose(),pt.delete(ht));for(let[ht,$t]of it)Tt.has(ht)||($t.rope.removeFromParent(),$t.rope.geometry.dispose(),$t.bob.removeFromParent(),it.delete(ht));for(let[ht,$t]of Object.entries(C.bots))for(let{id:Ne,index:en}of $t){let wn=ht+Ne,ln=Po(Rn[ht],en,Rn[ht].capacity);Ut.add(wn);let Kn=ct(V,wn,um[Number(Ne.split("-").at(-1))],{lite:!0},ma);Kn.heading=ln.heading,Kn.root.position.set(yt(ln.x),.24,_t(ln.y)),(Kn.root.visible=j(yt(ln.x),_t(ln.y),2))&&(Kn.update(G,F,{kind:"sit",time:F}),S.add(yt(ln.x),_t(ln.y),.4))}for(let ht of M.cars)if(ht.bot&&j(yt(ht.x),_t(ht.y),3)){Ut.add(ht.id);let $t=ct(V,ht.id,ht.animal,{lite:!0},ma),Ne=M.seat({id:ht.id,fun:{kind:"karts"}});$t.root.position.copy(Ne.position),M.orient($t.root,Ne.rails),$t.heading=$t.turn=0,$t.update(G,F,{kind:"whee",time:F,driving:!0}),ie.push({player:{id:ht.id,name:ht.name,bot:!0},x:Ne.position.x,z:Ne.position.z,height:Ne.position.y,hits:ht.hits})}Q(V,Ut),Q(st,Ut);let Jn=new Set;for(let ht of C.children){Jn.add(ht.id);let $t=ct(H,ht.id,ht.animal,{lite:!0},Nm);if(ht.speed>.02&&($t.heading=Math.atan2(ht.vx,ht.vy)),$t.root.position.set(yt(ht.x),0,_t(ht.y)),!($t.root.visible=j(yt(ht.x),_t(ht.y),2))){$t.turn=$t.heading;continue}$t.update(G,F,ht.following===null?{kind:"think",time:F,speed:ht.speed}:{speed:ht.speed,mood:ht.speed?"happy":void 0}),S.add(yt(ht.x),_t(ht.y),.28)}Q(H,Jn),x.root.visible=j(x.root.position.x,x.root.position.z,2),x.root.visible&&x.update(G,F,C.marketThrowing?{kind:"toss",time:F%520,mood:"dizzy"}:{});for(let ht of C.garden.piles)if(!D.has(ht.id)){let $t=h.make("poop");$t.position.set(yt(ht.x),0,_t(ht.y)),$t.castShadow=!0,u.add($t),D.set(ht.id,{mesh:$t,born:F})}for(let[ht,$t]of D){if(!C.garden.piles.some(en=>en.id===ht)){$t.mesh.removeFromParent(),D.delete(ht);continue}let Ne=(F-$t.born)/420;$t.mesh.scale.setScalar(1.15*(Ne<1?Math.max(.01,1+Math.sin(Ne*9)*.25*(1-Ne))*Math.min(1,Ne*3):1))}Dt(C),C.garden.houseActive&&Math.random()<G*7&&y.hearts(yt(je.x),2.1,_t(je.y)+.7);for(let ht of C.gestures)ht.action==="hug"&&Math.random()<G*8&&y.hearts(yt(ht.pose.center.x),1.25,_t(ht.pose.center.y)),ht.action==="bonk"&&ht.pose.hit&&Vt+200<F&&(Vt=F,y.burst(yt(ht.pose.target.x),1.2,_t(ht.pose.target.y),["#ffe27a","#fff6d5","#ffb24d"],7));!i.matches&&Math.abs(O.x)<13&&Math.abs(O.z)<9&&Math.random()<G*5&&y.petal(O.x+(Math.random()-.3)*14,5,O.z+(Math.random()-.6)*9);let wr=J.find(ht=>ht.id===$);v.update(G,F,C.time,O,C.hunt,wr),_.update(G,F,C.time,O,wr,S,C.hunt,(ht,$t)=>{if(!v.returned(ht,$t))return!1;let Ne=_.list.find(en=>en.id===ht);return v.puff(yt(Ne.x),_t(Ne.y)),!0}),g.update(F,C.time,O,C.farm,new Map(J.map(ht=>[ht.id,ht.name])),$),E.update(F,O,C.beach,S),m.update(G,F,O,i.matches,d,te),S.end()}function Dt(C){let{now:F,projectiles:G,players:J}=C,$=new Set;for(let nt of G){let j=(F-nt.started)/480;if(j<0||j>=1)continue;$.add(nt);let Ut=q.get(nt);Ut||(Ut=h.make(nt.icon??mr[nt.action].icon),Ut.scale.setScalar(1.3),Ut.castShadow=!0,u.add(Ut),q.set(nt,Ut));let Tt=J.find(Ae=>Ae.id===nt.target)??nt.to,St=nt.from.x+(Tt.x-nt.from.x)*j,re=nt.from.y+(Tt.y-nt.from.y)*j;Ut.position.set(yt(St),.75+Math.sin(j*Math.PI)*1.35,_t(re)),Ut.rotation.set(j*9,j*6,0)}for(let[nt,j]of q)if(!$.has(nt)){j.removeFromParent(),q.delete(nt);let Ut=ie.find(Tt=>Tt.player.id===nt.target);if(!Ut||F-nt.started>900)continue;nt.action==="flower"?y.hearts(Ut.x,1.1,Ut.z,6):y.burst(Ut.x,.9,Ut.z,nt.action==="poop"?["#8a5a3a","#a97650","#6f452c"]:["#ffe27a","#fff6d5","#8fc3ee"])}}let Lt=(C,F,G)=>{F.inside&&b.place(C,F,G)};function ot(C){b.begin();let{now:F,identity:G}=C;for(let{player:J,x:$,z:nt,height:j,hits:Ut}of ie){let Tt=qt($,j+1.52,nt);if(!Tt.seen)continue;let St=C.speech.get(J.id),re=St?.expires>F;if(re&&b.speech(J.id,Tt,St.value,J.id===G,R.width),!Tt.inside)continue;Ut!==void 0&&b.place("hits"+J.id,qt($,j+1.95,nt),"\u{1F4A5} "+Ut),b.name(J,Tt,J.id===G);let Ae=C.impacts.get(J.id),Xe=C.reactions.get(J.id),Jn=Ae&&F-Ae.started<1320?mr[Ae.action].impact:Xe?.expires>F?Xe.value:"";Jn&&b.mark(J.id,Tt,Jn,re)}if(G){for(let[$,nt]of Object.entries(Rn))Lt($,qt(yt(nt.x),1.62,_t(nt.y)),nt.label);let J=ie.find(({player:$})=>$.id===G)?.player;if(J)for(let $ of _.list)$.root.visible&&Math.hypot($.x-J.x,$.y-J.y)<(J.bow?420:190)&&Lt($.id,qt(yt($.x),hi[$.kind].tall+.3,_t($.y)),hi[$.kind].label+(C.hunt.left($)&&" "+C.hunt.left($)));E.rally&&Lt("ball",qt(E.rally.x,E.rally.y,E.rally.z),E.rally.text),Lt("house",qt(yt(je.x),3.35,_t(je.y)),"Nh\xE0 t\xECnh y\xEAu")}b.end()}function lt(C){if(k)return;let F=performance.now();if(c.info.reset(),c.shadowMap.autoUpdate=!0,Qi.value=i.matches?0:C.now/1e3,gt(C.rawDelta),A.paint(c,R,C),N){P.render(c,C);return}let G=C.players.find(j=>j.id===C.identity),J=C.garden.visitors.includes(C.identity);dt(C);let $=G?{x:yt(G.x),z:_t(G.y)}:J?{x:yt(je.x),z:_t(je.doorY)}:null,nt=M.shot(G,C.fun?.seatView,d.aspect,C.now);nt?Ht(C.delta,nt):Pt(C.delta,$,J||!!(G?.gesture&&G.gesture.kind)),G&&!nt?(Y.set($.x,.7,$.z).applyMatrix4(d.matrixWorldInverse),oh.point.value.set(Y.x/-Y.z,Y.y/-Y.z,-Y.z,.15)):oh.point.value.w=0,y.update(C.delta),ot(C),c.setClearAlpha(1),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!(W++%Fo[o].every),c.render(u,d),Nt.stats={calls:c.info.render.calls,triangles:c.info.render.triangles,level:o,cpu:performance.now()-F}}let Nt={stats:null,scene:u,library:s,resize:ut,render:lt,setTable:Z,table:P,preview:A.set,pick(C,F,G){let J=ie.filter(({player:j})=>j.id!==G&&j.online).sort((j,Ut)=>Ut.z-j.z);for(let{player:j,x:Ut,z:Tt,height:St}of J){let re=qt(Ut,St+1.5,Tt),Ae=qt(Ut,St,Tt),Xe=(Ae.y-re.y)*.38+6;if(Math.abs(C-Ae.x)<Xe&&F>re.y-4&&F<Ae.y+10)return{player:j}}let $=qt(yt(je.x),3,_t(je.y)),nt=qt(yt(je.x),0,_t(je.doorY));if(Math.abs(C-nt.x)<(nt.y-$.y)*.42&&F>$.y&&F<nt.y+12)return{house:!0};for(let j of _.list){if(!j.root.visible)continue;let Ut=hi[j.kind].tall,Tt=qt(yt(j.x),Ut,_t(j.y)),St=qt(yt(j.x),0,_t(j.y));if(Math.abs(C-St.x)<(St.y-Tt.y)*.42+10&&F>Tt.y-6&&F<St.y+12)return{beast:j.id}}return at.setFromCamera(new vt(C/R.width*2-1,1-F/R.height*2),d),at.ray.intersectPlane(wt,Y)?{ground:{x:ns(Y.x),y:is(Y.z)}}:{}},soil(){g.refresh()},work({kind:C,x:F,y:G,crop:J}){let $=yt(F),nt=_t(G);if(g.refresh(),C==="water")for(let j=0;j<3;j++)setTimeout(()=>y.burst($,.7,nt,["#8fd8f5","#c8f0ff","#6fc0ea"],8),180+j*170);else C==="harvest"?(y.burst($,.5,nt,["#ffe27a","#fff6d5","#a9dc6a"],12),y.confetti($,.8,nt,8)):C==="worm"?y.burst($,.4,nt,["#a8d86a","#86c24a"],6):C==="pick"?y.burst($,.4,nt,["#fff6d5","#ffe27a","#ffffff"],9):C==="sand"?y.burst($,.3,nt,["#f3dfae","#e6c98c","#fff3d0"],9):y.burst($,.25,nt,["#a97650","#8a5a3a","#c79a6c"],8)},cheerBeast(C,F){let G=_.cheer(C,F);G&&y.hearts(yt(G.x),hi[G.kind].tall*.85,_t(G.y),7)},sight(C,F){let{x:G,y:J,z:$}=M.aimPoint(C,F);return qt(G,J,$)},locate(C){let F=ie.find(({player:G})=>G.id===C);return F&&qt(F.x,F.height+.8,F.z)},clear(){for(let C of[V,H,st])Q(C,new Set);for(let C of pt.values())C.dispose();pt.clear();for(let{mesh:C}of D.values())C.removeFromParent();D.clear(),y.clear(),b.clear(),O.ready=!1}};async function Zt(){let C=[],F=[];u.traverse(G=>{G.isLight||G===u||!G.isObject3D||(C.push([G,G.visible,G.frustumCulled]),G.visible=!0,G.frustumCulled=!1,G.isInstancedMesh&&!G.count&&(F.push(G),G.count=1))}),d.position.set(0,14,14),d.lookAt(0,0,0),d.updateMatrixWorld(),await Promise.race([c.compileAsync(u,d),new Promise(G=>{setTimeout(G,4e3)})]),c.setViewport(0,0,1,1),c.render(u,d),c.setViewport(0,0,R.width,R.height);for(let[G,J,$]of C)G.visible=J,G.frustumCulled=$;for(let G of F)G.count=0}function B(){let C=Object.entries(ha).filter(([,{slot:J}])=>J==="top"||J==="pants");C.push(["party",ha.party]);let F=new Mi(s,"corgi",{lite:!0}),G=()=>{let[J,{slot:$}]=C.pop();F.dress({[$]:J}),k||c.compileAsync(F.root,d,u),C.length?setTimeout(G,250):F.dispose()};setTimeout(G,1500)}return U=n.parentElement,ut(),await Zt(),B(),Nt}var D0=({distance:n,aspect:t=1.6})=>({wide:n*.42*Math.max(1,t)+4.2,deep:n*.72+3.5,near:n*.3+5});function N0(n,t){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(40,70,45,.5)"),s.addColorStop(.55,"rgba(40,70,45,.3)"),s.addColorStop(1,"rgba(40,70,45,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Oe(new fn(2,2).rotateX(-Math.PI/2),new Ye({map:new si(e),transparent:!0,depthWrite:!1}),t);r.frustumCulled=!1,r.renderOrder=1,n.add(r);let a=new Jt,o=0;return{begin(){o=0},add(l,c,h,u=.02){o<t&&r.setMatrixAt(o++,a.makeScale(h,1,h*.85).setPosition(l,u,c))},end(){r.count=o,r.instanceMatrix.needsUpdate=!0}}}function Cb(n){let t=new Is;Yu(t).position.set(-3,5,6);let i=new bn(22,1,.1,40),s=new Map,r=new Map,a;return{set(o,l){l?s.set(o,Object.assign(l,{fresh:!0})):s.delete(o)},paint(o,l,c){for(let[h,u]of s){if(!u.live&&!u.fresh||u.when?.()===!1)continue;u.fresh=!1;let f=h.id||u.animal,d=r.get(f);(!d||d.animal!==u.animal)&&(d?.dispose(),d=new Mi(n,u.animal,{seed:1.2}),r.set(f,d),t.add(d.root));for(let x of r.values())x.root.visible=x===d;d.dress(u.outfit);let p=Object.hasOwn(To,u.outfit?.friend??"")?u.outfit.friend:void 0;a?.id!==p&&(a?.dispose(),a=p&&new Ro(p,1),a&&t.add(a.root)),a&&(a.root.visible=!u.close,Object.assign(a,{x:.62,z:.5,floor:0,heading:-.2}),a.pose((u.live?c.now:1500)/1e3)),d.heading=u.turn?.(c.now)??.22;let y=u.live?1:40;for(let x=0;x<y;x++)d.update(u.live?c.delta:.03,u.live?c.now:1500,u.act?.(c.now)??{});let m=o.getPixelRatio(),g=Math.min(1/m,l.width/h.width,l.height/h.height),_=h.width*g,M=h.height*g;i.aspect=_/M,i.updateProjectionMatrix();let v=u.close?4.7:7;i.position.set(0,u.close?1.55:1.8,v),i.lookAt(0,u.close?1.42:1.16,0);let E=o.domElement;o.setViewport(0,0,_,M),o.setScissor(0,0,_,M),o.setScissorTest(!0),o.setClearColor(0,0),o.render(t,i);let b=h.getContext("2d");b.clearRect(0,0,h.width,h.height),b.drawImage(E,0,E.height-M*m,_*m,M*m,0,0,h.width,h.height),o.setScissorTest(!1),o.setViewport(0,0,l.width,l.height)}}}}export{Rb as createView,Ab as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

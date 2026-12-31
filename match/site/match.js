/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var df=0,wh=1,pf=2;var jo=1,mf=2,Di=3,Yi=0,mn=1,oi=2,Ji=0,ks=1,Eh=2,Ah=3,Ch=4,gf=5,ds=100,xf=101,_f=102,yf=103,vf=104,Mf=200,Sf=201,bf=202,Tf=203,nl=204,il=205,wf=206,Ef=207,Af=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,Df=214,Tl=0,wl=1,El=2,Vs=3,Al=4,Cl=5,Rl=6,Il=7,Pl=0,Uf=1,Nf=2,$i=0,Ff=1,Of=2,Bf=3,zf=4,kf=5,Vf=6,Hf=7;var Rh=300,qs=301,Ys=302,Ll=303,Dl=304,ta=306,Pr=1e3,Pi=1001,Lr=1002,ri=1003,Gf=1004;var ea=1005;var xi=1006,Ul=1007;var ys=1008;var yi=1009,Ih=1010,Ph=1011,qr=1012,Nl=1013,vs=1014,Ui=1015,Yr=1016,Fl=1017,Ol=1018,Zr=1020,Lh=35902,Dh=35899,Uh=1021,Nh=1022,ai=1023,Dr=1026,Jr=1027,Fh=1028,Bl=1029,Oh=1030,zl=1031;var kl=1033,na=33776,ia=33777,sa=33778,ra=33779,Vl=35840,Hl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37808,Jl=37809,$l=37810,Kl=37811,Ql=37812,jl=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,dc=36285,pc=36286;var Eo=2300,sl=2301,tl=2302,xh=2400,_h=2401,yh=2402;var Wf=3200,Xf=3201;var mc=0,qf=1,Ki="",vn="srgb",Hs="srgb-linear",Ao="linear",ge="srgb";var zs=7680;var vh=519,Yf=512,Zf=513,Jf=514,Bh=515,$f=516,Kf=517,Qf=518,jf=519,rl=35044;var zh="300 es",gi=2e3,Co=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,ol=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Tp(n,t){return(n%t+t)%t}function Yc(n,t,e){return(1-e)*n+e*t}function Ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==h||u!==g){let m=1-a,p=l*d+c*h+u*g+f*x,v=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let A=Math.sqrt(T),w=Math.atan2(A,p*v);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let M=a*v;if(l=l*m+d*M,c=c*m+h*M,u=u*m+g*M,f=f*m+x*M,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*h-c*d,t[e+1]=l*g+u*d+c*f-a*h,t[e+2]=c*g+u*h+a*d-l*f,t[e+3]=u*g-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),d=l(i/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new z,Gu=new ke,Jt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],T=s[4],M=s[7],A=s[2],w=s[5],C=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*T+l*w,r[6]=o*p+a*M+l*C,r[1]=c*x+u*v+f*A,r[4]=c*m+u*T+f*w,r[7]=c*p+u*M+f*C,r[2]=d*x+h*v+g*A,r[5]=d*m+h*T+g*w,r[8]=d*p+h*M+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,g=e*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new Jt;function kh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function td(){let n=Ur("canvas");return n.style.display="block",n}var Wu={};function Nr(n){n in Wu||(Wu[n]=!0,console.warn(n))}function ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var le=wp();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=Ur("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ap=0,Kc=new z,Cn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=xi,o=ys,a=ai,l=yi,c=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=fs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Rh;Cn.DEFAULT_ANISOTROPY=1;var Fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(h+1)/2,A=(p+1)/2,w=(u+d)/4,C=(f+x)/4,L=(g+m)/4;return T>M&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=C/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=L/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Cn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ro=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),Ua.subVectors(this.max,yo),pr.subVectors(t.a,yo),mr.subVectors(t.b,yo),gr.subVectors(t.c,yo),os.subVectors(mr,pr),as.subVectors(gr,mr),Ns.subVectors(pr,gr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Ns.z,Ns.y,os.z,0,-os.x,as.z,0,-as.x,Ns.z,0,-Ns.x,-os.y,os.x,0,-as.y,as.x,0,-Ns.y,Ns.x,0];return!Qc(e,pr,mr,gr,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,pr,mr,gr,Ua))?!1:(Na.crossVectors(os,as),e=[Na.x,Na.y,Na.z],Qc(e,pr,mr,gr,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new z,new z,new z,new z,new z,new z,new z,new z],di=new z,Da=new ps,pr=new z,mr=new z,gr=new z,os=new z,as=new z,Ns=new z,yo=new z,Ua=new z,Na=new z,Fs=new z;function Qc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Cp=new ps,vo=new z,jc=new z,Or=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(jc)),this.expandByPoint(vo.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ki=new z,th=new z,Fa=new z,ls=new z,eh=new z,Oa=new z,nh=new z,Io=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){th.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fa),a=ls.dot(this.direction),l=-ls.dot(Fa),c=ls.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*l-a,d=o*a-l,g=r*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(th).addScaledVector(Fa,d),h}intersectSphere(t,e){ki.subVectors(t.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,s,r){eh.subVectors(e,t),Oa.subVectors(i,t),nh.crossVectors(eh,Oa);let o=this.direction.dot(nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);let l=a*this.direction.dot(Oa.crossVectors(ls,Oa));if(l<0)return null;let c=a*this.direction.dot(eh.cross(ls));if(c<0||l+c>o)return null;let u=-a*ls.dot(nh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,d,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,d,h,g,x,m)}set(t,e,i,s,r,o,a,l,c,u,f,d,h,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,g=c*u,x=c*f;e[0]=d+x*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,g=c*u,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Ip)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),cs.crossVectors(i,qn),cs.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),cs.crossVectors(i,qn)),cs.normalize(),Ba.crossVectors(qn,cs),s[0]=cs.x,s[4]=Ba.x,s[8]=qn.x,s[1]=cs.y,s[5]=Ba.y,s[9]=qn.y,s[2]=cs.z,s[6]=Ba.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],T=i[7],M=i[11],A=i[15],w=s[0],C=s[4],L=s[8],b=s[12],y=s[1],I=s[5],O=s[9],H=s[13],B=s[2],q=s[6],X=s[10],it=s[14],V=s[3],rt=s[7],ct=s[11],yt=s[15];return r[0]=o*w+a*y+l*B+c*V,r[4]=o*C+a*I+l*q+c*rt,r[8]=o*L+a*O+l*X+c*ct,r[12]=o*b+a*H+l*it+c*yt,r[1]=u*w+f*y+d*B+h*V,r[5]=u*C+f*I+d*q+h*rt,r[9]=u*L+f*O+d*X+h*ct,r[13]=u*b+f*H+d*it+h*yt,r[2]=g*w+x*y+m*B+p*V,r[6]=g*C+x*I+m*q+p*rt,r[10]=g*L+x*O+m*X+p*ct,r[14]=g*b+x*H+m*it+p*yt,r[3]=v*w+T*y+M*B+A*V,r[7]=v*C+T*I+M*q+A*rt,r[11]=v*L+T*O+M*X+A*ct,r[15]=v*b+T*H+M*it+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*h-i*l*h)+x*(+e*l*h-e*c*d+r*o*d-s*o*h+s*c*u-r*l*u)+m*(+e*c*f-e*a*h-r*o*f+i*o*h+r*a*u-i*c*u)+p*(-s*a*u-e*l*f+e*a*d+s*o*f-i*o*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*d*c+x*l*h-a*m*h-f*l*p+a*d*p,T=g*d*c-u*m*c-g*l*h+o*m*h+u*l*p-o*d*p,M=u*x*c-g*f*c+g*a*h-o*x*h-u*a*p+o*f*p,A=g*f*l-u*x*l-g*a*d+o*x*d+u*a*m-o*f*m,w=e*v+i*T+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=v*C,t[1]=(x*d*r-f*m*r-x*s*h+i*m*h+f*s*p-i*d*p)*C,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*C,t[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*h-i*l*h)*C,t[4]=T*C,t[5]=(u*m*r-g*d*r+g*s*h-e*m*h-u*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*h+e*l*h)*C,t[8]=M*C,t[9]=(g*f*r-u*x*r-g*i*h+e*x*h+u*i*p-e*f*p)*C,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*C,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*h-e*a*h)*C,t[12]=A*C,t[13]=(u*x*s-g*f*s+g*i*d-e*x*d-u*i*m+e*f*m)*C,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*C,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,g=r*f,x=o*u,m=o*f,p=a*f,v=l*c,T=l*u,M=l*f,A=i.x,w=i.y,C=i.z;return s[0]=(1-(x+p))*A,s[1]=(h+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(h-M)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+T)*C,s[9]=(m-v)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);let c=1/r,u=1/o,f=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),h=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),h=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new z,pi=new Ue,Rp=new z(0,0,0),Ip=new z(1,1,1),cs=new z,Ba=new z,qn=new z,Yu=new Ue,Zu=new ke,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,Ju=new z,_r=new ke,Vi=new Ue,za=new z,Mo=new z,Lp=new z,Dp=new ke,$u=new z(1,0,0),Ku=new z(0,1,0),Qu=new z(0,0,1),ju={type:"added"},Up={type:"removed"},yr={type:"childadded",child:null},ih={type:"childremoved",child:null},pn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Rn,i=new ke,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Jt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?za.copy(t):za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Mo,za,this.up):Vi.lookAt(za,Mo,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Vi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new z(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new z,Hi=new z,sh=new z,Gi=new z,vr=new z,Mr=new z,tf=new z,rh=new z,oh=new z,ah=new z,lh=new Fe,ch=new Fe,hh=new Fe,Wi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),Hi.subVectors(i,e),sh.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Hi),l=mi.dot(sh),c=Hi.dot(Hi),u=Hi.dot(sh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,i),hh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),Hi.subVectors(t,e),mi.cross(Hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),mi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,i),Mr.subVectors(r,i),rh.subVectors(t,i);let l=vr.dot(rh),c=Mr.dot(rh);if(l<=0&&c<=0)return e.copy(i);oh.subVectors(t,s);let u=vr.dot(oh),f=Mr.dot(oh);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(vr,o);ah.subVectors(t,r);let h=vr.dot(ah),g=Mr.dot(ah);if(g>=0&&h<=g)return e.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Mr,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return tf.subVectors(r,s),a=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(tf,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},ka={h:0,s:0,l:0};function uh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Tp(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=uh(o,r,t+1/3),this.g=uh(o,r,t),this.b=uh(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return le.workingToColorSpace(yn.copy(this),t),Math.round(ie(yn.r*255,0,255))*65536+Math.round(ie(yn.g*255,0,255))*256+Math.round(ie(yn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=vn){le.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(ka);let i=Yc(hs.h,ka.h,e),s=Yc(hs.s,ka.s,e),r=Yc(hs.l,ka.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Vt;Vt.NAMES=nd;var Np=0,_i=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=ks,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ms=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new z,Va=new Ot,Fp=0,hn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rl,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var Po=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Op=0,ii=new Ue,fh=new pn,Sr=new z,Yn=new ps,So=new ps,cn=new z,In=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kh(t)?Lo:Po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Yn.min,So.min),Yn.expandByPoint(cn),cn.addVectors(Yn.max,So.max),Yn.expandByPoint(cn)):(Yn.expandByPoint(So.min),Yn.expandByPoint(So.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(t,c),cn.add(Sr)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new z,l[L]=new z;let c=new z,u=new z,f=new z,d=new Ot,h=new Ot,g=new Ot,x=new z,m=new z;function p(L,b,y){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),d.fromBufferAttribute(r,L),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(c),f.sub(c),h.sub(d),g.sub(d);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(I),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(I),a[L].add(x),a[b].add(x),a[y].add(x),l[L].add(m),l[b].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,b=v.length;L<b;++L){let y=v[L],I=y.start,O=y.count;for(let H=I,B=I+O;H<B;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new z,M=new z,A=new z,w=new z;function C(L){A.fromBufferAttribute(s,L),w.copy(A);let b=a[L];T.copy(b),T.sub(A.multiplyScalar(A.dot(b))).normalize(),M.crossVectors(w,b);let I=M.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,I)}for(let L=0,b=v.length;L<b;++L){let y=v[L],I=y.start,O=y.count;for(let H=I,B=I+O;H<B;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new hn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,i);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Ue,Os=new Io,Ha=new Or,nf=new z,Ga=new z,Wa=new z,Xa=new z,dh=new z,qa=new z,sf=new z,Ya=new z,Bn=class extends pn{constructor(t=new In,e=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(dh.fromBufferAttribute(f,t),o?qa.addScaledVector(dh,u):qa.addScaledVector(dh.sub(e),u))}e.add(qa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Ha.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ha,nf)===null||Os.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Os.copy(t.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=v,A=T;M<A;M+=3){let w=a.getX(M),C=a.getX(M+1),L=a.getX(M+2);s=Za(this,p,t,i,c,u,f,w,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=Za(this,o,t,i,c,u,f,v,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=v,A=T;M<A;M+=3){let w=M,C=M+1,L=M+2;s=Za(this,p,t,i,c,u,f,w,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=m,T=m+1,M=m+2;s=Za(this,o,t,i,c,u,f,v,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bp(n,t,e,i,s,r,o,a){let l;if(t.side===mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Yi,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:n}}function Za(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ga),n.getVertexPosition(l,Wa),n.getVertexPosition(c,Xa);let u=Bp(n,t,e,i,Ga,Wa,Xa,sf);if(u){let f=new z;Wi.getBarycoord(sf,Ga,Wa,Xa,f),s&&(u.uv=Wi.getInterpolatedAttribute(s,a,l,c,f,new Ot)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,l,c,f,new Ot)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Wi.getNormal(Ga,Wa,Xa,d.normal),u.face=d,u.barycoord=f}return u}var gs=class n extends In{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function g(x,m,p,v,T,M,A,w,C,L,b){let y=M/C,I=A/L,O=M/2,H=A/2,B=w/2,q=C+1,X=L+1,it=0,V=0,rt=new z;for(let ct=0;ct<X;ct++){let yt=ct*I-H;for(let Yt=0;Yt<q;Yt++){let he=Yt*y-O;rt[x]=he*v,rt[m]=yt*T,rt[p]=B,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=w>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(Yt/C),f.push(1-ct/L),it+=1}}for(let ct=0;ct<L;ct++)for(let yt=0;yt<C;yt++){let Yt=d+yt+q*ct,he=d+yt+q*(ct+1),fe=d+(yt+1)+q*(ct+1),oe=d+(yt+1)+q*ct;l.push(Yt,he,oe),l.push(he,fe,oe),V+=6}a.addGroup(h,V,b),h+=V,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Mn(n){let t={};for(let e=0;e<n.length;e++){let i=Zs(n[e]);for(let s in i)t[s]=i[s]}return t}function zp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var id={clone:Zs,merge:Mn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new z,rf=new Ot,of=new Ot,dn=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Tr=1,hl=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(br,Tr,t,e);s.layers=this.layers,this.add(s);let r=new dn(br,Tr,t,e);r.layers=this.layers,this.add(r);let o=new dn(br,Tr,t,e);o.layers=this.layers,this.add(o);let a=new dn(br,Tr,t,e);a.layers=this.layers,this.add(a);let l=new dn(br,Tr,t,e);l.layers=this.layers,this.add(l);let c=new dn(br,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends Cn{constructor(t=[],e=qs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ul=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Bn(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=xi),new hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xi=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},No=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fo=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new z,kr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ii(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vr=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,bo=new z,Er=new z,Ar=new z,Cr=new Ot,To=new Ot,sd=new Ue,Ja=new z,wo=new z,$a=new z,af=new Ot,ph=new Ot,lf=new Ot,Bo=class extends pn{constructor(t=new Vr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new In;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oo(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new kr(i,3,0,!1)),wr.setAttribute("uv",new kr(i,2,3,!1))}this.geometry=wr,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ka(Ja.set(-.5,-.5,0),Ar,o,Er,s,r),Ka(wo.set(.5,-.5,0),Ar,o,Er,s,r),Ka($a.set(.5,.5,0),Ar,o,Er,s,r),af.set(0,0),ph.set(1,0),lf.set(1,1);let a=t.ray.intersectTriangle(Ja,wo,$a,!1,bo);if(a===null&&(Ka(wo.set(-.5,.5,0),Ar,o,Er,s,r),ph.set(0,1),a=t.ray.intersectTriangle(Ja,$a,wo,!1,bo),a===null))return;let l=t.ray.origin.distanceTo(bo);l<t.near||l>t.far||e.push({distance:l,point:bo.clone(),uv:Wi.getInterpolation(bo,Ja,wo,$a,af,ph,lf,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ka(n,t,e,i,s,r){Cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(To.x=r*Cr.x-s*Cr.y,To.y=s*Cr.x+r*Cr.y):To.copy(Cr),n.copy(t),n.x+=To.x,n.y+=To.y,n.applyMatrix4(sd)}var mh=new z,Gp=new z,Wp=new Jt,si=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mh.subVectors(i,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Or,Xp=new Ot(.5,.5),Qa=new z,Hr=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,h-u,p-g,A-v).normalize(),s[1].setComponents(c+o,h+u,p+g,A+v).normalize(),s[2].setComponents(c+a,h+f,p+x,A+T).normalize(),s[3].setComponents(c-a,h-f,p-x,A-T).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,h-d,p-m,A-M).normalize();else if(s[4].setComponents(c-l,h-d,p-m,A-M).normalize(),e===gi)s[5].setComponents(c+l,h+d,p+m,A+M).normalize();else if(e===Co)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Xp.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zo=class extends Cn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends Cn{constructor(t,e,i=vs,s,r,o,a=ri,l=ri,c,u=Dr,f=1){if(u!==Dr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vo=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ho=class n extends In{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(h,2));function v(){let M=new z,A=new z,w=0,C=(e-t)/i;for(let L=0;L<=r;L++){let b=[],y=L/r,I=y*(e-t)+t;for(let O=0;O<=s;O++){let H=O/s,B=H*l+a,q=Math.sin(B),X=Math.cos(B);A.x=I*q,A.y=-y*i+m,A.z=I*X,f.push(A.x,A.y,A.z),M.set(q,C,X).normalize(),d.push(M.x,M.y,M.z),h.push(H,1-y),b.push(g++)}x.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let y=x[b][L],I=x[b+1][L],O=x[b+1][L+1],H=x[b][L+1];(t>0||b!==0)&&(u.push(y,I,H),w+=3),(e>0||b!==r-1)&&(u.push(I,O,H),w+=3)}c.addGroup(p,w,0),p+=w}function T(M){let A=g,w=new Ot,C=new z,L=0,b=M===!0?t:e,y=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*y,0),d.push(0,y,0),h.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let B=O/s*l+a,q=Math.cos(B),X=Math.sin(B);C.x=b*X,C.y=m*y,C.z=b*q,f.push(C.x,C.y,C.z),d.push(0,y,0),w.x=q*.5+.5,w.y=X*.5*y+.5,h.push(w.x,w.y),g++}for(let O=0;O<s;O++){let H=A+O,B=I+O;M===!0?u.push(B,B+1,H):u.push(B+1,B,H),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Go=class n extends In{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new z,d=new Ot,h=new z,g=new z,x=new z,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=e;v++){let T=i+v*u*s,M=Math.sin(T),A=Math.cos(T);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*A,o.push(f.x,f.y,f.z),d.x=v/e,d.y=w/(t.length-1),a.push(d.x,d.y);let C=l[3*w+0]*M,L=l[3*w+1],b=l[3*w+0]*A;c.push(C,L,b)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let M=T+v*t.length,A=M,w=M+t.length,C=M+t.length+1,L=M+1;r.push(A,w,L),r.push(C,L,w)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Gs=class n extends In{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let T=0;T<c;T++){let M=T*f-r;g.push(M,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let T=v+c*p,M=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;h.push(T,M,w),h.push(M,A,w)}this.setIndex(h),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wo=class n extends In{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,d=(e-t)/s,h=new z,g=new Ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,T=v,M=v+i+1,A=v+i+2,w=v+1;a.push(T,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Gr=class n extends In{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,d=new z,h=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let w=A/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+T*a),f.y=t*Math.cos(o+T*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(w+M,1-T),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=u[p][v+1],M=u[p][v],A=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&h.push(T,M,w),(p!==i-1||l<Math.PI)&&h.push(M,A,w)}this.setIndex(h),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xo=class extends _i{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var qo=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ja(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=t,a=2*e-i;break;case yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=t,l=2*i-e;break;case yh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-h)*m+(1.5+h)*x+.5*g,M=h*m-h*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+v*o[c+A]+T*o[l+A]+M*o[f+A];return r}},ml=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},gl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=sl;var xs=class extends Jn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Eo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="color";var _l=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";var yl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Jn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Eo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="vector";var el={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ml=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=new Ml,Wr=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Sl=class extends Wr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=el.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Rr.get(o);f===void 0&&(f=[],Rr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Ur("img");function l(){u(),e&&e(this);let f=Rr.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),el.remove(`image:${t}`);let d=Rr.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(f)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),el.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Zo=class extends Wr{constructor(t){super(t)}load(t,e,i,s){let r=new Cn,o=new Sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Jo=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$o=class extends Jo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gh=new Ue,cf=new z,hf=new z,Mh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ko=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends Mh{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hh="\\[\\]\\.:\\/",Yp=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",Zp="[^"+Hh.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Gh),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),jp=new RegExp("^"+Jp+$p+Kp+Qp+"$"),tm=["material","materials","bones","map"],bh=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=bh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var uf=new Ue,Qo=class{constructor(t,e,i=0,s=1/0){this.ray=new Io(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,i=[]){return Th(t,this,i,e),i.sort(ff),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Th(t[s],this,i,e);return i.sort(ff),i}};function ff(n,t){return n.distance-t.distance}function Th(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Th(r[o],t,e,!0)}}function Wh(n,t,e,i){let s=em(i);switch(e){case Uh:return n*t;case Fh:return n*t/s.components*s.byteLength;case Bl:return n*t/s.components*s.byteLength;case Oh:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Nh:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case kl:return n*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Vl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(n){switch(n){case yi:case Ih:return{byteLength:1,components:1};case qr:case Ph:case Yr:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case vs:case Nl:case Ui:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function am(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,og=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ag=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,w0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,C0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R0=`#define PHONG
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
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,D0=`#define TOON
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
}`,U0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:tg,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:$m,lights_lambert_fragment:Km,lights_lambert_pars_fragment:Qm,lights_pars_begin:jm,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:yg,morphinstance_vertex:vg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:Tg,normal_fragment_begin:wg,normal_fragment_maps:Eg,normal_pars_fragment:Ag,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:Qg,tonemapping_fragment:jg,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:o0,background_vert:a0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:f0,depth_vert:d0,depth_frag:p0,distanceRGBA_vert:m0,distanceRGBA_frag:g0,equirect_vert:x0,equirect_frag:_0,linedashed_vert:y0,linedashed_frag:v0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:b0,meshlambert_frag:T0,meshmatcap_vert:w0,meshmatcap_frag:E0,meshnormal_vert:A0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:I0,meshphysical_vert:P0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:N0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0},ft={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ni={basic:{uniforms:Mn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Mn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Mn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Mn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Mn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Mn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Mn([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Mn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Mn([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Mn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Mn([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Mn([ft.common,ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Mn([ft.lights,ft.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ni.physical={uniforms:Mn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var gc={r:0,b:0,g:0},Js=new Rn,V0=new Ue;function H0(n,t,e,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,u,f=null,d=0,h=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,A=g(T);A===null?p(a,l):A&&A.isColor&&(p(A,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===ta)?(u===void 0&&(u=new Bn(new gs(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Zs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Js.copy(M.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(Js)),u.material.toneMapped=le.getTransfer(A.colorSpace)!==ge,(f!==A||d!==A.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=A,d=A.version,h=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Bn(new Gs(2,2),new Zn({name:"BackgroundMaterial",uniforms:Zs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=le.getTransfer(A.colorSpace)!==ge,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(gc,Vh(n)),i.buffers.color.setClear(gc.r,gc.g,gc.b,M,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m,dispose:v}}function G0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,I,O,H,B){let q=!1,X=f(H,O,I);r!==X&&(r=X,c(r.object)),q=h(y,H,O,B),q&&g(y,H,O,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(y,I,O,H),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,I,O){let H=O.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let q=B[I.id];q===void 0&&(q={},B[I.id]=q);let X=q[H];return X===void 0&&(X=d(l()),q[H]=X),X}function d(y){let I=[],O=[],H=[];for(let B=0;B<e;B++)I[B]=0,O[B]=0,H[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:H,object:y,attributes:{},index:null}}function h(y,I,O,H){let B=r.attributes,q=I.attributes,X=0,it=O.getAttributes();for(let V in it)if(it[V].location>=0){let ct=B[V],yt=q[V];if(yt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(y,I,O,H){let B={},q=I.attributes,X=0,it=O.getAttributes();for(let V in it)if(it[V].location>=0){let ct=q[V];ct===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),B[V]=yt,X++}r.attributes=B,r.attributesNum=X,r.index=H}function x(){let y=r.newAttributes;for(let I=0,O=y.length;I<O;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let O=r.newAttributes,H=r.enabledAttributes,B=r.attributeDivisors;O[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),B[y]!==I&&(n.vertexAttribDivisor(y,I),B[y]=I)}function v(){let y=r.newAttributes,I=r.enabledAttributes;for(let O=0,H=I.length;O<H;O++)I[O]!==y[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function T(y,I,O,H,B,q,X){X===!0?n.vertexAttribIPointer(y,I,O,B,q):n.vertexAttribPointer(y,I,O,H,B,q)}function M(y,I,O,H){x();let B=H.attributes,q=O.getAttributes(),X=I.defaultAttributeValues;for(let it in q){let V=q[it];if(V.location>=0){let rt=B[it];if(rt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let ct=rt.normalized,yt=rt.itemSize,Yt=t.get(rt);if(Yt===void 0)continue;let he=Yt.buffer,fe=Yt.type,oe=Yt.bytesPerElement,$=fe===n.INT||fe===n.UNSIGNED_INT||rt.gpuType===Nl;if(rt.isInterleavedBufferAttribute){let tt=rt.data,vt=tt.stride,Ht=rt.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Pt=0;Pt<V.locationSize;Pt++)T(V.location+Pt,yt/V.locationSize,fe,ct,vt*oe,(Ht+yt/V.locationSize*Pt)*oe,$)}else{if(rt.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt);n.bindBuffer(n.ARRAY_BUFFER,he);for(let tt=0;tt<V.locationSize;tt++)T(V.location+tt,yt/V.locationSize,fe,ct,yt*oe,yt/V.locationSize*tt*oe,$)}}else if(X!==void 0){let ct=X[it];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(V.location,ct);break;case 3:n.vertexAttrib3fv(V.location,ct);break;case 4:n.vertexAttrib4fv(V.location,ct);break;default:n.vertexAttrib1fv(V.location,ct)}}}}v()}function A(){L();for(let y in i){let I=i[y];for(let O in I){let H=I[O];for(let B in H)u(H[B].object),delete H[B];delete I[O]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let O in I){let H=I[O];for(let B in H)u(H[B].object),delete H[B];delete I[O]}delete i[y.id]}function C(y){for(let I in i){let O=i[I];if(O[y.id]===void 0)continue;let H=O[y.id];for(let B in H)u(H[B].object),delete H[B];delete O[y.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function W0(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,i,1)}function l(c,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function X0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ai&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==yi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ui&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function q0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,T=v*4,M=p.clippingState||null;l.value=M,M=u(g,d,T,h);for(let A=0;A!==T;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=h+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=h;T!==x;++T,M+=4)o.copy(f[T]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y0(n){let t=new WeakMap;function e(o,a){return a===Ll?o.mapping=qs:a===Dl&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ul(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Kr=4,od=[.125,.215,.35,.446,.526,.582],Qs=20,Xh=new Ko,ad=new Vt,qh=null,Yh=0,Zh=0,Jh=!1,Ks=(1+Math.sqrt(5))/2,$r=1/Ks,ld=[new z(-Ks,$r,0),new z(Ks,$r,0),new z(-$r,0,Ks),new z($r,0,Ks),new z(0,Ks,-$r),new z(0,Ks,$r),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Z0=new z,yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Z0}=r;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qh,Yh,Zh),this._renderer.xr.enabled=Jh,t.scissorTest=!1,xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Yr,format:ai,colorSpace:Hs,depthBuffer:!1},s=cd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(r)),this._blurMaterial=$0(r,t,e)}return s}_compileMaterial(t){let e=new Bn(this._lodPlanes[0],t);this._renderer.compile(e,Xh)}_sceneToCubeUV(t,e,i,s,r){let l=new dn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(ad),f.toneMapping=$i,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ms({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new Bn(new gs,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(ad),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;xc(s,M*A,T>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ld[(s-r-1)%ld.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Bn(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Qs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let p=[],v=0;for(let C=0;C<Qs;++C){let L=C/x,b=Math.exp(-L*L/2);p.push(b),C===0?v+=b:C<m&&(v+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let M=this._sizeLods[s],A=3*M*(s>T-Kr?s-T+Kr:0),w=4*(this._cubeSize-M);xc(e,A,w,3*M,2*M),l.setRenderTarget(e),l.render(f,Xh)}};function J0(n){let t=[],e=[],i=[],s=n,r=n-Kr+1+od.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Kr?l=od[o-n+Kr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*h),T=new Float32Array(m*g*h),M=new Float32Array(p*g*h);for(let w=0;w<h;w++){let C=w%3*2/3-1,L=w>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(b,x*g*w),T.set(d,m*g*w);let y=[w,w,w,w,w,w];M.set(y,p*g*w)}let A=new In;A.setAttribute("position",new hn(v,x)),A.setAttribute("uv",new hn(T,m)),A.setAttribute("faceIndex",new hn(M,p)),t.push(A),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cd(n,t,e){let i=new Li(n,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function $0(n,t,e){let i=new Float32Array(Qs),s=new z(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function hd(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ud(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function K0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Dl,u=l===qs||l===Ys;if(c||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new yc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j0(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)t.update(d[h],n.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let T=0,M=v.length;T<M;T+=3){let A=v[T+0],w=v[T+1],C=v[T+2];d.push(A,w,w,C,C,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let T=0,M=v.length/3-1;T<M;T+=3){let A=T+0,w=T+1,C=T+2;d.push(A,w,w,C,C,A)}}else return;let m=new(kh(d)?Lo:Po)(d,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function tx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),e.update(h,i,1)}function c(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*o,g),e.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,i,1)}function f(d,h,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=h[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ex(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function nx(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;h===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*f),C=new Ro(w,M,A,f);C.type=Ui,C.needsUpdate=!0;let L=T*4;for(let y=0;y<f;y++){let I=m[y],O=p[y],H=v[y],B=M*A*4*y;for(let q=0;q<I.count;q++){let X=q*L;h===!0&&(s.fromBufferAttribute(I,q),w[B+X+0]=s.x,w[B+X+1]=s.y,w[B+X+2]=s.z,w[B+X+3]=0),g===!0&&(s.fromBufferAttribute(O,q),w[B+X+4]=s.x,w[B+X+5]=s.y,w[B+X+6]=s.z,w[B+X+7]=0),x===!0&&(s.fromBufferAttribute(H,q),w[B+X+8]=s.x,w[B+X+9]=s.y,w[B+X+10]=s.z,w[B+X+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Ot(M,A)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ix(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Id=new Cn,fd=new ko(1,1),Pd=new Ro,Ld=new cl,Dd=new Uo,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mc(n,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;xd.set(i),n.uniformMatrix2fv(this.addr,!1,xd),en(e,i)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;gd.set(i),n.uniformMatrix3fv(this.addr,!1,gd),en(e,i)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;md.set(i),n.uniformMatrix4fv(this.addr,!1,md),en(e,i)}}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fd.compareFunction=Bh,r=fd):r=Id,e.setTexture2D(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ld,s)}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Dd,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pd,s)}function bx(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(n,t){n.uniform1fv(this.addr,t)}function wx(n,t){let e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ex(n,t){let e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ax(n,t){let e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function Cx(n,t){let e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Rx(n,t){let e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ix(n,t){let e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Px(n,t){n.uniform1iv(this.addr,t)}function Lx(n,t){n.uniform2iv(this.addr,t)}function Dx(n,t){n.uniform3iv(this.addr,t)}function Ux(n,t){n.uniform4iv(this.addr,t)}function Nx(n,t){n.uniform1uiv(this.addr,t)}function Fx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Bx(n,t){n.uniform4uiv(this.addr,t)}function zx(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Id,r[o])}function kx(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ld,r[o])}function Vx(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dd,r[o])}function Hx(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function Gx(n){switch(n){case 5126:return Tx;case 35664:return wx;case 35665:return Ex;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}var Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bx(e.type)}},Qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function _d(n,t){n.seq.push(t),n.map[t.id]=t}function Wx(n,t,e){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),o=$h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_d(e,c===void 0?new Kh(a,n,t):new Qh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new jh(a),_d(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function yd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xx=37297,qx=0;function Yx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vd=new Jt;function Zx(n){le._getMatrix(vd,le.workingColorSpace,n);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Md(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yx(n.getShaderSource(t),a)}else return r}function Jx(n,t){let e=Zx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $x(n,t){let e;switch(t){case Ff:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case zf:e="ACESFilmic";break;case Vf:e="AgX";break;case Hf:e="Neutral";break;case kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new z;function Kx(){le.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function jx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oa(n){return n!==""}function Sd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(n){return n.replace(e_,i_)}var n_=new Map;function i_(n,t){let e=Qt[t];if(e===void 0){let i=n_.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(n){return n.replace(s_,r_)}function r_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function o_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jo?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function a_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function c_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Uf:t="ENVMAP_BLENDING_MIX";break;case Nf:t="ENVMAP_BLENDING_ADD";break}return t}function h_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=o_(e),c=a_(e),u=l_(e),f=c_(e),d=h_(e),h=Qx(e),g=jx(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==$i?$x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),o=tu(o),o=Sd(o,e),o=bd(o,e),a=tu(a),a=Sd(a,e),a=bd(a,e),o=Td(o),a=Td(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=v+m+o,M=v+p+a,A=yd(s,s.VERTEX_SHADER,T),w=yd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(w)||"",q=O.trim(),X=H.trim(),it=B.trim(),V=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,w);else{let ct=Md(s,A,"vertex"),yt=Md(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+ct+`
`+yt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||it==="")&&(rt=!1);rt&&(I.diagnostics={runnable:V,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(A),s.deleteShader(w),L=new Qr(s,x),b=t_(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Xx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var f_=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nu(t),e.set(t,i)),i}},nu=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function d_(n,t,e,i,s,r,o){let a=new Br,l=new eu,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,O,H){let B=O.fog,q=H.geometry,X=b.isMeshStandardMaterial?O.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),V=it&&it.mapping===ta?it.image.height:null,rt=g[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=ct!==void 0?ct.length:0,Yt=0;q.morphAttributes.position!==void 0&&(Yt=1),q.morphAttributes.normal!==void 0&&(Yt=2),q.morphAttributes.color!==void 0&&(Yt=3);let he,fe,oe,$;if(rt){let de=Ni[rt];he=de.vertexShader,fe=de.fragmentShader}else he=b.vertexShader,fe=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let tt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,Pt=H.isBatchedMesh===!0,ae=!!b.map,xn=!!b.matcap,R=!!it,Ie=!!b.aoMap,Zt=!!b.lightMap,zt=!!b.bumpMap,Tt=!!b.normalMap,Pe=!!b.displacementMap,wt=!!b.emissiveMap,Kt=!!b.metalnessMap,ln=!!b.roughnessMap,He=b.anisotropy>0,E=b.clearcoat>0,_=b.dispersion>0,k=b.iridescence>0,J=b.sheen>0,nt=b.transmission>0,Z=He&&!!b.anisotropyMap,It=E&&!!b.clearcoatMap,ht=E&&!!b.clearcoatNormalMap,At=E&&!!b.clearcoatRoughnessMap,Ct=k&&!!b.iridescenceMap,at=k&&!!b.iridescenceThicknessMap,mt=J&&!!b.sheenColorMap,Bt=J&&!!b.sheenRoughnessMap,Rt=!!b.specularMap,dt=!!b.specularColorMap,$t=!!b.specularIntensityMap,D=nt&&!!b.transmissionMap,lt=nt&&!!b.thicknessMap,ut=!!b.gradientMap,Mt=!!b.alphaMap,st=b.alphaTest>0,K=!!b.alphaHash,bt=!!b.extensions,Xt=$i;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let we={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:he,fragmentShader:fe,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Pt,batchingColor:Pt&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:xn,envMap:R,envMapMode:R&&it.mapping,envMapCubeUVHeight:V,aoMap:Ie,lightMap:Zt,bumpMap:zt,normalMap:Tt,displacementMap:d&&Pe,emissiveMap:wt,normalMapObjectSpace:Tt&&b.normalMapType===qf,normalMapTangentSpace:Tt&&b.normalMapType===mc,metalnessMap:Kt,roughnessMap:ln,anisotropy:He,anisotropyMap:Z,clearcoat:E,clearcoatMap:It,clearcoatNormalMap:ht,clearcoatRoughnessMap:At,dispersion:_,iridescence:k,iridescenceMap:Ct,iridescenceThicknessMap:at,sheen:J,sheenColorMap:mt,sheenRoughnessMap:Bt,specularMap:Rt,specularColorMap:dt,specularIntensityMap:$t,transmission:nt,transmissionMap:D,thicknessMap:lt,gradientMap:ut,opaque:b.transparent===!1&&b.blending===ks&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:K,combine:b.combine,mapUv:ae&&x(b.map.channel),aoMapUv:Ie&&x(b.aoMap.channel),lightMapUv:Zt&&x(b.lightMap.channel),bumpMapUv:zt&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:wt&&x(b.emissiveMap.channel),metalnessMapUv:Kt&&x(b.metalnessMap.channel),roughnessMapUv:ln&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(b.sheenRoughnessMap.channel),specularMapUv:Rt&&x(b.specularMap.channel),specularColorMapUv:dt&&x(b.specularColorMap.channel),specularIntensityMapUv:$t&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:Mt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||He),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(ae||Mt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===oi,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(y,b),T(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function T(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let y=g[b.type],I;if(y){let O=Ni[y];I=id.clone(O.uniforms)}else I=b.uniforms;return I}function A(b,y){let I;for(let O=0,H=u.length;O<H;O++){let B=u[O];if(B.cacheKey===y){I=B,++I.usedTimes;break}}return I===void 0&&(I=new u_(n,y,b,r),u.push(I)),I}function w(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:L}}function p_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function m_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ed(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ad(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,h,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||m_),i.length>1&&i.sort(d||Ed),s.length>1&&s.sort(d||Ed)}function u(){for(let f=t,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function g_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ad,n.set(i,[o])):s>=r.length?(o=new Ad,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function x_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function __(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var y_=0;function v_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function M_(n){let t=new x_,e=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Ue,o=new Ue;function a(c){let u=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,v=0,T=0,M=0,A=0,w=0,C=0;c.sort(v_);for(let b=0,y=c.length;b<y;b++){let I=c[b],O=I.color,H=I.intensity,B=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*H,f+=O.g*H,d+=O.b*H;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],H);C++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,i.directionalShadow[h]=V,i.directionalShadowMap[h]=q,i.directionalShadowMatrix[h]=I.shadow.matrix,v++}i.directional[h]=X,h++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(O).multiplyScalar(H),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;let it=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,it.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=it.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=q,M++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(O).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let it=I.shadow,V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(H),X.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==h||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==T||L.numSpotShadows!==M||L.numSpotMaps!==A||L.numLightProbes!==C)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,L.directionalLength=h,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=T,L.numSpotShadows=M,L.numSpotMaps=A,L.numLightProbes=C,i.version=y_++)}function l(c,u){let f=0,d=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let T=c[p];if(T.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Cd(n){let t=new M_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function S_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cd(n),t.set(s,[a])):r>=o.length?(a=new Cd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function w_(n,t,e){let i=new Hr,s=new Ot,r=new Ot,o=new Fe,a=new fl({depthPacking:Xf}),l=new dl,c={},u=e.maxTextureSize,f={[Yi]:mn,[mn]:Yi,[oi]:oi},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:b_,fragmentShader:T_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new In;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let p=this.type;this.render=function(w,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Di&&this.type===Di,B=p===Di&&this.type!==Di;for(let q=0,X=w.length;q<X;q++){let it=w[q],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let rt=V.getFrameExtents();if(s.multiply(rt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,V.mapSize.y=r.y)),V.map===null||H===!0||B===!0){let yt=this.type!==Di?{minFilter:ri,magFilter:ri}:{};V.map!==null&&V.map.dispose(),V.map=new Li(s.x,s.y,yt),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let ct=V.getViewportCount();for(let yt=0;yt<ct;yt++){let Yt=V.getViewport(yt);o.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),O.viewport(o),V.updateMatrices(it,yt),i=V.getFrustum(),M(C,L,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&v(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,I)};function v(w,C){let L=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Li(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,L,d,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,L,h,x,null)}function T(w,C,L,b){let y=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=L.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=y.uuid,H=C.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let q=B[H];q===void 0&&(q=y.clone(),B[H]=q,C.addEventListener("dispose",A)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,b===Di?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=n.properties.get(y);O.light=L}return y}function M(w,C,L,b,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Di)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let H=t.update(w),B=w.material;if(Array.isArray(B)){let q=H.groups;for(let X=0,it=q.length;X<it;X++){let V=q[X],rt=B[V.materialIndex];if(rt&&rt.visible){let ct=T(w,rt,b,y);w.onBeforeShadow(n,w,C,L,H,ct,V),n.renderBufferDirect(L,null,H,ct,w,V),w.onAfterShadow(n,w,C,L,H,ct,V)}}}else if(B.visible){let q=T(w,B,b,y);w.onBeforeShadow(n,w,C,L,H,q,null),n.renderBufferDirect(L,null,H,q,w,null),w.onAfterShadow(n,w,C,L,H,q,null)}}let O=w.children;for(let H=0,B=O.length;H<B;H++)M(O[H],C,L,b,y)}function A(w){w.target.removeEventListener("dispose",A);for(let L in c){let b=c[L],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var E_={[Tl]:wl,[El]:Rl,[Al]:Il,[Vs]:Cl,[wl]:Tl,[Rl]:El,[Il]:Al,[Cl]:Vs};function A_(n,t){function e(){let D=!1,lt=new Fe,ut=null,Mt=new Fe(0,0,0,0);return{setMask:function(st){ut!==st&&!D&&(n.colorMask(st,st,st,st),ut=st)},setLocked:function(st){D=st},setClear:function(st,K,bt,Xt,we){we===!0&&(st*=Xt,K*=Xt,bt*=Xt),lt.set(st,K,bt,Xt),Mt.equals(lt)===!1&&(n.clearColor(st,K,bt,Xt),Mt.copy(lt))},reset:function(){D=!1,ut=null,Mt.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,ut=null,Mt=null,st=null;return{setReversed:function(K){if(lt!==K){let bt=t.get("EXT_clip_control");K?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),lt=K;let Xt=st;st=null,this.setClear(Xt)}},getReversed:function(){return lt},setTest:function(K){K?tt(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(K){ut!==K&&!D&&(n.depthMask(K),ut=K)},setFunc:function(K){if(lt&&(K=E_[K]),Mt!==K){switch(K){case Tl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=K}},setLocked:function(K){D=K},setClear:function(K){st!==K&&(lt&&(K=1-K),n.clearDepth(K),st=K)},reset:function(){D=!1,ut=null,Mt=null,st=null,lt=!1}}}function s(){let D=!1,lt=null,ut=null,Mt=null,st=null,K=null,bt=null,Xt=null,we=null;return{setTest:function(de){D||(de?tt(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(de){lt!==de&&!D&&(n.stencilMask(de),lt=de)},setFunc:function(de,Bi,Ri){(ut!==de||Mt!==Bi||st!==Ri)&&(n.stencilFunc(de,Bi,Ri),ut=de,Mt=Bi,st=Ri)},setOp:function(de,Bi,Ri){(K!==de||bt!==Bi||Xt!==Ri)&&(n.stencilOp(de,Bi,Ri),K=de,bt=Bi,Xt=Ri)},setLocked:function(de){D=de},setClear:function(de){we!==de&&(n.clearStencil(de),we=de)},reset:function(){D=!1,lt=null,ut=null,Mt=null,st=null,K=null,bt=null,Xt=null,we=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,T=null,M=null,A=null,w=null,C=new Vt(0,0,0),L=0,b=!1,y=null,I=null,O=null,H=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=it>=2);let rt=null,ct={},yt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),he=new Fe().fromArray(yt),fe=new Fe().fromArray(Yt);function oe(D,lt,ut,Mt){let st=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<ut;bt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(lt+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return K}let $={};$[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Vs),zt(!1),Tt(wh),tt(n.CULL_FACE),Ie(Ji);function tt(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function vt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ht(D,lt){return f[D]!==lt?(n.bindFramebuffer(D,lt),f[D]=lt,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Pt(D,lt){let ut=h,Mt=!1;if(D){ut=d.get(lt),ut===void 0&&(ut=[],d.set(lt,ut));let st=D.textures;if(ut.length!==st.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let K=0,bt=st.length;K<bt;K++)ut[K]=n.COLOR_ATTACHMENT0+K;ut.length=st.length,Mt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(ut)}function ae(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let xn={[ds]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};xn[yf]=n.MIN,xn[vf]=n.MAX;let R={[Mf]:n.ZERO,[Sf]:n.ONE,[bf]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[wf]:n.DST_ALPHA,[Tf]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(D,lt,ut,Mt,st,K,bt,Xt,we,de){if(D===Ji){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),D!==gf){if(D!==m||de!==b){if((p!==ds||M!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,M=ds),de)switch(D){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,T=null,A=null,w=null,C.set(0,0,0),L=0,m=D,b=de}return}st=st||lt,K=K||ut,bt=bt||Mt,(lt!==p||st!==M)&&(n.blendEquationSeparate(xn[lt],xn[st]),p=lt,M=st),(ut!==v||Mt!==T||K!==A||bt!==w)&&(n.blendFuncSeparate(R[ut],R[Mt],R[K],R[bt]),v=ut,T=Mt,A=K,w=bt),(Xt.equals(C)===!1||we!==L)&&(n.blendColor(Xt.r,Xt.g,Xt.b,we),C.copy(Xt),L=we),m=D,b=!1}function Zt(D,lt){D.side===oi?vt(n.CULL_FACE):tt(n.CULL_FACE);let ut=D.side===mn;lt&&(ut=!ut),zt(ut),D.blending===ks&&D.transparent===!1?Ie(Ji):Ie(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Mt=D.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function Tt(D){D!==df?(tt(n.CULL_FACE),D!==I&&(D===wh?n.cullFace(n.BACK):D===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),I=D}function Pe(D){D!==O&&(X&&n.lineWidth(D),O=D)}function wt(D,lt,ut){D?(tt(n.POLYGON_OFFSET_FILL),(H!==lt||B!==ut)&&(n.polygonOffset(lt,ut),H=lt,B=ut)):vt(n.POLYGON_OFFSET_FILL)}function Kt(D){D?tt(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function ln(D){D===void 0&&(D=n.TEXTURE0+q-1),rt!==D&&(n.activeTexture(D),rt=D)}function He(D,lt,ut){ut===void 0&&(rt===null?ut=n.TEXTURE0+q-1:ut=rt);let Mt=ct[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},ct[ut]=Mt),(Mt.type!==D||Mt.texture!==lt)&&(rt!==ut&&(n.activeTexture(ut),rt=ut),n.bindTexture(D,lt||$[D]),Mt.type=D,Mt.texture=lt)}function E(){let D=ct[rt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(D){he.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),he.copy(D))}function Bt(D){fe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Rt(D,lt){let ut=c.get(lt);ut===void 0&&(ut=new WeakMap,c.set(lt,ut));let Mt=ut.get(D);Mt===void 0&&(Mt=n.getUniformBlockIndex(lt,D.name),ut.set(D,Mt))}function dt(D,lt){let Mt=c.get(lt).get(D);l.get(lt)!==Mt&&(n.uniformBlockBinding(lt,Mt,D.__bindingPointIndex),l.set(lt,Mt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},rt=null,ct={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,T=null,M=null,A=null,w=null,C=new Vt(0,0,0),L=0,b=!1,y=null,I=null,O=null,H=null,B=null,he.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:vt,bindFramebuffer:Ht,drawBuffers:Pt,useProgram:ae,setBlending:Ie,setMaterial:Zt,setFlipSided:zt,setCullFace:Tt,setLineWidth:Pe,setPolygonOffset:wt,setScissorTest:Kt,activeTexture:ln,bindTexture:He,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:Ct,texImage3D:at,updateUBOMapping:Rt,uniformBlockBinding:dt,texStorage2D:ht,texStorage3D:At,texSubImage2D:J,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:It,scissor:mt,viewport:Bt,reset:$t}}function C_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return h?new OffscreenCanvas(E,_):Ur("canvas")}function x(E,_,k){let J=1,nt=He(E);if((nt.width>k||nt.height>k)&&(J=k/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(J*nt.width),It=Math.floor(J*nt.height);f===void 0&&(f=g(Z,It));let ht=_?g(Z,It):f;return ht.width=Z,ht.height=It,ht.getContext("2d").drawImage(E,0,0,Z,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+It+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,_,k,J,nt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=_;if(_===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),_===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let It=nt?Ao:le.getTransfer(J);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=It===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(E,_){let k;return E?_===null||_===vs||_===Zr?k=n.DEPTH24_STENCIL8:_===Ui?k=n.DEPTH32F_STENCIL8:_===qr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===vs||_===Zr?k=n.DEPTH_COMPONENT24:_===Ui?k=n.DEPTH_COMPONENT32F:_===qr&&(k=n.DEPTH_COMPONENT16),k}function A(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ri&&E.minFilter!==xi?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function w(E){let _=E.target;_.removeEventListener("dispose",w),L(_),_.isVideoTexture&&u.delete(_)}function C(E){let _=E.target;_.removeEventListener("dispose",C),y(_)}function L(E){let _=i.get(E);if(_.__webglInit===void 0)return;let k=E.source,J=d.get(k);if(J){let nt=J[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(E),Object.keys(J).length===0&&d.delete(k)}i.remove(E)}function b(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let k=E.source,J=d.get(k);delete J[_.__cacheKey],o.memory.textures--}function y(E){let _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let nt=0;nt<_.__webglFramebuffer[J].length;nt++)n.deleteFramebuffer(_.__webglFramebuffer[J][nt]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=E.textures;for(let J=0,nt=k.length;J<nt;J++){let Z=i.get(k[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[J])}i.remove(E)}let I=0;function O(){I=0}function H(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function B(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function q(E,_){let k=i.get(E);if(E.isVideoTexture&&Kt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,E,_);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function X(E,_){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){$(k,E,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function it(E,_){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){$(k,E,_);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function V(E,_){let k=i.get(E);if(E.version>0&&k.__version!==E.version){tt(k,E,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let rt={[Pr]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Lr]:n.MIRRORED_REPEAT},ct={[ri]:n.NEAREST,[Gf]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[Ul]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},yt={[Yf]:n.NEVER,[jf]:n.ALWAYS,[Zf]:n.LESS,[Bh]:n.LEQUAL,[Jf]:n.EQUAL,[Qf]:n.GEQUAL,[$f]:n.GREATER,[Kf]:n.NOTEQUAL};function Yt(E,_){if(_.type===Ui&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===xi||_.magFilter===Ul||_.magFilter===ea||_.magFilter===ys||_.minFilter===xi||_.minFilter===Ul||_.minFilter===ea||_.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,rt[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,rt[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,rt[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ct[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ri||_.minFilter!==ea&&_.minFilter!==ys||_.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function he(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",w));let J=_.source,nt=d.get(J);nt===void 0&&(nt={},d.set(J,nt));let Z=B(_);if(Z!==E.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[Z].usedTimes++;let It=nt[E.__cacheKey];It!==void 0&&(nt[E.__cacheKey].usedTimes--,It.usedTimes===0&&b(_)),E.__cacheKey=Z,E.__webglTexture=nt[Z].texture}return k}function fe(E,_,k){return Math.floor(Math.floor(E/k)/_)}function oe(E,_,k,J){let Z=E.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,J,_.data);else{Z.sort((at,mt)=>at.start-mt.start);let It=0;for(let at=1;at<Z.length;at++){let mt=Z[It],Bt=Z[at],Rt=mt.start+mt.count,dt=fe(Bt.start,_.width,4),$t=fe(mt.start,_.width,4);Bt.start<=Rt+1&&dt===$t&&fe(Bt.start+Bt.count-1,_.width,4)===dt?mt.count=Math.max(mt.count,Bt.start+Bt.count-mt.start):(++It,Z[It]=Bt)}Z.length=It+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let at=0,mt=Z.length;at<mt;at++){let Bt=Z[at],Rt=Math.floor(Bt.start/4),dt=Math.ceil(Bt.count/4),$t=Rt%_.width,D=Math.floor(Rt/_.width),lt=dt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,$t,D,lt,ut,k,J,_.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function $(E,_,k){let J=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=n.TEXTURE_3D);let nt=he(E,_),Z=_.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+k);let It=i.get(Z);if(Z.version!==It.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let ht=le.getPrimaries(le.workingColorSpace),At=_.colorSpace===Ki?null:le.getPrimaries(_.colorSpace),Ct=_.colorSpace===Ki||ht===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let at=x(_.image,!1,s.maxTextureSize);at=ln(_,at);let mt=r.convert(_.format,_.colorSpace),Bt=r.convert(_.type),Rt=T(_.internalFormat,mt,Bt,_.colorSpace,_.isVideoTexture);Yt(J,_);let dt,$t=_.mipmaps,D=_.isVideoTexture!==!0,lt=It.__version===void 0||nt===!0,ut=Z.dataReady,Mt=A(_,at);if(_.isDepthTexture)Rt=M(_.format===Jr,_.type),lt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Rt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Rt,at.width,at.height,0,mt,Bt,null));else if(_.isDataTexture)if($t.length>0){D&&lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Rt,$t[0].width,$t[0].height);for(let st=0,K=$t.length;st<K;st++)dt=$t[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Bt,dt.data):e.texImage2D(n.TEXTURE_2D,st,Rt,dt.width,dt.height,0,mt,Bt,dt.data);_.generateMipmaps=!1}else D?(lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Rt,at.width,at.height),ut&&oe(_,at,mt,Bt)):e.texImage2D(n.TEXTURE_2D,0,Rt,at.width,at.height,0,mt,Bt,at.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Rt,$t[0].width,$t[0].height,at.depth);for(let st=0,K=$t.length;st<K;st++)if(dt=$t[st],_.format!==ai)if(mt!==null)if(D){if(ut)if(_.layerUpdates.size>0){let bt=Wh(dt.width,dt.height,_.format,_.type);for(let Xt of _.layerUpdates){let we=dt.data.subarray(Xt*bt/dt.data.BYTES_PER_ELEMENT,(Xt+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Xt,dt.width,dt.height,1,mt,we)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Rt,dt.width,dt.height,at.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,Bt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Rt,dt.width,dt.height,at.depth,0,mt,Bt,dt.data)}else{D&&lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Rt,$t[0].width,$t[0].height);for(let st=0,K=$t.length;st<K;st++)dt=$t[st],_.format!==ai?mt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Rt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Bt,dt.data):e.texImage2D(n.TEXTURE_2D,st,Rt,dt.width,dt.height,0,mt,Bt,dt.data)}else if(_.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Rt,at.width,at.height,at.depth),ut)if(_.layerUpdates.size>0){let st=Wh(at.width,at.height,_.format,_.type);for(let K of _.layerUpdates){let bt=at.data.subarray(K*st/at.data.BYTES_PER_ELEMENT,(K+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,at.width,at.height,1,mt,Bt,bt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,mt,Bt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,at.width,at.height,at.depth,0,mt,Bt,at.data);else if(_.isData3DTexture)D?(lt&&e.texStorage3D(n.TEXTURE_3D,Mt,Rt,at.width,at.height,at.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,mt,Bt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,at.width,at.height,at.depth,0,mt,Bt,at.data);else if(_.isFramebufferTexture){if(lt)if(D)e.texStorage2D(n.TEXTURE_2D,Mt,Rt,at.width,at.height);else{let st=at.width,K=at.height;for(let bt=0;bt<Mt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Rt,st,K,0,mt,Bt,null),st>>=1,K>>=1}}else if($t.length>0){if(D&&lt){let st=He($t[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Rt,st.width,st.height)}for(let st=0,K=$t.length;st<K;st++)dt=$t[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,mt,Bt,dt):e.texImage2D(n.TEXTURE_2D,st,Rt,mt,Bt,dt);_.generateMipmaps=!1}else if(D){if(lt){let st=He(at);e.texStorage2D(n.TEXTURE_2D,Mt,Rt,st.width,st.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Bt,at)}else e.texImage2D(n.TEXTURE_2D,0,Rt,mt,Bt,at);m(_)&&p(J),It.__version=Z.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function tt(E,_,k){if(_.image.length!==6)return;let J=he(E,_),nt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let Z=i.get(nt);if(nt.version!==Z.__version||J===!0){e.activeTexture(n.TEXTURE0+k);let It=le.getPrimaries(le.workingColorSpace),ht=_.colorSpace===Ki?null:le.getPrimaries(_.colorSpace),At=_.colorSpace===Ki||It===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ct=_.isCompressedTexture||_.image[0].isCompressedTexture,at=_.image[0]&&_.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!Ct&&!at?mt[K]=x(_.image[K],!0,s.maxCubemapSize):mt[K]=at?_.image[K].image:_.image[K],mt[K]=ln(_,mt[K]);let Bt=mt[0],Rt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),$t=T(_.internalFormat,Rt,dt,_.colorSpace),D=_.isVideoTexture!==!0,lt=Z.__version===void 0||J===!0,ut=nt.dataReady,Mt=A(_,Bt);Yt(n.TEXTURE_CUBE_MAP,_);let st;if(Ct){D&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,$t,Bt.width,Bt.height);for(let K=0;K<6;K++){st=mt[K].mipmaps;for(let bt=0;bt<st.length;bt++){let Xt=st[bt];_.format!==ai?Rt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,Xt.width,Xt.height,Rt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,Xt.width,Xt.height,Rt,dt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,$t,Xt.width,Xt.height,0,Rt,dt,Xt.data)}}}else{if(st=_.mipmaps,D&&lt){st.length>0&&Mt++;let K=He(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,$t,K.width,K.height)}for(let K=0;K<6;K++)if(at){D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Rt,dt,mt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,mt[K].width,mt[K].height,0,Rt,dt,mt[K].data);for(let bt=0;bt<st.length;bt++){let we=st[bt].image[K].image;D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,we.width,we.height,Rt,dt,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,$t,we.width,we.height,0,Rt,dt,we.data)}}else{D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,dt,mt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,Rt,dt,mt[K]);for(let bt=0;bt<st.length;bt++){let Xt=st[bt];D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,Rt,dt,Xt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,$t,Rt,dt,Xt.image[K])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function vt(E,_,k,J,nt,Z){let It=r.convert(k.format,k.colorSpace),ht=r.convert(k.type),At=T(k.internalFormat,It,ht,k.colorSpace),Ct=i.get(_),at=i.get(k);if(at.__renderTarget=_,!Ct.__hasExternalTextures){let mt=Math.max(1,_.width>>Z),Bt=Math.max(1,_.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,At,mt,Bt,_.depth,0,It,ht,null):e.texImage2D(nt,Z,At,mt,Bt,0,It,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),wt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,nt,at.__webglTexture,0,Pe(_)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,nt,at.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(E,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let J=_.depthTexture,nt=J&&J.isDepthTexture?J.type:null,Z=M(_.stencilBuffer,nt),It=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Pe(_);wt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Z,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,E)}else{let J=_.textures;for(let nt=0;nt<J.length;nt++){let Z=J[nt],It=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),At=T(Z.internalFormat,It,ht,Z.colorSpace),Ct=Pe(_);k&&wt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,At,_.width,_.height):wt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,At,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,At,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let nt=J.__webglTexture,Z=Pe(_);if(_.depthTexture.format===Dr)wt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(_.depthTexture.format===Jr)wt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ae(E){let _=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=E.texture.mipmaps;J&&J.length>0?Pt(_.__webglFramebuffer[0],E):Pt(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=n.createRenderbuffer(),Ht(_.__webglDepthbuffer[J],E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ht(_.__webglDepthbuffer,E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(E,_,k){let J=i.get(E);_!==void 0&&vt(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ae(E)}function R(E){let _=E.texture,k=i.get(E),J=i.get(_);E.addEventListener("dispose",C);let nt=E.textures,Z=E.isWebGLCubeRenderTarget===!0,It=nt.length>1;if(It||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=_.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let At=0;At<_.mipmaps.length;At++)k.__webglFramebuffer[ht][At]=n.createFramebuffer()}else k.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<_.mipmaps.length;ht++)k.__webglFramebuffer[ht]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(It)for(let ht=0,At=nt.length;ht<At;ht++){let Ct=i.get(nt[ht]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&wt(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){let At=nt[ht];k.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);let Ct=r.convert(At.format,At.colorSpace),at=r.convert(At.type),mt=T(At.internalFormat,Ct,at,At.colorSpace,E.isXRRenderTarget===!0),Bt=Pe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,mt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,_);for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)vt(k.__webglFramebuffer[ht][At],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At);else vt(k.__webglFramebuffer[ht],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ht=0,At=nt.length;ht<At;ht++){let Ct=nt[ht],at=i.get(Ct),mt=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(mt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,at.__webglTexture),Yt(mt,Ct),vt(k.__webglFramebuffer,E,Ct,n.COLOR_ATTACHMENT0+ht,mt,0),m(Ct)&&p(mt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Yt(ht,_),_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)vt(k.__webglFramebuffer[At],E,_,n.COLOR_ATTACHMENT0,ht,At);else vt(k.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,ht,0);m(_)&&p(ht),e.unbindTexture()}E.depthBuffer&&ae(E)}function Ie(E){let _=E.textures;for(let k=0,J=_.length;k<J;k++){let nt=_[k];if(m(nt)){let Z=v(E),It=i.get(nt).__webglTexture;e.bindTexture(Z,It),p(Z),e.unbindTexture()}}}let Zt=[],zt=[];function Tt(E){if(E.samples>0){if(wt(E)===!1){let _=E.textures,k=E.width,J=E.height,nt=n.COLOR_BUFFER_BIT,Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(E),ht=_.length>1;if(ht)for(let Ct=0;Ct<_.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let At=E.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<_.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let at=i.get(_[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,nt,n.NEAREST),l===!0&&(Zt.length=0,zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Zt.push(Z),zt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Ct=0;Ct<_.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let at=i.get(_[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Pe(E){return Math.min(s.maxSamples,E.samples)}function wt(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Kt(E){let _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function ln(E,_){let k=E.colorSpace,J=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Hs&&k!==Ki&&(le.getTransfer(k)===ge?(J!==ai||nt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function He(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=xn,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=wt}function R_(n,t){function e(i,s=Ki){let r,o=le.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return n.BYTE;if(i===Ph)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===ai)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===Fh)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===Oh)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===Jl||i===$l||i===Kl||i===Ql||i===jl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===dc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bn(new Gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,p={},v=e.getContextAttributes(),T=null,M=null,A=[],w=[],C=new Ot,L=null,b=new dn;b.viewport=new Fe;let y=new dn;y.viewport=new Fe;let I=[b,y],O=new bl,H=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=A[$];return tt===void 0&&(tt=new zr,A[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=A[$];return tt===void 0&&(tt=new zr,A[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=A[$];return tt===void 0&&(tt=new zr,A[$]=tt),tt.getHandSpace()};function q($){let tt=w.indexOf($.inputSource);if(tt===-1)return;let vt=A[tt];vt!==void 0&&(vt.update($.inputSource,$.frame,c||o),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let $=0;$<A.length;$++){let tt=w[$];tt!==null&&(w[$]=null,A[$].disconnect(tt))}H=null,B=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(T),h=null,d=null,f=null,s=null,M=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ht=null,Pt=null;v.depth&&(Pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Jr:Dr,Ht=v.stencil?Zr:vs);let ae={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Li(d.textureWidth,d.textureHeight,{format:ai,type:yi,depthTexture:new ko(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Li(h.framebufferWidth,h.framebufferHeight,{format:ai,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it($){for(let tt=0;tt<$.removed.length;tt++){let vt=$.removed[tt],Ht=w.indexOf(vt);Ht>=0&&(w[Ht]=null,A[Ht].disconnect(vt))}for(let tt=0;tt<$.added.length;tt++){let vt=$.added[tt],Ht=w.indexOf(vt);if(Ht===-1){for(let ae=0;ae<A.length;ae++)if(ae>=w.length){w.push(vt),Ht=ae;break}else if(w[ae]===null){w[ae]=vt,Ht=ae;break}if(Ht===-1)break}let Pt=A[Ht];Pt&&Pt.connect(vt)}}let V=new z,rt=new z;function ct($,tt,vt){V.setFromMatrixPosition(tt.matrixWorld),rt.setFromMatrixPosition(vt.matrixWorld);let Ht=V.distanceTo(rt),Pt=tt.projectionMatrix.elements,ae=vt.projectionMatrix.elements,xn=Pt[14]/(Pt[10]-1),R=Pt[14]/(Pt[10]+1),Ie=(Pt[9]+1)/Pt[5],Zt=(Pt[9]-1)/Pt[5],zt=(Pt[8]-1)/Pt[0],Tt=(ae[8]+1)/ae[0],Pe=xn*zt,wt=xn*Tt,Kt=Ht/(-zt+Tt),ln=Kt*-zt;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ln),$.translateZ(Kt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let He=xn+Kt,E=R+Kt,_=Pe-ln,k=wt+(Ht-ln),J=Ie*R/E*He,nt=Zt*R/E*He;$.projectionMatrix.makePerspective(_,k,J,nt,He,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function yt($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,vt=$.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),O.near=y.near=b.near=tt,O.far=y.far=b.far=vt,(H!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,B=O.far),O.layers.mask=$.layers.mask|6,b.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let Ht=$.parent,Pt=O.cameras;yt(O,Ht);for(let ae=0;ae<Pt.length;ae++)yt(Pt[ae],Ht);Pt.length===2?ct(O,b,y):O.projectionMatrix.copy(b.projectionMatrix),Yt($,O,Ht)};function Yt($,tt,vt){vt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ol*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return p[$]};let he=null;function fe($,tt){if(u=tt.getViewerPose(c||o),g=tt,u!==null){let vt=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Ht=!1;vt.length!==O.cameras.length&&(O.cameras.length=0,Ht=!0);for(let R=0;R<vt.length;R++){let Ie=vt[R],Zt=null;if(h!==null)Zt=h.getViewport(Ie);else{let Tt=f.getViewSubImage(d,Ie);Zt=Tt.viewport,R===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let zt=I[R];zt===void 0&&(zt=new dn,zt.layers.enable(R),zt.viewport=new Fe,I[R]=zt),zt.matrix.fromArray(Ie.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Ie.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),R===0&&(O.matrix.copy(zt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ht===!0&&O.cameras.push(zt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let R=f.getDepthInformation(vt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let R=0;R<vt.length;R++){let Ie=vt[R].camera;if(Ie){let Zt=p[Ie];Zt||(Zt=new Vo,p[Ie]=Zt);let zt=f.getCameraImage(Ie);Zt.sourceTexture=zt}}}}for(let vt=0;vt<A.length;vt++){let Ht=w[vt],Pt=A[vt];Ht!==null&&Pt!==void 0&&Pt.update(Ht,tt,c||o)}he&&he($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let oe=new Rd;oe.setAnimationLoop(fe),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},$s=new Rn,L_=new Ue;function D_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,$s.copy(M),$s.x*=-1,$s.y*=-1,$s.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler($s)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let M=T.program;i.uniformBlockBinding(v,M)}function c(v,T){let M=s[v.id];M===void 0&&(g(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(v,A);let w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){let T=f();v.__bindingPointIndex=T;let M=n.createBuffer(),A=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let T=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,C=M.length;w<C;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,y=L.length;b<y;b++){let I=L[b];if(h(I,w,b,A)===!0){let O=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],B=0;for(let q=0;q<H.length;q++){let X=H[q],it=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+B,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,B),B+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,M,A){let w=v.value,C=T+"_"+M;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let L=A[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(v){let T=v.uniforms,M=0,A=16;for(let C=0,L=T.length;C<L;C++){let b=Array.isArray(T[C])?T[C]:[T[C]];for(let y=0,I=b.length;y<I;y++){let O=b[y],H=Array.isArray(O.value)?O.value:[O.value];for(let B=0,q=H.length;B<q;B++){let X=H[B],it=x(X),V=M%A,rt=V%it.boundary,ct=V+rt;M+=rt,ct!==0&&A-ct<it.storage&&(M+=A-ct),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=it.storage}}}let w=M%A;return w>0&&(M+=A-w),v.__size=M,v.__cache={},this}function x(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),T}function m(v){let T=v.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var vc=class{constructor(t={}){let{canvas:e=td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=vn;let w=0,C=0,L=null,b=-1,y=null,I=new Fe,O=new Fe,H=null,B=new Vt(0),q=0,X=e.width,it=e.height,V=1,rt=null,ct=null,yt=new Fe(0,0,X,it),Yt=new Fe(0,0,X,it),he=!1,fe=new Hr,oe=!1,$=!1,tt=new Ue,vt=new z,Ht=new Fe,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function xn(){return L===null?V:1}let R=i;function Ie(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),R===null){let N="webgl2";if(R=Ie(N,S),R===null)throw Ie(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,zt,Tt,Pe,wt,Kt,ln,He,E,_,k,J,nt,Z,It,ht,At,Ct,at,mt,Bt,Rt,dt,$t;function D(){Zt=new Q0(R),Zt.init(),Rt=new R_(R,Zt),zt=new X0(R,Zt,t,Rt),Tt=new A_(R,Zt),zt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),Pe=new ex(R),wt=new p_,Kt=new C_(R,Zt,Tt,wt,zt,Rt,Pe),ln=new Y0(M),He=new K0(M),E=new am(R),dt=new G0(R,E),_=new j0(R,E,Pe,dt),k=new ix(R,_,E,Pe),at=new nx(R,zt,Kt),ht=new q0(wt),J=new d_(M,ln,He,Zt,zt,dt,ht),nt=new D_(M,wt),Z=new g_,It=new S_(Zt),Ct=new H0(M,ln,He,Tt,k,h,l),At=new w_(M,k,zt),$t=new U_(R,Pe,zt,Tt),mt=new W0(R,Zt,Pe),Bt=new tx(R,Zt,Pe),Pe.programs=J.programs,M.capabilities=zt,M.extensions=Zt,M.properties=wt,M.renderLists=Z,M.shadowMap=At,M.state=Tt,M.info=Pe}D();let lt=new su(M,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(X,it,!1))},this.getSize=function(S){return S.set(X,it)},this.setSize=function(S,N,G=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,it=N,e.width=Math.floor(S*V),e.height=Math.floor(N*V),G===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(X*V,it*V).floor()},this.setDrawingBufferSize=function(S,N,G){X=S,it=N,V=G,e.width=Math.floor(S*G),e.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,N,G,W){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,N,G,W),Tt.viewport(I.copy(yt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Yt)},this.setScissor=function(S,N,G,W){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,N,G,W),Tt.scissor(O.copy(Yt).multiplyScalar(V).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){Tt.setScissorTest(he=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let F=!1;if(L!==null){let ot=L.texture.format;F=ot===kl||ot===zl||ot===Bl}if(F){let ot=L.texture.type,pt=ot===yi||ot===vs||ot===qr||ot===Zr||ot===Fl||ot===Ol,St=Ct.getClearColor(),xt=Ct.getClearAlpha(),Ft=St.r,kt=St.g,Dt=St.b;pt?(g[0]=Ft,g[1]=kt,g[2]=Dt,g[3]=xt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ft,x[1]=kt,x[2]=Dt,x[3]=xt,R.clearBufferiv(R.COLOR,0,x))}else W|=R.COLOR_BUFFER_BIT}N&&(W|=R.DEPTH_BUFFER_BIT),G&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ct.dispose(),Z.dispose(),It.dispose(),wt.dispose(),ln.dispose(),He.dispose(),k.dispose(),dt.dispose(),$t.dispose(),J.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ri),lt.removeEventListener("sessionend",Ou),Ds.stop()};function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Pe.autoReset,N=At.enabled,G=At.autoUpdate,W=At.needsUpdate,F=At.type;D(),Pe.autoReset=S,At.enabled=N,At.autoUpdate=G,At.needsUpdate=W,At.type=F}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let N=S.target;N.removeEventListener("dispose",K),bt(N)}function bt(S){Xt(S),wt.remove(S)}function Xt(S){let N=wt.get(S).programs;N!==void 0&&(N.forEach(function(G){J.releaseProgram(G)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,W,F,ot){N===null&&(N=Pt);let pt=F.isMesh&&F.matrixWorld.determinant()<0,St=_p(S,N,G,W,F);Tt.setMaterial(W,pt);let xt=G.index,Ft=1;if(W.wireframe===!0){if(xt=_.getWireframeAttribute(G),xt===void 0)return;Ft=2}let kt=G.drawRange,Dt=G.attributes.position,ne=kt.start*Ft,ve=(kt.start+kt.count)*Ft;ot!==null&&(ne=Math.max(ne,ot.start*Ft),ve=Math.min(ve,(ot.start+ot.count)*Ft)),xt!==null?(ne=Math.max(ne,0),ve=Math.min(ve,xt.count)):Dt!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,Dt.count));let ze=ve-ne;if(ze<0||ze===1/0)return;dt.setup(F,W,St,G,xt);let Ee,Te=mt;if(xt!==null&&(Ee=E.get(xt),Te=Bt,Te.setIndex(Ee)),F.isMesh)W.wireframe===!0?(Tt.setLineWidth(W.wireframeLinewidth*xn()),Te.setMode(R.LINES)):Te.setMode(R.TRIANGLES);else if(F.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),Tt.setLineWidth(Nt*xn()),F.isLineSegments?Te.setMode(R.LINES):F.isLineLoop?Te.setMode(R.LINE_LOOP):Te.setMode(R.LINE_STRIP)}else F.isPoints?Te.setMode(R.POINTS):F.isSprite&&Te.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))Te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Nt=F._multiDrawStarts,Le=F._multiDrawCounts,ce=F._multiDrawCount,Wn=xt?E.get(xt).bytesPerElement:1,fr=wt.get(W).currentProgram.getUniforms();for(let Xn=0;Xn<ce;Xn++)fr.setValue(R,"_gl_DrawID",Xn),Te.render(Nt[Xn]/Wn,Le[Xn])}else if(F.isInstancedMesh)Te.renderInstances(ne,ze,F.count);else if(G.isInstancedBufferGeometry){let Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Le=Math.min(G.instanceCount,Nt);Te.renderInstances(ne,ze,Le)}else Te.render(ne,ze)};function we(S,N,G){S.transparent===!0&&S.side===oi&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,La(S,N,G),S.side=Yi,S.needsUpdate=!0,La(S,N,G),S.side=oi):La(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),p=It.get(G),p.init(N),T.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ot=F.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let St=ot[pt];we(St,G,F),W.add(St)}else we(ot,G,F),W.add(ot)}),p=T.pop(),W},this.compileAsync=function(S,N,G=null){let W=this.compile(S,N,G);return new Promise(F=>{function ot(){if(W.forEach(function(pt){wt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(S);return}setTimeout(ot,10)}Zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let de=null;function Bi(S){de&&de(S)}function Ri(){Ds.stop()}function Ou(){Ds.start()}let Ds=new Rd;Ds.setAnimationLoop(Bi),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(S){de=S,lt.setAnimationLoop(S),S===null?Ds.stop():Ds.start()},lt.addEventListener("sessionstart",Ri),lt.addEventListener("sessionend",Ou),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,N,L),p=It.get(S,T.length),p.init(N),T.push(p),tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),fe.setFromProjectionMatrix(tt,gi,N.reversedDepth),$=this.localClippingEnabled,oe=ht.init(this.clippingPlanes,$),m=Z.get(S,v.length),m.init(),v.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&Wc(ot,N,-1/0,M.sortObjects)}Wc(S,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(rt,ct),ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ae&&Ct.addToRenderList(m,S),this.info.render.frame++,oe===!0&&ht.beginShadows();let G=p.state.shadowsArray;At.render(G,S,N),oe===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ot=N.cameras;if(F.length>0)for(let pt=0,St=ot.length;pt<St;pt++){let xt=ot[pt];zu(W,F,S,xt)}ae&&Ct.render(S);for(let pt=0,St=ot.length;pt<St;pt++){let xt=ot[pt];Bu(m,S,xt,xt.viewport)}}else F.length>0&&zu(W,F,S,N),ae&&Ct.render(S),Bu(m,S,N);L!==null&&C===0&&(Kt.updateMultisampleRenderTarget(L),Kt.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(M,S,N),dt.resetDefaultState(),b=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],oe===!0&&ht.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wc(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||fe.intersectsSprite(S)){W&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);let pt=k.update(S),St=S.material;St.visible&&m.push(S,pt,St,G,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||fe.intersectsObject(S))){let pt=k.update(S),St=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ht.copy(pt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(St)){let xt=pt.groups;for(let Ft=0,kt=xt.length;Ft<kt;Ft++){let Dt=xt[Ft],ne=St[Dt.materialIndex];ne&&ne.visible&&m.push(S,pt,ne,G,Ht.z,Dt)}}else St.visible&&m.push(S,pt,St,G,Ht.z,null)}}let ot=S.children;for(let pt=0,St=ot.length;pt<St;pt++)Wc(ot[pt],N,G,W)}function Bu(S,N,G,W){let F=S.opaque,ot=S.transmissive,pt=S.transparent;p.setupLightsView(G),oe===!0&&ht.setGlobalState(M.clippingPlanes,G),W&&Tt.viewport(I.copy(W)),F.length>0&&Pa(F,N,G),ot.length>0&&Pa(ot,N,G),pt.length>0&&Pa(pt,N,G),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function zu(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Li(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Yr:yi,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ot=p.state.transmissionRenderTarget[W.id],pt=W.viewport||I;ot.setSize(pt.z*M.transmissionResolutionScale,pt.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),xt=M.getActiveCubeFace(),Ft=M.getActiveMipmapLevel();M.setRenderTarget(ot),M.getClearColor(B),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),ae&&Ct.render(G);let kt=M.toneMapping;M.toneMapping=$i;let Dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),oe===!0&&ht.setGlobalState(M.clippingPlanes,W),Pa(S,G,W),Kt.updateMultisampleRenderTarget(ot),Kt.updateRenderTargetMipmap(ot),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,ze=N.length;ve<ze;ve++){let Ee=N[ve],Te=Ee.object,Nt=Ee.geometry,Le=Ee.material,ce=Ee.group;if(Le.side===oi&&Te.layers.test(W.layers)){let Wn=Le.side;Le.side=mn,Le.needsUpdate=!0,ku(Te,G,W,Nt,Le,ce),Le.side=Wn,Le.needsUpdate=!0,ne=!0}}ne===!0&&(Kt.updateMultisampleRenderTarget(ot),Kt.updateRenderTargetMipmap(ot))}M.setRenderTarget(St,xt,Ft),M.setClearColor(B,q),Dt!==void 0&&(W.viewport=Dt),M.toneMapping=kt}function Pa(S,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ot=S.length;F<ot;F++){let pt=S[F],St=pt.object,xt=pt.geometry,Ft=pt.group,kt=pt.material;kt.allowOverride===!0&&W!==null&&(kt=W),St.layers.test(G.layers)&&ku(St,N,G,xt,kt,Ft)}}function ku(S,N,G,W,F,ot){S.onBeforeRender(M,N,G,W,F,ot),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(M,N,G,W,S,ot),F.transparent===!0&&F.side===oi&&F.forceSinglePass===!1?(F.side=mn,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,S,ot),F.side=Yi,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,S,ot),F.side=oi):M.renderBufferDirect(G,N,W,F,S,ot),S.onAfterRender(M,N,G,W,F,ot)}function La(S,N,G){N.isScene!==!0&&(N=Pt);let W=wt.get(S),F=p.state.lights,ot=p.state.shadowsArray,pt=F.state.version,St=J.getParameters(S,F.state,ot,N,G),xt=J.getProgramCacheKey(St),Ft=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?He:ln).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",K),Ft=new Map,W.programs=Ft);let kt=Ft.get(xt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===pt)return Hu(S,St),kt}else St.uniforms=J.getUniforms(S),S.onBeforeCompile(St,M),kt=J.acquireProgram(St,xt),Ft.set(xt,kt),W.uniforms=St.uniforms;let Dt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=ht.uniform),Hu(S,St),W.needsLights=vp(S),W.lightsStateVersion=pt,W.needsLights&&(Dt.ambientLightColor.value=F.state.ambient,Dt.lightProbe.value=F.state.probe,Dt.directionalLights.value=F.state.directional,Dt.directionalLightShadows.value=F.state.directionalShadow,Dt.spotLights.value=F.state.spot,Dt.spotLightShadows.value=F.state.spotShadow,Dt.rectAreaLights.value=F.state.rectArea,Dt.ltc_1.value=F.state.rectAreaLTC1,Dt.ltc_2.value=F.state.rectAreaLTC2,Dt.pointLights.value=F.state.point,Dt.pointLightShadows.value=F.state.pointShadow,Dt.hemisphereLights.value=F.state.hemi,Dt.directionalShadowMap.value=F.state.directionalShadowMap,Dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Dt.spotShadowMap.value=F.state.spotShadowMap,Dt.spotLightMatrix.value=F.state.spotLightMatrix,Dt.spotLightMap.value=F.state.spotLightMap,Dt.pointShadowMap.value=F.state.pointShadowMap,Dt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function Vu(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Qr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Hu(S,N){let G=wt.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function _p(S,N,G,W,F){N.isScene!==!0&&(N=Pt),Kt.resetTextureUnits();let ot=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,St=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Hs,xt=(W.isMeshStandardMaterial?He:ln).get(W.envMap||pt),Ft=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,ve=!!G.morphAttributes.color,ze=$i;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ze=M.toneMapping);let Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=Ee!==void 0?Ee.length:0,Nt=wt.get(W),Le=p.state.lights;if(oe===!0&&($===!0||S!==y)){let En=S===y&&W.id===b;ht.setState(W,S,En)}let ce=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Le.state.version||Nt.outputColorSpace!==St||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==xt||W.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==kt||Nt.morphTargets!==Dt||Nt.morphNormals!==ne||Nt.morphColors!==ve||Nt.toneMapping!==ze||Nt.morphTargetsCount!==Te)&&(ce=!0):(ce=!0,Nt.__version=W.version);let Wn=Nt.currentProgram;ce===!0&&(Wn=La(W,N,F));let fr=!1,Xn=!1,_o=!1,De=Wn.getUniforms(),ei=Nt.uniforms;if(Tt.useProgram(Wn.program)&&(fr=!0,Xn=!0,_o=!0),W.id!==b&&(b=W.id,Xn=!0),fr||y!==S){Tt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),De.setValue(R,"projectionMatrix",S.projectionMatrix),De.setValue(R,"viewMatrix",S.matrixWorldInverse);let On=De.map.cameraPosition;On!==void 0&&On.setValue(R,vt.setFromMatrixPosition(S.matrixWorld)),zt.logarithmicDepthBuffer&&De.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&De.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Xn=!0,_o=!0)}if(F.isSkinnedMesh){De.setOptional(R,F,"bindMatrix"),De.setOptional(R,F,"bindMatrixInverse");let En=F.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),De.setValue(R,"boneTexture",En.boneTexture,Kt))}F.isBatchedMesh&&(De.setOptional(R,F,"batchingTexture"),De.setValue(R,"batchingTexture",F._matricesTexture,Kt),De.setOptional(R,F,"batchingIdTexture"),De.setValue(R,"batchingIdTexture",F._indirectTexture,Kt),De.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&De.setValue(R,"batchingColorTexture",F._colorsTexture,Kt));let ni=G.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&at.update(F,G,Wn),(Xn||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,De.setValue(R,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ei.envMap.value=xt,ei.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(ei.envMapIntensity.value=N.environmentIntensity),Xn&&(De.setValue(R,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&yp(ei,_o),ot&&W.fog===!0&&nt.refreshFogUniforms(ei,ot),nt.refreshMaterialUniforms(ei,W,V,it,p.state.transmissionRenderTarget[S.id]),Qr.upload(R,Vu(Nt),ei,Kt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qr.upload(R,Vu(Nt),ei,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&De.setValue(R,"center",F.center),De.setValue(R,"modelViewMatrix",F.modelViewMatrix),De.setValue(R,"normalMatrix",F.normalMatrix),De.setValue(R,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let En=W.uniformsGroups;for(let On=0,Xc=En.length;On<Xc;On++){let Us=En[On];$t.update(Us,Wn),$t.bind(Us,Wn)}}return Wn}function yp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function vp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,N,G){let W=wt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),wt.get(S.texture).__webglTexture=N,wt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let G=wt.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Mp=R.createFramebuffer();this.setRenderTarget=function(S,N=0,G=0){L=S,w=N,C=G;let W=!0,F=null,ot=!1,pt=!1;if(S){let xt=wt.get(S);if(xt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(xt.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if(xt.__hasExternalTextures)Kt.rebindTextures(S,wt.get(S.texture).__webglTexture,wt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(xt.__boundDepthTexture!==Dt){if(Dt!==null&&wt.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}let Ft=S.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);let kt=wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?F=kt[N][G]:F=kt[N],ot=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?F=wt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?F=kt[G]:F=kt,I.copy(S.viewport),O.copy(S.scissor),H=S.scissorTest}else I.copy(yt).multiplyScalar(V).floor(),O.copy(Yt).multiplyScalar(V).floor(),H=he;if(G!==0&&(F=Mp),Tt.bindFramebuffer(R.FRAMEBUFFER,F)&&W&&Tt.drawBuffers(S,F),Tt.viewport(I),Tt.scissor(O),Tt.setScissorTest(H),ot){let xt=wt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,G)}else if(pt){let xt=N;for(let Ft=0;Ft<S.textures.length;Ft++){let kt=wt.get(S.textures[Ft]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ft,kt.__webglTexture,G,xt)}}else if(S!==null&&G!==0){let xt=wt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,xt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(S,N,G,W,F,ot,pt,St=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){Tt.bindFramebuffer(R.FRAMEBUFFER,xt);try{let Ft=S.textures[St],kt=Ft.format,Dt=Ft.type;if(!zt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St),R.readPixels(N,G,W,F,Rt.convert(kt),Rt.convert(Dt),ot))}finally{let Ft=L!==null?wt.get(L).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,W,F,ot,pt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt)if(N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F){Tt.bindFramebuffer(R.FRAMEBUFFER,xt);let Ft=S.textures[St],kt=Ft.format,Dt=Ft.type;if(!zt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,ot.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St),R.readPixels(N,G,W,F,Rt.convert(kt),Rt.convert(Dt),0);let ve=L!==null?wt.get(L).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,ve);let ze=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ed(R,ze,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ot),R.deleteBuffer(ne),R.deleteSync(ze),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,G=0){let W=Math.pow(2,-G),F=Math.floor(S.image.width*W),ot=Math.floor(S.image.height*W),pt=N!==null?N.x:0,St=N!==null?N.y:0;Kt.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,pt,St,F,ot),Tt.unbindTexture()};let Sp=R.createFramebuffer(),bp=R.createFramebuffer();this.copyTextureToTexture=function(S,N,G=null,W=null,F=0,ot=null){ot===null&&(F!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=F,F=0):ot=0);let pt,St,xt,Ft,kt,Dt,ne,ve,ze,Ee=S.isCompressedTexture?S.mipmaps[ot]:S.image;if(G!==null)pt=G.max.x-G.min.x,St=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,kt=G.min.y,Dt=G.isBox3?G.min.z:0;else{let ni=Math.pow(2,-F);pt=Math.floor(Ee.width*ni),St=Math.floor(Ee.height*ni),S.isDataArrayTexture?xt=Ee.depth:S.isData3DTexture?xt=Math.floor(Ee.depth*ni):xt=1,Ft=0,kt=0,Dt=0}W!==null?(ne=W.x,ve=W.y,ze=W.z):(ne=0,ve=0,ze=0);let Te=Rt.convert(N.format),Nt=Rt.convert(N.type),Le;N.isData3DTexture?(Kt.setTexture3D(N,0),Le=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Le=R.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Le=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let ce=R.getParameter(R.UNPACK_ROW_LENGTH),Wn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),fr=R.getParameter(R.UNPACK_SKIP_PIXELS),Xn=R.getParameter(R.UNPACK_SKIP_ROWS),_o=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ft),R.pixelStorei(R.UNPACK_SKIP_ROWS,kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Dt);let De=S.isDataArrayTexture||S.isData3DTexture,ei=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ni=wt.get(S),En=wt.get(N),On=wt.get(ni.__renderTarget),Xc=wt.get(En.__renderTarget);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,On.__webglFramebuffer),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let Us=0;Us<xt;Us++)De&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(S).__webglTexture,F,Dt+Us),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,ot,ze+Us)),R.blitFramebuffer(Ft,kt,pt,St,ne,ve,pt,St,R.DEPTH_BUFFER_BIT,R.NEAREST);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||wt.has(S)){let ni=wt.get(S),En=wt.get(N);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,Sp),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,bp);for(let On=0;On<xt;On++)De?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ni.__webglTexture,F,Dt+On):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ni.__webglTexture,F),ei?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,En.__webglTexture,ot,ze+On):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,En.__webglTexture,ot),F!==0?R.blitFramebuffer(Ft,kt,pt,St,ne,ve,pt,St,R.COLOR_BUFFER_BIT,R.NEAREST):ei?R.copyTexSubImage3D(Le,ot,ne,ve,ze+On,Ft,kt,pt,St):R.copyTexSubImage2D(Le,ot,ne,ve,Ft,kt,pt,St);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ei?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Le,ot,ne,ve,ze,pt,St,xt,Te,Nt,Ee.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Le,ot,ne,ve,ze,pt,St,xt,Te,Ee.data):R.texSubImage3D(Le,ot,ne,ve,ze,pt,St,xt,Te,Nt,Ee):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ot,ne,ve,pt,St,Te,Nt,Ee.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ot,ne,ve,Ee.width,Ee.height,Te,Ee.data):R.texSubImage2D(R.TEXTURE_2D,ot,ne,ve,pt,St,Te,Nt,Ee);R.pixelStorei(R.UNPACK_ROW_LENGTH,ce),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Wn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,fr),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,_o),ot===0&&N.generateMipmaps&&R.generateMipmap(Le),Tt.unbindTexture()},this.initRenderTarget=function(S){wt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,Tt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function ou(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new In,c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Ud(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let g=Ud(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Ud(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new hn(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<e;g++){let x=u.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var P=n=>document.getElementById(n),an=Math.PI,et=(n,t,e)=>Math.min(e,Math.max(t,n)),te=(...n)=>new z(...n),Lt=(n,t,e)=>n+(t-n)*e,Hn=new Fo,F_=new dn(43,1,.12,85),co=new vc({antialias:!0,canvas:P("court"),powerPreference:"high-performance"}),$d=new dn(36,1,.15,90),ue=$d;Hn.background=new Vt(1055280);Hn.fog=new No(2437196,.004);var is=new Xr(16772569,2.05);is.position.set(-6,14,4);var Kd=new Xr(10803967,1.6);Kd.position.set(4,6,-6);Hn.add(is,Kd,new $o(16448255,16768974,1.53));function ci(n=Hn,t=0,e=0,i=0){let s=new Xi;return n.add(s),s.position.set(t,e,i),s}function ss(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new zo(i);return s.colorSpace=vn,s.anisotropy=4,s}var Ea=n=>new ms({color:n}),mo=(n,t=!1)=>new ms({map:n,transparent:t,depthWrite:!t,side:oi}),au=new Map;function O_(n){return n.isMaterial?n:(au.has(n)||au.set(n,new Ws({color:n})),au.get(n))}var B_=new gs,z_=new Gr(1,12,9),k_=new Gs(1,1);function Ei(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new Bn(t,O_(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Ln=(n,t,e,i,s,r,o,a)=>Ei(n,B_,t,e,i,s,r,o,a),Ce=(n,t,e,i,s,r,o,a)=>Ei(n,z_,t,e,i,s,r,o,a),ua=(n,t,e,i,s,r,o)=>Ei(n,k_,t,e,i,s,r,o),Aa=(n,t,e,i,s,r,o)=>{let a=ua(n,t,e,i,s,r,o);return a.rotation.x=-an/2,a};function Qd(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)Ei(n,ou(i),e)}var Nd=415,Sn=()=>(Nd=Math.imul(1664525,Nd)+1013904223>>>0)/4294967296,$n=ci();function la(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return mo(ss(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var V_=ss(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+Sn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=Sn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*Sn(),o,.004,Sn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*an/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});Aa($n,mo(V_),0,0,0,20,30);var Pn=new Zo().load("/g0.webp");Pn.colorSpace=vn;Pn.wrapS=Lr;Pn.wrapT=Pi;var Tu=$n.children[0];$n.remove(Tu);Hn.add(Tu);var H_=new Xo({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),G_=Aa(Hn,H_,0,.008,0,20,30);G_.receiveShadow=!0;co.shadowMap.enabled=!0;co.shadowMap.type=jo;is.castShadow=!0;is.position.set(-5,18,8);Object.assign(is.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});is.shadow.mapSize.set(1024,1024);is.shadow.bias=-4e-4;is.shadow.normalBias=.012;is.shadow.radius=1.65;function W_(n){let t=gt||Be||!Se&&n>1.1;ue=t?$d:F_,Tu.visible=!t;for(let a=0;a<4;a++)Hn.getObjectByName("wall"+a).visible=!t&&a!==3;if(Hn.background=t?Pn:new Vt(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;Pn.repeat.set(s,1),Pn.offset.set((1-s)/2,0),ue.position.set(31,17.2,0),ue.lookAt(0,0,0),ue.updateMatrixWorld();let r=ue.position.length();ue.aspect=n,ue.fov=2*Math.atan(i/r)*180/an,ue.updateProjectionMatrix();let o=ue.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),!0}var X_=[la("///  COURT LEGACY","#fff","#12284c"),la("SKYLINE","#142849","#e7ffff"),la("V  /  LEAGUE","#fff","#075bab"),la("APEX   SPORT","#fff","#ef4b33")],Fd=Ea(10091263),pa=Ea(16252927),Od=Ea(1451065),q_=ss(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*an),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+Sn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),Sn()<.11))continue;let c=o-40-Sn()*14,u=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(Sn()*8)];i(l,o-20,15,21,u),i(l,c+6,10,12,Sn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),Sn()<.23&&(n.fillStyle=u,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),Y_=mo(q_),Z_=la("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=ci();t.name="wall"+n,t.rotation.y=n===0?0:n===1?an/2:n===2?-an/2:an;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Ln(t,1124934,4*i,.47,e,4,.95,.24),ua(t,X_[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Ln(t,Od,0,.75,e-1,38,1.5,.4),Ln(t,Fd,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=ua(t,Y_,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Ln(t,Od,0,9.3,e-8.1,42,6,.4),Ln(t,Fd,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Ln(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Ln(t,pa,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&ua(t,Z_,i*2.6,6.84,e-7.18,9.85,1.04);Qd(t)}var J_=ss(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});ua($n,mo(J_,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Ln($n,1132167,n*5.22,1.31,0,.27,2.62,.32),Ln($n,1200841,5.22*n,.99,0,.35,1.99,.34),Ln($n,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Ln($n,931990,5.22*n,t,0,.37,.04,.355);Ln($n,pa,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Ln($n,t%2?pa:Ea(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Ln($n,pa,0,2.4,0,10.4,.065,.055);Ln($n,pa,0,1.44,0,10.4,.028,.026);Qd($n);var jd=mo(ss(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),$_=(n,t,e)=>new Ho(n,t,e,10);function qe(n,t,e,i,s,r,o,a,l=1){return Ei(n,$_(r,o,a),t,e,i,s,1,1,l)}var kc=new Ws({vertexColors:!0});kc.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.405+.50*smoothstep(.72,.742,l)+.255*smoothstep(.977,.995,l)+.285*smoothstep(1.24,1.265,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.91)+rim*vec3(.11,.155,.24);
#include <opaque_fragment>`);var tp=new Zn({side:mn,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0062,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function lu(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);s.index&&(s=s.toNonIndexed());let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new hn(r,3)),t.push(s),n.remove(i)}if(!t.length)return;let e=ou(t);Ei(n,e,kc).castShadow=!0,Ei(n,e,tp)}var io=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),wn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],K_=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],js=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],Qn=n=>io[wn[n.s===1?0:1][n.n]],ma=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],pe=(n,t)=>!gt&&n&&Qn(n).id===t;function gn(n){!gt&&Ic(n.s)&&(Uc=Qn(n).name.split(" ")[0]+"\u3000/\u3000"+ma[Qn(n).id][0],uo=ye+.87)}function sn(n,t){return gt||!n?0:(Qn(n).v[t]-80)/20}var Q_=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function j_(n){if(n.worn===Qn(n).id)return;n.worn=Qn(n).id;let t=Qn(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*sn(n,0)),e,e*1.115);let i=new Vt(Q_[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0}function ty(n,t){let e=[],i=new Vt(t);return n.traverse(s=>{if(s.material!==kc)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var je=!0,We=0,vi=0,wu=1,Ca=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],ey=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],Ss=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],gu=[],ny=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),iy=["/g1.webp","/g2.webp","/g3.webp"],yS=Promise.all(iy.map(ny)).then(n=>{for(let t=0;t<20;t++){let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=ss(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let u=c.getImageData(0,0,144,144),f=u.data;for(let d=0;d<f.length;d+=4){let h=f[d+1]-Math.max(f[d],f[d+2]);h>12&&(f[d+3]=Math.max(0,255-(h-12)*4),f[d+1]=Math.max(f[d],f[d+2]))}c.putImageData(u,0,0)}),l=a.clone();l.wrapS=Pr,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}gu.push(e)}je||ti()}),Sc=te(),sy=te(),to=te(),Bd=te();function ry(n){if(Math.abs(n.z)>1.64)return;let t=n.r;Bd.set(0,.738,-.031).applyQuaternion(n.body.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let i=.29*n.height+.06-n.s*(Bd.z+t.position.z);i>0&&(t.position.z+=n.s*i,n.shade.position.z=t.position.z)}function oy(n){if(gu.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;Sc.set(-Math.sin(r),0,-Math.cos(r)),to.copy(ue.position).sub(sy.set(n.x,1,n.z)),to.y=0,to.normalize();let o=to.dot(Sc),a=Sc.x*to.z-Sc.z*to.x<0,l=o>.39?0:o>-.33?1:o>-.84?2:3;n.col!==void 0&&Math.abs(o-[.39,-.33,-.84][Math.min(n.col,l)])<.066&&(l=n.col),n.col=l;let c=s.material,u=Qn(n).id;c.map||(c.needsUpdate=!0);let f=l===0?0:l===3?2:1;c.map=gu[u][f*2+Number(a)];let d=et((me.position.y-1.7)/Math.max(2.3,Tn(n,me.position.x,me.position.z)),-.23,.45),h=e.rotation.x*.42+d+.076;n.run&&(h+=(.17-.27*Ut(-.09,.12,n.run.time))*Ut(-.45,-.27,n.run.time)*(1-Ut(.23,.38,n.run.time))),c.rotation=(a?-1:1)*h*(l===3?.12:l===0?.72:1),s.position.set(0,.738,-.031)}function ay(n,t,e,i,s){let r=t===4,o=new Vt(i),a=ss(512,512,(h,g,x)=>{h.fillStyle="#"+o.getHexString(),h.fillRect(0,0,g,x);let m=(v,...T)=>{h.beginPath();for(let M=0;M<T.length;M+=2)h.lineTo(T[M],T[M+1]);h.closePath(),h.fillStyle=v,h.fill()},p="#"+new Vt(s).getHexString();for(let v of[128,384])h.save(),h.translate(v,0),m("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),m(p,-40,0,-4,110,-13,296,-54,470,-5,398,18,253,21,102,46,0),m(p,22,194,44,99,57,76,26,202,15,320),m("#ffffff8c",-58,11,-45,18,-35,102),m("#16294a80",-64,440,4,375,-16,419,-49,464),h.restore();for(let v of[0,256,512]){h.save(),h.translate(v,0);for(let T of[1,-1])h.save(),h.scale(T,1),m(p,23,25,97,49,105,66,35,41),m("#08153668",95,91,70,158,50,190,76,172),m("#09154169",95,184,45,256,97,202),m("#05123a80",110,274,50,391,-7,422,74,362),m("#05123a63",99,328,87,393,17,464,100,415),m("#f4faff73",28,430,96,385,87,401),m("#ffffff65",45,116,66,56,73,78),m("#07183859",96,456,-8,491,55,468),h.restore();h.fillStyle=r&&e>0?"#103574":"white",h.textAlign="center",h.font="900 32px Arial",h.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),h.font="900 184px Arial",h.fillText([11,2,7,3,5,1][t],0,316,125),h.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new Go(l.map(([h,g])=>new Ot(h,g)),24),u=c.attributes.position,f=c.attributes.uv;for(let h=0;h<u.count;h++){let g=u.getX(h),x=u.getY(h),m=u.getZ(h);f.setY(h,(x+.015)/.571),m*=.68+.085*Math.sin(22*x+3*g)*et((.24-x)*7,0,1),u.setXYZ(h,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),m)}c.computeVertexNormals();let d=new Ws({map:a});d.onBeforeCompile=kc.onBeforeCompile,Ei(n,c,d).castShadow=!0,Ei(n,c,tp)}function ly(n,t,e,i){let s=ci(),r=ci(s),o=ci(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1589936:14229294,u=t===4?2313114:15922943,f=1122622,d=ci(r),h=new Bo(new Vr({alphaTest:.42,transparent:!1,depthWrite:!0,fog:!1}));h.scale.set(.369,.397,1),h.visible=!1,r.add(h),qe(d,a,0,.591,0,.069,.077,.15),qe(d,u,0,.555,0,.089,.116,.032,.84),Ce(d,f,0,-.035,0,.177,.121,.128),Ce(o,a,0,0,-.01,.111,.138,.111),Ce(o,l,0,.064,.003,.12,.101,.128),Ce(o,l,0,.009,.061,.11,.107,.069);for(let p=0;p<9;p++)Ce(o,l,(Sn()-.5)*.158,.123+Sn()*.035,(Sn()-.5)*.146,.045,.043,.06).rotation.z=Sn()-.5;for(let p=0;p<13;p++){let v=p*2.4+.14*t,T=p%3===0?.138:.102,M=qe(o,p%3===1?l+1052952:l,Math.sin(v)*.082,.1+Sn()*.036,Math.cos(v)*.087,.002,.048,T);M.rotation.z=-Math.sin(v)*.95+.21,M.rotation.x=Math.cos(v)*.95}o.scale.setScalar(1.17),Ce(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let p of[-1,1]){Ce(o,a,p*.108,-.008,0,.02,.036,.024),Ce(o,16777215,p*.043,.001,-.113,.024,.013,.007),Ce(o,1451064,p*.042,0,-.12,.012,.015,.005),Ce(o,l,p*.043,.021,-.119,.025,.006,.007).rotation.z=.21*p;let v=ci(r,p*.196,.46,0),T=ci(v,0,-.305,0);Ce(v,c,0,0,0,.086,.087,.086),qe(v,c,0,-.05,0,.085,.079,.133),qe(v,u,0,-.124,0,.08,.08,.022),qe(v,a,0,-.219,0,.063,.046,.18),Ce(v,a,p*.008,-.199,-.008,.057,.081,.059),qe(v,c,0,-.104,0,.087,.081,.017),Ce(v,a,0,-.302,0,.046,.05,.046),qe(T,t%3===2?f:a,0,-.135,0,.052,.034,.27),qe(T,16251385,0,-.242,0,.039,.038,.04);let M=ci(T,0,-.276,0);Ce(M,a,0,-.049,-.005,.044,.086,.027);for(let L=0;L<4;L++){let b=Ce(M,a,(L-1.5)*.019,-.111,0,.01,.04-Math.abs(L-1.5)*.004,.012);b.rotation.z=(L-1.5)*.105}Ce(M,a,-p*.04,-.06,-.01,.016,.041,.018).rotation.z=-p*.55;let A=ci(s,p*.096,-.016,0),w=ci(A,0,-.436,0);qe(A,f,0,-.09,0,.099,.107,.238,1.17),qe(A,u,0,-.21,0,.108,.108,.016,1.17),qe(A,a,0,-.307,0,.088,.062,.19),Ce(A,f,0,-.427,-.007,.071,.116,.078),qe(w,a,0,-.169,0,.065,.043,.3),qe(w,15134972,0,-.316,0,.055,.045,.17),qe(w,f,0,-.264,0,.055,.055,.02);let C=ci(w,0,-.413,0);Ce(C,16054271,0,.008,-.054,.067,.065,.136),Ce(C,f,0,-.029,-.056,.07,.031,.142),Ce(C,u,0,.014,-.013,.071,.034,.062),Ce(A,a,p*.005,-.286,0,.086,.114,.082),qe(A,f,0,-.112,0,.117,.107,.176,1.19),qe(A,f,0,-.426,0,.073,.07,.146,1.15),qe(A,3029850,0,-.37,0,.074,.074,.014,1.17),Ce(w,a,0,-.147,.012,.058,.095,.064),qe(w,16448250,0,-.305,0,.055,.046,.2),qe(w,c,0,-.23,0,.057,.056,.014),Ce(C,15659767,0,-.028,-.059,.073,.021,.144),Ce(C,f,p*.057,.012,-.055,.015,.017,.076).rotation.x=-.27,Ce(C,c,p*.063,.021,-.01,.01,.015,.044);for(let L of[v,T,M,A,w,C])lu(L);g.push({arm:v,fore:T,hand:M,u:p}),x.push({thigh:A,shin:w,foot:C,u:p})}lu(d),lu(o),ay(d,t,n,c,u);let m=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(m*1.115,m,m*1.13),{r:s,body:r,head:o,portrait:h,arms:g,legs:x,paint:ty(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:m,shade:Aa(Hn,jd,e,.014,i,1.48,.92),step:Sn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}var jn=[];for(let n of[1,-1])for(let t=0;t<6;t++)jn.push(ly(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var Qi,so=!0,xu;function Eu(){if(so)try{if(!Qi){Qi=new AudioContext,xu=Qi.createBuffer(1,Qi.sampleRate,Qi.sampleRate);let n=xu.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}Qi.state==="suspended"&&Qi.resume()}catch{}}addEventListener("pointerdown",Eu,{capture:!0});addEventListener("keydown",Eu,{capture:!0});function or(n){if(!Qi||!so||gt)return;let t=Qi,e=t.currentTime;function i(a,l,c,u=1,f=0,d=1){let h=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),m=e+f;h.buffer=xu,h.loop=!0,g.type="bandpass",g.Q.value=d,g.frequency.setValueAtTime(a,m),g.frequency.exponentialRampToValueAtTime(a*u,m+l),x.gain.setValueAtTime(1e-4,m),x.gain.exponentialRampToValueAtTime(c,m+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,m+l),h.connect(g).connect(x).connect(t.destination),h.start(m),h.stop(m+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var zn=null,cy=[],ts=0,hi=1,fa=!0,_u=P("effects"),ep=_u.getContext("2d");function bs(n,t){or(n);let e=n==="smash"||n==="block";zn={pos:me.position.clone(),c:t>0?"#47edff":"#ff7948",t:ye,big:e},e&&!gt&&(ts=.037)}function tr(n){let t=n.clone().project(ue);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}function hy(){let n=ep,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(U==="serve"||U==="point"||!Q)&&(cy.length=0);let[s,r]=tr(me.position);if(Q&&U!=="point"){let u=[s,r];n.lineCap="round";let f=Q,d=te();for(let h=1;h<=13;h++){let g=(f.t-h*.009)/f.d;if(g<0)break;d.lerpVectors(f.from,f.to,g),d.y+=4.905*f.d*f.d*g*(1-g)*f.gravity;let x=tr(d);n.globalAlpha=.48*(1-h/14),n.strokeStyle=U==="dig"?_t<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-h)),n.beginPath(),n.moveTo(...u),n.lineTo(...x),n.stroke(),u=x}n.globalAlpha=1}if(zy(),gt&&Ke===3&&Ky(n),!gt&&!Se&&U==="hit"&&Y.jump>.15){let[u,f]=tr(te(Y.x,Y.jump+1.48,Y.z)),d=Y.s*i;n.save(),n.globalAlpha=Math.min(.78,Y.jump),n.strokeStyle=Y.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let h=0;h<4;h++)n.lineWidth=i*(1.3+h*.55),n.beginPath(),n.moveTo(u-20*d,f+h*8*i),n.quadraticCurveTo(u-(39+h*6)*d,f+(h*13+6)*i,u-(57+h*8)*d,f+(h*13+49)*i),n.stroke();n.restore()}if(!zn||gt)return;let o=(ye-zn.t)/(zn.big?.29:.18);if(o>=1)return;let[a,l]=tr(zn.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=zn.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(zn.big?68:32),0,2*an),n.stroke();let c=zn.big?21:10;for(let u=0;u<c;u++){n.rotate(2*an/c);let f=(zn.big?44:15)*i*(.54+Math.sin(u*21)**2)*(.5+o);n.fillStyle=u%3?zn.c:"#fff",n.beginPath(),n.moveTo(f,-2*i),n.lineTo(f*(1.6+Math.cos(u*7)*.59),0),n.lineTo(f,2*i),n.fill()}if(zn.big&&!gt){n.globalAlpha=.35*(1-o);for(let u=0;u<83;u++){n.rotate(2*an/83);let f=(.4+.15*Math.cos(u*43)+o*.13)*t;n.fillStyle="#fff",n.beginPath(),n.moveTo(f,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6),n.fill()}}n.restore()}function Ut(n,t,e){let i=et((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Si(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(f,d){if(f===0||f===t.length-1)return 0;let h=t[f-1],g=t[f],x=t[f+1],m=(g[d]-h[d])/(g[0]-h[0]),p=(x[d]-g[d])/(x[0]-g[0]);return m*p<=0?0:2*m*p/(m+p)}let u=[];for(let f=1;f<i.length;f++)u.push((2*l-3*a+1)*i[f]+(l-2*a+o)*r*c(e,f)+(-2*l+3*a)*s[f]+(l-a)*r*c(e+1,f));return u}function uy(n){let t=Q.to.x-n.s*.207,e=Q.to.z*n.s+.488,i=et(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-Et,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:Et,automatic:!Ai(n)||We===1,contact:Q.to.clone(),gap:i,velocity:.91,yaw:n.yaw},n.tip=!re(n.s)&&ar}function fy(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,n.vx=n.vz=0,!1;if(r||Oy(n,e,i),!e.automatic)return Ny(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.gap,c=e.duration,u=e.lane,f=e.depth,d=e.velocity;if(i<-.4){let g=et((i+c)/(c-.4),0,1),x=et((i+.99)/.59,0,1),m=et((i+.87)/.47,0,1),p=Lt(l,.364,Ut(0,1,m)*.68+x*.32),v=e.guided?Ut(0,1,g):Ut(0,.66,g);n.x=Lt(e.fromX,u,Ut(0,.91,g))+.12*Math.sin(an*g)*s,n.z=Lt(e.fromZ,s*(f+(e.guided?.364:p)),v)}else n.x=u,n.z=s*(f-(i<.374?i*d:.374*d+.102*Ut(.374,.573,i))+.148*Ut(.562,.741,i));n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let h=Math.hypot(n.vx,n.vz);n.spd=Lt(n.spd,et(h/6.9,0,1),t*18),n.step+=t*Math.min(25,h*3.88),n.yaw=Lt(e.yaw,0,Ut(-e.duration,-.52,i))+.17*Math.sin(an*et((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*sn(n,0)),i>=.422&&i-t<.422&&or("shoe"),e.automatic}function dy(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,u=s.gap,f=n.s*n.z-s.depth,d=c?Si(t,[[-1.03,u+.08,0],[-.887,u+.065,0],[-.727,(u+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Si(t,[[-1.03,u-.12,0],[-.86,u-.34,.07],[-.807,u-.46,0],[-.699,u-.46,0],[-.596,(u-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),h=(d[0]-f)/n.height,g=.063-e+.016+d[1]/n.height,x=Si(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),m=Ut(-.444,-.369,t),p=Ut(c?.379:.366,c?.442:.423,t);t>.25&&(h=((c?-.293:-.566)-f)/n.height,g=.063-e+.016+(c?.038:0)*(1-p));let v=m*(1-p),T=et(Lt(h,x[1],v),-.54,.61),M=Lt(g,x[0],v),A=l*(.127+.052*Ut(.16,.45,t)),w=te(A,M,T),C=et(w.length(),.08,.8489);w.normalize();let L=te(.26*l,0,-1);L.addScaledVector(w,-L.dot(w)).normalize();let b=(C*C+.436**2-.413**2)/(2*C),y=w.clone().multiplyScalar(b).addScaledVector(L,Math.sqrt(Math.max(0,.436**2-b*b))),I=te(0,-1,0),O=new ke().setFromUnitVectors(I,y.clone().normalize()),H=new ke().setFromUnitVectors(I,w.multiplyScalar(C).sub(y).normalize()),B=new ke().setFromEuler(new Rn(x[2]*v-l*.005,-l*.135,0));r.quaternion.slerp(O,i),o.quaternion.slerp(O.clone().invert().multiply(H),i),a.quaternion.slerp(H.invert().multiply(B),i)}}var py=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.528,.596,-.637,.18,-.068],[.635,.646,-.499,.151,-.036],[.732,.749,-.31,.1,0]],my=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.049,-.113,.133,-.55,-.54],[.123,-.341,-.258,-.34,-.56],[.214,-.352,-.411,-.091,-.19],[.31,-.139,-.494,.068,.016],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],gy=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function xy(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[u,f,d,h]=Si(t,c?my:gy),g=te(u,f,d);if(c){let b=Ut(-.066,-.008,t)*(1-Ut(.002,n.tip?.143:.059,t)),y=n.run.contact.clone().sub(n.r.position);if(y.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),y.y-=.185,y.z+=.088,g.lerp(y,b),n.tip){let I=Ut(-.044,.052,t)*(1-Ut(.079,.31,t));g.lerp(te(.013,.41,-.354),I*.88),h=Lt(h,-.08,I)}}let x=et(g.length(),.072,.5808),m=g.normalize(),p=c?Ut(-.362,-.16,t)*(1-Ut(-.013,.112,t)):0,v=te(l*.5,-.28,1).lerp(te(.83,-.24,.78),p);v.addScaledVector(m,-m.dot(v)).normalize();let T=(.305**2-.276**2+x*x)/(2*x),M=m.clone().multiplyScalar(T).addScaledVector(v,Math.sqrt(Math.max(0,.305**2-T*T))),A=m.multiplyScalar(x).sub(M).normalize(),w=te(0,-1,0),C=new ke().setFromUnitVectors(w,M.normalize().applyQuaternion(s)),L=new ke().setFromUnitVectors(w,A.applyQuaternion(s));r.quaternion.slerp(C,e),o.quaternion.slerp(C.invert().multiply(L),e),a.rotation.set(h*e,0,0)}}function Vc(n,t,e,i){n.contact={kind:t,at:ye+e,spot:i.clone(),push:0,wide:!1,started:ye,delay:0,side:et((i.x-n.x)*n.s/1.3,-1,1)}}function _y(n){let t=n.contact;if(!t||n.run)return null;let e=ye-t.at,i=t.kind==="dig",s=t.kind==="set",r=t.kind==="block",o=(r&&re(n.s)?Math.max(1-Ut(-.401,-.23,e),t.active?Ut(t.command,t.command+.127,ye):0):1)*Ut(i?-.405:s?-.545:-.67,i?-.18:s?-.205:-.41,e)*(1-Ut(r?.49:i?.27:.24,r?.758:i?.62:.53,e));if(r&&!t.active&&re(n.s)&&e>-.23||!o)return null;let a=n.dive*Ut(-.21,-.013,e)*(1-Ut(.13,.46,e)),l=et(t.side,-1,1),c=i?Si(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):s?Si(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Si(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[u,f,d]=c,h=0,g=0;return i&&(u-=a*.108,f-=a*.265,g=-l*.16-a*l*.155,h=-l*.245+t.push*.135*Ut(.01,.23,e),d+=.064*a),s&&(h=-t.push*.409*Ut(-.087,.16,e),g=-t.push*.116*Ut(-.02,.105,e)),r&&(g=-.078*l,h=-.082*l),{c:t,t:e,weight:o,height:u,tilt:f,stance:d,turn:h,lean:g,low:a}}function cu(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u}=n,f=t.body.quaternion.clone().invert(),d=a.position.clone().applyQuaternion(t.body.quaternion),h=e.sub(d),g=et(h.length(),.054,.58098);h.normalize(),i.addScaledVector(h,-i.dot(h)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),m=h.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),p=h.multiplyScalar(g).sub(m),v=te(0,-1,0),T=new ke().setFromUnitVectors(v,m.normalize().applyQuaternion(f)),M=new ke().setFromUnitVectors(v,p.normalize().applyQuaternion(f)),A=new ke().setFromUnitVectors(v,s.normalize().applyQuaternion(f)),w=a.quaternion.clone(),C=w.clone().multiply(l.quaternion);function L(O,H){let B=v.clone().applyQuaternion(O),q=v.clone().applyQuaternion(H),X=new ke().setFromUnitVectors(B,q);return new ke().slerp(X,r).multiply(O)}let b=L(w,T),y=L(C,M),I=L(C.clone().multiply(c.quaternion),A);a.quaternion.copy(b),l.quaternion.copy(b).invert().multiply(y),c.quaternion.copy(y).invert().multiply(I),c.scale.set(1+r*o,.99,1)}function yy(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,u,f]=Si(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),d=et(o.x,-.29,.29),h=te(l*c+d*.53+r*i.side*.11,u,-.02+f-.13*r),g=te(l*.038+d,o.y-.19,et(o.z-.174,-1.06,-.63));h.lerp(g,Ut(-.145,-.021,e)*(1-Ut(.015,.161,e)));let x=te(-l*.055,.036+u*.5,-.234);cu(a,n,h,te(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,u,f]=Si(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),d=Ut(-.027,.155,e)*(1-Ut(.217,.425,e)),h=te(l*c+d*i.push*.289,u,f),g=te(l*.12+et(o.x,-.123,.123),et(o.y-.223,.708,.946),et(o.z+.016,-.34,-.126));h.lerp(g,Ut(-.105,-.031,e)*(1-Ut(-.008,.085,e))),cu(a,n,h,te(l*.72,-.92,.37),te(-l*.056+d*i.push*.134,.12,-.035-.051*d),s,.29)}else{let[c,u,f]=Si(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),d=Ut(-.2,-.012,e)*(1-Ut(.13,.3,e)),h=et(o.x,-.216,.216)*d,g=te(l*(c+(i.wide?.098:-.084)*d)+h,u-.066*d,f-.13*d);cu(a,n,g,te(l,.087,-.48),te(l*.011,.149,-.028-.135*d),s,.53)}}}function vy(n){let t=n.contact;if(!t)return;let e=ye-t.at;if(e>.78){n.contact=null;return}if(t.kind==="block"){let i=t.active||!re(n.s),s=e-t.delay,r=i?Math.max(0,4.905*(s+.385)*(.415-s)):0,o=t.active?Ut(t.command,t.command+(pe(n,15)?.145:.215),ye):1;n.jump=r*(t.active?1.07:1.02)*o*(1+.072*sn(n,4))}else t.kind==="set"&&(n.jump=Math.max(0,4.905*(e+.069)*(.224-e)))}function er(n,t,e,i){n.role=t,n.tx=et(e,-4.26,4.26),n.tz=n.s*et(i,.42,8.87)}function Oe(n,t,e,i){er(n,t,e*n.s,i)}function My(n,t,e,i,s){if(wi())return Iy(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=un(n).filter(c=>c!==t&&c!==e&&c.n<3);Oe(e,"cover",r-o*1.64,2.61);for(let c of a)Oe(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=un(n).filter(c=>c.n>=3).sort((c,u)=>Math.abs(c.hx-i)-Math.abs(u.hx-i));Oe(l[0],"short",r*.9+o*.5,s?4.05:3.64),Oe(l[1],"deep",r*.36,5.53),Oe(l[2],"deep",-o*2.42,6.72)}function np(n,t){let e=[1,2,0].map(i=>on(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&ye-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function ip(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=np(n,t),l=un(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,u)=>Tn(c,e,i)-Tn(u,e,i))[0];for(let c of un(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let u=c.hx*n;c===a?Oe(c,"setter",r*.12+.48,1.48+et((o-5)*.1,0,.5)):va()&&c.n===3?Oe(c,"deep",r*.24,7.3):c===l?Oe(c,"backup",r+(u>r?1.33:-1.33),et(o+1.72,2.28,8.63)):c.n<3?Oe(c,"approach",u*1.15,3.77):Oe(c,"balance",u*.855+r*.147,et(5.33+.22*o,4,7.58))}if(wi())return rp(-n,-r);for(let c of un(-n)){let u=c.hx*c.s;c.n<3?Oe(c,"read",u*.827-.16*r,1.23+.19*Math.abs(u)):Oe(c,"base",u-.105*r,c.n===4?6.86:5.39)}}function Sy(n,t,e,i,s){let r=i*n;for(let o of un(n)){if(o===e){o.role="setter";continue}let a=o.hx*n;o.n<3?Oe(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?Oe(o,"balance",a*.77+r*.23,5.44):Oe(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(wi())return rp(-n,-r);for(let o of un(-n)){let a=o.hx*o.s;o.n<3?Oe(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):Oe(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function by(n,t,e){let i=t,s=e;if(!n.run&&n!==Y&&n!==qt&&n!==be){let r=Q?Ut(.16,.86,Q.t/Q.d):0;U==="hit"?n.role==="short"||n.role==="cover"?(i+=et(Q.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==_t&&(i+=et(Ve-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r):(U==="dig"||U==="set")&&(n.role==="read"&&(i+=et(me.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=et(me.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r))}return[i,s]}function Ty(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=et((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),u=a<.25&&i<.78||a<.2&&Es>=3||re(-n)&&Re?.q>.86&&a<.47,f=et(t-c*(.76+.06*Math.min(4,Es))+l*.91,-4.14,4.14),d=(u?.96:2.15+.81*a+.31*Math.abs(Math.sin(Es*1.8)))*n,h=u?.234:.475+.118*a+.086*i;Is[-n].soft=0,U="rebound",bn(t,2.94,0,.128),_t=n,Q.blockReturn={s:n,x:f,z:d,dt:h,steep:u,blocker:o,hitter:Y},o.contact&&o.contact.spot.set(t,2.94,0)}function wy(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(_e&&!gt){U="drop",bn(e,.14,i,.33);return}let a=un(t).filter(d=>d!==o&&!d.run&&d.jump<.08).map(d=>{let h=d.role==="cover"||d.role==="short",g=h?.042:.133,x=Tn(d,e,i+t*.76),m=(s-g-.076)*5.4+.58-x;return{p:d,travel:x,slack:m,latency:g}}).sort((d,h)=>h.slack-d.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){U="drop",bn(e,.14,i,s+.095);return}let{p:l,slack:c,travel:u,latency:f}=a[0];Gc(),_t=t,Y=l,Un=t===1?l:on(1,1),qt=be=Re=null,U="dig",l.dive=et(.92-c*.62,.18,1),l.delay=f,l.tx=e,l.tz=i+t*(.84+.102*l.dive),ho=.75,ip(t,l,e,i,"cover"),bn(e,.84,i,s),Q.kind="cover",Q.pressure=-c,Q.attacker=o,Vc(l,"dig",s,Q.to),fn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function Ey(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.spd,c=et(l*1.6,0,1),u=n.r,f=(o*n.vx-a*n.vz)/Math.max(1,n.spd*6.9),d=(a*n.vx+o*n.vz)/Math.max(1,n.spd*6.9);for(let{u:h,thigh:g,shin:x,foot:m}of n.legs){let p=n.step+(h>0?an:0),v=(p/(an*2)%1+1)%1,T=.41,M=et((v-T)/(1-T),0,1),A=Math.sin(M*an)*c*.195,w=c*(v<T?.5-v/T:M*M*(3-2*M)-.5)*.68,C=h*(s*(1-c*.64))+w*f,L=h*(.136+.05*Math.sin(n.n*8))*(1-c)+w*d,b=.064-t+.016+A,y=et(e*2.3,0,1),I=n.contact?.kind==="block";n.contact?.kind==="dig"&&(L+=h*et(ye-n.contact.at+.32,0,.32)*.29),C=Lt(C,h*.11,y),b=Lt(b,I?-.807:-.637+h*.052,y),L=Lt(L,I?.085:.29+.17*h,y);let H=Math.hypot(C,b,L),B=et(H,.05,.848),q=C/H,X=b/H,it=L/H,V=Math.sin(.37*h),rt=-.94,ct=V*q+rt*it,yt=V-ct*q,Yt=-ct*X,he=rt-ct*it,fe=(B*B+.436**2-.413**2)/(2*B),oe=Math.sqrt(Math.max(0,.436**2-fe*fe))/Math.hypot(yt,Yt,he),$=te(fe*q+oe*yt,fe*X+oe*Yt,fe*it+oe*he),tt=te(0,-1,0),vt=new ke().setFromUnitVectors(tt,te(q*B,X*B,it*B).sub($).normalize());g.quaternion.setFromUnitVectors(tt,$.normalize()),x.quaternion.copy(g.quaternion).invert().multiply(vt),m.quaternion.copy(vt).invert().multiply(new ke().setFromEuler(new Rn(-A*2.1-.81*y,-h*.165,0)))}}function Ay(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=et(n.spd,0,1),u=n.jump,f=B=>{let q=et(B,0,1);return q*q*(3-2*q)},d=(B,q)=>f(1-Math.abs(a)/(a<0?B:q)),h=l==="dig"?d(.29,.42):0,g=l==="set"?d(.35,.34):0,x=l==="hit"?d(.4,.41):0,m=l==="block"?f((a+.368)/.246)*(1-f((a-.115)/.34)):0,p=l==="hold"?1:0;n.contact&&(h=0,g=0,m=0);let v=l==="hit"||l==="block"&&!n.contact?f(1-Math.abs(Math.abs(a)-.41)/.18):0,T=h*n.dive,M=n.alert??0,A=U==="point"?f((1.85-Ti)*3):0,w=et(.32+n.readiness*.176+M*.15+.07*Math.sin(n.n*3.75)+.35*T+v*.44+.12*c+.35*h+.044*Math.sin(ye*3+n.n*2)-u*.69-.35*p-.2*g-A*.33,0,1),C=.29+.71*w,L=.155+.318*w,b=f((a+.15)/.31);s.rotation.x=-.135-.26*T-w*.72-.32*h+.167*g+.16*m+.14*p+(.46-b*(n.tip?.39:.78))*x+.07*c*Math.sin(n.step*2),s.rotation.y=x*Lt(-.83,.74,b)+.2*Math.sin(n.step)*c+n.s*.115*(1-x),s.rotation.z=et(-n.vx*.033*t,-.23,.23)+x*.1,r.rotation.x=-s.rotation.x*.73+.08+et((me.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62,e.rotation.y=(t===1?0:an)+n.yaw;let y=.083+.84*Math.cos(C)*Math.cos(L)-.032*c*Math.cos(2*n.step)-.1*c;y=Lt(y,.908,f(u*1.9));let I=n.run?.time??9,O=n.run?Ut(-n.run.duration,-.73,I)*(1-Ut(.561,.734,I)):0;if(O){let[B,q,X,it]=Si(I,py);if(n.tip){let V=Ut(-.04,.078,I)*(1-Ut(.093,.344,I));q+=.18*V,X-=.33*V}y=Lt(y,B,O),s.rotation.set(Lt(s.rotation.x,q,O),Lt(s.rotation.y,X,O),Lt(s.rotation.z,it,O),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let B of n.arms)B.hand.scale.setScalar(1);let H=_y(n);if(H){let{weight:B,height:q,tilt:X,turn:it,lean:V,stance:rt}=H;y=Lt(y,q,B),L=Lt(L,rt,B),s.rotation.set(Lt(s.rotation.x,X,B),Lt(s.rotation.y,it,B),Lt(s.rotation.z,V,B),"ZXY"),r.rotation.x=Lt(r.rotation.x,-s.rotation.x*.84+et((me.position.y-1.28)*.18,-.15,.29),B),r.rotation.y=Lt(r.rotation.y,-s.rotation.y*.44,B)}e.position.set(n.x,o*y+u,n.z),n.shade.position.set(n.x,.018,n.z),Ey(n,y,u,C,L),O&&(n.run.automatic||n.run.plant)&&dy(n,I,y,O);for(let{u:B,arm:q,fore:X}of i){let it=c*(1-(H?.weight||0)),V=-.11+.14*B+.42*w+B*Math.sin(n.step)*it*.79,rt=B*(.22+.28*w),ct=.64+.23*B+.48*it;if(h&&(V=Lt(V,2.32+.32*T,h),rt=Lt(rt,-B*.31,h),ct*=1-h),g||m){let yt=Math.max(g,m);V=Lt(V,2.69+.18*m,yt),ct=Lt(ct,.47-.33*m,yt),rt=Lt(rt,-B*.145,yt)}if(x){let yt=f((a+.115)/.227),Yt=n.tip?f((a+.095)/.135):0,he=Lt(3.88,1.41,yt)+Yt*.98*f((a+.04)/.17);V=Lt(V,B===1?he:2.58-yt*2.62,Math.min(1,x*1.45)),ct=Lt(ct,B===1?1.42*(1-f((a+.15)/.14)):.26,x),rt=Lt(rt,B===1?.04:-.94,x)}v&&a<0&&(V=Lt(V,l==="block"?.38:-1.02,v),ct=Lt(ct,l==="block"?1.58:.16,v)),p&&(V=B===-1?1.05:.075,ct=B===-1?.62:.55,rt=-B*.13),A&&n.s===Je&&(V=Lt(V,2.4+B*.32,A),ct=Lt(ct,.78,A),rt=Lt(rt,.74*B,A)),q.rotation.set(V,0,rt,"ZXY"),X.rotation.x=ct,X.rotation.y=X.rotation.z=0,n.arms[B>0?1:0].hand.rotation.set(0,0,0)}H&&yy(n,H),O&&xy(n,I,O)}var Cy=ss(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),me=Ei(Hn,new Gr(.173,24,18),new qo({map:Cy})),Ry=Aa(Hn,jd,0,.025,0,.58,.48);function rs(n,t,e){let i=Ei(Hn,new Wo(t,e,64),Ea(n));return i.rotation.x=-an/2,i}var hu=Aa(Hn,mo(ss(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),bc=rs(16055807,.29,.347),uu=rs(1109759,.04,.22),zd=rs(16734538,.53,.6),aa=rs(65522,.53,.6),kd=rs(11796476,.6,.63),Tc=rs(16772685,.41,.48),wc=rs(16777215,.66,.7),li=rs(16711676,.44,.5),eo=rs(16772152,.11,.26),gt=!1,_e=!1,bi=0,be=null,Gt=null,ar=!1,oo="",Is;function Au(){Is={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}Au();var se=null,ee=1,Be=!1,hr=0,ga=!1,es="",Fi=null,nr=!1,yu,Pc,da=[],Ic=n=>Be?ee===n:re(n),Wt=!1,qt=null,Re=null,re=n=>n===1||Wt||Be,ye=0,Qe=!1,Se=innerWidth/innerHeight<=1.1,xa=!1,U,_t,Un,Y,Je=1,rn=[0,0],Et=0,xe=0,_a=null,Q=null,Ti=0,ya=0,jt=null,Es=0,Ve=0,ui=!1,ns=0,Lc=!1,lr=0,ao={x:0,z:0},Ye={},kn=1,ho=0,Kn=0,Hc=0,nn=null,fi=()=>!Wt&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),lo=!1,Gn=!0,Ra=!1,Dc=0,Ge=null,Uc="",uo=-1,fo=()=>Fn?3:Gn?4:6,va=()=>Gn&&!Fn&&!gt,Nn=()=>Ra&&!gt,Fn=!1,Mi=1,ir=!1,As=()=>ir&&!gt,wi=()=>(Fn||Gn)&&!gt,un=n=>jn.filter(t=>t.s===n&&(!wi()||t.n<fo())),on=(n,t)=>jn[(n===1?0:6)+t],Tn=(n,t,e)=>Math.hypot(n.x-t,n.z-e),Nc=n=>on(n,wi()?2:5);function sp(){for(let n of jn){j_(n);let t=wi(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<fo(),va()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function rp(n,t){for(let e of un(n)){let i=e.hx*n;e.n===1?Oe(e,"read",t*.19,1.27):va()&&e.n===3?Oe(e,"deep",t*.21,7.45):Oe(e,"base",i*.91+t*.095,(va()?4.72:5.77)+.27*Math.sign(i*t))}}function Iy(n,t,e,i){let s=n*i,r=Math.sign(s||1);Oe(e,"cover",s*.78-.51*r,2.83);let o=un(n).find(a=>a!==e&&a!==t);Oe(o,"deep",-.9*r+.22*s,5.34);for(let a of un(n))a!==e&&a!==t&&a!==o&&Oe(a,"deep",s*.38,7.38)}function Py(n){let t=un(n).filter(e=>e!==qt).sort((e,i)=>e.x-i.x);if(va()){t.forEach((e,i)=>er(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*Ve,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)er(t[e],"base",(e?2.02:-2.02)+.108*Ve,5.84-.32*Math.sign((e?1:-1)*Ve))}function Vd(n,t,e,i=!1,s=null){return un(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>Tn(r,t,e)-Tn(o,t,e))[0]}function Ly(n=1){if(n<0)return{x:+!!Ye.ArrowRight-!!Ye.ArrowLeft,z:+!!Ye.ArrowDown-!!Ye.ArrowUp};let t=ao.x+ +!!(Ye.KeyD||!Wt&&Ye.ArrowRight)-+!!(Ye.KeyA||!Wt&&Ye.ArrowLeft),e=ao.z+ +!!(Ye.KeyS||!Wt&&Ye.ArrowDown)-+!!(Ye.KeyW||!Wt&&Ye.ArrowUp);return{x:et(t,-1,1),z:et(e,-1,1)}}function Cs(n=1){if(Be&&ga)return se.axes[n===1?0:1];let t=Ly(Be?1:n);return Se?t:{x:t.z,z:-t.x}}function fn(n,t=.65){P("flash").textContent=n,ya=t}function Vn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&U==="throw"?.58:.86}function cr(){Be&&hr++,nn=null,Kn=0,Hc=0,Ge=null,uo=-1,sp(),be=Gt=null,oo="",zn=null,ts=0,Re=qt=null,_t=Je,Y=Nc(Je),Un=Je===1?Y:on(1,wi()?1:4);for(let n of jn)n.role="base",n.contact=null,n.readiness=0,n.alert=n.s===Je?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.react=0,n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Vn(n,"",2);Y.z=Y.tz=Je*9.42,Y.x=Y.tx=-2.36,Vn(Y,"hold"),U="serve",Et=xe=1.35,Q=jt=null,Es=0,kn=1,ns=0,ho=0,P("s1").textContent=Je===1?"\u25CF":"",P("s2").textContent=Je===-1?"\u25CF":""}function vu(){if(Nn()){Je=-1,cr();let e=Nc(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Vn(e,"",2);let i=on(-1,1);i.x=-.54,i.z=-1.54,Y=i;for(let s of[0,2])on(-1,s).z=-3.64;me.position.set(-.54,2.11,-1.3),Mu(-1,i,1,bi%2?.92:-.92,!1),bi++;return}cr(),Je=_t=1;let n=on(1,1);n.x=.54,n.z=1.54,Y=n;let t=Nc(1);t.x=t.hx,t.z=t.hz,Vn(t,"",2);for(let e of[0,2])on(1,e).z=3.64;if(me.position.set(.54,2.11,1.3),Mu(1,n,1,gt?.92:wu*.92,lo&&!gt),bi++,!Q.quick){Q.d=xe=Et=pe(n,1)?1.68:1.44,Q.gravity=pe(n,1)?.67:.7;for(let e of[qt,be])e&&(e.contact.at=ye+xe+(e===qt?.085:.126))}}function Ms(n,t){or("point"),rn[n===1?0:1]++,P("a").textContent=rn[0],P("b").textContent=rn[1],U="point",Je=n,Ti=1.85,jt=null,Q=null,fn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,Ti),lr=.18}function bn(n,t,e,i){Be&&hr++,Q={from:me.position.clone(),to:te(n,t,e),d:i,t:0,gravity:U==="dig"&&ho>.4&&i<1.1?.76:1},xe=Et=i,jt=null}function Gc(){for(let n of jn)n.role="base",n.tx=n.hx,n.tz=n.hz}function op(n,t,e,i,s,r="serve"){let o=qt,a=be,l=r==="tip",c=Y,u=re(n),f=Is[n],d=l&&f.soft>0||r==="spike"&&Math.abs(f.x-t)<.8&&f.hard>0,h=r==="serve"?.09:l?.498:.163;u||(h+=.045*(1-hi)-(d?.115:0)),u&&(h*=.39);let g=l?1:0,x=un(n).map(w=>{let L=(w===o||w===a)&&w.jump>.05?l?.685:.49:0,b=Tn(w,t,e+n*.821),y=Math.max(h,L);return{p:w,travel:b,latency:y,cost:b+y*5.7}}).sort((w,C)=>w.cost-C.cost),m=r==="spike"&&Ge?.side===n&&Ge.choice&&re(n)?Math.abs(Ge.openX-t)<1.72?Ge.coverer:Math.abs(t)<1.25?Ge.deep:null:null,p=m&&x.find(w=>w.p===m&&!w.p.run&&w.p.jump<.05&&w.travel<(i-w.latency)*6.1+.73),v=p||x.find(w=>!w.p.run&&w.p.jump<.05)||x[0];U="dig",_t=n,Re=qt=be=null,Gc();for(let w of jn)w.delay=0;Y=v.p,Y.dive=0,Y.delay=v.latency,Y.tx=t,Y.tz=e+.827*n,Un=n===1?Y:on(1,1),ho=s;let T=Math.max(0,i-v.latency-.073),M=T*(5.32+hi*.38)+.61,A=v.travel-M;if(A-=.31*sn(Y,2)+.26*sn(Y,5),r==="spike"&&pe(Y,16)&&(A-=.6),!u&&A>-.08&&(Y.dive=.85,Y.tz+=.128*n),r!=="serve"&&(f.soft=l?Math.min(3,f.soft+1):0,f.hard=l?0:Math.abs(f.x-t)<.8?f.hard+1:1,f.x=t),ip(n,Y,t,e,r),bn(t,.84,e,i),Vc(Y,"dig",i,Q.to),Q.help=!!p,Q.kind=r,Q.pressure=A,Q.prepared=d,Q.attacker=c,r==="tip"){let w=Math.abs(Q.from.z)/(Math.abs(Q.from.z)+Math.abs(e));Q.gravity=Math.max(1.18,(3.29-Lt(Q.from.y,.84,w))/(4.905*i*i*w*(1-w)))}}function Dy(n,t,e){Kn=0,U="set",kn=e,Y=un(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||np(n,t),Gc();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));Y.tx=i,Y.tz=s+.223*n,Un=n===1?Y:on(1,1),Sy(n,t,Y,i,s),t.contact&&(t.contact.push=et((i-t.x)*t.s/3,-1,1)),bn(i,2.1,s,1.22+.12*e),Vc(Y,"set",xe,Q.to)}function Mu(n,t,e,i,s){Gc(),kn=(kn+e)/2,pe(t,8)&&Math.abs(i)>.24&&(kn=Math.max(kn,.96),gn(t)),U="hit";let r=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===r&&(r=t.n===1?t.x>1?0:2:1),Y=on(n,r),Y.tip=!1;let o=Y.hx+.17*n,a=n*(1.04+.8*(1-kn));Y.tx=o-.21*n,Y.tz=a+.35*n,Ve=o*.91,t.contact&&(t.contact.push=et((o-t.x)*t.s/2.51,-1,1)),My(n,Y,t,o,s),qt=wi()?on(-n,1):Vd(-n,Ve,-n*.5,!0),Un=n===1?Y:qt,Re=null;let l=Is[-n],c=l.soft>=1;qt.tx=Ve,qt.tz=-n*.625,!re(-n)&&l.hard>0&&(qt.tx=et(Ve+(l.x-Ve)*.155,-4.1,4.1)),be=!wi()&&!s&&!c?Vd(-n,Ve,-n*.53,!0,qt):null,be&&(be.tx=qt.tx-Math.sign(Ve||1)*.9,be.tz=-n*.65);for(let d of un(-n))d===qt||d===be||(d.n<3?(d.tz=-n*(c?2.2:3.79),d.tx=d.hx*.82+Ve*.17):(d.tz=-n*(c?5.1:6.63+Math.cos(d.n*2.1)*.55),d.tx=d.hx*.99+.11*Ve));wi()&&Py(-n),vi=0,Gt=null,ar=!re(n)&&Math.random()<(l.soft?.11:.28);let u=s?Ai(Y)?1.12:.94:Ai(Y)?1.42:1.215;gt||(u+=.066*sn(t,3)),!s&&pe(t,1)&&(u+=.24,gn(t)),s&&pe(t,3)&&(u-=.15,gn(t)),Nn()&&(u=1.68);let f=gt?3.08:3.08+(Y.height-1.057)*1.5+.062*sn(Y,0);bn(o,f,a,u),Q.gravity=.92*Math.pow((!s&&pe(t,1)?1.39:1.215)/u,2)*(s?.64:1);for(let d of[qt,be])d&&(d.role="block",Vc(d,"block",xe+(d===qt?.085:.126),te(d.tx,2.94,0)));Q.quick=s,Fy(n)}function Ai(n){return!gt&&re(n.s)&&Mi!==2}function Fc(n){return n===qt?{x:Ve,z:n.s*.63}:U==="hit"?{x:Q.to.x-.207*n.s,z:Q.to.z+.66*n.s}:{x:n.tx,z:n.tz}}function Uy(n,t){if(!t&&n===qt&&U==="hit"&&Ge?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Cs(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=Fc(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),u=U==="hit"&&n===Y,f=u?.42:n===qt?.27:U==="set"?.09:.035,d=a*e+l*i>0;if(Mi===1&&c<=(u&&We===2?.73:.62)&&Et<f+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(U==="set"&&Et<.34&&c<.47)return[0,0];if(Mi===1&&c<.125&&d)return[0,0];let g=d&&Mi===1?et((c-.12)*1.8,.04,1):1;return[e*r*g,i*r*g]}function Ny(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){let c=et(n.vx*.112,-.2,.2),u=et(n.vz*.115,-.28,.28),f=t.lane-n.x-c,d=t.depth*s-n.z-u,h=Math.hypot(f,d);if(Mi===1&&h<(We===2?.73:.55)){let g=Math.min(.46/Math.max(.01,h),1);c+=f*g,u+=d*g}t.plant={x:n.x,z:n.z,vx:c,vz:u,yaw:n.yaw},t.depth=(n.z+u)*s}let r=t.plant,o=et((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=et(r.x+r.vx*o*2,-4.78,4.78),n.z=s*et(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-Ut(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*sn(n,0)),e>=.422&&e-i<.422&&or("shoe"),!0}function Ma(n,t){let e=Math.sign(Q.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function Cu(n,t){if(!Ge||Ge.side!==t||Re||n<1||n>2||Et<.09)return;let e=Ma(n,_t),i=Ma(3-n,_t),s=Math.abs(Q.to.z)/(Math.abs(Q.to.z)+Math.abs(e.z));qt.tx=Ve=Lt(Q.to.x,e.x,s),qt.contact&&(qt.contact.spot.x=Ve),be&&(be.tx=Ve-Math.sign(Ve||1)*.91,be.contact&&(be.contact.spot.x=be.tx));let r=un(t).filter(c=>c!==qt&&c!==be),o=(c,u)=>r.sort((f,d)=>Tn(f,c,u*t)-Tn(d,c,u*t)).shift(),a=o(i.x,Math.abs(i.z));er(a,"seam",i.x*.84,Math.abs(i.z)-.13);let l=null;r.length>1&&(l=o(0,7.55),er(l,"deep",-.14*i.x,7.48)),r.length&&er(o(Q.to.x,3.25),"short",Q.to.x*.67,3.16),r.length&&er(r.shift(),"base",-i.x*.79,5.77),Object.assign(Ge,{choice:n,coverer:a,deep:l,openX:i.x})}function Fy(n){if(gt)return;let t=Nn()&&Dc<2?Dc+1:Math.random()<.5?1:2;if(Ge={side:-n,choice:0,attack:!Nn()&&!re(n)&&Math.random()<.2?3:t},Nn()&&(ar=!1),!re(-n)&&!_e&&wi()){let e=Is[-n];Cu(e.hard>0&&Math.random()<.7?e.x*Q.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function Sa(n,t=_t){if(Be&&!ga){if(!se||se.finished||U!=="hit")return;if(t=ee,_t!==ee){n<=2&&!Re&&(se.wall=n);return}}if(!gt&&!Qe&&!je&&U==="hit"&&re(t)&&_t===-t)return Cu(n,t);!gt&&!Qe&&!je&&U==="hit"&&re(t)&&_t===t&&!jt&&(vi=n,Gt=Ma(n,t))}function Oy(n,t,e){if(gt||!Ai(n)||We!==0||U!=="hit"||n!==Y||e>=-.425)return;let i=Cs(n.s),s=t.lane-n.x,r=(t.depth+.364)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){let a=Math.max(.01,-.4-e);if(o>a*8.35+.5)return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(.364,n.z*n.s-t.depth)}}function By(n,t){let e=_e&&!As()&&!Wt&&!gt&&!Nn(),i=!gt&&U==="hit"&&_t!==ee&&!Wt;if(P("lessons").hidden=!Nn(),P("wallLane").hidden=!i,Nn()&&U==="hit"&&j("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+bi+"\u7403\u76EE"),gt&&(P("skillRead").hidden=!0),Nn()&&(rr("lessons",Dc),U==="feed"&&(j("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),j("sub",fi()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),U==="point"&&(j("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+Ss[Ge?.attack||0]),j("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=Ge?.choice||0;rr("wallLane",o-1);let a=o?Qn(Ge.coverer).name.split(" ")[0]+"\u304C"+Ss[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";j("title",Re?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(Ss[o]||"\u6B63\u9762"):Et<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?Ss[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),j("sub",o&&!Re&&Et<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),P("sweet").style.right=6/xe+"%",P("sweet").style.width=19/xe+"%"}if(U==="dig"&&Q.help&&!Wt&&_t===ee&&(j("title",Qn(Y).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),j("sub",Nn()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),P("variants").hidden=!e,P("aimLane").hidden=!t||gt||!!jt,P("playerName").hidden=gt,gt)return;let s=Un,r=Qn(s);if(j("playerName",r.name+"\u3000/\u3000"+ma[r.id][0]),P("playerName").title=ma[r.id][1],P("skillRead").hidden=ye>=uo,ye<uo&&j("skillRead",Uc),e&&Array.from(P("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?lo:a===We)),t){let o=Y.run?.automatic;if(Array.from(P("aimLane").children).forEach((a,l)=>a.setAttribute("aria-pressed",!!Gt&&vi===l+1)),jt)j("title",(jt.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(Ss[vi]||"\u5165\u529B\u6E08\u307F")),j("sub",jt.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=Ai(Y)&&!o&&Et>.404&&Tn(Y,Q.to.x-.207*_t,Q.to.z+.66*_t)>.55;a?j("title",We===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):Et>.45?j("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(vi?"\u3000/\u3000"+Ss[vi]:"")):j("title",Et>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),Gt&&Ta(Gt.x,Gt.z)>.001?j("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Ta(Gt.x,Gt.z)*100)+" cm"):Gt&&Math.abs(Gt.z)<3.54&&j("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),j("sub",a?Se?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":Gt?(Ss[vi]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}P("sweet").style.right=7/xe+"%",P("sweet").style.width=22/xe+"%",P("good").style.width=Math.min(100,58/xe)+"%"}}function ba(n=!1,t=_t){if(Gt&&(U==="hit"||Be||t===1&&!Wt))return{x:Gt.x,z:n?-t*et(Math.abs(Gt.z),1.25,4.55):Gt.z};let e=U!=="hit"||!Ai(Y)||Et<=.409;if(U==="hit"&&Y.run?.guided&&Et<.413&&Math.abs(Cs(t).x)<.16&&Cs(t).z*t<-.4&&!n)return Ma(2,t);let{x:i,z:s}=e?Cs(t):{x:0,z:0};if(U==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(Y.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?Y.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function zy(){let n=U==="dig"&&Q.kind!=="cover"&&!Q.help;if(gt||!Q||!["dig","set","hit"].includes(U)||U==="dig"&&!n)return;let t=ep,e=et(innerWidth/1100,.7,1.35),i=Wt?[Y,...U==="hit"?[qt]:[]]:[_t===ee?Y:U==="hit"?qt:null];for(let s of i){if(!s||!Ai(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=Fc(s),o=Tn(s,r.x,r.z),[a,l]=tr(te(s.x,.045,s.z)),[c,u]=tr(te(r.x,.045,r.z)),f=Math.hypot(c-a,u-l);t.save(),f>35*e&&(t.translate(a,l),t.rotate(Math.atan2(u-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(f,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(f*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,u),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,an*2),t.fill(),t.stroke(),t.restore()}}function ap(){U="throw";let n=Y;Vn(n,"hit",-.51),bn(n.x+.21*_t,2.85,n.z-.28*_t,.51)}var Ec=2.43,ji=.14,Ta=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function ky(n,t,e,i){let s=et((.739-i)/.739,0,1),r=et((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*sn(Y,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=et(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,u=e?9.4:6.16-s*1.57+r*.12+.32*sn(Y,1);return lp(n,a,c,u,"serve",e?.48:kn)}function lp(n,t,e,i,s,r){let o=me.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=Lt(o.x,t,l),f=((p,v)=>Lt(a,ji,p)+v*p*(1-p))(l,i),d=f<Ec+.036,h=Math.abs(c)>4.5,g=!d&&f<Ec+ji;if(g&&!h){let p=et((Ec+ji-f)/.104,0,1);e*=1-.29*p;let v=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(Ec+ji+.008-Lt(a,ji,v))/(v*(1-v))}let x=i+ji-a,m=et((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:f,arc:i,kind:s,power:r,netFault:d,antenna:h,clipTape:g,f:l,u:m,margin:Ta(t,e),s:n}}function Vy(n,t,e,i,s,r){let o=et((s-.071)/.323,0,1),a=et((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),u=-n*et(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),f=1.04+.24*(1-r)-.6*o;if(e){let d=Math.abs(me.position.z)/(Math.abs(me.position.z)+Math.abs(u));f=Math.max(3.9,(2.98-Lt(me.position.y,ji,d))/(d*(1-d)))-o*1.51}return lp(n,c,u,f,e?"tip":"spike",r)}function Su(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:u,netFault:f,margin:d,clipTape:h,kind:g,power:x}=n,m=me.position;if(f||u||d>1e-5){_t=e,u||f?(U="net",bn(o,c,0,Math.max(.075,t*a/l)),Q.gravity=r*a*a/(4.905*xe*xe),Q.path=n):(U="out",bn(i,ji,s,t/l),Q.gravity=r/(4.905*xe*xe),Q.path=n,re(-e)&&fn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(As()&&g==="serve"){U="serveTest",_t=e,bn(i,ji,s,t/l),Q.gravity=r/(4.905*xe*xe),Q.path=n,h&&(Q.tapeAt=a*xe);return}let p=Lt(m.x,i,l),v=Lt(m.z,s,l);op(-e,p,v,t+(h?.14:0),x,g),Q.gravity=r*l*l/(4.905*xe*xe),Q.path=n,h&&(Q.tapeAt=Math.abs(Q.from.z/(Q.from.z-v))*xe)}function Hd(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function Hy(){let n=_t,t=re(n),e=t?_a:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?_a.meter:.57+.405*Math.random();t||(kn=.64+.22*Math.random());let s=t?Lc:pe(Y,12),r=pe(Y,9)&&!s&&i>=.79&&i<=.9,o=pe(Y,12)&&s,a=(t&&!s?1.36-.2*kn:1.46)*(1-.1*sn(Y,1));(r||o)&&gn(Y),Su(ky(n,e,s,i),a*(r?.79:1)),lr=.09,o&&(U==="dig"||U==="serveTest")&&(Q.bend=-Math.sign(Q.to.x||n)*.92,Q.start=Math.abs(Q.from.z/(Q.from.z-Q.to.z)))}function fu(n,t,e,i,s=0){bs(e?"pass":"smash",n),Es++;let r=!re(n),o=et(t*.68+kn*.32+.087*sn(Y,0),0,1);pe(Y,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.44,gn(Y)),e&&pe(Y,14)&&(i={...i,z:-n*Math.min(1.63,Math.abs(i.z))},gn(Y));let a=Vy(n,t,e,i,s,o),{x:l,z:c,bx:u}=a,f=e?.77+(1-o)*.26+Math.abs(c)*.016:re(-n)?1.033-.186*o+(Wt?0:(1-hi)*.13):.91-.432*o;e||(f*=1-.125*sn(Y,0));let d=Math.abs(l)<1.2?3:l*me.position.x>=0?1:2;if(e||((pe(Y,0)&&d===2||pe(Y,17)&&d===1)&&(f*=.81,gn(Y)),pe(Y,6)&&Q.quick&&(f*=.74,gn(Y))),(Wt||Be)&&(f+=.069),a.netFault||a.antenna){Su(a,f);return}let h=qt,g=Math.abs(qt.x-u);be&&Math.abs(be.x-u)<g&&(h=be,g=Math.abs(be.x-u));let x=re(-n),m=x?Re?.q||0:et(.73+hi*.105+.07*Math.sin(Es),0,1),p=h.jump;x&&Re&&h.contact&&(p=Math.max(p,.801*Ut(.02,.25,ye-h.contact.command+.122)));let v=x?(Re?.soft?.96:.69)*m:(.37+hi*.07)*m;v*=1+.19*sn(h,4),p*=et((1.32-Math.abs(h.z))/.56,0,1);let T=Ge?.choice||0,M=T&&d!==3&&d!==T;!e&&pe(h,15)&&x&&Re&&Et<=.01&&ye-h.contact.command<.115&&(p=Math.max(p,Math.abs(h.z)<.91?.82:0),v*=1.41,m=Math.max(m,.9),gn(h));let A=T===d&&(d===1&&pe(h,7)||d===2&&pe(h,13));if(!e&&A&&(v=v*1.45+.19*m,m&&gn(h)),!e&&pe(Y,2)&&o>.84&&(v*=.53,gn(Y)),x&&Re&&!gt){let y=ye-h.contact.command;!pe(h,15)&&y<.058&&(p*=Ut(.006,.058,y)),y>.29&&(p*=1-Ut(.29,A?.61:.47,y)),A&&y>.04&&y<.34&&(p*=1.18)}M&&(v=0);let w=p>.48&&g<v&&m>.27&&(o<.8||g<v*.45),C=!e&&p>.5&&m>.25&&o>.83&&g>v*.47&&g<v*.83;!e&&pe(h,10)&&p>.42&&m>.3&&v>0&&g<v+.33&&(!w||C)&&(w=!1,f*=1.48,C=!1,gn(h));let L=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":Ss[d],b=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||fn(b+"\u3000"+L,.53),C&&Math.abs(l)>2.94){Is[-n].soft=0,U="wipe",_t=n,bn(u,2.98,0,.11);return}if(!e&&w){Ty(n,u,c,o,g,v,h);return}Su(a,f),lr=e?.055:.15}function Gy(){let n=_t,t=Y,e=re(n),i=me.position,s=Tn(t,i.x,i.z);if(U==="serveTest"){let h=Q.path,g=Math.max(0,Math.round(-h.margin*100));Ms(n,(h.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(U==="wipe"){bs("block",-n),U="wipeout",bn(4.75*Math.sign(i.x||1),.15,-n*2.68,.48);return}if(U==="wipeout"){Ms(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(U==="out"){Ms(-n,Hd(Q.path));return}if(U==="throw"){bs("smash",n),Hy();return}if(U==="net"){let h=Q.path;bs("block",-n),U="netDrop",bn(i.x*.98,.14,n*.57,.36),Q.gravity=.47,Q.path=h;return}if(U==="netDrop"){Ms(-n,Hd(Q.path));return}if(U==="rebound"){bs("block",-n),wy(Q.blockReturn);return}if(U==="drop"){Ms(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(U==="fall"){Ms(-n,oo||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(U==="hit"&&!e&&s<=1.1){let h=ar;if(!h&&Ge?.attack){let g=Ma(Ge.attack,-1);Nn()||(g.x+=Math.random()*1.34-.67,g.z+=Math.random()*1.59-1.05),fu(-1,.51+hi*.1+Math.random()*.29,!1,g);return}fu(-1,.51+hi*.1+Math.random()*.29,h,{x:et(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:h?2.7:5+Math.random()*3.44});return}let r=U==="dig"&&(Q.kind==="cover"||Q.help),o=r?{q:et(.745-.21*Q.pressure,.48,.91),soft:!1}:e?jt:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=U==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=U==="dig"&&!e&&Q.kind!=="serve"&&Q.pressure>.28,u=Ai(t)&&!r,f=u?U==="hit"?Tn(t,i.x-.207*n,i.z+n*.488):Tn(t,t.tx,t.tz):0;u&&(s=f,l=U==="dig"?o?.soft?1.28:.79:U==="hit"?We===2?1.12:.95:.86),U==="dig"&&(l+=.168*sn(t,2),a=et(a+.075*sn(t,2),.08,1)),U==="set"&&(l+=.116*sn(t,3),a=et(a+.079*sn(t,3),.08,1)),o&&U==="dig"&&Q.kind==="spike"&&pe(t,16)&&(l+=.22,a=Math.max(.94,a),s<=l&&gn(t)),o&&U==="dig"&&(o.soft||t.dive)&&pe(t,18)&&(l+=.56,s<=l&&gn(t)),o&&U==="set"&&pe(t,11)&&(l+=.61,s>.72&&s<=l&&gn(t));let d=!o||s>l||c;if(oo=U==="dig"?Q.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":Q.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":U==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!d&&Nn()&&U==="dig"){bs("pass",n),Ms(1,r?Qn(Y).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!d&&_e&&U==="dig"&&!r){bs("pass",n),Ms(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!d&&U==="dig"&&!e&&(o.q=a=et(a-.41*et(Q.pressure+.5,0,1),.33,1)),r&&!Q.help&&(oo="\u30D6\u30ED\u30C3\u30AF\uFF01"),d){if(e&&!r&&fn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),U==="dig"&&Q.path){let{x,z:m,arc:p,u:v}=Q.path,T=xe*(1-v)/v;U="fall",bn(x,.14,m,T),Q.gravity=p*(1-v)**2/(4.905*T*T);return}let h=et((i.z-Q.from.z)/xe,-3,3),g=U==="dig"?.16:.54;U="fall",bn(i.x,.14,i.z+h*g,g);return}r&&!d&&fn("\u30AB\u30D0\u30FC\u6210\u529F",.44),e&&!r&&(a=et(a-Math.max(0,s-(u?.27:U==="dig"?.85:.77))*.52,0,1),fn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),U==="dig"&&pe(t,16)&&Q.kind==="spike"&&(a=Math.max(.91,a)),U!=="hit"&&bs("pass",n),Vn(t,U),U==="dig"?Dy(n,t,o.soft?a*.73:a):U==="set"?Mu(n,t,a,o.x,o.soft||!e&&!gt&&(pe(t,3)||pe(on(n,o.x<-.24?2:o.x>.24?0:1),6))&&Math.random()<.42):U==="hit"&&fu(n,a,o.soft,o.aim,o.timing)}function po(n,t=1){if(Be&&!ga)return nv(n);if(je&&!gt||Qe||U==="point"||!re(t)||U==="dig"&&(Q.kind==="cover"||Q.help))return;if(_t!==t){if(U==="hit"&&!Re&&Et<=.63){Re={soft:n,q:et(1-Math.abs(Et-.13)*2,0,1)},Vn(qt,"block",-Et);for(let i of[qt,be])i&&i.contact&&(i.contact.active=!0,i.contact.wide=n,i.contact.command=ye)}else U==="hit"&&Et>.63&&!Wt&&fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(jt)return;if(U==="serve"){_a={...ba(),meter:ns},Lc=n,kn=n?.53:et(1-Math.abs(ns-.85)*1.23,.21,1),ap();return}if(!["dig","set","hit"].includes(U))return;if(Et>(U==="hit"?.58:.66)){fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let e=Et-.163;U==="hit"&&!gt?e=Et>.29?.044+(Et-.29)*.62:Et<.07?-.044-(.07-Et)*1.4:(Et-.18)*.38:gt||(e*=.82),U==="hit"&&!n&&pe(Y,19)&&e<-.044&&(e*=.24,gn(Y)),jt={soft:n,...Cs(t),aim:ba(n,t),timing:e,q:et(1-Math.max(0,Math.abs(e)-.044)*(e<0?4.85:2.68),0,1)},U==="set"&&Kn&&(Be||t===1&&fi())&&(jt.x=Kn===1?-1:1),U==="hit"&&(Y.tip=n),Y.dive=n&&U==="dig"?1:0,Vn(Y,U,-Et)}function go(n){ye+=n,ya-=n,lr=Math.max(0,lr-n),ya<=0&&P("flash").textContent&&(P("flash").textContent="");let t=me.position;for(let e of jn){if(!e.r.visible)continue;let i=U==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==_t)||U==="dig"&&e.role==="backup"?1:0;if(e.alert+=n*8*((U!=="point"&&e.s!==_t?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness),U==="hit"&&Y===e&&!e.run&&uy(e),e.run&&fy(e,n))continue;let s=e.s!==_t&&re(e.s)&&e===(Be?on(e.s,1):e.s===1?Un:on(-1,1))&&["serve","set","dig"].includes(U),r=Ai(e)&&(e===Y&&["dig","set","hit"].includes(U)&&Q.kind!=="cover"&&!Q.help||e===qt&&U==="hit"),[o,a]=by(e,e.tx-e.x,e.tz-e.z);if(r||s&&Ai(e))[o,a]=Uy(e,s);else if(re(e.s)&&e===qt&&U==="hit"&&!Ge?.choice){let T=Cs(e.s);o+=T.x*.52,a+=T.z*.33}if(!s&&!r&&e===Y&&U==="dig"&&jt?.soft&&(a+=.12*e.s),!s&&e!==Y&&e!==qt&&e!==be&&U!=="point"&&U!=="serve")for(let T of jn){if(!T.r.visible||e===T||T.s!==e.s)continue;let M=e.x-T.x,A=e.z-T.z,w=Math.hypot(M,A);if(w>0&&w<1.12){let C=(1.12-w)/w;o+=M*C,a+=A*C}}let l=Math.hypot(o,a),c=re(e.s)?6.8:5.32+hi*.38;e===Y&&U==="dig"&&jt?.soft&&(c=8.7),c*=1+.126*sn(e,5);let u=e.contact?ye-e.contact.at:5;if(e!==Y&&e!==qt&&e!==be&&!s&&(c*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&u>=0&&u<.46){let T=e.contact,M=T.kind==="block"?.418:T.kind==="set"?.201:.132;c*=Ut(M,M+.18,u)}let f=U==="dig"&&e===Y&&pe(e,5)&&Tn(e,e.tx,e.tz)>1.45&&l>.18;f&&(c*=1.32,Q.sprinted||(gn(e),Q.sprinted=!0));let d=Math.min(c,l*(r?18:9.6));e.delay>0&&(e.delay-=n,d=0),e.contact?.kind==="block"&&(e.contact.active||!re(e.s))&&u>-.308&&u<.399&&(d*=.02);let h=d*o/(l||1),g=d*a/(l||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(h=e.vx*.93,g=e.vz*.95,e===Y&&!e.run&&U==="hit"&&e.age<0&&(h=et(o*5,-1.3,1.3),g=et(a*6,-1.62,1.62)));let x=r?32:e.contact?.kind==="block"&&u>=-.375&&u<=.4?28:e.jump>.025?10:l<.42?20:13,m=(r?92:42)*n*(f?1.42:1);e.vx+=et((h-e.vx)*x*n,-m,m),e.vz+=et((g-e.vz)*x*n,-m,m),e.x=et(e.x+e.vx*n,-4.75,4.75),e.z=e.s*et((e.z+e.vz*n)*e.s,.585,9.54);let p=Math.hypot(e.vx,e.vz);e.spd=Lt(e.spd,p/6.9,n*19),e.step+=Math.min(25,p*3.88)*n;let v=et((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===Y&&U==="hit"||e===qt&&U==="hit")&&(v*=.24),e.contact&&u>-.31&&u<.24){let T=e.contact,M=T.kind==="dig"?et((e.x-T.spot.x)*e.s*.82,-.49,.49):T.kind==="set"?-T.push*.24:0;v=Lt(v,M,Ut(-.31,-.043,u)*(1-Ut(.08,.24,u)))}e.yaw=Lt(e.yaw,v,n*9),e.age<.355&&e.age+n>=.355&&e.jump>0&&or("shoe"),e.age+=n,e===Y&&!e.run&&re(_t)&&U==="hit"&&!jt&&Et<.54&&Vn(e,"hit",-Et),(e===qt||e===be)&&U==="hit"&&Et<.52&&(!re(e.s)||Re)&&Vn(e,"block",-Et),e===Y&&U==="hit"&&!re(e.s)&&(e.tip=ar,Et<.52&&Vn(e,"hit",-Et)),e===Y&&re(_t)&&["dig","set"].includes(U)&&!jt&&Et<.32&&Vn(e,U,-Et),e===Y&&!re(_t)&&["dig","set","hit"].includes(U)&&Et<.38&&Vn(e,U,-Et),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,vy(e)}if(U==="feed"){(Ti-=n)<=0&&vu();return}if(U==="point"){if(Ti-=n,t.y=Math.max(.15,t.y-n*5),Ti<=0)if(As()){let e=Gt;Je=1,cr(),Gt=e}else if(_e)Je=1,vu();else if(Math.max(...rn)>=5){if(Be)return ev();ui=!0,Ps(!0)}else cr();return}if(U==="serve"){t.set(Y.x-.14*_t,1.27,Y.z-.62*_t),ns=(1-Math.cos(ye*3.55))*.5,!re(_t)&&(Et-=n)<=0&&ap();return}if(Q){let e=Q;e.t+=n;let i=et(e.t/e.d,0,1);if(Et=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,me.rotation.z+=n*9,me.rotation.x+=n*7*_t,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,fn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),or("pass")),i>=1&&Gy()}}function Ps(n){Be&&n||(Qe=n,nn=null,j("approach","\u64CD\u4F5C\u3000"+Ca[We]),P("servePractice").hidden=Wt,j("servePractice",As()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),P("swap").textContent=(Fn?"4":Gn?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",P("modal").hidden=!n,P("resume").hidden=ui,P("heading").textContent=ui?(rn[0]>rn[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+rn.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",Ye={},Ci())}P("servePractice").onclick=()=>{Ra=!1,ir=!ir,_e=ir,bi=0,j("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),P("duo").hidden=_e,P("reset").click()};P("practice").onclick=()=>{Ra=!1,ir=!1,_e=!_e,bi=0,j("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),P("duo").hidden=_e,j("mode",_e?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),P("reset").click()};P("duo").onclick=()=>{Wt=!Wt,document.body.classList.toggle("touchUI",fi()),P("form").hidden=Wt,P("practice").hidden=Wt,document.body.classList.toggle("duo",Wt),j("mode",Wt?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),j("duo",Wt?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),j("guide",Wt?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),P("reset").click()};P("difficulty").onclick=()=>{hi=(hi+1)%3,j("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][hi])};P("speed").onclick=()=>{fa=!fa,j("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(fa?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};P("sound").onclick=()=>{so=!so,j("sound","\u52B9\u679C\u97F3\u3000"+(so?"ON":"OFF")),so&&(Eu(),or("pass"))};P("resume").onclick=()=>Ps(!1);P("pause").onclick=()=>Ps(!0);P("assist").onclick=()=>{Mi=(Mi+1)%3,xa=Mi===2,Y?.run&&Y.run.time<-.4&&re(Y.s)&&(Y.run=null),j("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][Mi])};function cp(){[Fn,Gn]=[!Fn&&!Gn,Fn],P("reset").click(),ti()}P("size").onclick=()=>{U==="serve"&&rn[0]+rn[1]===0||_e?cp():Ps(!0)};P("swap").onclick=cp;P("reset").onclick=()=>{Au(),rn=[0,0],P("a").textContent=P("b").textContent="0",Je=1,ui=!1,fn(""),cr(),_e&&!As()&&(U="feed",bi=0,Ti=1.32,fn(Nn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),Ps(!1)};P("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){fn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}Se=!Se,xo(),fn(Se?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function hp(n){if(gt||Qe||Wt||_t!==ee||jt||!["serve","hit"].includes(U))return;let t=new Qo;t.setFromCamera(new Ot(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ue);let e=t.ray.intersectPlane(new si(te(0,1,0),0),te());e&&e.z*ee<0&&e.z*ee>=-11.4&&Math.abs(e.x)<6.1&&(Hc=0,vi=0,Gt={x:et(e.x,-5.48,5.48),z:ee*et(e.z*ee,-10.8,-.63)})}P("court").onpointerdown=n=>{P("court").setPointerCapture(n.pointerId),hp(n)};P("court").onpointermove=n=>{P("court").hasPointerCapture(n.pointerId)&&hp(n)};var ro=null,Ru=null;function Ci(){ro=null,ao={x:0,z:0},Ru=null;let n=P("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),P("knob").style.transform=""}function Gd(n){if(ro!==n.pointerId)return;U==="serve"&&!fi()&&(Gt=null);let t=Ru,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=fi()?t.width*.067:0,o=t.width*.31,a=s<=r?0:Math.min(1,(s-r)/(o-r))/s;ao={x:e*a,z:i*a},P("knob").style.transform="translate("+ao.x*61+"%,"+ao.z*61+"%)"}for(let n of[P("stick"),P("padZone")])n.onpointerdown=t=>{if(ro!==null||Qe||je||gt)return;t.preventDefault(),ro=t.pointerId,n.setPointerCapture(ro);let e=P("stick"),i=e.getBoundingClientRect();if(n===P("padZone")){let s=et(t.clientX,i.width*.54,innerWidth*.27),r=et(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),Ru=e.getBoundingClientRect(),Gd(t)},n.onpointermove=Gd,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===ro&&Ci()};for(let n of["action","alt"])P(n).onpointerdown=t=>{t.preventDefault(),po(n==="alt")};function Wy(){let n=Y.n===1?[0,2]:Y.n===0?[1,2]:[0,1];return ee<0&&n.reverse(),n.map(t=>Qn(on(ee,t)).name.split(" ")[0])}function du(n,t){Qe||gt||je||!fi()||P(n).hidden||(n==="serveLane"&&U==="serve"&&_t===ee?(Hc=t,Gt={x:(t-2)*3.06,z:-7.13*ee}):n==="passLane"&&U==="set"&&_t===ee&&!jt?Kn=t:U==="hit"&&Sa(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=P(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!fi()||Qe||je||gt||nn||(s.preventDefault(),du(n,i+1),nn={id:s.pointerId,phase:U,owner:_t,flight:Q,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!nn||nn.id!==s.pointerId)return;if(nn.phase!==U||nn.owner!==_t||nn.flight!==Q||Qe||gt||je){nn=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;nn.index!==o&&(du(n,o),nn.index=o)}(r===P("action")||r===P("alt"))&&(nn=null,po(r===P("alt")))},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{nn?.id===s.pointerId&&(nn=null)},e.addEventListener("click",s=>{fi()&&(s.stopImmediatePropagation(),s.detail===0&&du(n,i+1))},!0)})}var Wd=null;function Xy(n,t,e,i){let s=fi(),r=s&&!gt&&!je;if(Wd!==s){Wd=s;for(let o of["aimLane","wallLane"])for(let a of P(o).children)a.textContent=s?a.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):a.dataset.label}if(P("padZone").hidden=!r||!Oc,P("serveLane").hidden=!r||!n,P("passLane").hidden=!r||!t||U!=="set"||!!jt,!!r){if(n){rr("serveLane",Hc-1);let o=Se?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(P("serveLane").children).forEach((a,l)=>{a.textContent!==o[l]&&(a.textContent=o[l])}),Gt||j("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),j("sub","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B")}else if(t&&U==="set"&&!jt){let o=Wy();Array.from(P("passLane").children).forEach((a,l)=>{a.textContent!==o[l]&&(a.textContent=o[l])}),rr("passLane",Kn-1),Kn&&j("title",o[Kn-1]+"\u306B\u30C8\u30B9"),j("sub",Et<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Kn?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?Ge?.choice?!Re&&Et<.55&&j("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):j("sub",Re?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!jt?Gt||j("sub",Y.run?.automatic||!Ai(Y)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":Se?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":ee===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&U==="dig"&&!jt&&j("sub",Et<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");P("action").classList.toggle("now",!!(n?ns>.79&&ns<.9:t&&!jt&&!Re&&Et<=.29&&Et>.053)),U==="feed"&&j("sub",Nn()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}}onkeydown=n=>{if(!je){if(Be&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&P("quit").click();return}if(!gt&&!Qe&&U==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),Wt?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){Sa(t+1,1);return}if(e>=0){Sa(e+1,Wt?-1:1);return}n.code==="KeyR"&&(vi=0)}if(gt){n.preventDefault(),n.code==="Escape"&&Pu(!1),n.code==="Space"&&!n.repeat&&P("run").click(),n.code==="ArrowLeft"&&zc(-1),n.code==="ArrowRight"&&zc(1);return}if(!n.repeat){if((n.code==="KeyR"||U==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(Gt=null),n.code==="Enter"&&Wt&&!Qe&&n.preventDefault(),Ye[n.code]=!0,n.code==="Escape"&&!ui&&Ps(!Qe),n.code==="KeyC"&&P("camera").click(),Wt&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),po(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),po(n.code!=="Space"))}}};onkeyup=n=>Ye[n.code]=!1;onblur=()=>{if(nn=null,Ci(),!je){if(gt){Ia(!0);return}(U!=="serve"||_t<0)&&Ps(!0),Ye={},Ci()}};oncontextmenu=n=>n.preventDefault();var Ts=1,Ac=0,Cc=0,Xd=0,Rc=0;function up(){return Math.min(1.45,devicePixelRatio,Math.sqrt(23e5/(innerWidth*innerHeight)))}function qy(n,t){if(!fi()||document.hidden||je||gt||Qe||n<=0||t-Xd<1100||(Ac+=Math.min(100,n),Cc++,Cc<22||Ac<850))return;let e=Ac/Cc,i=Ts;Rc=e<19?Rc+1:0,e>27?Ts=Math.max(.66,Ts-.17):Rc>=3&&(Ts=Math.min(1,Ts+.17),Rc=0),i!==Ts&&(co.setPixelRatio(up()*Ts),Xd=t),Cc=Ac=0}function xo(){document.body.classList.toggle("touchUI",fi());let n=innerWidth,t=innerHeight,e=n/t;co.setPixelRatio(up()*Ts),co.setSize(n,t,!1),_u.width=n,_u.height=t,!W_(e)&&(ue.aspect=e,ue.position.set(0,Se?13.8:8.7,Se?17.8:16.9),ue.lookAt(0,.8,Se?2.95:3.65),ue.fov=Math.max(Se?44:46,Math.atan((Se?.392:.461)/e)*360/an),ue.updateProjectionMatrix(),ue.updateMatrixWorld())}var Oc=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==Oc&&(nn=null,Ci(),Oc=n,Se=gt||Be?!1:!n,bu=!n),xo(),Qe&&ti()};xo();var j=(n,t)=>{P(n).textContent!==t&&(P(n).textContent=t)};function ti(){if(!gt&&!Be){let h=fo()+" vs "+fo();j("size",h),j("mode",As()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+h:Nn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+h:_e?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+h:(Wt?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let h of jn)h.r.visible&&(Ay(h),oy(h),ry(h));let n=me.position;if(Ry.position.set(n.x,.024,n.z),!gt&&!Se&&n.y>3.3){let h=et((n.y-3.3)*.022,0,.044);ue.projectionMatrix.elements[9]=.121+h*2,Pn.offset.y=h}else Se||(ue.projectionMatrix.elements[9]=.121,Pn.offset.y=0);if(!Se){let h=ue.projectionMatrix.elements,g=ue.position.length(),x=innerWidth/innerHeight,m=Ut(.54,1.155,Ze),p=gt&&Ke<4?$y(x):null,v=p?p.zoom:gt?x<1.1?Lt(1.37,1.54,m):Lt(1.48,1.82,m):1,T=p?p.sx:gt?v*et(1.785/x,.84,3.78):1;if(h[0]=g/9.55*T,h[5]=g/5.35*v,gt){let M=Ut(.37,1.22,Ze),A=x>1.1?-.169:Lt(-.342,-.141,M),w=x>1.1?Lt(-.052,-.144,m):Lt(-.065,-.111,m);p&&(A=p.mid,w=p.shift),h[8]=T*A,h[9]=v*(.121+w),Pn.repeat.set(1/T,1/v),Pn.offset.set((1-1/T+A)/2,(1-1/v+w)/2)}else h[8]=0,Pn.repeat.set(1,1),Pn.offset.x=0}if(!Se&&!gt&&fi()&&Oc){let h=ue.projectionMatrix.elements,g=et(.9+(innerHeight-390)*43e-5,.86,1);h[5]*=g,h[9]=(1+h[9])*g-1,Pn.repeat.y=1/g,Pn.offset.y=1-(1-Pn.offset.y)/g}Se||ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),Be&&(Un=_t===ee?Y:U==="hit"?qt:on(ee,1),j("mode",ee===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t=te(Un.x,2.05+Un.jump-(U==="hit"?.35:0),Un.z+(U==="hit"?.22:0)).project(ue);U==="hit"&&!Se&&(t.x-=.012),t.x=et(t.x,-.934,.94),P("marker").style.left=(t.x+1)*50+"%",P("marker").style.top=(1-t.y)*50+"%",aa.position.set(Un.x,.03,Un.z),kd.position.copy(aa.position),hu.position.copy(aa.position),hu.position.y=.035;let e=U==="dig"&&(Q.kind==="cover"||Q.help),i=Ic(_t)&&U==="serve",s=!e&&(Ic(_t)&&["dig","set","hit"].includes(U)||U==="hit"),r=Ic(_t)&&U==="hit",o=U==="hit"&&_t!==ee&&!Wt,a=_t<0?Y:U==="hit"?qt:on(-1,1),l=te(a.x,2.16+a.jump,a.z).project(ue);P("opp").hidden=!Wt,P("opp").style.left=(l.x+1)*50+"%",P("opp").style.top=(1-l.y)*50+"%",zd.visible=Wt,zd.position.set(a.x,.03,a.z),Wt&&U==="hit"?j("p2hint",_t===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):j("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),li.visible=i||r;let c=jt?.aim??ba();if(li.position.set(c.x,.032,c.z),eo.visible=li.visible,eo.position.copy(li.position),eo.scale.setScalar(1+Math.sin(ye*8)*.22),Tc.visible=wc.visible=s,s){let h=Fc(o?qt:Y);Tc.position.set(h.x,.032,h.z),wc.position.copy(Tc.position),wc.scale.setScalar(.75+Et*1.53)}let u=r&&jt?.soft;bc.visible=uu.visible=r&&!jt&&(!Gt||Math.abs(Gt.z)>4.55);let f=ba(!0);bc.position.set(f.x,.052,f.z),uu.position.copy(bc.position),r&&Gt&&!jt?li.material.color.setHex(Math.abs(Gt.z)<=4.55?5505021:16772442):li.material.color.setHex(16776430);let d=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",Gt?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&U==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&U==="set"?["\u30C8\u30B9","\u901F\u653B",Se?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",U==="point"?rn.join("\u3000\u2013\u3000"):U==="throw"?"\u30B5\u30FC\u30D6":_t<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(eo.material.color.setHex(r&&(Gt&&Math.abs(Gt.z)<=4.55||jt?.soft)?1306623:16769844),aa.material.color.setHex(s&&Et<=.44?7339909:65522),j("title",(Wt&&(i||s)?_t===1?"1P\u3000":"2P\u3000":"")+(jt||!Wt&&Re&&o?u?"\u30D5\u30A7\u30A4\u30F3\u30C8":jt?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":d[2])),U==="feed"&&j("title",Ca[We]+"\u3092\u8A66\u3059"),As()&&U==="point")j("title",Gt?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),j("sub","");else if(_e&&U==="point"){let h=P("flash").textContent;j("title",Je===1?h.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":h.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":h.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(_e&&r&&!jt&&!Gt&&j("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&Gt&&!jt&&Math.abs(Gt.z)<=4.55&&j("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),j("actT",d[0]),j("altT",d[1]),j("sub",i?Wt?_t===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?jt||!Wt&&Re?"":Et<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!gt&&U==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(h=>P("flash").textContent.includes(h))&&(li.visible=!0,li.position.set(me.position.x,.032,me.position.z),li.material.color.setHex(P("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!gt){let h=Ta(c.x,c.z),g=h>1e-5,x=Math.abs(c.z)<(i?5.38:3.59),m=g?16726856:x?16750638:h>-.36?16768597:8454134;li.material.color.setHex(m),eo.material.color.setHex(m),li.scale.setScalar(g?1.19:1),jt||(g?j("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*h)+" cm"):x?j("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):h>-.36?j("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*h))+" cm"):i&&j("title",Gt?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&j("sub",Wt?_t===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!gt&&Mi!==2){let h=o?qt:Y,g=Fc(h),x=Tn(h,g.x,g.z),m=r&&Et<=.41;!jt&&!(o&&Re)&&(m?(!Gt&&Ta(c.x,c.z)<-.36&&Math.abs(c.z)>3.59&&j("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),j("sub",Et<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):x>.55?(j("title",(Wt?_t===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":U==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+x.toFixed(1)+" m"),j("sub",Et<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):(j("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":U==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),j("sub",Et<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":U==="set"?Se?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}As()&&U==="serve"&&j("sub",Gt?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),U==="serveTest"&&j("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&(j("title",_t===ee?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),j("actT","\u30AB\u30D0\u30FC"),j("sub",_t===ee?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),j("altT","\u2014")),P("sweet").style.right=(i?10:11.9/xe)+"%",P("sweet").style.width=(i?11:8.8/xe)+"%",P("bar").hidden=!(i||s),P("tick").style.left=100*(i?ns:1-Et/xe)+"%",P("good").style.width=i?"32%":Math.min(100,44/xe)+"%",P("action").style.opacity=P("alt").style.opacity=i||s?"1":".45",P("action").style.background=s&&Et<.44?"#087c56":"";for(let h of[aa,hu,kd])h.visible=!gt;if(gt)for(let h of[li,eo,Tc,wc,bc,uu])h.visible=!1;By(i,r),Xy(i,s,r,o),co.render(Hn,ue),hy()}var pu;function Yy(){let n=jn.map(r=>({...r})),t=me.position.clone(),e=me.rotation.clone(),i={wall:Ge,highlight:Uc,until:uo,course:vi,clock:ye,training:_e,feed:bi,assist:xa,phase:U,owner:_t,selected:Un,actor:Y,server:Je,scores:rn,rem:Et,dur:xe,move:_a,flight:Q,wait:Ti,flashTime:ya,queue:jt,combo:Es,blockX:Ve,stop:ui,serveMeter:ns,tip:Lc,impact:lr,quality:kn,teamHit:ho,second:be,aimed:Gt,cpuSoft:ar,reason:oo,memory:Is,guard:qt,defense:Re,burst:zn,freeze:ts},s=P("flash").textContent;return()=>{({wall:Ge,highlight:Uc,until:uo,course:vi,clock:ye,training:_e,feed:bi,assist:xa,phase:U,owner:_t,selected:Un,actor:Y,server:Je,scores:rn,rem:Et,dur:xe,move:_a,flight:Q,wait:Ti,flashTime:ya,queue:jt,combo:Es,blockX:Ve,stop:ui,serveMeter:ns,tip:Lc,impact:lr,quality:kn,teamHit:ho,second:be,aimed:Gt,cpuSoft:ar,reason:oo,memory:Is,guard:qt,defense:Re,burst:zn,freeze:ts}=i),jn.forEach((r,o)=>Object.assign(r,n[o])),me.position.copy(t),me.rotation.copy(e),P("a").textContent=rn[0],P("b").textContent=rn[1],P("s1").textContent=Je===1?"\u25CF":"",P("s2").textContent=Je===-1?"\u25CF":"",P("flash").textContent=s,Ye={},Ci()}}var Ze=0,no=.42,wa=!0,Bc=!1,bu=!1,sr=1.91,Ke=0;var Zy=[.14,1.59,2.88,1.24,.3,.3],Jy=[1.55,1.39,1.57,4.87,1.91,1.91];function Iu(){if(ye=0,jn.forEach((n,t)=>{n.step=t*.81,n.col=void 0}),Au(),Je=_t=1,bi=0,_e=Ke>=4,ui=Qe=!1,rn=[0,0],Ye={},Ci(),fn(""),Bc=Ke===5,Ze=-Zy[Ke],sr=Jy[Ke],P("seek").max=Math.round(sr*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===Ke)),Ke>=4)vu(),Gt=Bc?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{cr();let n=Nc(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Vn(n,"",2),Y=on(-1,0),me.position.set(-2.6,3.08,-1.29),op(1,2,5.3,1.02,.71,"spike")}ts=0}function Rs(n){for(n<Ze-1e-5&&Iu();Ze<n-1e-6;){!jt&&Et<.17&&_t===1&&(U==="hit"&&Ke<4&&(Gt={x:Ve+(Ve-Q.to.x)*6.2/Math.abs(Q.to.z),z:-6.2}),["hit","dig","set"].includes(U)&&po(Bc));let i=Math.min(.006,n-Ze);go(i),Ze+=i}ts=0,P("seek").value=Math.round(Ze*1e3);let t=ye,e=Ke===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":Ke===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":Ke===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":Ke===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":U==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":U==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":Ze<.49?"\u52A9\u8D70":Ze<.741?"\u8E0F\u307F\u5207\u308A":Ze<1.064?"\u7A7A\u4E2D\u59FF\u52E2":Ze<1.212?Bc?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":Ze<1.53?"\u632F\u308A\u629C\u304D":Ze<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";j("motionName",e),j("elapsed",Ze.toFixed(2)+"s")}function fp(n){Ke=n,Iu(),Rs(0),Ia(!1),ti()}function $y(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[Ke],i=e*et(1.785/n,Ke===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][Ke],r=[-.143,.062,-.092,-.036][Ke];return Ke===3&&t&&(s=Lt(-.346,-.223,Ut(1.91,3.41,ye))),{zoom:e,sx:i,mid:et(s,1/i-1,1-1/i),shift:r}}function Ky(n){let t=et(innerWidth/1070,.64,1.3);n.save();for(let e of un(1)){let i=U==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":U==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":U==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":U==="dig"&&e===Y?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=tr(te(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),U==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function Pu(n){n!==gt&&(nn=null,Ci(),n?(pu=Yy(),bu=Se,Se=!1,xa=!0,j("closeFilm",_e?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):Se=innerWidth/innerHeight<=1.1||bu,gt=n,document.body.classList.toggle("film",gt),P("filmBar").hidden=!gt,P("filmTop").hidden=!gt,n?(wa=!0,P("run").textContent="\u505C\u6B62",Iu(),Rs(0)):(pu(),pu=null,sp()),xo(),ti())}function Ia(n){wa=!n,P("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}P("form").onclick=()=>Pu(!0);P("closeFilm").onclick=()=>Pu(!1);P("run").onclick=()=>{Ia(wa),wa&&Ze>=sr-1e-4&&Rs(0)};P("seek").oninput=()=>{Ia(!0),Rs(Number(P("seek").value)*.001),ti()};P("rate").onclick=()=>{no=no===.42?1:no===1?.2:.42,j("rate",no===.42?"\u30B9\u30ED\u30FC":no===1?"\u7B49\u901F":"\u4F4E\u901F")};function zc(n){Ia(!0),Rs(et(Ze+n/60,0,sr)),ti()}P("backFrame").onclick=()=>zc(-1);P("nextFrame").onclick=()=>zc(1);P("shot").onclick=()=>fp((Ke+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>fp(t));function Qy(n){if(!wa)return;let t=Ze+n*no;t>=sr?(Rs(sr),Ze=t,Ze>sr+.2&&Rs(0)):Rs(t),ti()}var Oi=0,$e=2,Dn=0,dp=null;function qd(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function rr(n,t){let e=P(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}function Ls(){js[3]=Gn?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=fo(),t=wn[Oi],e=io[Dn],i=t.indexOf(Dn);rr("format",Fn?0:Gn?1:2),rr("myTeam",Oi),rr("moveTypes",We),j("explain",ey[We]),es&&Nu(),P("myTeam").lastElementChild.textContent=Wt?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU",P("cards").innerHTML=io.map((s,r)=>{let o=t.indexOf(r),a=o>=0&&o<n;return'<button class="card4" data-id="'+r+'" aria-pressed="'+(r===Dn)+'" aria-label="'+s.name+" "+s.role+'">'+qd(r)+'<i class="'+(a?"pick":"")+'">'+(a?js[o]:s.role)+"</i><b>"+s.name+"</b></button>"}).join(""),P("positions").className=Fn?"":"six",P("positions").innerHTML=t.slice(0,n).map((s,r)=>'<button data-slot="'+r+'" aria-pressed="'+(r===$e)+'">'+qd(s)+"<span><small>"+js[r]+"</small>"+io[s].name.split(" ")[0]+"</span></button>").join(""),P("hero").firstElementChild.style.setProperty("--spot",Dn%5*25+"% "+Math.floor(Dn/5)*100/3+"%"),P("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",P("heroInk").lastElementChild.textContent=e.name,P("meter").innerHTML=e.v.map((s,r)=>'<span style="--rank:'+s+"%;--hue:"+(s>=90?"#ffdd67":"#66e8ff")+'">'+K_[r]+"<b>"+s+"</b><i></i></span>").join(""),P("note").innerHTML="<b>"+ma[Dn][0]+"</b>\u3000"+ma[Dn][1],P("sign").disabled=$e===i,j("sign",$e===i?js[$e]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?js[i]+" \u3068 "+js[$e]+" \u3092\u5165\u308C\u66FF\u3048":js[$e]+"\u306E"+io[t[$e]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3"),pp()}function pp(){if(!je)return;let n=P("cards").firstElementChild;if(!n)return;let t=n.getBoundingClientRect(),e=Math.min(0,(t.height-t.width)*.43);P("cards").style.setProperty("--offset",e+"px"),t.height>t.width+1?P("cards").style.setProperty("--tileWidth",t.height+1+"px"):P("cards").style.setProperty("--tileWidth","100%");let i=P("hero").getBoundingClientRect(),s=P("hero").firstElementChild;s.style.width=Math.max(i.width,i.height)+"px",s.style.left=Math.min(0,(i.width-i.height)/2)+"px",s.style.top=Math.min(0,(i.height-i.width)*.38)+"px"}function Lu(n){dp=JSON.stringify([wn,Fn,We,Gn]),je=!0,Ye={},Ci(),Oi=0,$e=2,Dn=wn[0][$e],P("draft").hidden=!1,P("exitDraft").hidden=!n,P("home").hidden=n,Ls()}P("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(dp);wn[0]=n[0],wn[1]=n[1],Fn=t,Gn=i,We=e,je=!1,P("draft").hidden=!0,ui||Ps(!1)};P("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(Dn=Number(t.dataset.id),Ls())};P("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&($e=Number(t.dataset.slot),Dn=wn[Oi][$e],Ls())};P("sign").onclick=()=>{let n=wn[Oi],t=n.indexOf(Dn);t>=0&&(n[t]=n[$e]),n[$e]=Dn,Ls()};var ur=(n,t)=>Array.from(P(n).children).forEach((e,i)=>e.onclick=()=>t(i));ur("format",n=>{Fn=n===0,Gn=n===1,$e>=fo()&&($e=2,Dn=wn[Oi][$e]),Ls()});ur("myTeam",n=>{Oi=n,Dn=wn[n][$e],Ls()});ur("moveTypes",n=>{We=n,Ls()});ur("aimLane",n=>Sa(n+1));ur("variants",n=>{n===3?wu*=-1:n===4?lo=!lo:We=n,P("reset").click(),Ti=.46,fn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?lo?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":Ca[n],.55)});function Du(n){je=!1,P("draft").hidden=!0,_e=!!n,Ra=n==="block",lo=!1,ir=!1,wu=Oi===0&&$e===0?-1:1,bi=0,n&&Wt&&(Wt=!1,document.body.classList.remove("duo"),P("form").hidden=!1,P("practice").hidden=!1,j("duo","2\u4EBA\u5BFE\u6226")),P("duo").hidden=_e,j("practice",_e?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),j("approach","\u64CD\u4F5C\u3000"+Ca[We]),P("reset").click(),go(0),ti()}P("editTeam").onclick=()=>Lu(!0);P("approach").onclick=()=>{We=(We+1)%3,j("approach","\u64CD\u4F5C\u3000"+Ca[We]),Y?.run&&Y.run.time<-.42&&re(Y.s)&&(Y.run=null)};P("kickoff").onclick=()=>jy();P("trial").onclick=()=>Du(!0);P("blockTrial").onclick=()=>Du("block");ur("lessons",n=>{Dc=n,P("reset").click(),Ti=.48,fn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});ur("wallLane",n=>Sa(n+1,1));var ca={full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Yd=wn.map(n=>n.slice()),Uu=n=>{Fi?.readyState===1&&Fi.send(JSON.stringify(n))};function mp(n,t=!1){j("notice",n),P("notice").classList.toggle("warn",t)}function ws(n=""){Se=innerWidth/innerHeight<=1.1;let t=Fi;Fi=null,t&&t.close(),clearTimeout(yu),clearInterval(Pc),se=null,Be=!1,es="",ee=1,hr=0,nr=!1,je=!0,Qe=ui=Wt=_e=ir=Ra=gt=!1,Ye={},Ci(),nn=null,P("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),P("modal").hidden=P("draft").hidden=P("curtain").hidden=P("roomNum").hidden=P("status").hidden=P("quit").hidden=!0,P("lobby").hidden=!1,P("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])P(e).disabled=!1;P("practice").hidden=P("form").hidden=!1,P("duo").hidden=!0,xo(),j("practice","\u653B\u6483\u7DF4\u7FD2"),j("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),j("marker","1P"),wn[0]=Yd[0].slice(),wn[1]=Yd[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),mp(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}function gp(n){if(Fi)return;let t;try{t=new WebSocket((location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n)}catch{return ws("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}Fi=t,mp("\u63A5\u7D9A\u4E2D\u2026");for(let e of["cpuGame","make","join"])P(e).disabled=!0;yu=setTimeout(()=>{Fi===t&&!es&&ws(ca.lost)},12e3),t.onclose=()=>{t===Fi&&ws(ca.lost)},t.onerror=()=>{t===Fi&&ws("\u63A5\u7D9A\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")},t.onmessage=e=>{if(t!==Fi)return;let i=JSON.parse(e.data);if(Array.isArray(i)){if(!se||se.finished)return;let s=i[0];if(s<se.tick||s>se.tick+15)return;se.remote.set(s,i),se.last=performance.now();return}if(i.type==="error")return ws(ca[i.why]||ca.lost);i.type==="hello"&&(clearTimeout(yu),ee=i.slot?-1:1,es=i.num,document.body.classList.add("net"),P("lobby").hidden=!0,P("roomNum").hidden=P("status").hidden=!1,j("roomNum","ROOM\u3000"+es),j("home","\u9000\u51FA"),j("kickoff","\u6E96\u5099\u5B8C\u4E86"),xp()),i.type==="lobby"&&(da=i.ready,je&&Nu()),i.type==="start"&&tv(i.teams),i.type==="finished"&&(da=[!1,!1],se&&(se.ended=!0,P("again").hidden=!1))}}function xp(){Be=!1,se=null,ui=Qe=!1,nr=!1,_e=!1,P("curtain").hidden=P("quit").hidden=!0,We=0,Fn=!1,Gn=!0,Lu(!1),Oi=ee===1?0:1,$e=2,Dn=wn[Oi][$e],Ls(),Nu()}function Nu(){let n=ee===1?0:1;nr=!!da[n],P("draft").classList.toggle("locked",nr),j("kickoff",nr?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),j("status",da.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":da[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),j("explain",ee===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function jy(){if(!es)return Du(!1);let n=wn[ee===1?0:1].slice(0,4);new Set(n).size===4&&Uu({type:"ready",team:nr?null:n})}function Fu(n,t,e=!1,i=!1){P("curtain").hidden=!1,P("curtain").classList.toggle("count",e),j("flag",n),j("countdown",t),P("again").hidden=!se?.ended,P("cancelQuit").hidden=!i}function tv(n){je=!1,Be=!0,nr=!1,P("draft").hidden=!0,P("draft").classList.remove("locked"),P("quit").hidden=!1;for(let t=0;t<2;t++)wn[t]=[...n[t],...io.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(ee===1?0:1))),j("marker","\u81EA\u5206"),hr=0,ye=0,hi=1,Mi=1,We=0,xa=!1,fa=!0,_e=Wt=!1,Gn=!0,Fn=!1,Se=!1,se={remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},P("reset").click(),xo(),go(0),ti(),Fu(ee===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(Pc),Pc=setInterval(Jd,10),Jd()}function ev(){if(!se||se.finished)return;se.finished=!0,Qe=ui=!0,clearInterval(Pc),Ci();let n=rn[0]>rn[1]?1:-1;Fu(n===ee?"\u52DD\u5229":"\u6557\u5317",rn.join("\u3000\u2212\u3000")),Uu({type:"end"})}function nv(n){if(!se||se.finished||se.tick<60||se.action||!P("curtain").hidden||_t!==ee&&U!=="hit"||!["serve","hit","set","dig"].includes(U))return;if(U!=="serve"&&Et>.71){fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let t=_t===ee?ba(n,ee):null;se.action={a:n?2:1,stage:hr,x:Math.round((t?.x||0)*100),z:Math.round((t?.z||0)*100),pick:Kn}}function iv(){let n=se.action;se.action=null;let t=Cs(ee),e=se.wall;return se.wall=0,[se.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??hr,0,0]}function Zd(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(se.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===hr&&(s[4]&&U==="hit"&&_t!==r&&Cu(s[4],r),s[3])){let o=Gt,a=Kn;Gt=s[6]?{x:s[5]/100,z:s[6]/100}:null,Kn=s[7],po(s[3]===2,r),Gt=o,Kn=a}}se.remaining=5}function Jd(){let n=se;if(!n||n.finished)return;let t=performance.now();if(t-n.last>13e3)return ws(ca.lost);if(t-n.last>1900&&n.tick>=60&&P("curtain").hidden&&j("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=iv();n.local.set(e[0],e),Uu(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),ga=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i),n.remote.delete(i),n.tick<60){j("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(P("curtain").hidden=!0,j("flash","")),ee===1?Zd(s,r):Zd(r,s)}go(.0076),n.remaining--,n.nextPart+=10}}finally{ga=!1}}P("cpuGame").onclick=()=>{P("lobby").hidden=!0,Fn=!1,Gn=!0,j("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),Lu(!1)};P("make").onclick=()=>gp("create");P("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};P("joinForm").onsubmit=n=>{n.preventDefault();let t=P("pin").value;/^[1-9]\d{5}$/.test(t)&&gp(t)};P("home").onclick=P("homeCpu").onclick=P("leaveNow").onclick=()=>ws();P("quit").onclick=()=>{!se?.finished&&se.tick>=60&&Fu("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};P("cancelQuit").onclick=()=>P("curtain").hidden=!0;P("again").onclick=()=>{se?.ended&&xp()};P("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(es),j("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>j("roomNum","ROOM\u3000"+es),1050)}catch{j("roomNum",es)}};window.addEventListener("resize",pp);ws();cr();go(0);ue.updateMatrixWorld();ti();var mu=performance.now();function ha(n){qy(n-mu,n);let t=Math.max(0,Math.min(.09,(n-mu)*.001));if(mu=n,Be){se.finished||ti(),requestAnimationFrame(ha);return}if(je){requestAnimationFrame(ha);return}if(gt){Qy(t),requestAnimationFrame(ha);return}if(!Qe){if(ts>0){let e=Math.min(ts,t);t-=e,ts-=e}for(t*=(fa?.76:1)*(_e?.85:1)*(U==="hit"&&re(_t)&&Et<.54?.71:1);t>0&&!Qe;){let e=Math.min(.01,t);go(e),t-=e}ti()}requestAnimationFrame(ha)}requestAnimationFrame(ha);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

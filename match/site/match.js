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
(()=>{var Kf=0,au=1,Qf=2;var _a=1,jf=2,qi=3,ls=0,Cn=1,vi=2,hs=0,$s=1,lu=2,cu=3,hu=4,td=5,Es=100,ed=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,Nl=204,Fl=205,cd=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,ic=0,sc=1,rc=2,Ks=3,oc=4,ac=5,lc=6,cc=7,hc=0,_d=1,yd=2,us=0,vd=1,Md=2,bd=3,Sd=4,Td=5,wd=6,Ed=7;var uu=300,ir=301,sr=302,uc=303,fc=304,ya=306,Zr=1e3,Wi=1001,Jr=1002,yi=1003,Ad=1004;var va=1005;var Ii=1006,lo=1007;var Ls=1008;var Li=1009,fu=1010,du=1011,co=1012,dc=1013,Ds=1014,Yi=1015,ho=1016,pc=1017,mc=1018,uo=1020,pu=35902,mu=35899,gu=1021,xu=1022,Mi=1023,$r=1026,fo=1027,_u=1028,gc=1029,yu=1030,xc=1031;var _c=1033,Ma=33776,ba=33777,Sa=33778,Ta=33779,yc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,Tc=37492,wc=37496,Ec=37808,Ac=37809,Cc=37810,Rc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Uc=37816,Nc=37817,Fc=37818,Oc=37819,Bc=37820,zc=37821,kc=36492,Vc=36494,Hc=36495,Gc=36283,Wc=36284,Xc=36285,qc=36286;var Xo=2300,Ol=2301,Dl=2302,jh=2400,tu=2401,eu=2402;var Cd=3200,Rd=3201;var Yc=0,Id=1,fs="",Un="srgb",Qs="srgb-linear",qo="linear",Ee="srgb";var Js=7680;var nu=519,Pd=512,Ld=513,Dd=514,vu=515,Ud=516,Nd=517,Fd=518,Od=519,Bl=35044;var Mu="300 es",Ri=2e3,Yo=2001;var cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ch=Math.PI/180,zl=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function mm(n,t){return(n%t+t)%t}function Rh(n,t,e){return(1-e)*n+e*t}function Gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==h||u!==g){let m=1-a,d=l*p+c*h+u*g+f*x,_=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let C=Math.sqrt(T),w=Math.atan2(C,d*_);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let M=a*_;if(l=l*m+p*M,c=c*m+h*M,u=u*m+g*M,f=f*m+x*M,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*h-c*p,t[e+1]=l*g+u*p+c*f-a*h,t[e+2]=c*g+u*h+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),p=l(i/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=i+a+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new z,Cf=new Je,ie=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],h=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],T=s[4],M=s[7],C=s[2],w=s[5],E=s[8];return r[0]=o*x+a*_+l*C,r[3]=o*m+a*T+l*w,r[6]=o*d+a*M+l*E,r[1]=c*x+u*_+f*C,r[4]=c*m+u*T+f*w,r[7]=c*d+u*M+f*E,r[2]=p*x+h*_+g*C,r[5]=p*m+h*T+g*w,r[8]=p*d+h*M+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*r,h=c*r-o*l,g=e*f+i*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new ie;function bu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=Kr("canvas");return n.style.display="block",n}var Rf={};function Qr(n){n in Rf||(Rf[n]=!0,console.warn(n))}function zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var If=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let n={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qs]:{primaries:t,whitePoint:i,transfer:qo,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var ge=gm();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ir===void 0&&(Ir=Kr("canvas")),Ir.width=t.width,Ir.height=t.height;let s=Ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lh(s[o].image)):r.push(Lh(s[o]))}else r=Lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _m=0,Dh=new z,zn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Ii,o=Ls,a=Mi,l=Li,c=n.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ws(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=uu;zn.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(h+1)/2,C=(d+1)/2,w=(u+p)/4,E=(f+x)/4,L=(g+m)/4;return T>M&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=E/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=L/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(p-u)/_,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new zn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fl.copy(i.boundingBox)),fl.applyMatrix4(t.matrixWorld),this.union(fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),dl.subVectors(this.max,Bo),Pr.subVectors(t.a,Bo),Lr.subVectors(t.b,Bo),Dr.subVectors(t.c,Bo),ys.subVectors(Lr,Pr),vs.subVectors(Dr,Lr),Xs.subVectors(Pr,Dr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Xs.z,Xs.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Xs.z,0,-Xs.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Xs.y,Xs.x,0];return!Uh(e,Pr,Lr,Dr,dl)||(e=[1,0,0,0,1,0,0,0,1],!Uh(e,Pr,Lr,Dr,dl))?!1:(pl.crossVectors(ys,vs),e=[pl.x,pl.y,pl.z],Uh(e,Pr,Lr,Dr,dl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new z,new z,new z,new z,new z,new z,new z,new z],Ei=new z,fl=new As,Pr=new z,Lr=new z,Dr=new z,ys=new z,vs=new z,Xs=new z,Bo=new z,dl=new z,pl=new z,qs=new z;function Uh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),u=i.dot(qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ym=new As,zo=new z,Nh=new z,to=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ym.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Nh)),this.expandByPoint(zo.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},es=new z,Fh=new z,ml=new z,Ms=new z,Oh=new z,gl=new z,Bh=new z,Jo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fh.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=Ms.dot(this.direction),l=-Ms.dot(ml),c=Ms.lengthSq(),u=Math.abs(1-o*o),f,p,h,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let x=1/u;f*=x,p*=x,h=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fh).addScaledVector(ml,p),h}intersectSphere(t,e){es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){Oh.subVectors(e,t),gl.subVectors(i,t),Bh.crossVectors(Oh,gl);let o=this.direction.dot(Bh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let l=a*this.direction.dot(gl.crossVectors(Ms,gl));if(l<0)return null;let c=a*this.direction.dot(Oh.cross(Ms));if(c<0||l+c>o)return null;let u=-a*Ms.dot(Bh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,p,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,p,h,g,x,m)}set(t,e,i,s,r,o,a,l,c,u,f,p,h,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,h=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,h=l*f,g=c*u,x=c*f;e[0]=p+x*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,h=l*f,g=c*u,x=c*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,h=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-h,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-p*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+x,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,Mm)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),bs.crossVectors(i,si),bs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),bs.crossVectors(i,si)),bs.normalize(),xl.crossVectors(si,bs),s[0]=bs.x,s[4]=xl.x,s[8]=si.x,s[1]=bs.y,s[5]=xl.y,s[9]=si.y,s[2]=bs.z,s[6]=xl.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],h=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],T=i[7],M=i[11],C=i[15],w=s[0],E=s[4],L=s[8],S=s[12],v=s[1],R=s[5],U=s[9],B=s[13],G=s[2],Z=s[6],X=s[10],et=s[14],W=s[3],it=s[7],st=s[11],_t=s[15];return r[0]=o*w+a*v+l*G+c*W,r[4]=o*E+a*R+l*Z+c*it,r[8]=o*L+a*U+l*X+c*st,r[12]=o*S+a*B+l*et+c*_t,r[1]=u*w+f*v+p*G+h*W,r[5]=u*E+f*R+p*Z+h*it,r[9]=u*L+f*U+p*X+h*st,r[13]=u*S+f*B+p*et+h*_t,r[2]=g*w+x*v+m*G+d*W,r[6]=g*E+x*R+m*Z+d*it,r[10]=g*L+x*U+m*X+d*st,r[14]=g*S+x*B+m*et+d*_t,r[3]=_*w+T*v+M*G+C*W,r[7]=_*E+T*R+M*Z+C*it,r[11]=_*L+T*U+M*X+C*st,r[15]=_*S+T*B+M*et+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*h-i*l*h)+x*(+e*l*h-e*c*p+r*o*p-s*o*h+s*c*u-r*l*u)+m*(+e*c*f-e*a*h-r*o*f+i*o*h+r*a*u-i*c*u)+d*(-s*a*u-e*l*f+e*a*p+s*o*f-i*o*p+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=f*m*c-x*p*c+x*l*h-a*m*h-f*l*d+a*p*d,T=g*p*c-u*m*c-g*l*h+o*m*h+u*l*d-o*p*d,M=u*x*c-g*f*c+g*a*h-o*x*h-u*a*d+o*f*d,C=g*f*l-u*x*l-g*a*p+o*x*p+u*a*m-o*f*m,w=e*_+i*T+s*M+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=_*E,t[1]=(x*p*r-f*m*r-x*s*h+i*m*h+f*s*d-i*p*d)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*E,t[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*h-i*l*h)*E,t[4]=T*E,t[5]=(u*m*r-g*p*r+g*s*h-e*m*h-u*s*d+e*p*d)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*E,t[7]=(o*p*r-u*l*r+u*s*c-e*p*c-o*s*h+e*l*h)*E,t[8]=M*E,t[9]=(g*f*r-u*x*r-g*i*h+e*x*h+u*i*d-e*f*d)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*E,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*h-e*a*h)*E,t[12]=C*E,t[13]=(u*x*s-g*f*s+g*i*p-e*x*p-u*i*m+e*f*m)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*p+e*a*p)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,p=r*c,h=r*u,g=r*f,x=o*u,m=o*f,d=a*f,_=l*c,T=l*u,M=l*f,C=i.x,w=i.y,E=i.z;return s[0]=(1-(x+d))*C,s[1]=(h+M)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(h-M)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+T)*E,s[9]=(m-_)*E,s[10]=(1-(p+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),a=Ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);let c=1/r,u=1/o,f=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),h=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),h=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ri)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ur=new z,Ai=new We,vm=new z(0,0,0),Mm=new z(1,1,1),bs=new z,xl=new z,si=new z,Lf=new We,Df=new Je,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,Uf=new z,Nr=new Je,ns=new We,_l=new z,ko=new z,Sm=new z,Tm=new Je,Nf=new z(1,0,0),Ff=new z(0,1,0),Of=new z(0,0,1),Bf={type:"added"},wm={type:"removed"},Fr={type:"childadded",child:null},zh={type:"childremoved",child:null},An=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new kn,i=new Je,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ie}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_l.copy(t):_l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ko,_l,this.up):ns.lookAt(_l,ko,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ns),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new z(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new z,is=new z,kh=new z,ss=new z,Or=new z,Br=new z,zf=new z,Vh=new z,Hh=new z,Gh=new z,Wh=new qe,Xh=new qe,qh=new qe,rs=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),is.subVectors(i,e),kh.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(is),l=Ci.dot(kh),c=is.dot(is),u=is.dot(kh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,i),qh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),is.subVectors(t,e),Ci.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ci.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,i),Br.subVectors(r,i),Vh.subVectors(t,i);let l=Or.dot(Vh),c=Br.dot(Vh);if(l<=0&&c<=0)return e.copy(i);Hh.subVectors(t,s);let u=Or.dot(Hh),f=Br.dot(Hh);if(u>=0&&f<=u)return e.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Or,o);Gh.subVectors(t,r);let h=Or.dot(Gh),g=Br.dot(Gh);if(g>=0&&h<=g)return e.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Br,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return zf.subVectors(r,s),a=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(zf,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=mm(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yh(o,r,t+1/3),this.g=Yh(o,r,t),this.b=Yh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return ge.workingToColorSpace(Dn.copy(this),t),Math.round(fe(Dn.r*255,0,255))*65536+Math.round(fe(Dn.g*255,0,255))*256+Math.round(fe(Dn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Un){ge.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(yl);let i=Rh(Ss.h,yl.h,e),s=Rh(Ss.s,yl.s,e),r=Rh(Ss.l,yl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new $t;$t.NAMES=kd;var Em=0,Pi=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=$s,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cs=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new z,vl=new Wt,Am=0,vn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bl,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var $o=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cm=0,xi=new We,Zh=new An,zr=new z,ri=new As,Vo=new As,yn=new z,Vn=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Ko:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ri.min,Vo.min),ri.expandByPoint(yn),yn.addVectors(ri.max,Vo.max),ri.expandByPoint(yn)):(ri.expandByPoint(Vo.min),ri.expandByPoint(Vo.max))}ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(t,c),yn.add(zr)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new z,l[L]=new z;let c=new z,u=new z,f=new z,p=new Wt,h=new Wt,g=new Wt,x=new z,m=new z;function d(L,S,v){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,v),p.fromBufferAttribute(r,L),h.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(c),f.sub(c),h.sub(p),g.sub(p);let R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(R),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),a[L].add(x),a[S].add(x),a[v].add(x),l[L].add(m),l[S].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,S=_.length;L<S;++L){let v=_[L],R=v.start,U=v.count;for(let B=R,G=R+U;B<G;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new z,M=new z,C=new z,w=new z;function E(L){C.fromBufferAttribute(s,L),w.copy(C);let S=a[L];T.copy(S),T.sub(C.multiplyScalar(C.dot(S))).normalize(),M.crossVectors(w,S);let R=M.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,R)}for(let L=0,S=_.length;L<S;++L){let v=_[L],R=v.start,U=v.count;for(let B=R,G=R+U;B<G;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new vn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=t(p,i);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new We,Ys=new Jo,Ml=new to,Vf=new z,bl=new z,Sl=new z,Tl=new z,Jh=new z,wl=new z,Hf=new z,El=new z,Kn=class extends An{constructor(t=new Vn,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Jh.fromBufferAttribute(f,t),o?wl.addScaledVector(Jh,u):wl.addScaledVector(Jh.sub(e),u))}e.add(wl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Ml.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ml,Vf)===null||Ys.origin.distanceToSquared(Vf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,C=T;M<C;M+=3){let w=a.getX(M),E=a.getX(M+1),L=a.getX(M+2);s=Al(this,d,t,i,c,u,f,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=Al(this,o,t,i,c,u,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,C=T;M<C;M+=3){let w=M,E=M+1,L=M+2;s=Al(this,d,t,i,c,u,f,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let _=m,T=m+1,M=m+2;s=Al(this,o,t,i,c,u,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rm(n,t,e,i,s,r,o,a){let l;if(t.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ls,a),l===null)return null;El.copy(a),El.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(El);return c<e.near||c>e.far?null:{distance:c,point:El.clone(),object:n}}function Al(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,bl),n.getVertexPosition(l,Sl),n.getVertexPosition(c,Tl);let u=Rm(n,t,e,i,bl,Sl,Tl,Hf);if(u){let f=new z;rs.getBarycoord(Hf,bl,Sl,Tl,f),s&&(u.uv=rs.getInterpolatedAttribute(s,a,l,c,f,new Wt)),r&&(u.uv1=rs.getInterpolatedAttribute(r,a,l,c,f,new Wt)),o&&(u.normal=rs.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new z,materialIndex:0};rs.getNormal(bl,Sl,Tl,p.normal),u.face=p,u.barycoord=f}return u}var Rs=class n extends Vn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function g(x,m,d,_,T,M,C,w,E,L,S){let v=M/E,R=C/L,U=M/2,B=C/2,G=w/2,Z=E+1,X=L+1,et=0,W=0,it=new z;for(let st=0;st<X;st++){let _t=st*R-B;for(let qt=0;qt<Z;qt++){let Te=qt*v-U;it[x]=Te*_,it[m]=_t*T,it[d]=G,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[d]=w>0?1:-1,u.push(it.x,it.y,it.z),f.push(qt/E),f.push(1-st/L),et+=1}}for(let st=0;st<L;st++)for(let _t=0;_t<E;_t++){let qt=p+_t+Z*st,Te=p+_t+Z*(st+1),Nt=p+(_t+1)+Z*(st+1),Qt=p+(_t+1)+Z*st;l.push(qt,Te,Qt),l.push(Te,Nt,Qt),W+=6}a.addGroup(h,W,S),h+=W,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Im(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Vd={clone:rr,merge:Nn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qo=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new z,Gf=new Wt,Wf=new Wt,En=class extends Qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Wf),e.subVectors(Wf,Gf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ch*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kr=-90,Vr=1,Gl=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(kr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new En(kr,Vr,t,e);r.layers=this.layers,this.add(r);let o=new En(kr,Vr,t,e);o.layers=this.layers,this.add(o);let a=new En(kr,Vr,t,e);a.layers=this.layers,this.add(a);let l=new En(kr,Vr,t,e);l.layers=this.layers,this.add(l);let c=new En(kr,Vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jo=class extends zn{constructor(t=[],e=ir,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wl=class extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:hs});r.uniforms.tEquirect.value=e;let o=new Kn(s,r),a=e.minFilter;return e.minFilter===Ls&&(e.minFilter=Ii),new Gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},os=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new os;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ta=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ea=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ws()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ws()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new z,io=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,Ho=new z,Gr=new z,Wr=new z,Xr=new Wt,Go=new Wt,Hd=new We,Cl=new z,Wo=new z,Rl=new z,Xf=new Wt,$h=new Wt,qf=new Wt,ia=class extends An{constructor(t=new so){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Vn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new na(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new io(i,3,0,!1)),Hr.setAttribute("uv",new io(i,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new Wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Il(Cl.set(-.5,-.5,0),Wr,o,Gr,s,r),Il(Wo.set(.5,-.5,0),Wr,o,Gr,s,r),Il(Rl.set(.5,.5,0),Wr,o,Gr,s,r),Xf.set(0,0),$h.set(1,0),qf.set(1,1);let a=t.ray.intersectTriangle(Cl,Wo,Rl,!1,Ho);if(a===null&&(Il(Wo.set(-.5,.5,0),Wr,o,Gr,s,r),$h.set(0,1),a=t.ray.intersectTriangle(Cl,Rl,Wo,!1,Ho),a===null))return;let l=t.ray.origin.distanceTo(Ho);l<t.near||l>t.far||e.push({distance:l,point:Ho.clone(),uv:rs.getInterpolation(Ho,Cl,Wo,Rl,Xf,$h,qf,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Il(n,t,e,i,s,r){Xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Go.x=r*Xr.x-s*Xr.y,Go.y=s*Xr.x+r*Xr.y):Go.copy(Xr),n.copy(t),n.x+=Go.x,n.y+=Go.y,n.applyMatrix4(Hd)}var Kh=new z,Um=new z,Nm=new ie,_i=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kh.subVectors(i,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nm.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new to,Fm=new Wt(.5,.5),Pl=new z,ro=class{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],h=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],T=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,h-u,d-g,C-_).normalize(),s[1].setComponents(c+o,h+u,d+g,C+_).normalize(),s[2].setComponents(c+a,h+f,d+x,C+T).normalize(),s[3].setComponents(c-a,h-f,d-x,C-T).normalize(),i)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,h-p,d-m,C-M).normalize();else if(s[4].setComponents(c-l,h-p,d-m,C-M).normalize(),e===Ri)s[5].setComponents(c+l,h+p,d+m,C+M).normalize();else if(e===Yo)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Fm.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sa=class extends zn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends zn{constructor(t,e,i=Ds,s,r,o,a=yi,l=yi,c,u=$r,f=1){if(u!==$r&&u!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oa=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var aa=class n extends Vn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],h=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(h,2));function _(){let M=new z,C=new z,w=0,E=(e-t)/i;for(let L=0;L<=r;L++){let S=[],v=L/r,R=v*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,G=B*l+a,Z=Math.sin(G),X=Math.cos(G);C.x=R*Z,C.y=-v*i+m,C.z=R*X,f.push(C.x,C.y,C.z),M.set(Z,E,X).normalize(),p.push(M.x,M.y,M.z),h.push(B,1-v),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let v=x[S][L],R=x[S+1][L],U=x[S+1][L+1],B=x[S][L+1];(t>0||S!==0)&&(u.push(v,R,B),w+=3),(e>0||S!==r-1)&&(u.push(R,U,B),w+=3)}c.addGroup(d,w,0),d+=w}function T(M){let C=g,w=new Wt,E=new z,L=0,S=M===!0?t:e,v=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*v,0),p.push(0,v,0),h.push(.5,.5),g++;let R=g;for(let U=0;U<=s;U++){let G=U/s*l+a,Z=Math.cos(G),X=Math.sin(G);E.x=S*X,E.y=m*v,E.z=S*Z,f.push(E.x,E.y,E.z),p.push(0,v,0),w.x=Z*.5+.5,w.y=X*.5*v+.5,h.push(w.x,w.y),g++}for(let U=0;U<s;U++){let B=C+U,G=R+U;M===!0?u.push(G,G+1,B):u.push(G+1,G,B),L+=3}c.addGroup(d,L,M===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var la=class n extends Vn{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new z,p=new Wt,h=new z,g=new z,x=new z,m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-m,h.z=d*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let _=0;_<=e;_++){let T=i+_*u*s,M=Math.sin(T),C=Math.cos(T);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*C,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let E=l[3*w+0]*M,L=l[3*w+1],S=l[3*w+0]*C;c.push(E,L,S)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let M=T+_*t.length,C=M,w=M+t.length,E=M+t.length+1,L=M+1;r.push(C,w,L),r.push(E,L,w)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var js=class n extends Vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,p=e/l,h=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let _=d*p-o;for(let T=0;T<c;T++){let M=T*f-r;g.push(M,-_,0),x.push(0,0,1),m.push(T/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let T=_+c*d,M=_+c*(d+1),C=_+1+c*(d+1),w=_+1+c*d;h.push(T,M,w),h.push(M,C,w)}this.setIndex(h),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ca=class n extends Vn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,p=(e-t)/s,h=new z,g=new Wt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let _=d+m,T=_,M=_+i+1,C=_+i+2,w=_+1;a.push(T,M,w),a.push(M,C,w)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var tr=class n extends Vn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,p=new z,h=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],T=d/i,M=0;d===0&&o===0?M=.5/e:d===i&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let w=C/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+T*a),f.y=t*Math.cos(o+T*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(w+M,1-T),_.push(c++)}u.push(_)}for(let d=0;d<i;d++)for(let _=0;_<e;_++){let T=u[d][_+1],M=u[d][_],C=u[d+1][_],w=u[d+1][_+1];(d!==0||o>0)&&h.push(T,M,w),(d!==i-1||l<Math.PI)&&h.push(M,C,w)}this.setIndex(h),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class extends Pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ua=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var er=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ll(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-i;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,l=2*i-e;break;case eu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,T=(-1-h)*m+(1.5+h)*x+.5*g,M=h*m-h*x;for(let C=0;C!==a;++C)r[C]=d*o[u+C]+_*o[c+C]+T*o[l+C]+M*o[f+C];return r}},Zl=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},Jl=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ll(e,this.TimeBufferType),this.values=Ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ll(t.times,Array),values:Ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Om(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let h=0;h!==i;++h)e[p+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ol;var Is=class extends ai{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Xo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="color";var Kl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Kl.prototype.ValueTypeName="number";var Ql=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ai{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Xo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="vector";var Ul={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},tc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gd=new tc,oo=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,ec=class extends oo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=qr.get(o);f===void 0&&(f=[],qr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Kr("img");function l(){u(),e&&e(this);let f=qr.get(this)||[];for(let p=0;p<f.length;p++){let h=f[p];h.onLoad&&h.onLoad(this)}qr.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Ul.remove(`image:${t}`);let p=qr.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onError&&g.onError(f)}qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var da=class extends oo{constructor(t){super(t)}load(t,e,i,s){let r=new zn,o=new ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},pa=class extends An{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qh=new We,Yf=new z,Zf=new z,iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),Zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zf),e.updateMatrixWorld(),Qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ga=class extends Qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends iu{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Tu="\\[\\]\\.:\\/",Bm=new RegExp("["+Tu+"]","g"),wu="[^"+Tu+"]",zm="[^"+Tu.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",wu),Vm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Wm=new RegExp("^"+km+Vm+Hm+Gm+"$"),Xm=["material","materials","bones","map"],ru=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ru;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Jf=new We,xa=class{constructor(t,e,i=0,s=1/0){this.ray=new Jo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(t,e=!0,i=[]){return ou(t,this,i,e),i.sort($f),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ou(t[s],this,i,e);return i.sort($f),i}};function $f(n,t){return n.distance-t.distance}function ou(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ou(r[o],t,e,!0)}}function Eu(n,t,e,i){let s=qm(i);switch(e){case gu:return n*t;case _u:return n*t/s.components*s.byteLength;case gc:return n*t/s.components*s.byteLength;case yu:return n*t*2/s.components*s.byteLength;case xc:return n*t*2/s.components*s.byteLength;case xu:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case _c:return n*t*4/s.components*s.byteLength;case Ma:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case Sc:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kc:case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(n){switch(n){case Li:case fu:return{byteLength:1,components:1};case co:case du:case ho:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Ds:case dc:case Yi:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qm(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:jm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:v0,color_vertex:M0,common:b0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:T0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:A0,emissivemap_pars_fragment:C0,colorspace_fragment:R0,colorspace_pars_fragment:I0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:X0,envmap_vertex:N0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:V0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:J0,lights_physical_fragment:$0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:j0,lights_fragment_end:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:_g,normal_pars_vertex:yg,normal_vertex:vg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:wg,opaque_fragment:Eg,packing:Ag,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Gg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:Qg,background_frag:jg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distanceRGBA_vert:ox,distanceRGBA_frag:ax,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:fx,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:_x,meshnormal_frag:yx,meshphong_vert:vx,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:Tx,meshtoon_frag:wx,points_vert:Ex,points_frag:Ax,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Ix,sprite_frag:Px},yt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Zi={basic:{uniforms:Nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Nn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Nn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Nn([yt.points,yt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Nn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Nn([yt.common,yt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Nn([yt.sprite,yt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Nn([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Nn([yt.lights,yt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Zi.physical={uniforms:Nn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Zc={r:0,b:0,g:0},or=new kn,Lx=new We;function Dx(n,t,e,i,s,r,o){let a=new $t(0),l=r===!0?0:1,c,u,f=null,p=0,h=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,C=g(T);C===null?d(a,l):C&&C.isColor&&(d(C,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===ya)?(u===void 0&&(u=new Kn(new Rs(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:rr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),or.copy(M.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(or)),u.material.toneMapped=ge.getTransfer(C.colorSpace)!==Ee,(f!==C||p!==C.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,h=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Kn(new js(2,2),new oi({name:"BackgroundMaterial",uniforms:rr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ge.getTransfer(C.colorSpace)!==Ee,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=C,p=C.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,M){T.getRGB(Zc,Su(n)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,M,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:x,addToRenderList:m,dispose:_}}function Ux(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(v,R,U,B,G){let Z=!1,X=f(B,U,R);r!==X&&(r=X,c(r.object)),Z=h(v,B,U,G),Z&&g(v,B,U,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(v,R,U,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,R,U){let B=U.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let X=Z[B];return X===void 0&&(X=p(l()),Z[B]=X),X}function p(v){let R=[],U=[],B=[];for(let G=0;G<e;G++)R[G]=0,U[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:B,object:v,attributes:{},index:null}}function h(v,R,U,B){let G=r.attributes,Z=R.attributes,X=0,et=U.getAttributes();for(let W in et)if(et[W].location>=0){let st=G[W],_t=Z[W];if(_t===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),st===void 0||st.attribute!==_t||_t&&st.data!==_t.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(v,R,U,B){let G={},Z=R.attributes,X=0,et=U.getAttributes();for(let W in et)if(et[W].location>=0){let st=Z[W];st===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(st=v.instanceColor));let _t={};_t.attribute=st,st&&st.data&&(_t.data=st.data),G[W]=_t,X++}r.attributes=G,r.attributesNum=X,r.index=B}function x(){let v=r.newAttributes;for(let R=0,U=v.length;R<U;R++)v[R]=0}function m(v){d(v,0)}function d(v,R){let U=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),G[v]!==R&&(n.vertexAttribDivisor(v,R),G[v]=R)}function _(){let v=r.newAttributes,R=r.enabledAttributes;for(let U=0,B=R.length;U<B;U++)R[U]!==v[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function T(v,R,U,B,G,Z,X){X===!0?n.vertexAttribIPointer(v,R,U,G,Z):n.vertexAttribPointer(v,R,U,B,G,Z)}function M(v,R,U,B){x();let G=B.attributes,Z=U.getAttributes(),X=R.defaultAttributeValues;for(let et in Z){let W=Z[et];if(W.location>=0){let it=G[et];if(it===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let st=it.normalized,_t=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let Te=qt.buffer,Nt=qt.type,Qt=qt.bytesPerElement,k=Nt===n.INT||Nt===n.UNSIGNED_INT||it.gpuType===dc;if(it.isInterleavedBufferAttribute){let j=it.data,mt=j.stride,Ct=it.offset;if(j.isInstancedInterleavedBuffer){for(let ot=0;ot<W.locationSize;ot++)d(W.location+ot,j.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ot=0;ot<W.locationSize;ot++)T(W.location+ot,_t/W.locationSize,Nt,st,mt*Qt,(Ct+_t/W.locationSize*ot)*Qt,k)}else{if(it.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)d(W.location+j,it.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let j=0;j<W.locationSize;j++)T(W.location+j,_t/W.locationSize,Nt,st,_t*Qt,_t/W.locationSize*j*Qt,k)}}else if(X!==void 0){let st=X[et];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(W.location,st);break;case 3:n.vertexAttrib3fv(W.location,st);break;case 4:n.vertexAttrib4fv(W.location,st);break;default:n.vertexAttrib1fv(W.location,st)}}}}_()}function C(){L();for(let v in i){let R=i[v];for(let U in R){let B=R[U];for(let G in B)u(B[G].object),delete B[G];delete R[U]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let U in R){let B=R[U];for(let G in B)u(B[G].object),delete B[G];delete R[U]}delete i[v.id]}function E(v){for(let R in i){let U=i[R];if(U[v.id]===void 0)continue;let B=U[v.id];for(let G in B)u(B[G].object),delete B[G];delete U[v.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Nx(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,i,1)}function l(c,u,f,p){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Mi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let L=E===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Li&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yi&&!L)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:C,maxSamples:w}}function Ox(n){let t=this,e=null,i=0,s=!1,r=!1,o=new _i,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||s;return s=p,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,T=_*4,M=d.clippingState||null;l.value=M,M=u(g,p,T,h);for(let C=0;C!==T;++C)M[C]=e[C];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,p,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=h+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=h;T!==x;++T,M+=4)o.copy(f[T]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Bx(n){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=ir:a===fc&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===fc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var mo=4,Wd=[.125,.215,.35,.446,.526,.582],cr=20,Au=new ga,Xd=new $t,Cu=null,Ru=0,Iu=0,Pu=!1,lr=(1+Math.sqrt(5))/2,po=1/lr,qd=[new z(-lr,po,0),new z(lr,po,0),new z(-po,0,lr),new z(po,0,lr),new z(0,lr,-po),new z(0,lr,po),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],zx=new z,Kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=zx}=r;Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cu,Ru,Iu),this._renderer.xr.enabled=Pu,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ho,format:Mi,colorSpace:Qs,depthBuffer:!1},s=Yd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(r)),this._blurMaterial=Vx(r,t,e)}return s}_compileMaterial(t){let e=new Kn(this._lodPlanes[0],t);this._renderer.compile(e,Au)}_sceneToCubeUV(t,e,i,s,r){let l=new En(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(Xd),f.toneMapping=us,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Cs({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new Kn(new Rs,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(Xd),d=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let C=this._cubeSize;Jc(s,M*C,T>2?C:0,C,C),f.setRenderTarget(s),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Au)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qd[(s-r-1)%qd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Kn(this._lodPlanes[s],c),p=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*cr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let d=[],_=0;for(let E=0;E<cr;++E){let L=E/x,S=Math.exp(-L*L/2);d.push(S),E===0?_+=S:E<m&&(_+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;let M=this._sizeLods[s],C=3*M*(s>T-mo?s-T+mo:0),w=4*(this._cubeSize-M);Jc(e,C,w,3*M,2*M),l.setRenderTarget(e),l.render(f,Au)}};function kx(n){let t=[],e=[],i=[],s=n,r=n-mo+1+Wd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-mo?l=Wd[o-n+mo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*h),T=new Float32Array(m*g*h),M=new Float32Array(d*g*h);for(let w=0;w<h;w++){let E=w%3*2/3-1,L=w>2?0:-1,S=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];_.set(S,x*g*w),T.set(p,m*g*w);let v=[w,w,w,w,w,w];M.set(v,d*g*w)}let C=new Vn;C.setAttribute("position",new vn(_,x)),C.setAttribute("uv",new vn(T,m)),C.setAttribute("faceIndex",new vn(M,d)),t.push(C),s>mo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yd(n,t,e){let i=new Xi(n,t,e);return i.texture.mapping=ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vx(n,t,e){let i=new Float32Array(cr),s=new z(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Zd(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Jd(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function Hx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===uc||l===fc,u=l===ir||l===sr;if(c||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Kc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Kc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Gx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wx(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let h in p)t.update(p[h],n.ARRAY_BUFFER)}function c(f){let p=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let _=h.array;x=h.version;for(let T=0,M=_.length;T<M;T+=3){let C=_[T+0],w=_[T+1],E=_[T+2];p.push(C,w,w,E,E,C)}}else if(g!==void 0){let _=g.array;x=g.version;for(let T=0,M=_.length/3-1;T<M;T+=3){let C=T+0,w=T+1,E=T+2;p.push(C,w,w,E,E,C)}}else return;let m=new(bu(p)?Ko:$o)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let p=r.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Xx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*o),e.update(h,i,1)}function c(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,p*o,g),e.update(h,i,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];e.update(m,i,1)}function f(p,h,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,h[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=h[_]*x[_];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function qx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yx(n,t,e){let i=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;h===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*C*4*f),E=new Zo(w,M,C,f);E.type=Yi,E.needsUpdate=!0;let L=T*4;for(let v=0;v<f;v++){let R=m[v],U=d[v],B=_[v],G=M*C*4*v;for(let Z=0;Z<R.count;Z++){let X=Z*L;h===!0&&(s.fromBufferAttribute(R,Z),w[G+X+0]=s.x,w[G+X+1]=s.y,w[G+X+2]=s.z,w[G+X+3]=0),g===!0&&(s.fromBufferAttribute(U,Z),w[G+X+4]=s.x,w[G+X+5]=s.y,w[G+X+6]=s.z,w[G+X+7]=0),x===!0&&(s.fromBufferAttribute(B,Z),w[G+X+8]=s.x,w[G+X+9]=s.y,w[G+X+10]=s.z,w[G+X+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new Wt(M,C)},i.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Zx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pp=new zn,$d=new ra(1,1),mp=new Zo,gp=new Hl,xp=new jo,Kd=[],Qd=[],jd=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function xo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jc(n,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function jx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;ep.set(i),n.uniformMatrix2fv(this.addr,!1,ep),mn(e,i)}}function t_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;tp.set(i),n.uniformMatrix3fv(this.addr,!1,tp),mn(e,i)}}function e_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;jd.set(i),n.uniformMatrix4fv(this.addr,!1,jd),mn(e,i)}}function n_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function o_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=vu,r=$d):r=pp,e.setTexture2D(t||r,s)}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gp,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xp,s)}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mp,s)}function p_(n){switch(n){case 5126:return Jx;case 35664:return $x;case 35665:return Kx;case 35666:return Qx;case 35674:return jx;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(n,t){n.uniform1fv(this.addr,t)}function g_(n,t){let e=xo(t,this.size,2);n.uniform2fv(this.addr,e)}function x_(n,t){let e=xo(t,this.size,3);n.uniform3fv(this.addr,e)}function __(n,t){let e=xo(t,this.size,4);n.uniform4fv(this.addr,e)}function y_(n,t){let e=xo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v_(n,t){let e=xo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M_(n,t){let e=xo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function b_(n,t){n.uniform1iv(this.addr,t)}function S_(n,t){n.uniform2iv(this.addr,t)}function T_(n,t){n.uniform3iv(this.addr,t)}function w_(n,t){n.uniform4iv(this.addr,t)}function E_(n,t){n.uniform1uiv(this.addr,t)}function A_(n,t){n.uniform2uiv(this.addr,t)}function C_(n,t){n.uniform3uiv(this.addr,t)}function R_(n,t){n.uniform4uiv(this.addr,t)}function I_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pp,r[o])}function P_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gp,r[o])}function L_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xp,r[o])}function D_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mp,r[o])}function U_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return y_;case 35675:return v_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return A_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var Du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function np(n,t){n.seq.push(t),n.map[t.id]=t}function N_(n,t,e){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),o=Lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){np(e,c===void 0?new Du(a,n,t):new Uu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Nu(a),np(e,f)),e=f}}}var go=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);N_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ip(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F_=37297,O_=0;function B_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sp=new ie;function z_(n){ge._getMatrix(sp,ge.workingColorSpace,n);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case qo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B_(n.getShaderSource(t),a)}else return r}function k_(n,t){let e=z_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V_(n,t){let e;switch(t){case vd:e="Linear";break;case Md:e="Reinhard";break;case bd:e="Cineon";break;case Sd:e="ACESFilmic";break;case wd:e="AgX";break;case Ed:e="Neutral";break;case Td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new z;function H_(){ge.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function W_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function wa(n){return n!==""}function op(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(q_,Z_)}var Y_=new Map;function Z_(n,t){let e=oe[t];if(e===void 0){let i=Y_.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fu(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(J_,$_)}function $_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function K_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_a?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Q_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function t1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hc:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case yd:t="ENVMAP_BLENDING_ADD";break}return t}function e1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function n1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K_(e),c=Q_(e),u=j_(e),f=t1(e),p=e1(e),h=G_(e),g=W_(r),x=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),d.length>0&&(d+=`
`)):(m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),d=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?oe.tonemapping_pars_fragment:"",e.toneMapping!==us?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),H_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),o=Fu(o),o=op(o,e),o=ap(o,e),a=Fu(a),a=op(a,e),a=ap(a,e),o=lp(o),a=lp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=_+m+o,M=_+d+a,C=ip(s,s.VERTEX_SHADER,T),w=ip(s,s.FRAGMENT_SHADER,M);s.attachShader(x,C),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(w)||"",Z=U.trim(),X=B.trim(),et=G.trim(),W=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,w);else{let st=rp(s,C,"vertex"),_t=rp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+st+`
`+_t)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||et==="")&&(it=!1);it&&(R.diagnostics={runnable:W,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:et,prefix:d}})}s.deleteShader(C),s.deleteShader(w),L=new go(s,x),S=X_(s,x)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,F_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var i1=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bu(t),e.set(t,i)),i}},Bu=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};function s1(n,t,e,i,s,r,o){let a=new eo,l=new Ou,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,R,U,B){let G=U.fog,Z=B.geometry,X=S.isMeshStandardMaterial?U.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),W=et&&et.mapping===ya?et.image.height:null,it=g[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let st=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_t=st!==void 0?st.length:0,qt=0;Z.morphAttributes.position!==void 0&&(qt=1),Z.morphAttributes.normal!==void 0&&(qt=2),Z.morphAttributes.color!==void 0&&(qt=3);let Te,Nt,Qt,k;if(it){let we=Zi[it];Te=we.vertexShader,Nt=we.fragmentShader}else Te=S.vertexShader,Nt=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),k=l.getFragmentShaderID(S);let j=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ct=B.isInstancedMesh===!0,ot=B.isBatchedMesh===!0,Et=!!S.map,he=!!S.matcap,I=!!et,Ie=!!S.aoMap,jt=!!S.lightMap,Zt=!!S.bumpMap,Lt=!!S.normalMap,Ve=!!S.displacementMap,Dt=!!S.emissiveMap,re=!!S.metalnessMap,_n=!!S.roughnessMap,je=S.anisotropy>0,A=S.clearcoat>0,y=S.dispersion>0,V=S.iridescence>0,tt=S.sheen>0,rt=S.transmission>0,Q=je&&!!S.anisotropyMap,Bt=A&&!!S.clearcoatMap,dt=A&&!!S.clearcoatNormalMap,Ut=A&&!!S.clearcoatRoughnessMap,Ft=V&&!!S.iridescenceMap,ct=V&&!!S.iridescenceThicknessMap,bt=tt&&!!S.sheenColorMap,Yt=tt&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,vt=!!S.specularColorMap,se=!!S.specularIntensityMap,N=rt&&!!S.transmissionMap,ht=rt&&!!S.thicknessMap,gt=!!S.gradientMap,At=!!S.alphaMap,at=S.alphaTest>0,nt=!!S.alphaHash,It=!!S.extensions,ne=us;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Pe={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:Nt,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ot,batchingColor:ot&&B._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,instancingMorph:Ct&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qs,alphaToCoverage:!!S.alphaToCoverage,map:Et,matcap:he,envMap:I,envMapMode:I&&et.mapping,envMapCubeUVHeight:W,aoMap:Ie,lightMap:jt,bumpMap:Zt,normalMap:Lt,displacementMap:p&&Ve,emissiveMap:Dt,normalMapObjectSpace:Lt&&S.normalMapType===Id,normalMapTangentSpace:Lt&&S.normalMapType===Yc,metalnessMap:re,roughnessMap:_n,anisotropy:je,anisotropyMap:Q,clearcoat:A,clearcoatMap:Bt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ut,dispersion:y,iridescence:V,iridescenceMap:Ft,iridescenceThicknessMap:ct,sheen:tt,sheenColorMap:bt,sheenRoughnessMap:Yt,specularMap:Ot,specularColorMap:vt,specularIntensityMap:se,transmission:rt,transmissionMap:N,thicknessMap:ht,gradientMap:gt,opaque:S.transparent===!1&&S.blending===$s&&S.alphaToCoverage===!1,alphaMap:At,alphaTest:at,alphaHash:nt,combine:S.combine,mapUv:Et&&x(S.map.channel),aoMapUv:Ie&&x(S.aoMap.channel),lightMapUv:jt&&x(S.lightMap.channel),bumpMapUv:Zt&&x(S.bumpMap.channel),normalMapUv:Lt&&x(S.normalMap.channel),displacementMapUv:Ve&&x(S.displacementMap.channel),emissiveMapUv:Dt&&x(S.emissiveMap.channel),metalnessMapUv:re&&x(S.metalnessMap.channel),roughnessMapUv:_n&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:Bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ot&&x(S.specularMap.channel),specularColorMapUv:vt&&x(S.specularColorMap.channel),specularIntensityMapUv:se&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:ht&&x(S.thicknessMap.channel),alphaMapUv:At&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Lt||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Et||At),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:qt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Et&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Dt&&S.emissiveMap.isVideoTexture===!0&&ge.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vi,flipSided:S.side===Cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function d(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(v,S),T(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let v=g[S.type],R;if(v){let U=Zi[v];R=Vd.clone(U.uniforms)}else R=S.uniforms;return R}function C(S,v){let R;for(let U=0,B=u.length;U<B;U++){let G=u[U];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new n1(n,v,S,r),u.push(R)),R}function w(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:L}}function r1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function o1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function up(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,h,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,h,g,x,m){let d=o(f,p,h,g,x,m);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):e.push(d)}function l(f,p,h,g,x,m){let d=o(f,p,h,g,x,m);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||o1),i.length>1&&i.sort(p||hp),s.length>1&&s.sort(p||hp)}function u(){for(let f=t,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function a1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new up,n.set(i,[o])):s>=r.length?(o=new up,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function l1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function c1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var h1=0;function u1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f1(n){let t=new l1,e=c1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new We,o=new We;function a(c){let u=0,f=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,x=0,m=0,d=0,_=0,T=0,M=0,C=0,w=0,E=0;c.sort(u1);for(let S=0,v=c.length;S<v;S++){let R=c[S],U=R.color,B=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*B,f+=U.g*B,p+=U.b*B;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],B);E++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let et=R.shadow,W=e.get(R);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=R.shadow.matrix,_++}i.directional[h]=X,h++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(U).multiplyScalar(B),X.distance=G,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[x]=X;let et=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,et.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[x]=et.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Z,M++}x++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(U).multiplyScalar(B),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=X,m++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let et=R.shadow,W=e.get(R);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,T++}i.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(B),X.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[d]=X,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let L=i.hash;(L.directionalLength!==h||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==_||L.numPointShadows!==T||L.numSpotShadows!==M||L.numSpotMaps!==C||L.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,L.directionalLength=h,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=_,L.numPointShadows=T,L.numSpotShadows=M,L.numSpotMaps=C,L.numLightProbes=E,i.version=h1++)}function l(c,u){let f=0,p=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let T=c[d];if(T.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function fp(n){let t=new f1(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function d1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fp(n),t.set(s,[a])):r>=o.length?(a=new fp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`;function g1(n,t,e){let i=new ro,s=new Wt,r=new Wt,o=new qe,a=new Xl({depthPacking:Rd}),l=new ql,c={},u=e.maxTextureSize,f={[ls]:Cn,[Cn]:ls,[vi]:vi},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Vn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kn(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let d=this.type;this.render=function(w,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=d!==qi&&this.type===qi,G=d===qi&&this.type!==qi;for(let Z=0,X=w.length;Z<X;Z++){let et=w[Z],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||B===!0||G===!0){let _t=this.type!==qi?{minFilter:yi,magFilter:yi}:{};W.map!==null&&W.map.dispose(),W.map=new Xi(s.x,s.y,_t),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let st=W.getViewportCount();for(let _t=0;_t<st;_t++){let qt=W.getViewport(_t);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),U.viewport(o),W.updateMatrices(et,_t),i=W.getFrustum(),M(E,L,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===qi&&_(W,L),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,v,R)};function _(w,E){let L=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xi(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,L,p,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,L,h,x,null)}function T(w,E,L,S){let v=null,R=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=L.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=v.uuid,B=E.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let Z=G[B];Z===void 0&&(Z=v.clone(),G[B]=Z,E.addEventListener("dispose",C)),v=Z}if(v.visible=E.visible,v.wireframe=E.wireframe,S===qi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=L}return v}function M(w,E,L,S,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===qi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let B=t.update(w),G=w.material;if(Array.isArray(G)){let Z=B.groups;for(let X=0,et=Z.length;X<et;X++){let W=Z[X],it=G[W.materialIndex];if(it&&it.visible){let st=T(w,it,S,v);w.onBeforeShadow(n,w,E,L,B,st,W),n.renderBufferDirect(L,null,B,st,w,W),w.onAfterShadow(n,w,E,L,B,st,W)}}}else if(G.visible){let Z=T(w,G,S,v);w.onBeforeShadow(n,w,E,L,B,Z,null),n.renderBufferDirect(L,null,B,Z,w,null),w.onAfterShadow(n,w,E,L,B,Z,null)}}let U=w.children;for(let B=0,G=U.length;B<G;B++)M(U[B],E,L,S,v)}function C(w){w.target.removeEventListener("dispose",C);for(let L in c){let S=c[L],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var x1={[ic]:sc,[rc]:lc,[oc]:cc,[Ks]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:Ks};function _1(n,t){function e(){let N=!1,ht=new qe,gt=null,At=new qe(0,0,0,0);return{setMask:function(at){gt!==at&&!N&&(n.colorMask(at,at,at,at),gt=at)},setLocked:function(at){N=at},setClear:function(at,nt,It,ne,Pe){Pe===!0&&(at*=ne,nt*=ne,It*=ne),ht.set(at,nt,It,ne),At.equals(ht)===!1&&(n.clearColor(at,nt,It,ne),At.copy(ht))},reset:function(){N=!1,gt=null,At.set(-1,0,0,0)}}}function i(){let N=!1,ht=!1,gt=null,At=null,at=null;return{setReversed:function(nt){if(ht!==nt){let It=t.get("EXT_clip_control");nt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;let ne=at;at=null,this.setClear(ne)}},getReversed:function(){return ht},setTest:function(nt){nt?j(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(nt){gt!==nt&&!N&&(n.depthMask(nt),gt=nt)},setFunc:function(nt){if(ht&&(nt=x1[nt]),At!==nt){switch(nt){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=nt}},setLocked:function(nt){N=nt},setClear:function(nt){at!==nt&&(ht&&(nt=1-nt),n.clearDepth(nt),at=nt)},reset:function(){N=!1,gt=null,At=null,at=null,ht=!1}}}function s(){let N=!1,ht=null,gt=null,At=null,at=null,nt=null,It=null,ne=null,Pe=null;return{setTest:function(we){N||(we?j(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(we){ht!==we&&!N&&(n.stencilMask(we),ht=we)},setFunc:function(we,ji,Hi){(gt!==we||At!==ji||at!==Hi)&&(n.stencilFunc(we,ji,Hi),gt=we,At=ji,at=Hi)},setOp:function(we,ji,Hi){(nt!==we||It!==ji||ne!==Hi)&&(n.stencilOp(we,ji,Hi),nt=we,It=ji,ne=Hi)},setLocked:function(we){N=we},setClear:function(we){Pe!==we&&(n.clearStencil(we),Pe=we)},reset:function(){N=!1,ht=null,gt=null,At=null,at=null,nt=null,It=null,ne=null,Pe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,_=null,T=null,M=null,C=null,w=null,E=new $t(0,0,0),L=0,S=!1,v=null,R=null,U=null,B=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,et=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=et>=2);let it=null,st={},_t=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),Te=new qe().fromArray(_t),Nt=new qe().fromArray(qt);function Qt(N,ht,gt,At){let at=new Uint8Array(4),nt=n.createTexture();n.bindTexture(N,nt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<gt;It++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ht+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return nt}let k={};k[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Ks),Zt(!1),Lt(au),j(n.CULL_FACE),Ie(hs);function j(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function mt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Ct(N,ht){return f[N]!==ht?(n.bindFramebuffer(N,ht),f[N]=ht,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ht),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function ot(N,ht){let gt=h,At=!1;if(N){gt=p.get(ht),gt===void 0&&(gt=[],p.set(ht,gt));let at=N.textures;if(gt.length!==at.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,It=at.length;nt<It;nt++)gt[nt]=n.COLOR_ATTACHMENT0+nt;gt.length=at.length,At=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,At=!0);At&&n.drawBuffers(gt)}function Et(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let he={[Es]:n.FUNC_ADD,[ed]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};he[id]=n.MIN,he[sd]=n.MAX;let I={[rd]:n.ZERO,[od]:n.ONE,[ad]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[ud]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[fd]:n.ONE_MINUS_DST_COLOR,[hd]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(N,ht,gt,At,at,nt,It,ne,Pe,we){if(N===hs){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),N!==td){if(N!==m||we!==S){if((d!==Es||M!==Es)&&(n.blendEquation(n.FUNC_ADD),d=Es,M=Es),we)switch(N){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,T=null,C=null,w=null,E.set(0,0,0),L=0,m=N,S=we}return}at=at||ht,nt=nt||gt,It=It||At,(ht!==d||at!==M)&&(n.blendEquationSeparate(he[ht],he[at]),d=ht,M=at),(gt!==_||At!==T||nt!==C||It!==w)&&(n.blendFuncSeparate(I[gt],I[At],I[nt],I[It]),_=gt,T=At,C=nt,w=It),(ne.equals(E)===!1||Pe!==L)&&(n.blendColor(ne.r,ne.g,ne.b,Pe),E.copy(ne),L=Pe),m=N,S=!1}function jt(N,ht){N.side===vi?mt(n.CULL_FACE):j(n.CULL_FACE);let gt=N.side===Cn;ht&&(gt=!gt),Zt(gt),N.blending===$s&&N.transparent===!1?Ie(hs):Ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function Lt(N){N!==Kf?(j(n.CULL_FACE),N!==R&&(N===au?n.cullFace(n.BACK):N===Qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),R=N}function Ve(N){N!==U&&(X&&n.lineWidth(N),U=N)}function Dt(N,ht,gt){N?(j(n.POLYGON_OFFSET_FILL),(B!==ht||G!==gt)&&(n.polygonOffset(ht,gt),B=ht,G=gt)):mt(n.POLYGON_OFFSET_FILL)}function re(N){N?j(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function _n(N){N===void 0&&(N=n.TEXTURE0+Z-1),it!==N&&(n.activeTexture(N),it=N)}function je(N,ht,gt){gt===void 0&&(it===null?gt=n.TEXTURE0+Z-1:gt=it);let At=st[gt];At===void 0&&(At={type:void 0,texture:void 0},st[gt]=At),(At.type!==N||At.texture!==ht)&&(it!==gt&&(n.activeTexture(gt),it=gt),n.bindTexture(N,ht||k[N]),At.type=N,At.texture=ht)}function A(){let N=st[it];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(N){Te.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Te.copy(N))}function Yt(N){Nt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Nt.copy(N))}function Ot(N,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let At=gt.get(N);At===void 0&&(At=n.getUniformBlockIndex(ht,N.name),gt.set(N,At))}function vt(N,ht){let At=c.get(ht).get(N);l.get(ht)!==At&&(n.uniformBlockBinding(ht,At,N.__bindingPointIndex),l.set(ht,At))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},it=null,st={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,_=null,T=null,M=null,C=null,w=null,E=new $t(0,0,0),L=0,S=!1,v=null,R=null,U=null,B=null,G=null,Te.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:mt,bindFramebuffer:Ct,drawBuffers:ot,useProgram:Et,setBlending:Ie,setMaterial:jt,setFlipSided:Zt,setCullFace:Lt,setLineWidth:Ve,setPolygonOffset:Dt,setScissorTest:re,activeTexture:_n,bindTexture:je,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Ft,texImage3D:ct,updateUBOMapping:Ot,uniformBlockBinding:vt,texStorage2D:dt,texStorage3D:Ut,texSubImage2D:tt,texSubImage3D:rt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Bt,scissor:bt,viewport:Yt,reset:se}}function y1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return h?new OffscreenCanvas(A,y):Kr("canvas")}function x(A,y,V){let tt=1,rt=je(A);if((rt.width>V||rt.height>V)&&(tt=V/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(tt*rt.width),Bt=Math.floor(tt*rt.height);f===void 0&&(f=g(Q,Bt));let dt=y?g(Q,Bt):f;return dt.width=Q,dt.height=Bt,dt.getContext("2d").drawImage(A,0,0,Q,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Bt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,V,tt,rt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=y;if(y===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),y===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let Bt=rt?qo:ge.getTransfer(tt);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Bt===Ee?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(A,y){let V;return A?y===null||y===Ds||y===uo?V=n.DEPTH24_STENCIL8:y===Yi?V=n.DEPTH32F_STENCIL8:y===co&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ds||y===uo?V=n.DEPTH_COMPONENT24:y===Yi?V=n.DEPTH_COMPONENT32F:y===co&&(V=n.DEPTH_COMPONENT16),V}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==yi&&A.minFilter!==Ii?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),L(y),y.isVideoTexture&&u.delete(y)}function E(A){let y=A.target;y.removeEventListener("dispose",E),v(y)}function L(A){let y=i.get(A);if(y.__webglInit===void 0)return;let V=A.source,tt=p.get(V);if(tt){let rt=tt[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(A),Object.keys(tt).length===0&&p.delete(V)}i.remove(A)}function S(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let V=A.source,tt=p.get(V);delete tt[y.__cacheKey],o.memory.textures--}function v(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let rt=0;rt<y.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(y.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[tt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=A.textures;for(let tt=0,rt=V.length;tt<rt;tt++){let Q=i.get(V[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[tt])}i.remove(A)}let R=0;function U(){R=0}function B(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function G(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Z(A,y){let V=i.get(A);if(A.isVideoTexture&&re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function X(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){k(V,A,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function et(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){k(V,A,y);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function W(A,y){let V=i.get(A);if(A.version>0&&V.__version!==A.version){j(V,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let it={[Zr]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},st={[yi]:n.NEAREST,[Ad]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Ii]:n.LINEAR,[lo]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},_t={[Pd]:n.NEVER,[Od]:n.ALWAYS,[Ld]:n.LESS,[vu]:n.LEQUAL,[Dd]:n.EQUAL,[Fd]:n.GEQUAL,[Ud]:n.GREATER,[Nd]:n.NOTEQUAL};function qt(A,y){if(y.type===Yi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ii||y.magFilter===lo||y.magFilter===va||y.magFilter===Ls||y.minFilter===Ii||y.minFilter===lo||y.minFilter===va||y.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,it[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,it[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,it[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,st[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yi||y.minFilter!==va&&y.minFilter!==Ls||y.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Te(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let tt=y.source,rt=p.get(tt);rt===void 0&&(rt={},p.set(tt,rt));let Q=G(y);if(Q!==A.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Q].usedTimes++;let Bt=rt[A.__cacheKey];Bt!==void 0&&(rt[A.__cacheKey].usedTimes--,Bt.usedTimes===0&&S(y)),A.__cacheKey=Q,A.__webglTexture=rt[Q].texture}return V}function Nt(A,y,V){return Math.floor(Math.floor(A/V)/y)}function Qt(A,y,V,tt){let Q=A.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,tt,y.data);else{Q.sort((ct,bt)=>ct.start-bt.start);let Bt=0;for(let ct=1;ct<Q.length;ct++){let bt=Q[Bt],Yt=Q[ct],Ot=bt.start+bt.count,vt=Nt(Yt.start,y.width,4),se=Nt(bt.start,y.width,4);Yt.start<=Ot+1&&vt===se&&Nt(Yt.start+Yt.count-1,y.width,4)===vt?bt.count=Math.max(bt.count,Yt.start+Yt.count-bt.start):(++Bt,Q[Bt]=Yt)}Q.length=Bt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ct=0,bt=Q.length;ct<bt;ct++){let Yt=Q[ct],Ot=Math.floor(Yt.start/4),vt=Math.ceil(Yt.count/4),se=Ot%y.width,N=Math.floor(Ot/y.width),ht=vt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,se),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,se,N,ht,gt,V,tt,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function k(A,y,V){let tt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=n.TEXTURE_3D);let rt=Te(A,y),Q=y.source;e.bindTexture(tt,A.__webglTexture,n.TEXTURE0+V);let Bt=i.get(Q);if(Q.version!==Bt.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);let dt=ge.getPrimaries(ge.workingColorSpace),Ut=y.colorSpace===fs?null:ge.getPrimaries(y.colorSpace),Ft=y.colorSpace===fs||dt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ct=x(y.image,!1,s.maxTextureSize);ct=_n(y,ct);let bt=r.convert(y.format,y.colorSpace),Yt=r.convert(y.type),Ot=T(y.internalFormat,bt,Yt,y.colorSpace,y.isVideoTexture);qt(tt,y);let vt,se=y.mipmaps,N=y.isVideoTexture!==!0,ht=Bt.__version===void 0||rt===!0,gt=Q.dataReady,At=C(y,ct);if(y.isDepthTexture)Ot=M(y.format===fo,y.type),ht&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ot,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ot,ct.width,ct.height,0,bt,Yt,null));else if(y.isDataTexture)if(se.length>0){N&&ht&&e.texStorage2D(n.TEXTURE_2D,At,Ot,se[0].width,se[0].height);for(let at=0,nt=se.length;at<nt;at++)vt=se[at],N?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,Yt,vt.data):e.texImage2D(n.TEXTURE_2D,at,Ot,vt.width,vt.height,0,bt,Yt,vt.data);y.generateMipmaps=!1}else N?(ht&&e.texStorage2D(n.TEXTURE_2D,At,Ot,ct.width,ct.height),gt&&Qt(y,ct,bt,Yt)):e.texImage2D(n.TEXTURE_2D,0,Ot,ct.width,ct.height,0,bt,Yt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ot,se[0].width,se[0].height,ct.depth);for(let at=0,nt=se.length;at<nt;at++)if(vt=se[at],y.format!==Mi)if(bt!==null)if(N){if(gt)if(y.layerUpdates.size>0){let It=Eu(vt.width,vt.height,y.format,y.type);for(let ne of y.layerUpdates){let Pe=vt.data.subarray(ne*It/vt.data.BYTES_PER_ELEMENT,(ne+1)*It/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,ne,vt.width,vt.height,1,bt,Pe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ct.depth,bt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Ot,vt.width,vt.height,ct.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ct.depth,bt,Yt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Ot,vt.width,vt.height,ct.depth,0,bt,Yt,vt.data)}else{N&&ht&&e.texStorage2D(n.TEXTURE_2D,At,Ot,se[0].width,se[0].height);for(let at=0,nt=se.length;at<nt;at++)vt=se[at],y.format!==Mi?bt!==null?N?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Ot,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,Yt,vt.data):e.texImage2D(n.TEXTURE_2D,at,Ot,vt.width,vt.height,0,bt,Yt,vt.data)}else if(y.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ot,ct.width,ct.height,ct.depth),gt)if(y.layerUpdates.size>0){let at=Eu(ct.width,ct.height,y.format,y.type);for(let nt of y.layerUpdates){let It=ct.data.subarray(nt*at/ct.data.BYTES_PER_ELEMENT,(nt+1)*at/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,bt,Yt,It)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,bt,Yt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,ct.width,ct.height,ct.depth,0,bt,Yt,ct.data);else if(y.isData3DTexture)N?(ht&&e.texStorage3D(n.TEXTURE_3D,At,Ot,ct.width,ct.height,ct.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,bt,Yt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,ct.width,ct.height,ct.depth,0,bt,Yt,ct.data);else if(y.isFramebufferTexture){if(ht)if(N)e.texStorage2D(n.TEXTURE_2D,At,Ot,ct.width,ct.height);else{let at=ct.width,nt=ct.height;for(let It=0;It<At;It++)e.texImage2D(n.TEXTURE_2D,It,Ot,at,nt,0,bt,Yt,null),at>>=1,nt>>=1}}else if(se.length>0){if(N&&ht){let at=je(se[0]);e.texStorage2D(n.TEXTURE_2D,At,Ot,at.width,at.height)}for(let at=0,nt=se.length;at<nt;at++)vt=se[at],N?gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,bt,Yt,vt):e.texImage2D(n.TEXTURE_2D,at,Ot,bt,Yt,vt);y.generateMipmaps=!1}else if(N){if(ht){let at=je(ct);e.texStorage2D(n.TEXTURE_2D,At,Ot,at.width,at.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Yt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ot,bt,Yt,ct);m(y)&&d(tt),Bt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,V){if(y.image.length!==6)return;let tt=Te(A,y),rt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let Q=i.get(rt);if(rt.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);let Bt=ge.getPrimaries(ge.workingColorSpace),dt=y.colorSpace===fs?null:ge.getPrimaries(y.colorSpace),Ut=y.colorSpace===fs||Bt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Ft=y.isCompressedTexture||y.image[0].isCompressedTexture,ct=y.image[0]&&y.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!Ft&&!ct?bt[nt]=x(y.image[nt],!0,s.maxCubemapSize):bt[nt]=ct?y.image[nt].image:y.image[nt],bt[nt]=_n(y,bt[nt]);let Yt=bt[0],Ot=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),se=T(y.internalFormat,Ot,vt,y.colorSpace),N=y.isVideoTexture!==!0,ht=Q.__version===void 0||tt===!0,gt=rt.dataReady,At=C(y,Yt);qt(n.TEXTURE_CUBE_MAP,y);let at;if(Ft){N&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,se,Yt.width,Yt.height);for(let nt=0;nt<6;nt++){at=bt[nt].mipmaps;for(let It=0;It<at.length;It++){let ne=at[It];y.format!==Mi?Ot!==null?N?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,ne.width,ne.height,Ot,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,se,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,ne.width,ne.height,Ot,vt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,se,ne.width,ne.height,0,Ot,vt,ne.data)}}}else{if(at=y.mipmaps,N&&ht){at.length>0&&At++;let nt=je(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,se,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,Ot,vt,bt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,se,bt[nt].width,bt[nt].height,0,Ot,vt,bt[nt].data);for(let It=0;It<at.length;It++){let Pe=at[It].image[nt].image;N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Pe.width,Pe.height,Ot,vt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,se,Pe.width,Pe.height,0,Ot,vt,Pe.data)}}else{N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,vt,bt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,se,Ot,vt,bt[nt]);for(let It=0;It<at.length;It++){let ne=at[It];N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Ot,vt,ne.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,se,Ot,vt,ne.image[nt])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function mt(A,y,V,tt,rt,Q){let Bt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Ut=T(V.internalFormat,Bt,dt,V.colorSpace),Ft=i.get(y),ct=i.get(V);if(ct.__renderTarget=y,!Ft.__hasExternalTextures){let bt=Math.max(1,y.width>>Q),Yt=Math.max(1,y.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Ut,bt,Yt,y.depth,0,Bt,dt,null):e.texImage2D(rt,Q,Ut,bt,Yt,0,Bt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,0,Ve(y)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(A,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let tt=y.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Q=M(y.stencilBuffer,rt),Bt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Ve(y);Dt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Q,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,A)}else{let tt=y.textures;for(let rt=0;rt<tt.length;rt++){let Q=tt[rt],Bt=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),Ut=T(Q.internalFormat,Bt,dt,Q.colorSpace),Ft=Ve(y);V&&Dt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Ut,y.width,y.height):Dt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,Ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let rt=tt.__webglTexture,Q=Ve(y);if(y.depthTexture.format===$r)Dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(y.depthTexture.format===fo)Dt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Et(A){let y=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let tt=A.texture.mipmaps;tt&&tt.length>0?ot(y.__webglFramebuffer[0],A):ot(y.__webglFramebuffer,A)}else if(V){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=n.createRenderbuffer(),Ct(y.__webglDepthbuffer[tt],A,!1);else{let rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else{let tt=A.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ct(y.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(A,y,V){let tt=i.get(A);y!==void 0&&mt(tt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Et(A)}function I(A){let y=A.texture,V=i.get(A),tt=i.get(y);A.addEventListener("dispose",E);let rt=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Bt=rt.length>1;if(Bt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=y.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Ut=0;Ut<y.mipmaps.length;Ut++)V.__webglFramebuffer[dt][Ut]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let dt=0,Ut=rt.length;dt<Ut;dt++){let Ft=i.get(rt[dt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Dt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let Ut=rt[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let Ft=r.convert(Ut.format,Ut.colorSpace),ct=r.convert(Ut.type),bt=T(Ut.internalFormat,Ft,ct,Ut.colorSpace,A.isXRRenderTarget===!0),Yt=Ve(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,bt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),qt(n.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)mt(V.__webglFramebuffer[dt][Ut],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut);else mt(V.__webglFramebuffer[dt],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let dt=0,Ut=rt.length;dt<Ut;dt++){let Ft=rt[dt],ct=i.get(Ft),bt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(bt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ct.__webglTexture),qt(bt,Ft),mt(V.__webglFramebuffer,A,Ft,n.COLOR_ATTACHMENT0+dt,bt,0),m(Ft)&&d(bt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),qt(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)mt(V.__webglFramebuffer[Ut],A,y,n.COLOR_ATTACHMENT0,dt,Ut);else mt(V.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,dt,0);m(y)&&d(dt),e.unbindTexture()}A.depthBuffer&&Et(A)}function Ie(A){let y=A.textures;for(let V=0,tt=y.length;V<tt;V++){let rt=y[V];if(m(rt)){let Q=_(A),Bt=i.get(rt).__webglTexture;e.bindTexture(Q,Bt),d(Q),e.unbindTexture()}}}let jt=[],Zt=[];function Lt(A){if(A.samples>0){if(Dt(A)===!1){let y=A.textures,V=A.width,tt=A.height,rt=n.COLOR_BUFFER_BIT,Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(A),dt=y.length>1;if(dt)for(let Ft=0;Ft<y.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let Ut=A.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ft=0;Ft<y.length;Ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ft]);let ct=i.get(y[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,V,tt,0,0,V,tt,rt,n.NEAREST),l===!0&&(jt.length=0,Zt.length=0,jt.push(n.COLOR_ATTACHMENT0+Ft),A.depthBuffer&&A.resolveDepthBuffer===!1&&(jt.push(Q),Zt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ft=0;Ft<y.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ft]);let ct=i.get(y[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ve(A){return Math.min(s.maxSamples,A.samples)}function Dt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function _n(A,y){let V=A.colorSpace,tt=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Qs&&V!==fs&&(ge.getTransfer(V)===Ee?(tt!==Mi||rt!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function je(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=he,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Dt}function v1(n,t){function e(i,s=fs){let r,o=ge.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===Yi)return n.FLOAT;if(i===ho)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===xu)return n.RGB;if(i===Mi)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===yu)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===Ma||i===ba||i===Sa||i===Ta)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===vc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===Tc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===Tc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ec)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Vc||i===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:M1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kn(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new zu,d={},_=e.getContextAttributes(),T=null,M=null,C=[],w=[],E=new Wt,L=null,S=new En;S.viewport=new qe;let v=new En;v.viewport=new qe;let R=[S,v],U=new nc,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=C[k];return j===void 0&&(j=new no,C[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=C[k];return j===void 0&&(j=new no,C[k]=j),j.getGripSpace()},this.getHand=function(k){let j=C[k];return j===void 0&&(j=new no,C[k]=j),j.getHandSpace()};function Z(k){let j=w.indexOf(k.inputSource);if(j===-1)return;let mt=C[j];mt!==void 0&&(mt.update(k.inputSource,k.frame,c||o),mt.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",et);for(let k=0;k<C.length;k++){let j=w[k];j!==null&&(w[k]=null,C[k].disconnect(j))}B=null,G=null,m.reset();for(let k in d)delete d[k];t.setRenderTarget(T),h=null,p=null,f=null,s=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ct=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=_.stencil?fo:$r,Ct=_.stencil?uo:Ds);let Et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Xi(p.textureWidth,p.textureHeight,{format:Mi,type:Li,depthTexture:new ra(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Xi(h.framebufferWidth,h.framebufferHeight,{format:Mi,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(k){for(let j=0;j<k.removed.length;j++){let mt=k.removed[j],Ct=w.indexOf(mt);Ct>=0&&(w[Ct]=null,C[Ct].disconnect(mt))}for(let j=0;j<k.added.length;j++){let mt=k.added[j],Ct=w.indexOf(mt);if(Ct===-1){for(let Et=0;Et<C.length;Et++)if(Et>=w.length){w.push(mt),Ct=Et;break}else if(w[Et]===null){w[Et]=mt,Ct=Et;break}if(Ct===-1)break}let ot=C[Ct];ot&&ot.connect(mt)}}let W=new z,it=new z;function st(k,j,mt){W.setFromMatrixPosition(j.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);let Ct=W.distanceTo(it),ot=j.projectionMatrix.elements,Et=mt.projectionMatrix.elements,he=ot[14]/(ot[10]-1),I=ot[14]/(ot[10]+1),Ie=(ot[9]+1)/ot[5],jt=(ot[9]-1)/ot[5],Zt=(ot[8]-1)/ot[0],Lt=(Et[8]+1)/Et[0],Ve=he*Zt,Dt=he*Lt,re=Ct/(-Zt+Lt),_n=re*-Zt;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(_n),k.translateZ(re),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ot[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let je=he+re,A=I+re,y=Ve-_n,V=Dt+(Ct-_n),tt=Ie*I/A*je,rt=jt*I/A*je;k.projectionMatrix.makePerspective(y,V,tt,rt,je,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function _t(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,mt=k.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),U.near=v.near=S.near=j,U.far=v.far=S.far=mt,(B!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,G=U.far),U.layers.mask=k.layers.mask|6,S.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let Ct=k.parent,ot=U.cameras;_t(U,Ct);for(let Et=0;Et<ot.length;Et++)_t(ot[Et],Ct);ot.length===2?st(U,S,v):U.projectionMatrix.copy(S.projectionMatrix),qt(k,U,Ct)};function qt(k,j,mt){mt===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(mt.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(k){return d[k]};let Te=null;function Nt(k,j){if(u=j.getViewerPose(c||o),g=j,u!==null){let mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Ct=!1;mt.length!==U.cameras.length&&(U.cameras.length=0,Ct=!0);for(let I=0;I<mt.length;I++){let Ie=mt[I],jt=null;if(h!==null)jt=h.getViewport(Ie);else{let Lt=f.getViewSubImage(p,Ie);jt=Lt.viewport,I===0&&(t.setRenderTargetTextures(M,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(M))}let Zt=R[I];Zt===void 0&&(Zt=new En,Zt.layers.enable(I),Zt.viewport=new qe,R[I]=Zt),Zt.matrix.fromArray(Ie.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Ie.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(jt.x,jt.y,jt.width,jt.height),I===0&&(U.matrix.copy(Zt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ct===!0&&U.cameras.push(Zt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let I=f.getDepthInformation(mt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let I=0;I<mt.length;I++){let Ie=mt[I].camera;if(Ie){let jt=d[Ie];jt||(jt=new oa,d[Ie]=jt);let Zt=f.getCameraImage(Ie);jt.sourceTexture=Zt}}}}for(let mt=0;mt<C.length;mt++){let Ct=w[mt],ot=C[mt];Ct!==null&&ot!==void 0&&ot.update(Ct,j,c||o)}Te&&Te(k,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Qt=new dp;Qt.setAnimationLoop(Nt),this.setAnimationLoop=function(k){Te=k},this.dispose=function(){}}},ar=new kn,S1=new We;function T1(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Su(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Cn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Cn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),T=_.envMap,M=_.envMapRotation;T&&(m.envMap.value=T,ar.copy(M),ar.x*=-1,ar.y*=-1,ar.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(ar)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Cn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let M=T.program;i.uniformBlockBinding(_,M)}function c(_,T){let M=s[_.id];M===void 0&&(g(_),M=u(_),s[_.id]=M,_.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(_,C);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function u(_){let T=f();_.__bindingPointIndex=T;let M=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let T=s[_.id],M=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,E=M.length;w<E;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,v=L.length;S<v;S++){let R=L[S];if(h(R,w,S,C)===!0){let U=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Z=0;Z<B.length;Z++){let X=B[Z],et=x(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,U+G,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,G),G+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,M,C){let w=_.value,E=T+"_"+M;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let L=C[E];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[E]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(_){let T=_.uniforms,M=0,C=16;for(let E=0,L=T.length;E<L;E++){let S=Array.isArray(T[E])?T[E]:[T[E]];for(let v=0,R=S.length;v<R;v++){let U=S[v],B=Array.isArray(U.value)?U.value:[U.value];for(let G=0,Z=B.length;G<Z;G++){let X=B[G],et=x(X),W=M%C,it=W%et.boundary,st=W+it;M+=it,st!==0&&C-st<et.storage&&(M+=C-st),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=et.storage}}}let w=M%C;return w>0&&(M+=C-w),_.__size=M,_.__cache={},this}function x(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Qc=class{constructor(t={}){let{canvas:e=Bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=Un;let w=0,E=0,L=null,S=-1,v=null,R=new qe,U=new qe,B=null,G=new $t(0),Z=0,X=e.width,et=e.height,W=1,it=null,st=null,_t=new qe(0,0,X,et),qt=new qe(0,0,X,et),Te=!1,Nt=new ro,Qt=!1,k=!1,j=new We,mt=new z,Ct=new qe,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function he(){return L===null?W:1}let I=i;function Ie(b,F){return e.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",at,!1),I===null){let F="webgl2";if(I=Ie(F,b),I===null)throw Ie(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let jt,Zt,Lt,Ve,Dt,re,_n,je,A,y,V,tt,rt,Q,Bt,dt,Ut,Ft,ct,bt,Yt,Ot,vt,se;function N(){jt=new Gx(I),jt.init(),Ot=new v1(I,jt),Zt=new Fx(I,jt,t,Ot),Lt=new _1(I,jt),Zt.reversedDepthBuffer&&p&&Lt.buffers.depth.setReversed(!0),Ve=new qx(I),Dt=new r1,re=new y1(I,jt,Lt,Dt,Zt,Ot,Ve),_n=new Bx(M),je=new Hx(M),A=new Qm(I),vt=new Ux(I,A),y=new Wx(I,A,Ve,vt),V=new Zx(I,y,A,Ve),ct=new Yx(I,Zt,re),dt=new Ox(Dt),tt=new s1(M,_n,je,jt,Zt,vt,dt),rt=new T1(M,Dt),Q=new a1,Bt=new d1(jt),Ft=new Dx(M,_n,je,Lt,V,h,l),Ut=new g1(M,V,Zt),se=new w1(I,Ve,Zt,Lt),bt=new Nx(I,jt,Ve),Yt=new Xx(I,jt,Ve),Ve.programs=tt.programs,M.capabilities=Zt,M.extensions=jt,M.properties=Dt,M.renderLists=Q,M.shadowMap=Ut,M.state=Lt,M.info=Ve}N();let ht=new ku(M,I);this.xr=ht,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(X,et,!1))},this.getSize=function(b){return b.set(X,et)},this.setSize=function(b,F,q=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,et=F,e.width=Math.floor(b*W),e.height=Math.floor(F*W),q===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*W,et*W).floor()},this.setDrawingBufferSize=function(b,F,q){X=b,et=F,W=q,e.width=Math.floor(b*q),e.height=Math.floor(F*q),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(_t)},this.setViewport=function(b,F,q,Y){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,F,q,Y),Lt.viewport(R.copy(_t).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,F,q,Y){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,F,q,Y),Lt.scissor(U.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(b){Lt.setScissorTest(Te=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){st=b},this.getClearColor=function(b){return b.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,q=!0){let Y=0;if(b){let O=!1;if(L!==null){let lt=L.texture.format;O=lt===_c||lt===xc||lt===gc}if(O){let lt=L.texture.type,Mt=lt===Li||lt===Ds||lt===co||lt===uo||lt===pc||lt===mc,Rt=Ft.getClearColor(),wt=Ft.getClearAlpha(),Gt=Rt.r,Jt=Rt.g,zt=Rt.b;Mt?(g[0]=Gt,g[1]=Jt,g[2]=zt,g[3]=wt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Gt,x[1]=Jt,x[2]=zt,x[3]=wt,I.clearBufferiv(I.COLOR,0,x))}else Y|=I.COLOR_BUFFER_BIT}F&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ft.dispose(),Q.dispose(),Bt.dispose(),Dt.dispose(),_n.dispose(),je.dispose(),V.dispose(),vt.dispose(),se.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Hi),ht.removeEventListener("sessionend",bf),Gs.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=Ve.autoReset,F=Ut.enabled,q=Ut.autoUpdate,Y=Ut.needsUpdate,O=Ut.type;N(),Ve.autoReset=b,Ut.enabled=F,Ut.autoUpdate=q,Ut.needsUpdate=Y,Ut.type=O}function at(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let F=b.target;F.removeEventListener("dispose",nt),It(F)}function It(b){ne(b),Dt.remove(b)}function ne(b){let F=Dt.get(b).programs;F!==void 0&&(F.forEach(function(q){tt.releaseProgram(q)}),b.isShaderMaterial&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,q,Y,O,lt){F===null&&(F=ot);let Mt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=cm(b,F,q,Y,O);Lt.setMaterial(Y,Mt);let wt=q.index,Gt=1;if(Y.wireframe===!0){if(wt=y.getWireframeAttribute(q),wt===void 0)return;Gt=2}let Jt=q.drawRange,zt=q.attributes.position,ue=Jt.start*Gt,Ae=(Jt.start+Jt.count)*Gt;lt!==null&&(ue=Math.max(ue,lt.start*Gt),Ae=Math.min(Ae,(lt.start+lt.count)*Gt)),wt!==null?(ue=Math.max(ue,0),Ae=Math.min(Ae,wt.count)):zt!=null&&(ue=Math.max(ue,0),Ae=Math.min(Ae,zt.count));let Ze=Ae-ue;if(Ze<0||Ze===1/0)return;vt.setup(O,Y,Rt,q,wt);let Be,Re=bt;if(wt!==null&&(Be=A.get(wt),Re=Yt,Re.setIndex(Be)),O.isMesh)Y.wireframe===!0?(Lt.setLineWidth(Y.wireframeLinewidth*he()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if(O.isLine){let Ht=Y.linewidth;Ht===void 0&&(Ht=1),Lt.setLineWidth(Ht*he()),O.isLineSegments?Re.setMode(I.LINES):O.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else O.isPoints?Re.setMode(I.POINTS):O.isSprite&&Re.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))Re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ht=O._multiDrawStarts,He=O._multiDrawCounts,ye=O._multiDrawCount,ni=wt?A.get(wt).bytesPerElement:1,Rr=Dt.get(Y).currentProgram.getUniforms();for(let ii=0;ii<ye;ii++)Rr.setValue(I,"_gl_DrawID",ii),Re.render(Ht[ii]/ni,He[ii])}else if(O.isInstancedMesh)Re.renderInstances(ue,Ze,O.count);else if(q.isInstancedBufferGeometry){let Ht=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,He=Math.min(q.instanceCount,Ht);Re.renderInstances(ue,Ze,He)}else Re.render(ue,Ze)};function Pe(b,F,q){b.transparent===!0&&b.side===vi&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,ul(b,F,q),b.side=ls,b.needsUpdate=!0,ul(b,F,q),b.side=vi):ul(b,F,q)}this.compile=function(b,F,q=null){q===null&&(q=b),d=Bt.get(q),d.init(F),T.push(d),q.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),b!==q&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let Y=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let Rt=lt[Mt];Pe(Rt,q,O),Y.add(Rt)}else Pe(lt,q,O),Y.add(lt)}),d=T.pop(),Y},this.compileAsync=function(b,F,q=null){let Y=this.compile(b,F,q);return new Promise(O=>{function lt(){if(Y.forEach(function(Mt){Dt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){O(b);return}setTimeout(lt,10)}jt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let we=null;function ji(b){we&&we(b)}function Hi(){Gs.stop()}function bf(){Gs.start()}let Gs=new dp;Gs.setAnimationLoop(ji),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(b){we=b,ht.setAnimationLoop(b),b===null?Gs.stop():Gs.start()},ht.addEventListener("sessionstart",Hi),ht.addEventListener("sessionend",bf),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,L),d=Bt.get(b,T.length),d.init(F),T.push(d),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Nt.setFromProjectionMatrix(j,Ri,F.reversedDepth),k=this.localClippingEnabled,Qt=dt.init(this.clippingPlanes,k),m=Q.get(b,_.length),m.init(),_.push(m),ht.enabled===!0&&ht.isPresenting===!0){let lt=M.xr.getDepthSensingMesh();lt!==null&&Eh(lt,F,-1/0,M.sortObjects)}Eh(b,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(it,st),Et=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Et&&Ft.addToRenderList(m,b),this.info.render.frame++,Qt===!0&&dt.beginShadows();let q=d.state.shadowsArray;Ut.render(q,b,F),Qt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){let lt=F.cameras;if(O.length>0)for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){let wt=lt[Mt];Tf(Y,O,b,wt)}Et&&Ft.render(b);for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){let wt=lt[Mt];Sf(m,b,wt,wt.viewport)}}else O.length>0&&Tf(Y,O,b,F),Et&&Ft.render(b),Sf(m,b,F);L!==null&&E===0&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(M,b,F),vt.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(d=T[T.length-1],Qt===!0&&dt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Eh(b,F,q,Y){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Nt.intersectsSprite(b)){Y&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let Mt=V.update(b),Rt=b.material;Rt.visible&&m.push(b,Mt,Rt,q,Ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Nt.intersectsObject(b))){let Mt=V.update(b),Rt=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ct.copy(Mt.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(Rt)){let wt=Mt.groups;for(let Gt=0,Jt=wt.length;Gt<Jt;Gt++){let zt=wt[Gt],ue=Rt[zt.materialIndex];ue&&ue.visible&&m.push(b,Mt,ue,q,Ct.z,zt)}}else Rt.visible&&m.push(b,Mt,Rt,q,Ct.z,null)}}let lt=b.children;for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++)Eh(lt[Mt],F,q,Y)}function Sf(b,F,q,Y){let O=b.opaque,lt=b.transmissive,Mt=b.transparent;d.setupLightsView(q),Qt===!0&&dt.setGlobalState(M.clippingPlanes,q),Y&&Lt.viewport(R.copy(Y)),O.length>0&&hl(O,F,q),lt.length>0&&hl(lt,F,q),Mt.length>0&&hl(Mt,F,q),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Tf(b,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Xi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?ho:Li,minFilter:Ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let lt=d.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||R;lt.setSize(Mt.z*M.transmissionResolutionScale,Mt.w*M.transmissionResolutionScale);let Rt=M.getRenderTarget(),wt=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(lt),M.getClearColor(G),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Et&&Ft.render(q);let Jt=M.toneMapping;M.toneMapping=us;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),Qt===!0&&dt.setGlobalState(M.clippingPlanes,Y),hl(b,q,Y),re.updateMultisampleRenderTarget(lt),re.updateRenderTargetMipmap(lt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Ae=0,Ze=F.length;Ae<Ze;Ae++){let Be=F[Ae],Re=Be.object,Ht=Be.geometry,He=Be.material,ye=Be.group;if(He.side===vi&&Re.layers.test(Y.layers)){let ni=He.side;He.side=Cn,He.needsUpdate=!0,wf(Re,q,Y,Ht,He,ye),He.side=ni,He.needsUpdate=!0,ue=!0}}ue===!0&&(re.updateMultisampleRenderTarget(lt),re.updateRenderTargetMipmap(lt))}M.setRenderTarget(Rt,wt,Gt),M.setClearColor(G,Z),zt!==void 0&&(Y.viewport=zt),M.toneMapping=Jt}function hl(b,F,q){let Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=b.length;O<lt;O++){let Mt=b[O],Rt=Mt.object,wt=Mt.geometry,Gt=Mt.group,Jt=Mt.material;Jt.allowOverride===!0&&Y!==null&&(Jt=Y),Rt.layers.test(q.layers)&&wf(Rt,F,q,wt,Jt,Gt)}}function wf(b,F,q,Y,O,lt){b.onBeforeRender(M,F,q,Y,O,lt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(M,F,q,Y,b,lt),O.transparent===!0&&O.side===vi&&O.forceSinglePass===!1?(O.side=Cn,O.needsUpdate=!0,M.renderBufferDirect(q,F,Y,O,b,lt),O.side=ls,O.needsUpdate=!0,M.renderBufferDirect(q,F,Y,O,b,lt),O.side=vi):M.renderBufferDirect(q,F,Y,O,b,lt),b.onAfterRender(M,F,q,Y,O,lt)}function ul(b,F,q){F.isScene!==!0&&(F=ot);let Y=Dt.get(b),O=d.state.lights,lt=d.state.shadowsArray,Mt=O.state.version,Rt=tt.getParameters(b,O.state,lt,F,q),wt=tt.getProgramCacheKey(Rt),Gt=Y.programs;Y.environment=b.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(b.isMeshStandardMaterial?je:_n).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",nt),Gt=new Map,Y.programs=Gt);let Jt=Gt.get(wt);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===Mt)return Af(b,Rt),Jt}else Rt.uniforms=tt.getUniforms(b),b.onBeforeCompile(Rt,M),Jt=tt.acquireProgram(Rt,wt),Gt.set(wt,Jt),Y.uniforms=Rt.uniforms;let zt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=dt.uniform),Af(b,Rt),Y.needsLights=um(b),Y.lightsStateVersion=Mt,Y.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Ef(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=go.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Af(b,F){let q=Dt.get(b);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function cm(b,F,q,Y,O){F.isScene!==!0&&(F=ot),re.resetTextureUnits();let lt=F.fog,Mt=Y.isMeshStandardMaterial?F.environment:null,Rt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qs,wt=(Y.isMeshStandardMaterial?je:_n).get(Y.envMap||Mt),Gt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!q.morphAttributes.position,ue=!!q.morphAttributes.normal,Ae=!!q.morphAttributes.color,Ze=us;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ze=M.toneMapping);let Be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Re=Be!==void 0?Be.length:0,Ht=Dt.get(Y),He=d.state.lights;if(Qt===!0&&(k===!0||b!==v)){let On=b===v&&Y.id===S;dt.setState(Y,b,On)}let ye=!1;Y.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==He.state.version||Ht.outputColorSpace!==Rt||O.isBatchedMesh&&Ht.batching===!1||!O.isBatchedMesh&&Ht.batching===!0||O.isBatchedMesh&&Ht.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ht.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ht.instancing===!1||!O.isInstancedMesh&&Ht.instancing===!0||O.isSkinnedMesh&&Ht.skinning===!1||!O.isSkinnedMesh&&Ht.skinning===!0||O.isInstancedMesh&&Ht.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ht.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ht.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ht.instancingMorph===!1&&O.morphTexture!==null||Ht.envMap!==wt||Y.fog===!0&&Ht.fog!==lt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Jt||Ht.morphTargets!==zt||Ht.morphNormals!==ue||Ht.morphColors!==Ae||Ht.toneMapping!==Ze||Ht.morphTargetsCount!==Re)&&(ye=!0):(ye=!0,Ht.__version=Y.version);let ni=Ht.currentProgram;ye===!0&&(ni=ul(Y,F,O));let Rr=!1,ii=!1,Oo=!1,Ge=ni.getUniforms(),mi=Ht.uniforms;if(Lt.useProgram(ni.program)&&(Rr=!0,ii=!0,Oo=!0),Y.id!==S&&(S=Y.id,ii=!0),Rr||v!==b){Lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ge.setValue(I,"projectionMatrix",b.projectionMatrix),Ge.setValue(I,"viewMatrix",b.matrixWorldInverse);let $n=Ge.map.cameraPosition;$n!==void 0&&$n.setValue(I,mt.setFromMatrixPosition(b.matrixWorld)),Zt.logarithmicDepthBuffer&&Ge.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ge.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,ii=!0,Oo=!0)}if(O.isSkinnedMesh){Ge.setOptional(I,O,"bindMatrix"),Ge.setOptional(I,O,"bindMatrixInverse");let On=O.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ge.setValue(I,"boneTexture",On.boneTexture,re))}O.isBatchedMesh&&(Ge.setOptional(I,O,"batchingTexture"),Ge.setValue(I,"batchingTexture",O._matricesTexture,re),Ge.setOptional(I,O,"batchingIdTexture"),Ge.setValue(I,"batchingIdTexture",O._indirectTexture,re),Ge.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ge.setValue(I,"batchingColorTexture",O._colorsTexture,re));let gi=q.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ct.update(O,q,ni),(ii||Ht.receiveShadow!==O.receiveShadow)&&(Ht.receiveShadow=O.receiveShadow,Ge.setValue(I,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(mi.envMap.value=wt,mi.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(mi.envMapIntensity.value=F.environmentIntensity),ii&&(Ge.setValue(I,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&hm(mi,Oo),lt&&Y.fog===!0&&rt.refreshFogUniforms(mi,lt),rt.refreshMaterialUniforms(mi,Y,W,et,d.state.transmissionRenderTarget[b.id]),go.upload(I,Ef(Ht),mi,re)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(go.upload(I,Ef(Ht),mi,re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ge.setValue(I,"center",O.center),Ge.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ge.setValue(I,"normalMatrix",O.normalMatrix),Ge.setValue(I,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let On=Y.uniformsGroups;for(let $n=0,Ah=On.length;$n<Ah;$n++){let Ws=On[$n];se.update(Ws,ni),se.bind(Ws,ni)}}return ni}function hm(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function um(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,F,q){let Y=Dt.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=F,Dt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let q=Dt.get(b);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let fm=I.createFramebuffer();this.setRenderTarget=function(b,F=0,q=0){L=b,w=F,E=q;let Y=!0,O=null,lt=!1,Mt=!1;if(b){let wt=Dt.get(b);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)re.setupRenderTarget(b);else if(wt.__hasExternalTextures)re.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let zt=b.depthTexture;if(wt.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(b)}}let Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Mt=!0);let Jt=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Jt[F])?O=Jt[F][q]:O=Jt[F],lt=!0):b.samples>0&&re.useMultisampledRTT(b)===!1?O=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Jt)?O=Jt[q]:O=Jt,R.copy(b.viewport),U.copy(b.scissor),B=b.scissorTest}else R.copy(_t).multiplyScalar(W).floor(),U.copy(qt).multiplyScalar(W).floor(),B=Te;if(q!==0&&(O=fm),Lt.bindFramebuffer(I.FRAMEBUFFER,O)&&Y&&Lt.drawBuffers(b,O),Lt.viewport(R),Lt.scissor(U),Lt.setScissorTest(B),lt){let wt=Dt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,q)}else if(Mt){let wt=F;for(let Gt=0;Gt<b.textures.length;Gt++){let Jt=Dt.get(b.textures[Gt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Gt,Jt.__webglTexture,q,wt)}}else if(b!==null&&q!==0){let wt=Dt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(b,F,q,Y,O,lt,Mt,Rt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){Lt.bindFramebuffer(I.FRAMEBUFFER,wt);try{let Gt=b.textures[Rt],Jt=Gt.format,zt=Gt.type;if(!Zt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Y&&q>=0&&q<=b.height-O&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Rt),I.readPixels(F,q,Y,O,Ot.convert(Jt),Ot.convert(zt),lt))}finally{let Gt=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,F,q,Y,O,lt,Mt,Rt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt)if(F>=0&&F<=b.width-Y&&q>=0&&q<=b.height-O){Lt.bindFramebuffer(I.FRAMEBUFFER,wt);let Gt=b.textures[Rt],Jt=Gt.format,zt=Gt.type;if(!Zt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ue),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Rt),I.readPixels(F,q,Y,O,Ot.convert(Jt),Ot.convert(zt),0);let Ae=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Ae);let Ze=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zd(I,Ze,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(ue),I.deleteSync(Ze),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,q=0){let Y=Math.pow(2,-q),O=Math.floor(b.image.width*Y),lt=Math.floor(b.image.height*Y),Mt=F!==null?F.x:0,Rt=F!==null?F.y:0;re.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Mt,Rt,O,lt),Lt.unbindTexture()};let dm=I.createFramebuffer(),pm=I.createFramebuffer();this.copyTextureToTexture=function(b,F,q=null,Y=null,O=0,lt=null){lt===null&&(O!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let Mt,Rt,wt,Gt,Jt,zt,ue,Ae,Ze,Be=b.isCompressedTexture?b.mipmaps[lt]:b.image;if(q!==null)Mt=q.max.x-q.min.x,Rt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Gt=q.min.x,Jt=q.min.y,zt=q.isBox3?q.min.z:0;else{let gi=Math.pow(2,-O);Mt=Math.floor(Be.width*gi),Rt=Math.floor(Be.height*gi),b.isDataArrayTexture?wt=Be.depth:b.isData3DTexture?wt=Math.floor(Be.depth*gi):wt=1,Gt=0,Jt=0,zt=0}Y!==null?(ue=Y.x,Ae=Y.y,Ze=Y.z):(ue=0,Ae=0,Ze=0);let Re=Ot.convert(F.format),Ht=Ot.convert(F.type),He;F.isData3DTexture?(re.setTexture3D(F,0),He=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(re.setTexture2DArray(F,0),He=I.TEXTURE_2D_ARRAY):(re.setTexture2D(F,0),He=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let ye=I.getParameter(I.UNPACK_ROW_LENGTH),ni=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Rr=I.getParameter(I.UNPACK_SKIP_PIXELS),ii=I.getParameter(I.UNPACK_SKIP_ROWS),Oo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zt);let Ge=b.isDataArrayTexture||b.isData3DTexture,mi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let gi=Dt.get(b),On=Dt.get(F),$n=Dt.get(gi.__renderTarget),Ah=Dt.get(On.__renderTarget);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,$n.__webglFramebuffer),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ah.__webglFramebuffer);for(let Ws=0;Ws<wt;Ws++)Ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,O,zt+Ws),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,lt,Ze+Ws)),I.blitFramebuffer(Gt,Jt,Mt,Rt,ue,Ae,Mt,Rt,I.DEPTH_BUFFER_BIT,I.NEAREST);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Dt.has(b)){let gi=Dt.get(b),On=Dt.get(F);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,dm),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,pm);for(let $n=0;$n<wt;$n++)Ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gi.__webglTexture,O,zt+$n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gi.__webglTexture,O),mi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,On.__webglTexture,lt,Ze+$n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,On.__webglTexture,lt),O!==0?I.blitFramebuffer(Gt,Jt,Mt,Rt,ue,Ae,Mt,Rt,I.COLOR_BUFFER_BIT,I.NEAREST):mi?I.copyTexSubImage3D(He,lt,ue,Ae,Ze+$n,Gt,Jt,Mt,Rt):I.copyTexSubImage2D(He,lt,ue,Ae,Gt,Jt,Mt,Rt);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mi?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(He,lt,ue,Ae,Ze,Mt,Rt,wt,Re,Ht,Be.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(He,lt,ue,Ae,Ze,Mt,Rt,wt,Re,Be.data):I.texSubImage3D(He,lt,ue,Ae,Ze,Mt,Rt,wt,Re,Ht,Be):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,lt,ue,Ae,Mt,Rt,Re,Ht,Be.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,lt,ue,Ae,Be.width,Be.height,Re,Be.data):I.texSubImage2D(I.TEXTURE_2D,lt,ue,Ae,Mt,Rt,Re,Ht,Be);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ni),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rr),I.pixelStorei(I.UNPACK_SKIP_ROWS,ii),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oo),lt===0&&F.generateMipmaps&&I.generateMipmap(He),Lt.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?re.setTextureCube(b,0):b.isData3DTexture?re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?re.setTexture2DArray(b,0):re.setTexture2D(b,0),Lt.unbindTexture()},this.resetState=function(){w=0,E=0,L=null,Lt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Hu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Vn,c=0;for(let u=0;u<n.length;++u){let f=n[u],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let p=0;p<n.length;++p){let h=n[p].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[p].attributes.position.count}l.setIndex(f)}for(let u in r){let f=_p(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][p]);let g=_p(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function _p(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new vn(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let p=0,h=u.count;p<h;p++)for(let g=0;g<e;g++){let x=u.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var D=n=>document.getElementById(n),Qe=Math.PI,K=(n,t,e)=>Math.min(e,Math.max(t,n)),ae=(...n)=>new z(...n),St=(n,t,e)=>n+(t-n)*e,jn=new ea,A1=new En(43,1,.12,85),zs=C1();function C1(){let n=D("court"),t;try{if(t=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}),t)return new Qc({antialias:!0,context:t,canvas:n})}catch{let s=n.cloneNode(!1);n.replaceWith(s),n=s}let e=n.getContext("2d",{alpha:!1});if(!e)throw D("error").hidden=!1,Error("Canvas unavailable");document.body.classList.add("lite");let i=1;return{lite:!0,shadowMap:{},setPixelRatio(s){i=Math.min(2,s),this.setSize(innerWidth,innerHeight)},setSize(s,r){let o=Math.round(s*i),a=Math.round(r*i);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),e.setTransform(o/s,0,0,a/r,0,0)},render(){R1(e)}}}function R1(n){let t=innerWidth,e=innerHeight,i=xe===af,s=(m,d,_)=>Di(ae(m,d,_)),r=(m,d=0,_=0,T=0)=>Di(ae(d,_,T).applyMatrix4(m.matrixWorld)),o=(m,d,_)=>[St(m[0],d[0],_),St(m[1],d[1],_)];function a(m,d,_,T){n.beginPath(),n.moveTo(...m),n.lineTo(...d),n.lineWidth=T,n.strokeStyle=_,n.stroke()}function l(m,d,_,T,M=0){n.beginPath(),n.ellipse(...m,d,_,0,0,Qe*2),M?(n.lineWidth=M,n.strokeStyle=T,n.stroke()):(n.fillStyle=T,n.fill())}n.lineCap="round",n.lineJoin="round",n.fillStyle="#09677a",n.fillRect(0,0,t,e);let c=Mn.image;if(i&&c?.width){let m=Mn.repeat,d=Mn.offset;n.drawImage(c,-d.x*t/m.x,(m.y+d.y-1)*e/m.y,t/m.x,e/m.y)}else{c?.width&&n.drawImage(c,0,0,c.width,c.height*.29,0,0,t,e*.23),n.beginPath();for(let[m,d]of[[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9]])n.lineTo(...s(m,0,d));n.closePath(),n.fillStyle="#f29650",n.fill(),n.strokeStyle="white",n.lineWidth=2,n.stroke();for(let m of[-3,0,3])a(s(-4.5,0,m),s(4.5,0,m),"white",2)}let u=gn.filter(m=>m.r.visible).sort((m,d)=>i?m.x-d.x:m.z-d.z);for(let m of u){m.r.updateMatrixWorld(!0);let d=s(m.x,0,m.z),_=Math.max(7,Math.abs(d[1]-s(m.x,1,m.z)[1]));l(d,_*.55,_*.16,"#11132d45")}let f=le.position;l(s(f.x,0,f.z),6,2.5,"#11132d55");for(let m of[yo,ju,Qu,li,fr,Ra,Ia,Ca,ih]){if(!m.visible)continue;let{x:d,y:_,z:T}=m.position,M=m.geometry.parameters,C=M.outerRadius*m.scale.x,w=s(d,_,T),E=i?s(d,_,T+C):s(d+C,_,T),L=Math.max(2,Math.abs(w[0]-E[0]));l(w,L,L*(i?.36:.45),"#"+m.material.color.getHexString(),Math.max(1,L*(1-M.innerRadius/M.outerRadius)))}function p(){let m=(d,_)=>s(d,_,0);if(!i){for(let d=-20;d<=20;d++)a(m(d*.25,1.45),m(d*.25,2.4),"#03163355",.8);for(let d=1.45;d<2.4;d+=.15)a(m(-5,d),m(5,d),"#03163355",.8)}for(let d of[-5.2,5.2]){a(m(d,0),m(d,2.52),"#142757",8),a(m(d,0),m(d,2.5),"#1860c6",5),a(m(d,2.4),m(d,3.2),"white",2);for(let _=0;_<4;_++)a(m(d,2.4+_*.2),m(d,2.49+_*.2),"#ef2444",2)}a(m(-5.2,2.43),m(5.2,2.43),"#10254266",4),a(m(-5.2,2.43),m(5.2,2.43),"#fff",2)}function h(m){let d=s(m.x,0,m.z),_=Math.max(9,Math.abs(d[1]-s(m.x,1,m.z)[1])*m.height),T="#091536",M=m.s>0?"#164bb3":"#cc2032",C=m.s>0?"#70f1ff":"#ffba70",w="#"+cf[qn(m).id].toString(16),E=r(m.r),L=r(m.body,0,.46),S=r(m.body,0,.738,-.031),v=(X,et,W,it)=>{a(X,et,T,_*it+1.25),a(X,et,W,_*it)};for(let{thigh:X,shin:et,foot:W}of m.legs){let it=r(X),st=r(et),_t=r(W),qt=r(W,0,0,-.16);v(it,st,w,.14),a(it,o(it,st,.48),T,_*.22),a(o(it,st,.44),o(it,st,.48),C,_*.17),v(st,_t,w,.102),a(o(st,_t,.63),_t,"#f5faff",_*.112),a(o(it,st,.91),o(st,_t,.08),T,_*.152),v(_t,qt,"white",.116),a(_t,o(_t,qt,.39),M,_*.068)}let R=({arm:X,fore:et,hand:W})=>{let it=r(X),st=r(et),_t=r(W);v(it,st,w,.108),v(st,_t,w,.09),a(_t,r(W,0,-.093),w,_*.103),a(it,o(it,st,.4),M,_*.165),a(o(it,st,.42),o(it,st,.5),C,_*.133)},U=m.arms[0].arm.matrixWorld.elements[i?12:14]>m.arms[1].arm.matrixWorld.elements[i?12:14]?0:1;R(m.arms[1-U]),a(L,S,w,_*.183),v(E,L,M,.334),a(o(E,L,.16),L,M,_*.386),a(o(E,L,.02),o(E,L,.05),T,_*.36);let B=o(E,L,.62);n.font="bold "+Math.max(7,_*.251)+"px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="white",n.fillText([11,2,7,3,5,1][m.n],...B);let G=m.portrait.material,Z=G.map;Z?.image?(n.save(),n.translate(...S),n.rotate(-G.rotation),Z.repeat.x<0&&n.scale(-1,1),n.drawImage(Z.image,-_*.226,-_*.245,_*.452,_*.49),n.restore()):(l(S,_*.15,_*.18,w),l([S[0],S[1]-_*.12],_*.16,_*.09,T)),R(m.arms[U])}i&&p();for(let m of u)(i||m.z<0)&&h(m);if(!i){p();for(let m of u)m.z>=0&&h(m)}let g=Di(f),x=Math.max(4,e*.014);n.save(),n.translate(...g),n.rotate(le.rotation.x),l([0,0],x,x,"#ffe04d"),l([0,0],x,x,"#0b1840",1.2);for(let m=0;m<3;m++)n.rotate(2*Qe/3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(x*.3,-x*.6,0,-x*.85),n.lineWidth=x*.31,n.strokeStyle=m===0?"white":"#174dbc",n.stroke();n.restore()}var af=new En(36,1,.15,90),xe=af;jn.background=new $t(1055280);jn.fog=new ta(2437196,.004);var gs=new ao(16772569,2.05);gs.position.set(-6,14,4);var Fp=new ao(10803967,1.6);Fp.position.set(4,6,-6);jn.add(gs,Fp,new ma(16448255,16768974,1.53));function bi(n=jn,t=0,e=0,i=0){let s=new os;return n.add(s),s.position.set(t,e,i),s}function xs(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new sa(i);return s.colorSpace=Un,s.anisotropy=4,s}var el=n=>new Cs({color:n}),Do=(n,t=!1)=>new Cs({map:n,transparent:t,depthWrite:!t,side:vi}),Gu=new Map;function I1(n){return n.isMaterial?n:(Gu.has(n)||Gu.set(n,new er({color:n})),Gu.get(n))}var P1=new Rs,L1=new tr(1,8,6),D1=new tr(1,6,4),U1=new js(1,1);function ki(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new Kn(t,I1(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Hn=(n,t,e,i,s,r,o,a)=>ki(n,P1,t,e,i,s,r,o,a),ke=(n,t,e,i,s,r,o,a)=>ki(n,Math.max(r,o,a)<.082?D1:L1,t,e,i,s,r,o,a),Fa=(n,t,e,i,s,r,o)=>ki(n,U1,t,e,i,s,r,o),nl=(n,t,e,i,s,r,o)=>{let a=Fa(n,t,e,i,s,r,o);return a.rotation.x=-Qe/2,a};function Op(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)ki(n,Hu(i),e)}var $u=415,Fn=()=>($u=Math.imul(1664525,$u)+1013904223>>>0)/4294967296,hi=bi();function Aa(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return Do(xs(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var N1=zs.lite?null:xs(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+Fn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=Fn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*Fn(),o,.004,Fn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*Qe/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});nl(hi,Do(N1),0,0,0,20,30);var Mn=new da().load("/g0.webp");Mn.colorSpace=Un;Mn.wrapS=Jr;Mn.wrapT=Wi;var lf=hi.children[0];hi.remove(lf);jn.add(lf);var F1=new ha({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),Bp=nl(jn,F1,0,.008,0,20,30);Bp.receiveShadow=!0;zs.shadowMap.enabled=!0;zs.shadowMap.type=_a;gs.castShadow=!0;gs.position.set(-5,18,8);Object.assign(gs.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});gs.shadow.mapSize.set(1024,1024);gs.shadow.bias=-4e-4;gs.shadow.normalBias=.012;gs.shadow.radius=1.65;function O1(n){let t=ft||Se||!_e&&n>1.1;xe=t?af:A1,lf.visible=!t,Bp.visible=zs.shadowMap.enabled=!t&&Si!=="light";for(let a=0;a<4;a++)jn.getObjectByName("wall"+a).visible=!t&&a!==3;if(jn.background=t?Mn:new $t(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;Mn.repeat.set(s,1),Mn.offset.set((1-s)/2,0),xe.position.set(31,17.2,0),xe.lookAt(0,0,0),xe.updateMatrixWorld();let r=xe.position.length();xe.aspect=n,xe.fov=2*Math.atan(i/r)*180/Qe,xe.updateProjectionMatrix();let o=xe.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),!0}var B1=[Aa("///  COURT LEGACY","#fff","#12284c"),Aa("SKYLINE","#142849","#e7ffff"),Aa("V  /  LEAGUE","#fff","#075bab"),Aa("APEX   SPORT","#fff","#ef4b33")],yp=el(10091263),Va=el(16252927),vp=el(1451065),z1=xs(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*Qe),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+Fn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),Fn()<.11))continue;let c=o-40-Fn()*14,u=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(Fn()*8)];i(l,o-20,15,21,u),i(l,c+6,10,12,Fn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),Fn()<.23&&(n.fillStyle=u,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),k1=Do(z1),V1=Aa("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=bi();t.name="wall"+n,t.rotation.y=n===0?0:n===1?Qe/2:n===2?-Qe/2:Qe;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Hn(t,1124934,4*i,.47,e,4,.95,.24),Fa(t,B1[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Hn(t,vp,0,.75,e-1,38,1.5,.4),Hn(t,yp,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=Fa(t,k1,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Hn(t,vp,0,9.3,e-8.1,42,6,.4),Hn(t,yp,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Hn(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Hn(t,Va,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&Fa(t,V1,i*2.6,6.84,e-7.18,9.85,1.04);Op(t)}var H1=xs(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});Fa(hi,Do(H1,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Hn(hi,1132167,n*5.22,1.31,0,.27,2.62,.32),Hn(hi,1200841,5.22*n,.99,0,.35,1.99,.34),Hn(hi,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Hn(hi,931990,5.22*n,t,0,.37,.04,.355);Hn(hi,Va,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Hn(hi,t%2?Va:el(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Hn(hi,Va,0,2.4,0,10.4,.065,.055);Hn(hi,Va,0,1.44,0,10.4,.028,.026);Op(hi);var zp=Do(xs(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),G1=(n,t,e)=>new aa(n,t,e,8);function on(n,t,e,i,s,r,o,a,l=1){return ki(n,G1(r,o,a),t,e,i,s,1,1,l)}var yh=new er({vertexColors:!0});yh.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.405+.50*smoothstep(.72,.742,l)+.255*smoothstep(.977,.995,l)+.285*smoothstep(1.24,1.265,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.91)+rim*vec3(.11,.155,.24);
#include <opaque_fragment>`);var kp=new oi({side:Cn,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0062,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function Wu(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);s.index&&(s=s.toNonIndexed());let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new vn(r,3)),t.push(s),n.remove(i)}if(!t.length)return;let e=Hu(t);ki(n,e,yh).castShadow=!0,ki(n,e,kp)}var Us=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),Yn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],W1=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],hr=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],qn=n=>Us[Yn[n.s===1?0:1][n.n]],Ha=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],pe=(n,t)=>!ft&&n&&qn(n).id===t;function Rn(n){!ft&&sh(n.s)&&(uh=qn(n).name.split(" ")[0]+"\u3000/\u3000"+Ha[qn(n).id][0],Co=be+.87)}function De(n,t){return ft||!n?0:(qn(n).v[t]-80)/20}var cf=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function X1(n){if(n.worn===qn(n).id)return;n.worn=qn(n).id;let t=qn(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*De(n,0)),e,e*1.115);let i=new $t(cf[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0}function q1(n,t){let e=[],i=new $t(t);return n.traverse(s=>{if(s.material!==yh)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var Oe=!0,sn=0,In=0,hf=1,il=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],Y1=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],ci=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],oh=[],Z1=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),J1=["/g1.webp","/g2.webp","/g3.webp"],xS=Promise.all(J1.map(Z1)).then(async n=>{for(let t=0;t<20;t++){t&&t%2===0&&await new Promise(i=>setTimeout(i,0));let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=xs(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let u=c.getImageData(0,0,144,144),f=u.data;for(let p=0;p<f.length;p+=4){let h=f[p+1]-Math.max(f[p],f[p+2]);h>12&&(f[p+3]=Math.max(0,255-(h-12)*4),f[p+1]=Math.max(f[p],f[p+2]))}c.putImageData(u,0,0)});a.minFilter=lo;let l=a.clone();l.wrapS=Zr,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}oh.push(e),cn===t&&Oe&&sm()}Oe||wi()}),th=ae(),$1=ae(),_o=ae(),Mp=ae();function K1(n){if(Math.abs(n.z)>1.64)return;let t=n.r;Mp.set(0,.738,-.031).applyQuaternion(n.body.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let i=.29*n.height+.06-n.s*(Mp.z+t.position.z);i>0&&(t.position.z+=n.s*i,n.shade.position.z=t.position.z)}function Q1(n){if(oh.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;th.set(-Math.sin(r),0,-Math.cos(r)),_o.copy(xe.position).sub($1.set(n.x,1,n.z)),_o.y=0,_o.normalize();let o=_o.dot(th),a=th.x*_o.z-th.z*_o.x<0,l=o>.39?0:o>-.33?1:o>-.84?2:3;n.col!==void 0&&Math.abs(o-[.39,-.33,-.84][Math.min(n.col,l)])<.066&&(l=n.col),n.col=l;let c=s.material,u=qn(n).id;c.map||(c.needsUpdate=!0);let f=l===0?0:l===3?2:1;c.map=oh[u][f*2+Number(a)];let p=K((le.position.y-1.7)/Math.max(2.3,nn(n,le.position.x,le.position.z)),-.23,.45),h=e.rotation.x*.42+p+.076;n.run&&(h+=(.17-.27*pt(-.09,.12,n.run.time))*pt(-.45,-.27,n.run.time)*(1-pt(.23,.38,n.run.time))),c.rotation=(a?-1:1)*h*(l===3?.12:l===0?.72:1),s.position.set(0,.738,-.031)}function j1(n,t,e,i,s){let r=t===4,o=new $t(i),a=xs(512,512,(h,g,x)=>{h.fillStyle="#"+o.getHexString(),h.fillRect(0,0,g,x);let m=(_,...T)=>{h.beginPath();for(let M=0;M<T.length;M+=2)h.lineTo(T[M],T[M+1]);h.closePath(),h.fillStyle=_,h.fill()},d="#"+new $t(s).getHexString();for(let _ of[128,384])h.save(),h.translate(_,0),m("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),m(d,-40,0,-4,110,-13,296,-54,470,-5,398,18,253,21,102,46,0),m(d,22,194,44,99,57,76,26,202,15,320),m("#ffffff8c",-58,11,-45,18,-35,102),m("#16294a80",-64,440,4,375,-16,419,-49,464),h.restore();for(let _ of[0,256,512]){h.save(),h.translate(_,0);for(let T of[1,-1])h.save(),h.scale(T,1),m(d,23,25,97,49,105,66,35,41),m("#08153668",95,91,70,158,50,190,76,172),m("#09154169",95,184,45,256,97,202),m("#05123a80",110,274,50,391,-7,422,74,362),m("#05123a63",99,328,87,393,17,464,100,415),m("#f4faff73",28,430,96,385,87,401),m("#ffffff65",45,116,66,56,73,78),m("#07183859",96,456,-8,491,55,468),h.restore();h.fillStyle=r&&e>0?"#103574":"white",h.textAlign="center",h.font="900 32px Arial",h.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),h.font="900 184px Arial",h.fillText([11,2,7,3,5,1][t],0,316,125),h.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new la(l.map(([h,g])=>new Wt(h,g)),24),u=c.attributes.position,f=c.attributes.uv;for(let h=0;h<u.count;h++){let g=u.getX(h),x=u.getY(h),m=u.getZ(h);f.setY(h,(x+.015)/.571),m*=.68+.085*Math.sin(22*x+3*g)*K((.24-x)*7,0,1),u.setXYZ(h,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),m)}c.computeVertexNormals();let p=new er({map:a});p.onBeforeCompile=yh.onBeforeCompile,ki(n,c,p).castShadow=!0,ki(n,c,kp)}function ty(n,t,e,i){let s=bi(),r=bi(s),o=bi(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1589936:14229294,u=t===4?2313114:15922943,f=1122622,p=bi(r),h=new ia(new so({alphaTest:.42,transparent:!1,depthWrite:!0,fog:!1}));h.scale.set(.39,.419,1),h.visible=!1,r.add(h),on(p,a,0,.591,0,.069,.077,.15),on(p,u,0,.555,0,.089,.116,.032,.84),ke(p,f,0,-.035,0,.177,.121,.128),ke(o,a,0,0,-.01,.111,.138,.111),ke(o,l,0,.064,.003,.12,.101,.128),ke(o,l,0,.009,.061,.11,.107,.069);for(let d=0;d<9;d++)ke(o,l,(Fn()-.5)*.158,.123+Fn()*.035,(Fn()-.5)*.146,.045,.043,.06).rotation.z=Fn()-.5;for(let d=0;d<13;d++){let _=d*2.4+.14*t,T=d%3===0?.138:.102,M=on(o,d%3===1?l+1052952:l,Math.sin(_)*.082,.1+Fn()*.036,Math.cos(_)*.087,.002,.048,T);M.rotation.z=-Math.sin(_)*.95+.21,M.rotation.x=Math.cos(_)*.95}o.scale.setScalar(1.17),ke(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let d of[-1,1]){ke(o,a,d*.108,-.008,0,.02,.036,.024),ke(o,16777215,d*.043,.001,-.113,.024,.013,.007),ke(o,1451064,d*.042,0,-.12,.012,.015,.005),ke(o,l,d*.043,.021,-.119,.025,.006,.007).rotation.z=.21*d;let _=bi(r,d*.196,.46,0),T=bi(_,0,-.305,0);ke(_,c,0,0,0,.086,.087,.086),on(_,c,0,-.05,0,.085,.079,.133),on(_,u,0,-.124,0,.08,.08,.022),on(_,a,0,-.219,0,.063,.046,.18),ke(_,a,d*.008,-.199,-.008,.057,.081,.059),on(_,c,0,-.104,0,.087,.081,.017),ke(_,a,0,-.302,0,.046,.05,.046),on(T,t%3===2?f:a,0,-.135,0,.052,.034,.27),on(T,16251385,0,-.242,0,.039,.038,.04);let M=bi(T,0,-.276,0);ke(M,a,0,-.049,-.005,.044,.086,.027);for(let L=0;L<4;L++){let S=ke(M,a,(L-1.5)*.019,-.111,0,.01,.04-Math.abs(L-1.5)*.004,.012);S.rotation.z=(L-1.5)*.105}ke(M,a,-d*.04,-.06,-.01,.016,.041,.018).rotation.z=-d*.55;let C=bi(s,d*.096,-.016,0),w=bi(C,0,-.436,0);on(C,f,0,-.09,0,.099,.107,.238,1.17),on(C,u,0,-.21,0,.108,.108,.016,1.17),on(C,a,0,-.307,0,.088,.062,.19),ke(C,f,0,-.427,-.007,.071,.116,.078),on(w,a,0,-.169,0,.065,.043,.3),on(w,15134972,0,-.316,0,.055,.045,.17),on(w,f,0,-.264,0,.055,.055,.02);let E=bi(w,0,-.413,0);ke(E,16054271,0,.008,-.054,.067,.065,.136),ke(E,f,0,-.029,-.056,.07,.031,.142),ke(E,u,0,.014,-.013,.071,.034,.062),ke(C,a,d*.005,-.286,0,.086,.114,.082),on(C,f,0,-.112,0,.117,.107,.176,1.19),on(C,f,0,-.426,0,.073,.07,.146,1.15),on(C,3029850,0,-.37,0,.074,.074,.014,1.17),ke(w,a,0,-.147,.012,.058,.095,.064),on(w,16448250,0,-.305,0,.055,.046,.2),on(w,c,0,-.23,0,.057,.056,.014),ke(E,15659767,0,-.028,-.059,.073,.021,.144),ke(E,f,d*.057,.012,-.055,.015,.017,.076).rotation.x=-.27,ke(E,c,d*.063,.021,-.01,.01,.015,.044);for(let L of[_,T,M,C,w,E])Wu(L);g.push({arm:_,fore:T,hand:M,u:d}),x.push({thigh:C,shin:w,foot:E,u:d})}Wu(p),Wu(o),j1(p,t,n,c,u);let m=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(m*1.115,m,m*1.13),{r:s,body:r,head:o,portrait:h,arms:g,legs:x,paint:q1(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:m,shade:nl(jn,zp,e,.014,i,1.48,.92),step:Fn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}$u=415;var gn=[];for(let n of[1,-1])for(let t=0;t<6;t++)gn.push(ty(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var ps,Mo=!0,Ku;function uf(){if(Mo)try{if(!ps){ps=new AudioContext,Ku=ps.createBuffer(1,ps.sampleRate,ps.sampleRate);let n=Ku.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}ps.state==="suspended"&&ps.resume()}catch{}}addEventListener("pointerdown",uf,{capture:!0});addEventListener("keydown",uf,{capture:!0});function ks(n){if(!ps||!Mo||ft)return;let t=ps,e=t.currentTime;function i(a,l,c,u=1,f=0,p=1){let h=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),m=e+f;h.buffer=Ku,h.loop=!0,g.type="bandpass",g.Q.value=p,g.frequency.setValueAtTime(a,m),g.frequency.exponentialRampToValueAtTime(a*u,m+l),x.gain.setValueAtTime(1e-4,m),x.gain.exponentialRampToValueAtTime(c,m+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,m+l),h.connect(g).connect(x).connect(t.destination),h.start(m),h.stop(m+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="floor"){i(390,.21,.34,.38,0,2),i(1600,.075,.3,.3);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var tn=null,ey=[],Ki=0,un=1,Oa=!0,ur=D("effects"),ff=ur.getContext("2d");function ds(n,t){ks(n);let e=n==="smash"||n==="block";tn={pos:le.position.clone(),c:t>0?"#47edff":"#ff7948",t:be,big:e},e&&!ft&&(Ki=.037)}function Di(n){let t=n.clone().project(xe);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}function ny(){let n=ff,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(P==="serve"||P==="point"||!J)&&(ey.length=0);let[s,r]=Di(le.position);if(J&&P!=="point"){let u=[s,r];n.lineCap="round";let f=J,p=ae();for(let h=1;h<=13;h++){let g=(f.t-h*.009)/f.d;if(g<0)break;p.lerpVectors(f.from,f.to,g),p.y+=4.905*f.d*f.d*g*(1-g)*f.gravity;let x=Di(p);n.globalAlpha=.48*(1-h/14),n.strokeStyle=P==="dig"?ut<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-h)),n.beginPath(),n.moveTo(...u),n.lineTo(...x),n.stroke(),u=x}n.globalAlpha=1}if(Ly(),ft&&hn===3&&Yy(n),!ft&&!_e&&P==="hit"&&H.jump>.15){let[u,f]=Di(ae(H.x,H.jump+1.48,H.z)),p=H.s*i;n.save(),n.globalAlpha=Math.min(.78,H.jump),n.strokeStyle=H.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let h=0;h<4;h++)n.lineWidth=i*(1.3+h*.55),n.beginPath(),n.moveTo(u-20*p,f+h*8*i),n.quadraticCurveTo(u-(39+h*6)*p,f+(h*13+6)*i,u-(57+h*8)*p,f+(h*13+49)*i),n.stroke();n.restore()}if(!tn||ft)return;if(tn.ground){let u=(be-tn.t)/.36;if(u>=1)return;let[f,p]=Di(tn.pos);n.save(),n.globalAlpha=(1-u)**2,n.lineWidth=3.5*i,n.strokeStyle="#ffe878",n.beginPath(),n.ellipse(f,p,(12+u*84)*i,(6+u*36)*i,0,0,2*Qe),n.stroke(),n.restore();return}let o=(be-tn.t)/(tn.big?.29:.18);if(o>=1)return;let[a,l]=Di(tn.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=tn.clean?"#fff5ab":tn.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(tn.big?68:32),0,2*Qe),n.stroke();let c=tn.big?16:10;for(let u=0;u<c;u++){n.rotate(2*Qe/c);let f=(tn.big?44:15)*i*(.54+Math.sin(u*21)**2)*(.5+o);n.fillStyle=u%3?tn.c:"#fff",n.beginPath(),n.moveTo(f,-2*i),n.lineTo(f*(1.6+Math.cos(u*7)*.59),0),n.lineTo(f,2*i),n.fill()}if(tn.big&&!ft){n.globalAlpha=.35*(1-o);for(let u=0;u<46;u++){n.rotate(2*Qe/46);let f=(.4+.15*Math.cos(u*43)+o*.13)*t;n.fillStyle="#fff",n.beginPath(),n.moveTo(f,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6),n.fill()}}n.restore()}function pt(n,t,e){let i=K((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Ni(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(f,p){if(f===0||f===t.length-1)return 0;let h=t[f-1],g=t[f],x=t[f+1],m=(g[p]-h[p])/(g[0]-h[0]),d=(x[p]-g[p])/(x[0]-g[0]);return m*d<=0?0:2*m*d/(m+d)}let u=[];for(let f=1;f<i.length;f++)u.push((2*l-3*a+1)*i[f]+(l-2*a+o)*r*c(e,f)+(-2*l+3*a)*s[f]+(l-a)*r*c(e+1,f));return u}function iy(n){let t=J.to.x-n.s*.207,e=J.to.z*n.s+.488,i=K(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-xt,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:xt,approachTime:xt,automatic:!Jn(n)||sn===1,contact:J.to.clone(),gap:i,velocity:.91,yaw:n.yaw,inX:n.vx,inZ:n.vz},n.run.automatic&&Vp(n,n.run),n.tip=!te(n.s)&&Ui}function Vp(n,t){let e=Math.max(.02,t.duration-.4),i=(t.depth+.364)*n.s-n.z,s=t.lane-n.x,r=Math.min(1,e*6.2/Math.max(.001,Math.hypot(s,i)));t.lane=n.x+s*r,t.depth=(n.z+i*r)*n.s-.364,J.back&&t.depth+.364<3.14&&(t.footFault=!0),t.inX=K(n.vx,-4.8,4.8),t.inZ=K(n.vz,-5.6,5.6)}function sy(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,n.vx=n.vz=0,!1;if(r||Iy(n,e,i),!e.automatic)return Cy(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.duration,c=e.lane,u=e.depth,f=e.velocity;if(i<-.4){let h=Math.max(.02,l-.4),g=K((i+l)/h,0,1),x=g*(1-g)*(1-g)*h,m=g*g*(g-1)*h,d=g*g*(3-2*g),_=.09*Math.sin(Qe*g)**2;n.x=St(e.fromX,c,d)+x*e.inX+_*s,n.z=St(e.fromZ,s*(u+.364),d)+x*e.inZ-m*f*s}else n.x=c,n.z=s*(u-(i<.374?i*f:.374*f+.102*pt(.374,.573,i))+.148*pt(.562,.741,i));n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let p=Math.hypot(n.vx,n.vz);n.spd=St(n.spd,K(p/6.9,0,1),t*18),n.step+=t*Math.min(25,p*3.88),n.yaw=St(e.yaw,0,pt(-e.duration,Math.max(-.52,-e.duration+.11),i))+.17*Math.sin(Qe*K((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*De(n,0)),i>=.422&&i-t<.422&&ks("shoe"),e.automatic}function ry(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,u=s.gap,f=n.s*n.z-s.depth,p=c?Ni(t,[[-1.03,u+.08,0],[-.887,u+.065,0],[-.727,(u+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Ni(t,[[-1.03,u-.12,0],[-.86,u-.34,.07],[-.807,u-.46,0],[-.699,u-.46,0],[-.596,(u-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),h=(p[0]-f)/n.height,g=.063-e+.016+p[1]/n.height,x=Ni(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),m=pt(-.444,-.369,t),d=pt(c?.379:.366,c?.442:.423,t);t>.25&&(h=((c?-.293:-.566)-f)/n.height,g=.063-e+.016+(c?.038:0)*(1-d));let _=m*(1-d),T=K(St(h,x[1],_),-.54,.61),M=St(g,x[0],_),C=l*(.127+.079*pt(.16,.45,t));t>.442&&c&&(T+=.048*pt(.55,.706,t));let w=ae(C,M,T),E=K(w.length(),.08,.8489);w.normalize();let L=ae(.26*l,0,-1);L.addScaledVector(w,-L.dot(w)).normalize();let S=(E*E+.436**2-.413**2)/(2*E),v=w.clone().multiplyScalar(S).addScaledVector(L,Math.sqrt(Math.max(0,.436**2-S*S))),R=ae(0,-1,0),U=new Je().setFromUnitVectors(R,v.clone().normalize()),B=new Je().setFromUnitVectors(R,w.multiplyScalar(E).sub(v).normalize()),G=new Je().setFromEuler(new kn(x[2]*_-l*.005,-l*.135,0));r.quaternion.slerp(U,i),o.quaternion.slerp(U.clone().invert().multiply(B),i),a.quaternion.slerp(B.invert().multiply(G),i)}}var oy=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.477,.664,-.486,.249,-.037],[.535,.568,-.63,.168,-.064],[.61,.626,-.517,.115,-.032],[.68,.726,-.354,.104,.014],[.737,.737,-.326,.096,0]],ay=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.056,-.13,.102,-.54,-.48],[.139,-.353,-.241,-.36,-.42],[.235,-.357,-.394,-.118,-.18],[.338,-.159,-.479,.062,.013],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],ly=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function cy(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[u,f,p,h]=Ni(t,c?ay:ly),g=ae(u,f,p);if(c){let S=pt(-.066,-.008,t)*(1-pt(.002,n.tip?.143:.059,t)),v=n.run.contact.clone().sub(n.r.position);if(v.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),v.y-=.185,v.z+=.088,g.lerp(v,S),n.tip){let R=pt(-.044,.052,t)*(1-pt(.079,.31,t));g.lerp(ae(.013,.41,-.354),R*.88*pt(.004,.105,t)),h=St(h,-.08,R)}}let x=K(g.length(),.072,.5808),m=g.normalize(),d=c?pt(-.362,-.16,t)*(1-pt(-.013,.112,t)):0,_=ae(l*.5,-.28,1).lerp(ae(.83,-.24,.78),d);_.addScaledVector(m,-m.dot(_)).normalize();let T=(.305**2-.276**2+x*x)/(2*x),M=m.clone().multiplyScalar(T).addScaledVector(_,Math.sqrt(Math.max(0,.305**2-T*T))),C=m.multiplyScalar(x).sub(M).normalize(),w=ae(0,-1,0),E=new Je().setFromUnitVectors(w,M.normalize().applyQuaternion(s)),L=new Je().setFromUnitVectors(w,C.applyQuaternion(s));r.quaternion.slerp(E,e),o.quaternion.slerp(E.invert().multiply(L),e),a.rotation.set(h*e,0,0)}}function vh(n,t,e,i){n.contact={kind:t,at:be+e,spot:i.clone(),push:0,wide:!1,started:be,delay:0,side:K((i.x-n.x)*n.s/1.3,-1,1)}}function hy(n){let t=n.contact;if(!t||n.run)return null;let e=be-t.at,i=t.kind==="dig",s=t.kind==="set",r=t.kind==="block",o=(r&&te(n.s)?Math.max(1-pt(-.401,-.23,e),t.active?pt(t.command,t.command+.127,be):0):1)*pt(i?-.405:s?-.545:-.67,i?-.18:s?-.205:-.41,e)*(1-pt(r?.49:i?.27:.24,r?.758:i?.62:.53,e));if(r&&!t.active&&te(n.s)&&e>-.23||!o)return null;let a=n.dive*pt(-.21,-.013,e)*(1-pt(.13,.46,e)),l=K(t.side,-1,1),c=i?Ni(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):s?Ni(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Ni(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[u,f,p]=c,h=0,g=0;return i&&(u-=a*.108,f-=a*.265,g=-l*.16-a*l*.155,h=-l*.245+t.push*.135*pt(.01,.23,e),p+=.064*a),s&&(h=-t.push*.409*pt(-.087,.16,e),g=-t.push*.116*pt(-.02,.105,e)),r&&(g=-.078*l,h=-.082*l),{c:t,t:e,weight:o,height:u,tilt:f,stance:p,turn:h,lean:g,low:a}}function Xu(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u}=n,f=t.body.quaternion.clone().invert(),p=a.position.clone().applyQuaternion(t.body.quaternion),h=e.sub(p),g=K(h.length(),.054,.58098);h.normalize(),i.addScaledVector(h,-i.dot(h)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),m=h.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),d=h.multiplyScalar(g).sub(m),_=ae(0,-1,0),T=new Je().setFromUnitVectors(_,m.normalize().applyQuaternion(f)),M=new Je().setFromUnitVectors(_,d.normalize().applyQuaternion(f)),C=new Je().setFromUnitVectors(_,s.normalize().applyQuaternion(f)),w=a.quaternion.clone(),E=w.clone().multiply(l.quaternion);function L(U,B){let G=_.clone().applyQuaternion(U),Z=_.clone().applyQuaternion(B),X=new Je().setFromUnitVectors(G,Z);return new Je().slerp(X,r).multiply(U)}let S=L(w,T),v=L(E,M),R=L(E.clone().multiply(c.quaternion),C);a.quaternion.copy(S),l.quaternion.copy(S).invert().multiply(v),c.quaternion.copy(v).invert().multiply(R),c.scale.set(1+r*o,.99,1)}function uy(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,u,f]=Ni(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),p=K(o.x,-.29,.29),h=ae(l*c+p*.53+r*i.side*.11,u,-.02+f-.13*r),g=ae(l*.038+p,o.y-.19,K(o.z-.174,-1.06,-.63));h.lerp(g,pt(-.145,-.021,e)*(1-pt(.015,.161,e)));let x=ae(-l*.055,.036+u*.5,-.234);Xu(a,n,h,ae(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,u,f]=Ni(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),p=pt(-.027,.155,e)*(1-pt(.217,.425,e)),h=ae(l*c+p*i.push*.289,u,f),g=ae(l*.12+K(o.x,-.123,.123),K(o.y-.223,.708,.946),K(o.z+.016,-.34,-.126));h.lerp(g,pt(-.105,-.031,e)*(1-pt(-.008,.085,e))),Xu(a,n,h,ae(l*.72,-.92,.37),ae(-l*.056+p*i.push*.134,.12,-.035-.051*p),s,.29)}else{let[c,u,f]=Ni(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),p=pt(-.2,-.012,e)*(1-pt(.13,.3,e)),h=K(o.x,-.216,.216)*p,g=ae(l*(c+(i.wide?.098:-.084)*p)+h,u-.066*p,f-.13*p);Xu(a,n,g,ae(l,.087,-.48),ae(l*.011,.149,-.028-.135*p),s,.53)}}}function fy(n){let t=n.contact;if(!t)return;let e=be-t.at;if(e>.78){n.contact=null;return}if(t.kind==="block"){let i=t.active||!te(n.s),s=e-t.delay,r=i?Math.max(0,4.905*(s+.385)*(.415-s)):0,o=t.active?pt(t.command,t.command+(pe(n,15)?.145:.215),be):1;n.jump=r*(t.active?1.07:1.02)*o*(1+.072*De(n,4))}else t.kind==="set"&&(n.jump=Math.max(0,4.905*(e+.069)*(.224-e)))}function dr(n,t,e,i){n.role=t,n.tx=K(e,-4.26,4.26),n.tz=n.s*K(i,.42,8.87)}function Le(n,t,e,i){dr(n,t,e*n.s,i)}function dy(n,t,e,i,s){if(Bi())return Sy(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=dn(n).filter(c=>c!==t&&c!==e&&c.n<3);Le(e,"cover",r-o*1.64,2.61);for(let c of a)Le(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=dn(n).filter(c=>c.n>=3).sort((c,u)=>Math.abs(c.hx-i)-Math.abs(u.hx-i));Le(l[0],"short",r*.9+o*.5,s?4.05:3.64),Le(l[1],"deep",r*.36,5.53),Le(l[2],"deep",-o*2.42,6.72)}function Hp(n,t){let e=[1,2,0].map(i=>fn(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&be-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function Gp(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=Hp(n,t),l=dn(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,u)=>nn(c,e,i)-nn(u,e,i))[0];for(let c of dn(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let u=c.hx*n;c===a?Le(c,"setter",r*.12+.48,1.48+K((o-5)*.1,0,.5)):wn()&&c.n===3?Le(c,"deep",r*.24,7.3):c===l?Le(c,"backup",r+(u>r?1.33:-1.33),K(o+1.72,2.28,8.63)):c.n<3?Le(c,"approach",u*1.15,3.77):Le(c,"balance",u*.855+r*.147,K(5.33+.22*o,4,7.58))}if(Bi())return qp(-n,-r);for(let c of dn(-n)){let u=c.hx*c.s;c.n<3?Le(c,"read",u*.827-.16*r,1.23+.19*Math.abs(u)):Le(c,"base",u-.105*r,c.n===4?6.86:5.39)}}function py(n,t,e,i,s){let r=i*n;for(let o of dn(n)){if(o===e){o.role="setter";continue}if(wn()&&o.n===3){Le(o,"pipe",-.32,5.62);continue}let a=o.hx*n;o.n<3?Le(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?Le(o,"balance",a*.77+r*.23,5.44):Le(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(Bi())return qp(-n,-r);for(let o of dn(-n)){let a=o.hx*o.s;o.n<3?Le(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):Le(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function my(n,t,e){let i=t,s=e;if(!n.run&&n!==H&&n!==Xt&&n!==Me){let r=J?pt(.16,.86,J.t/J.d):0;if(P==="hit")n.role==="short"||n.role==="cover"?(i+=K(J.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==ut&&(i+=K(Ye-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r);else if((P==="dig"||P==="set")&&(n.role==="read"&&(i+=K(le.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=K(le.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r),P==="dig"&&n.s===ut&&(n.role==="backup"||n.role==="deep"||n.role==="approach"))){let o=(n.tz-H.tz)*n.s,a=n.tx-H.tx;if(Math.abs(o)<1.1&&Math.abs(a)<2.15){let l=H.tz*n.s>6.75?-1:1;s+=l*(1.44-o*l)*pt(0,.42,J.t/J.d)}}}return[i,s]}function gy(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=K((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),u=a<.24&&i<.78||a<.2&&Oi>=3&&i<.93||te(-n)&&ve?.q>.86&&a<.47,f=K(t-c*(.76+.06*Math.min(4,Oi))+l*.91,-4.14,4.14),p=(u?.96:2.15+.81*a+.31*Math.abs(Math.sin(Oi*1.8)))*n,h=u?.234:.475+.118*a+.086*i;Vi[-n].soft=0,P="rebound",Pn(t,2.94,0,.128),ut=n,J.blockReturn={s:n,x:f,z:p,dt:h,steep:u,blocker:o,hitter:H},o.contact&&o.contact.spot.set(t,2.94,0)}function xy(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(ce&&!ft){P="drop",Pn(e,.14,i,.33);return}let a=dn(t).filter(p=>p!==o&&!p.run&&p.jump<.08).map(p=>{let h=p.role==="cover"||p.role==="short",g=h?.042:.133,x=nn(p,e,i+t*.76),m=(s-g-.076)*5.4+.58-x;return{p,travel:x,slack:m,latency:g}}).sort((p,h)=>h.slack-p.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){P="drop",Pn(e,.14,i,s+.095);return}let{p:l,slack:c,travel:u,latency:f}=a[0];Mh(),ut=t,H=l,$e=t===1?l:fn(1,1),Xt=Me=ve=null,P="dig",l.dive=K(.92-c*.62,.18,1),l.delay=f,l.tx=e,l.tz=i+t*(.84+.102*l.dive),Ao=.75,Gp(t,l,e,i,"cover"),Pn(e,.84,i,s),J.kind="cover",J.pressure=-c,J.attacker=o,vh(l,"dig",s,J.to),xn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function _y(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.spd,c=K(l*1.6,0,1),u=n.r,f=(o*n.vx-a*n.vz)/Math.max(1,n.spd*6.9),p=(a*n.vx+o*n.vz)/Math.max(1,n.spd*6.9);for(let{u:h,thigh:g,shin:x,foot:m}of n.legs){let d=n.step+(h>0?Qe:0),_=(d/(Qe*2)%1+1)%1,T=.41,M=K((_-T)/(1-T),0,1),C=Math.sin(M*Qe)*c*.195,w=c*(_<T?.5-_/T:M*M*(3-2*M)-.5)*.68,E=h*(s*(1-c*.64))+w*f,L=h*(.136+.05*Math.sin(n.n*8))*(1-c)+w*p,S=.064-t+.016+C;if(n.contact?.kind==="dig"){let Ct=u.position.x-n.x,ot=u.position.z-n.z,Et=(h===1?.65:.36)/n.height;E-=(o*Ct-a*ot)*Et,L-=(a*Ct+o*ot)*Et}let v=K(e*2.3,0,1),R=n.contact?.kind==="block",U=n.contact?.kind==="dig";E+=h*.065*n.brake,L-=h*.039*n.brake,U&&(L+=h*K(be-n.contact.at+.32,0,.32)*.29),E=St(E,h*.11,v),S=St(S,R?-.807:-.637+h*.052,v),L=St(L,R?.085:.29+.17*h,v);let B=Math.hypot(E,S,L),G=K(B,.05,.848),Z=E/B,X=S/B,et=L/B,W=Math.sin(.37*h),it=-.94,st=W*Z+it*et,_t=W-st*Z,qt=-st*X,Te=it-st*et,Nt=(G*G+.436**2-.413**2)/(2*G),Qt=Math.sqrt(Math.max(0,.436**2-Nt*Nt))/Math.hypot(_t,qt,Te),k=ae(Nt*Z+Qt*_t,Nt*X+Qt*qt,Nt*et+Qt*Te),j=ae(0,-1,0),mt=new Je().setFromUnitVectors(j,ae(Z*G,X*G,et*G).sub(k).normalize());g.quaternion.setFromUnitVectors(j,k.normalize()),x.quaternion.copy(g.quaternion).invert().multiply(mt),m.quaternion.copy(mt).invert().multiply(new Je().setFromEuler(new kn(-C*2.1-.81*v,-h*.165,0)))}}function yy(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=K(n.spd,0,1),u=n.jump,f=k=>{let j=K(k,0,1);return j*j*(3-2*j)},p=(k,j)=>f(1-Math.abs(a)/(a<0?k:j)),h=l==="dig"?p(.29,.42):0,g=l==="set"?p(.35,.34):0,x=l==="hit"?p(.4,.41):0,m=l==="block"?f((a+.368)/.246)*(1-f((a-.115)/.34)):0,d=l==="hold"?1:0;n.contact&&(h=0,g=0,m=0);let _=l==="hit"||l==="block"&&!n.contact?f(1-Math.abs(Math.abs(a)-.41)/.18):0,T=h*n.dive,M=n.alert??0,C=P==="point"?f((1.85-di)*3):0,w=K(.32+.205*n.brake+n.readiness*.176+M*.15+.07*Math.sin(n.n*3.75)+.35*T+_*.44+.12*c+.35*h+.044*Math.sin(be*3+n.n*2)-u*.69-.35*d-.2*g-C*.33,0,1),E=.29+.71*w,L=.155+.318*w,S=f((a+.15)/.31);s.rotation.x=-.135-.26*T-w*.72-.32*h+.167*g+.16*m+.14*d+(.46-S*(n.tip?.39:.78))*x+.07*c*Math.sin(n.step*2),s.rotation.y=x*St(-.83,.74,S)+.2*Math.sin(n.step)*c+n.s*.115*(1-x),s.rotation.z=K(-n.vx*.027*t+n.sway,-.285,.285)+x*.1,r.rotation.x=-s.rotation.x*.73+.08+K((le.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62+K(n.turnSpeed*.046,-.27,.27),e.rotation.y=(t===1?0:Qe)+n.yaw;let v=.083+.84*Math.cos(E)*Math.cos(L)-.032*c*Math.cos(2*n.step)-.1*c;v=St(v,.908,f(u*1.9));let R=n.run?.time??9,U=n.run?pt(-n.run.approachTime,Math.max(-.73,-n.run.approachTime+.13),R)*(1-pt(.561,.734,R)):0;if(U){let[k,j,mt,Ct]=Ni(R,oy);if(!te(t)&&!ce&&P==="hit"&&H===n&&ee?.attack){let ot=pt(-1,-.54,R)*(1-pt(-.25,-.068,R)),Et=ee.attack===3?0:(ee.attack===1?1:-1)*Math.sign(J.to.x||t)*t;mt-=Et*.38*ot,Ct-=Et*.115*ot,Ui&&(j+=.114*ot)}if(n.tip){let ot=pt(-.04,.078,R)*(1-pt(.093,.344,R));j+=.18*ot,mt-=.33*ot}v=St(v,k,U),s.rotation.set(St(s.rotation.x,j,U),St(s.rotation.y,mt,U),St(s.rotation.z,Ct,U),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let k of n.arms)k.hand.scale.setScalar(1);let B=hy(n);if(B){let{weight:k,height:j,tilt:mt,turn:Ct,lean:ot,stance:Et}=B;v=St(v,j,k),L=St(L,Et,k),s.rotation.set(St(s.rotation.x,mt,k),St(s.rotation.y,Ct,k),St(s.rotation.z,ot,k),"ZXY"),r.rotation.x=St(r.rotation.x,-s.rotation.x*.84+K((le.position.y-1.28)*.18,-.15,.29),k),r.rotation.y=St(r.rotation.y,-s.rotation.y*.44,k)}let G=n===Xt&&P==="hit"&&ee?.choice?(ee.choice===1?1:-1)*Math.sign(J.to.x||ut)*n.s*pt(0,.24,me-xt)*(1-pt(-.39,-.105,-xt)):0;G&&(s.rotation.z-=.22*G,s.rotation.y-=.27*G,r.rotation.y+=.18*G,L+=Math.abs(G)*.069);let Z=(1-U)*(1-(B?.weight||0))*(1-C)*(1-d)*(1-Math.max(h,g,m,x)),X=(n.prepare||0)*Z,et=(n.opening||0)*Z,W=(n.covering||0)*Z,it=n.hx*t>=0?1:-1;if(X+et+W>.001){let k=K((n.x-le.position.x)*t*.38,-1,1),j=X*k*.86+et*it*.64;s.rotation.y+=j,r.rotation.y-=j*.44;let mt=X*.31+et*.13-W*.063;s.rotation.x+=mt,r.rotation.x-=mt*.71,v+=X*(.869-.055*c-v)+et*(.81-.075*c-v)+W*(.682-.05*c-v),L=K(L-.105*X+.081*W,.125,.48)}let st=n.s===Ke,_t=(n.n+Fe[0]+2*Fe[1])%4,qt=1.85-di-.065*((n.n+1)%4),Nt=C*(1-U)*(1-(B?.weight||0))*(1-pt(0,.16,u))*pt(.09,.37,qt)*(1-pt(1.03,1.64,qt)),Qt=Nt*pt(.24,.46,qt)*(1-pt(.55,.84,qt));if(Nt&&(v+=st?.035*Nt-.049*Qt:-.074*Nt,s.rotation.x+=st?.18*Nt-.27*Qt:-.22*Nt,s.rotation.z+=(n.n%2?1:-1)*(st?.105*Qt:.065*Nt),r.rotation.x+=st?.11*Nt-.19*Qt:-.33*Nt,r.rotation.y+=K(n.x*t*.16,-.45,.45)*Nt,_t===3&&(s.rotation.y+=.48*Nt,s.rotation.x-=st?.27*Qt:.19*Nt),!st&&_t===1&&(v-=.09*Nt,s.rotation.x-=.28*Nt,r.rotation.x+=.13*Nt),st&&_t===2&&(s.rotation.z+=.16*Qt,r.rotation.y-=.26*Nt)),e.position.set(n.x,o*v+u,n.z),B?.c.kind==="dig"){let k=B.t,j=B.c.spot,mt=j.x-n.x,Ct=j.z+.827*t-n.z,ot=pt(-.217,-.013,k)*(1-pt(.027,.287,k)),Et=Math.min(1,(n.dive?.56:.38)/Math.max(.01,Math.hypot(mt,Ct)));e.position.x+=mt*Et*ot,e.position.z+=Ct*Et*ot}n.shade.position.set(e.position.x,.018,e.position.z),_y(n,v,u,E,L),U&&(n.run.automatic||n.run.plant)&&ry(n,R,v,U);for(let{u:k,arm:j,fore:mt}of i){let Ct=c*(1-(B?.weight||0)),ot=-.11+.14*k+.42*w+k*Math.sin(n.step)*Ct*.79,Et=k*(.22+.28*w),he=.64+.23*k+.48*Ct;if(X+et+W>.001){let I=k*Math.sin(n.step)*Ct;ot+=X*(.36+.11*k+.26*I-ot)+et*(-.63+.38*I+.14*it*k-ot)+W*(.05+.24*I-ot),he+=X*(2.08-.17*Ct-he)+et*(.46+.25*Ct-he)+W*(.4-he),Et+=X*(k*.17-Et)+et*(k*.29-Et)+W*(k*.79-Et)}if(h&&(ot=St(ot,2.32+.32*T,h),Et=St(Et,-k*.31,h),he*=1-h),g||m){let I=Math.max(g,m);ot=St(ot,2.69+.18*m,I),he=St(he,.47-.33*m,I),Et=St(Et,-k*.145,I)}if(x){let I=f((a+.115)/.227),Ie=n.tip?f((a+.095)/.135):0,jt=St(3.88,1.41,I)+Ie*.98*f((a+.04)/.17);ot=St(ot,k===1?jt:2.58-I*2.62,Math.min(1,x*1.45)),he=St(he,k===1?1.42*(1-f((a+.15)/.14)):.26,x),Et=St(Et,k===1?.04:-.94,x)}if(_&&a<0&&(ot=St(ot,l==="block"?.38:-1.02,_),he=St(he,l==="block"?1.58:.16,_)),d&&(ot=k===-1?1.05:.075,he=k===-1?.62:.55,Et=-k*.13),Nt){let I=st&&(_t===0||k===(_t===1?1:-1));ot=St(ot,I?2.54:st?.35:-.32,Nt)-(I?1.36:0)*Qt,he=St(he,I?.58:st?1.21:.24,Nt)+(I?1.31:0)*Qt,Et=St(Et,k*(I?.55:st?.34:.105),Nt),_t===3&&st?(ot=St(ot,.62+.44*Qt,Nt),Et=St(Et,k*.46,Nt),he=St(he,1.86,Nt)):!st&&_t===2&&k===1&&(ot=St(ot,1.18,Nt),he=St(he,2.09,Nt),Et=St(Et,-.12,Nt))}j.rotation.set(ot,0,Et,"ZXY"),mt.rotation.x=he,mt.rotation.y=mt.rotation.z=0,n.arms[k>0?1:0].hand.rotation.set(0,0,0)}if(B&&uy(n,B),G)for(let k of i)k.arm.rotation.z+=.174*G;U&&cy(n,R,U)}var vy=xs(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),le=ki(jn,new tr(.173,24,18),new ua({map:vy})),My=nl(jn,zp,0,.025,0,.58,.48);function _s(n,t,e){let i=ki(jn,new ca(t,e,64),el(n));return i.rotation.x=-Qe/2,i}var qu=nl(jn,Do(xs(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),Ca=_s(16055807,.29,.347),ih=_s(1109759,.04,.22),Qu=_s(16734538,.53,.6),yo=_s(65522,.53,.6),ju=_s(11796476,.6,.63),Ra=_s(16772685,.41,.48),Ia=_s(16777215,.66,.7),li=_s(16711676,.44,.5),fr=_s(16772152,.11,.26),ft=!1,ce=!1,Fi=0,Me=null,Tt=null,Ui=!1,pr="",Vi,Ga,Eo;function df(){Eo={1:2,"-1":1},Ga={1:0,"-1":0},Vi={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}df();var Vt=null,Pt=1,Se=!1,Er=0,vr=!1,Qi="",ui=null,mr=!1,So,ah,Ba=[],sh=n=>Se?Pt===n:te(n),Kt=!1,Xt=null,ve=null,te=n=>n===1||Kt||Se,be=0,Ne=!1,_e=innerWidth/innerHeight<=1.1,Wa=!1,P,ut,$e,H,Ke=1,Fe=[0,0],xt=0,me=0,Xa=null,J=null,di=0,qa=0,kt=null,Oi=0,Ye=0,ti=!1,Zn=0,lh=!1,Mr=0,To={x:0,z:0},en={},bn=1,Ao=0,Ue=0,sl=0,de=null,Ya=0,Za=null;function Uo(){Ya=0,Zn=0}function ch(){return de?.name==="serveLane"||Ka()?.serve&&de.moved||Za!==null}function Wp(){return!Tt||ch()||Ya<.28}async function by(){if(!(!navigator.maxTouchPoints||!bp.orientation?.lock))try{!document.fullscreenElement&&document.fullscreenEnabled&&await document.documentElement.requestFullscreen({navigationUI:"hide"}),await bp.orientation.lock("landscape")}catch{}}var bp=window.screen;for(let n of["cpuGame","join","make","kickoff"])D(n).addEventListener("click",by);var Tn=()=>!Kt&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),wo=!1,ei=!0,rl=!1,hh=0,ee=null,uh="",Co=-1,Ro=()=>Qn?3:ei?4:6,wn=()=>ei&&!Qn&&!ft,Wn=()=>rl&&!ft,Qn=!1,fi=1,gr=!1,Fs=()=>gr&&!ft,Bi=()=>(Qn||ei)&&!ft,dn=n=>gn.filter(t=>t.s===n&&(!Bi()||t.n<Ro())),fn=(n,t)=>gn[(n===1?0:6)+t],nn=(n,t,e)=>Math.hypot(n.x-t,n.z-e),fh=n=>fn(n,wn()&&!ce?Eo[n]:Bi()?2:5);function Xp(){for(let n of gn){X1(n);let t=Bi(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<Ro(),wn()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function qp(n,t){for(let e of dn(n)){let i=e.hx*n;e.n===1?Le(e,"read",t*.19,1.27):wn()&&e.n===3?Le(e,"deep",t*.21,7.45):Le(e,"base",i*.91+t*.095,(wn()?4.72:5.77)+.27*Math.sign(i*t))}}function Sy(n,t,e,i){let s=n*i,r=Math.sign(s||1);if(wn()&&t.n===3){Le(e,"cover",r*1.23,1.86);for(let a of dn(n))a!==t&&a!==e&&Le(a,"deep",a.n===0||a.n===1&&e.n===2?-2.28:2.36,a.n===0||a.n===1&&e.n===2?5.15:6.57);return}Le(e,"cover",s*.78-.51*r,2.83);let o=dn(n).find(a=>a!==e&&a!==t);Le(o,"deep",-.9*r+.22*s,5.34);for(let a of dn(n))a!==e&&a!==t&&a!==o&&Le(a,"deep",s*.38,7.38)}function Ty(n){let t=dn(n).filter(e=>e!==Xt).sort((e,i)=>e.x-i.x);if(wn()){t.forEach((e,i)=>dr(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*Ye,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)dr(t[e],"base",(e?2.02:-2.02)+.108*Ye,5.84-.32*Math.sign((e?1:-1)*Ye))}function Sp(n,t,e,i=!1,s=null){return dn(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>nn(r,t,e)-nn(o,t,e))[0]}function wy(n=1){if(n<0)return{x:+!!en.ArrowRight-!!en.ArrowLeft,z:+!!en.ArrowDown-!!en.ArrowUp};let t=To.x+ +!!(en.KeyD||!Kt&&en.ArrowRight)-+!!(en.KeyA||!Kt&&en.ArrowLeft),e=To.z+ +!!(en.KeyS||!Kt&&en.ArrowDown)-+!!(en.KeyW||!Kt&&en.ArrowUp);return{x:K(t,-1,1),z:K(e,-1,1)}}function Os(n=1){if(Se&&vr)return Vt.axes[n===1?0:1];let t=wy(Se?1:n);return _e?t:{x:t.z,z:-t.x}}function xn(n,t=.65){D("flash").textContent=n,qa=t}function Xn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&P==="throw"?.58:.86}function br(){Sn=null,Se&&Er++,Th=!1,de=null,Ue=0,sl=0,Za=null,Uo(),ee=null,Co=-1,Xp(),Me=Tt=null,pr="",tn=null,Ki=0,ve=Xt=null,ut=Ke,H=fh(Ke),$e=Ke===1?H:fn(1,Bi()?1:4);for(let n of gn)n.role="base",n.contact=null,n.readiness=0,n.prepare=n.s!==Ke&&n.n===1?1:0,n.opening=n.covering=0,n.alert=n.s===Ke?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.brake=n.turnSpeed=n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Xn(n,"",2);H.z=H.tz=Ke*9.42,H.x=H.tx=-2.36,Xn(H,"hold"),P="serve",xt=me=1.35,J=kt=null,Oi=0,bn=1,Zn=0,Ao=0,D("s1").textContent=Ke===1?"\u25CF":"",D("s2").textContent=Ke===-1?"\u25CF":""}function tf(){if(Wn()){Ke=-1,br();let e=fh(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Xn(e,"",2);let i=fn(-1,1);i.x=-.54,i.z=-1.54,H=i;for(let s of[0,2])fn(-1,s).z=-3.64;le.position.set(-.54,2.11,-1.3),ef(-1,i,1,Fi%2?.92:-.92,!1),Fi++;return}br(),Ke=ut=1;let n=fn(1,1);n.x=.54,n.z=1.54,H=n;let t=fh(1);t.x=t.hx,t.z=t.hz,Xn(t,"",2);for(let e of[0,2])fn(1,e).z=3.64;if(le.position.set(.54,2.11,1.3),ef(1,n,1,ft?.92:hf*.92,wo&&!ft),Fi++,!J.quick){J.d=me=xt=pe(n,1)?1.68:1.44,J.gravity=pe(n,1)?.67:.7;for(let e of[Xt,Me])e&&(e.contact.at=be+me+(e===Xt?.085:.126))}}function Ji(n,t){wn()&&!ce&&n!==Ke&&(Eo[n]=(Eo[n]+1)%4);for(let e of gn)e.tx=e.x,e.tz=e.z;Sn=null,ks("point"),Fe[n===1?0:1]++,D("a").textContent=Fe[0],D("b").textContent=Fe[1],P="point",Ke=n,di=1.85,kt=null,J=null,xn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,di),Mr=.18}function Pn(n,t,e,i){Sn=null,de=null,Th=!1,Se&&Er++,J={from:le.position.clone(),to:ae(n,t,e),d:i,t:0,gravity:P==="dig"&&Ao>.4&&i<1.1?.76:1},me=xt=i,kt=null}function Mh(){for(let n of gn)n.role="base",n.tx=n.hx,n.tz=n.hz}function Yp(n,t,e,i,s,r="serve"){let o=Xt,a=Me,l=r==="tip",c=H,u=te(n),f=Vi[n],p=l&&f.soft>0||r==="spike"&&Math.abs(f.x-t)<.8&&f.hard>0,h=r==="serve"?.09:l?.498:.163;u||(h+=.045*(1-un)-(p?.115:0)),u&&(h*=.39);let g=!u&&!ft&&r==="serve",x=K((s-.53)*1.85+(1.2-i)*.78,0,1.28);g&&(h+=.115+.145*x);let m=dn(n).map(E=>{let S=(E===o||E===a)&&E.jump>.05?l?.685:.49:0,v=nn(E,t,e+n*.821),R=Math.max(h,S);return{p:E,travel:v,latency:R,cost:v+R*5.7}}).sort((E,L)=>E.cost-L.cost),d=r==="spike"&&ee?.side===n&&ee.choice&&te(n)?Math.abs(ee.openX-t)<1.72?ee.coverer:Math.abs(t)<1.25?ee.deep:null:null,_=d&&m.find(E=>E.p===d&&!E.p.run&&E.p.jump<.05&&E.travel<Math.min((i-E.latency)*6.1+.73,1.48+.32*De(E.p,2)+.23*Number(pe(E.p,16))-.53*pt(.82,1,s))),T=_||m.find(E=>!E.p.run&&E.p.jump<.05)||m[0];P="dig",ut=n,ve=Xt=Me=null,Mh();for(let E of gn)E.delay=0;H=T.p,H.dive=0,H.delay=T.latency,H.tx=t,H.tz=e+.827*n,$e=n===1?H:fn(1,1),Ao=s;let M=Math.max(0,i-T.latency-.073),C=M*(5.32+un*.38)+.61,w=T.travel-C;if(w-=.31*De(H,2)+.26*De(H,5),r==="spike"&&pe(H,16)&&(w-=.6),r==="spike"&&!u&&!ft){let E=K((i-.33)*4,0,1),L=K((s-.63)*3.4,0,1),S=K(.43+.24*un+.26*De(H,2)+(p?.36:0)+(pe(H,16)?.22:0),.29,1.5),v=Math.abs(t)>.64&&Math.abs(t)<1.22,R=S+E*.53+.46*(1-L)-(v&&!p?.22*L:0);w=Math.max(w,T.travel-R+.29*L+.64*pt(4,12,Oi)*L)}if(!u&&w>-.08&&(H.dive=.85,H.tz+=.128*n),r!=="serve"&&(f.soft=l?Math.min(3,f.soft+1):0,f.hard=l?0:Math.abs(f.x-t)<.8?f.hard+1:1,f.x=t),Gp(n,H,t,e,r),Pn(t,.84,e,i),vh(H,"dig",i,J.to),J.help=!!_,J.kind=r,J.pressure=w,J.prepared=p,J.attacker=c,g){let E=K((T.travel-.55)/Math.max(.45,i-T.latency),0,3.6);J.load=x*(.46+.2*E-.215*De(H,2)-.05*(un-1))}if(r==="tip"){let E=Math.abs(J.from.z)/(Math.abs(J.from.z)+Math.abs(e));J.gravity=Math.max(1.18,(3.29-St(J.from.y,.84,E))/(4.905*i*i*E*(1-E)))}}function Ey(n,t,e){Ue=0,P="set",bn=e,H=dn(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||Hp(n,t),Mh();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));!te(n)&&!ft&&e<.5&&(i+=K(t.x,-3,3)*(.5-e),s+=n*3.8*(.5-e)),H.tx=i,H.tz=s+.223*n,$e=n===1?H:fn(1,1),py(n,t,H,i,s),t.contact&&(t.contact.push=K((i-t.x)*t.s/3,-1,1)),Pn(i,2.1,s,1.22+.12*e),vh(H,"set",me,J.to)}function ef(n,t,e,i,s,r=!1){r=r&&wn()&&t.n!==3,Mh(),bn=(bn+e)/2,pe(t,8)&&Math.abs(i)>.24&&(bn=Math.max(bn,.995),Rn(t)),P="hit";let o=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===o&&(o=t.n===1?t.x>1?0:2:1),r&&(o=3),H=fn(n,o),H.tip=!1;let a=r?.48*n:H.hx+.17*n,l=n*(r?2.58+.28*(1-bn):1.04+.8*(1-bn));H.tx=a-.21*n,H.tz=l+.35*n,Ye=a*.91,t.contact&&(t.contact.push=K((a-t.x)*t.s/2.51,-1,1)),dy(n,H,t,a,s),Xt=Bi()?fn(-n,1):Sp(-n,Ye,-n*.5,!0),$e=n===1?H:Xt,ve=null;let c=Vi[-n],u=c.soft>=1;Xt.tx=Ye,Xt.tz=-n*.625,!te(-n)&&c.hard>0&&(Xt.tx=K(Ye+(c.x-Ye)*.155,-4.1,4.1)),Me=!Bi()&&!s&&!u?Sp(-n,Ye,-n*.53,!0,Xt):null,Me&&(Me.tx=Xt.tx-Math.sign(Ye||1)*.9,Me.tz=-n*.65);for(let h of dn(-n))h===Xt||h===Me||(h.n<3?(h.tz=-n*(u?2.2:3.79),h.tx=h.hx*.82+Ye*.17):(h.tz=-n*(u?5.1:6.63+Math.cos(h.n*2.1)*.55),h.tx=h.hx*.99+.11*Ye));Bi()&&Ty(-n),In=0,Tt=null,Ui=!te(n)&&Math.random()<(c.soft?.11:.28);let f=s?Jn(H)?1.12:.94:Jn(H)?1.42:1.215;if(ft||(f+=.066*De(t,3)),!s&&pe(t,1)&&(f+=.33,Rn(t)),s&&pe(t,3)&&(f-=.19,Rn(t)),r){let h=nn(H,a-.207*n,l+.852*n);f=Math.max(s?1.21:1.51,h/5.18+.49)}Wn()&&(f=1.68);let p=ft?3.08:3.08+(H.height-1.057)*1.5+.062*De(H,0);Pn(a,p,l,f),J.gravity=.92*Math.pow((!s&&pe(t,1)?1.39:1.215)/f,2)*(s?.64:1);for(let h of[Xt,Me])h&&(h.role="block",vh(h,"block",me+(h===Xt?.085:.126),ae(h.tx,2.94,0)));J.quick=s,J.back=r,Ry(n)}function Jn(n){return!ft&&te(n.s)&&fi!==2}function dh(n){return n===Xt?{x:Ye,z:n.s*.63}:P==="hit"?{x:J.to.x-.207*n.s,z:J.to.z+.66*n.s}:{x:n.tx,z:n.tz}}function Ay(n,t){if(!t&&n===Xt&&P==="hit"&&ee?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Os(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=dh(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),u=P==="hit"&&n===H,f=u?.42:n===Xt?.27:P==="set"?.09:.035,p=a*e+l*i>0;if(fi===1&&c<=(u&&sn===2?.73:.62)&&xt<f+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(fi===1&&P==="dig"&&p&&c<1.45&&s>.145){let x=(a*e+l*i)/(c*s),m=pt(.35,.86,x)*(1-pt(.5,1.45,c))*.68;e=St(e,a*s/c,m),i=St(i,l*s/c,m)}if(P==="dig"&&kt&&xt<.235){let x=kt.soft?pe(n,18)?2.55:1.91:.81;if(c<x&&(kt.soft||fi===1&&p)){let m=Math.min(1,1.85/Math.max(.01,c));return[a*m,l*m]}}if(P==="set"&&xt<.34&&c<.47)return[0,0];if(fi===1&&c<.125&&p)return[0,0];let g=p&&fi===1?K((c-.12)*(P==="dig"?1.28:1.8),.04,1):1;return[e*r*g,i*r*g]}function Cy(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){J?.back&&P==="hit"&&n===H&&n.z*s<3.14&&(t.footFault=!0);let c=K(n.vx*.112,-.2,.2),u=K(n.vz*.115,-.28,.28),f=t.lane-n.x-c,p=t.depth*s-n.z-u,h=Math.hypot(f,p);if(fi===1&&h<(sn===2?.83:.78)){let g=Math.min(.58/Math.max(.01,h),1);c+=f*g,u+=p*g}t.plant={x:n.x,z:n.z,vx:c,vz:u,yaw:n.yaw},t.depth=(n.z+u)*s}let r=t.plant,o=K((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=K(r.x+r.vx*o*2,-4.78,4.78),n.z=s*K(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-pt(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*De(n,0)),e>=.422&&e-i<.422&&ks("shoe"),!0}function Sr(n,t){let e=Math.sign(J.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:te(t)?-.98*e:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function pf(n,t){if(!ee||ee.side!==t||ve||n<1||n>2||xt<.09)return;let e=Sr(n,ut),i=Sr(3-n,ut),s=Math.abs(J.to.z)/(Math.abs(J.to.z)+Math.abs(e.z));if(Xt.tx=Ye=St(J.to.x,e.x,s),!te(t)&&!ft){let f=Vi[t],h=(f.hard>0&&Math.abs(f.x-e.x)<1.45?.04:.144)*K(1.04-.135*un-.15*De(Xt,4),.5,1.32);Xt.tx=Ye+=h*Math.sin(2.71*Oi+.73*J.to.x+1.43*(Fe[0]+Fe[1])+n)}Xt.contact&&(Xt.contact.spot.x=Ye),Me&&(Me.tx=Ye-Math.sign(Ye||1)*.91,Me.contact&&(Me.contact.spot.x=Me.tx));let r=dn(t).filter(f=>f!==Xt&&f!==Me),o=(f,p)=>r.sort((h,g)=>nn(h,f,p*t)-nn(g,f,p*t)).shift(),a=o(i.x,Math.abs(i.z)),l=Vi[t],c=te(t)||l.hard&&Math.abs(l.x-i.x)<1;dr(a,"seam",i.x*(c?.84:.61),c?Math.abs(i.z)-.13:6.15);let u=null;r.length>1&&(u=o(0,7.55),dr(u,"deep",-.14*i.x,7.48)),r.length&&dr(o(J.to.x,3.25),"short",J.to.x*.67,3.16),r.length&&dr(r.shift(),"base",-i.x*.79,5.77),Object.assign(ee,{choice:n,coverer:a,deep:u,openX:i.x})}function Ry(n){if(ft)return;let t=Wn()&&hh<2?hh+1:Math.random()<.5?1:2;if(ee={side:-n,choice:0,attack:!Wn()&&!te(n)&&Math.random()<.2?3:t},Wn()&&(Ui=!1),!te(n)&&!ft&&!ce){let e=Ga[-n],i=e&&Math.random()<.69?3-e:t,r=dn(-n).filter(o=>o!==Xt&&o!==Me).some(o=>Math.abs(o.z)<3.6);Ui=Math.random()<(Vi[-n].soft?.055:r?.09:.24),ee.attack=Math.random()<.17?3:i,ee.cut=!Ui&&Math.random()<.42,ee.drive=!Ui&&bn>.59&&Math.random()<.15+un*.265}if(!te(-n)&&!ce&&Bi()){let e=Vi[-n];pf(e.hard>0&&Math.random()<.7?e.x*J.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function Tr(n,t=ut){if(Se&&!vr){if(!Vt||Vt.finished||P!=="hit")return;if(t=Pt,ut!==Pt){n<=2&&!ve&&(Vt.wall=n);return}}if(!ft&&!Ne&&!Oe&&P==="hit"&&te(t)&&ut===-t)return pf(n,t);!ft&&!Ne&&!Oe&&P==="hit"&&te(t)&&ut===t&&!kt&&(In=n,Tt=Sr(n,t))}function Iy(n,t,e){if(ft||!Jn(n)||sn!==0||P!=="hit"||n!==H||e>=-.425)return;let i=Os(n.s),s=t.lane-n.x,r=(t.depth+.364)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){if(J.back&&n.z*n.s<3.14)return;let a=Math.max(.01,-.4-e);if(o>a*6.14+.06)return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(.364,n.z*n.s-t.depth),Vp(n,t)}}function Py(n,t){let e=ce&&!Fs()&&!Kt&&!ft&&!Wn(),i=!ft&&P==="hit"&&ut!==Pt&&!Kt;if(D("lessons").hidden=!Wn(),D("wallLane").hidden=Po()||!i,Wn()&&P==="hit"&&$("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+Fi+"\u7403\u76EE"),ft&&(D("skillRead").hidden=!0),Wn()&&(_r("lessons",hh),P==="feed"&&($("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("sub",Tn()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),P==="point"&&($("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+ci[ee?.attack||0]),$("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=ee?.choice||0;_r("wallLane",o-1);let a=o?qn(ee.coverer).name.split(" ")[0]+"\u304C"+ci[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";$("title",ve?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(ci[o]||"\u6B63\u9762"):xt<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?ci[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),$("sub",o&&!ve&&xt<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),D("sweet").style.right=6/me+"%",D("sweet").style.width=19/me+"%"}if(P==="dig"&&J.help&&!Kt&&ut===Pt&&($("title",qn(H).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),$("sub",Wn()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),D("variants").hidden=!e,D("aimLane").hidden=Po()||!t||ft||!!kt,D("playerName").hidden=ft,ft)return;let s=$e,r=qn(s);if($("playerName",r.name+"\u3000/\u3000"+Ha[r.id][0]),D("playerName").title=Ha[r.id][1],D("skillRead").hidden=be>=Co,be<Co&&$("skillRead",uh),e&&Array.from(D("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?wo:a===sn)),t){let o=H.run?.automatic;if(Array.from(D("aimLane").children).forEach((a,l)=>a.setAttribute("aria-pressed",!!Tt&&In===l+1)),kt)$("title",(kt.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(ci[In]||"\u5165\u529B\u6E08\u307F")),$("sub",kt.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=Jn(H)&&!o&&xt>.404&&nn(H,J.to.x-.207*ut,J.to.z+.66*ut)>.55;J.back&&xt>.44?$("title","\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF\u3000/\u30003m\u7DDA\u306E\u5F8C\u308D\u304B\u3089"):a?$("title",sn===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):xt>.45?$("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(In?"\u3000/\u3000"+ci[In]:"")):$("title",xt>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),Tt&&Io(Tt.x,Tt.z)>.001?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Io(Tt.x,Tt.z)*100)+" cm"):Tt&&Math.abs(Tt.z)<3.54&&$("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),$("sub",a?_e?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":Tt?(ci[In]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}D("sweet").style.right=100*zi.close/me+"%",D("sweet").style.width=100*(zi.open-zi.close)/me+"%",D("good").style.width=Math.min(100,58/me)+"%"}}function Ja(n=!1,t=ut){if(Tt&&(P==="hit"||Se||t===1&&!Kt))return{x:Tt.x,z:n?-t*K(Math.abs(Tt.z),1.25,4.55):Tt.z};if(P==="hit"&&!vr&&Po()&&t===Pt&&!Tt)return{x:0,z:-t*(n?2.36:6.43)};let e=P!=="hit"||!Jn(H)||xt<=.409;if(P==="hit"&&H.run?.guided&&xt<.413&&Math.abs(Os(t).x)<.16&&Os(t).z*t<-.4&&!n)return Sr(2,t);let{x:i,z:s}=e?Os(t):{x:0,z:0};if(P==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(H.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?H.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function Ly(){let n=P==="dig"&&J.kind!=="cover"&&!J.help;if(ft||!J||!["dig","set","hit"].includes(P)||P==="dig"&&!n)return;let t=ff,e=K(innerWidth/1100,.7,1.35),i=Kt?[H,...P==="hit"?[Xt]:[]]:[ut===Pt?H:P==="hit"?Xt:null];for(let s of i){if(!s||!Jn(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=dh(s),o=nn(s,r.x,r.z),[a,l]=Di(ae(s.x,.045,s.z)),[c,u]=Di(ae(r.x,.045,r.z)),f=Math.hypot(c-a,u-l);t.save(),f>35*e&&(t.translate(a,l),t.rotate(Math.atan2(u-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(f,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(f*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,u),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,Qe*2),t.fill(),t.stroke(),t.restore()}}function Zp(){P="throw";let n=H;Xn(n,"hit",-.51),Pn(n.x+.21*ut,2.85,n.z-.28*ut,.51)}var eh=2.43,$i=.14,Io=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function Dy(n,t,e,i){let s=K((.739-i)/.739,0,1),r=K((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*De(H,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=K(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,u=e?9.4:6.16-s*1.57+r*.12+.32*De(H,1);return Jp(n,a,c,u,"serve",e?.48:bn)}function Jp(n,t,e,i,s,r){let o=le.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=St(o.x,t,l),f=((d,_)=>St(a,$i,d)+_*d*(1-d))(l,i),p=f<eh+.036,h=Math.abs(c)>4.5,g=!p&&f<eh+$i;if(g&&!h){let d=K((eh+$i-f)/.104,0,1);e*=1-.29*d;let _=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(eh+$i+.008-St(a,$i,_))/(_*(1-_))}let x=i+$i-a,m=K((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:f,arc:i,kind:s,power:r,netFault:p,antenna:h,clipTape:g,f:l,u:m,margin:Io(t,e),s:n}}function Uy(n,t,e,i,s,r){let o=K((s-.071)/.323,0,1),a=K((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),u=-n*K(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),f=1.04+.24*(1-r)-.6*o;if(J?.back&&!e){let p=Math.abs(le.position.z)/(Math.abs(le.position.z)+Math.abs(u));Math.abs(u)>3.35&&(f=Math.max(f,(2.73-St(le.position.y,$i,p))/(p*(1-p))-.94*o))}if(e){let p=Math.abs(le.position.z)/(Math.abs(le.position.z)+Math.abs(u));f=Math.max(3.9,(2.98-St(le.position.y,$i,p))/(p*(1-p)))-o*1.51}return Jp(n,c,u,f,e?"tip":"spike",r)}function nf(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:u,netFault:f,margin:p,clipTape:h,kind:g,power:x}=n,m=le.position;if(f||u||p>1e-5){ut=e,u||f?(P="net",Pn(o,c,0,Math.max(.075,t*a/l)),J.gravity=r*a*a/(4.905*me*me),J.path=n):(P="out",Pn(i,$i,s,t/l),J.gravity=r/(4.905*me*me),J.path=n,te(-e)&&xn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(Fs()&&g==="serve"){P="serveTest",ut=e,Pn(i,$i,s,t/l),J.gravity=r/(4.905*me*me),J.path=n,h&&(J.tapeAt=a*me);return}let d=St(m.x,i,l),_=St(m.z,s,l);Yp(-e,d,_,t+(h?.14:0),x,g),J.gravity=r*l*l/(4.905*me*me),J.path=n,h&&(J.tapeAt=Math.abs(J.from.z/(J.from.z-_))*me)}function Tp(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function Ny(){let n=ut,t=te(n),e=t?Xa:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?Xa.meter:.57+.405*Math.random();t||(bn=.64+.22*Math.random());let s=t?lh:pe(H,12),r=pe(H,9)&&!s&&i>=.79&&i<=.9,o=pe(H,12)&&s,a=(t&&!s?1.36-.2*bn:1.46)*(1-.1*De(H,1));(r||o)&&Rn(H),nf(Dy(n,e,s,i),a*(r?.74:1)),Mr=.09,o&&(P==="dig"||P==="serveTest")&&(J.bend=-Math.sign(J.to.x||n)*.92,J.start=Math.abs(J.from.z/(J.from.z-J.to.z)),P==="dig"&&!te(ut)&&(J.load=K(.79-.19*De(H,2)-.09*(un-1)+.045*nn(H,H.tx,H.tz),.46,1.14)))}function Ea(n,t,e,i,s=0){ds(e?"pass":"smash",n),Oi++;let r=!te(n),o=K(t*.68+bn*.32+.087*De(H,0),0,1);if(pe(H,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.28,Rn(H)),e&&pe(H,14)&&(i={...i,z:-n*Math.min(1.42,Math.abs(i.z))},Rn(H)),!r&&!e&&!ft&&t>.79&&Math.abs(i.x)>3){let R=i.x*le.position.x>0,U=Sr(R?1:2,n);if(Math.hypot(i.x-U.x,i.z-U.z)<.02){let B=pt(.79,1,t);i={x:i.x+Math.sign(i.x)*(.08+.29*B),z:i.z+n*(R?-.52:.81)*B}}}let a=Uy(n,t,e,i,s,o),{x:l,z:c,bx:u}=a,f=e?.77+(1-o)*.26+Math.abs(c)*.016:te(-n)?1.033-.186*o+(Kt?0:(1-un)*.13):.91-.432*o;e||(f*=1-.125*De(H,0),!r&&!ft&&(f*=1-.11*pt(.75,.99,o)));let p=Math.abs(l)<1.2?3:l*le.position.x>=0?1:2;if(e||((pe(H,0)&&p===2||pe(H,17)&&p===1)&&(f*=.745,Rn(H)),pe(H,6)&&J.quick&&(f*=.7,Rn(H))),r&&!ce&&!ft&&!e){let R=ee?.drive||J.quick;f=Math.max(un===0?.61:un===1?.49:.45,f*(R?ee?.cut?.61:.65:ee?.cut?.78:.93))}if(J.back&&!e&&(f+=.074),(Kt||Se)&&(f+=.069),a.netFault||a.antenna){nf(a,f);return}r&&!ce&&!ft&&(Ga[-n]=ee?.choice||0);let h=Xt,g=Math.abs(Xt.x-u);Me&&Math.abs(Me.x-u)<g&&(h=Me,g=Math.abs(Me.x-u));let x=te(-n),m=x?ve?.q||0:K(.73+un*.105+.07*Math.sin(Oi),0,1),d=h.jump;x&&ve&&h.contact&&(d=Math.max(d,.801*pt(.02,.25,be-h.contact.command+.122)));let _=x?(ve?.soft?.96:.69)*m:(.37+un*.07)*m;_*=1+.19*De(h,4),d*=K((1.32-Math.abs(h.z))/.56,0,1);let T=ee?.choice||0,M=T&&p!==3&&p!==T;!e&&pe(h,15)&&x&&ve&&xt<=.01&&be-h.contact.command<.115&&(d=Math.max(d,Math.abs(h.z)<.91?.82:0),_*=1.58,m=Math.max(m,.9),Rn(h));let C=T===p&&(p===1&&pe(h,7)||p===2&&pe(h,13));if(!e&&C&&(_=_*1.58+.245*m,m&&Rn(h)),!e&&pe(H,2)&&o>.84&&(_*=.42,Rn(H)),x&&ve&&!ft){let R=be-h.contact.command;!pe(h,15)&&R<.058&&(d*=pt(.006,.058,R)),R>.29&&(d*=1-pt(.29,C?.61:.47,R)),C&&R>.04&&R<.34&&(d*=1.18)}if(M&&(_=0),!e&&!ft&&!r&&o>.8){let R=pt(.8,.98,o),U=T===p&&p!==3;_*=1-R*(U?.21:.51),!x&&U&&!C&&(d*=1-R*.23)}!e&&x&&T===p&&!C&&o>.8&&(_*=1-.32*pt(.8,1,o)*(1-.62*pt(.83,.99,m)));let w=pt(4,12,Oi);!e&&o>.72&&w>0&&!C&&(_*=1-.19*w,f*=1-.16*w*pt(.72,.96,o));let E=d>.48&&g<_&&m>.27&&(o<.8||g<_*(x?.41:.34)),L=!e&&d>.5&&m>.25&&o>.83&&g>_*.47&&g<_*.83;!e&&pe(h,10)&&d>.42&&m>.3&&_>0&&g<_+.33&&(!E||L)&&(E=!1,f*=1.65,L=!1,Rn(h));let S=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":ci[p],v=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||xn(v+"\u3000"+S,.53),!e&&!E&&o>.82&&tn&&!ft&&(tn.clean=!0,!Se&&!Kt&&!r&&(Ki=.054)),L&&Math.abs(l)>2.94){Vi[-n].soft=0,P="wipe",ut=n,Pn(u,2.98,0,.11);return}if(!e&&E){gy(n,u,c,o,g,_,h);return}nf(a,f),Mr=e?.055:.15}function Fy(){let n=ut,t=H,e=te(n),i=le.position,s=nn(t,i.x,i.z);if(P==="serveTest"){let h=J.path,g=Math.max(0,Math.round(-h.margin*100));Ji(n,(h.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(P==="wipe"){ds("block",-n),P="wipeout",Pn(4.75*Math.sign(i.x||1),.15,-n*2.68,.48);return}if(P==="wipeout"){Ji(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(P==="out"){Ji(-n,Tp(J.path));return}if(P==="throw"){ds("smash",n),Ny();return}if(P==="net"){let h=J.path;ds("block",-n),P="netDrop",Pn(i.x*.98,.14,n*.57,.36),J.gravity=.47,J.path=h;return}if(P==="netDrop"){Ji(-n,Tp(J.path));return}if(P==="rebound"){ds("block",-n),xy(J.blockReturn);return}if(P==="shank"){Ji(-n,"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9");return}if(P==="drop"){Ji(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(P==="fall"){pr==="\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A"&&!ft&&(ks("floor"),tn={pos:i.clone(),t:be,c:"#ffe479",big:!1,ground:!0}),Ji(-n,pr||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(P==="hit"&&!e&&s<=1.1){let h=Ui;if(!ft&&!ce&&ee?.attack){let g=Sr(ee.attack,n);if(h){let T=Math.sign(g.x||-n);Ea(n,.58+.28*Math.random(),!0,{x:T*(1.45+Math.random()*1.45),z:-n*(1.49+Math.random()*1.16)});return}let x=ee.cut,d=Math.sign(g.x||-n)*(ee.attack===3?.68+Math.random()*.59:ee.drive?4.14+Math.random()*.29:x?3.68+Math.random()*.52:2.88+Math.random()*1.19),_=x?3.8+Math.random()*1.21:ee.drive?8.86:7.49+Math.random()*1.31;Ea(n,.575+un*.105+Math.random()*.31,!1,{x:d,z:-n*_});return}if(!h&&ee?.attack){let g=Sr(ee.attack,-1);Wn()||(g.x=K(g.x+Math.random()*1.78-.89,-4.45,4.45),g.z=K(g.z+Math.random()*3.38-1.87,3.85,8.95)),Ea(-1,.54+un*.105+Math.random()*.32,!1,g);return}Ea(-1,.51+un*.1+Math.random()*.29,h,{x:K(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:h?2.7:5+Math.random()*3.44});return}let r=P==="dig"&&(J.kind==="cover"||J.help),o=r?{q:K(.745-.21*J.pressure,.48,.91),soft:!1}:e?kt:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=P==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=P==="dig"&&!e&&J.kind!=="serve"&&J.pressure>.28,u=Jn(t)&&!r,f=u?P==="hit"?nn(t,i.x-.207*n,i.z+n*.488):nn(t,t.tx,t.tz):0;if(u&&(s=f,l=P==="dig"?o?.soft?1.28:.79:P==="hit"?sn===2?1.12:.95:.86),P==="dig"&&(l+=.168*De(t,2),a=K(a+.075*De(t,2),.08,1)),P==="set"&&(l+=.116*De(t,3),a=K(a+.079*De(t,3),.08,1)),o&&P==="dig"&&J.kind==="spike"&&pe(t,16)&&(l+=.34,a=Math.max(.96,a),s<=l&&Rn(t)),o&&P==="dig"&&(o.soft||t.dive)&&pe(t,18)&&(l+=.72,s<=l&&Rn(t)),o&&P==="set"&&pe(t,11)&&(l+=.76,s>.72&&s<=l&&Rn(t)),P==="dig"){let h=(t.dive||o?.soft?.67:.51)+.055*De(t,2);nn(t,t.tx,t.tz)>h&&(s=l+1)}if(P==="hit"&&nn(t,i.x-.207*n,i.z+.488*n)>.32&&(s=l+1),P==="hit"&&J.back&&t.run?.footFault&&o&&s<=l){Ji(-n,"\u8E0F\u307F\u8D8A\u3057");return}let p=!o||s>l||c;if(pr=P==="dig"?J.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":J.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":P==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!p&&Wn()&&P==="dig"){ds("pass",n),Ji(1,r?qn(H).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&ce&&P==="dig"&&!r){ds("pass",n),Ji(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&P==="dig"&&!e){let h=J.load||0,g=K(h-.425,0,.574)+.41*K(J.pressure+.5,0,1);if(h&&(a+=.24*(a-.825-.075*De(t,2))),a=K(a-g,.04,1),h&&a<.2){ds("pass",n),Xn(t,"dig"),P="shank",Pn(Math.sign(i.x||n)*5.18,.14,n*K(Math.abs(i.z)+2.35,3,9.75),.53);return}o.q=a}if(r&&!J.help&&(pr="\u30D6\u30ED\u30C3\u30AF\uFF01"),p){if(e&&!r&&xn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),P==="dig"&&J.path){let{x,z:m,arc:d,u:_}=J.path,T=me*(1-_)/_;P="fall",Pn(x,.14,m,T),J.gravity=d*(1-_)**2/(4.905*T*T);return}let h=K((i.z-J.from.z)/me,-3,3),g=P==="dig"?.16:.54;P="fall",Pn(i.x,.14,i.z+h*g,g);return}if(r&&!p&&xn("\u30AB\u30D0\u30FC\u6210\u529F",.44),e&&!r&&(a=K(a-Math.max(0,s-(u?.27:P==="dig"?.85:.77))*.52,0,1),xn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),P==="dig"&&pe(t,16)&&J.kind==="spike"&&(a=Math.max(.96,a)),P!=="hit"&&ds("pass",n),Xn(t,P),P==="dig")Ey(n,t,o.soft?a*.73:a);else if(P==="set"){let h=!e&&!ft&&!ce,g=o.back||h&&wn()&&bn>.53&&Math.random()<.22,x=o.soft||h&&bn>.45&&Math.random()<(pe(t,3)||pe(fn(n,o.x<-.24?2:o.x>.24?0:1),6)?.47:.22);ef(n,t,a,o.x,x,g)}else P==="hit"&&Ea(n,a,o.soft,o.aim,o.timing)}var ol={open:.33,close:.071,commit:.215,normal:"\u30EC\u30B7\u30FC\u30D6",soft:"\u30C0\u30A4\u30D6"},zi={open:.34,close:.075,commit:.2,normal:"\u30B9\u30D1\u30A4\u30AF",soft:"\u30D5\u30A7\u30A4\u30F3\u30C8"},No={open:.3,close:.09,commit:.19,normal:"\u30C8\u30B9",soft:"\u901F\u653B"},Gn={open:.27,close:.075,commit:.19,normal:"\u30D6\u30ED\u30C3\u30AF",soft:"\u30EF\u30A4\u30C9"},wp=new Map([zi,No,Gn,ol].map(n=>[n,{...n,open:n.open+.05,close:n.close+.05}]));function Ns(n){return Se&&wp.has(n)?wp.get(n):n}function Vs(n){return P==="dig"&&ut===n&&!J.help&&J.kind!=="cover"?ol:P==="set"&&ut===n?No:P==="hit"?ut===n?zi:Gn:null}function $p(){return ft?1:!Se&&!Tn()?P==="hit"&&te(ut)&&xt<.54?.71:1:P==="dig"&&te(ut)&&Vs(ut)?St(.68,1,pt(.33,.54,xt)):P==="hit"?St(.54,1,pt(.35,.65,xt)):P==="set"&&(Se||ut===Pt)?St(.66,1,pt(.31,.53,xt)):1}var Sn=null;function $a(){return Sn&&Sn.ball===J&&Sn.phase===P&&Sn.side===Pt?Sn:null}function bh(n,t=xt){let e=n===Gn?ve:kt,{open:i,close:s}=Ns(n);return!!e?.reserved&&t>=s&&t<=i}function Sh(n){return n===Gn?!!ve:!!kt}function ph(n){if(Oe||ft||Ne||ti)return;let t=Tn()&&Vs(Pt);if(t){if(Sh(t)&&!bh(t)||Se&&(Vt?.action||Vt?.tick<60||!D("curtain").hidden))return;if(xt>Ns(t).open){Sn={soft:n,phase:P,ball:J,side:Pt};return}Sn=null}wr(n)}function Kp(){let n=Ka();if(n?.hot&&!n.done&&xt<=(Se?.185:.097)&&sf(n),!Sn||Ne||ft||Oe)return;let t=Vs(Pt),e=$a();if(!e||!t||Sh(t)){Sn=null;return}xt>t.commit||(Sn=null,n&&(n.done=!0),wr(e.soft,Pt,!0))}function Oy(n){let t=Sh(n),e=$a(),{close:i,open:s}=Ns(n),r=xt<=s&&xt>=i&&(!t||bh(n));if(D("sweet").style.right=100*i/me+"%",D("sweet").style.width=100*(s-i)/me+"%",D("action").classList.toggle("now",r),D("alt").classList.toggle("now",r),D("action").classList.toggle("booked",!!e&&!e.soft),D("alt").classList.toggle("booked",!!e?.soft),t&&r){$("title",((n===Gn?ve:kt).soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub","\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01");return}if(n===ol){let o=nn(H,H.tx,H.tz),a=Jn(H)&&o>.64?"\u5DE6\u624B\u3067\u5186\u3078\u3000\u3042\u3068 "+o.toFixed(1)+" m":"\u5C0F\u30DC\u30BF\u30F3\u3067\u30C0\u30A4\u30D6";if(t||e){let l=kt||e;$("title",(l.soft?n.soft:n.normal)+(t?l.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":"\u3000\u5165\u529B OK":"\u3000\u4E88\u7D04\u4E2D")),$("sub",!t&&r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":a)}else $("title",r?"\u4ECA\u3060\uFF01\u3000\u30EC\u30B7\u30FC\u30D6":"\u30BF\u30C3\u30D7\u3067\u30EC\u30B7\u30FC\u30D6\u4E88\u7D04"),$("sub",a);return}if(t){let o=n===Gn?ve:kt;$("title",(o.soft?n.soft:n.normal)+(o.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":o.q>=.94?"\u3000\u30B8\u30E3\u30B9\u30C8\uFF01":"\u3000\u5165\u529B OK")),$("sub",n===Gn?ci[ee?.choice]||"\u6B63\u9762":n===zi&&ci[In]||"");return}if(e){$("title",(e.soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub",r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":"\u30B3\u30FC\u30B9\u5909\u66F4 OK\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7");return}r?($("title","\u4ECA\u3060\uFF01\u3000"+n.normal),$("sub",n===Gn?ci[ee?.choice]||"\u6B63\u9762":n===zi?ci[In]||"\u5C0F\u30DC\u30BF\u30F3\u3067\u30D5\u30A7\u30A4\u30F3\u30C8":"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B")):xt>s&&((n===Gn?ee?.choice:n===zi?Tt:Ue)?$("sub","\u30BF\u30C3\u30D7\u3067\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u30B8\u30E3\u30B9\u30C8"):n===No?$("sub","\u30C8\u30B9\u5148\u3092\u9078\u3093\u3067\u4E88\u7D04"):n===Gn?$("sub","\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u4E88\u7D04"):(H.run?.automatic||!Jn(H))&&$("sub","\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u4E88\u7D04"))}function wr(n,t=1,e=!1,i=xt){if(!vr&&!n&&P==="serve"&&ut===Pt&&Tn()&&!Oe&&!Ne&&!ft){if(!Tt){rh("serveLane",2);return}if(Wp())return}if(Se&&!vr)return tv(n,e,i);if(Oe&&!ft||Ne||P==="point"||!te(t)||P==="dig"&&(J.kind==="cover"||J.help))return;let s=Vs(t),r=s&&!e&&!ft&&bh(s,i);if(ut!==t){if(r&&s===Gn){ve={soft:n,reserved:!1,q:1};for(let a of[Xt,Me])a?.contact&&(a.contact.wide=n);return}if(P==="hit"&&!ve&&xt<=.63){ve={soft:n,reserved:e,q:e?.83:i>=Ns(Gn).close&&i<=Ns(Gn).open?1:K(1-Math.abs(i-.155)*1.45,0,1)},Xn(Xt,"block",-xt);for(let a of[Xt,Me])a&&a.contact&&(a.contact.active=!0,a.contact.wide=n,a.contact.command=be)}else P==="hit"&&xt>.63&&!Kt&&xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(kt&&!r)return;if(P==="serve"){Xa={...Ja(),meter:Zn},lh=n,bn=n?.53:K(1-Math.abs(Zn-.85)*1.23,.21,1),Zp();return}if(!["dig","set","hit"].includes(P))return;if(xt>(P==="hit"?.58:.66)){xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let o=i-.163;if(P==="hit"&&!ft){let{open:a,close:l}=Ns(zi);o=i>a?.044+(i-a)*.62:i<l?-.044-(l-i)*1.4:(i-(a+l)/2)*(.088/(a-l))}else if(!ft&&(P==="set"||P==="dig")){let{open:a,close:l}=Ns(P==="dig"?ol:No);o=(i-(a+l)/2)*(.088/(a-l))}else ft||(o*=.82);P==="hit"&&!n&&pe(H,19)&&o<-.044&&(o*=.12,Rn(H)),kt={soft:n,reserved:e,...Os(t),aim:Ja(n,t),timing:o,q:e?.84:K(1-Math.max(0,Math.abs(o)-.044)*(o<0?4.85:2.68),0,1)},P==="set"&&Ue&&Ue<=(wn()?3:2)&&(kt.back=wn()&&Ue===3,kt.x=kt.back?0:Ue===1?-1:1),P==="hit"&&(H.tip=n),H.dive=n&&P==="dig"?1:0,r||Xn(H,P,-xt)}function By(n){if(!(P==="serve"||P==="point"||P==="feed"||!n))for(let t=0;t<gn.length;t++){let e=gn[t];if(e.r.visible)for(let i=t+1;i<gn.length;i++){let s=gn[i];if(!s.r.visible||e.s!==s.s)continue;let r=e.x-s.x,o=e.z-s.z,a=r*r+o*o;if(a>=.84*.84)continue;let l=g=>!g.run&&g!==H&&g!==Xt&&g!==Me&&g.jump<.055,c=l(e),u=l(s);if(!c&&!u)if((s.run&&s.run.time>0||s.jump>.054)&&e.jump<.04&&!e.run)c=!0;else if((e.run&&e.run.time>0||e.jump>.054)&&s.jump<.04&&!s.run)u=!0;else continue;c&&u&&(e.n===1&&e.s!==ut&&Jn(e)?c=!1:s.n===1&&s.s!==ut&&Jn(s)&&(u=!1));let f=Math.sqrt(a);f<.001?(r=-1,o=0):(r/=f,o/=f);let p=Math.max(0,-(e.vx-s.vx)*r-(e.vz-s.vz)*o),h=Math.min(n*6.25,Math.max(0,.72-f)+p*n*pt(.84,.66,f))/(c&&u?2:1);c&&(e.x=K(e.x+r*h,-4.75,4.75),e.z=e.s*K((e.z+o*h)*e.s,.585,9.54)),u&&(s.x=K(s.x-r*h,-4.75,4.75),s.z=s.s*K((s.z-o*h)*s.s,.585,9.54))}}}function Fo(n){be+=n,qa-=n,Mr=Math.max(0,Mr-n),qa<=0&&D("flash").textContent&&(D("flash").textContent="");let t=le.position;for(let e of gn){if(!e.r.visible)continue;let i=P==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==ut)||P==="dig"&&e.role==="backup"?1:0,s=(P==="serve"||P==="throw")&&e.s!==ut,r=P==="dig"&&e.s===ut&&e!==H,o=P==="set"&&e.s===ut,a=Math.min(1,n*12);if(e.prepare+=a*((s&&e.n===1||r&&e.role==="setter"||o&&e===H?1:0)-e.prepare),e.opening+=a*((r&&e.role==="approach"||o&&(e.role==="approach"||e.role==="pipe")?1:s&&e.n===2?.43:0)-e.opening),e.covering+=a*((r&&(e.role==="backup"||e.role==="deep")||s&&e.n===3?1:0)-e.covering),e.alert+=n*8*((P!=="point"&&e.s!==ut?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness),P==="hit"&&H===e&&!e.run&&iy(e),e.run&&sy(e,n)){e.turnSpeed=e.brake=e.sway=0;continue}let l=e.s!==ut&&te(e.s)&&e===(Se?fn(e.s,1):e.s===1?$e:fn(-1,1))&&["serve","set","dig"].includes(P),c=Jn(e)&&(e===H&&["dig","set","hit"].includes(P)&&J.kind!=="cover"&&!J.help||e===Xt&&P==="hit"),[u,f]=my(e,e.tx-e.x,e.tz-e.z);if(!c&&e===H&&P==="dig"&&J.bend&&(u+=J.bend*.81*pt(J.start,.88,J.t/me)*(1-pt(.87,.997,J.t/me))),c||l&&Jn(e))[u,f]=Ay(e,l);else if(te(e.s)&&e===Xt&&P==="hit"&&!ee?.choice){let U=Os(e.s);u+=U.x*.52,f+=U.z*.33}if(!l&&!c&&e===H&&P==="dig"&&kt?.soft&&(f+=.12*e.s),!l&&e!==H&&e!==Xt&&e!==Me&&P!=="point"&&P!=="serve")for(let U of gn){if(!U.r.visible||e===U||U.s!==e.s)continue;let B=e.x-U.x,G=e.z-U.z,Z=Math.hypot(B,G);if(Z>.001&&Z<1.95){let X=-(u*B+f*G)/Z;if(X>0){let et=(u*G-f*B)/Z,it=(Math.abs(et)>.08?Math.sign(et):1)*pt(1.9,.66,Z)*Math.max(0,1-Math.abs(et)/1.19)*Math.min(2.6,X+.35);u+=G/Z*it,f-=B/Z*it}if(Z<1.17){let et=(1.17-Z)*1.28/Z;u+=B*et,f+=G*et}}}let p=Math.hypot(u,f),h=te(e.s)?6.8:5.32+un*.38;e===H&&P==="dig"&&kt?.soft&&(h=pe(e,18)?9.22:8.2),h*=1+.126*De(e,5);let g=e.contact?be-e.contact.at:5;if(e!==H&&e!==Xt&&e!==Me&&!l&&(h*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&g>=0&&g<.46){let U=e.contact,B=U.kind==="block"?.418:U.kind==="set"?.201:.132;h*=pt(B,B+.18,g)}let x=P==="dig"&&e===H&&pe(e,5)&&nn(e,e.tx,e.tz)>1.45&&p>.18;x&&(h=Math.min(9.25,h*1.41),J.sprinted||(Rn(e),J.sprinted=!0));let m=Math.min(h,p*(c?18:9.6));e.delay>0&&(e.delay-=n,m=0),e.contact?.kind==="block"&&(e.contact.active||!te(e.s))&&g>-.308&&g<.399&&(m*=.02);let d=m*u/(p||1),_=m*f/(p||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(d=e.vx*.93,_=e.vz*.95,e===H&&!e.run&&P==="hit"&&e.age<0&&(d=K(u*5,-1.3,1.3),_=K(f*6,-1.62,1.62)));let T=e.vx,M=e.vz,C=c?32:e.contact?.kind==="block"&&g>=-.375&&g<=.4?28:e.jump>.025?10:p<.42?20:13,w=(c?84:42)*n*(x?1.59:1);c&&e===H&&P==="dig"&&kt?.soft&&xt<.235&&(w=n*108),e.vx+=K((d-e.vx)*C*n,-w,w),e.vz+=K((_-e.vz)*C*n,-w,w),e.x=K(e.x+e.vx*n,-4.75,4.75),e.z=e.s*K((e.z+e.vz*n)*e.s,.585,9.54);let E=Math.hypot(e.vx,e.vz);e.spd=St(e.spd,E/6.9,n*19),e.step+=Math.min(25,E*3.88)*n;let L=K((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===H&&P==="hit"||e===Xt&&P==="hit")&&(L*=.24),e.contact&&g>-.31&&g<.24){let U=e.contact,B=U.kind==="dig"?K((e.x-U.spot.x)*e.s*.82,-.49,.49):U.kind==="set"?-U.push*.24:0;L=St(L,B,pt(-.31,-.043,g)*(1-pt(.08,.24,g)))}let S=e.vx-T,v=e.vz-M,R=K(-(S*T+v*M)/Math.max(n*232,.001),0,1);if(e.brake=St(e.brake,R,1-Math.exp(-n*(R>e.brake?27:9))),e.sway=St(e.sway,K(-S*e.s*.003/Math.max(.001,n),-.18,.18),1-Math.exp(-n*13)),P==="point"&&!e.run){let U=K(e.x*e.s*.34,-1.07,1.07);L=St(L,U,pt(.23,.72,1.85-di))}e.turnSpeed+=n*(242*(L-e.yaw)-30*e.turnSpeed),e.yaw+=K(e.turnSpeed,-8,8)*n,e.age<.355&&e.age+n>=.355&&e.jump>0&&ks("shoe"),e.age+=n,e===H&&!e.run&&te(ut)&&P==="hit"&&!kt&&xt<.54&&Xn(e,"hit",-xt),(e===Xt||e===Me)&&P==="hit"&&xt<.52&&(!te(e.s)||ve)&&Xn(e,"block",-xt),e===H&&P==="hit"&&!te(e.s)&&(e.tip=Ui,xt<.52&&Xn(e,"hit",-xt)),e===H&&te(ut)&&["dig","set"].includes(P)&&!kt&&xt<.32&&Xn(e,P,-xt),e===H&&!te(ut)&&["dig","set","hit"].includes(P)&&xt<.38&&Xn(e,P,-xt),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,fy(e)}if(By(n),P==="feed"){(di-=n)<=0&&tf();return}if(P==="point"){if(di-=n,t.y=Math.max(.15,t.y-n*5),di<=0)if(Fs()){let e=Tt;Ke=1,br(),Tt=e}else if(ce)Ke=1,tf();else if(Math.max(...Fe)>=5){if(Se)return jy();ti=!0,Hs(!0)}else br();return}if(P==="serve"){t.set(H.x-.14*ut,1.27,H.z-.62*ut),Tn()&&ut===Pt&&!ft?!Tt||ch()?Uo():Vt?.action||(Ya+=n,Zn=(1-Math.cos(Math.max(0,Ya-.28)*1.94))*.5):Zn=(1-Math.cos(be*3.55))*.5,!te(ut)&&(xt-=n)<=0&&Zp();return}if(J){let e=J;e.t+=n;let i=K(e.t/e.d,0,1);if(xt=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,le.rotation.z+=n*9,le.rotation.x+=n*7*ut,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,xn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),ks("pass")),i>=1&&Fy()}}function Hs(n){Se&&n||(Ne=n,n&&(D("gestureGuide").hidden=!0),de=null,$("approach","\u64CD\u4F5C\u3000"+il[sn]),D("servePractice").hidden=Kt,$("servePractice",Fs()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),D("swap").textContent=(Qn?"4":ei?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",D("modal").hidden=!n,D("resume").hidden=ti,D("heading").textContent=ti?(Fe[0]>Fe[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+Fe.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",en={},pi())}D("servePractice").onclick=()=>{rl=!1,gr=!gr,ce=gr,Fi=0,$("practice",ce?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=ce,D("reset").click()};D("practice").onclick=()=>{rl=!1,gr=!1,ce=!ce,Fi=0,$("practice",ce?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=ce,$("mode",ce?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),D("reset").click()};D("duo").onclick=()=>{Kt=!Kt,document.body.classList.toggle("touchUI",Tn()),D("form").hidden=Kt,D("practice").hidden=Kt,document.body.classList.toggle("duo",Kt),$("mode",Kt?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),$("duo",Kt?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),$("guide",Kt?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),D("reset").click()};D("difficulty").onclick=()=>{un=(un+1)%3,$("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][un])};D("speed").onclick=()=>{Oa=!Oa,$("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(Oa?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};D("sound").onclick=()=>{Mo=!Mo,$("sound","\u52B9\u679C\u97F3\u3000"+(Mo?"ON":"OFF")),Mo&&(uf(),ks("pass"))};D("resume").onclick=()=>Hs(!1);D("pause").onclick=()=>Hs(!0);D("assist").onclick=()=>{fi=(fi+1)%3,Wa=fi===2,H?.run&&H.run.time<-.4&&te(H.s)&&(H.run=null),$("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][fi])};function Qp(){[Qn,ei]=[!Qn&&!ei,Qn],D("reset").click(),wi()}D("size").onclick=()=>{P==="serve"&&Fe[0]+Fe[1]===0||ce?Qp():Hs(!0)};D("swap").onclick=Qp;D("reset").onclick=()=>{df(),Fe=[0,0],D("a").textContent=D("b").textContent="0",Ke=1,ti=!1,xn(""),br(),ce&&!Fs()&&(P="feed",Fi=0,di=1.32,xn(Wn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),Hs(!1)};D("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){xn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}_e=!_e,ll(),xn(_e?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function jp(n){if(ft||Ne||Kt||ut!==Pt||kt||!["serve","hit"].includes(P))return;let t=new xa;t.setFromCamera(new Wt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),xe);let e=t.ray.intersectPlane(new _i(ae(0,1,0),0),ae());e&&e.z*Pt<0&&e.z*Pt>=-11.4&&Math.abs(e.x)<6.1&&(P==="serve"&&Tn()&&(Za=n.pointerId,Uo()),Th=!0,sl=0,In=0,Tt={x:K(e.x,-5.48,5.48),z:Pt*K(e.z*Pt,-10.8,-.63)})}D("court").onpointerdown=n=>{D("court").setPointerCapture(n.pointerId),jp(n)};D("court").onpointerup=D("court").onpointercancel=D("court").onlostpointercapture=n=>{n.pointerId===Za&&(Za=null)};D("court").onpointermove=n=>{D("court").hasPointerCapture(n.pointerId)&&jp(n)};var bo=null,mf=null;function pi(){bo=null,To={x:0,z:0},mf=null;let n=D("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),D("knob").style.transform=""}function Ep(n){if(bo!==n.pointerId)return;P==="serve"&&!Tn()&&(Tt=null);let t=mf,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=Tn()?Math.min(7,t.width*.067):0,o=Tn()?Math.min(35,t.width*.29):t.width*.31,a=K((s-r)/(o-r),0,1),l=s<=r?0:a*(.74+.26*a)/s;To={x:e*l,z:i*l},D("knob").style.transform="translate("+To.x*61+"%,"+To.z*61+"%)"}for(let n of[D("stick"),D("padZone")])n.onpointerdown=t=>{if(bo!==null||Ne||Oe||ft)return;t.preventDefault(),bo=t.pointerId,n.setPointerCapture(bo);let e=D("stick"),i=e.getBoundingClientRect();if(n===D("padZone")){let s=K(t.clientX,i.width*.54,innerWidth*.27),r=K(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),mf=e.getBoundingClientRect(),Ep(t)},n.onpointermove=Ep,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===bo&&pi()};var al="swipe";try{localStorage.getItem("court.controls")==="buttons"&&(al="buttons")}catch{}var Po=()=>al==="swipe"&&Tn()&&!ft;function gf(n,t=!0){al=n,de=null,pi();for(let e of document.querySelectorAll("[data-control]"))e.setAttribute("aria-pressed",String(e.dataset.control===n));if($("toggleControls",n==="swipe"?"\u64CD\u4F5C\u3000\u30B9\u30EF\u30A4\u30D7\u3000\u2192\u3000\u30DC\u30BF\u30F3\u306B\u5909\u66F4":"\u64CD\u4F5C\u3000\u30DC\u30BF\u30F3\u3000\u2192\u3000\u30B9\u30EF\u30A4\u30D7\u306B\u5909\u66F4"),D("rightHelp").textContent=n==="swipe"?"\u5927\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u6ED1\u3089\u305B\u308B\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002\u5C0F\u30DC\u30BF\u30F3\u3067\u7279\u6B8A\u6280\u3002":"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u5927\u30DC\u30BF\u30F3\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002",t)try{localStorage.setItem("court.controls",n)}catch{}}for(let n of document.querySelectorAll("[data-control]"))n.onclick=()=>gf(n.dataset.control);D("toggleControls").onclick=()=>gf(al==="swipe"?"buttons":"swipe");function Ka(){return de?.name==="stroke"&&de.phase===P&&de.owner===ut&&de.flight===J?de:null}function Ap(n,t){if(!t||t.done)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=Math.hypot(e,i);if(s<8&&!t.moved)return;t.moved=!0;let r=K(innerHeight*.13,38,60);if(t.serve||t.win===zi){let o=t.soft&&!t.serve,a=K((_e?innerWidth-t.x:innerHeight-t.y)-10,22,r),l=_e?e:i,c=l>0?a:r,u=K((Math.hypot(_e?i:e,l*r/c)-6)/r,0,1.13),p=K(l/c,-1.12,1.12)*(t.serve?3.64:o?3.68:4.12),h=t.serve?5.62+u*2.83:o?1.51+2.12*u:4.52+3.94*u;Tt={x:p,z:-Pt*h},In=sl=0,t.serve&&Uo()}else if(t.win===No)s>7&&(Ue=wn()&&Math.abs(e)>Math.abs(i)*1.26?3:i<0?1:2);else if(t.win===Gn&&Math.abs(i)>6){let o=i<0?1:2;o!==t.lane&&(Tr(o,Pt),t.lane=o)}}function sf(n){if(!(!n||n.done)){if(n.done=!0,n.serve){if(n.moved||!n.armed&&!n.soft){Tt||(Tt={x:0,z:-Pt*7.13}),Uo();return}if(Tt||(Tt={x:0,z:-Pt*7.13}),!n.soft&&n.elapsed<.28)return;Zn=n.meter,ph(n.soft);return}n.hot&&(Sn=null,wr(n.soft,Pt,!1,n.at))}}for(let n of["action","alt"]){let t=D(n),e=n==="alt";t.onpointerdown=i=>{i.preventDefault();let s=Vs(Pt),r=P==="serve"&&ut===Pt;if(!Po()||s===ol)return ph(e);if(!r&&!s||Ne||ti||Oe||de||Se&&(!D("curtain").hidden||!Vt||Vt.action)||s&&Sh(s)&&!bh(s))return;let o=de={id:i.pointerId,name:"stroke",phase:P,owner:ut,flight:J,soft:e,serve:r,win:s,x:i.clientX,y:i.clientY,at:xt,hot:!!s&&xt<=Ns(s).open,armed:!!Tt,elapsed:Ya,meter:Zn,previous:Sn,target:Tt,pick:Ue,course:In,originalWall:ee?.choice};t.setPointerCapture(i.pointerId),!r&&(s===No&&!Ue&&(Ue=1),s===zi&&(!Tt||$a()&&Sn.soft!==e&&!Th)&&(Tt={x:0,z:-Pt*(e?2.36:6.43)},In=0),o.hot?(Sn=null,xt<=(Se?.185:.097)&&sf(o)):ph(e))},t.onpointermove=i=>{let s=Ka();s&&s.id===i.pointerId&&Ap(i,s)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=i=>{if(de?.name!=="stroke"||i.pointerId!==de.id)return;let s=Ka();de=null,!(!s||s.done)&&(i.type==="pointerup"?(Ap(i,s),sf(s)):(Sn=s.previous,Tt=s.target,Ue=s.pick,In=s.course,s.win===Gn&&s.originalWall&&Tr(s.originalWall,Pt)))}}var Th=!1;function zy(n,t,e,i){let s=D("gestureGuide"),r=Po()&&!Ne&&!Oe&&(n||t&&P!=="dig");if(s.hidden=!r,!r)return;let o=Ka(),a="";if(n)a=Tt&&!o?.moved?"\u9EC4\u8272\u3067\u30BF\u30C3\u30D7\u3000/\u3000\u306A\u305E\u3063\u3066\u5909\u66F4":_e?"\u2190 \u5DE6\u3000\u53F3 \u2192":"\u2191 \u5965\u5074\u3000\u2193 \u624B\u524D\u5074",$("actT",Tt?"\u30B5\u30FC\u30D6":"\u72D9\u3046"),$("title",o?.moved?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":Tt?Wp()?"\u30B3\u30FC\u30B9\u6C7A\u5B9A":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u5927\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u72D9\u3046"),$("sub",Tt?"\u5C0F\u30DC\u30BF\u30F3\u3067\u5B89\u5168\u30B5\u30FC\u30D6":"\u30BF\u30C3\u30D7\u306A\u3089\u4E2D\u592E\u3078");else if(i){let l=o?.lane||ee?.choice;a="\u2191 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000\u2193 \u30AF\u30ED\u30B9",l&&!ve&&$("title",ci[l]+"\u3092\u585E\u3050")}else if(P==="set"){let l=tm();a="\u2191 "+l[0]+"\u3000\u2193 "+l[1]+(wn()?"\u3000\u2194 \u30D0\u30C3\u30AF":""),Ue&&!kt&&$("title",l[Ue-1]+"\u3078"+($a()||o?"\u3000\u4E88\u7D04\u4E2D":""))}else e&&(a=_e?"\u2190 \u5DE6\u3000\u53F3 \u2192\u3000\u9577\u304F\u5F15\u304F\u3068\u6DF1\u304F":"\u2191 \u5965\u5074\u3000\u2193 \u624B\u524D\u5074\u3000\u9577\u304F\u5F15\u304F\u3068\u6DF1\u304F",o?.moved&&Tt&&!kt&&$("title",Io(Tt.x,Tt.z)>0?"\u30E9\u30A4\u30F3\u306E\u5916":(o.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000\u72D9\u3044\u3092\u8ABF\u6574\u4E2D"));s.textContent!==a&&(s.textContent=a),s.classList.toggle("tracking",!!o&&!o.done),!n&&!kt&&!ve&&xt>.42&&$("sub",o?"\u6307\u3092\u96E2\u3057\u3066\u3082\u4E88\u7D04\u3092\u30AD\u30FC\u30D7":$a()?"\u4E88\u7D04\u6E08\u307F\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7":"\u53F3\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u4E88\u7D04")}function tm(){let n=H.n===1?[0,2]:H.n===0?[1,2]:[0,1];Pt<0&&n.reverse();let t=n.map(e=>qn(fn(Pt,e)).name.split(" ")[0]);return wn()&&t.push("\u30D0\u30C3\u30AF"),t}function rh(n,t){Ne||ft||Oe||!Tn()||D(n).hidden||(n==="serveLane"&&P==="serve"&&ut===Pt?(Uo(),sl=t,Tt={x:(t-2)*3.06,z:-7.13*Pt}):n==="passLane"&&P==="set"&&ut===Pt&&!kt?Ue=t:P==="hit"&&Tr(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=D(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!Tn()||Ne||Oe||ft||de||(s.preventDefault(),rh(n,i+1),de={id:s.pointerId,phase:P,owner:ut,flight:J,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!de||de.id!==s.pointerId)return;if(de.phase!==P||de.owner!==ut||de.flight!==J||Ne||ft||Oe){de=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;de.index!==o&&(rh(n,o),de.index=o)}if(r===D("action")||r===D("alt")){if(n==="serveLane"&&r===D("action"))return;de=null,ph(r===D("alt"))}},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{de?.id===s.pointerId&&(de=null)},e.addEventListener("click",s=>{Tn()&&(s.stopImmediatePropagation(),s.detail===0&&rh(n,i+1))},!0)})}var Cp=null;function ky(n,t,e,i){let s=Tn(),r=s&&!ft&&!Oe,o=Po();if(Cp!==s){Cp=s;for(let l of["aimLane","wallLane"])for(let c of D(l).children)c.textContent=s?c.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):c.dataset.label}if(D("padZone").hidden=!r||!mh,D("serveLane").hidden=o||!r||!n,D("passLane").hidden=o||!r||!t||P!=="set"||!!kt,!r)return;if(n){_r("serveLane",sl-1);let l=_e?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(D("serveLane").children).forEach((c,u)=>{c.textContent!==l[u]&&(c.textContent=l[u])}),Tt||$("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("actT",Tt?"\u30B5\u30FC\u30D6":"\u4E2D\u592E\u3067\u6E96\u5099"),$("sub",Tt?ch()?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B"),ch()&&$("title","\u30B3\u30FC\u30B9\u3092\u9078\u629E\u4E2D")}else if(t&&P==="set"&&!kt){let l=tm();Array.from(D("passLane").children).forEach((c,u)=>{c.hidden=u>=l.length,!c.hidden&&c.textContent!==l[u]&&(c.textContent=l[u])}),_r("passLane",Ue-1),Ue||$("title","\u30C8\u30B9\u5148\u3092\u9078\u307C\u3046"),Ue&&$("title",Ue===3?qn(fn(Pt,3)).name.split(" ")[0]+"\u3000\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF":l[Ue-1]+"\u306B\u30C8\u30B9"),$("sub",xt<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Ue?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?ee?.choice?!ve&&xt<.55&&$("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):$("sub",ve?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!kt?Tt||$("sub",H.run?.automatic||!Jn(H)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":_e?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":Pt===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&P==="dig"&&!kt&&$("sub",xt<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");D("action").classList.toggle("now",!!(n?Zn>.79&&Zn<.9:t&&!kt&&!ve&&xt<=.29&&xt>.053));let a=Vs(Pt);a?Oy(a):(D("action").classList.remove("booked"),D("alt").classList.remove("booked","now")),P==="feed"&&$("sub",Wn()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}onkeydown=n=>{if(!Oe){if(Se&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&D("quit").click();return}if(!ft&&!Ne&&!Oe&&P==="set"&&!n.repeat&&!kt&&te(ut)&&(!Se||Pt===ut)){let t=(Kt&&ut===-1?["KeyJ","KeyK","KeyL"]:["Digit1","Digit2","Digit3"]).indexOf(n.code);if(t>=0&&(t<2||wn())){Ue=t+1;return}}if(!ft&&!Ne&&P==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),Kt?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){Tr(t+1,1);return}if(e>=0){Tr(e+1,Kt?-1:1);return}n.code==="KeyR"&&(In=0)}if(ft){n.preventDefault(),n.code==="Escape"&&_f(!1),n.code==="Space"&&!n.repeat&&D("run").click(),n.code==="ArrowLeft"&&xh(-1),n.code==="ArrowRight"&&xh(1);return}if(!n.repeat){if((n.code==="KeyR"||P==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(Tt=null),n.code==="Enter"&&Kt&&!Ne&&n.preventDefault(),en[n.code]=!0,n.code==="Escape"&&!ti&&Hs(!Ne),n.code==="KeyC"&&D("camera").click(),Kt&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),wr(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),wr(n.code!=="Space"))}}};onkeyup=n=>en[n.code]=!1;onblur=()=>{if(de=null,pi(),!Oe){if(ft){cl(!0);return}(P!=="serve"||ut<0)&&Hs(!0),en={},pi()}};oncontextmenu=n=>n.preventDefault();var Si="auto",ms=1,Pa=0,La=0,rf=0,Da=0,Vy=["high","auto","light"];try{let n=localStorage.getItem("court.picture");Vy.includes(n)&&(Si=n)}catch{}function em(){return Math.min(Si==="light"?1.1:Si==="high"?2.2:1.65,devicePixelRatio,Math.sqrt((Si==="high"?215e4:Si==="light"?84e4:15e5)/(innerWidth*innerHeight)))}function wh(){Pa=La=Da=0,rf=performance.now(),ms=1;for(let n of D("picture").querySelectorAll("button"))n.setAttribute("aria-pressed",n.dataset.grade===Si);ll()}for(let n of D("picture").querySelectorAll("button"))n.onclick=()=>{Si=n.dataset.grade;try{localStorage.setItem("court.picture",Si)}catch{}wh()};function Hy(n,t){if(!Tn()||document.hidden||Oe||ft||Ne||Vt?.until||n<=0||t-rf<1400||(Pa+=Math.min(100,n),La++,La<22||Pa<1e3))return;let e=Pa/La,i=em(),s=Math.min(1,(Si==="light"?1:Si==="high"?1.45:1.22)/i),r=ms;Da=e<21?Da+1:0,e>28?ms=Math.max(s,ms-.14):Da>=2&&(ms=Math.min(1,ms+.14),Da=0),Math.abs(r-ms)>1e-4&&(zs.setPixelRatio(i*ms),rf=t),La=Pa=0}function ll(){document.body.classList.toggle("touchUI",Tn());let n=innerWidth,t=innerHeight,e=n/t;zs.setPixelRatio(em()*ms),zs.setSize(n,t,!1);let i=Math.min(devicePixelRatio,Si==="light"?1:1.6,Math.sqrt(125e4/(n*t)));ur.width=Math.round(n*i),ur.height=Math.round(t*i),ur.style.width=n+"px",ur.style.height=t+"px",ff.setTransform(ur.width/n,0,0,ur.height/t,0,0),!O1(e)&&(xe.aspect=e,xe.position.set(0,_e?13.8:8.7,_e?17.8:16.9),xe.lookAt(0,.8,_e?2.95:3.65),xe.fov=Math.max(_e?44:46,Math.atan((_e?.392:.461)/e)*360/Qe),xe.updateProjectionMatrix(),xe.updateMatrixWorld())}var mh=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==mh&&(de=null,pi(),mh=n,_e=ft||Se?!1:!n,of=!n),ll(),Ne&&wi()};wh();var $=(n,t)=>{D(n).textContent!==t&&(D(n).textContent=t)},Rp=ae();function wi(){if(!ft&&!Se){let h=Ro()+" vs "+Ro();$("size",h),$("mode",Fs()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+h:Wn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+h:ce?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+h:(Kt?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let h of gn)h.r.visible&&(yy(h),Q1(h),K1(h));let n=le.position;if(My.position.set(n.x,.024,n.z),!ft&&!_e&&n.y>3.3){let h=K((n.y-3.3)*.022,0,.044);xe.projectionMatrix.elements[9]=.121+h*2,Mn.offset.y=h}else _e||(xe.projectionMatrix.elements[9]=.121,Mn.offset.y=0);if(!_e){let h=xe.projectionMatrix.elements,g=xe.position.length(),x=innerWidth/innerHeight,m=pt(.54,1.155,an),d=ft&&hn<4?qy(x):null,_=d?d.zoom:ft?x<1.1?St(1.37,1.54,m):St(1.48,1.82,m):1,T=d?d.sx:ft?_*K(1.785/x,.84,3.78):1;if(h[0]=g/9.55*T,h[5]=g/5.35*_,ft){let M=pt(.37,1.22,an),C=x>1.1?-.169:St(-.342,-.141,M),w=x>1.1?St(-.052,-.144,m):St(-.065,-.111,m);d&&(C=d.mid,w=d.shift),h[8]=T*C,h[9]=_*(.121+w),Mn.repeat.set(1/T,1/_),Mn.offset.set((1-1/T+C)/2,(1-1/_+w)/2)}else h[8]=0,Mn.repeat.set(1,1),Mn.offset.x=0}if(!_e&&!ft&&Tn()&&mh){let h=xe.projectionMatrix.elements,g=K(.9+(innerHeight-390)*43e-5,.86,1);h[5]*=g,h[9]=(1+h[9])*g-1,Mn.repeat.y=1/g,Mn.offset.y=1-(1-Mn.offset.y)/g}_e||xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),Se&&($e=ut===Pt?H:P==="hit"?Xt:fn(Pt,1),$("mode",Pt===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t;(P==="dig"||P==="set"||P==="hit")&&$e===H?(t=Rp.set(0,.738,-.031).applyQuaternion($e.body.quaternion).multiply($e.r.scale).applyQuaternion($e.r.quaternion).add($e.r.position),t.y+=.31,t.project(xe),t.y+=10/innerHeight,P==="hit"&&(t.x-=$e.s*pt(0,.42,.61-xt)*.039)):t=Rp.set($e.x,2.05+$e.jump-(P==="hit"?.35:0),$e.z+(P==="hit"?.22:0)).project(xe),P==="hit"&&!_e&&$e!==H&&(t.x-=.012),t.x=K(t.x,-.934,.94),D("marker").style.left=(t.x+1)*50+"%",D("marker").style.top=(1-t.y)*50+"%",yo.position.set($e.x,.03,$e.z),ju.position.copy(yo.position),qu.position.copy(yo.position),qu.position.y=.035;let e=P==="dig"&&(J.kind==="cover"||J.help),i=sh(ut)&&P==="serve",s=!e&&(sh(ut)&&["dig","set","hit"].includes(P)||P==="hit"),r=sh(ut)&&P==="hit",o=P==="hit"&&ut!==Pt&&!Kt,a=ut<0?H:P==="hit"?Xt:fn(-1,1),l=ae(a.x,2.16+a.jump,a.z).project(xe);D("opp").hidden=!Kt,D("opp").style.left=(l.x+1)*50+"%",D("opp").style.top=(1-l.y)*50+"%",Qu.visible=Kt,Qu.position.set(a.x,.03,a.z),Kt&&P==="hit"?$("p2hint",ut===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):$("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),li.visible=i||r;let c=kt?.aim??Ja();if(li.position.set(c.x,.032,c.z),fr.visible=li.visible,fr.position.copy(li.position),fr.scale.setScalar(1+Math.sin(be*8)*.22),Ra.visible=Ia.visible=s,s){let h=dh(o?Xt:H);Ra.position.set(h.x,.032,h.z),Ia.position.copy(Ra.position),Ia.scale.setScalar(.75+xt*1.53)}let u=r&&kt?.soft;Ca.visible=ih.visible=r&&!kt&&(!Tt||Math.abs(Tt.z)>4.55);let f=Ja(!0);Ca.position.set(f.x,.052,f.z),ih.position.copy(Ca.position),r&&Tt&&!kt?li.material.color.setHex(Math.abs(Tt.z)<=4.55?5505021:16772442):li.material.color.setHex(16776430);let p=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",Tt?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&P==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&P==="set"?["\u30C8\u30B9","\u901F\u653B",_e?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",P==="point"?Fe.join("\u3000\u2013\u3000"):P==="throw"?"\u30B5\u30FC\u30D6":ut<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(fr.material.color.setHex(r&&(Tt&&Math.abs(Tt.z)<=4.55||kt?.soft)?1306623:16769844),yo.material.color.setHex(s&&xt<=.44?7339909:65522),$("title",(Kt&&(i||s)?ut===1?"1P\u3000":"2P\u3000":"")+(kt||!Kt&&ve&&o?u?"\u30D5\u30A7\u30A4\u30F3\u30C8":kt?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":p[2])),P==="feed"&&$("title",il[sn]+"\u3092\u8A66\u3059"),Fs()&&P==="point")$("title",Tt?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),$("sub","");else if(ce&&P==="point"){let h=D("flash").textContent;$("title",Ke===1?h.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":h.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":h.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(ce&&r&&!kt&&!Tt&&$("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&Tt&&!kt&&Math.abs(Tt.z)<=4.55&&$("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),$("actT",p[0]),$("altT",p[1]),$("sub",i?Kt?ut===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?kt||!Kt&&ve?"":xt<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!ft&&P==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(h=>D("flash").textContent.includes(h))&&(li.visible=!0,li.position.set(le.position.x,.032,le.position.z),li.material.color.setHex(D("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!ft){let h=Io(c.x,c.z),g=h>1e-5,x=Math.abs(c.z)<(i?5.38:3.59),m=g?16726856:x?16750638:h>-.36?16768597:8454134;li.material.color.setHex(m),fr.material.color.setHex(m),li.scale.setScalar(g?1.19:1),kt||(g?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*h)+" cm"):x?$("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):h>-.36?$("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*h))+" cm"):i&&$("title",Tt?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&$("sub",Kt?ut===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!ft&&fi!==2){let h=o?Xt:H,g=dh(h),x=nn(h,g.x,g.z),m=r&&xt<=.41;!kt&&!(o&&ve)&&(m?(!Tt&&Io(c.x,c.z)<-.36&&Math.abs(c.z)>3.59&&$("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),$("sub",xt<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):x>.55?($("title",(Kt?ut===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":P==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+x.toFixed(1)+" m"),$("sub",xt<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):($("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":P==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),$("sub",xt<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":P==="set"?_e?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}Fs()&&P==="serve"&&$("sub",Tt?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),P==="serveTest"&&$("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&($("title",ut===Pt?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),$("actT","\u30AB\u30D0\u30FC"),$("sub",ut===Pt?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),$("altT","\u2014")),D("sweet").style.right=(i?10:11.9/me)+"%",D("sweet").style.width=(i?11:8.8/me)+"%",D("bar").hidden=!(i||s),D("tick").style.left=100*(i?Zn:1-xt/me)+"%",D("good").style.width=i?"32%":Math.min(100,44/me)+"%",D("action").style.opacity=D("alt").style.opacity=i||s?"1":".45",D("action").style.background=s&&xt<.44?"#087c56":"";for(let h of[yo,qu,ju])h.visible=!ft;if(ft)for(let h of[li,fr,Ra,Ia,Ca,ih])h.visible=!1;Py(i,r),ky(i,s,r,o),zy(i,s,r,o),zs.render(jn,xe),ny()}var Yu;function Gy(){let n=gn.map(r=>({...r})),t=le.position.clone(),e=le.rotation.clone(),i={serveOrder:Eo,lastWall:Ga,wall:ee,highlight:uh,until:Co,course:In,clock:be,training:ce,feed:Fi,assist:Wa,phase:P,owner:ut,selected:$e,actor:H,server:Ke,scores:Fe,rem:xt,dur:me,move:Xa,flight:J,wait:di,flashTime:qa,queue:kt,combo:Oi,blockX:Ye,stop:ti,serveMeter:Zn,tip:lh,impact:Mr,quality:bn,teamHit:Ao,second:Me,aimed:Tt,cpuSoft:Ui,reason:pr,memory:Vi,guard:Xt,defense:ve,burst:tn,freeze:Ki},s=D("flash").textContent;return()=>{({serveOrder:Eo,lastWall:Ga,wall:ee,highlight:uh,until:Co,course:In,clock:be,training:ce,feed:Fi,assist:Wa,phase:P,owner:ut,selected:$e,actor:H,server:Ke,scores:Fe,rem:xt,dur:me,move:Xa,flight:J,wait:di,flashTime:qa,queue:kt,combo:Oi,blockX:Ye,stop:ti,serveMeter:Zn,tip:lh,impact:Mr,quality:bn,teamHit:Ao,second:Me,aimed:Tt,cpuSoft:Ui,reason:pr,memory:Vi,guard:Xt,defense:ve,burst:tn,freeze:Ki}=i),gn.forEach((r,o)=>Object.assign(r,n[o])),le.position.copy(t),le.rotation.copy(e),D("a").textContent=Fe[0],D("b").textContent=Fe[1],D("s1").textContent=Ke===1?"\u25CF":"",D("s2").textContent=Ke===-1?"\u25CF":"",D("flash").textContent=s,en={},pi()}}var an=0,vo=.42,Qa=!0,gh=!1,of=!1,xr=1.91,hn=0;var Wy=[.14,1.59,2.88,1.24,.3,.3],Xy=[1.55,1.39,1.57,4.87,1.91,1.91];function xf(){if(be=0,gn.forEach((n,t)=>{n.step=t*.81,n.col=void 0}),df(),Ke=ut=1,Fi=0,ce=hn>=4,ti=Ne=!1,Fe=[0,0],en={},pi(),xn(""),gh=hn===5,an=-Wy[hn],xr=Xy[hn],D("seek").max=Math.round(xr*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===hn)),hn>=4)tf(),Tt=gh?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{br();let n=fh(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Xn(n,"",2),H=fn(-1,0),le.position.set(-2.6,3.08,-1.29),Yp(1,2,5.3,1.02,.71,"spike")}Ki=0}function Bs(n){for(n<an-1e-5&&xf();an<n-1e-6;){!kt&&xt<.17&&ut===1&&(P==="hit"&&hn<4&&(Tt={x:Ye+(Ye-J.to.x)*6.2/Math.abs(J.to.z),z:-6.2}),["hit","dig","set"].includes(P)&&wr(gh));let i=Math.min(.006,n-an);Fo(i),an+=i}Ki=0,D("seek").value=Math.round(an*1e3);let t=be,e=hn===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":hn===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":hn===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":hn===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":P==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":P==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":an<.49?"\u52A9\u8D70":an<.741?"\u8E0F\u307F\u5207\u308A":an<1.064?"\u7A7A\u4E2D\u59FF\u52E2":an<1.212?gh?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":an<1.53?"\u632F\u308A\u629C\u304D":an<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";$("motionName",e),$("elapsed",an.toFixed(2)+"s")}function nm(n){hn=n,xf(),Bs(0),cl(!1),wi()}function qy(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[hn],i=e*K(1.785/n,hn===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][hn],r=[-.143,.062,-.092,-.036][hn];return hn===3&&t&&(s=St(-.346,-.223,pt(1.91,3.41,be))),{zoom:e,sx:i,mid:K(s,1/i-1,1-1/i),shift:r}}function Yy(n){let t=K(innerWidth/1070,.64,1.3);n.save();for(let e of dn(1)){let i=P==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":P==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":P==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":P==="dig"&&e===H?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=Di(ae(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),P==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function _f(n){n!==ft&&(de=null,pi(),n?(Yu=Gy(),of=_e,_e=!1,Wa=!0,$("closeFilm",ce?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):_e=innerWidth/innerHeight<=1.1||of,ft=n,document.body.classList.toggle("film",ft),D("filmBar").hidden=!ft,D("filmTop").hidden=!ft,n?(Qa=!0,D("run").textContent="\u505C\u6B62",xf(),Bs(0)):(Yu(),Yu=null,Xp()),ll(),wi())}function cl(n){Qa=!n,D("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}D("form").onclick=()=>_f(!0);D("closeFilm").onclick=()=>_f(!1);D("run").onclick=()=>{cl(Qa),Qa&&an>=xr-1e-4&&Bs(0)};D("seek").oninput=()=>{cl(!0),Bs(Number(D("seek").value)*.001),wi()};D("rate").onclick=()=>{vo=vo===.42?1:vo===1?.2:.42,$("rate",vo===.42?"\u30B9\u30ED\u30FC":vo===1?"\u7B49\u901F":"\u4F4E\u901F")};function xh(n){cl(!0),Bs(K(an+n/60,0,xr)),wi()}D("backFrame").onclick=()=>xh(-1);D("nextFrame").onclick=()=>xh(1);D("shot").onclick=()=>nm((hn+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>nm(t));function Zy(n){if(!Qa)return;let t=an+n*vo;t>=xr?(Bs(xr),an=t,an>xr+.2&&Bs(0)):Bs(t),wi()}var Ti=0,ln=2,cn=0,im=null;function Ip(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function _r(n,t){let e=D(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}var Jy=[[122,208],[120,206],[113,209],[113,205],[110,203],[118,203],[122,203],[112,201],[111,202],[114,203],[121,198],[116,198],[113,198],[110,198],[110,198],[116,196],[120,196],[113,196],[110,196],[112,196]];function sm(){let n=D("bust"),t=n.getContext("2d"),e=oh[cn]?.[0].image;if(!e){n.hidden=!0;return}let i=Ti===1;t.clearRect(0,0,320,320);let s=(g,x,m)=>{let d=new Path2D(g);t.fillStyle=x,t.fill(d),m&&(t.lineWidth=2,t.strokeStyle=m,t.stroke(d))},r="#"+cf[cn].toString(16),o="#10172b",a=i?"#70142c":"#0b2768",l=i?"#dd293c":"#164fb3",c=i?"#ffab44":"#66edff";s("M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",r,o),s("M122 168L198 168L198 190L160 216L130 204L119 197Z","#66242a77"),s("M122 186L145 234L114 215Z","#81332c50"),s("M199 191L176 236L198 214L209 209Z","#79352c42"),s("M143 223L159 227L175 223L161 231Z","#75362c72"),s("M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",l,o);for(let g of[0,1])t.save(),g&&(t.translate(320,0),t.scale(-1,1)),s("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z",a),s("M0 320L11 262L23 250L6 320Z",c),s("M25 240L94 210L107 220L42 242L57 262Z","#ffffff"),s("M27 248L85 228L34 252Z",c),s("M94 208L107 199L115 217L160 240V266L105 229Z",o),s("M95 217L113 233L160 259V265L106 234Z","#ffffff"),s("M78 247L90 282L87 260L128 274Z","#ffffff20"),s("M57 320L71 294L95 320Z",a),t.restore();s("M228 267L248 265L246 288L237 294L226 289Z","#fff"),s("M229 270H245L237 288Z",c),s("M89 284L103 270L107 273L110 269L119 282L108 276Z","#fff"),t.fillStyle="white",t.font="italic 900 26px Arial",t.textAlign="center",t.fillText(i?"AKATSUKI":"AONAGI",160,309,135);let[u,f]=Jy[cn],p=191/f,h=(f+3)/220;t.drawImage(e,0,0,e.width,e.height*h,160-u*p,5,220*p,220*p*h),n.hidden=!1}var Pp="",Zu=-1,Lp=-1,nh=-1;function Ar(){hr[3]=ei?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=Ro(),t=Yn[Ti],e=Us[cn],i=t.indexOf(cn);_r("format",Qn?0:ei?1:2),_r("myTeam",Ti),_r("moveTypes",sn),Qi?lm():$("explain",Y1[sn]);let s=Kt?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU";D("myTeam").lastElementChild.textContent!==s&&(D("myTeam").lastElementChild.textContent=s);let r=D("cards"),o=D("positions");r.childElementCount||(r.innerHTML=Us.map((l,c)=>'<button class="card4" data-id="'+c+'" aria-pressed="false" aria-label="'+l.name+" "+l.role+'">'+Ip(c)+"<i></i><b>"+l.name+"</b></button>").join(""),D("meter").innerHTML=W1.map(l=>"<span>"+l+"<b></b><i></i></span>").join(""));let a=t.slice(0,n).join(",");if(a!==Pp){Pp=a;for(let l=0;l<Us.length;l++){let c=t.indexOf(l),u=c>=0&&c<n,f=r.children[l].children[1],p=u?hr[c]:Us[l].role;f.textContent!==p&&(f.textContent=p),f.classList.toggle("pick",u)}o.childElementCount!==n&&(o.innerHTML=t.slice(0,n).map((l,c)=>'<button data-slot="'+c+'" aria-pressed="false">'+Ip(0)+"<span><small></small><b></b></span></button>").join(""),nh=-1);for(let l=0;l<n;l++){let c=o.children[l],u=t[l];c.dataset.player!==String(u)&&(c.dataset.player=u,c.firstElementChild.style.setProperty("--spot",u%5*25+"% "+Math.floor(u/5)*100/3+"%"),c.querySelector("small").textContent=wn()&&l===2?"\u53F3\u7FFC\u30FB\u521D\u7403":hr[l],c.querySelector("b").textContent=Us[u].name.split(" ")[0])}}nh!==ln&&(o.children[nh]?.setAttribute("aria-pressed","false"),o.children[ln].setAttribute("aria-pressed","true"),nh=ln),(Zu!==cn||Lp!==Ti)&&(r.children[Zu]?.setAttribute("aria-pressed","false"),r.children[cn].setAttribute("aria-pressed","true"),Zu=cn,Lp=Ti,D("hero").firstElementChild.style.setProperty("--spot",cn%5*25+"% "+Math.floor(cn/5)*100/3+"%"),sm(),D("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",D("heroInk").lastElementChild.textContent=e.name,e.v.forEach((l,c)=>{let u=D("meter").children[c];u.style.setProperty("--rank",l+"%"),u.style.setProperty("--hue",l>=90?"#ffdd67":"#66e8ff"),u.firstElementChild.textContent=l}),D("note").innerHTML="<b>"+Ha[cn][0]+"</b>\u3000"+Ha[cn][1]),D("sign").disabled=ln===i,$("sign",ln===i?hr[ln]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?hr[i]+" \u3068 "+hr[ln]+" \u3092\u5165\u308C\u66FF\u3048":hr[ln]+"\u306E"+Us[t[ln]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3")}function yf(n){im=JSON.stringify([Yn,Qn,sn,ei]),Oe=!0,en={},pi(),Ti=Qi&&Pt===-1?1:0,ln=2,cn=Yn[Ti][ln],D("draft").hidden=!1,D("exitDraft").hidden=!n,D("home").hidden=n,Ar()}D("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(im);Yn[0]=n[0],Yn[1]=n[1],Qn=t,ei=i,sn=e,Oe=!1,D("draft").hidden=!0,ti||Hs(!1)};D("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(cn=Number(t.dataset.id),Ar())};D("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&(ln=Number(t.dataset.slot),cn=Yn[Ti][ln],Ar())};D("sign").onclick=()=>{let n=Yn[Ti],t=n.indexOf(cn);t>=0&&(n[t]=n[ln]),n[ln]=cn,Ar()};var Cr=(n,t)=>Array.from(D(n).children).forEach((e,i)=>e.onclick=()=>t(i));Cr("format",n=>{Qn=n===0,ei=n===1,ln>=Ro()&&(ln=2,cn=Yn[Ti][ln]),Ar()});Cr("myTeam",n=>{Ti=n,cn=Yn[n][ln],Ar()});Cr("moveTypes",n=>{sn=n,Ar()});Cr("aimLane",n=>Tr(n+1));Cr("variants",n=>{n===3?hf*=-1:n===4?wo=!wo:sn=n,D("reset").click(),di=.46,xn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?wo?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":il[n],.55)});function vf(n){Oe=!1,D("draft").hidden=!0,ce=!!n,rl=n==="block",wo=!1,gr=!1,hf=Ti===0&&ln===0?-1:1,Fi=0,n&&Kt&&(Kt=!1,document.body.classList.remove("duo"),D("form").hidden=!1,D("practice").hidden=!1,$("duo","2\u4EBA\u5BFE\u6226")),D("duo").hidden=ce,$("practice",ce?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),$("approach","\u64CD\u4F5C\u3000"+il[sn]),D("reset").click(),wh(),Fo(0),wi()}D("editTeam").onclick=()=>yf(!0);D("approach").onclick=()=>{sn=(sn+1)%3,$("approach","\u64CD\u4F5C\u3000"+il[sn]),H?.run&&H.run.time<-.42&&te(H.s)&&(H.run=null)};D("kickoff").onclick=()=>Ky();D("trial").onclick=()=>vf(!0);D("blockTrial").onclick=()=>vf("block");Cr("lessons",n=>{hh=n,D("reset").click(),di=.48,xn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});Cr("wallLane",n=>Tr(n+1,1));var za={timeout:"\u5FA9\u5E30\u3067\u304D\u308B\u6642\u9593\u3092\u904E\u304E\u307E\u3057\u305F\u3002\u65B0\u3057\u3044\u30EB\u30FC\u30E0\u3067\u5BFE\u6226\u3057\u3066\u304F\u3060\u3055\u3044\u3002",revision:"\u5BFE\u6226\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u9055\u3044\u307E\u3059\u30022\u4EBA\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Dp=Yn.map(n=>n.slice()),ja=n=>{ui?.readyState===1&&ui.send(JSON.stringify(n))};function rm(n,t=!1){$("notice",n),D("notice").classList.toggle("warn",t)}function yr(n=""){_e=innerWidth/innerHeight<=1.1;let t=ui;ui=null,t&&(t.readyState===1&&Vt&&!Vt.ended&&t.send(JSON.stringify({type:"leave"})),t.close(4e3,"Leave")),clearTimeout(_h),clearTimeout(tl),ka="",clearTimeout(So),clearInterval(ah),Vt=null,Se=!1,Qi="",Pt=1,Er=0,mr=!1,Oe=!0,Ne=ti=Kt=ce=gr=rl=ft=!1,en={},pi(),de=null,D("gestureGuide").hidden=!0,D("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),D("modal").hidden=D("draft").hidden=D("curtain").hidden=D("roomNum").hidden=D("status").hidden=D("quit").hidden=!0,D("lobby").hidden=!1,D("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])D(e).disabled=!1;D("practice").hidden=D("form").hidden=!1,D("duo").hidden=!0,ll(),$("practice","\u653B\u6483\u7DF4\u7FD2"),$("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),$("marker","1P"),Yn[0]=Dp[0].slice(),Yn[1]=Dp[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),rm(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}var ka="",_h,tl;function om(n=2e4,t=!1){let e=Vt;if(!e||e.ended)return;let i=Date.now();e.until=Math.min(e.until||1/0,i+n),clearTimeout(tl),tl=setTimeout(()=>{Vt===e&&e.until&&yr(za.timeout)},Math.max(0,e.until-i)),pi(),en={},de=null,Lo(t?"\u76F8\u624B\u306E\u901A\u4FE1\u3092\u5F85\u3063\u3066\u3044\u307E\u3059":"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F","\u81EA\u52D5\u3067\u518D\u63A5\u7D9A\u4E2D\u2026")}function Ua(n){if(ui!==n)return;if(!ka||!Vt||Vt.ended)return yr(za.lost);let t=Vt;ui=null,clearTimeout(So),n&&n.readyState<2&&n.close(4011,"Retry"),om(),clearTimeout(_h),_h=setTimeout(()=>{Vt===t&&t.until&&!ui&&Mf(Qi,!0)},Math.min(2100,450*(1+t.attempts++)))}function $y(){let n=Vt;if(!(!n||n.ended)){clearTimeout(tl),clearTimeout(So),clearTimeout(_h),n.until=0,n.attempts=0,n.next=n.nextPart=n.last=performance.now();for(let t of n.local.values())ja(t);n.finished?(Lo((Fe[0]>Fe[1]?1:-1)===Pt?"\u52DD\u5229":"\u6557\u5317",Fe.join("\u3000\u2212\u3000")),ja({type:"end"})):n.tick<60?Lo("\u901A\u4FE1\u304C\u623B\u308A\u307E\u3057\u305F",String(Math.ceil((60-n.tick)/20)),!0):(D("curtain").hidden=!0,xn("\u5BFE\u6226\u518D\u958B",.8))}}function Mf(n,t=!1){if(ui)return;let e;try{let i=(location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n+"?v=8";e=t?new WebSocket(i,["court-v5","seat."+ka]):new WebSocket(i)}catch{return t?Ua(null):yr("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}ui=e,rm("\u63A5\u7D9A\u4E2D\u2026");for(let i of["cpuGame","make","join"])D(i).disabled=!0;So=setTimeout(()=>{ui===e&&(t?Ua(e):yr(za.lost))},t?3800:12e3),e.onclose=()=>Ua(e),e.onerror=()=>{e===ui&&Ua(e)},e.onmessage=i=>{if(e!==ui)return;let s=JSON.parse(i.data);if(Array.isArray(s)){if(!Vt||Vt.finished)return;let r=s[0];if(r<Vt.tick||r>Vt.tick+15)return;Vt.remote.set(r,s),Vt.last=performance.now();return}if(s.type==="error")return yr(za[s.why]||za.lost);s.type==="hello"&&(clearTimeout(So),Pt=s.slot?-1:1,Qi=s.num,document.body.classList.add("net"),D("lobby").hidden=!0,D("roomNum").hidden=D("status").hidden=!1,$("roomNum","ROOM\u3000"+Qi),$("home","\u9000\u51FA"),$("kickoff","\u6E96\u5099\u5B8C\u4E86"),am()),s.type==="lobby"&&(Ba=s.ready,Oe&&lm()),s.type==="start"&&(ka=s.key,Qy(s.teams)),s.type==="hold"&&(clearTimeout(So),om(s.ms,!0)),s.type==="resumed"&&$y(),s.type==="finished"&&(clearTimeout(tl),ka="",Ba=[!1,!1],Vt&&(Vt.ended=!0,D("again").hidden=!1))}}function am(){Se=!1,Vt=null,ti=Ne=!1,mr=!1,ce=!1,D("curtain").hidden=D("quit").hidden=!0,sn=0,Qn=!1,ei=!0,yf(!1)}function lm(){let n=Pt===1?0:1;mr=!!Ba[n],D("draft").classList.toggle("locked",mr),$("kickoff",mr?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),$("status",Ba.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":Ba[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),$("explain",Pt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function Ky(){if(!Qi)return vf(!1);let n=Yn[Pt===1?0:1].slice(0,4);new Set(n).size===4&&ja({type:"ready",team:mr?null:n})}function Lo(n,t,e=!1,i=!1){D("curtain").hidden=!1,D("curtain").classList.toggle("count",e),$("flag",n),$("countdown",t),D("again").hidden=!Vt?.ended,D("cancelQuit").hidden=!i}function Qy(n){Oe=!1,Se=!0,mr=!1,D("draft").hidden=!0,D("draft").classList.remove("locked"),D("quit").hidden=!1;for(let t=0;t<2;t++)Yn[t]=[...n[t],...Us.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(Pt===1?0:1))),$("marker","\u81EA\u5206"),Er=0,be=0,un=1,fi=1,sn=0,Wa=!1,Oa=!0,ce=Kt=!1,ei=!0,Qn=!1,_e=!1,Vt={attempts:0,until:0,remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},D("reset").click(),wh(),Fo(0),wi(),Lo(Pt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(ah),ah=setInterval(Np,10),Np()}function jy(){if(!Vt||Vt.finished)return;Vt.finished=!0,Ne=ti=!0,clearInterval(ah),pi();let n=Fe[0]>Fe[1]?1:-1;Lo(n===Pt?"\u52DD\u5229":"\u6557\u5317",Fe.join("\u3000\u2212\u3000")),ja({type:"end"})}function tv(n,t=!1,e=xt){if(!Vt||Vt.finished||Vt.tick<60||Vt.action||!D("curtain").hidden||ut!==Pt&&P!=="hit"||!["serve","hit","set","dig"].includes(P))return;if(P!=="serve"&&xt>.71){xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let i=ut===Pt?Ja(P==="hit"&&n,Pt):null;Vt.action={a:n?2:1,stage:Er,reserved:t,meter:P==="serve"?1+Math.round(Zn*1e3):Vs(Pt)?1+Math.round(e*1e3):0,x:Math.round((i?.x||0)*100),z:Math.round((i?.z||0)*100),pick:Ue}}function ev(){Kp();let n=Vt.action;Vt.action=null;let t=Os(Pt),e=Vt.wall;return Vt.wall=0,[Vt.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??Er,n?.reserved?1:0,n?.meter??0]}function Up(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(Vt.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===Er&&(s[4]&&P==="hit"&&ut!==r&&pf(s[4],r),s[3])){let o=Tt,a=Ue;Tt=s[6]?{x:s[5]/100,z:s[6]/100}:null,Ue=s[7],r===ut&&P==="serve"&&s[10]>=1&&s[10]<=1001&&(Zn=(s[10]-1)/1e3);let l=Vs(r),c=l&&s[10]>0?K((s[10]-1)/1e3,xt,xt+.2):xt;wr(s[3]===2,r,!!l&&s[9]===1,c),Tt=o,Ue=a}}Vt.remaining=5}function Np(){let n=Vt;if(!n||n.finished||n.until)return;let t=performance.now();if(t-n.last>5500)return Ua(ui);if(t-n.last>1900&&n.tick>=60&&D("curtain").hidden&&$("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=ev();n.local.set(e[0],e),ja(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),vr=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i-12),n.remote.delete(i),n.tick<60){$("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(D("curtain").hidden=!0,$("flash","")),Pt===1?Up(s,r):Up(r,s)}Fo(.0076*$p()),n.remaining--,n.nextPart+=10}}finally{vr=!1}}D("cpuGame").onclick=()=>{D("lobby").hidden=!0,Qn=!1,ei=!0,$("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),yf(!1)};D("make").onclick=()=>Mf("create");D("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};D("joinForm").onsubmit=n=>{n.preventDefault();let t=D("pin").value;/^[1-9]\d{5}$/.test(t)&&Mf(t)};D("home").onclick=D("homeCpu").onclick=D("leaveNow").onclick=()=>yr();D("quit").onclick=()=>{!Vt?.finished&&!Vt?.until&&Vt.tick>=60&&Lo("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};D("cancelQuit").onclick=()=>D("curtain").hidden=!0;D("again").onclick=()=>{Vt?.ended&&am()};D("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(Qi),$("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>$("roomNum","ROOM\u3000"+Qi),1050)}catch{$("roomNum",Qi)}};yr();gf(al,!1);br();Fo(0);xe.updateMatrixWorld();var Ju=performance.now();function Na(n){Hy(n-Ju,n);let t=Math.max(0,Math.min(.09,(n-Ju)*.001));if(Ju=n,Se){Vt.finished||wi(),requestAnimationFrame(Na);return}if(Oe){requestAnimationFrame(Na);return}if(ft){Zy(t),requestAnimationFrame(Na);return}if(!Ne){if(Ki>0){let e=Math.min(Ki,t);t-=e,Ki-=e}for(t*=(Oa?.76:1)*(ce?.85:1);t>0&&!Ne;){Kp();let e=Math.min(.01,t);Fo(e*$p()),t-=e}wi()}requestAnimationFrame(Na)}requestAnimationFrame(Na);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

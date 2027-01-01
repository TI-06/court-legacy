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
(()=>{var od=0,pu=1,ad=2;var Sa=1,ld=2,qi=3,hs=0,En=1,bi=2,fs=0,js=1,mu=2,gu=3,xu=4,cd=5,Is=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,gd=202,xd=203,Ol=204,Bl=205,_d=206,vd=207,yd=208,Md=209,bd=210,Sd=211,Td=212,wd=213,Ed=214,rc=0,oc=1,ac=2,tr=3,lc=4,cc=5,hc=6,uc=7,fc=0,Ad=1,Cd=2,ds=0,Rd=1,Id=2,Pd=3,Ld=4,Dd=5,Ud=6,Nd=7;var _u=300,or=301,ar=302,dc=303,pc=304,Ta=306,jr=1e3,Wi=1001,to=1002,Mi=1003,Fd=1004;var wa=1005;var Li=1006,mc=1007;var Yi=1008;var Ui=1009,vu=1010,yu=1011,mo=1012,gc=1013,Fs=1014,Zi=1015,go=1016,xc=1017,_c=1018,xo=1020,Mu=35902,bu=35899,Su=1021,Tu=1022,Si=1023,eo=1026,_o=1027,wu=1028,vc=1029,Eu=1030,yc=1031;var Mc=1033,Ea=33776,Aa=33777,Ca=33778,Ra=33779,bc=35840,Sc=35841,Tc=35842,wc=35843,Ec=36196,Ac=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Zc=36285,Jc=36286;var Ko=2300,zl=2301,Nl=2302,ou=2400,au=2401,lu=2402;var Od=3200,Bd=3201;var $c=0,zd=1,ps="",Fn="srgb",er="srgb-linear",Qo="linear",Ae="srgb";var Qs=7680;var cu=519,kd=512,Vd=513,Hd=514,Au=515,Gd=516,Wd=517,Xd=518,qd=519,kl=35044;var Cu="300 es",Pi=2e3,jo=2001;var us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nh=Math.PI/180,Vl=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function C0(n,t){return(n%t+t)%t}function Fh(n,t,e){return(1-e)*n+e*t}function Gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==m||c!==f||h!==g){let d=1-a,p=l*m+c*f+h*g+u*x,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let A=Math.sqrt(T),w=Math.atan2(A,p*_);d=Math.sin(d*w)/A,a=Math.sin(a*w)/A}let M=a*_;if(l=l*d+m*M,c=c*d+f*M,h=h*d+g*M,u=u*d+x*M,d===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*m,t[e+1]=l*g+h*m+c*u-a*f,t[e+2]=c*g+h*f+a*m-l*u,t[e+3]=h*g-a*u-l*m-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),m=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"YXZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"ZXY":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"ZYX":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"YZX":this._x=m*h*u+c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u-m*f*g;break;case"XZY":this._x=m*h*u-c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=i+a+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,m=Math.sin(e*h)/c;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new k,Of=new Xe,se=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],f=i[5],g=i[8],x=s[0],d=s[3],p=s[6],_=s[1],T=s[4],M=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*d+a*T+l*w,r[6]=o*p+a*M+l*E,r[1]=c*x+h*_+u*A,r[4]=c*d+h*T+u*w,r[7]=c*p+h*M+u*E,r[2]=m*x+f*_+g*A,r[5]=m*d+f*T+g*w,r[8]=m*p+f*M+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,m=a*l-h*r,f=c*r-o*l,g=e*u+i*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=m*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new se;function Ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=no("canvas");return n.style.display="block",n}var Bf={};function io(n){n in Bf||(Bf[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:t,whitePoint:i,transfer:Qo,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var _e=R0();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=no("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I0=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var P0=0,kh=new k,Hn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Li,o=Yi,a=Si,l=Ui,c=n.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Rs(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=_u;Hn.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],f=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(p+1)/2,w=(h+m)/4,E=(u+x)/4,L=(g+d)/4;return T>M&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=E/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=L/r),this.set(i,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-x)/_,this.z=(m-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new so(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ta=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),ml.subVectors(this.max,Wo),Fr.subVectors(t.a,Wo),Or.subVectors(t.b,Wo),Br.subVectors(t.c,Wo),Ss.subVectors(Or,Fr),Ts.subVectors(Br,Or),Zs.subVectors(Fr,Br);let e=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-Zs.z,Zs.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,Zs.z,0,-Zs.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-Zs.y,Zs.x,0];return!Vh(e,Fr,Or,Br,ml)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,Fr,Or,Br,ml))?!1:(gl.crossVectors(Ss,Ts),e=[gl.x,gl.y,gl.z],Vh(e,Fr,Or,Br,ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new k,new k,new k,new k,new k,new k,new k,new k],Ci=new k,pl=new Ps,Fr=new k,Or=new k,Br=new k,Ss=new k,Ts=new k,Zs=new k,Wo=new k,ml=new k,gl=new k,Js=new k;function Vh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Js.fromArray(n,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var L0=new Ps,Xo=new k,Hh=new k,ro=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):L0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Hh)),this.expandByPoint(Xo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},is=new k,Gh=new k,xl=new k,ws=new k,Wh=new k,_l=new k,Xh=new k,ea=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gh.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xl),a=ws.dot(this.direction),l=-ws.dot(xl),c=ws.lengthSq(),h=Math.abs(1-o*o),u,m,f,g;if(h>0)if(u=o*l-a,m=o*a-l,g=r*h,u>=0)if(m>=-g)if(m<=g){let x=1/h;u*=x,m*=x,f=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(xl,m),f}intersectSphere(t,e){is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){Wh.subVectors(e,t),_l.subVectors(i,t),Xh.crossVectors(Wh,_l);let o=this.direction.dot(Xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let l=a*this.direction.dot(_l.crossVectors(ws,_l));if(l<0)return null;let c=a*this.direction.dot(Wh.cross(ws));if(c<0||l+c>o)return null;let h=-a*ws.dot(Xh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,m,f,g,x,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,m,f,g,x,d)}set(t,e,i,s,r,o,a,l,c,h,u,m,f,g,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=m,p[3]=f,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,f=l*u,g=c*h,x=c*u;e[0]=m+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,f=l*u,g=c*h,x=c*u;e[0]=m-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=m*c+x,e[1]=l*u,e[5]=x*c+m,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-m*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=m-x*u}else if(t.order==="XZY"){let m=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D0,t,U0)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Es.crossVectors(i,ai),Es.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Es.crossVectors(i,ai)),Es.normalize(),vl.crossVectors(ai,Es),s[0]=Es.x,s[4]=vl.x,s[8]=ai.x,s[1]=Es.y,s[5]=vl.y,s[9]=ai.y,s[2]=Es.z,s[6]=vl.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],f=i[13],g=i[2],x=i[6],d=i[10],p=i[14],_=i[3],T=i[7],M=i[11],A=i[15],w=s[0],E=s[4],L=s[8],b=s[12],v=s[1],P=s[5],U=s[9],F=s[13],W=s[2],J=s[6],G=s[10],nt=s[14],H=s[3],ct=s[7],st=s[11],_t=s[15];return r[0]=o*w+a*v+l*W+c*H,r[4]=o*E+a*P+l*J+c*ct,r[8]=o*L+a*U+l*G+c*st,r[12]=o*b+a*F+l*nt+c*_t,r[1]=h*w+u*v+m*W+f*H,r[5]=h*E+u*P+m*J+f*ct,r[9]=h*L+u*U+m*G+f*st,r[13]=h*b+u*F+m*nt+f*_t,r[2]=g*w+x*v+d*W+p*H,r[6]=g*E+x*P+d*J+p*ct,r[10]=g*L+x*U+d*G+p*st,r[14]=g*b+x*F+d*nt+p*_t,r[3]=_*w+T*v+M*W+A*H,r[7]=_*E+T*P+M*J+A*ct,r[11]=_*L+T*U+M*G+A*st,r[15]=_*b+T*F+M*nt+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],f=t[14],g=t[3],x=t[7],d=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*m+i*c*m+s*a*f-i*l*f)+x*(+e*l*f-e*c*m+r*o*m-s*o*f+s*c*h-r*l*h)+d*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*m+s*o*u-i*o*m+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],f=t[11],g=t[12],x=t[13],d=t[14],p=t[15],_=u*d*c-x*m*c+x*l*f-a*d*f-u*l*p+a*m*p,T=g*m*c-h*d*c-g*l*f+o*d*f+h*l*p-o*m*p,M=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,A=g*u*l-h*x*l-g*a*m+o*x*m+h*a*d-o*u*d,w=e*_+i*T+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=_*E,t[1]=(x*m*r-u*d*r-x*s*f+i*d*f+u*s*p-i*m*p)*E,t[2]=(a*d*r-x*l*r+x*s*c-i*d*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*m*r-u*s*c+i*m*c+a*s*f-i*l*f)*E,t[4]=T*E,t[5]=(h*d*r-g*m*r+g*s*f-e*d*f-h*s*p+e*m*p)*E,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*p-e*l*p)*E,t[7]=(o*m*r-h*l*r+h*s*c-e*m*c-o*s*f+e*l*f)*E,t[8]=M*E,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*E,t[12]=A*E,t[13]=(h*x*s-g*u*s+g*i*m-e*x*m-h*i*d+e*u*d)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*d-e*a*d)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*m+e*a*m)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,m=r*c,f=r*h,g=r*u,x=o*h,d=o*u,p=a*u,_=l*c,T=l*h,M=l*u,A=i.x,w=i.y,E=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(m+p))*w,s[6]=(d+_)*w,s[7]=0,s[8]=(g+T)*E,s[9]=(d-_)*E,s[10]=(1-(m+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let c=1/r,h=1/o,u=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),m=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),m=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Pi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new k,Ri=new Ge,D0=new k(0,0,0),U0=new k(1,1,1),Es=new k,vl=new k,ai=new k,Vf=new Ge,Hf=new Xe,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N0=0,Gf=new k,kr=new Xe,ss=new Ge,yl=new k,qo=new k,F0=new k,O0=new Xe,Wf=new k(1,0,0),Xf=new k(0,1,0),qf=new k(0,0,1),Yf={type:"added"},B0={type:"removed"},Vr={type:"childadded",child:null},qh={type:"childremoved",child:null},wn=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Gn,i=new Xe,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new se}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yl.copy(t):yl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(qo,yl,this.up):ss.lookAt(yl,qo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(ss),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};wn.DEFAULT_UP=new k(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new k,rs=new k,Yh=new k,os=new k,Hr=new k,Gr=new k,Zf=new k,Zh=new k,Jh=new k,$h=new k,Kh=new qe,Qh=new qe,jh=new qe,as=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),rs.subVectors(i,e),Yh.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(rs),l=Ii.dot(Yh),c=rs.dot(rs),h=rs.dot(Yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(c*l-a*h)*m,g=(o*h-a*l)*m;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kh.setScalar(0),Qh.setScalar(0),jh.setScalar(0),Kh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),rs.subVectors(t,e),Ii.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ii.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,i),Gr.subVectors(r,i),Zh.subVectors(t,i);let l=Hr.dot(Zh),c=Gr.dot(Zh);if(l<=0&&c<=0)return e.copy(i);Jh.subVectors(t,s);let h=Hr.dot(Jh),u=Gr.dot(Jh);if(h>=0&&u<=h)return e.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Hr,o);$h.subVectors(t,r);let f=Hr.dot($h),g=Gr.dot($h);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Gr,a);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Zf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Zf,a);let p=1/(d+x+m);return o=x*p,a=m*p,e.copy(i).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function tu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=C0(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=tu(o,r,t+1/3),this.g=tu(o,r,t),this.b=tu(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=Jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return _e.workingToColorSpace(Nn.copy(this),t),Math.round(de(Nn.r*255,0,255))*65536+Math.round(de(Nn.g*255,0,255))*256+Math.round(de(Nn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Fn){_e.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,s=Nn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Ml);let i=Fh(As.h,Ml.h,e),s=Fh(As.s,Ml.s,e),r=Fh(As.l,Ml.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Kt;Kt.NAMES=Jd;var z0=0,Di=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=js,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ol&&(i.blendSrc=this.blendSrc),this.blendDst!==Bl&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ls=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new k,bl=new Wt,k0=0,dn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kl,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}};var na=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ia=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},V0=0,vi=new Ge,eu=new wn,Wr=new k,li=new Ps,Yo=new Ps,vn=new k,Wn=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(li.min,Yo.min),li.expandByPoint(vn),vn.addVectors(li.max,Yo.max),li.expandByPoint(vn)):(li.expandByPoint(Yo.min),li.expandByPoint(Yo.max))}li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),vn.add(Wr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new k,l[L]=new k;let c=new k,h=new k,u=new k,m=new Wt,f=new Wt,g=new Wt,x=new k,d=new k;function p(L,b,v){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),m.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(m),g.sub(m);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),d.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(x),a[b].add(x),a[v].add(x),l[L].add(d),l[b].add(d),l[v].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,b=_.length;L<b;++L){let v=_[L],P=v.start,U=v.count;for(let F=P,W=P+U;F<W;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new k,M=new k,A=new k,w=new k;function E(L){A.fromBufferAttribute(s,L),w.copy(A);let b=a[L];T.copy(b),T.sub(A.multiplyScalar(A.dot(b))).normalize(),M.crossVectors(w,b);let P=M.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,P)}for(let L=0,b=_.length;L<b;++L){let v=_[L],P=v.start,U=v.count;for(let F=P,W=P+U;F<W;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let m=0,f=t.count;m<f;m+=3){let g=t.getX(m+0),x=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,f=e.count;m<f;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),f=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)m[g++]=c[f++]}return new dn(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],f=t(m,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Ge,$s=new ea,Sl=new ro,$f=new k,Tl=new k,wl=new k,El=new k,nu=new k,Al=new k,Kf=new k,Cl=new k,ti=class extends wn{constructor(t=new Wn,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nu.fromBufferAttribute(u,t),o?Al.addScaledVector(nu,h):Al.addScaledVector(nu.sub(e),h))}e.add(Al)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(Sl.containsPoint($s.origin)===!1&&($s.intersectSphere(Sl,$f)===null||$s.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),$s.copy(t.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let d=m[g],p=o[d.materialIndex],_=Math.max(d.start,f.start),T=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let M=_,A=T;M<A;M+=3){let w=a.getX(M),E=a.getX(M+1),L=a.getX(M+2);s=Rl(this,p,t,i,c,h,u,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){let _=a.getX(d),T=a.getX(d+1),M=a.getX(d+2);s=Rl(this,o,t,i,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let d=m[g],p=o[d.materialIndex],_=Math.max(d.start,f.start),T=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let M=_,A=T;M<A;M+=3){let w=M,E=M+1,L=M+2;s=Rl(this,p,t,i,c,h,u,w,E,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){let _=d,T=d+1,M=d+2;s=Rl(this,o,t,i,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function H0(n,t,e,i,s,r,o,a){let l;if(t.side===En?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===hs,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:n}}function Rl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Tl),n.getVertexPosition(l,wl),n.getVertexPosition(c,El);let h=H0(n,t,e,i,Tl,wl,El,Kf);if(h){let u=new k;as.getBarycoord(Kf,Tl,wl,El,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,u,new Wt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,u,new Wt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new k,materialIndex:0};as.getNormal(Tl,wl,El,m.normal),h.face=m,h.barycoord=u}return h}var Ds=class n extends Wn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(x,d,p,_,T,M,A,w,E,L,b){let v=M/E,P=A/L,U=M/2,F=A/2,W=w/2,J=E+1,G=L+1,nt=0,H=0,ct=new k;for(let st=0;st<G;st++){let _t=st*P-F;for(let It=0;It<J;It++){let Zt=It*v-U;ct[x]=Zt*_,ct[d]=_t*T,ct[p]=W,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[d]=0,ct[p]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(It/E),u.push(1-st/L),nt+=1}}for(let st=0;st<L;st++)for(let _t=0;_t<E;_t++){let It=m+_t+J*st,Zt=m+_t+J*(st+1),Dt=m+(_t+1)+J*(st+1),ne=m+(_t+1)+J*st;l.push(It,Zt,ne),l.push(Zt,Dt,ne),H+=6}a.addGroup(f,H,b),f+=H,m+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function On(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function G0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var $d={clone:lr,merge:On},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},sa=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new k,Qf=new Wt,jf=new Wt,Tn=class extends sa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,jf),e.subVectors(jf,Qf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,qr=1,Xl=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let l=new Tn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,m,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ra=class extends Hn{constructor(t=[],e=or,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:fs});r.uniforms.tEquirect.value=e;let o=new ti(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Li),new Xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ls=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ls;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},oa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var aa=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new k,lo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,Zo=new k,Zr=new k,Jr=new k,$r=new Wt,Jo=new Wt,Kd=new Ge,Il=new k,$o=new k,Pl=new k,td=new Wt,iu=new Wt,ed=new Wt,ca=class extends wn{constructor(t=new co){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Wn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new la(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new lo(i,3,0,!1)),Yr.setAttribute("uv",new lo(i,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new Wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ll(Il.set(-.5,-.5,0),Jr,o,Zr,s,r),Ll($o.set(.5,-.5,0),Jr,o,Zr,s,r),Ll(Pl.set(.5,.5,0),Jr,o,Zr,s,r),td.set(0,0),iu.set(1,0),ed.set(1,1);let a=t.ray.intersectTriangle(Il,$o,Pl,!1,Zo);if(a===null&&(Ll($o.set(-.5,.5,0),Jr,o,Zr,s,r),iu.set(0,1),a=t.ray.intersectTriangle(Il,Pl,$o,!1,Zo),a===null))return;let l=t.ray.origin.distanceTo(Zo);l<t.near||l>t.far||e.push({distance:l,point:Zo.clone(),uv:as.getInterpolation(Zo,Il,$o,Pl,td,iu,ed,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ll(n,t,e,i,s,r){$r.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Jo.x=r*$r.x-s*$r.y,Jo.y=s*$r.x+r*$r.y):Jo.copy($r),n.copy(t),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(Kd)}var su=new k,Y0=new k,Z0=new se,yi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=su.subVectors(i,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z0.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new ro,J0=new Wt(.5,.5),Dl=new k,ho=class{constructor(t=new yi,e=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],f=r[7],g=r[8],x=r[9],d=r[10],p=r[11],_=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-_).normalize(),s[1].setComponents(c+o,f+h,p+g,A+_).normalize(),s[2].setComponents(c+a,f+u,p+x,A+T).normalize(),s[3].setComponents(c-a,f-u,p-x,A-T).normalize(),i)s[4].setComponents(l,m,d,M).normalize(),s[5].setComponents(c-l,f-m,p-d,A-M).normalize();else if(s[4].setComponents(c-l,f-m,p-d,A-M).normalize(),e===Pi)s[5].setComponents(c+l,f+m,p+d,A+M).normalize();else if(e===jo)s[5].setComponents(l,m,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=J0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends Hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Hn{constructor(t,e,i=Fs,s,r,o,a=Mi,l=Mi,c,h=eo,u=1){if(h!==eo&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fa=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var da=class n extends Wn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],f=[],g=0,x=[],d=i/2,p=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(m,3)),this.setAttribute("uv",new We(f,2));function _(){let M=new k,A=new k,w=0,E=(e-t)/i;for(let L=0;L<=r;L++){let b=[],v=L/r,P=v*(e-t)+t;for(let U=0;U<=s;U++){let F=U/s,W=F*l+a,J=Math.sin(W),G=Math.cos(W);A.x=P*J,A.y=-v*i+d,A.z=P*G,u.push(A.x,A.y,A.z),M.set(J,E,G).normalize(),m.push(M.x,M.y,M.z),f.push(F,1-v),b.push(g++)}x.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let v=x[b][L],P=x[b+1][L],U=x[b+1][L+1],F=x[b][L+1];(t>0||b!==0)&&(h.push(v,P,F),w+=3),(e>0||b!==r-1)&&(h.push(P,U,F),w+=3)}c.addGroup(p,w,0),p+=w}function T(M){let A=g,w=new Wt,E=new k,L=0,b=M===!0?t:e,v=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,d*v,0),m.push(0,v,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let W=U/s*l+a,J=Math.cos(W),G=Math.sin(W);E.x=b*G,E.y=d*v,E.z=b*J,u.push(E.x,E.y,E.z),m.push(0,v,0),w.x=J*.5+.5,w.y=G*.5*v+.5,f.push(w.x,w.y),g++}for(let U=0;U<s;U++){let F=A+U,W=P+U;M===!0?h.push(W,W+1,F):h.push(W+1,W,F),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var uo=class n extends Wn{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,m=new Wt,f=new k,g=new k,x=new k,d=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:d=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-d,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:d=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-d,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let T=i+_*h*s,M=Math.sin(T),A=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*A,o.push(u.x,u.y,u.z),m.x=_/e,m.y=w/(t.length-1),a.push(m.x,m.y);let E=l[3*w+0]*M,L=l[3*w+1],b=l[3*w+0]*A;c.push(E,L,b)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let M=T+_*t.length,A=M,w=M+t.length,E=M+t.length+1,L=M+1;r.push(A,w,L),r.push(E,L,w)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var nr=class n extends Wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,m=e/l,f=[],g=[],x=[],d=[];for(let p=0;p<h;p++){let _=p*m-o;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-_,0),x.push(0,0,1),d.push(T/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let T=_+c*p,M=_+c*(p+1),A=_+1+c*(p+1),w=_+1+c*p;f.push(T,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class n extends Wn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,m=(e-t)/s,f=new k,g=new Wt;for(let x=0;x<=s;x++){for(let d=0;d<=i;d++){let p=r+d/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=m}for(let x=0;x<s;x++){let d=x*(i+1);for(let p=0;p<i;p++){let _=p+d,T=_,M=_+i+1,A=_+i+2,w=_+1;a.push(T,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ir=class n extends Wn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,m=new k,f=[],g=[],x=[],d=[];for(let p=0;p<=i;p++){let _=[],T=p/i,M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),m.copy(u).normalize(),x.push(m.x,m.y,m.z),d.push(w+M,1-T),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let T=h[p][_+1],M=h[p][_],A=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&f.push(T,M,w),(p!==i-1||l<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class extends Di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ga=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sr=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ul(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=t,a=2*e-i;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case au:o=t,l=2*i-e;break;case lu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,d=x*g,p=-m*d+2*m*x-m*g,_=(1+m)*d+(-1.5-2*m)*x+(-.5+m)*g+1,T=(-1-f)*d+(1.5+f)*x+.5*g,M=f*d-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[c+A]+T*o[l+A]+M*o[u+A];return r}},$l=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},Kl=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ul(e,this.TimeBufferType),this.values=Ul(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ul(t.times,Array),values:Ul(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,m=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[m+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,m=o*i;for(let f=0;f!==i;++f)e[m+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=zl;var Us=class extends hi{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Ko;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="color";var jl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="number";var tc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},xa=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends hi{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ko;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="vector";var Fl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new nc,fo=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new WeakMap,ic=class extends fo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Kr.get(o);u===void 0&&(u=[],Kr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=no("img");function l(){h(),e&&e(this);let u=Kr.get(this)||[];for(let m=0;m<u.length;m++){let f=u[m];f.onLoad&&f.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Fl.remove(`image:${t}`);let m=Kr.get(this)||[];for(let f=0;f<m.length;f++){let g=m[f];g.onError&&g.onError(u)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var _a=class extends fo{constructor(t){super(t)}load(t,e,i,s){let r=new Hn,o=new ic(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},va=class extends wn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ru=new Ge,nd=new k,id=new k,hu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ma=class extends sa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends hu{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sc=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pu="\\[\\]\\.:\\/",K0=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",Q0="[^"+Pu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",Lu),tm=/(WCOD+)?/.source.replace("WCOD",Q0),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),im=new RegExp("^"+j0+tm+em+nm+"$"),sm=["material","materials","bones","map"],fu=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=fu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var sd=new Ge,ba=class{constructor(t,e,i=0,s=1/0){this.ray=new ea(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(t,e=!0,i=[]){return du(t,this,i,e),i.sort(rd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)du(t[s],this,i,e);return i.sort(rd),i}};function rd(n,t){return n.distance-t.distance}function du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)du(r[o],t,e,!0)}}function Du(n,t,e,i){let s=rm(i);switch(e){case Su:return n*t;case wu:return n*t/s.components*s.byteLength;case vc:return n*t/s.components*s.byteLength;case Eu:return n*t*2/s.components*s.byteLength;case yc:return n*t*2/s.components*s.byteLength;case Tu:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Mc:return n*t*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case wc:return Math.max(n,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(n){switch(n){case Ui:case vu:return{byteLength:1,components:1};case mo:case yu:case go:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Fs:case gc:case Zi:return{byteLength:4,components:1};case Mu:case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function um(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<u.length;f++){let g=u[m],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,u[m]=x)}u.length=m+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Bx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:Tm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Um,common:Nm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:km,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:_g,map_pars_fragment:vg,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:Tg,morphcolor_vertex:wg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Ig,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:kg,premultiplied_alpha_fragment:Vg,project_vertex:Hg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:Qg,skinning_vertex:jg,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:_x,distanceRGBA_vert:vx,distanceRGBA_frag:yx,equirect_vert:Mx,equirect_frag:bx,linedashed_vert:Sx,linedashed_frag:Tx,meshbasic_vert:wx,meshbasic_frag:Ex,meshlambert_vert:Ax,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Ix,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Ux,meshphysical_vert:Nx,meshphysical_frag:Fx,meshtoon_vert:Ox,meshtoon_frag:Bx,points_vert:zx,points_frag:kx,shadow_vert:Vx,shadow_frag:Hx,sprite_vert:Gx,sprite_frag:Wx},vt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ji={basic:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:On([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:On([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:On([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:On([vt.points,vt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:On([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:On([vt.common,vt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:On([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:On([vt.sprite,vt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:On([vt.common,vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:On([vt.lights,vt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ji.physical={uniforms:On([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Kc={r:0,b:0,g:0},cr=new Gn,Xx=new Ge;function qx(n,t,e,i,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,h,u=null,m=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,A=g(T);A===null?p(a,l):A&&A.isColor&&(p(A,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(T,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===Ta)?(h===void 0&&(h=new ti(new Ds(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:lr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(M.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(cr)),h.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ae,(u!==A||m!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,m=A.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ti(new nr(2,2),new ci({name:"BackgroundMaterial",uniforms:lr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||m!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,m=A.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(Kc,Iu(n)),i.buffers.color.setClear(Kc.r,Kc.g,Kc.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:d,dispose:_}}function Yx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(v,P,U,F,W){let J=!1,G=u(F,U,P);r!==G&&(r=G,c(r.object)),J=f(v,F,U,W),J&&g(v,F,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(v,P,U,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,P,U){let F=U.wireframe===!0,W=i[v.id];W===void 0&&(W={},i[v.id]=W);let J=W[P.id];J===void 0&&(J={},W[P.id]=J);let G=J[F];return G===void 0&&(G=m(l()),J[F]=G),G}function m(v){let P=[],U=[],F=[];for(let W=0;W<e;W++)P[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,P,U,F){let W=r.attributes,J=P.attributes,G=0,nt=U.getAttributes();for(let H in nt)if(nt[H].location>=0){let st=W[H],_t=J[H];if(_t===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),st===void 0||st.attribute!==_t||_t&&st.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(v,P,U,F){let W={},J=P.attributes,G=0,nt=U.getAttributes();for(let H in nt)if(nt[H].location>=0){let st=J[H];st===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(st=v.instanceColor));let _t={};_t.attribute=st,st&&st.data&&(_t.data=st.data),W[H]=_t,G++}r.attributes=W,r.attributesNum=G,r.index=F}function x(){let v=r.newAttributes;for(let P=0,U=v.length;P<U;P++)v[P]=0}function d(v){p(v,0)}function p(v,P){let U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;U[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),W[v]!==P&&(n.vertexAttribDivisor(v,P),W[v]=P)}function _(){let v=r.newAttributes,P=r.enabledAttributes;for(let U=0,F=P.length;U<F;U++)P[U]!==v[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function T(v,P,U,F,W,J,G){G===!0?n.vertexAttribIPointer(v,P,U,W,J):n.vertexAttribPointer(v,P,U,F,W,J)}function M(v,P,U,F){x();let W=F.attributes,J=U.getAttributes(),G=P.defaultAttributeValues;for(let nt in J){let H=J[nt];if(H.location>=0){let ct=W[nt];if(ct===void 0&&(nt==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),nt==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){let st=ct.normalized,_t=ct.itemSize,It=t.get(ct);if(It===void 0)continue;let Zt=It.buffer,Dt=It.type,ne=It.bytesPerElement,z=Dt===n.INT||Dt===n.UNSIGNED_INT||ct.gpuType===gc;if(ct.isInterleavedBufferAttribute){let Q=ct.data,mt=Q.stride,Pt=ct.offset;if(Q.isInstancedInterleavedBuffer){for(let rt=0;rt<H.locationSize;rt++)p(H.location+rt,Q.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<H.locationSize;rt++)d(H.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let rt=0;rt<H.locationSize;rt++)T(H.location+rt,_t/H.locationSize,Dt,st,mt*ne,(Pt+_t/H.locationSize*rt)*ne,z)}else{if(ct.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,ct.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Q=0;Q<H.locationSize;Q++)d(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Q=0;Q<H.locationSize;Q++)T(H.location+Q,_t/H.locationSize,Dt,st,_t*ne,_t/H.locationSize*Q*ne,z)}}else if(G!==void 0){let st=G[nt];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(H.location,st);break;case 3:n.vertexAttrib3fv(H.location,st);break;case 4:n.vertexAttrib4fv(H.location,st);break;default:n.vertexAttrib1fv(H.location,st)}}}}_()}function A(){L();for(let v in i){let P=i[v];for(let U in P){let F=P[U];for(let W in F)h(F[W].object),delete F[W];delete P[U]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let P=i[v.id];for(let U in P){let F=P[U];for(let W in F)h(F[W].object),delete F[W];delete P[U]}delete i[v.id]}function E(v){for(let P in i){let U=i[P];if(U[v.id]===void 0)continue;let F=U[v.id];for(let W in F)h(F[W].object),delete F[W];delete U[v.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function Zx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,m){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,m,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*m[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Si&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let L=E===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zi&&!L)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function $x(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||i!==0||s;return s=m,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,f){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:i,T=_*4,M=p.clippingState||null;l.value=M,M=h(g,m,T,f);for(let A=0;A!==T;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,m,f,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let p=f+x*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,M=f;T!==x;++T,M+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}function Kx(n){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=or:a===pc&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===pc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var yo=4,jd=[.125,.215,.35,.446,.526,.582],fr=20,Uu=new Ma,tp=new Kt,Nu=null,Fu=0,Ou=0,Bu=!1,ur=(1+Math.sqrt(5))/2,vo=1/ur,ep=[new k(-ur,vo,0),new k(ur,vo,0),new k(-vo,0,ur),new k(vo,0,ur),new k(0,ur,-vo),new k(0,ur,vo),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Qx=new k,th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Qx}=r;Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nu,Fu,Ou),this._renderer.xr.enabled=Bu,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:go,format:Si,colorSpace:er,depthBuffer:!1},s=np(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){let e=new ti(this._lodPlanes[0],t);this._renderer.compile(e,Uu)}_sceneToCubeUV(t,e,i,s,r){let l=new Tn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,f=u.toneMapping;u.getClearColor(tp),u.toneMapping=ds,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ls({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),d=new ti(new Ds,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(tp),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let A=this._cubeSize;Qc(s,M*A,T>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(d,l),u.render(t,l)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=f,u.autoClear=m,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ti(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Uu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ti(this._lodPlanes[s],c),m=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fr-1),x=r/g,d=isFinite(r)?1+Math.floor(h*x):fr;d>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${fr}`);let p=[],_=0;for(let E=0;E<fr;++E){let L=E/x,b=Math.exp(-L*L/2);p.push(b),E===0?_+=b:E<d&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;m.envMap.value=t.texture,m.samples.value=d,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:T}=this;m.dTheta.value=g,m.mipInt.value=T-i;let M=this._sizeLods[s],A=3*M*(s>T-yo?s-T+yo:0),w=4*(this._cubeSize-M);Qc(e,A,w,3*M,2*M),l.setRenderTarget(e),l.render(u,Uu)}};function jx(n){let t=[],e=[],i=[],s=n,r=n-yo+1+jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-yo?l=jd[o-n+yo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,d=2,p=1,_=new Float32Array(x*g*f),T=new Float32Array(d*g*f),M=new Float32Array(p*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,L=w>2?0:-1,b=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];_.set(b,x*g*w),T.set(m,d*g*w);let v=[w,w,w,w,w,w];M.set(v,p*g*w)}let A=new Wn;A.setAttribute("position",new dn(_,x)),A.setAttribute("uv",new dn(T,d)),A.setAttribute("faceIndex",new dn(M,p)),t.push(A),s>yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function np(n,t,e){let i=new Xi(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function t_(n,t,e){let i=new Float32Array(fr),s=new k(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function ip(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function sp(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function e_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dc||l===pc,h=l===or||l===ar;if(c||h){let u=t.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new th(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new th(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function n_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i_(n,t,e,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(t.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(u){let m=u.attributes;for(let f in m)t.update(m[f],n.ARRAY_BUFFER)}function c(u){let m=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let T=0,M=_.length;T<M;T+=3){let A=_[T+0],w=_[T+1],E=_[T+2];m.push(A,w,w,E,E,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let T=0,M=_.length/3-1;T<M;T+=3){let A=T+0,w=T+1,E=T+2;m.push(A,w,w,E,E,A)}}else return;let d=new(Ru(m)?ia:na)(m,1);d.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,d)}function h(u){let m=r.get(u);if(m){let f=u.index;f!==null&&m.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function s_(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){n.drawElements(i,f,r,m*o),e.update(f,i,1)}function c(m,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,m*o,g),e.update(f,i,g))}function h(m,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,g);let d=0;for(let p=0;p<g;p++)d+=f[p];e.update(d,i,1)}function u(m,f,g,x){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<m.length;p++)c(m[p]/o,f[p],x[p]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function o_(n,t,e){let i=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*u),E=new ta(w,M,A,u);E.type=Zi,E.needsUpdate=!0;let L=T*4;for(let v=0;v<u;v++){let P=d[v],U=p[v],F=_[v],W=M*A*4*v;for(let J=0;J<P.count;J++){let G=J*L;f===!0&&(s.fromBufferAttribute(P,J),w[W+G+0]=s.x,w[W+G+1]=s.y,w[W+G+2]=s.z,w[W+G+3]=0),g===!0&&(s.fromBufferAttribute(U,J),w[W+G+4]=s.x,w[W+G+5]=s.y,w[W+G+6]=s.z,w[W+G+7]=0),x===!0&&(s.fromBufferAttribute(F,J),w[W+G+8]=s.x,w[W+G+9]=s.y,w[W+G+10]=s.z,w[W+G+11]=F.itemSize===4?s.w:1)}}m={count:u,texture:E,size:new Wt(M,A)},i.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function a_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Sp=new Hn,rp=new ua(1,1),Tp=new ta,wp=new Wl,Ep=new ra,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function bo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nh(n,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;hp.set(i),n.uniformMatrix2fv(this.addr,!1,hp),mn(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),mn(e,i)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),mn(e,i)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function v_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rp.compareFunction=Au,r=rp):r=Sp,e.setTexture2D(t||r,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wp,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ep,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tp,s)}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}function C_(n,t){n.uniform1fv(this.addr,t)}function R_(n,t){let e=bo(t,this.size,2);n.uniform2fv(this.addr,e)}function I_(n,t){let e=bo(t,this.size,3);n.uniform3fv(this.addr,e)}function P_(n,t){let e=bo(t,this.size,4);n.uniform4fv(this.addr,e)}function L_(n,t){let e=bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D_(n,t){let e=bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function U_(n,t){let e=bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N_(n,t){n.uniform1iv(this.addr,t)}function F_(n,t){n.uniform2iv(this.addr,t)}function O_(n,t){n.uniform3iv(this.addr,t)}function B_(n,t){n.uniform4iv(this.addr,t)}function z_(n,t){n.uniform1uiv(this.addr,t)}function k_(n,t){n.uniform2uiv(this.addr,t)}function V_(n,t){n.uniform3uiv(this.addr,t)}function H_(n,t){n.uniform4uiv(this.addr,t)}function G_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sp,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wp,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ep,r[o])}function q_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tp,r[o])}function Y_(n){switch(n){case 5126:return C_;case 35664:return R_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function up(n,t){n.seq.push(t),n.map[t.id]=t}function Z_(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(e,c===void 0?new ku(a,n,t):new Vu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Hu(a),up(e,u)),e=u}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var J_=37297,$_=0;function K_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var dp=new se;function Q_(n){_e._getMatrix(dp,_e.workingColorSpace,n);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Qo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K_(n.getShaderSource(t),a)}else return r}function j_(n,t){let e=Q_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t1(n,t){let e;switch(t){case Rd:e="Linear";break;case Id:e="Reinhard";break;case Pd:e="Cineon";break;case Ld:e="ACESFilmic";break;case Ud:e="AgX";break;case Nd:e="Neutral";break;case Dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new k;function e1(){_e.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function i1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ia(n){return n!==""}function mp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(n){return n.replace(r1,a1)}var o1=new Map;function a1(n,t){let e=le[t];if(e===void 0){let i=o1.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gu(e)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(n){return n.replace(l1,c1)}function c1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function h1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function u1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function d1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function p1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h1(e),c=u1(e),h=f1(e),u=d1(e),m=p1(e),f=n1(e),g=i1(r),x=s.createProgram(),d,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(d=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?le.tonemapping_pars_fragment:"",e.toneMapping!==ds?t1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),e1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Gu(o),o=mp(o,e),o=gp(o,e),a=Gu(a),a=mp(a,e),a=gp(a,e),o=xp(o),a=xp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+d+o,M=_+p+a,A=fp(s,s.VERTEX_SHADER,T),w=fp(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(w)||"",J=U.trim(),G=F.trim(),nt=W.trim(),H=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,w);else{let st=pp(s,A,"vertex"),_t=pp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+J+`
`+st+`
`+_t)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(G===""||nt==="")&&(ct=!1);ct&&(P.diagnostics={runnable:H,programLog:J,vertexShader:{log:G,prefix:d},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(A),s.deleteShader(w),L=new Mo(s,x),b=s1(s,x)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,J_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var g1=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xu(t),e.set(t,i)),i}},Xu=class{constructor(t){this.id=g1++,this.code=t,this.usedTimes=0}};function x1(n,t,e,i,s,r,o){let a=new oo,l=new Wu,c=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,v,P,U,F){let W=U.fog,J=F.geometry,G=b.isMeshStandardMaterial?U.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),H=nt&&nt.mapping===Ta?nt.image.height:null,ct=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let st=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_t=st!==void 0?st.length:0,It=0;J.morphAttributes.position!==void 0&&(It=1),J.morphAttributes.normal!==void 0&&(It=2),J.morphAttributes.color!==void 0&&(It=3);let Zt,Dt,ne,z;if(ct){let we=Ji[ct];Zt=we.vertexShader,Dt=we.fragmentShader}else Zt=b.vertexShader,Dt=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),z=l.getFragmentShaderID(b);let Q=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,rt=F.isBatchedMesh===!0,Ct=!!b.map,ce=!!b.matcap,R=!!nt,Ee=!!b.aoMap,jt=!!b.lightMap,Jt=!!b.bumpMap,Nt=!!b.normalMap,ke=!!b.displacementMap,Ft=!!b.emissiveMap,ae=!!b.metalnessMap,_n=!!b.roughnessMap,en=b.anisotropy>0,C=b.clearcoat>0,y=b.dispersion>0,X=b.iridescence>0,tt=b.sheen>0,it=b.transmission>0,j=en&&!!b.anisotropyMap,kt=C&&!!b.clearcoatMap,pt=C&&!!b.clearcoatNormalMap,Ot=C&&!!b.clearcoatRoughnessMap,Bt=X&&!!b.iridescenceMap,ft=X&&!!b.iridescenceThicknessMap,St=tt&&!!b.sheenColorMap,Yt=tt&&!!b.sheenRoughnessMap,zt=!!b.specularMap,Mt=!!b.specularColorMap,re=!!b.specularIntensityMap,N=it&&!!b.transmissionMap,dt=it&&!!b.thicknessMap,xt=!!b.gradientMap,Rt=!!b.alphaMap,ot=b.alphaTest>0,et=!!b.alphaHash,Ut=!!b.extensions,ie=ds;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Le={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:Zt,fragmentShader:Dt,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:rt,batchingColor:rt&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:er,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:ce,envMap:R,envMapMode:R&&nt.mapping,envMapCubeUVHeight:H,aoMap:Ee,lightMap:jt,bumpMap:Jt,normalMap:Nt,displacementMap:m&&ke,emissiveMap:Ft,normalMapObjectSpace:Nt&&b.normalMapType===zd,normalMapTangentSpace:Nt&&b.normalMapType===$c,metalnessMap:ae,roughnessMap:_n,anisotropy:en,anisotropyMap:j,clearcoat:C,clearcoatMap:kt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ot,dispersion:y,iridescence:X,iridescenceMap:Bt,iridescenceThicknessMap:ft,sheen:tt,sheenColorMap:St,sheenRoughnessMap:Yt,specularMap:zt,specularColorMap:Mt,specularIntensityMap:re,transmission:it,transmissionMap:N,thicknessMap:dt,gradientMap:xt,opaque:b.transparent===!1&&b.blending===js&&b.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ot,alphaHash:et,combine:b.combine,mapUv:Ct&&x(b.map.channel),aoMapUv:Ee&&x(b.aoMap.channel),lightMapUv:jt&&x(b.lightMap.channel),bumpMapUv:Jt&&x(b.bumpMap.channel),normalMapUv:Nt&&x(b.normalMap.channel),displacementMapUv:ke&&x(b.displacementMap.channel),emissiveMapUv:Ft&&x(b.emissiveMap.channel),metalnessMapUv:ae&&x(b.metalnessMap.channel),roughnessMapUv:_n&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:kt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(b.sheenRoughnessMap.channel),specularMapUv:zt&&x(b.specularMap.channel),specularColorMapUv:Mt&&x(b.specularColorMap.channel),specularIntensityMapUv:re&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:Rt&&x(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Nt||en),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Ct||Rt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:It,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bi,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)v.push(P),v.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(v,b),T(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function _(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function T(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let v=g[b.type],P;if(v){let U=Ji[v];P=$d.clone(U.uniforms)}else P=b.uniforms;return P}function A(b,v){let P;for(let U=0,F=h.length;U<F;U++){let W=h[U];if(W.cacheKey===v){P=W,++P.usedTimes;break}}return P===void 0&&(P=new m1(n,v,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:L}}function _1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function v1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function vp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,m,f,g,x,d){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:m,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:d},n[t]=p):(p.id=u.id,p.object=u,p.geometry=m,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=d),t++,p}function a(u,m,f,g,x,d){let p=o(u,m,f,g,x,d);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,m,f,g,x,d){let p=o(u,m,f,g,x,d);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,m){e.length>1&&e.sort(u||v1),i.length>1&&i.sort(m||vp),s.length>1&&s.sort(m||vp)}function h(){for(let u=t,m=n.length;u<m;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function y1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yp,n.set(i,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function M1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Kt};break;case"SpotLight":e={position:new k,direction:new k,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function b1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S1=0;function T1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w1(n){let t=new M1,e=b1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Ge,o=new Ge;function a(c){let h=0,u=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,d=0,p=0,_=0,T=0,M=0,A=0,w=0,E=0;c.sort(T1);for(let b=0,v=c.length;b<v;b++){let P=c[b],U=P.color,F=P.intensity,W=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*F,u+=U.g*F,m+=U.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],F);E++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=P.shadow.matrix,_++}i.directional[f]=G,f++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[x]=G;let nt=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,nt.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[x]=nt.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=J,M++}x++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[d]=G,d++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let nt=P.shadow,H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,H.shadowCameraNear=nt.camera.near,H.shadowCameraFar=nt.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[p]=G,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==d||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==T||L.numSpotShadows!==M||L.numSpotMaps!==A||L.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=d,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=d,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=T,L.numSpotShadows=M,L.numSpotMaps=A,L.numLightProbes=E,i.version=S1++)}function l(c,h){let u=0,m=0,f=0,g=0,x=0,d=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let T=c[p];if(T.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),u++}else if(T.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(T.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(d),m++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:i}}function Mp(n){let t=new w1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function E1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(n),t.set(s,[a])):r>=o.length?(a=new Mp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`;function R1(n,t,e){let i=new ho,s=new Wt,r=new Wt,o=new qe,a=new Yl({depthPacking:Bd}),l=new Zl,c={},h=e.maxTextureSize,u={[hs]:En,[En]:hs,[bi]:bi},m=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:A1,fragmentShader:C1}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ti(g,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let p=this.type;this.render=function(w,E,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(fs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=p!==qi&&this.type===qi,W=p===qi&&this.type!==qi;for(let J=0,G=w.length;J<G;J++){let nt=w[J],H=nt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ct=H.getFrameExtents();if(s.multiply(ct),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,H.mapSize.y=r.y)),H.map===null||F===!0||W===!0){let _t=this.type!==qi?{minFilter:Mi,magFilter:Mi}:{};H.map!==null&&H.map.dispose(),H.map=new Xi(s.x,s.y,_t),H.map.texture.name=nt.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let st=H.getViewportCount();for(let _t=0;_t<st;_t++){let It=H.getViewport(_t);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),U.viewport(o),H.updateMatrices(nt,_t),i=H.getFrustum(),M(E,L,H.camera,nt,this.type)}H.isPointLightShadow!==!0&&this.type===qi&&_(H,L),H.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(b,v,P)};function _(w,E){let L=t.update(x);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xi(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,L,m,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,L,f,x,null)}function T(w,E,L,b){let v=null,P=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)v=P;else if(v=L.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=v.uuid,F=E.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let J=W[F];J===void 0&&(J=v.clone(),W[F]=J,E.addEventListener("dispose",A)),v=J}if(v.visible=E.visible,v.wireframe=E.wireframe,b===qi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=L}return v}function M(w,E,L,b,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===qi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let F=t.update(w),W=w.material;if(Array.isArray(W)){let J=F.groups;for(let G=0,nt=J.length;G<nt;G++){let H=J[G],ct=W[H.materialIndex];if(ct&&ct.visible){let st=T(w,ct,b,v);w.onBeforeShadow(n,w,E,L,F,st,H),n.renderBufferDirect(L,null,F,st,w,H),w.onAfterShadow(n,w,E,L,F,st,H)}}}else if(W.visible){let J=T(w,W,b,v);w.onBeforeShadow(n,w,E,L,F,J,null),n.renderBufferDirect(L,null,F,J,w,null),w.onAfterShadow(n,w,E,L,F,J,null)}}let U=w.children;for(let F=0,W=U.length;F<W;F++)M(U[F],E,L,b,v)}function A(w){w.target.removeEventListener("dispose",A);for(let L in c){let b=c[L],v=w.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var I1={[rc]:oc,[ac]:hc,[lc]:uc,[tr]:cc,[oc]:rc,[hc]:ac,[uc]:lc,[cc]:tr};function P1(n,t){function e(){let N=!1,dt=new qe,xt=null,Rt=new qe(0,0,0,0);return{setMask:function(ot){xt!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),xt=ot)},setLocked:function(ot){N=ot},setClear:function(ot,et,Ut,ie,Le){Le===!0&&(ot*=ie,et*=ie,Ut*=ie),dt.set(ot,et,Ut,ie),Rt.equals(dt)===!1&&(n.clearColor(ot,et,Ut,ie),Rt.copy(dt))},reset:function(){N=!1,xt=null,Rt.set(-1,0,0,0)}}}function i(){let N=!1,dt=!1,xt=null,Rt=null,ot=null;return{setReversed:function(et){if(dt!==et){let Ut=t.get("EXT_clip_control");et?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=et;let ie=ot;ot=null,this.setClear(ie)}},getReversed:function(){return dt},setTest:function(et){et?Q(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(et){xt!==et&&!N&&(n.depthMask(et),xt=et)},setFunc:function(et){if(dt&&(et=I1[et]),Rt!==et){switch(et){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=et}},setLocked:function(et){N=et},setClear:function(et){ot!==et&&(dt&&(et=1-et),n.clearDepth(et),ot=et)},reset:function(){N=!1,xt=null,Rt=null,ot=null,dt=!1}}}function s(){let N=!1,dt=null,xt=null,Rt=null,ot=null,et=null,Ut=null,ie=null,Le=null;return{setTest:function(we){N||(we?Q(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(we){dt!==we&&!N&&(n.stencilMask(we),dt=we)},setFunc:function(we,es,Hi){(xt!==we||Rt!==es||ot!==Hi)&&(n.stencilFunc(we,es,Hi),xt=we,Rt=es,ot=Hi)},setOp:function(we,es,Hi){(et!==we||Ut!==es||ie!==Hi)&&(n.stencilOp(we,es,Hi),et=we,Ut=es,ie=Hi)},setLocked:function(we){N=we},setClear:function(we){Le!==we&&(n.clearStencil(we),Le=we)},reset:function(){N=!1,dt=null,xt=null,Rt=null,ot=null,et=null,Ut=null,ie=null,Le=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,f=[],g=null,x=!1,d=null,p=null,_=null,T=null,M=null,A=null,w=null,E=new Kt(0,0,0),L=0,b=!1,v=null,P=null,U=null,F=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=nt>=2);let ct=null,st={},_t=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Zt=new qe().fromArray(_t),Dt=new qe().fromArray(It);function ne(N,dt,xt,Rt){let ot=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<xt;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(dt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return et}let z={};z[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(tr),Jt(!1),Nt(pu),Q(n.CULL_FACE),Ee(fs);function Q(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pt(N,dt){return u[N]!==dt?(n.bindFramebuffer(N,dt),u[N]=dt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function rt(N,dt){let xt=f,Rt=!1;if(N){xt=m.get(dt),xt===void 0&&(xt=[],m.set(dt,xt));let ot=N.textures;if(xt.length!==ot.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ut=ot.length;et<Ut;et++)xt[et]=n.COLOR_ATTACHMENT0+et;xt.length=ot.length,Rt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(xt)}function Ct(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let ce={[Is]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};ce[fd]=n.MIN,ce[dd]=n.MAX;let R={[pd]:n.ZERO,[md]:n.ONE,[gd]:n.SRC_COLOR,[Ol]:n.SRC_ALPHA,[bd]:n.SRC_ALPHA_SATURATE,[yd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[xd]:n.ONE_MINUS_SRC_COLOR,[Bl]:n.ONE_MINUS_SRC_ALPHA,[Md]:n.ONE_MINUS_DST_COLOR,[vd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,dt,xt,Rt,ot,et,Ut,ie,Le,we){if(N===fs){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),N!==cd){if(N!==d||we!==b){if((p!==Is||M!==Is)&&(n.blendEquation(n.FUNC_ADD),p=Is,M=Is),we)switch(N){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,T=null,A=null,w=null,E.set(0,0,0),L=0,d=N,b=we}return}ot=ot||dt,et=et||xt,Ut=Ut||Rt,(dt!==p||ot!==M)&&(n.blendEquationSeparate(ce[dt],ce[ot]),p=dt,M=ot),(xt!==_||Rt!==T||et!==A||Ut!==w)&&(n.blendFuncSeparate(R[xt],R[Rt],R[et],R[Ut]),_=xt,T=Rt,A=et,w=Ut),(ie.equals(E)===!1||Le!==L)&&(n.blendColor(ie.r,ie.g,ie.b,Le),E.copy(ie),L=Le),d=N,b=!1}function jt(N,dt){N.side===bi?mt(n.CULL_FACE):Q(n.CULL_FACE);let xt=N.side===En;dt&&(xt=!xt),Jt(xt),N.blending===js&&N.transparent===!1?Ee(fs):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Rt=N.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function Nt(N){N!==od?(Q(n.CULL_FACE),N!==P&&(N===pu?n.cullFace(n.BACK):N===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),P=N}function ke(N){N!==U&&(G&&n.lineWidth(N),U=N)}function Ft(N,dt,xt){N?(Q(n.POLYGON_OFFSET_FILL),(F!==dt||W!==xt)&&(n.polygonOffset(dt,xt),F=dt,W=xt)):mt(n.POLYGON_OFFSET_FILL)}function ae(N){N?Q(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function _n(N){N===void 0&&(N=n.TEXTURE0+J-1),ct!==N&&(n.activeTexture(N),ct=N)}function en(N,dt,xt){xt===void 0&&(ct===null?xt=n.TEXTURE0+J-1:xt=ct);let Rt=st[xt];Rt===void 0&&(Rt={type:void 0,texture:void 0},st[xt]=Rt),(Rt.type!==N||Rt.texture!==dt)&&(ct!==xt&&(n.activeTexture(xt),ct=xt),n.bindTexture(N,dt||z[N]),Rt.type=N,Rt.texture=dt)}function C(){let N=st[ct];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(N){Zt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Zt.copy(N))}function Yt(N){Dt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Dt.copy(N))}function zt(N,dt){let xt=c.get(dt);xt===void 0&&(xt=new WeakMap,c.set(dt,xt));let Rt=xt.get(N);Rt===void 0&&(Rt=n.getUniformBlockIndex(dt,N.name),xt.set(N,Rt))}function Mt(N,dt){let Rt=c.get(dt).get(N);l.get(dt)!==Rt&&(n.uniformBlockBinding(dt,Rt,N.__bindingPointIndex),l.set(dt,Rt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,st={},u={},m=new WeakMap,f=[],g=null,x=!1,d=null,p=null,_=null,T=null,M=null,A=null,w=null,E=new Kt(0,0,0),L=0,b=!1,v=null,P=null,U=null,F=null,W=null,Zt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:mt,bindFramebuffer:Pt,drawBuffers:rt,useProgram:Ct,setBlending:Ee,setMaterial:jt,setFlipSided:Jt,setCullFace:Nt,setLineWidth:ke,setPolygonOffset:Ft,setScissorTest:ae,activeTexture:_n,bindTexture:en,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:X,texImage2D:Bt,texImage3D:ft,updateUBOMapping:zt,uniformBlockBinding:Mt,texStorage2D:pt,texStorage3D:Ot,texSubImage2D:tt,texSubImage3D:it,compressedTexSubImage2D:j,compressedTexSubImage3D:kt,scissor:St,viewport:Yt,reset:re}}function L1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,u,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):no("canvas")}function x(C,y,X){let tt=1,it=en(C);if((it.width>X||it.height>X)&&(tt=X/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(tt*it.width),kt=Math.floor(tt*it.height);u===void 0&&(u=g(j,kt));let pt=y?g(j,kt):u;return pt.width=j,pt.height=kt,pt.getContext("2d").drawImage(C,0,0,j,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+kt+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function d(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,X,tt,it=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),y===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let kt=it?Qo:_e.getTransfer(tt);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=kt===Ae?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(C,y){let X;return C?y===null||y===Fs||y===xo?X=n.DEPTH24_STENCIL8:y===Zi?X=n.DEPTH32F_STENCIL8:y===mo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fs||y===xo?X=n.DEPTH_COMPONENT24:y===Zi?X=n.DEPTH_COMPONENT32F:y===mo&&(X=n.DEPTH_COMPONENT16),X}function A(C,y){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mi&&C.minFilter!==Li?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function w(C){let y=C.target;y.removeEventListener("dispose",w),L(y),y.isVideoTexture&&h.delete(y)}function E(C){let y=C.target;y.removeEventListener("dispose",E),v(y)}function L(C){let y=i.get(C);if(y.__webglInit===void 0)return;let X=C.source,tt=m.get(X);if(tt){let it=tt[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(tt).length===0&&m.delete(X)}i.remove(C)}function b(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let X=C.source,tt=m.get(X);delete tt[y.__cacheKey],o.memory.textures--}function v(C){let y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let it=0;it<y.__webglFramebuffer[tt].length;it++)n.deleteFramebuffer(y.__webglFramebuffer[tt][it]);else n.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[tt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let X=C.textures;for(let tt=0,it=X.length;tt<it;tt++){let j=i.get(X[tt]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(X[tt])}i.remove(C)}let P=0;function U(){P=0}function F(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function W(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function J(C,y){let X=i.get(C);if(C.isVideoTexture&&ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function G(C,y){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){z(X,C,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function nt(C,y){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){z(X,C,y);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function H(C,y){let X=i.get(C);if(C.version>0&&X.__version!==C.version){Q(X,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}let ct={[jr]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},st={[Mi]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Li]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},_t={[kd]:n.NEVER,[qd]:n.ALWAYS,[Vd]:n.LESS,[Au]:n.LEQUAL,[Hd]:n.EQUAL,[Xd]:n.GEQUAL,[Gd]:n.GREATER,[Wd]:n.NOTEQUAL};function It(C,y){if(y.type===Zi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Li||y.magFilter===mc||y.magFilter===wa||y.magFilter===Yi||y.minFilter===Li||y.minFilter===mc||y.minFilter===wa||y.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,st[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mi||y.minFilter!==wa&&y.minFilter!==Yi||y.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Zt(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",w));let tt=y.source,it=m.get(tt);it===void 0&&(it={},m.set(tt,it));let j=W(y);if(j!==C.__cacheKey){it[j]===void 0&&(it[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[j].usedTimes++;let kt=it[C.__cacheKey];kt!==void 0&&(it[C.__cacheKey].usedTimes--,kt.usedTimes===0&&b(y)),C.__cacheKey=j,C.__webglTexture=it[j].texture}return X}function Dt(C,y,X){return Math.floor(Math.floor(C/X)/y)}function ne(C,y,X,tt){let j=C.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,tt,y.data);else{j.sort((ft,St)=>ft.start-St.start);let kt=0;for(let ft=1;ft<j.length;ft++){let St=j[kt],Yt=j[ft],zt=St.start+St.count,Mt=Dt(Yt.start,y.width,4),re=Dt(St.start,y.width,4);Yt.start<=zt+1&&Mt===re&&Dt(Yt.start+Yt.count-1,y.width,4)===Mt?St.count=Math.max(St.count,Yt.start+Yt.count-St.start):(++kt,j[kt]=Yt)}j.length=kt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ft=0,St=j.length;ft<St;ft++){let Yt=j[ft],zt=Math.floor(Yt.start/4),Mt=Math.ceil(Yt.count/4),re=zt%y.width,N=Math.floor(zt/y.width),dt=Mt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,re,N,dt,xt,X,tt,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function z(C,y,X){let tt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=n.TEXTURE_3D);let it=Zt(C,y),j=y.source;e.bindTexture(tt,C.__webglTexture,n.TEXTURE0+X);let kt=i.get(j);if(j.version!==kt.__version||it===!0){e.activeTexture(n.TEXTURE0+X);let pt=_e.getPrimaries(_e.workingColorSpace),Ot=y.colorSpace===ps?null:_e.getPrimaries(y.colorSpace),Bt=y.colorSpace===ps||pt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ft=x(y.image,!1,s.maxTextureSize);ft=_n(y,ft);let St=r.convert(y.format,y.colorSpace),Yt=r.convert(y.type),zt=T(y.internalFormat,St,Yt,y.colorSpace,y.isVideoTexture);It(tt,y);let Mt,re=y.mipmaps,N=y.isVideoTexture!==!0,dt=kt.__version===void 0||it===!0,xt=j.dataReady,Rt=A(y,ft);if(y.isDepthTexture)zt=M(y.format===_o,y.type),dt&&(N?e.texStorage2D(n.TEXTURE_2D,1,zt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,St,Yt,null));else if(y.isDataTexture)if(re.length>0){N&&dt&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,re[0].width,re[0].height);for(let ot=0,et=re.length;ot<et;ot++)Mt=re[ot],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,St,Yt,Mt.data):e.texImage2D(n.TEXTURE_2D,ot,zt,Mt.width,Mt.height,0,St,Yt,Mt.data);y.generateMipmaps=!1}else N?(dt&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,ft.width,ft.height),xt&&ne(y,ft,St,Yt)):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,St,Yt,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,zt,re[0].width,re[0].height,ft.depth);for(let ot=0,et=re.length;ot<et;ot++)if(Mt=re[ot],y.format!==Si)if(St!==null)if(N){if(xt)if(y.layerUpdates.size>0){let Ut=Du(Mt.width,Mt.height,y.format,y.type);for(let ie of y.layerUpdates){let Le=Mt.data.subarray(ie*Ut/Mt.data.BYTES_PER_ELEMENT,(ie+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,ie,Mt.width,Mt.height,1,St,Le)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Mt.width,Mt.height,ft.depth,St,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,zt,Mt.width,Mt.height,ft.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Mt.width,Mt.height,ft.depth,St,Yt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,zt,Mt.width,Mt.height,ft.depth,0,St,Yt,Mt.data)}else{N&&dt&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,re[0].width,re[0].height);for(let ot=0,et=re.length;ot<et;ot++)Mt=re[ot],y.format!==Si?St!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,St,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,St,Yt,Mt.data):e.texImage2D(n.TEXTURE_2D,ot,zt,Mt.width,Mt.height,0,St,Yt,Mt.data)}else if(y.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,zt,ft.width,ft.height,ft.depth),xt)if(y.layerUpdates.size>0){let ot=Du(ft.width,ft.height,y.format,y.type);for(let et of y.layerUpdates){let Ut=ft.data.subarray(et*ot/ft.data.BYTES_PER_ELEMENT,(et+1)*ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,St,Yt,Ut)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,St,Yt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ft.width,ft.height,ft.depth,0,St,Yt,ft.data);else if(y.isData3DTexture)N?(dt&&e.texStorage3D(n.TEXTURE_3D,Rt,zt,ft.width,ft.height,ft.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,St,Yt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ft.width,ft.height,ft.depth,0,St,Yt,ft.data);else if(y.isFramebufferTexture){if(dt)if(N)e.texStorage2D(n.TEXTURE_2D,Rt,zt,ft.width,ft.height);else{let ot=ft.width,et=ft.height;for(let Ut=0;Ut<Rt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,zt,ot,et,0,St,Yt,null),ot>>=1,et>>=1}}else if(re.length>0){if(N&&dt){let ot=en(re[0]);e.texStorage2D(n.TEXTURE_2D,Rt,zt,ot.width,ot.height)}for(let ot=0,et=re.length;ot<et;ot++)Mt=re[ot],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,St,Yt,Mt):e.texImage2D(n.TEXTURE_2D,ot,zt,St,Yt,Mt);y.generateMipmaps=!1}else if(N){if(dt){let ot=en(ft);e.texStorage2D(n.TEXTURE_2D,Rt,zt,ot.width,ot.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Yt,ft)}else e.texImage2D(n.TEXTURE_2D,0,zt,St,Yt,ft);d(y)&&p(tt),kt.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Q(C,y,X){if(y.image.length!==6)return;let tt=Zt(C,y),it=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let j=i.get(it);if(it.version!==j.__version||tt===!0){e.activeTexture(n.TEXTURE0+X);let kt=_e.getPrimaries(_e.workingColorSpace),pt=y.colorSpace===ps?null:_e.getPrimaries(y.colorSpace),Ot=y.colorSpace===ps||kt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Bt=y.isCompressedTexture||y.image[0].isCompressedTexture,ft=y.image[0]&&y.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!Bt&&!ft?St[et]=x(y.image[et],!0,s.maxCubemapSize):St[et]=ft?y.image[et].image:y.image[et],St[et]=_n(y,St[et]);let Yt=St[0],zt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),re=T(y.internalFormat,zt,Mt,y.colorSpace),N=y.isVideoTexture!==!0,dt=j.__version===void 0||tt===!0,xt=it.dataReady,Rt=A(y,Yt);It(n.TEXTURE_CUBE_MAP,y);let ot;if(Bt){N&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,re,Yt.width,Yt.height);for(let et=0;et<6;et++){ot=St[et].mipmaps;for(let Ut=0;Ut<ot.length;Ut++){let ie=ot[Ut];y.format!==Si?zt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,ie.width,ie.height,zt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,ie.width,ie.height,zt,Mt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,re,ie.width,ie.height,0,zt,Mt,ie.data)}}}else{if(ot=y.mipmaps,N&&dt){ot.length>0&&Rt++;let et=en(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,re,et.width,et.height)}for(let et=0;et<6;et++)if(ft){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,zt,Mt,St[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,St[et].width,St[et].height,0,zt,Mt,St[et].data);for(let Ut=0;Ut<ot.length;Ut++){let Le=ot[Ut].image[et].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,Le.width,Le.height,zt,Mt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,re,Le.width,Le.height,0,zt,Mt,Le.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt,Mt,St[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,zt,Mt,St[et]);for(let Ut=0;Ut<ot.length;Ut++){let ie=ot[Ut];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,zt,Mt,ie.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,re,zt,Mt,ie.image[et])}}}d(y)&&p(n.TEXTURE_CUBE_MAP),j.__version=it.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function mt(C,y,X,tt,it,j){let kt=r.convert(X.format,X.colorSpace),pt=r.convert(X.type),Ot=T(X.internalFormat,kt,pt,X.colorSpace),Bt=i.get(y),ft=i.get(X);if(ft.__renderTarget=y,!Bt.__hasExternalTextures){let St=Math.max(1,y.width>>j),Yt=Math.max(1,y.height>>j);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Ot,St,Yt,y.depth,0,kt,pt,null):e.texImage2D(it,j,Ot,St,Yt,0,kt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Ft(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,it,ft.__webglTexture,0,ke(y)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,it,ft.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(C,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let tt=y.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,j=M(y.stencilBuffer,it),kt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=ke(y);Ft(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,j,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,C)}else{let tt=y.textures;for(let it=0;it<tt.length;it++){let j=tt[it],kt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),Ot=T(j.internalFormat,kt,pt,j.colorSpace),Bt=ke(y);X&&Ft(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ot,y.width,y.height):Ft(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ot,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let it=tt.__webglTexture,j=ke(y);if(y.depthTexture.format===eo)Ft(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(y.depthTexture.format===_o)Ft(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ct(C){let y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=tt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let tt=C.texture.mipmaps;tt&&tt.length>0?rt(y.__webglFramebuffer[0],C):rt(y.__webglFramebuffer,C)}else if(X){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=n.createRenderbuffer(),Pt(y.__webglDepthbuffer[tt],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,j)}}else{let tt=C.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Pt(y.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,y,X){let tt=i.get(C);y!==void 0&&mt(tt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ct(C)}function R(C){let y=C.texture,X=i.get(C),tt=i.get(y);C.addEventListener("dispose",E);let it=C.textures,j=C.isWebGLCubeRenderTarget===!0,kt=it.length>1;if(kt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=y.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[pt]=[];for(let Ot=0;Ot<y.mipmaps.length;Ot++)X.__webglFramebuffer[pt][Ot]=n.createFramebuffer()}else X.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)X.__webglFramebuffer[pt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(kt)for(let pt=0,Ot=it.length;pt<Ot;pt++){let Bt=i.get(it[pt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Ft(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let Ot=it[pt];X.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pt]);let Bt=r.convert(Ot.format,Ot.colorSpace),ft=r.convert(Ot.type),St=T(Ot.internalFormat,Bt,ft,Ot.colorSpace,C.isXRRenderTarget===!0),Yt=ke(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,St,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,X.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),It(n.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ot=0;Ot<y.mipmaps.length;Ot++)mt(X.__webglFramebuffer[pt][Ot],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ot);else mt(X.__webglFramebuffer[pt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);d(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let pt=0,Ot=it.length;pt<Ot;pt++){let Bt=it[pt],ft=i.get(Bt),St=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,ft.__webglTexture),It(St,Bt),mt(X.__webglFramebuffer,C,Bt,n.COLOR_ATTACHMENT0+pt,St,0),d(Bt)&&p(St)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),It(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ot=0;Ot<y.mipmaps.length;Ot++)mt(X.__webglFramebuffer[Ot],C,y,n.COLOR_ATTACHMENT0,pt,Ot);else mt(X.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,pt,0);d(y)&&p(pt),e.unbindTexture()}C.depthBuffer&&Ct(C)}function Ee(C){let y=C.textures;for(let X=0,tt=y.length;X<tt;X++){let it=y[X];if(d(it)){let j=_(C),kt=i.get(it).__webglTexture;e.bindTexture(j,kt),p(j),e.unbindTexture()}}}let jt=[],Jt=[];function Nt(C){if(C.samples>0){if(Ft(C)===!1){let y=C.textures,X=C.width,tt=C.height,it=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(C),pt=y.length>1;if(pt)for(let Bt=0;Bt<y.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ot=C.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Bt=0;Bt<y.length;Bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);let ft=i.get(y[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,X,tt,0,0,X,tt,it,n.NEAREST),l===!0&&(jt.length=0,Jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(jt.push(j),Jt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Bt=0;Bt<y.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);let ft=i.get(y[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ke(C){return Math.min(s.maxSamples,C.samples)}function Ft(C){let y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ae(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function _n(C,y){let X=C.colorSpace,tt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==er&&X!==ps&&(_e.getTransfer(X)===Ae?(tt!==Si||it!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function en(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=H,this.rebindTextures=ce,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ft}function D1(n,t){function e(i,s=ps){let r,o=_e.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return n.BYTE;if(i===yu)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Fs)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===go)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===Tu)return n.RGB;if(i===Si)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===_o)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Eu)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===Ea||i===Aa||i===Ca||i===Ra)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Sc||i===Tc||i===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Ac||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Ac)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===Zc||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ci({vertexShader:U1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ti(new nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,f=null,g=null,x=typeof XRWebGLBinding<"u",d=new qu,p={},_=e.getContextAttributes(),T=null,M=null,A=[],w=[],E=new Wt,L=null,b=new Tn;b.viewport=new qe;let v=new Tn;v.viewport=new qe;let P=[b,v],U=new sc,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Q=A[z];return Q===void 0&&(Q=new ao,A[z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(z){let Q=A[z];return Q===void 0&&(Q=new ao,A[z]=Q),Q.getGripSpace()},this.getHand=function(z){let Q=A[z];return Q===void 0&&(Q=new ao,A[z]=Q),Q.getHandSpace()};function J(z){let Q=w.indexOf(z.inputSource);if(Q===-1)return;let mt=A[Q];mt!==void 0&&(mt.update(z.inputSource,z.frame,c||o),mt.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let z=0;z<A.length;z++){let Q=w[z];Q!==null&&(w[z]=null,A[z].disconnect(Q))}F=null,W=null,d.reset();for(let z in p)delete p[z];t.setRenderTarget(T),f=null,m=null,u=null,s=null,M=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Pt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=_.stencil?_o:eo,Pt=_.stencil?xo:Fs);let Ct={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(Ct),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new Xi(m.textureWidth,m.textureHeight,{format:Si,type:Ui,depthTexture:new ua(m.textureWidth,m.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xi(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function nt(z){for(let Q=0;Q<z.removed.length;Q++){let mt=z.removed[Q],Pt=w.indexOf(mt);Pt>=0&&(w[Pt]=null,A[Pt].disconnect(mt))}for(let Q=0;Q<z.added.length;Q++){let mt=z.added[Q],Pt=w.indexOf(mt);if(Pt===-1){for(let Ct=0;Ct<A.length;Ct++)if(Ct>=w.length){w.push(mt),Pt=Ct;break}else if(w[Ct]===null){w[Ct]=mt,Pt=Ct;break}if(Pt===-1)break}let rt=A[Pt];rt&&rt.connect(mt)}}let H=new k,ct=new k;function st(z,Q,mt){H.setFromMatrixPosition(Q.matrixWorld),ct.setFromMatrixPosition(mt.matrixWorld);let Pt=H.distanceTo(ct),rt=Q.projectionMatrix.elements,Ct=mt.projectionMatrix.elements,ce=rt[14]/(rt[10]-1),R=rt[14]/(rt[10]+1),Ee=(rt[9]+1)/rt[5],jt=(rt[9]-1)/rt[5],Jt=(rt[8]-1)/rt[0],Nt=(Ct[8]+1)/Ct[0],ke=ce*Jt,Ft=ce*Nt,ae=Pt/(-Jt+Nt),_n=ae*-Jt;if(Q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(_n),z.translateZ(ae),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),rt[10]===-1)z.projectionMatrix.copy(Q.projectionMatrix),z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let en=ce+ae,C=R+ae,y=ke-_n,X=Ft+(Pt-_n),tt=Ee*R/C*en,it=jt*R/C*en;z.projectionMatrix.makePerspective(y,X,tt,it,en,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function _t(z,Q){Q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Q=z.near,mt=z.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(mt=d.depthFar)),U.near=v.near=b.near=Q,U.far=v.far=b.far=mt,(F!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,W=U.far),U.layers.mask=z.layers.mask|6,b.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let Pt=z.parent,rt=U.cameras;_t(U,Pt);for(let Ct=0;Ct<rt.length;Ct++)_t(rt[Ct],Pt);rt.length===2?st(U,b,v):U.projectionMatrix.copy(b.projectionMatrix),It(z,U,Pt)};function It(z,Q,mt){mt===null?z.matrix.copy(Q.matrixWorld):(z.matrix.copy(mt.matrixWorld),z.matrix.invert(),z.matrix.multiply(Q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Q.projectionMatrix),z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vl*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(z){l=z,m!==null&&(m.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(z){return p[z]};let Zt=null;function Dt(z,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;mt.length!==U.cameras.length&&(U.cameras.length=0,Pt=!0);for(let R=0;R<mt.length;R++){let Ee=mt[R],jt=null;if(f!==null)jt=f.getViewport(Ee);else{let Nt=u.getViewSubImage(m,Ee);jt=Nt.viewport,R===0&&(t.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(M))}let Jt=P[R];Jt===void 0&&(Jt=new Tn,Jt.layers.enable(R),Jt.viewport=new qe,P[R]=Jt),Jt.matrix.fromArray(Ee.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Ee.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(jt.x,jt.y,jt.width,jt.height),R===0&&(U.matrix.copy(Jt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pt===!0&&U.cameras.push(Jt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let R=u.getDepthInformation(mt[0]);R&&R.isValid&&R.texture&&d.init(R,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let R=0;R<mt.length;R++){let Ee=mt[R].camera;if(Ee){let jt=p[Ee];jt||(jt=new fa,p[Ee]=jt);let Jt=u.getCameraImage(Ee);jt.sourceTexture=Jt}}}}for(let mt=0;mt<A.length;mt++){let Pt=w[mt],rt=A[mt];Pt!==null&&rt!==void 0&&rt.update(Pt,Q,c||o)}Zt&&Zt(z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let ne=new bp;ne.setAnimationLoop(Dt),this.setAnimationLoop=function(z){Zt=z},this.dispose=function(){}}},hr=new Gn,F1=new Ge;function O1(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Iu(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p)):p.isMeshStandardMaterial?(r(d,p),m(d,p),p.isMeshPhysicalMaterial&&f(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,_,T):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===En&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===En&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=t.get(p),T=_.envMap,M=_.envMapRotation;T&&(d.envMap.value=T,hr.copy(M),hr.x*=-1,hr.y*=-1,hr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),d.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(hr)),d.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,_,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=T*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function m(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,_){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let _=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let M=T.program;i.uniformBlockBinding(_,M)}function c(_,T){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",d));let A=T.program;i.updateUBOMapping(_,A);let w=t.render.frame;r[_.id]!==w&&(m(_),r[_.id]=w)}function h(_){let T=u();_.__bindingPointIndex=T;let M=n.createBuffer(),A=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let T=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,E=M.length;w<E;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,v=L.length;b<v;b++){let P=L[b];if(f(P,w,b,A)===!0){let U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],W=0;for(let J=0;J<F.length;J++){let G=F[J],nt=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,U+W,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,T,M,A){let w=_.value,E=T+"_"+M;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let L=A[E];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[E]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(_){let T=_.uniforms,M=0,A=16;for(let E=0,L=T.length;E<L;E++){let b=Array.isArray(T[E])?T[E]:[T[E]];for(let v=0,P=b.length;v<P;v++){let U=b[v],F=Array.isArray(U.value)?U.value:[U.value];for(let W=0,J=F.length;W<J;W++){let G=F[W],nt=x(G),H=M%A,ct=H%nt.boundary,st=H+ct;M+=ct,st!==0&&A-st<nt.storage&&(M+=A-st),U.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=nt.storage}}}let w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function x(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function d(_){let T=_.target;T.removeEventListener("dispose",d);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var eh=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,p=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Fn;let w=0,E=0,L=null,b=-1,v=null,P=new qe,U=new qe,F=null,W=new Kt(0),J=0,G=e.width,nt=e.height,H=1,ct=null,st=null,_t=new qe(0,0,G,nt),It=new qe(0,0,G,nt),Zt=!1,Dt=new ho,ne=!1,z=!1,Q=new Ge,mt=new k,Pt=new qe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function ce(){return L===null?H:1}let R=i;function Ee(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){let O="webgl2";if(R=Ee(O,S),R===null)throw Ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let jt,Jt,Nt,ke,Ft,ae,_n,en,C,y,X,tt,it,j,kt,pt,Ot,Bt,ft,St,Yt,zt,Mt,re;function N(){jt=new n_(R),jt.init(),zt=new D1(R,jt),Jt=new Jx(R,jt,t,zt),Nt=new P1(R,jt),Jt.reversedDepthBuffer&&m&&Nt.buffers.depth.setReversed(!0),ke=new r_(R),Ft=new _1,ae=new L1(R,jt,Nt,Ft,Jt,zt,ke),_n=new Kx(M),en=new e_(M),C=new um(R),Mt=new Yx(R,C),y=new i_(R,C,ke,Mt),X=new a_(R,y,C,ke),ft=new o_(R,Jt,ae),pt=new $x(Ft),tt=new x1(M,_n,en,jt,Jt,Mt,pt),it=new O1(M,Ft),j=new y1,kt=new E1(jt),Bt=new qx(M,_n,en,Nt,X,f,l),Ot=new R1(M,X,Jt),re=new B1(R,ke,Jt,Nt),St=new Zx(R,jt,ke),Yt=new s_(R,jt,ke),ke.programs=tt.programs,M.capabilities=Jt,M.extensions=jt,M.properties=Ft,M.renderLists=j,M.shadowMap=Ot,M.state=Nt,M.info=ke}N();let dt=new Yu(M,R);this.xr=dt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(G,nt,!1))},this.getSize=function(S){return S.set(G,nt)},this.setSize=function(S,O,q=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,nt=O,e.width=Math.floor(S*H),e.height=Math.floor(O*H),q===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(G*H,nt*H).floor()},this.setDrawingBufferSize=function(S,O,q){G=S,nt=O,H=q,e.width=Math.floor(S*q),e.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,O,q,Z){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,O,q,Z),Nt.viewport(P.copy(_t).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(It)},this.setScissor=function(S,O,q,Z){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,O,q,Z),Nt.scissor(U.copy(It).multiplyScalar(H).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){Nt.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){st=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,q=!0){let Z=0;if(S){let B=!1;if(L!==null){let lt=L.texture.format;B=lt===Mc||lt===yc||lt===vc}if(B){let lt=L.texture.type,bt=lt===Ui||lt===Fs||lt===mo||lt===xo||lt===xc||lt===_c,Lt=Bt.getClearColor(),Et=Bt.getClearAlpha(),qt=Lt.r,$t=Lt.g,Vt=Lt.b;bt?(g[0]=qt,g[1]=$t,g[2]=Vt,g[3]=Et,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qt,x[1]=$t,x[2]=Vt,x[3]=Et,R.clearBufferiv(R.COLOR,0,x))}else Z|=R.COLOR_BUFFER_BIT}O&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Bt.dispose(),j.dispose(),kt.dispose(),Ft.dispose(),_n.dispose(),en.dispose(),X.dispose(),Mt.dispose(),re.dispose(),tt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Hi),dt.removeEventListener("sessionend",Pf),qs.stop()};function xt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ke.autoReset,O=Ot.enabled,q=Ot.autoUpdate,Z=Ot.needsUpdate,B=Ot.type;N(),ke.autoReset=S,Ot.enabled=O,Ot.autoUpdate=q,Ot.needsUpdate=Z,Ot.type=B}function ot(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function et(S){let O=S.target;O.removeEventListener("dispose",et),Ut(O)}function Ut(S){ie(S),Ft.remove(S)}function ie(S){let O=Ft.get(S).programs;O!==void 0&&(O.forEach(function(q){tt.releaseProgram(q)}),S.isShaderMaterial&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,q,Z,B,lt){O===null&&(O=rt);let bt=B.isMesh&&B.matrixWorld.determinant()<0,Lt=b0(S,O,q,Z,B);Nt.setMaterial(Z,bt);let Et=q.index,qt=1;if(Z.wireframe===!0){if(Et=y.getWireframeAttribute(q),Et===void 0)return;qt=2}let $t=q.drawRange,Vt=q.attributes.position,fe=$t.start*qt,Ce=($t.start+$t.count)*qt;lt!==null&&(fe=Math.max(fe,lt.start*qt),Ce=Math.min(Ce,(lt.start+lt.count)*qt)),Et!==null?(fe=Math.max(fe,0),Ce=Math.min(Ce,Et.count)):Vt!=null&&(fe=Math.max(fe,0),Ce=Math.min(Ce,Vt.count));let Je=Ce-fe;if(Je<0||Je===1/0)return;Mt.setup(B,Z,Lt,q,Et);let Be,Ie=St;if(Et!==null&&(Be=C.get(Et),Ie=Yt,Ie.setIndex(Be)),B.isMesh)Z.wireframe===!0?(Nt.setLineWidth(Z.wireframeLinewidth*ce()),Ie.setMode(R.LINES)):Ie.setMode(R.TRIANGLES);else if(B.isLine){let Gt=Z.linewidth;Gt===void 0&&(Gt=1),Nt.setLineWidth(Gt*ce()),B.isLineSegments?Ie.setMode(R.LINES):B.isLineLoop?Ie.setMode(R.LINE_LOOP):Ie.setMode(R.LINE_STRIP)}else B.isPoints?Ie.setMode(R.POINTS):B.isSprite&&Ie.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Gt=B._multiDrawStarts,Ve=B._multiDrawCounts,Me=B._multiDrawCount,ri=Et?C.get(Et).bytesPerElement:1,Ur=Ft.get(Z).currentProgram.getUniforms();for(let oi=0;oi<Me;oi++)Ur.setValue(R,"_gl_DrawID",oi),Ie.render(Gt[oi]/ri,Ve[oi])}else if(B.isInstancedMesh)Ie.renderInstances(fe,Je,B.count);else if(q.isInstancedBufferGeometry){let Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ve=Math.min(q.instanceCount,Gt);Ie.renderInstances(fe,Je,Ve)}else Ie.render(fe,Je)};function Le(S,O,q){S.transparent===!0&&S.side===bi&&S.forceSinglePass===!1?(S.side=En,S.needsUpdate=!0,dl(S,O,q),S.side=hs,S.needsUpdate=!0,dl(S,O,q),S.side=bi):dl(S,O,q)}this.compile=function(S,O,q=null){q===null&&(q=S),p=kt.get(q),p.init(O),T.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==q&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Z=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){let Lt=lt[bt];Le(Lt,q,B),Z.add(Lt)}else Le(lt,q,B),Z.add(lt)}),p=T.pop(),Z},this.compileAsync=function(S,O,q=null){let Z=this.compile(S,O,q);return new Promise(B=>{function lt(){if(Z.forEach(function(bt){Ft.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){B(S);return}setTimeout(lt,10)}jt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let we=null;function es(S){we&&we(S)}function Hi(){qs.stop()}function Pf(){qs.start()}let qs=new bp;qs.setAnimationLoop(es),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(S){we=S,dt.setAnimationLoop(S),S===null?qs.stop():qs.start()},dt.addEventListener("sessionstart",Hi),dt.addEventListener("sessionend",Pf),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,O,L),p=kt.get(S,T.length),p.init(O),T.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Dt.setFromProjectionMatrix(Q,Pi,O.reversedDepth),z=this.localClippingEnabled,ne=pt.init(this.clippingPlanes,z),d=j.get(S,_.length),d.init(),_.push(d),dt.enabled===!0&&dt.isPresenting===!0){let lt=M.xr.getDepthSensingMesh();lt!==null&&Dh(lt,O,-1/0,M.sortObjects)}Dh(S,O,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(ct,st),Ct=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ct&&Bt.addToRenderList(d,S),this.info.render.frame++,ne===!0&&pt.beginShadows();let q=p.state.shadowsArray;Ot.render(q,S,O),ne===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=d.opaque,B=d.transmissive;if(p.setupLights(),O.isArrayCamera){let lt=O.cameras;if(B.length>0)for(let bt=0,Lt=lt.length;bt<Lt;bt++){let Et=lt[bt];Df(Z,B,S,Et)}Ct&&Bt.render(S);for(let bt=0,Lt=lt.length;bt<Lt;bt++){let Et=lt[bt];Lf(d,S,Et,Et.viewport)}}else B.length>0&&Df(Z,B,S,O),Ct&&Bt.render(S),Lf(d,S,O);L!==null&&E===0&&(ae.updateMultisampleRenderTarget(L),ae.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(M,S,O),Mt.resetDefaultState(),b=-1,v=null,T.pop(),T.length>0?(p=T[T.length-1],ne===!0&&pt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Dh(S,O,q,Z){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Dt.intersectsSprite(S)){Z&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);let bt=X.update(S),Lt=S.material;Lt.visible&&d.push(S,bt,Lt,q,Pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Dt.intersectsObject(S))){let bt=X.update(S),Lt=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Pt.copy(bt.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(Lt)){let Et=bt.groups;for(let qt=0,$t=Et.length;qt<$t;qt++){let Vt=Et[qt],fe=Lt[Vt.materialIndex];fe&&fe.visible&&d.push(S,bt,fe,q,Pt.z,Vt)}}else Lt.visible&&d.push(S,bt,Lt,q,Pt.z,null)}}let lt=S.children;for(let bt=0,Lt=lt.length;bt<Lt;bt++)Dh(lt[bt],O,q,Z)}function Lf(S,O,q,Z){let B=S.opaque,lt=S.transmissive,bt=S.transparent;p.setupLightsView(q),ne===!0&&pt.setGlobalState(M.clippingPlanes,q),Z&&Nt.viewport(P.copy(Z)),B.length>0&&fl(B,O,q),lt.length>0&&fl(lt,O,q),bt.length>0&&fl(bt,O,q),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Df(S,O,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Xi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?go:Ui,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let lt=p.state.transmissionRenderTarget[Z.id],bt=Z.viewport||P;lt.setSize(bt.z*M.transmissionResolutionScale,bt.w*M.transmissionResolutionScale);let Lt=M.getRenderTarget(),Et=M.getActiveCubeFace(),qt=M.getActiveMipmapLevel();M.setRenderTarget(lt),M.getClearColor(W),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),Ct&&Bt.render(q);let $t=M.toneMapping;M.toneMapping=ds;let Vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ne===!0&&pt.setGlobalState(M.clippingPlanes,Z),fl(S,q,Z),ae.updateMultisampleRenderTarget(lt),ae.updateRenderTargetMipmap(lt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ce=0,Je=O.length;Ce<Je;Ce++){let Be=O[Ce],Ie=Be.object,Gt=Be.geometry,Ve=Be.material,Me=Be.group;if(Ve.side===bi&&Ie.layers.test(Z.layers)){let ri=Ve.side;Ve.side=En,Ve.needsUpdate=!0,Uf(Ie,q,Z,Gt,Ve,Me),Ve.side=ri,Ve.needsUpdate=!0,fe=!0}}fe===!0&&(ae.updateMultisampleRenderTarget(lt),ae.updateRenderTargetMipmap(lt))}M.setRenderTarget(Lt,Et,qt),M.setClearColor(W,J),Vt!==void 0&&(Z.viewport=Vt),M.toneMapping=$t}function fl(S,O,q){let Z=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=S.length;B<lt;B++){let bt=S[B],Lt=bt.object,Et=bt.geometry,qt=bt.group,$t=bt.material;$t.allowOverride===!0&&Z!==null&&($t=Z),Lt.layers.test(q.layers)&&Uf(Lt,O,q,Et,$t,qt)}}function Uf(S,O,q,Z,B,lt){S.onBeforeRender(M,O,q,Z,B,lt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(M,O,q,Z,S,lt),B.transparent===!0&&B.side===bi&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,M.renderBufferDirect(q,O,Z,B,S,lt),B.side=hs,B.needsUpdate=!0,M.renderBufferDirect(q,O,Z,B,S,lt),B.side=bi):M.renderBufferDirect(q,O,Z,B,S,lt),S.onAfterRender(M,O,q,Z,B,lt)}function dl(S,O,q){O.isScene!==!0&&(O=rt);let Z=Ft.get(S),B=p.state.lights,lt=p.state.shadowsArray,bt=B.state.version,Lt=tt.getParameters(S,B.state,lt,O,q),Et=tt.getProgramCacheKey(Lt),qt=Z.programs;Z.environment=S.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(S.isMeshStandardMaterial?en:_n).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,qt===void 0&&(S.addEventListener("dispose",et),qt=new Map,Z.programs=qt);let $t=qt.get(Et);if($t!==void 0){if(Z.currentProgram===$t&&Z.lightsStateVersion===bt)return Ff(S,Lt),$t}else Lt.uniforms=tt.getUniforms(S),S.onBeforeCompile(Lt,M),$t=tt.acquireProgram(Lt,Et),qt.set(Et,$t),Z.uniforms=Lt.uniforms;let Vt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Vt.clippingPlanes=pt.uniform),Ff(S,Lt),Z.needsLights=T0(S),Z.lightsStateVersion=bt,Z.needsLights&&(Vt.ambientLightColor.value=B.state.ambient,Vt.lightProbe.value=B.state.probe,Vt.directionalLights.value=B.state.directional,Vt.directionalLightShadows.value=B.state.directionalShadow,Vt.spotLights.value=B.state.spot,Vt.spotLightShadows.value=B.state.spotShadow,Vt.rectAreaLights.value=B.state.rectArea,Vt.ltc_1.value=B.state.rectAreaLTC1,Vt.ltc_2.value=B.state.rectAreaLTC2,Vt.pointLights.value=B.state.point,Vt.pointLightShadows.value=B.state.pointShadow,Vt.hemisphereLights.value=B.state.hemi,Vt.directionalShadowMap.value=B.state.directionalShadowMap,Vt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Vt.spotShadowMap.value=B.state.spotShadowMap,Vt.spotLightMatrix.value=B.state.spotLightMatrix,Vt.spotLightMap.value=B.state.spotLightMap,Vt.pointShadowMap.value=B.state.pointShadowMap,Vt.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=$t,Z.uniformsList=null,$t}function Nf(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Mo.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Ff(S,O){let q=Ft.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function b0(S,O,q,Z,B){O.isScene!==!0&&(O=rt),ae.resetTextureUnits();let lt=O.fog,bt=Z.isMeshStandardMaterial?O.environment:null,Lt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:er,Et=(Z.isMeshStandardMaterial?en:_n).get(Z.envMap||bt),qt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$t=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,Je=ds;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Je=M.toneMapping);let Be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=Be!==void 0?Be.length:0,Gt=Ft.get(Z),Ve=p.state.lights;if(ne===!0&&(z===!0||S!==v)){let kn=S===v&&Z.id===b;pt.setState(Z,S,kn)}let Me=!1;Z.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ve.state.version||Gt.outputColorSpace!==Lt||B.isBatchedMesh&&Gt.batching===!1||!B.isBatchedMesh&&Gt.batching===!0||B.isBatchedMesh&&Gt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Gt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Gt.instancing===!1||!B.isInstancedMesh&&Gt.instancing===!0||B.isSkinnedMesh&&Gt.skinning===!1||!B.isSkinnedMesh&&Gt.skinning===!0||B.isInstancedMesh&&Gt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Gt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Gt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Gt.instancingMorph===!1&&B.morphTexture!==null||Gt.envMap!==Et||Z.fog===!0&&Gt.fog!==lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==pt.numPlanes||Gt.numIntersection!==pt.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==$t||Gt.morphTargets!==Vt||Gt.morphNormals!==fe||Gt.morphColors!==Ce||Gt.toneMapping!==Je||Gt.morphTargetsCount!==Ie)&&(Me=!0):(Me=!0,Gt.__version=Z.version);let ri=Gt.currentProgram;Me===!0&&(ri=dl(Z,O,B));let Ur=!1,oi=!1,Go=!1,He=ri.getUniforms(),xi=Gt.uniforms;if(Nt.useProgram(ri.program)&&(Ur=!0,oi=!0,Go=!0),Z.id!==b&&(b=Z.id,oi=!0),Ur||v!==S){Nt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),He.setValue(R,"projectionMatrix",S.projectionMatrix),He.setValue(R,"viewMatrix",S.matrixWorldInverse);let jn=He.map.cameraPosition;jn!==void 0&&jn.setValue(R,mt.setFromMatrixPosition(S.matrixWorld)),Jt.logarithmicDepthBuffer&&He.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&He.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,oi=!0,Go=!0)}if(B.isSkinnedMesh){He.setOptional(R,B,"bindMatrix"),He.setOptional(R,B,"bindMatrixInverse");let kn=B.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),He.setValue(R,"boneTexture",kn.boneTexture,ae))}B.isBatchedMesh&&(He.setOptional(R,B,"batchingTexture"),He.setValue(R,"batchingTexture",B._matricesTexture,ae),He.setOptional(R,B,"batchingIdTexture"),He.setValue(R,"batchingIdTexture",B._indirectTexture,ae),He.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&He.setValue(R,"batchingColorTexture",B._colorsTexture,ae));let _i=q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ft.update(B,q,ri),(oi||Gt.receiveShadow!==B.receiveShadow)&&(Gt.receiveShadow=B.receiveShadow,He.setValue(R,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(xi.envMap.value=Et,xi.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(xi.envMapIntensity.value=O.environmentIntensity),oi&&(He.setValue(R,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&S0(xi,Go),lt&&Z.fog===!0&&it.refreshFogUniforms(xi,lt),it.refreshMaterialUniforms(xi,Z,H,nt,p.state.transmissionRenderTarget[S.id]),Mo.upload(R,Nf(Gt),xi,ae)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mo.upload(R,Nf(Gt),xi,ae),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&He.setValue(R,"center",B.center),He.setValue(R,"modelViewMatrix",B.modelViewMatrix),He.setValue(R,"normalMatrix",B.normalMatrix),He.setValue(R,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let kn=Z.uniformsGroups;for(let jn=0,Uh=kn.length;jn<Uh;jn++){let Ys=kn[jn];re.update(Ys,ri),re.bind(Ys,ri)}}return ri}function S0(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function T0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,O,q){let Z=Ft.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ft.get(S.texture).__webglTexture=O,Ft.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let q=Ft.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let w0=R.createFramebuffer();this.setRenderTarget=function(S,O=0,q=0){L=S,w=O,E=q;let Z=!0,B=null,lt=!1,bt=!1;if(S){let Et=Ft.get(S);if(Et.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Et.__webglFramebuffer===void 0)ae.setupRenderTarget(S);else if(Et.__hasExternalTextures)ae.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Vt=S.depthTexture;if(Et.__boundDepthTexture!==Vt){if(Vt!==null&&Ft.has(Vt)&&(S.width!==Vt.image.width||S.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(bt=!0);let $t=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[O])?B=$t[O][q]:B=$t[O],lt=!0):S.samples>0&&ae.useMultisampledRTT(S)===!1?B=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[q]:B=$t,P.copy(S.viewport),U.copy(S.scissor),F=S.scissorTest}else P.copy(_t).multiplyScalar(H).floor(),U.copy(It).multiplyScalar(H).floor(),F=Zt;if(q!==0&&(B=w0),Nt.bindFramebuffer(R.FRAMEBUFFER,B)&&Z&&Nt.drawBuffers(S,B),Nt.viewport(P),Nt.scissor(U),Nt.setScissorTest(F),lt){let Et=Ft.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,q)}else if(bt){let Et=O;for(let qt=0;qt<S.textures.length;qt++){let $t=Ft.get(S.textures[qt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+qt,$t.__webglTexture,q,Et)}}else if(S!==null&&q!==0){let Et=Ft.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Et.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(S,O,q,Z,B,lt,bt,Lt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){Nt.bindFramebuffer(R.FRAMEBUFFER,Et);try{let qt=S.textures[Lt],$t=qt.format,Vt=qt.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Z&&q>=0&&q<=S.height-B&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt),R.readPixels(O,q,Z,B,zt.convert($t),zt.convert(Vt),lt))}finally{let qt=L!==null?Ft.get(L).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(S,O,q,Z,B,lt,bt,Lt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et)if(O>=0&&O<=S.width-Z&&q>=0&&q<=S.height-B){Nt.bindFramebuffer(R.FRAMEBUFFER,Et);let qt=S.textures[Lt],$t=qt.format,Vt=qt.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,fe),R.bufferData(R.PIXEL_PACK_BUFFER,lt.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt),R.readPixels(O,q,Z,B,zt.convert($t),zt.convert(Vt),0);let Ce=L!==null?Ft.get(L).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,Ce);let Je=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Zd(R,Je,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,fe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,lt),R.deleteBuffer(fe),R.deleteSync(Je),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,q=0){let Z=Math.pow(2,-q),B=Math.floor(S.image.width*Z),lt=Math.floor(S.image.height*Z),bt=O!==null?O.x:0,Lt=O!==null?O.y:0;ae.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,bt,Lt,B,lt),Nt.unbindTexture()};let E0=R.createFramebuffer(),A0=R.createFramebuffer();this.copyTextureToTexture=function(S,O,q=null,Z=null,B=0,lt=null){lt===null&&(B!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=B,B=0):lt=0);let bt,Lt,Et,qt,$t,Vt,fe,Ce,Je,Be=S.isCompressedTexture?S.mipmaps[lt]:S.image;if(q!==null)bt=q.max.x-q.min.x,Lt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,qt=q.min.x,$t=q.min.y,Vt=q.isBox3?q.min.z:0;else{let _i=Math.pow(2,-B);bt=Math.floor(Be.width*_i),Lt=Math.floor(Be.height*_i),S.isDataArrayTexture?Et=Be.depth:S.isData3DTexture?Et=Math.floor(Be.depth*_i):Et=1,qt=0,$t=0,Vt=0}Z!==null?(fe=Z.x,Ce=Z.y,Je=Z.z):(fe=0,Ce=0,Je=0);let Ie=zt.convert(O.format),Gt=zt.convert(O.type),Ve;O.isData3DTexture?(ae.setTexture3D(O,0),Ve=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ae.setTexture2DArray(O,0),Ve=R.TEXTURE_2D_ARRAY):(ae.setTexture2D(O,0),Ve=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let Me=R.getParameter(R.UNPACK_ROW_LENGTH),ri=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ur=R.getParameter(R.UNPACK_SKIP_PIXELS),oi=R.getParameter(R.UNPACK_SKIP_ROWS),Go=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qt),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Vt);let He=S.isDataArrayTexture||S.isData3DTexture,xi=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let _i=Ft.get(S),kn=Ft.get(O),jn=Ft.get(_i.__renderTarget),Uh=Ft.get(kn.__renderTarget);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,jn.__webglFramebuffer),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let Ys=0;Ys<Et;Ys++)He&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,B,Vt+Ys),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ft.get(O).__webglTexture,lt,Je+Ys)),R.blitFramebuffer(qt,$t,bt,Lt,fe,Ce,bt,Lt,R.DEPTH_BUFFER_BIT,R.NEAREST);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ft.has(S)){let _i=Ft.get(S),kn=Ft.get(O);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,E0),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,A0);for(let jn=0;jn<Et;jn++)He?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_i.__webglTexture,B,Vt+jn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_i.__webglTexture,B),xi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kn.__webglTexture,lt,Je+jn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kn.__webglTexture,lt),B!==0?R.blitFramebuffer(qt,$t,bt,Lt,fe,Ce,bt,Lt,R.COLOR_BUFFER_BIT,R.NEAREST):xi?R.copyTexSubImage3D(Ve,lt,fe,Ce,Je+jn,qt,$t,bt,Lt):R.copyTexSubImage2D(Ve,lt,fe,Ce,qt,$t,bt,Lt);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else xi?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ve,lt,fe,Ce,Je,bt,Lt,Et,Ie,Gt,Be.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(Ve,lt,fe,Ce,Je,bt,Lt,Et,Ie,Be.data):R.texSubImage3D(Ve,lt,fe,Ce,Je,bt,Lt,Et,Ie,Gt,Be):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,lt,fe,Ce,bt,Lt,Ie,Gt,Be.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,lt,fe,Ce,Be.width,Be.height,Ie,Be.data):R.texSubImage2D(R.TEXTURE_2D,lt,fe,Ce,bt,Lt,Ie,Gt,Be);R.pixelStorei(R.UNPACK_ROW_LENGTH,Me),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ri),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ur),R.pixelStorei(R.UNPACK_SKIP_ROWS,oi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Go),lt===0&&O.generateMipmaps&&R.generateMipmap(Ve),Nt.unbindTexture()},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&ae.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ae.setTextureCube(S,0):S.isData3DTexture?ae.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ae.setTexture2DArray(S,0):ae.setTexture2D(S,0),Nt.unbindTexture()},this.resetState=function(){w=0,E=0,L=null,Nt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};function Ju(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Wn,c=0;for(let h=0;h<n.length;++h){let u=n[h],m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][m]);let g=Ap(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ap(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let m=0,f=h.count;m<f;m++)for(let g=0;g<e;g++){let x=h.getComponent(m,g);a.setComponent(m+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var D=n=>document.getElementById(n),je=Math.PI,K=(n,t,e)=>Math.min(e,Math.max(t,n)),oe=(...n)=>new k(...n),yt=(n,t,e)=>n+(t-n)*e,ni=new aa,k1=new Tn(43,1,.12,85),Ws=V1();function V1(){let n=D("court"),t;try{if(t=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}),t)return new eh({antialias:!0,context:t,canvas:n})}catch{let s=n.cloneNode(!1);n.replaceWith(s),n=s}let e=n.getContext("2d",{alpha:!1});if(!e)throw D("error").hidden=!1,Error("Canvas unavailable");document.body.classList.add("lite");let i=1;return{lite:!0,shadowMap:{},setPixelRatio(s){i=Math.min(2,s),this.setSize(innerWidth,innerHeight)},setSize(s,r){let o=Math.round(s*i),a=Math.round(r*i);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),e.setTransform(o/s,0,0,a/r,0,0)},render(){H1(e)}}}function H1(n){let t=innerWidth,e=innerHeight,i=ve===gf,s=(d,p,_)=>ui(oe(d,p,_)),r=(d,p=0,_=0,T=0)=>ui(oe(p,_,T).applyMatrix4(d.matrixWorld)),o=(d,p,_)=>[yt(d[0],p[0],_),yt(d[1],p[1],_)];function a(d,p,_,T){n.beginPath(),n.moveTo(...d),n.lineTo(...p),n.lineWidth=T,n.strokeStyle=_,n.stroke()}function l(d,p,_,T,M=0){n.beginPath(),n.ellipse(...d,p,_,0,0,je*2),M?(n.lineWidth=M,n.strokeStyle=T,n.stroke()):(n.fillStyle=T,n.fill())}n.lineCap="round",n.lineJoin="round",n.fillStyle="#09677a",n.fillRect(0,0,t,e);let c=Mn.image;if(i&&c?.width){let d=Mn.repeat,p=Mn.offset;n.drawImage(c,-p.x*t/d.x,(d.y+p.y-1)*e/d.y,t/d.x,e/d.y)}else{c?.width&&n.drawImage(c,0,0,c.width,c.height*.29,0,0,t,e*.23),n.beginPath();for(let[d,p]of[[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9]])n.lineTo(...s(d,0,p));n.closePath(),n.fillStyle="#f29650",n.fill(),n.strokeStyle="white",n.lineWidth=2,n.stroke();for(let d of[-3,0,3])a(s(-4.5,0,d),s(4.5,0,d),"white",2)}let h=gn.filter(d=>d.r.visible).sort((d,p)=>i?d.x-p.x:d.z-p.z);for(let d of h){d.r.updateMatrixWorld(!0);let p=s(d.x,0,d.z),_=Math.max(7,Math.abs(p[1]-s(d.x,1,d.z)[1]));l(p,_*.55,_*.16,"#11132d45")}let u=he.position;l(s(u.x,0,u.z),6,2.5,"#11132d55");for(let d of[wo,lf,af,An,mr,Ua,Na,Da,ah]){if(!d.visible)continue;let{x:p,y:_,z:T}=d.position,M=d.geometry.parameters,A=M.outerRadius*d.scale.x,w=s(p,_,T),E=i?s(p,_,T+A):s(p+A,_,T),L=Math.max(2,Math.abs(w[0]-E[0]));l(w,L,L*(i?.36:.45),"#"+d.material.color.getHexString(),Math.max(1,L*(1-M.innerRadius/M.outerRadius)))}function m(){let d=(p,_)=>s(p,_,0);if(!i){for(let p=-20;p<=20;p++)a(d(p*.25,1.45),d(p*.25,2.4),"#03163355",.8);for(let p=1.45;p<2.4;p+=.15)a(d(-5,p),d(5,p),"#03163355",.8)}for(let p of[-5.2,5.2]){a(d(p,0),d(p,2.52),"#142757",8),a(d(p,0),d(p,2.5),"#1860c6",5),a(d(p,2.4),d(p,3.2),"white",2);for(let _=0;_<4;_++)a(d(p,2.4+_*.2),d(p,2.49+_*.2),"#ef2444",2)}a(d(-5.2,2.43),d(5.2,2.43),"#10254266",4),a(d(-5.2,2.43),d(5.2,2.43),"#fff",2)}function f(d){let p=s(d.x,0,d.z),_=Math.max(9,Math.abs(p[1]-s(d.x,1,d.z)[1])*d.height),T="#0b1735",M=d.s>0?"#1458d0":"#dc2539",A=d.s>0?"#61edff":"#ffcf62",w="#"+_f[$n(d).id].toString(16),E=r(d.r),L=r(d.body,0,.46),b=r(d.body,0,.738,-.031),v=(H,ct,st,_t)=>{a(H,ct,T,_*_t+1.15),a(H,ct,st,_*_t)},P=d.s>0?"#0a3183":"#99162f";for(let{thigh:H,shin:ct,foot:st}of d.legs){let _t=r(H),It=r(ct),Zt=r(st),Dt=r(st,0,0,-.18);v(_t,It,w,.144),a(_t,o(_t,It,.4),T,_*.225),a(o(_t,It,.43),o(_t,It,.46),A,_*.184),v(It,Zt,w,.103),a(o(It,Zt,.6),Zt,"#f7fbff",_*.114),a(o(It,Zt,.55),o(It,Zt,.58),M,_*.114),a(o(_t,It,.87),o(It,Zt,.09),T,_*.158),v(Zt,Dt,"white",.119),a(Zt,o(Zt,Dt,.39),M,_*.078)}let U=({arm:H,fore:ct,hand:st,u:_t})=>{let It=r(H),Zt=r(ct),Dt=r(st);v(It,Zt,w,.112),v(Zt,Dt,d.n===2||d.n===3&&_t<0?T:w,.096),a(Dt,r(st,0,-.106),w,_*.095),a(It,o(It,Zt,.41),M,_*.173),a(o(It,Zt,.4),o(It,Zt,.48),A,_*.135)},F=d.arms[0].arm.matrixWorld.elements[i?12:14]>d.arms[1].arm.matrixWorld.elements[i?12:14]?0:1;U(d.arms[1-F]),a(L,b,w,_*.165);let W=o(E,L,.58);n.save(),n.translate(...E),n.rotate(Math.atan2(L[0]-E[0],E[1]-L[1]));let J=Math.max(.23,Math.hypot(L[0]-E[0],L[1]-E[1])/_);n.scale(_,_),n.beginPath(),n.moveTo(-.16,0),n.quadraticCurveTo(-.145,-J*.35,-.2,-J*.8),n.bezierCurveTo(-.237,-J-.16,.208,-J-.16,.193,-J*.91),n.quadraticCurveTo(.145,-J*.48,.169,0),n.closePath(),n.fillStyle=M,n.fill(),n.strokeStyle=T,n.lineWidth=.038,n.stroke(),n.beginPath(),n.moveTo(-.174,-J*.79),n.lineTo(-.091,-.15),n.lineTo(.135,0),n.lineTo(-.155,0),n.closePath(),n.fillStyle=P,n.fill(),n.beginPath(),n.moveTo(-.154,-J*.83),n.lineTo(-.092,-.124),n.lineTo(-.135,-.045),n.strokeStyle=A,n.lineWidth=.032,n.stroke(),n.restore(),n.font="900 "+Math.max(6,_*.24)+"px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="white",n.fillText([11,2,7,3,5,1][d.n],...W);let G=d.portrait.material,nt=G.map;nt?.image?(n.save(),n.translate(...b),n.rotate(-G.rotation),nt.repeat.x<0&&n.scale(-1,1),n.drawImage(nt.image,-_*.243,-_*.257,_*.486,_*.514),n.restore()):(l(b,_*.15,_*.18,w),l([b[0],b[1]-_*.12],_*.16,_*.09,T)),U(d.arms[F])}i&&m();for(let d of h)(i||d.z<0)&&f(d);if(!i){m();for(let d of h)d.z>=0&&f(d)}let g=ui(u),x=Math.max(4,e*.014);n.save(),n.translate(...g),n.rotate(he.rotation.x),l([0,0],x,x,"#ffe04d"),l([0,0],x,x,"#0b1840",1.2);for(let d=0;d<3;d++)n.rotate(2*je/3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(x*.3,-x*.6,0,-x*.85),n.lineWidth=x*.31,n.strokeStyle=d===0?"white":"#174dbc",n.stroke();n.restore()}var gf=new Tn(36,1,.15,90),ve=gf;ni.background=new Kt(1055280);ni.fog=new oa(2437196,.004);var vs=new po(16772569,2.05);vs.position.set(-6,14,4);var Xp=new po(10803967,1.6);Xp.position.set(4,6,-6);ni.add(vs,Xp,new ya(16448255,16768974,1.53));function Ti(n=ni,t=0,e=0,i=0){let s=new ls;return n.add(s),s.position.set(t,e,i),s}function ys(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ha(i);return s.colorSpace=Fn,s.anisotropy=4,s}var il=n=>new Ls({color:n}),zo=(n,t=!1)=>new Ls({map:n,transparent:t,depthWrite:!t,side:bi}),$u=new Map;function qp(n){return n.isMaterial?n:($u.has(n)||$u.set(n,new sr({color:n})),$u.get(n))}var G1=new Ds,W1=new ir(1,8,6),Yp=new ir(1,6,4),X1=new nr(1,1);function mi(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new ti(t,qp(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Xn=(n,t,e,i,s,r,o,a)=>mi(n,G1,t,e,i,s,r,o,a),yn=(n,t,e,i,s,r,o,a)=>mi(n,Math.max(r,o,a)<.082?Yp:W1,t,e,i,s,r,o,a),Va=(n,t,e,i,s,r,o)=>mi(n,X1,t,e,i,s,r,o),sl=(n,t,e,i,s,r,o)=>{let a=Va(n,t,e,i,s,r,o);return a.rotation.x=-je/2,a};function Zp(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)mi(n,Ju(i),e)}var rf=415,Bn=()=>(rf=Math.imul(1664525,rf)+1013904223>>>0)/4294967296,fi=Ti();function La(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return zo(ys(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var q1=Ws.lite?null:ys(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+Bn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=Bn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*Bn(),o,.004,Bn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*je/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});sl(fi,zo(q1),0,0,0,20,30);var Mn=new _a().load("/g0.webp");Mn.colorSpace=Fn;Mn.wrapS=to;Mn.wrapT=Wi;var xf=fi.children[0];fi.remove(xf);ni.add(xf);var Y1=new ma({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),Jp=sl(ni,Y1,0,.008,0,20,30);Jp.receiveShadow=!0;Ws.shadowMap.enabled=!0;Ws.shadowMap.type=Sa;vs.castShadow=!0;vs.position.set(-5,18,8);Object.assign(vs.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});vs.shadow.mapSize.set(1024,1024);vs.shadow.bias=-4e-4;vs.shadow.normalBias=.012;vs.shadow.radius=1.65;function Z1(n){let t=ut||Te||!ye&&n>1.1;ve=t?gf:k1,xf.visible=!t,Jp.visible=Ws.shadowMap.enabled=!t&&wi!=="light";for(let a=0;a<4;a++)ni.getObjectByName("wall"+a).visible=!t&&a!==3;if(ni.background=t?Mn:new Kt(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;Mn.repeat.set(s,1),Mn.offset.set((1-s)/2,0),ve.position.set(31,17.2,0),ve.lookAt(0,0,0),ve.updateMatrixWorld();let r=ve.position.length();ve.aspect=n,ve.fov=2*Math.atan(i/r)*180/je,ve.updateProjectionMatrix();let o=ve.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),!0}var J1=[La("///  COURT LEGACY","#fff","#12284c"),La("SKYLINE","#142849","#e7ffff"),La("V  /  LEAGUE","#fff","#075bab"),La("APEX   SPORT","#fff","#ef4b33")],Cp=il(10091263),qa=il(16252927),Rp=il(1451065),$1=ys(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*je),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+Bn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),Bn()<.11))continue;let c=o-40-Bn()*14,h=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(Bn()*8)];i(l,o-20,15,21,h),i(l,c+6,10,12,Bn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),Bn()<.23&&(n.fillStyle=h,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),K1=zo($1),Q1=La("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=Ti();t.name="wall"+n,t.rotation.y=n===0?0:n===1?je/2:n===2?-je/2:je;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Xn(t,1124934,4*i,.47,e,4,.95,.24),Va(t,J1[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Xn(t,Rp,0,.75,e-1,38,1.5,.4),Xn(t,Cp,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=Va(t,K1,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Xn(t,Rp,0,9.3,e-8.1,42,6,.4),Xn(t,Cp,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Xn(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Xn(t,qa,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&Va(t,Q1,i*2.6,6.84,e-7.18,9.85,1.04);Zp(t)}var j1=ys(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});Va(fi,zo(j1,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Xn(fi,1132167,n*5.22,1.31,0,.27,2.62,.32),Xn(fi,1200841,5.22*n,.99,0,.35,1.99,.34),Xn(fi,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Xn(fi,931990,5.22*n,t,0,.37,.04,.355);Xn(fi,qa,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Xn(fi,t%2?qa:il(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Xn(fi,qa,0,2.4,0,10.4,.065,.055);Xn(fi,qa,0,1.44,0,10.4,.028,.026);Zp(fi);var $p=zo(ys(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),tv=(n,t,e)=>new da(n,t,e,8);function Ku(n,t,e,i,s,r,o,a,l=1){return mi(n,tv(r,o,a),t,e,i,s,1,1,l)}var Eh=new sr({vertexColors:!0});Eh.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.48+.43*smoothstep(.585,.82,l)+.29*smoothstep(.88,1.115,l)+.26*smoothstep(1.24,1.52,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.82)+rim*vec3(.063,.093,.15);
#include <opaque_fragment>`);var Kp=new ci({side:En,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0075,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function Qu(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);if(s.index&&(s=s.toNonIndexed()),!s.attributes.color){let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new dn(r,3))}t.push(s),n.remove(i)}if(!t.length)return;let e=Ju(t);mi(n,e,Eh).castShadow=!0,mi(n,e,Kp)}var Os=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),Kn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],ev=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],dr=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],$n=n=>Os[Kn[n.s===1?0:1][n.n]],Ro=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],me=(n,t)=>!ut&&n&&$n(n).id===t;function Cn(n){!ut&&lh(n.s)&&(_h=$n(n).name.split(" ")[0]+"\u3000/\u3000"+Ro[$n(n).id][0],Fo=xe+.87)}function Ue(n,t){return ut||!n?0:($n(n).v[t]-80)/20}var _f=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function nv(n){if(n.worn===$n(n).id)return;n.worn=$n(n).id;let t=$n(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*Ue(n,0)),e,e*1.115);let i=new Kt(_f[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0,n.facing=void 0,n.faceAt=void 0}function iv(n,t){let e=[],i=new Kt(t);return n.traverse(s=>{if(s.material!==Eh)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var Pe=!0,tn=0,In=0,vf=1,rl=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],sv=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],Rn=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],uh=[],rv=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),ov=["/g1.webp","/g2.webp","/g3.webp"],RS=Promise.all(ov.map(rv)).then(async n=>{for(let t=0;t<20;t++){t&&t%2===0&&await new Promise(i=>setTimeout(i,0));let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=ys(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let h=c.getImageData(0,0,144,144),u=h.data;for(let m=0;m<u.length;m+=4){let f=u[m+1]-Math.max(u[m],u[m+2]);f>12&&(u[m+3]=Math.max(0,255-(f-12)*4),u[m+1]=Math.max(u[m],u[m+2]))}c.putImageData(h,0,0)});a.minFilter=Yi;let l=a.clone();l.wrapS=jr,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}uh.push(e),an===t&&Pe&&x0()}Pe||Ai()}),ih=oe(),av=oe(),So=oe(),To=oe(),Ip=oe(),lv=new Xe;function cv(n){if(Math.abs(n.z)>1.64)return;let{r:t,body:e,s:i}=n;To.set(0,.738,-.031).applyQuaternion(e.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let s=.29*n.height+.064,r=i*To.z,o=s-i*t.position.z;if(r>=o+.07)return;let a=Math.hypot(To.y,r),l=o+.07*at(-.07,.07,r-o),c=Math.asin(K(l/Math.max(.001,a),-.999,.999))-Math.atan2(r,To.y);if(c>0){let h=t.rotation.y;Ip.set(i*Math.cos(h),0,i*Math.sin(h)),e.quaternion.premultiply(lv.setFromAxisAngle(Ip,c)),To.set(0,.738,-.031).applyQuaternion(e.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let u=o-i*To.z;u>0&&(t.position.z+=i*u,n.shade.position.z=t.position.z)}}function hv(n){if(uh.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;ih.set(-Math.sin(r),0,-Math.cos(r)),So.copy(ve.position).sub(av.set(n.x,1,n.z)),So.y=0,So.normalize();let o=ih.x*So.z-ih.z*So.x,a=So.dot(ih);(n.facing===void 0||Math.abs(o)>.16)&&(n.facing=o<0);let l=n.facing,c=a>.39?0:a>-.33?1:a>-.84?2:3;n.col!==void 0&&Math.abs(a-[.39,-.33,-.84][Math.min(n.col,c)])<.066&&(c=n.col),n.col=c;let h=s.material,u=$n(n).id;h.map||(h.needsUpdate=!0);let m=c===0?0:c===3?2:1;h.map=uh[u][m*2+Number(l)];let f=K((he.position.y-1.7)/Math.max(2.3,Qe(n,he.position.x,he.position.z)),-.23,.45),g=e.rotation.x*.42+f+.076;n.run&&(g+=(.17-.27*at(-.09,.12,n.run.time))*at(-.45,-.27,n.run.time)*(1-at(.23,.38,n.run.time)));let x=(l?-1:1)*g*(c===3?.12:c===0?.72:1),d=xe-n.faceAt;h.rotation=d>=0&&d<.2?yt(h.rotation,x,1-Math.exp(-d*24)):x,n.faceAt=xe,s.position.set(0,.738,-.031)}function uv(n,t,e,i,s){let r=t===4,o=new Kt(i),a=ys(512,512,(f,g,x)=>{f.fillStyle="#"+o.getHexString(),f.fillRect(0,0,g,x);let d=(M,...A)=>{f.beginPath();for(let w=0;w<A.length;w+=2)f.lineTo(A[w],A[w+1]);f.closePath(),f.fillStyle=M,f.fill()},p=e>0?"#50e6ff":"#ffcd67",_=e>0?"#0b266e":"#8f1530",T=f.createLinearGradient(0,0,0,x);T.addColorStop(0,"#ffffff44"),T.addColorStop(.4,"#ffffff00"),T.addColorStop(1,"#07103e77"),f.fillStyle=T,f.fillRect(0,0,g,x);for(let M of[128,384])f.save(),f.translate(M,0),d("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),d(_,-48,0,-48,194,-24,359,-43,511,45,511,27,384,49,170,45,0),d(p,-38,4,-26,148,15,257,-12,479,25,364,36,211,7,114,33,4),d("#ffffffdf",-46,84,-19,222,-34,427,-12,318,-7,235),d(p,-8,475,12,377,16,408),f.fillStyle=_,f.fillRect(-22,94,44,99),f.textAlign="center",f.fillStyle="white",f.font="900 70px Arial",f.fillText([11,2,7,3,5,1][t],0,169,39),d(p,22,194,44,99,57,76,26,202,15,320),d("#ffffff8c",-58,11,-45,18,-35,102),d("#16294a80",-64,440,4,375,-16,419,-49,464),f.restore();for(let M of[0,256,512]){f.save(),f.translate(M,0);for(let A of[1,-1])f.save(),f.scale(A,1),d(p,23,25,97,49,105,66,35,41),d("#08153668",95,91,70,158,50,190,76,172),d("#09154169",95,184,45,256,97,202),d("#05123a80",110,274,50,391,-7,422,74,362),d("#05123a63",99,328,87,393,17,464,100,415),d("#f4faff73",28,430,96,385,87,401),d("#ffffff65",45,116,66,56,73,78),d("#07183859",96,456,-8,491,55,468),f.restore();f.fillStyle=r&&e>0?"#103574":"white",f.textAlign="center",f.font="900 32px Arial",f.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),f.lineWidth=9,f.strokeStyle=_,f.font="900 211px Arial",f.strokeText([11,2,7,3,5,1][t],0,334,135),f.fillText([11,2,7,3,5,1][t],0,334,135),d(_,-61,0,0,82,61,0),d(p,-48,0,0,60,48,0),d("#091536",-30,0,0,38,30,0),f.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new uo(l.map(([f,g])=>new Wt(f,g)),20),h=c.attributes.position,u=c.attributes.uv;for(let f=0;f<h.count;f++){let g=h.getX(f),x=h.getY(f),d=h.getZ(f);u.setY(f,(x+.015)/.571),d*=.715+.061*Math.sin(22*x+3*g)*K((.24-x)*7,0,1),h.setXYZ(f,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),d)}c.computeVertexNormals();let m=new sr({map:a});m.onBeforeCompile=Eh.onBeforeCompile,mi(n,c,m).castShadow=!0,mi(n,c,Kp)}function sh(n,t,e=1,i=10){let s=t.map(([c,h])=>new Wt(h,c)),r=new uo(s,i).toNonIndexed(),o=new Float32Array(r.attributes.position.count*3),a=t.map(c=>qp(c[2]).color),l=t.length-1;for(let c=0;c<o.length/3;c++){let h=Math.floor(c/6)%l;a[h].toArray(o,3*c)}r.setAttribute("color",new dn(o,3)),mi(n,r,t[0][2],0,0,0,1,1,e)}function fv(n,t,e,i){let s=Ti(),r=Ti(s),o=Ti(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1397963:14426936,h=t===4?2313114:15922943,u=n>0?727870:2365748,m=Ti(r),f=new ca(new co({alphaTest:.16,transparent:!1,alphaToCoverage:!0,depthWrite:!0,fog:!1}));f.scale.set(.447,.468,1),f.visible=!1,r.add(f),Ku(m,a,0,.598,0,.069,.078,.155),Ku(m,h,0,.555,0,.089,.116,.032,.84),yn(m,u,0,-.035,0,.177,.121,.128),yn(o,a,0,0,-.01,.111,.138,.111),yn(o,l,0,.064,.003,.12,.101,.128),yn(o,l,0,.009,.061,.11,.107,.069);for(let p=0;p<9;p++)yn(o,l,(Bn()-.5)*.158,.123+Bn()*.035,(Bn()-.5)*.146,.045,.043,.06).rotation.z=Bn()-.5;for(let p=0;p<13;p++){let _=p*2.4+.14*t,T=p%3===0?.138:.102,M=Ku(o,p%3===1?l+1052952:l,Math.sin(_)*.082,.1+Bn()*.036,Math.cos(_)*.087,.002,.048,T);M.rotation.z=-Math.sin(_)*.95+.21,M.rotation.x=Math.cos(_)*.95}o.scale.setScalar(1.17),yn(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let p of[-1,1]){yn(o,a,p*.108,-.008,0,.02,.036,.024),yn(o,16777215,p*.043,.001,-.113,.024,.013,.007),yn(o,1451064,p*.042,0,-.12,.012,.015,.005),yn(o,l,p*.043,.021,-.119,.025,.006,.007).rotation.z=.21*p;let _=Ti(r,p*.196,.46,0),T=Ti(_,0,-.305,0),M=n>0?4255231:16762194,A=t%3===2||t===3&&p<0;sh(_,[[-.351,0,a],[-.332,.04,a],[-.287,.049,a],[-.214,.061,a],[-.152,.066,a],[-.149,.078,M],[-.131,.082,h],[-.117,.082,c],[-.045,.092,c],[.018,.095,c],[.056,.075,c],[.083,.036,c],[.09,0,c]],1.02);let w=A?u:a;sh(T,[[-.295,.018,a],[-.267,.036,h],[-.236,.04,A?M:w],[-.222,.042,w],[-.135,.053,w],[-.076,.062,w],[-.034,.057,w],[.001,.046,w],[.032,.022,w]],1.02,9);let E=Ti(T,0,-.276,0);yn(E,a,0,-.049,-.005,.048,.082,.032);for(let P=0;P<4;P++){let U=mi(E,Yp,a,(P-1.5)*.019,-.111,0,.011,.04-Math.abs(P-1.5)*.004,.012);U.rotation.z=(P-1.5)*.105}yn(E,a,-p*.04,-.06,-.01,.016,.041,.018).rotation.z=-p*.55;let L=Ti(s,p*.096,-.016,0),b=Ti(L,0,-.436,0);sh(L,[[-.514,0,u],[-.489,.062,u],[-.443,.076,u],[-.394,.077,3425893],[-.376,.074,u],[-.354,.069,a],[-.295,.082,a],[-.226,.092,a],[-.218,.109,M],[-.205,.111,u],[-.18,.112,u],[-.09,.119,u],[-.007,.12,u],[.066,.073,u],[.084,0,u]],1.145),sh(b,[[-.415,.039,15857407],[-.34,.047,15857407],[-.274,.057,c],[-.254,.06,h],[-.239,.061,c],[-.222,.061,a],[-.158,.066,a],[-.113,.074,a],[-.067,.065,u],[-.049,.068,u],[0,.073,u],[.042,.034,u]],1.1);let v=Ti(b,0,-.413,0);yn(v,16186367,0,.008,-.054,.071,.066,.143),yn(v,u,0,-.034,-.056,.074,.031,.15),yn(v,c,0,.026,.028,.072,.053,.064),yn(v,h,0,.035,-.035,.071,.038,.064),yn(v,M,0,-.035,-.067,.075,.017,.147),yn(v,c,p*.062,.008,-.074,.014,.019,.071).rotation.x=-.44;for(let P of[_,T,E,L,b,v])Qu(P);g.push({arm:_,fore:T,hand:E,u:p}),x.push({thigh:L,shin:b,foot:v,u:p})}Qu(m),Qu(o),uv(m,t,n,c,h);let d=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(d*1.115,d,d*1.13),{r:s,body:r,head:o,portrait:f,arms:g,legs:x,paint:iv(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:d,shade:sl(ni,$p,e,.014,i,1.48,.92),step:Bn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}rf=415;var gn=[];for(let n of[1,-1])for(let t=0;t<6;t++)gn.push(fv(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var gs,Ao=!0,of;function yf(){if(Ao)try{if(!gs){gs=new AudioContext,of=gs.createBuffer(1,gs.sampleRate,gs.sampleRate);let n=of.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}gs.state==="suspended"&&gs.resume()}catch{}}addEventListener("pointerdown",yf,{capture:!0});addEventListener("keydown",yf,{capture:!0});function _s(n){if(!gs||!Ao||ut)return;let t=gs,e=t.currentTime;function i(a,l,c,h=1,u=0,m=1){let f=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),d=e+u;f.buffer=of,f.loop=!0,g.type="bandpass",g.Q.value=m,g.frequency.setValueAtTime(a,d),g.frequency.exponentialRampToValueAtTime(a*h,d+l),x.gain.setValueAtTime(1e-4,d),x.gain.exponentialRampToValueAtTime(c,d+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,d+l),f.connect(g).connect(x).connect(t.destination),f.start(d),f.stop(d+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="floor"){i(390,.21,.34,.38,0,2),i(1600,.075,.3,.3);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}if(n==="clean"){i(3500,.055,.29,.44,0,.9),i(670,.128,.24,.33,.004,1.55),i(1450,.18,.085,.67,.064,1.3);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var Ye=null,dv=[],ji=0,cn=1,Ha=!0,pr=D("effects"),Mf=pr.getContext("2d");function ms(n,t){_s(n);let e=n==="smash"||n==="block";Ye={pos:he.position.clone(),c:t>0?"#47edff":"#ff7948",t:xe,big:e},e&&!ut&&(ji=.013)}function ui(n){let t=n.clone().project(ve);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}function pv(){let n=Mf,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(I==="serve"||I==="point"||!Y)&&(dv.length=0);let[s,r]=ui(he.position);if(Y&&I!=="point"){let h=[s,r];n.lineCap="round";let u=Y,m=oe();for(let f=1;f<=13;f++){let g=(u.t-f*.009)/u.d;if(g<0)break;m.lerpVectors(u.from,u.to,g),m.y+=4.905*u.d*u.d*g*(1-g)*u.gravity;let x=ui(m);n.globalAlpha=(Ye?.clean&&xe-Ye.t<.22?.77:.48)*(1-f/14),n.strokeStyle=I==="dig"?ht<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-f)),n.beginPath(),n.moveTo(...h),n.lineTo(...x),n.stroke(),h=x}n.globalAlpha=1}if(I==="hit"&&ht===At&&Vi()&&An.visible){let h=ui(Y.to),u=ui(An.position),m=Ir(),f=m&&!m.done,g=f?m.soft:Tt?.soft??Qi()?.soft,x=Cr(An.position.x,An.position.z)>0?"#ff4357":g?"#41ffed":"#ffdf48";n.save(),(f||Qi())&&(n.strokeStyle=x,n.globalAlpha=f?.8:.48,n.setLineDash([4,6]),n.lineWidth=1.65,n.beginPath(),n.moveTo(...h),n.lineTo(...u),n.stroke(),n.setLineDash([])),n.globalAlpha=.92;let d=K(t*.025,14,26);n.beginPath();for(let p of[-1,1]){let _=u[0]+p*d,T=u[1];n.moveTo(_+4*p,T-3),n.lineTo(_,T),n.lineTo(_+4*p,T+3)}n.strokeStyle="#12234cb5",n.lineWidth=3.6,n.stroke(),n.strokeStyle=x,n.lineWidth=1.9,n.stroke(),n.restore()}if(Wv(),ut&&ln===3&&ry(n),!ut&&!ye&&I==="hit"&&V.jump>.15){let[h,u]=ui(oe(V.x,V.jump+1.48,V.z)),m=V.s*i;n.save(),n.globalAlpha=Math.min(.78,V.jump),n.strokeStyle=V.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let f=0;f<4;f++)n.lineWidth=i*(1.3+f*.55),n.beginPath(),n.moveTo(h-20*m,u+f*8*i),n.quadraticCurveTo(h-(39+f*6)*m,u+(f*13+6)*i,h-(57+f*8)*m,u+(f*13+49)*i),n.stroke();n.restore()}if(!Ye||ut)return;if(Ye.ground){let h=(xe-Ye.t)/.36;if(h>=1)return;let[u,m]=ui(Ye.pos);n.save(),n.globalAlpha=(1-h)**2,n.lineWidth=3.5*i,n.strokeStyle="#ffe878",n.beginPath(),n.ellipse(u,m,(12+h*84)*i,(6+h*36)*i,0,0,2*je),n.stroke(),n.restore();return}let o=(xe-Ye.t)/(Ye.big?.29:.18);if(o>=1)return;let[a,l]=ui(Ye.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=Ye.clean?"#fff5ab":Ye.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(Ye.big?68:32),0,2*je),n.stroke();let c=Ye.big?16:10;for(let h=0;h<c;h++){n.rotate(2*je/c);let u=(Ye.big?44:15)*i*(.54+Math.sin(h*21)**2)*(.5+o);n.fillStyle=h%3?Ye.c:"#fff",n.beginPath(),n.moveTo(u,-2*i),n.lineTo(u*(1.6+Math.cos(h*7)*.59),0),n.lineTo(u,2*i),n.fill()}if(Ye.big&&!ut){n.globalAlpha=.35*(1-o);for(let h=0;h<46;h++){n.rotate(2*je/46);let u=(.4+.15*Math.cos(h*43)+o*.13)*t;n.fillStyle="#fff",n.beginPath(),n.moveTo(u,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6),n.fill()}}n.restore()}function at(n,t,e){let i=K((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Fi(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(u,m){if(u===0||u===t.length-1)return 0;let f=t[u-1],g=t[u],x=t[u+1],d=(g[m]-f[m])/(g[0]-f[0]),p=(x[m]-g[m])/(x[0]-g[0]);return d*p<=0?0:2*d*p/(d+p)}let h=[];for(let u=1;u<i.length;u++)h.push((2*l-3*a+1)*i[u]+(l-2*a+o)*r*c(e,u)+(-2*l+3*a)*s[u]+(l-a)*r*c(e+1,u));return h}var Do=.207,fh=.488,Qp=.91,_r=Qp*.4,dh=fh+_r;function mv(n){let t=Y.to.x-n.s*Do,e=Y.to.z*n.s+fh,i=K(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-gt,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:gt,approachTime:gt,automatic:!zn(n)||tn===1,contact:Y.to.clone(),gap:i,velocity:Qp,yaw:n.yaw,inX:n.vx,inZ:n.vz},n.run.automatic&&jp(n,n.run),n.tip=!te(n.s)&&Ni}function jp(n,t){let e=Math.max(.02,t.duration-.4),i=(t.depth+_r)*n.s-n.z,s=t.lane-n.x,r=Math.min(1,e*6.2/Math.max(.001,Math.hypot(s,i)));t.lane=n.x+s*r,t.depth=(n.z+i*r)*n.s-_r,Y.back&&t.depth+_r<3.14&&(t.footFault=!0),t.inX=K(n.vx,-4.8,4.8),t.inZ=K(n.vz,-5.6,5.6)}function gv(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,e.recovering||(n.vx=n.vz=0),!1;if(i>.565&&(e.recovering||I!=="point"&&n!==V&&n!==Xt&&n!==be))return e.recovering=!0,n.jump=0,!1;if(r||Hv(n,e,i),!e.automatic)return kv(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.duration,c=e.lane,h=e.depth,u=e.velocity;if(i<-.4){let f=Math.max(.02,l-.4),g=K((i+l)/f,0,1),x=g*(1-g)*(1-g)*f,d=g*g*(g-1)*f,p=g*g*(3-2*g),_=.062*Math.min(1,f/.42)*Math.sin(je*g)**2;n.x=yt(e.fromX,c,p)+x*e.inX+_*s,n.z=yt(e.fromZ,s*(h+_r),p)+x*e.inZ-d*u*s}else{n.x=c;let f=i<.36?i*u:.36*u+.091*(1-Math.exp(-10*(i-.36)));n.z=s*(h-f+.115*at(.565,.758,i))}n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let m=Math.hypot(n.vx,n.vz);n.spd=yt(n.spd,K(m/6.9,0,1),t*18),n.step+=t*Math.min(22,m*3.62),n.yaw=yt(e.yaw,0,at(-e.duration,Math.max(-.52,-e.duration+.11),i))+.17*Math.sin(je*K((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*Ue(n,0)),i>=.422&&i-t<.422&&_s("shoe"),e.automatic}function xv(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,h=s.gap,u=n.s*n.z-s.depth,m=c?Fi(t,[[-1.03,h+.08,0],[-.887,h+.065,0],[-.727,(h+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Fi(t,[[-1.03,h-.12,0],[-.86,h-.34,.07],[-.807,h-.46,0],[-.699,h-.46,0],[-.596,(h-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),f=(m[0]-u)/n.height,g=.063-e+.016+m[1]/n.height,x=Fi(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),d=at(-.444,-.369,t),p=at(c?.379:.366,c?.442:.423,t);t>.25&&(f=((c?-.293:-.566)-u)/n.height,g=.063-e+.016+(c?.038:0)*(1-p));let _=d*(1-p),T=K(yt(f,x[1],_),-.54,.61),M=yt(g,x[0],_),A=l*(.127+.079*at(.16,.45,t));t>.442&&c&&(T+=.048*at(.55,.706,t));let w=oe(A,M,T),E=K(w.length(),.08,.8489);w.normalize();let L=oe(.26*l,0,-1);L.addScaledVector(w,-L.dot(w)).normalize();let b=(E*E+.436**2-.413**2)/(2*E),v=w.clone().multiplyScalar(b).addScaledVector(L,Math.sqrt(Math.max(0,.436**2-b*b))),P=oe(0,-1,0),U=new Xe().setFromUnitVectors(P,v.clone().normalize()),F=new Xe().setFromUnitVectors(P,w.multiplyScalar(E).sub(v).normalize()),W=new Xe().setFromEuler(new Gn(x[2]*_-l*.005,-l*.135,0));r.quaternion.slerp(U,i),o.quaternion.slerp(U.clone().invert().multiply(F),i),a.quaternion.slerp(F.invert().multiply(W),i)}}var _v=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.477,.664,-.486,.249,-.037],[.535,.568,-.63,.168,-.064],[.61,.626,-.517,.115,-.032],[.68,.726,-.354,.104,.014],[.737,.737,-.326,.096,0]],vv=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.056,-.13,.102,-.54,-.48],[.139,-.353,-.241,-.36,-.42],[.235,-.357,-.394,-.118,-.18],[.338,-.159,-.479,.062,.013],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],yv=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function Mv(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[h,u,m,f]=Fi(t,c?vv:yv),g=oe(h,u,m);if(c){let b=at(-.101,-.007,t)*(1-at(.001,n.tip?.153:.095,t)),v=n.run.contact.clone().sub(n.r.position);if(v.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),v.y-=.185,v.z+=.088,b*=1-at(.27,.765,Math.hypot(v.x,v.z+.22)),g.lerp(v,b),n.tip){let P=at(-.044,.052,t)*(1-at(.079,.31,t));g.lerp(oe(.013,.41,-.354),P*.88*at(.004,.105,t)),f=yt(f,-.08,P)}}let x=K(g.length(),.072,.5808),d=g.normalize(),p=c?at(-.362,-.16,t)*(1-at(-.013,.112,t)):0,_=oe(l*.5,-.28,1).lerp(oe(.83,-.24,.78),p);_.addScaledVector(d,-d.dot(_)).normalize();let T=(.305**2-.276**2+x*x)/(2*x),M=d.clone().multiplyScalar(T).addScaledVector(_,Math.sqrt(Math.max(0,.305**2-T*T))),A=d.multiplyScalar(x).sub(M).normalize(),w=oe(0,-1,0),E=new Xe().setFromUnitVectors(w,M.normalize().applyQuaternion(s)),L=new Xe().setFromUnitVectors(w,A.applyQuaternion(s));r.quaternion.slerp(E,e),o.quaternion.slerp(E.invert().multiply(L),e),a.rotation.set(f*e,0,0)}}function Ah(n,t,e,i){n.contact={kind:t,at:xe+e,spot:i.clone(),push:0,wide:!1,started:xe,delay:0,side:K((i.x-n.x)*n.s/1.3,-1,1)}}function bv(n){let t=n.contact;if(!t||n.run)return null;let e=xe-t.at,i=t.kind==="dig",s=t.kind==="set",r=t.kind==="block",o=(r&&te(n.s)?Math.max(1-at(-.401,-.23,e),t.active?at(t.command,t.command+.127,xe):0):1)*at(i?-.405:s?-.545:-.67,i?-.18:s?-.205:-.41,e)*(1-at(r?.49:i?.27:.24,r?.758:i?.62:.53,e));if(r&&!t.active&&te(n.s)&&e>-.23||!o)return null;let a=n.dive*at(-.21,-.013,e)*(1-at(.13,.46,e)),l=K(t.side,-1,1),c=i?Fi(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):s?Fi(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Fi(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[h,u,m]=c,f=0,g=0;if(i){let x=at(.025,.17,e)*(1-at(.19,.48,e));h-=x*(.046+.048*n.dive),u-=x*(.06+.082*n.dive),h-=a*.108,u-=a*.265,g=-l*.16-a*l*.155,f=-l*.245+t.push*.135*at(.01,.23,e),m+=.064*a}return s&&(f=-t.push*.409*at(-.087,.16,e),g=-t.push*.116*at(-.02,.105,e)),r&&(g=-.078*l,f=-.082*l),{c:t,t:e,weight:o,height:h,tilt:u,stance:m,turn:f,lean:g,low:a}}function ju(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u:h}=n,u=t.body.quaternion.clone().invert(),m=a.position.clone().applyQuaternion(t.body.quaternion),f=e.sub(m),g=K(f.length(),.054,.58098);f.normalize(),i.addScaledVector(f,-i.dot(f)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),d=f.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),p=f.multiplyScalar(g).sub(d),_=oe(0,-1,0),T=new Xe().setFromUnitVectors(_,d.normalize().applyQuaternion(u)),M=new Xe().setFromUnitVectors(_,p.normalize().applyQuaternion(u)),A=new Xe().setFromUnitVectors(_,s.normalize().applyQuaternion(u)),w=a.quaternion.clone(),E=w.clone().multiply(l.quaternion);function L(U,F){let W=_.clone().applyQuaternion(U),J=_.clone().applyQuaternion(F),G=new Xe().setFromUnitVectors(W,J);return new Xe().slerp(G,r).multiply(U)}let b=L(w,T),v=L(E,M),P=L(E.clone().multiply(c.quaternion),A);a.quaternion.copy(b),l.quaternion.copy(b).invert().multiply(v),c.quaternion.copy(v).invert().multiply(P),c.scale.set(1+r*o,.99,1)}function Sv(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,h,u]=Fi(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),m=K(o.x,-.29,.29),f=oe(l*c+m*.53+r*i.side*.11,h,-.02+u-.13*r),g=oe(l*.038+m,o.y-.19,K(o.z-.174,-1.06,-.63));f.lerp(g,at(-.145,-.021,e)*(1-at(.015,.161,e)));let x=oe(-l*.055,.036+h*.5,-.234);ju(a,n,f,oe(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,h,u]=Fi(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),m=at(-.027,.155,e)*(1-at(.217,.425,e)),f=oe(l*c+m*i.push*.289,h,u),g=oe(l*.12+K(o.x,-.123,.123),K(o.y-.223,.708,.946),K(o.z+.016,-.34,-.126));f.lerp(g,at(-.105,-.031,e)*(1-at(-.008,.085,e))),ju(a,n,f,oe(l*.72,-.92,.37),oe(-l*.056+m*i.push*.134,.12,-.035-.051*m),s,.29)}else{let[c,h,u]=Fi(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),m=at(-.2,-.012,e)*(1-at(.13,.3,e)),f=K(o.x,-.216,.216)*m,g=oe(l*(c+(i.wide?.098:-.084)*m)+f,h-.066*m,u-.13*m);ju(a,n,g,oe(l,.087,-.48),oe(l*.011,.149,-.028-.135*m),s,.53)}}}function Tv(n){let t=n.contact;if(!t)return;let e=xe-t.at;if(e>.78){n.contact=null;return}if(t.kind==="block"){let i=t.active||!te(n.s),s=e-t.delay,r=i?Math.max(0,4.905*(s+.385)*(.415-s)):0,o=t.active?at(t.command,t.command+(me(n,15)?.145:.215),xe):1;n.jump=r*(t.active?1.07:1.02)*o*(1+.072*Ue(n,4))}else t.kind==="set"&&(n.jump=Math.max(0,4.905*(e+.069)*(.224-e)))}function gr(n,t,e,i){n.role=t,n.tx=K(e,-4.26,4.26),n.tz=n.s*K(i,.42,8.87)}function De(n,t,e,i){gr(n,t,e*n.s,i)}function wv(n,t,e,i,s){if(zi())return Nv(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=fn(n).filter(c=>c!==t&&c!==e&&c.n<3);De(e,"cover",r-o*1.64,2.61);for(let c of a)De(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=fn(n).filter(c=>c.n>=3).sort((c,h)=>Math.abs(c.hx-i)-Math.abs(h.hx-i));De(l[0],"short",r*.9+o*.5,s?4.05:3.64),De(l[1],"deep",r*.36,5.53),De(l[2],"deep",-o*2.42,6.72)}function t0(n,t){let e=[1,2,0].map(i=>hn(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&xe-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function e0(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=t0(n,t),l=fn(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,h)=>Qe(c,e,i)-Qe(h,e,i))[0];for(let c of fn(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let h=c.hx*n;c===a?De(c,"setter",r*.12+.48,1.48+K((o-5)*.1,0,.5)):Sn()&&c.n===3?De(c,"deep",r*.24,7.3):c===l?De(c,"backup",r+(h>r?1.33:-1.33),K(o+1.72,2.28,8.63)):c.n<3?De(c,"approach",h*1.15,3.77):De(c,"balance",h*.855+r*.147,K(5.33+.22*o,4,7.58))}if(zi())return s0(-n,-r);for(let c of fn(-n)){let h=c.hx*c.s;c.n<3?De(c,"read",h*.827-.16*r,1.23+.19*Math.abs(h)):De(c,"base",h-.105*r,c.n===4?6.86:5.39)}}function Ev(n,t,e,i,s){let r=i*n;for(let o of fn(n)){if(o===e){o.role="setter";continue}if(Sn()&&o.n===3){De(o,"pipe",-.32,5.62);continue}let a=o.hx*n;o.n<3?De(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?De(o,"balance",a*.77+r*.23,5.44):De(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(zi())return s0(-n,-r);for(let o of fn(-n)){let a=o.hx*o.s;o.n<3?De(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):De(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function Av(n,t,e){let i=t,s=e;if(!n.run&&n!==V&&n!==Xt&&n!==be){let r=Y?at(.16,.86,Y.t/Y.d):0;if(I==="hit")n.role==="short"||n.role==="cover"?(i+=K(Y.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==ht&&(i+=K(Ze-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r);else if((I==="dig"||I==="set")&&(n.role==="read"&&(i+=K(he.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=K(he.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r),I==="dig"&&n.s===ht&&(n.role==="backup"||n.role==="deep"||n.role==="approach"))){let o=(n.tz-V.tz)*n.s,a=n.tx-V.tx;if(Math.abs(o)<1.1&&Math.abs(a)<2.15){let l=V.tz*n.s>6.75?-1:1;s+=l*(1.44-o*l)*at(0,.42,Y.t/Y.d)}}}return[i,s]}function Cv(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=K((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),h=a<.24&&i<.78||a<.2&&Bi>=3&&i<.93||te(-n)&&Se?.q>.86&&a<.47,u=K(t-c*(.76+.06*Math.min(4,Bi))+l*.91,-4.14,4.14),m=(h?.96:2.15+.81*a+.31*Math.abs(Math.sin(Bi*1.8)))*n,f=h?.234:.475+.118*a+.086*i;ki[-n].soft=0,I="rebound",Pn(t,2.94,0,.128),ht=n,Y.blockReturn={s:n,x:u,z:m,dt:f,steep:h,blocker:o,hitter:V},o.contact&&o.contact.spot.set(t,2.94,0)}function Rv(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(ue&&!ut){I="drop",Pn(e,.14,i,.33);return}let a=fn(t).filter(m=>m!==o&&!m.run&&m.jump<.08).map(m=>{let f=m.role==="cover"||m.role==="short",g=f?.042:.133,x=Qe(m,e,i+t*.76),d=(s-g-.076)*5.4+.58-x;return{p:m,travel:x,slack:d,latency:g}}).sort((m,f)=>f.slack-m.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){I="drop",Pn(e,.14,i,s+.095);return}let{p:l,slack:c,travel:h,latency:u}=a[0];Ch(),ht=t,V=l,$e=t===1?l:hn(1,1),Xt=be=Se=null,I="dig",l.dive=K(.92-c*.62,.18,1),l.delay=u,l.tx=e,l.tz=i+t*(.84+.102*l.dive),No=.75,e0(t,l,e,i,"cover"),Pn(e,.84,i,s),Y.kind="cover",Y.pressure=-c,Y.attacker=o,Ah(l,"dig",s,Y.to),xn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function Iv(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.spd,c=K(l*1.6,0,1),h=n.r,u=n.gaitX??0,m=n.gaitZ??0,f=1/Math.max(1.25,Math.hypot(u,m)),g=(o*u-a*m)*f,x=(a*u+o*m)*f;for(let{u:d,thigh:p,shin:_,foot:T}of n.legs){let M=n.step+(d>0?je:0),A=(M/(je*2)%1+1)%1,w=.41,E=K((A-w)/(1-w),0,1),L=Math.sin(E*je)**2*c*.182,b=c*(A<w?.5-A/w:E*E*(3-2*E)-.5)*.69,v=d*(s*(1-c*.64))+b*g,P=d*(.136+.05*Math.sin(n.n*8))*(1-c)+b*x,U=.064-t+.016+L;if(n.contact?.kind==="dig"){let ce=h.position.x-n.x,R=h.position.z-n.z,Ee=(d===1?.78:.51)/n.height;v-=(o*ce-a*R)*Ee,P-=(a*ce+o*R)*Ee}let F=K(e*2.3,0,1),W=n.contact?.kind==="block",J=n.contact?.kind==="dig";v+=d*.065*n.brake,P-=d*.039*n.brake,J&&(P+=d*K(xe-n.contact.at+.32,0,.32)*.29),v=yt(v,d*.11,F),U=yt(U,W?-.807:-.637+d*.052,F),P=yt(P,W?.085:.29+.17*d,F);let G=Math.hypot(v,U,P),nt=K(G,.05,.848),H=v/G,ct=U/G,st=P/G,_t=Math.sin(.37*d),It=-.94,Zt=_t*H+It*st,Dt=_t-Zt*H,ne=-Zt*ct,z=It-Zt*st,Q=(nt*nt+.436**2-.413**2)/(2*nt),mt=Math.sqrt(Math.max(0,.436**2-Q*Q))/Math.hypot(Dt,ne,z),Pt=oe(Q*H+mt*Dt,Q*ct+mt*ne,Q*st+mt*z),rt=oe(0,-1,0),Ct=new Xe().setFromUnitVectors(rt,oe(H*nt,ct*nt,st*nt).sub(Pt).normalize());p.quaternion.setFromUnitVectors(rt,Pt.normalize()),_.quaternion.copy(p.quaternion).invert().multiply(Ct),T.quaternion.copy(Ct).invert().multiply(new Xe().setFromEuler(new Gn(-L*2.1-.81*F,-d*.165,0)))}}function Pv(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=K(n.spd,0,1),h=n.jump,u=z=>{let Q=K(z,0,1);return Q*Q*(3-2*Q)},m=(z,Q)=>u(1-Math.abs(a)/(a<0?z:Q)),f=l==="dig"?m(.29,.42):0,g=l==="set"?m(.35,.34):0,x=l==="hit"?m(.4,.41):0,d=l==="block"?u((a+.368)/.246)*(1-u((a-.115)/.34)):0,p=l==="hold"?1:0;n.contact&&(f=0,g=0,d=0);let _=l==="hit"||l==="block"&&!n.contact?u(1-Math.abs(Math.abs(a)-.41)/.18):0,T=f*n.dive,M=n.alert??0,A=I==="point"?u((1.85-pi)*3):0,w=K(.32+.205*n.brake+n.readiness*.176+M*.15+.07*Math.sin(n.n*3.75)+.35*T+_*.44+.12*c+.35*f+.044*Math.sin(xe*3+n.n*2)-h*.69-.35*p-.2*g-A*.33,0,1),E=.29+.71*w,L=.155+.318*w,b=u((a+.15)/.31);s.rotation.x=-.135-.26*T-w*.72-.32*f+.167*g+.16*d+.14*p+(.46-b*(n.tip?.39:.78))*x+.07*c*Math.sin(n.step*2),s.rotation.y=x*yt(-.83,.74,b)+.2*Math.sin(n.step)*c+n.s*.115*(1-x),s.rotation.z=K(-(n.gaitX||0)*.027*t+n.sway,-.285,.285)+x*.1,r.rotation.x=-s.rotation.x*.73+.08+K((he.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62+K(n.turnSpeed*.046,-.27,.27),e.rotation.y=(t===1?0:je)+n.yaw;let v=.083+.84*Math.cos(E)*Math.cos(L)-.032*c*Math.cos(2*n.step)-.1*c;v=yt(v,.908,u(h*1.9));let P=n.run?.time??9,U=n.run?at(-n.run.approachTime,Math.max(-.73,-n.run.approachTime+.13),P)*(1-at(.561,.734,P)):0;if(U){let[z,Q,mt,Pt]=Fi(P,_v);if(!te(t)&&!ue&&I==="hit"&&V===n&&ee?.attack){let rt=at(-1,-.54,P)*(1-at(-.25,-.068,P)),Ct=ee.attack===3?0:(ee.attack===1?1:-1)*Math.sign(Y.to.x||t)*t;mt-=Ct*.38*rt,Pt-=Ct*.115*rt,Ni&&(Q+=.114*rt)}if(n.tip){let rt=at(-.04,.078,P)*(1-at(.093,.344,P));Q+=.18*rt,mt-=.33*rt}v=yt(v,z,U),s.rotation.set(yt(s.rotation.x,Q,U),yt(s.rotation.y,mt,U),yt(s.rotation.z,Pt,U),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let z of n.arms)z.hand.scale.setScalar(1);let F=bv(n);if(F){let{weight:z,height:Q,tilt:mt,turn:Pt,lean:rt,stance:Ct}=F;v=yt(v,Q,z),L=yt(L,Ct,z),s.rotation.set(yt(s.rotation.x,mt,z),yt(s.rotation.y,Pt,z),yt(s.rotation.z,rt,z),"ZXY"),r.rotation.x=yt(r.rotation.x,-s.rotation.x*.84+K((he.position.y-1.28)*.18,-.15,.29),z),r.rotation.y=yt(r.rotation.y,-s.rotation.y*.44,z)}let W=n===Xt&&I==="hit"&&ee?.choice?(ee.choice===1?1:-1)*Math.sign(Y.to.x||ht)*n.s*at(0,.24,ge-gt)*(1-at(-.39,-.105,-gt)):0;W&&(s.rotation.z-=.22*W,s.rotation.y-=.27*W,r.rotation.y+=.18*W,L+=Math.abs(W)*.069);let J=(1-U)*(1-(F?.weight||0))*(1-A)*(1-p)*(1-Math.max(f,g,d,x)),G=(n.prepare||0)*J,nt=(n.opening||0)*J,H=(n.covering||0)*J,ct=n.hx*t>=0?1:-1;if(G+nt+H>.001){let z=K((n.x-he.position.x)*t*.38,-1,1),Q=G*z*.86+nt*ct*.64;s.rotation.y+=Q,r.rotation.y-=Q*.44;let mt=G*.31+nt*.13-H*.063;s.rotation.x+=mt,r.rotation.x-=mt*.71,v+=G*(.869-.055*c-v)+nt*(.81-.075*c-v)+H*(.682-.05*c-v),L=K(L-.105*G+.081*H,.125,.48)}let st=n.s===Ke,_t=(n.n+Oe[0]+2*Oe[1])%4,It=1.85-pi-.065*((n.n+1)%4),Dt=A*(1-U)*(1-(F?.weight||0))*(1-at(0,.16,h))*at(.09,.37,It)*(1-at(1.03,1.64,It)),ne=Dt*at(.24,.46,It)*(1-at(.55,.84,It));if(Dt&&(v+=st?.035*Dt-.049*ne:-.074*Dt,s.rotation.x+=st?.18*Dt-.27*ne:-.22*Dt,s.rotation.z+=(n.n%2?1:-1)*(st?.105*ne:.065*Dt),r.rotation.x+=st?.11*Dt-.19*ne:-.33*Dt,r.rotation.y+=K(n.x*t*.16,-.45,.45)*Dt,_t===3&&(s.rotation.y+=.48*Dt,s.rotation.x-=st?.27*ne:.19*Dt),!st&&_t===1&&(v-=.09*Dt,s.rotation.x-=.28*Dt,r.rotation.x+=.13*Dt),st&&_t===2&&(s.rotation.z+=.16*ne,r.rotation.y-=.26*Dt)),e.position.set(n.x,o*v+h,n.z),F?.c.kind==="dig"){let z=F.t,Q=F.c.spot,mt=Q.x-n.x,Pt=Q.z+.827*t-n.z,rt=at(-.235,-.013,z)*(1-at(.043,n.dive?.41:.33,z)),Ct=Math.min(1,(n.dive?.56:.38)/Math.max(.01,Math.hypot(mt,Pt)));e.position.x+=mt*Ct*rt,e.position.z+=Pt*Ct*rt}if(n.shade.position.set(e.position.x,.018,e.position.z),Iv(n,v,h,E,L),U&&(n.run.automatic||n.run.plant)){let z=n.run.automatic?U:U*at(-.4,-.31,P);xv(n,P,v,z)}for(let{u:z,arm:Q,fore:mt}of i){let Pt=c*(1-(F?.weight||0)),rt=-.11+.14*z+.42*w+z*Math.sin(n.step)*Pt*.79,Ct=z*(.22+.28*w),ce=.64+.23*z+.48*Pt;if(G+nt+H>.001){let R=z*Math.sin(n.step)*Pt;rt+=G*(.36+.11*z+.26*R-rt)+nt*(-.63+.38*R+.14*ct*z-rt)+H*(.05+.24*R-rt),ce+=G*(2.08-.17*Pt-ce)+nt*(.46+.25*Pt-ce)+H*(.4-ce),Ct+=G*(z*.17-Ct)+nt*(z*.29-Ct)+H*(z*.79-Ct)}if(f&&(rt=yt(rt,2.32+.32*T,f),Ct=yt(Ct,-z*.31,f),ce*=1-f),g||d){let R=Math.max(g,d);rt=yt(rt,2.69+.18*d,R),ce=yt(ce,.47-.33*d,R),Ct=yt(Ct,-z*.145,R)}if(x){let R=u((a+.115)/.227),Ee=n.tip?u((a+.095)/.135):0,jt=yt(3.88,1.41,R)+Ee*.98*u((a+.04)/.17);rt=yt(rt,z===1?jt:2.58-R*2.62,Math.min(1,x*1.45)),ce=yt(ce,z===1?1.42*(1-u((a+.15)/.14)):.26,x),Ct=yt(Ct,z===1?.04:-.94,x)}if(_&&a<0&&(rt=yt(rt,l==="block"?.38:-1.02,_),ce=yt(ce,l==="block"?1.58:.16,_)),p&&(rt=z===-1?1.05:.075,ce=z===-1?.62:.55,Ct=-z*.13),Dt){let R=st&&(_t===0||z===(_t===1?1:-1));rt=yt(rt,R?2.54:st?.35:-.32,Dt)-(R?1.36:0)*ne,ce=yt(ce,R?.58:st?1.21:.24,Dt)+(R?1.31:0)*ne,Ct=yt(Ct,z*(R?.55:st?.34:.105),Dt),_t===3&&st?(rt=yt(rt,.62+.44*ne,Dt),Ct=yt(Ct,z*.46,Dt),ce=yt(ce,1.86,Dt)):!st&&_t===2&&z===1&&(rt=yt(rt,1.18,Dt),ce=yt(ce,2.09,Dt),Ct=yt(Ct,-.12,Dt))}Q.rotation.set(rt,0,Ct,"ZXY"),mt.rotation.x=ce,mt.rotation.y=mt.rotation.z=0,n.arms[z>0?1:0].hand.rotation.set(0,0,0)}if(F&&Sv(n,F),W)for(let z of i)z.arm.rotation.z+=.174*W;U&&Mv(n,P,U)}var Lv=ys(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),he=mi(ni,new ir(.173,24,18),new ga({map:Lv})),Dv=sl(ni,$p,0,.025,0,.58,.48);function Ms(n,t,e){let i=mi(ni,new pa(t,e,64),il(n));return i.rotation.x=-je/2,i}var tf=sl(ni,zo(ys(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),Da=Ms(16055807,.29,.347),ah=Ms(1109759,.04,.22),af=Ms(16734538,.53,.6),wo=Ms(65522,.53,.6),lf=Ms(11796476,.6,.63),Ua=Ms(16772685,.41,.48),Na=Ms(16777215,.66,.7),An=Ms(16711676,.44,.5),mr=Ms(16772152,.11,.26),ut=!1,ue=!1,Oi=0,be=null,wt=null,Ni=!1,xr="",ki,Ya,Uo;function bf(){Uo={1:2,"-1":1},Ya={1:0,"-1":0},ki={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}bf();var Ht=null,At=1,Te=!1,Pr=0,zs=!1,ts="",di=null,vr=!1,Io,ph,Ga=[],lh=n=>Te?At===n:te(n),Qt=!1,Xt=null,Se=null,te=n=>n===1||Qt||Te,xe=0,Fe=!1,ye=innerWidth/innerHeight<=1.1,Za=!1,I,ht,$e,V,Ke=1,Oe=[0,0],gt=0,ge=0,Ja=null,Y=null,pi=0,$a=0,Tt=null,Bi=0,Ze=0,ii=!1,Qn=0,mh=!1,Tr=0,Po={x:0,z:0},nn={},bn=1,No=0,Ne=0,ol=0,pe=null,Ka=0,Qa=null;function ko(){Ka=0,Qn=0}function gh(){return pe?.name==="serveLane"||Ir()?.serve&&pe.moved||Qa!==null}function n0(){return!wt||gh()||Ka<.28}async function Uv(){if(!(!navigator.maxTouchPoints||!Pp.orientation?.lock))try{!document.fullscreenElement&&document.fullscreenEnabled&&await document.documentElement.requestFullscreen({navigationUI:"hide"}),await Pp.orientation.lock("landscape")}catch{}}var Pp=window.screen;for(let n of["cpuGame","join","make","kickoff"])D(n).addEventListener("click",Uv);var un=()=>!Qt&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),Lo=!1,si=!0,al=!1,xh=0,ee=null,_h="",Fo=-1,Oo=()=>ei?3:si?4:6,Sn=()=>si&&!ei&&!ut,Yn=()=>al&&!ut,ei=!1,Zn=1,yr=!1,ks=()=>yr&&!ut,zi=()=>(ei||si)&&!ut,fn=n=>gn.filter(t=>t.s===n&&(!zi()||t.n<Oo())),hn=(n,t)=>gn[(n===1?0:6)+t],Qe=(n,t,e)=>Math.hypot(n.x-t,n.z-e),vh=n=>hn(n,Sn()&&!ue?Uo[n]:zi()?2:5);function i0(){for(let n of gn){nv(n);let t=zi(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<Oo(),Sn()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function s0(n,t){for(let e of fn(n)){let i=e.hx*n;e.n===1?De(e,"read",t*.19,1.27):Sn()&&e.n===3?De(e,"deep",t*.21,7.45):De(e,"base",i*.91+t*.095,(Sn()?4.72:5.77)+.27*Math.sign(i*t))}}function Nv(n,t,e,i){let s=n*i,r=Math.sign(s||1);if(Sn()&&t.n===3){De(e,"cover",r*1.23,1.86);for(let a of fn(n))a!==t&&a!==e&&De(a,"deep",a.n===0||a.n===1&&e.n===2?-2.28:2.36,a.n===0||a.n===1&&e.n===2?5.15:6.57);return}De(e,"cover",s*.78-.51*r,2.83);let o=fn(n).find(a=>a!==e&&a!==t);De(o,"deep",-.9*r+.22*s,5.34);for(let a of fn(n))a!==e&&a!==t&&a!==o&&De(a,"deep",s*.38,7.38)}function Fv(n){let t=fn(n).filter(e=>e!==Xt).sort((e,i)=>e.x-i.x);if(Sn()){t.forEach((e,i)=>gr(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*Ze,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)gr(t[e],"base",(e?2.02:-2.02)+.108*Ze,5.84-.32*Math.sign((e?1:-1)*Ze))}function Lp(n,t,e,i=!1,s=null){return fn(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>Qe(r,t,e)-Qe(o,t,e))[0]}function Ov(n=1){if(n<0)return{x:+!!nn.ArrowRight-!!nn.ArrowLeft,z:+!!nn.ArrowDown-!!nn.ArrowUp};let t=Po.x+ +!!(nn.KeyD||!Qt&&nn.ArrowRight)-+!!(nn.KeyA||!Qt&&nn.ArrowLeft),e=Po.z+ +!!(nn.KeyS||!Qt&&nn.ArrowDown)-+!!(nn.KeyW||!Qt&&nn.ArrowUp);return{x:K(t,-1,1),z:K(e,-1,1)}}function Vs(n=1){if(Te&&zs)return Ht.axes[n===1?0:1];let t=Ov(Te?1:n);return ye?t:{x:t.z,z:-t.x}}function xn(n,t=.65){D("flash").textContent=n,$a=t}function Jn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&I==="throw"?.58:.86}function wr(){Ln=null,Te&&Pr++,Ph=!1,pe=null,Ne=0,ol=0,Qa=null,ko(),ee=null,Fo=-1,i0(),be=wt=null,xr="",Ye=null,ji=0,Se=Xt=null,ht=Ke,V=vh(Ke),$e=Ke===1?V:hn(1,zi()?1:4);for(let n of gn)n.role="base",n.contact=null,n.readiness=0,n.faceAt=void 0,n.gaitX=n.gaitZ=0,n.prepare=n.s!==Ke&&n.n===1?1:0,n.opening=n.covering=0,n.alert=n.s===Ke?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.brake=n.turnSpeed=n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Jn(n,"",2);V.z=V.tz=Ke*9.42,V.x=V.tx=-2.36,Jn(V,"hold"),I="serve",gt=ge=1.35,Y=Tt=null,Bi=0,bn=1,Qn=0,No=0,D("s1").textContent=Ke===1?"\u25CF":"",D("s2").textContent=Ke===-1?"\u25CF":""}function cf(){if(Yn()){Ke=-1,wr();let e=vh(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Jn(e,"",2);let i=hn(-1,1);i.x=-.54,i.z=-1.54,V=i;for(let s of[0,2])hn(-1,s).z=-3.64;he.position.set(-.54,2.11,-1.3),hf(-1,i,1,Oi%2?.92:-.92,!1),Oi++;return}wr(),Ke=ht=1;let n=hn(1,1);n.x=.54,n.z=1.54,V=n;let t=vh(1);t.x=t.hx,t.z=t.hz,Jn(t,"",2);for(let e of[0,2])hn(1,e).z=3.64;if(he.position.set(.54,2.11,1.3),hf(1,n,1,ut?.92:vf*.92,Lo&&!ut),Oi++,!Y.quick){Y.d=ge=gt=me(n,1)?1.68:1.44,Y.gravity=me(n,1)?.67:.7;for(let e of[Xt,be])e&&(e.contact.at=xe+ge+(e===Xt?.085:.126))}}function $i(n,t){Sn()&&!ue&&n!==Ke&&(Uo[n]=(Uo[n]+1)%4);for(let e of gn)e.tx=e.x,e.tz=e.z;Ln=null,_s("point"),Oe[n===1?0:1]++,D("a").textContent=Oe[0],D("b").textContent=Oe[1],I="point",Ke=n,pi=1.85,Tt=null,Y=null,xn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,pi),Tr=.18}function Pn(n,t,e,i){Ln=null,pe=null,Ph=!1,Te&&Pr++,Y={from:he.position.clone(),to:oe(n,t,e),d:i,t:0,gravity:I==="dig"&&No>.4&&i<1.1?.76:1},ge=gt=i,Tt=null}function Ch(){for(let n of gn)n.role="base",n.tx=n.hx,n.tz=n.hz}function r0(n,t,e,i,s,r="serve"){let o=Xt,a=be,l=r==="tip",c=V,h=te(n),u=ki[n],m=l&&u.soft>0||r==="spike"&&Math.abs(u.x-t)<.8&&u.hard>0,f=r==="serve"?.09:l?.498:.163;h||(f+=.045*(1-cn)-(m?.115:0)),h&&(f*=.39);let g=!h&&!ut&&r==="serve",x=K((s-.53)*1.85+(1.2-i)*.78,0,1.28);g&&(f+=.115+.145*x);let d=fn(n).map(E=>{let b=(E===o||E===a)&&E.jump>.05?l?.685:.49:0,v=Qe(E,t,e+n*.821),P=Math.max(f,b);return{p:E,travel:v,latency:P,cost:v+P*5.7}}).sort((E,L)=>E.cost-L.cost),p=r==="spike"&&ee?.side===n&&ee.choice&&te(n)?Math.abs(ee.openX-t)<1.72?ee.coverer:Math.abs(t)<1.25?ee.deep:null:null,_=p&&d.find(E=>E.p===p&&!E.p.run&&E.p.jump<.05&&E.travel<Math.min((i-E.latency)*6.1+.73,1.48+.32*Ue(E.p,2)+.23*Number(me(E.p,16))-.53*at(.82,1,s))),T=_||d.find(E=>!E.p.run&&E.p.jump<.05)||d[0];I="dig",ht=n,Se=Xt=be=null,Ch();for(let E of gn)E.delay=0;V=T.p,V.dive=0,V.delay=T.latency,V.tx=t,V.tz=e+.827*n,$e=n===1?V:hn(1,1),No=s;let M=Math.max(0,i-T.latency-.073),A=M*(5.32+cn*.38)+.61,w=T.travel-A;if(w-=.31*Ue(V,2)+.26*Ue(V,5),r==="spike"&&me(V,16)&&(w-=.6),r==="spike"&&!h&&!ut){let E=K((i-.33)*4,0,1),L=K((s-.63)*3.4,0,1),b=K(.43+.24*cn+.26*Ue(V,2)+(m?.36:0)+(me(V,16)?.22:0),.29,1.5),v=Math.abs(t)>.64&&Math.abs(t)<1.22,P=b+E*.53+.46*(1-L)-(v&&!m?.22*L:0);w=Math.max(w,T.travel-P+.29*L+.64*at(4,12,Bi)*L)}if(!h&&w>-.08&&(V.dive=.85,V.tz+=.128*n),r!=="serve"&&(u.soft=l?Math.min(3,u.soft+1):0,u.hard=l?0:Math.abs(u.x-t)<.8?u.hard+1:1,u.x=t),e0(n,V,t,e,r),Pn(t,.84,e,i),Ah(V,"dig",i,Y.to),Y.help=!!_,Y.kind=r,Y.pressure=w,Y.prepared=m,Y.attacker=c,g){let E=K((T.travel-.55)/Math.max(.45,i-T.latency),0,3.6);Y.load=x*(.46+.2*E-.215*Ue(V,2)-.05*(cn-1))}if(r==="tip"){let E=Math.abs(Y.from.z)/(Math.abs(Y.from.z)+Math.abs(e));Y.gravity=Math.max(1.18,(3.29-yt(Y.from.y,.84,E))/(4.905*i*i*E*(1-E)))}}function Bv(n,t,e){Ne=0,I="set",bn=e,V=fn(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||t0(n,t),Ch();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));!te(n)&&!ut&&e<.5&&(i+=K(t.x,-3,3)*(.5-e),s+=n*3.8*(.5-e)),V.tx=i,V.tz=s+.223*n,$e=n===1?V:hn(1,1),Ev(n,t,V,i,s),t.contact&&(t.contact.push=K((i-t.x)*t.s/3,-1,1)),Pn(i,2.1,s,1.22+.12*e),Ah(V,"set",ge,Y.to)}function hf(n,t,e,i,s,r=!1){r=r&&Sn()&&t.n!==3,Ch(),bn=(bn+e)/2,me(t,8)&&Math.abs(i)>.24&&(bn=Math.max(bn,.995),Cn(t)),I="hit";let o=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===o&&(o=t.n===1?t.x>1?0:2:1),r&&(o=3),V=hn(n,o),V.tip=!1;let a=r?.48*n:V.hx+.17*n,l=n*(r?2.58+.28*(1-bn):1.04+.8*(1-bn));V.tx=a-.21*n,V.tz=l+.35*n,Ze=a*.91,t.contact&&(t.contact.push=K((a-t.x)*t.s/2.51,-1,1)),wv(n,V,t,a,s),Xt=zi()?hn(-n,1):Lp(-n,Ze,-n*.5,!0),$e=n===1?V:Xt,Se=null;let c=ki[-n],h=c.soft>=1;Xt.tx=Ze,Xt.tz=-n*.625,!te(-n)&&c.hard>0&&(Xt.tx=K(Ze+(c.x-Ze)*.155,-4.1,4.1)),be=!zi()&&!s&&!h?Lp(-n,Ze,-n*.53,!0,Xt):null,be&&(be.tx=Xt.tx-Math.sign(Ze||1)*.9,be.tz=-n*.65);for(let f of fn(-n))f===Xt||f===be||(f.n<3?(f.tz=-n*(h?2.2:3.79),f.tx=f.hx*.82+Ze*.17):(f.tz=-n*(h?5.1:6.63+Math.cos(f.n*2.1)*.55),f.tx=f.hx*.99+.11*Ze));zi()&&Fv(-n),In=0,wt=null,Ni=!te(n)&&Math.random()<(c.soft?.11:.28);let u=s?zn(V)?1.12:.94:zn(V)?1.42:1.215;if(!r&&zn(V)&&Zn===1&&tn===0){let f=Qe(V,a-Do*n,l+dh*n);u=Math.max(u,Math.min(s?1.25:1.56,.72+f/6.14))}if(ut||(u+=.066*Ue(t,3)),!s&&me(t,1)&&(u+=.33,Cn(t)),s&&me(t,3)&&(u-=.19,Cn(t)),r){let f=Qe(V,a-Do*n,l+dh*n);u=Math.max(s?1.21:1.51,f/5.18+.49)}Yn()&&(u=1.68);let m=ut?3.08:3.08+(V.height-1.057)*1.5+.062*Ue(V,0);Pn(a,m,l,u),Y.gravity=.92*Math.pow((!s&&me(t,1)?1.39:1.215)/u,2)*(s?.64:1);for(let f of[Xt,be])f&&(f.role="block",Ah(f,"block",ge+(f===Xt?.085:.126),oe(f.tx,2.94,0)));Y.quick=s,Y.back=r,Vv(n)}function zn(n){return!ut&&te(n.s)&&Zn!==2}function yh(n){return n===Xt?{x:Ze,z:n.s*.63}:I==="hit"?{x:Y.to.x-.207*n.s,z:Y.to.z+dh*n.s}:{x:n.tx,z:n.tz}}function zv(n,t){if(!t&&n===Xt&&I==="hit"&&ee?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Vs(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=yh(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),h=I==="hit"&&n===V,u=h?.42:n===Xt?.27:I==="set"?.09:.035,m=a*e+l*i>0;if(Zn===1&&c<=(h&&tn===2?.73:.62)&&gt<u+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(Zn===1&&I==="dig"&&m&&c<1.45&&s>.145){let x=(a*e+l*i)/(c*s),d=at(.35,.86,x)*(1-at(.5,1.45,c))*.68;e=yt(e,a*s/c,d),i=yt(i,l*s/c,d)}if(I==="dig"&&Tt&&gt<.235){let x=Tt.soft?me(n,18)?2.55:1.91:.81;if(c<x&&(Tt.soft||Zn===1&&m)){let d=Math.min(1,1.85/Math.max(.01,c));return[a*d,l*d]}}if(I==="set"&&gt<.34&&c<.47)return[0,0];if(Zn===1&&c<.125&&m)return[0,0];let g=m&&Zn===1?K((c-.12)*(I==="dig"?1.28:1.8),.04,1):1;return[e*r*g,i*r*g]}function kv(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){Y?.back&&I==="hit"&&n===V&&n.z*s<3.14&&(t.footFault=!0);let c=K(n.vx*.112,-.2,.2),h=K(n.vz*.115,-.28,.28),u=t.lane-n.x-c,m=t.depth*s-n.z-h,f=Math.hypot(u,m);if(Zn===1&&f<(tn===2?.83:.78)){let g=Math.min(.58/Math.max(.01,f),1);c+=u*g,h+=m*g}t.plant={x:n.x,z:n.z,vx:c,vz:h,yaw:n.yaw},t.depth=(n.z+h)*s}let r=t.plant,o=K((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=K(r.x+r.vx*o*2,-4.78,4.78),n.z=s*K(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-at(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*Ue(n,0)),e>=.422&&e-i<.422&&_s("shoe"),!0}function Er(n,t){let e=Math.sign(Y.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:te(t)?-.98*e:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function Sf(n,t){if(!ee||ee.side!==t||Se||n<1||n>2||gt<.09)return;let e=Er(n,ht),i=Er(3-n,ht),s=Math.abs(Y.to.z)/(Math.abs(Y.to.z)+Math.abs(e.z));if(Xt.tx=Ze=yt(Y.to.x,e.x,s),!te(t)&&!ut){let u=ki[t],f=(u.hard>0&&Math.abs(u.x-e.x)<1.45?.04:.144)*K(1.04-.135*cn-.15*Ue(Xt,4),.5,1.32);Xt.tx=Ze+=f*Math.sin(2.71*Bi+.73*Y.to.x+1.43*(Oe[0]+Oe[1])+n)}Xt.contact&&(Xt.contact.spot.x=Ze),be&&(be.tx=Ze-Math.sign(Ze||1)*.91,be.contact&&(be.contact.spot.x=be.tx));let r=fn(t).filter(u=>u!==Xt&&u!==be),o=(u,m)=>r.sort((f,g)=>Qe(f,u,m*t)-Qe(g,u,m*t)).shift(),a=o(i.x,Math.abs(i.z)),l=ki[t],c=te(t)||l.hard&&Math.abs(l.x-i.x)<1;gr(a,"seam",i.x*(c?.84:.61),c?Math.abs(i.z)-.13:6.15);let h=null;r.length>1&&(h=o(0,7.55),gr(h,"deep",-.14*i.x,7.48)),r.length&&gr(o(Y.to.x,3.25),"short",Y.to.x*.67,3.16),r.length&&gr(r.shift(),"base",-i.x*.79,5.77),Object.assign(ee,{choice:n,coverer:a,deep:h,openX:i.x})}function Vv(n){if(ut)return;let t=Yn()&&xh<2?xh+1:Math.random()<.5?1:2;if(ee={side:-n,choice:0,attack:!Yn()&&!te(n)&&Math.random()<.2?3:t},Yn()&&(Ni=!1),!te(n)&&!ut&&!ue){let e=Ya[-n],i=e&&Math.random()<.69?3-e:t,r=fn(-n).filter(o=>o!==Xt&&o!==be).some(o=>Math.abs(o.z)<3.6);Ni=Math.random()<(ki[-n].soft?.055:r?.09:.24),ee.attack=Math.random()<.17?3:i,ee.cut=!Ni&&Math.random()<.42,ee.drive=!Ni&&bn>.59&&Math.random()<.15+cn*.265}if(!te(-n)&&!ue&&zi()){let e=ki[-n];Sf(e.hard>0&&Math.random()<.7?e.x*Y.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function Ar(n,t=ht){if(Te&&!zs){if(!Ht||Ht.finished||I!=="hit")return;if(t=At,ht!==At){n<=2&&!Se&&(Ht.wall=n);return}}if(!ut&&!Fe&&!Pe&&I==="hit"&&te(t)&&ht===-t)return Sf(n,t);!ut&&!Fe&&!Pe&&I==="hit"&&te(t)&&ht===t&&!Tt&&(In=n,wt=Er(n,t))}function Hv(n,t,e){if(ut||!zn(n)||tn!==0||I!=="hit"||n!==V||e>=-.425)return;let i=Vs(n.s),s=t.lane-n.x,r=(t.depth+_r)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){if(Y.back&&n.z*n.s<3.14)return;let a=Math.max(.01,-.4-e);if(o>a*6.14+(Zn===1?.23:.06))return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(_r,n.z*n.s-t.depth),jp(n,t)}}function Gv(n,t){let e=ue&&!ks()&&!Qt&&!ut&&!Yn(),i=!ut&&I==="hit"&&ht!==At&&!Qt;if(D("lessons").hidden=!Yn(),D("wallLane").hidden=Vi()||!i,Yn()&&I==="hit"&&$("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+Oi+"\u7403\u76EE"),ut&&(D("skillRead").hidden=!0),Yn()&&(Gs("lessons",xh),I==="feed"&&($("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("sub",un()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),I==="point"&&($("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+Rn[ee?.attack||0]),$("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=ee?.choice||0;Gs("wallLane",o-1);let a=o?$n(ee.coverer).name.split(" ")[0]+"\u304C"+Rn[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";$("title",Se?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(Rn[o]||"\u6B63\u9762"):gt<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?Rn[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),$("sub",o&&!Se&&gt<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),un()||(D("sweet").style.right=6/ge+"%",D("sweet").style.width=19/ge+"%")}if(I==="dig"&&Y.help&&!Qt&&ht===At&&($("title",$n(V).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),$("sub",Yn()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),D("variants").hidden=!e,D("aimLane").hidden=Vi()||!t||ut||!!Tt,D("playerName").hidden=ut,ut)return;let s=$e,r=$n(s);if($("playerName",r.name+"\u3000/\u3000"+Ro[r.id][0]),D("playerName").title!==Ro[r.id][1]&&(D("playerName").title=Ro[r.id][1]),D("skillRead").hidden=xe>=Fo,xe<Fo&&$("skillRead",_h),e&&Array.from(D("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?Lo:a===tn)),t){let o=V.run?.automatic;if(D("aimLane").hidden||Gs("aimLane",wt?In-1:-1),Tt)$("title",(Tt.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(Rn[In]||"\u5165\u529B\u6E08\u307F")),$("sub",Tt.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=zn(V)&&!o&&gt>.404&&Qe(V,Y.to.x-Do*ht,Y.to.z+dh*ht)>.55;Y.back&&gt>.44?$("title","\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF\u3000/\u30003m\u7DDA\u306E\u5F8C\u308D\u304B\u3089"):a?$("title",tn===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):gt>.45?$("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(In?"\u3000/\u3000"+Rn[In]:"")):$("title",gt>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),wt&&Cr(wt.x,wt.z)>.001?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Cr(wt.x,wt.z)*100)+" cm"):wt&&Math.abs(wt.z)<3.54&&$("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),$("sub",a?ye?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":wt?(Rn[In]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}D("sweet").style.right=100*Dn.close/ge+"%",D("sweet").style.width=100*(Dn.open-Dn.close)/ge+"%",D("good").style.width=Math.min(100,58/ge)+"%"}}function Mr(n=!1,t=ht){if(wt&&(I==="hit"||Te||t===1&&!Qt))return{x:wt.x,z:n?-t*K(Math.abs(wt.z),1.25,4.55):wt.z};if(I==="hit"&&!zs&&Vi()&&t===At&&!wt)return{x:0,z:-t*(n?2.36:6.43)};let e=I!=="hit"||!zn(V)||gt<=.409;if(I==="hit"&&V.run?.guided&&gt<.413&&Math.abs(Vs(t).x)<.16&&Vs(t).z*t<-.4&&!n)return Er(2,t);let{x:i,z:s}=e?Vs(t):{x:0,z:0};if(I==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(V.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?V.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function Wv(){let n=I==="dig"&&Y.kind!=="cover"&&!Y.help;if(ut||!Y||!["dig","set","hit"].includes(I)||I==="dig"&&!n)return;let t=Mf,e=K(innerWidth/1100,.7,1.35),i=Qt?[V,...I==="hit"?[Xt]:[]]:[ht===At?V:I==="hit"?Xt:null];for(let s of i){if(!s||!zn(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=yh(s),o=Qe(s,r.x,r.z),[a,l]=ui(oe(s.x,.045,s.z)),[c,h]=ui(oe(r.x,.045,r.z)),u=Math.hypot(c-a,h-l);t.save(),u>35*e&&(t.translate(a,l),t.rotate(Math.atan2(h-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(u,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(u*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,h),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,je*2),t.fill(),t.stroke(),t.restore()}}function o0(){I="throw";let n=V;Jn(n,"hit",-.51),Pn(n.x+.21*ht,2.85,n.z-.28*ht,.51)}var rh=2.43,Ki=.14,Cr=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function Xv(n,t,e,i){let s=K((.739-i)/.739,0,1),r=K((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*Ue(V,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=K(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,h=e?9.4:6.16-s*1.57+r*.12+.32*Ue(V,1);return a0(n,a,c,h,"serve",e?.48:bn)}function a0(n,t,e,i,s,r){let o=he.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=yt(o.x,t,l),u=((p,_)=>yt(a,Ki,p)+_*p*(1-p))(l,i),m=u<rh+.036,f=Math.abs(c)>4.5,g=!m&&u<rh+Ki;if(g&&!f){let p=K((rh+Ki-u)/.104,0,1);e*=1-.29*p;let _=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(rh+Ki+.008-yt(a,Ki,_))/(_*(1-_))}let x=i+Ki-a,d=K((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:u,arc:i,kind:s,power:r,netFault:m,antenna:f,clipTape:g,f:l,u:d,margin:Cr(t,e),s:n}}function qv(n,t,e,i,s,r){let o=K((s-.071)/.323,0,1),a=K((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),h=-n*K(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),u=1.04+.24*(1-r)-.6*o;if(Y?.back&&!e){let m=Math.abs(he.position.z)/(Math.abs(he.position.z)+Math.abs(h));Math.abs(h)>3.35&&(u=Math.max(u,(2.73-yt(he.position.y,Ki,m))/(m*(1-m))-.94*o))}if(e){let m=Math.abs(he.position.z)/(Math.abs(he.position.z)+Math.abs(h));u=Math.max(3.9,(2.98-yt(he.position.y,Ki,m))/(m*(1-m)))-o*1.51}return a0(n,c,h,u,e?"tip":"spike",r)}function uf(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:h,netFault:u,margin:m,clipTape:f,kind:g,power:x}=n,d=he.position;if(u||h||m>1e-5){ht=e,h||u?(I="net",Pn(o,c,0,Math.max(.075,t*a/l)),Y.gravity=r*a*a/(4.905*ge*ge),Y.path=n):(I="out",Pn(i,Ki,s,t/l),Y.gravity=r/(4.905*ge*ge),Y.path=n,te(-e)&&xn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(ks()&&g==="serve"){I="serveTest",ht=e,Pn(i,Ki,s,t/l),Y.gravity=r/(4.905*ge*ge),Y.path=n,f&&(Y.tapeAt=a*ge);return}let p=yt(d.x,i,l),_=yt(d.z,s,l);r0(-e,p,_,t+(f?.14:0),x,g),Y.gravity=r*l*l/(4.905*ge*ge),Y.path=n,f&&(Y.tapeAt=Math.abs(Y.from.z/(Y.from.z-_))*ge)}function Dp(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function Yv(){let n=ht,t=te(n),e=t?Ja:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?Ja.meter:.57+.405*Math.random();t||(bn=.64+.22*Math.random());let s=t?mh:me(V,12),r=me(V,9)&&!s&&i>=.79&&i<=.9,o=me(V,12)&&s,a=(t&&!s?1.36-.2*bn:1.46)*(1-.1*Ue(V,1));(r||o)&&Cn(V),uf(Xv(n,e,s,i),a*(r?.74:1)),Tr=.09,o&&(I==="dig"||I==="serveTest")&&(Y.bend=-Math.sign(Y.to.x||n)*.92,Y.start=Math.abs(Y.from.z/(Y.from.z-Y.to.z)),I==="dig"&&!te(ht)&&(Y.load=K(.79-.19*Ue(V,2)-.09*(cn-1)+.045*Qe(V,V.tx,V.tz),.46,1.14)))}function Pa(n,t,e,i,s=0){ms(e?"pass":"smash",n),Bi++;let r=!te(n),o=K(t*.68+bn*.32+.087*Ue(V,0),0,1);if(me(V,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.28,Cn(V)),e&&me(V,14)&&(i={...i,z:-n*Math.min(1.42,Math.abs(i.z))},Cn(V)),!r&&!e&&!ut&&t>.79&&Math.abs(i.x)>3){let U=i.x*he.position.x>0,F=Er(U?1:2,n);if(Math.hypot(i.x-F.x,i.z-F.z)<.02){let W=at(.79,1,t);i={x:i.x+Math.sign(i.x)*(.08+.29*W),z:i.z+n*(U?-.52:.81)*W}}}let a=qv(n,t,e,i,s,o),{x:l,z:c,bx:h}=a,u=e?.77+(1-o)*.26+Math.abs(c)*.016:te(-n)?1.033-.186*o+(Qt?0:(1-cn)*.13):.91-.432*o;e||(u*=1-.125*Ue(V,0),!r&&!ut&&(u*=1-.11*at(.75,.99,o)));let m=Math.abs(l)<1.2?3:l*he.position.x>=0?1:2;if(e||((me(V,0)&&m===2||me(V,17)&&m===1)&&(u*=.745,Cn(V)),me(V,6)&&Y.quick&&(u*=.7,Cn(V))),r&&!ue&&!ut&&!e){let U=ee?.drive||Y.quick;u=Math.max(cn===0?.61:cn===1?.49:.45,u*(U?ee?.cut?.61:.65:ee?.cut?.78:.93))}if(Y.back&&!e&&(u+=.074),(Qt||Te)&&(u+=.069),a.netFault||a.antenna){uf(a,u);return}r&&!ue&&!ut&&(Ya[-n]=ee?.choice||0);let f=Xt,g=Math.abs(Xt.x-h);be&&Math.abs(be.x-h)<g&&(f=be,g=Math.abs(be.x-h));let x=te(-n),d=x?Se?.q||0:K(.73+cn*.105+.07*Math.sin(Bi),0,1),p=f.jump;x&&Se&&f.contact&&(p=Math.max(p,.801*at(.02,.25,xe-f.contact.command+.122)));let _=x?(Se?.soft?.96:.69)*d:(.37+cn*.07)*d;_*=1+.19*Ue(f,4),p*=K((1.32-Math.abs(f.z))/.56,0,1);let T=ee?.choice||0,M=T&&m!==3&&m!==T;!e&&me(f,15)&&x&&Se&&gt<=.01&&xe-f.contact.command<.115&&(p=Math.max(p,Math.abs(f.z)<.91?.82:0),_*=1.58,d=Math.max(d,.9),Cn(f));let A=T===m&&(m===1&&me(f,7)||m===2&&me(f,13));if(!e&&A&&(_=_*1.58+.245*d,d&&Cn(f)),!e&&me(V,2)&&o>.84&&(_*=.42,Cn(V)),x&&Se&&!ut){let U=xe-f.contact.command;!me(f,15)&&U<.058&&(p*=at(.006,.058,U)),U>.29&&(p*=1-at(.29,A?.61:.47,U)),A&&U>.04&&U<.34&&(p*=1.18)}if(M&&(_=0),!e&&!ut&&!r&&o>.8){let U=at(.8,.98,o),F=T===m&&m!==3;_*=1-U*(F?.21:.51),!x&&F&&!A&&(p*=1-U*.23)}!e&&x&&T===m&&!A&&o>.8&&(_*=1-.32*at(.8,1,o)*(1-.62*at(.83,.99,d)));let w=at(4,12,Bi);!e&&o>.72&&w>0&&!A&&(_*=1-.19*w,u*=1-.16*w*at(.72,.96,o));let E=p>.48&&g<_&&d>.27&&(o<.8||g<_*(x?.41:.34)),L=!e&&p>.5&&d>.25&&o>.83&&g>_*.47&&g<_*.83;!r&&!e&&t>.94&&o>.8&&Math.abs(l)>3.22&&a.margin<=0&&p>.54&&d>.34&&_>.06&&g>=_*.43&&g<=_*.98&&(h-f.x)*l>0&&(L=!0,E=!1),!e&&me(f,10)&&p>.42&&d>.3&&_>0&&g<_+.33&&(!E||L)&&(E=!1,u*=1.65,L=!1,Cn(f));let v=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":Rn[m],P=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||xn(P+"\u3000"+v,.53),!e&&!E&&o>.82&&Ye&&!ut&&(Ye.clean=!0,!r&&t>.94&&(_s("clean"),!Te&&!Qt&&(ji=.021))),L&&Math.abs(l)>2.94){ki[-n].soft=0,I="wipe",ht=n,f.contact&&f.contact.spot.set(h,2.98,0),Pn(h,2.98,0,.11),Y.wipeSide=Math.sign(l)||1;return}if(!e&&E){Cv(n,h,c,o,g,_,f);return}uf(a,u),Tr=e?.055:.15}function Zv(){let n=ht,t=V,e=te(n),i=he.position,s=Qe(t,i.x,i.z);if(I==="serveTest"){let f=Y.path,g=Math.max(0,Math.round(-f.margin*100));$i(n,(f.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(I==="wipe"){ms("block",-n),I="wipeout",Pn(4.75*(Y.wipeSide||Math.sign(i.x||1)),.15,-n*2.68,.48);return}if(I==="wipeout"){$i(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(I==="out"){$i(-n,Dp(Y.path));return}if(I==="throw"){ms("smash",n),Yv();return}if(I==="net"){let f=Y.path;ms("block",-n),I="netDrop",Pn(i.x*.98,.14,n*.57,.36),Y.gravity=.47,Y.path=f;return}if(I==="netDrop"){$i(-n,Dp(Y.path));return}if(I==="rebound"){ms("block",-n),Rv(Y.blockReturn);return}if(I==="shank"){$i(-n,"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9");return}if(I==="drop"){$i(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(I==="fall"){xr==="\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A"&&!ut&&(_s("floor"),Ye={pos:i.clone(),t:xe,c:"#ffe479",big:!1,ground:!0}),$i(-n,xr||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(I==="hit"&&!e&&s<=1.1){let f=Ni;if(!ut&&!ue&&ee?.attack){let g=Er(ee.attack,n);if(f){let T=Math.sign(g.x||-n);Pa(n,.58+.28*Math.random(),!0,{x:T*(1.45+Math.random()*1.45),z:-n*(1.49+Math.random()*1.16)});return}let x=ee.cut,p=Math.sign(g.x||-n)*(ee.attack===3?.68+Math.random()*.59:ee.drive?4.14+Math.random()*.29:x?3.68+Math.random()*.52:2.88+Math.random()*1.19),_=x?3.8+Math.random()*1.21:ee.drive?8.86:7.49+Math.random()*1.31;Pa(n,.575+cn*.105+Math.random()*.31,!1,{x:p,z:-n*_});return}if(!f&&ee?.attack){let g=Er(ee.attack,-1);Yn()||(g.x=K(g.x+Math.random()*1.78-.89,-4.45,4.45),g.z=K(g.z+Math.random()*3.38-1.87,3.85,8.95)),Pa(-1,.54+cn*.105+Math.random()*.32,!1,g);return}Pa(-1,.51+cn*.1+Math.random()*.29,f,{x:K(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:f?2.7:5+Math.random()*3.44});return}let r=I==="dig"&&(Y.kind==="cover"||Y.help),o=r?{q:K(.745-.21*Y.pressure,.48,.91),soft:!1}:e?Tt:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=I==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=I==="dig"&&!e&&Y.kind!=="serve"&&Y.pressure>.28,h=zn(t)&&!r,u=h?I==="hit"?Qe(t,i.x-Do*n,i.z+n*fh):Qe(t,t.tx,t.tz):0;if(h&&(s=u,l=I==="dig"?o?.soft?1.28:.79:I==="hit"?tn===2?1.12:.95:.86),I==="dig"&&(l+=.168*Ue(t,2),a=K(a+.075*Ue(t,2),.08,1)),I==="set"&&(l+=.116*Ue(t,3),a=K(a+.079*Ue(t,3),.08,1)),o&&I==="dig"&&Y.kind==="spike"&&me(t,16)&&(l+=.34,a=Math.max(.96,a),s<=l&&Cn(t)),o&&I==="dig"&&(o.soft||t.dive)&&me(t,18)&&(l+=.72,s<=l&&Cn(t)),o&&I==="set"&&me(t,11)&&(l+=.76,s>.72&&s<=l&&Cn(t)),I==="dig"){let f=(t.dive||o?.soft?.67:.51)+.055*Ue(t,2);Qe(t,t.tx,t.tz)>f&&(s=l+1)}if(I==="hit"&&Qe(t,i.x-Do*n,i.z+fh*n)>.32&&(s=l+1),I==="hit"&&Y.back&&t.run?.footFault&&o&&s<=l){$i(-n,"\u8E0F\u307F\u8D8A\u3057");return}let m=!o||s>l||c;if(xr=I==="dig"?Y.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":Y.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":I==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!m&&Yn()&&I==="dig"){ms("pass",n),$i(1,r?$n(V).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!m&&ue&&I==="dig"&&!r){ms("pass",n),$i(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!m&&I==="dig"&&!e){let f=Y.load||0,g=K(f-.425,0,.574)+.41*K(Y.pressure+.5,0,1);if(f&&(a+=.24*(a-.825-.075*Ue(t,2))),a=K(a-g,.04,1),f&&a<.2){ms("pass",n),Jn(t,"dig"),I="shank",Pn(Math.sign(i.x||n)*5.18,.14,n*K(Math.abs(i.z)+2.35,3,9.75),.53);return}o.q=a}if(r&&!Y.help&&(xr="\u30D6\u30ED\u30C3\u30AF\uFF01"),m){if(e&&!r&&xn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),I==="dig"&&Y.path){let{x,z:d,arc:p,u:_}=Y.path,T=ge*(1-_)/_;I="fall",Pn(x,.14,d,T),Y.gravity=p*(1-_)**2/(4.905*T*T);return}let f=K((i.z-Y.from.z)/ge,-3,3),g=I==="dig"?.16:.54;I="fall",Pn(i.x,.14,i.z+f*g,g);return}if(r&&!m&&xn("\u30AB\u30D0\u30FC\u6210\u529F",.44),e&&!r&&(a=K(a-Math.max(0,s-(h?.27:I==="dig"?.85:.77))*.52,0,1),xn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),I==="dig"&&me(t,16)&&Y.kind==="spike"&&(a=Math.max(.96,a)),I!=="hit"&&ms("pass",n),Jn(t,I),I==="dig")Bv(n,t,o.soft?a*.73:a);else if(I==="set"){let f=!e&&!ut&&!ue,g=o.back||f&&Sn()&&bn>.53&&Math.random()<.22,x=o.soft||f&&bn>.45&&Math.random()<(me(t,3)||me(hn(n,o.x<-.24?2:o.x>.24?0:1),6)?.47:.22);hf(n,t,a,o.x,x,g)}else I==="hit"&&Pa(n,a,o.soft,o.aim,o.timing)}var ll={open:.33,close:.071,commit:.215,normal:"\u30EC\u30B7\u30FC\u30D6",soft:"\u30C0\u30A4\u30D6"},Dn={open:.34,close:.075,commit:.2,normal:"\u30B9\u30D1\u30A4\u30AF",soft:"\u30D5\u30A7\u30A4\u30F3\u30C8"},Vo={open:.3,close:.09,commit:.19,normal:"\u30C8\u30B9",soft:"\u901F\u653B"},qn={open:.27,close:.075,commit:.19,normal:"\u30D6\u30ED\u30C3\u30AF",soft:"\u30EF\u30A4\u30C9"},Up=new Map([Dn,Vo,qn,ll].map(n=>[n,{...n,open:n.open+.05,close:n.close+.05}]));function Bs(n){return Te&&Up.has(n)?Up.get(n):n}function bs(n){return I==="dig"&&ht===n&&!Y.help&&Y.kind!=="cover"?ll:I==="set"&&ht===n?Vo:I==="hit"?ht===n?Dn:qn:null}function l0(){if(ut)return 1;if(!Te&&!un())return I==="hit"&&te(ht)&&gt<.54?.71:1;if(I==="dig"&&te(ht)&&bs(ht))return yt(.68,1,at(.33,.54,gt));if(I==="hit"){let n=.35+.16*at(.095,.3,gt)+.49*at(.35,.65,gt);return yt(n,1,at(.12,0,gt)*.12)}return I==="set"&&(Te||ht===At)?yt(.66,1,at(.31,.53,gt)):1}var Ln=null;function Qi(){return Ln&&Ln.ball===Y&&Ln.phase===I&&Ln.side===At?Ln:null}function Rh(n,t=gt){let e=n===qn?Se:Tt,{open:i,close:s}=Bs(n);return!!e?.reserved&&t>=s&&t<=i}function Ih(n){return n===qn?!!Se:!!Tt}function Mh(n){if(Pe||ut||Fe||ii)return;let t=un()&&bs(At);if(t){if(Ih(t)&&!Rh(t)||Te&&(Ht?.action||Ht?.tick<60||!D("curtain").hidden))return;if(gt>Bs(t).open){Ln={soft:n,phase:I,ball:Y,side:At};return}Ln=null}Rr(n)}function ja(n){return n===Dn?Te?.087:.012:Te?.185:.097}function c0(){let n=Ir();if(n?.hot&&!n.done&&gt<=ja(n.win)&&ff(n),!Ln||Fe||ut||Pe)return;let t=bs(At),e=Qi();if(!e||!t||Ih(t)){Ln=null;return}gt>(n&&!n.done&&t===Dn?ja(n.win):t.commit)||(Ln=null,n&&(n.done=!0),Rr(e.soft,At,!0))}function Jv(n){let t=Ih(n),e=Qi(),{close:i,open:s}=Bs(n),r=gt<=s&&gt>=i&&(!t||Rh(n));if(D("sweet").style.right=100*i/ge+"%",D("sweet").style.width=100*(s-i)/ge+"%",D("action").classList.toggle("now",r),D("alt").classList.toggle("now",r),D("action").classList.toggle("booked",!!e&&!e.soft),D("alt").classList.toggle("booked",!!e?.soft),t&&r){$("title",((n===qn?Se:Tt).soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub","\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01");return}if(n===ll){let o=Qe(V,V.tx,V.tz),a=zn(V)&&o>.64?"\u5DE6\u624B\u3067\u5186\u3078\u3000\u3042\u3068 "+o.toFixed(1)+" m":"\u5C0F\u30DC\u30BF\u30F3\u3067\u30C0\u30A4\u30D6";if(t||e){let l=Tt||e;$("title",(l.soft?n.soft:n.normal)+(t?l.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":"\u3000\u5165\u529B OK":"\u3000\u4E88\u7D04\u4E2D")),$("sub",!t&&r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":a)}else $("title",r?"\u4ECA\u3060\uFF01\u3000\u30EC\u30B7\u30FC\u30D6":"\u30BF\u30C3\u30D7\u3067\u30EC\u30B7\u30FC\u30D6\u4E88\u7D04"),$("sub",a);return}if(t){let o=n===qn?Se:Tt;$("title",(o.soft?n.soft:n.normal)+(o.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":o.q>=.94?"\u3000\u30B8\u30E3\u30B9\u30C8\uFF01":"\u3000\u5165\u529B OK")),$("sub",n===qn?Rn[ee?.choice]||"\u6B63\u9762":n===Dn&&Rn[In]||"");return}if(e){$("title",(e.soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub",r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":"\u30B3\u30FC\u30B9\u5909\u66F4 OK\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7");return}r?($("title","\u4ECA\u3060\uFF01\u3000"+n.normal),$("sub",n===qn?Rn[ee?.choice]||"\u6B63\u9762":n===Dn?Rn[In]||"\u5C0F\u30DC\u30BF\u30F3\u3067\u30D5\u30A7\u30A4\u30F3\u30C8":"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B")):gt>s&&((n===qn?ee?.choice:n===Dn?wt:Ne)?$("sub","\u30BF\u30C3\u30D7\u3067\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u30B8\u30E3\u30B9\u30C8"):n===Vo?$("sub","\u30C8\u30B9\u5148\u3092\u9078\u3093\u3067\u4E88\u7D04"):n===qn?$("sub","\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u4E88\u7D04"):(V.run?.automatic||!zn(V))&&$("sub","\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u4E88\u7D04"))}function Rr(n,t=1,e=!1,i=gt){if(!zs&&!n&&I==="serve"&&ht===At&&un()&&!Pe&&!Fe&&!ut){if(!wt){ch("serveLane",2);return}if(n0())return}if(Te&&!zs)return fy(n,e,i);if(Pe&&!ut||Fe||I==="point"||!te(t)||I==="dig"&&(Y.kind==="cover"||Y.help))return;let s=bs(t),r=s&&!e&&!ut&&Rh(s,i);if(ht!==t){if(r&&s===qn){Se={soft:n,reserved:!1,q:1};for(let a of[Xt,be])a?.contact&&(a.contact.wide=n);return}if(I==="hit"&&!Se&&gt<=.63){Se={soft:n,reserved:e,q:e?.83:i>=Bs(qn).close&&i<=Bs(qn).open?1:K(1-Math.abs(i-.155)*1.45,0,1)},Jn(Xt,"block",-gt);for(let a of[Xt,be])a&&a.contact&&(a.contact.active=!0,a.contact.wide=n,a.contact.command=xe)}else I==="hit"&&gt>.63&&!Qt&&xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(Tt&&!r){s===Dn&&!e&&!Tt.reserved&&Tt.soft===n&&wt&&(zs||Vi())&&(Tt.aim=Mr(n,t));return}if(I==="serve"){Ja={...Mr(),meter:Qn},mh=n,bn=n?.53:K(1-Math.abs(Qn-.85)*1.23,.21,1),o0();return}if(!["dig","set","hit"].includes(I))return;if(gt>(I==="hit"?.58:.66)){xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let o=i-.163;if(I==="hit"&&!ut){let{open:a,close:l}=Bs(Dn);o=i>a?.044+(i-a)*.62:i<l?-.044-(l-i)*1.4:(i-(a+l)/2)*(.088/(a-l))}else if(!ut&&(I==="set"||I==="dig")){let{open:a,close:l}=Bs(I==="dig"?ll:Vo);o=(i-(a+l)/2)*(.088/(a-l))}else ut||(o*=.82);I==="hit"&&!n&&me(V,19)&&o<-.044&&(o*=.12,Cn(V)),Tt={soft:n,reserved:e,...Vs(t),aim:Mr(n,t),timing:o,q:e?.84:K(1-Math.max(0,Math.abs(o)-.044)*(o<0?4.85:2.68),0,1)},I==="set"&&Ne&&Ne<=(Sn()?3:2)&&(Tt.back=Sn()&&Ne===3,Tt.x=Tt.back?0:Ne===1?-1:1),I==="hit"&&(V.tip=n),V.dive=n&&I==="dig"?1:0,r||Jn(V,I,-gt)}function $v(n){if(!(I==="serve"||I==="point"||I==="feed"||!n))for(let t=0;t<gn.length;t++){let e=gn[t];if(e.r.visible)for(let i=t+1;i<gn.length;i++){let s=gn[i];if(!s.r.visible||e.s!==s.s)continue;let r=e.x-s.x,o=e.z-s.z,a=r*r+o*o;if(a>=.96*.96)continue;let l=g=>!g.run&&g!==V&&g!==Xt&&g!==be&&g.jump<.055,c=l(e),h=l(s);if(!c&&!h)if((s.run&&s.run.time>0||s.jump>.054)&&e.jump<.04&&!e.run)c=!0;else if((e.run&&e.run.time>0||e.jump>.054)&&s.jump<.04&&!s.run)h=!0;else continue;c&&h&&(e.n===1&&e.s!==ht&&zn(e)?c=!1:s.n===1&&s.s!==ht&&zn(s)&&(h=!1));let u=Math.sqrt(a);u<.001?(r=-1,o=0):(r/=u,o/=u);let m=Math.max(0,-(e.vx-s.vx)*r-(e.vz-s.vz)*o),f=Math.min(n*6.55,Math.max(0,.76-u)+m*n*at(.96,.69,u))/(c&&h?2:1);c&&(e.x=K(e.x+r*f,-4.75,4.75),e.z=e.s*K((e.z+o*f)*e.s,.585,9.54)),h&&(s.x=K(s.x-r*f,-4.75,4.75),s.z=s.s*K((s.z-o*f)*s.s,.585,9.54))}}}function Ho(n){xe+=n,$a-=n,Tr=Math.max(0,Tr-n),$a<=0&&D("flash").textContent&&(D("flash").textContent="");let t=he.position;for(let e of gn){if(!e.r.visible)continue;let i=I==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==ht)||I==="dig"&&e.role==="backup"?1:0,s=(I==="serve"||I==="throw")&&e.s!==ht,r=I==="dig"&&e.s===ht&&e!==V,o=I==="set"&&e.s===ht,a=Math.min(1,n*12);e.prepare+=a*((s&&e.n===1||r&&e.role==="setter"||o&&e===V?1:0)-e.prepare),e.opening+=a*((r&&e.role==="approach"||o&&(e.role==="approach"||e.role==="pipe")?1:s&&e.n===2?.43:0)-e.opening),e.covering+=a*((r&&(e.role==="backup"||e.role==="deep")||s&&e.n===3?1:0)-e.covering),e.alert+=n*8*((I!=="point"&&e.s!==ht?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness);let l=1-Math.exp(-n*21);if(e.gaitX=yt(e.gaitX||0,e.vx,l),e.gaitZ=yt(e.gaitZ||0,e.vz,l),I==="hit"&&V===e&&!e.run&&mv(e),e.run&&gv(e,n)){e.turnSpeed=e.brake=e.sway=0;continue}let c=e.s!==ht&&te(e.s)&&e===(Te?hn(e.s,1):e.s===1?$e:hn(-1,1))&&["serve","set","dig"].includes(I),h=zn(e)&&(e===V&&["dig","set","hit"].includes(I)&&Y.kind!=="cover"&&!Y.help||e===Xt&&I==="hit"),[u,m]=Av(e,e.tx-e.x,e.tz-e.z);if(!h&&e===V&&I==="dig"&&Y.bend&&(u+=Y.bend*.81*at(Y.start,.88,Y.t/ge)*(1-at(.87,.997,Y.t/ge))),h||c&&zn(e))[u,m]=zv(e,c);else if(te(e.s)&&e===Xt&&I==="hit"&&!ee?.choice){let F=Vs(e.s);u+=F.x*.52,m+=F.z*.33}if(!c&&!h&&e===V&&I==="dig"&&Tt?.soft&&(m+=.12*e.s),!c&&e!==V&&e!==Xt&&e!==be&&I!=="point"&&I!=="serve")for(let F of gn){if(!F.r.visible||e===F||F.s!==e.s)continue;let W=e.x-F.x,J=e.z-F.z,G=Math.hypot(W,J);if(G>.001&&G<2.09){let nt=-(u*W+m*J)/G;if(F===V&&G<1.58){let H=K((F.vx*W+F.vz*J)/G,0,6)*at(1.58,.8,G);u+=W/G*.31*H,m+=J/G*.31*H}if(nt>0){let H=(u*J-m*W)/G,st=(Math.abs(H)>.08?Math.sign(H):1)*at(1.9,.66,G)*Math.max(0,1-Math.abs(H)/1.19)*Math.min(2.6,nt+.35);u+=J/G*st,m-=W/G*st}if(G<1.17){let H=(1.17-G)*1.28/G;u+=W*H,m+=J*H}}}let f=Math.hypot(u,m),g=te(e.s)?6.8:5.32+cn*.38;e===V&&I==="dig"&&Tt?.soft&&(g=me(e,18)?9.22:8.2),g*=1+.126*Ue(e,5),e.run?.recovering&&(g*=at(.565,.74,e.run.time));let x=e.contact?xe-e.contact.at:5;if(e!==V&&e!==Xt&&e!==be&&!c&&(g*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&x>=0&&x<.46){let F=e.contact,W=F.kind==="block"?.418:F.kind==="set"?.201:e.dive?.206:.147;g*=at(W,W+.18,x)}let d=I==="dig"&&e===V&&me(e,5)&&Qe(e,e.tx,e.tz)>1.45&&f>.18;d&&(g=Math.min(9.25,g*1.41),Y.sprinted||(Cn(e),Y.sprinted=!0));let p=Math.min(g,f*(h?18:9.6));e.delay>0&&(e.delay-=n,p=0),e.contact?.kind==="block"&&(e.contact.active||!te(e.s))&&x>-.308&&x<.399&&(p*=.02);let _=p*u/(f||1),T=p*m/(f||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(_=e.vx*.93,T=e.vz*.95,e===V&&!e.run&&I==="hit"&&e.age<0&&(_=K(u*5,-1.3,1.3),T=K(m*6,-1.62,1.62)));let M=e.vx,A=e.vz,w=h?32:e.contact?.kind==="block"&&x>=-.375&&x<=.4?28:e.jump>.025?10:f<.42?20:13,E=(h?84:42)*n*(d?1.59:1);h&&e===V&&I==="dig"&&Tt?.soft&&gt<.235&&(E=n*108),e.vx+=K((_-e.vx)*w*n,-E,E),e.vz+=K((T-e.vz)*w*n,-E,E),e.x=K(e.x+e.vx*n,-4.75,4.75),e.z=e.s*K((e.z+e.vz*n)*e.s,.585,9.54);let L=Math.hypot(e.vx,e.vz);e.spd=yt(e.spd,L/6.9,n*19),e.step+=Math.min(22,L*3.68)*n;let b=K((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===V&&I==="hit"||e===Xt&&I==="hit")&&(b*=.24),e.contact&&x>-.31&&x<.24){let F=e.contact,W=F.kind==="dig"?K((e.x-F.spot.x)*e.s*.82,-.49,.49):F.kind==="set"?-F.push*.24:0;b=yt(b,W,at(-.31,-.043,x)*(1-at(.08,.24,x)))}let v=e.vx-M,P=e.vz-A,U=K(-(v*M+P*A)/Math.max(n*232,.001),0,1);if(e.brake=yt(e.brake,U,1-Math.exp(-n*(U>e.brake?27:9))),e.sway=yt(e.sway,K(-v*e.s*.003/Math.max(.001,n),-.18,.18),1-Math.exp(-n*13)),I==="point"&&!e.run){let F=K(e.x*e.s*.34,-1.07,1.07);b=yt(b,F,at(.23,.72,1.85-pi))}e.turnSpeed+=n*(242*(b-e.yaw)-30*e.turnSpeed),e.yaw+=K(e.turnSpeed,-8,8)*n,e.age<.355&&e.age+n>=.355&&e.jump>0&&_s("shoe"),e.age+=n,e===V&&!e.run&&te(ht)&&I==="hit"&&!Tt&&gt<.54&&Jn(e,"hit",-gt),(e===Xt||e===be)&&I==="hit"&&gt<.52&&(!te(e.s)||Se)&&Jn(e,"block",-gt),e===V&&I==="hit"&&!te(e.s)&&(e.tip=Ni,gt<.52&&Jn(e,"hit",-gt)),e===V&&te(ht)&&["dig","set"].includes(I)&&!Tt&&gt<.32&&Jn(e,I,-gt),e===V&&!te(ht)&&["dig","set","hit"].includes(I)&&gt<.38&&Jn(e,I,-gt),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,Tv(e)}if($v(n),I==="feed"){(pi-=n)<=0&&cf();return}if(I==="point"){if(pi-=n,t.y=Math.max(.15,t.y-n*5),pi<=0)if(ks()){let e=wt;Ke=1,wr(),wt=e}else if(ue)Ke=1,cf();else if(Math.max(...Oe)>=5){if(Te)return uy();ii=!0,Xs(!0)}else wr();return}if(I==="serve"){t.set(V.x-.14*ht,1.27,V.z-.62*ht),un()&&ht===At&&!ut?!wt||gh()?ko():Ht?.action||(Ka+=n,Qn=(1-Math.cos(Math.max(0,Ka-.28)*1.94))*.5):Qn=(1-Math.cos(xe*3.55))*.5,!te(ht)&&(gt-=n)<=0&&o0();return}if(Y){let e=Y;e.t+=n;let i=K(e.t/e.d,0,1);if(gt=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,he.rotation.z+=n*9,he.rotation.x+=n*7*ht,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,xn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),_s("pass")),i>=1&&Zv()}}function Xs(n){Te&&n||(Fe=n,n&&(D("gestureGuide").hidden=!0),pe=null,$("approach","\u64CD\u4F5C\u3000"+rl[tn]),D("servePractice").hidden=Qt,$("servePractice",ks()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),D("swap").textContent=(ei?"4":si?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",D("modal").hidden=!n,D("resume").hidden=ii,D("heading").textContent=ii?(Oe[0]>Oe[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+Oe.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",nn={},gi())}D("servePractice").onclick=()=>{al=!1,yr=!yr,ue=yr,Oi=0,$("practice",ue?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=ue,D("reset").click()};D("practice").onclick=()=>{al=!1,yr=!1,ue=!ue,Oi=0,$("practice",ue?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=ue,$("mode",ue?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),D("reset").click()};D("duo").onclick=()=>{Qt=!Qt,document.body.classList.toggle("touchUI",un()),D("form").hidden=Qt,D("practice").hidden=Qt,document.body.classList.toggle("duo",Qt),$("mode",Qt?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),$("duo",Qt?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),$("guide",Qt?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),D("reset").click()};D("difficulty").onclick=()=>{cn=(cn+1)%3,$("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][cn])};D("speed").onclick=()=>{Ha=!Ha,$("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(Ha?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};D("sound").onclick=()=>{Ao=!Ao,$("sound","\u52B9\u679C\u97F3\u3000"+(Ao?"ON":"OFF")),Ao&&(yf(),_s("pass"))};D("resume").onclick=()=>Xs(!1);D("pause").onclick=()=>Xs(!0);D("assist").onclick=()=>{Zn=(Zn+1)%3,Za=Zn===2,V?.run&&V.run.time<-.4&&te(V.s)&&(V.run=null),$("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][Zn])};function h0(){[ei,si]=[!ei&&!si,ei],D("reset").click(),Ai()}D("size").onclick=()=>{I==="serve"&&Oe[0]+Oe[1]===0||ue?h0():Xs(!0)};D("swap").onclick=h0;D("reset").onclick=()=>{bf(),Oe=[0,0],D("a").textContent=D("b").textContent="0",Ke=1,ii=!1,xn(""),wr(),ue&&!ks()&&(I="feed",Oi=0,pi=1.32,xn(Yn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),Xs(!1)};D("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){xn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}ye=!ye,hl(),xn(ye?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function u0(n){if(ut||Fe||Qt||ht!==At||Tt||!["serve","hit"].includes(I))return;let t=new ba;t.setFromCamera(new Wt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ve);let e=t.ray.intersectPlane(new yi(oe(0,1,0),0),oe());e&&e.z*At<0&&e.z*At>=-11.4&&Math.abs(e.x)<6.1&&(I==="serve"&&un()&&(Qa=n.pointerId,ko()),Ph=!0,ol=0,In=0,wt={x:K(e.x,-5.48,5.48),z:At*K(e.z*At,-10.8,-.63)})}D("court").onpointerdown=n=>{D("court").setPointerCapture(n.pointerId),u0(n)};D("court").onpointerup=D("court").onpointercancel=D("court").onlostpointercapture=n=>{n.pointerId===Qa&&(Qa=null)};D("court").onpointermove=n=>{D("court").hasPointerCapture(n.pointerId)&&u0(n)};var Co=null,Tf=null;function gi(){Co=null,Po={x:0,z:0},Tf=null;let n=D("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),D("knob").style.transform=""}function Np(n){if(Co!==n.pointerId)return;I==="serve"&&!un()&&(wt=null);let t=Tf,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=un()?Math.min(7,t.width*.067):0,o=un()?Math.min(35,t.width*.29):t.width*.31,a=K((s-r)/(o-r),0,1),l=s<=r?0:a*(.74+.26*a)/s;Po={x:e*l,z:i*l},D("knob").style.transform="translate("+Po.x*61+"%,"+Po.z*61+"%)"}for(let n of[D("stick"),D("padZone")])n.onpointerdown=t=>{if(Co!==null||Fe||Pe||ut)return;t.preventDefault(),Co=t.pointerId,n.setPointerCapture(Co);let e=D("stick"),i=e.getBoundingClientRect();if(n===D("padZone")){let s=K(t.clientX,i.width*.54,innerWidth*.27),r=K(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),Tf=e.getBoundingClientRect(),Np(t)},n.onpointermove=Np,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===Co&&gi()};var cl="swipe";try{localStorage.getItem("court.controls")==="buttons"&&(cl="buttons")}catch{}var Vi=()=>cl==="swipe"&&un()&&!ut;function wf(n,t=!0){cl=n,document.body.classList.toggle("swipeInput",n==="swipe"),pe=null,gi();for(let e of document.querySelectorAll("[data-control]"))e.setAttribute("aria-pressed",String(e.dataset.control===n));if($("toggleControls",n==="swipe"?"\u64CD\u4F5C\u3000\u30B9\u30EF\u30A4\u30D7\u3000\u2192\u3000\u30DC\u30BF\u30F3\u306B\u5909\u66F4":"\u64CD\u4F5C\u3000\u30DC\u30BF\u30F3\u3000\u2192\u3000\u30B9\u30EF\u30A4\u30D7\u306B\u5909\u66F4"),D("rightHelp").textContent=n==="swipe"?"\u5927\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u6ED1\u3089\u305B\u308B\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002\u5C0F\u30DC\u30BF\u30F3\u3067\u7279\u6B8A\u6280\u3002":"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u5927\u30DC\u30BF\u30F3\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002",t)try{localStorage.setItem("court.controls",n)}catch{}}for(let n of document.querySelectorAll("[data-control]"))n.onclick=()=>wf(n.dataset.control);D("toggleControls").onclick=()=>wf(cl==="swipe"?"buttons":"swipe");function Ir(){return pe?.name==="stroke"&&pe.phase===I&&pe.owner===ht&&pe.flight===Y?pe:null}function Fp(n,t){if(!t||t.done)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=Math.hypot(e,i);if(!(s<8&&!t.moved)){if(t.moved=!0,t.serve||t.win===Dn){let r=t.soft&&!t.serve,o=K(innerHeight*.105,34,46),a=ye?e:i,l=ye?i:e,c=at(7,18,s),u=K(a/o,-1.12,1.12)*(t.serve?3.65:r?3.74:4.12),m=K((Math.hypot(l,a*.68)-7)/(o-5),0,1.12),f=t.serve?5.55+3.12*m:r?1.48+2.32*m:5.14+3.55*m,g=t.base;wt={x:yt(g.x,u,c),z:yt(g.z,-At*f,c)},In=ol=0,t.serve&&ko()}else if(t.win===Vo)s>7&&(Ne=Sn()&&Math.abs(e)>Math.abs(i)*1.26?3:i<0?1:2);else if(t.win===qn&&Math.abs(i)>6){let r=i<0?1:2;r!==t.lane&&(Ar(r,At),t.lane=r)}}}function ff(n){if(!(!n||n.done)){if(n.done=!0,n.serve){if(n.moved||!n.armed&&!n.soft){wt||(wt={x:0,z:-At*7.13}),ko();return}if(wt||(wt={x:0,z:-At*7.13}),!n.soft&&n.elapsed<.28)return;Qn=n.meter,Mh(n.soft);return}n.redirect&&!n.moved||n.hot&&(Ln=null,Rr(n.soft,At,!1,n.at))}}for(let n of["action","alt"]){let t=D(n),e=n==="alt";t.onpointerdown=i=>{i.preventDefault();let s=bs(At),r=I==="serve"&&ht===At;if(!Vi()||s===ll)return Mh(e);if(!r&&!s||Fe||ii||Pe||pe||Te&&(!D("curtain").hidden||!Ht||Ht.action))return;let o=s===Dn&&Tt&&!Tt.reserved&&Tt.soft===e&&gt>ja(s);if(s&&Ih(s)&&!Rh(s)&&!o)return;let a=pe={id:i.pointerId,name:"stroke",phase:I,owner:ht,flight:Y,soft:e,serve:r,win:s,x:i.clientX,y:i.clientY,at:gt,hot:!!s&&gt<=Bs(s).open,armed:!!wt,elapsed:Ka,meter:Qn,previous:Ln,target:wt,pick:Ne,course:In,redirect:o,originalWall:ee?.choice};if(t.setPointerCapture(i.pointerId),a.base=wt||{x:0,z:-At*(r?7.13:e?2.36:6.43)},!r){if(s===Vo&&!Ne&&(Ne=1),s===Dn){let l=Tt||Qi();l&&l.soft!==e&&!Ph&&(a.base={x:K(a.base.x,-3.85,3.85),z:-At*(e?2.36:6.43)}),wt=a.base,In=0}a.hot?(Ln=null,gt<=ja(a.win)&&ff(a)):Mh(e)}},t.onpointermove=i=>{let s=Ir();s&&s.id===i.pointerId&&Fp(i,s)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=i=>{if(pe?.name!=="stroke"||i.pointerId!==pe.id)return;let s=Ir();pe=null,!(!s||s.done)&&(i.type==="pointerup"?(Fp(i,s),ff(s)):(Ln=s.previous,wt=s.target,Ne=s.pick,In=s.course,s.win===qn&&s.originalWall&&Ar(s.originalWall,At)))}}var Ph=!1;function Kv(n,t,e,i){let s=D("gestureGuide"),r=Vi()&&!Fe&&!Pe&&(n||t&&I!=="dig")&&(!Tt||Tt.reserved||e&&gt>ja(Dn))&&(!i||!Se);if(s.hidden===r&&(s.hidden=!r),!r){if(e&&Vi()&&Tt&&!Tt.reserved){let l=Tt.aim.x;$("sub",Math.abs(l)<1.2?"\u4E2D\u592E":l*(Y.to.x||At)>0?Rn[1]:Rn[2])}return}let o=Ir(),a="";if(n)a=wt&&!o?.moved?"\u9EC4\u8272\u3067\u30BF\u30C3\u30D7\u3000/\u3000\u306A\u305E\u3063\u3066\u5909\u66F4":ye?"\u2190 \u5DE6\u3000\u53F3 \u2192":"\u2191 \u5965\u5074\u3000\u2193 \u624B\u524D\u5074",$("actT",wt?"\u30B5\u30FC\u30D6":"\u72D9\u3046"),$("title",o?.moved?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":wt?n0()?"\u30B3\u30FC\u30B9\u6C7A\u5B9A":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u5927\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u72D9\u3046"),$("sub",wt?"\u5C0F\u30DC\u30BF\u30F3\u3067\u5B89\u5168\u30B5\u30FC\u30D6":"\u30BF\u30C3\u30D7\u306A\u3089\u4E2D\u592E\u3078");else if(i){let l=o?.lane||ee?.choice;a="\u2191 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000\u2193 \u30AF\u30ED\u30B9",l&&!Se&&$("title",Rn[l]+"\u3092\u585E\u3050")}else if(I==="set"){let l=f0();a="\u2191 "+l[0]+"\u3000\u2193 "+l[1]+(Sn()?"\u3000\u2194 \u30D0\u30C3\u30AF":""),Ne&&!Tt&&$("title",l[Ne-1]+"\u3078"+(Qi()||o?"\u3000\u4E88\u7D04\u4E2D":""))}else if(e){let l=(Y.to.x||At)<0,c=Rn[l?1:2],h=Rn[l?2:1];a=(ye?"\u2190 ":"\u2191 ")+c+(ye?"\u3000\u2192 ":"\u3000\u2193 ")+h;let u=o&&!o.done,m=u?wt:Tt?.aim||wt;if(m&&(u||Qi()||Tt)){let f=Math.abs(m.x)<1.2?"\u4E2D\u592E":m.x<0?c:h,g=Cr(m.x,m.z)>0,x=(u?o.soft:(Tt||Qi())?.soft)?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";g?$("title","\u30E9\u30A4\u30F3\u306E\u5916"):u?$("title",x+"\u3000"+f):!Tt||Tt.reserved?$("title",f+"\u3000\u4E88\u7D04\u4E2D"):$("sub",f+"\u3000/\u3000\u540C\u3058\u30DC\u30BF\u30F3\u3067\u5909\u66F4")}}s.textContent!==a&&(s.textContent=a),s.classList.toggle("tracking",!!o&&!o.done),!n&&!Tt&&!Se&&gt>.42&&$("sub",o?"\u6307\u3092\u96E2\u3057\u3066\u3082\u4E88\u7D04\u3092\u30AD\u30FC\u30D7":Qi()?"\u4E88\u7D04\u6E08\u307F\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7":"\u53F3\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u4E88\u7D04")}function f0(){let n=V.n===1?[0,2]:V.n===0?[1,2]:[0,1];At<0&&n.reverse();let t=n.map(e=>$n(hn(At,e)).name.split(" ")[0]);return Sn()&&t.push("\u30D0\u30C3\u30AF"),t}function ch(n,t){Fe||ut||Pe||!un()||D(n).hidden||(n==="serveLane"&&I==="serve"&&ht===At?(ko(),ol=t,wt={x:(t-2)*3.06,z:-7.13*At}):n==="passLane"&&I==="set"&&ht===At&&!Tt?Ne=t:I==="hit"&&Ar(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=D(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!un()||Fe||Pe||ut||pe||(s.preventDefault(),ch(n,i+1),pe={id:s.pointerId,phase:I,owner:ht,flight:Y,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!pe||pe.id!==s.pointerId)return;if(pe.phase!==I||pe.owner!==ht||pe.flight!==Y||Fe||ut||Pe){pe=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;pe.index!==o&&(ch(n,o),pe.index=o)}if(r===D("action")||r===D("alt")){if(n==="serveLane"&&r===D("action"))return;pe=null,Mh(r===D("alt"))}},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{pe?.id===s.pointerId&&(pe=null)},e.addEventListener("click",s=>{un()&&(s.stopImmediatePropagation(),s.detail===0&&ch(n,i+1))},!0)})}var Op=null;function Qv(n,t,e,i){let s=un(),r=s&&!ut&&!Pe,o=Vi();if(Op!==s){Op=s;for(let l of["aimLane","wallLane"])for(let c of D(l).children)c.textContent=s?c.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):c.dataset.label}if(D("padZone").hidden=!r||!bh,D("serveLane").hidden=o||!r||!n,D("passLane").hidden=o||!r||!t||I!=="set"||!!Tt,!r)return;if(n){Gs("serveLane",ol-1);let l=ye?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(D("serveLane").children).forEach((c,h)=>{c.textContent!==l[h]&&(c.textContent=l[h])}),wt||$("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("actT",wt?"\u30B5\u30FC\u30D6":"\u4E2D\u592E\u3067\u6E96\u5099"),$("sub",wt?gh()?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B"),gh()&&$("title","\u30B3\u30FC\u30B9\u3092\u9078\u629E\u4E2D")}else if(t&&I==="set"&&!Tt){let l=f0();Array.from(D("passLane").children).forEach((c,h)=>{c.hidden=h>=l.length,!c.hidden&&c.textContent!==l[h]&&(c.textContent=l[h])}),Gs("passLane",Ne-1),Ne||$("title","\u30C8\u30B9\u5148\u3092\u9078\u307C\u3046"),Ne&&$("title",Ne===3?$n(hn(At,3)).name.split(" ")[0]+"\u3000\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF":l[Ne-1]+"\u306B\u30C8\u30B9"),$("sub",gt<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Ne?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?ee?.choice?!Se&&gt<.55&&$("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):$("sub",Se?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!Tt?wt||$("sub",V.run?.automatic||!zn(V)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":ye?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":At===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&I==="dig"&&!Tt&&$("sub",gt<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");let a=bs(At);a?Jv(a):(D("action").classList.toggle("now",!!n&&Qn>.79&&Qn<.9),D("action").classList.remove("booked"),D("alt").classList.remove("booked","now")),I==="feed"&&$("sub",Yn()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}onkeydown=n=>{if(!Pe){if(Te&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&D("quit").click();return}if(!ut&&!Fe&&!Pe&&I==="set"&&!n.repeat&&!Tt&&te(ht)&&(!Te||At===ht)){let t=(Qt&&ht===-1?["KeyJ","KeyK","KeyL"]:["Digit1","Digit2","Digit3"]).indexOf(n.code);if(t>=0&&(t<2||Sn())){Ne=t+1;return}}if(!ut&&!Fe&&I==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),Qt?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){Ar(t+1,1);return}if(e>=0){Ar(e+1,Qt?-1:1);return}n.code==="KeyR"&&(In=0)}if(ut){n.preventDefault(),n.code==="Escape"&&Af(!1),n.code==="Space"&&!n.repeat&&D("run").click(),n.code==="ArrowLeft"&&Th(-1),n.code==="ArrowRight"&&Th(1);return}if(!n.repeat){if((n.code==="KeyR"||I==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(wt=null),n.code==="Enter"&&Qt&&!Fe&&n.preventDefault(),nn[n.code]=!0,n.code==="Escape"&&!ii&&Xs(!Fe),n.code==="KeyC"&&D("camera").click(),Qt&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),Rr(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),Rr(n.code!=="Space"))}}};onkeyup=n=>nn[n.code]=!1;onblur=()=>{if(pe=null,gi(),!Pe){if(ut){ul(!0);return}(I!=="serve"||ht<0)&&Xs(!0),nn={},gi()}};oncontextmenu=n=>n.preventDefault();var wi="auto",xs=1,Fa=0,Oa=0,df=0,Ba=0,jv=["high","auto","light"];try{let n=localStorage.getItem("court.picture");jv.includes(n)&&(wi=n)}catch{}function d0(){return Math.min(wi==="light"?1.1:wi==="high"?2.2:1.65,devicePixelRatio,Math.sqrt((wi==="high"?215e4:wi==="light"?84e4:15e5)/(innerWidth*innerHeight)))}function Lh(){Fa=Oa=Ba=0,df=performance.now(),xs=1;for(let n of D("picture").querySelectorAll("button"))n.setAttribute("aria-pressed",n.dataset.grade===wi);hl()}for(let n of D("picture").querySelectorAll("button"))n.onclick=()=>{wi=n.dataset.grade;try{localStorage.setItem("court.picture",wi)}catch{}Lh()};function ty(n,t){if(!un()||document.hidden||Pe||ut||Fe||Ht?.until||n<=0||t-df<1400||(Fa+=Math.min(100,n),Oa++,Oa<22||Fa<1e3))return;let e=Fa/Oa,i=d0(),s=Math.min(1,(wi==="light"?1:wi==="high"?1.45:1.22)/i),r=xs;Ba=e<21?Ba+1:0,e>28?xs=Math.max(s,xs-.14):Ba>=2&&(xs=Math.min(1,xs+.14),Ba=0),Math.abs(r-xs)>1e-4&&(Ws.setPixelRatio(i*xs),df=t),Oa=Fa=0}function hl(){document.body.classList.toggle("touchUI",un());let n=innerWidth,t=innerHeight,e=n/t;Ws.setPixelRatio(d0()*xs),Ws.setSize(n,t,!1);let i=Math.min(devicePixelRatio,wi==="light"?1:1.6,Math.sqrt(125e4/(n*t)));pr.width=Math.round(n*i),pr.height=Math.round(t*i),pr.style.width=n+"px",pr.style.height=t+"px",Mf.setTransform(pr.width/n,0,0,pr.height/t,0,0),!Z1(e)&&(ve.aspect=e,ve.position.set(0,ye?13.8:8.7,ye?17.8:16.9),ve.lookAt(0,.8,ye?2.95:3.65),ve.fov=Math.max(ye?44:46,Math.atan((ye?.392:.461)/e)*360/je),ve.updateProjectionMatrix(),ve.updateMatrixWorld())}var bh=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==bh&&(pe=null,gi(),bh=n,ye=ut||Te?!1:!n,mf=!n),hl(),Fe&&Ai()};Lh();var p0=["title","sub","actT","altT"],hh=Object.create(null),pf=!1,$=(n,t)=>{pf&&p0.includes(n)?hh[n]=t:D(n).textContent!==t&&(D(n).textContent=t)},Bp=oe();function Ai(){if(pf=!0,!ut&&!Te){let d=Oo()+" vs "+Oo();$("size",d),$("mode",ks()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+d:Yn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+d:ue?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+d:(Qt?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let d of gn)d.r.visible&&(Pv(d),hv(d),cv(d));let n=he.position;if(Dv.position.set(n.x,.024,n.z),!ut&&!ye&&n.y>3.3){let d=K((n.y-3.3)*.022,0,.044);ve.projectionMatrix.elements[9]=.121+d*2,Mn.offset.y=d}else ye||(ve.projectionMatrix.elements[9]=.121,Mn.offset.y=0);if(!ye){let d=ve.projectionMatrix.elements,p=ve.position.length(),_=innerWidth/innerHeight,T=at(.54,1.155,rn),M=ut&&ln<4?sy(_):null,A=M?M.zoom:ut?_<1.1?yt(1.37,1.54,T):yt(1.48,1.82,T):1,w=M?M.sx:ut?A*K(1.785/_,.84,3.78):1;if(d[0]=p/9.55*w,d[5]=p/5.35*A,ut){let E=at(.37,1.22,rn),L=_>1.1?-.169:yt(-.342,-.141,E),b=_>1.1?yt(-.052,-.144,T):yt(-.065,-.111,T);M&&(L=M.mid,b=M.shift),d[8]=w*L,d[9]=A*(.121+b),Mn.repeat.set(1/w,1/A),Mn.offset.set((1-1/w+L)/2,(1-1/A+b)/2)}else d[8]=0,Mn.repeat.set(1,1),Mn.offset.x=0}if(!ye&&!ut&&un()&&bh){let d=ve.projectionMatrix.elements,p=K(.9+(innerHeight-390)*43e-5,.86,1);d[5]*=p,d[9]=(1+d[9])*p-1,Mn.repeat.y=1/p,Mn.offset.y=1-(1-Mn.offset.y)/p}ye||ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),Te&&($e=ht===At?V:I==="hit"?Xt:hn(At,1),$("mode",At===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t;(I==="dig"||I==="set"||I==="hit")&&$e===V?(t=Bp.set(0,.738,-.031).applyQuaternion($e.body.quaternion).multiply($e.r.scale).applyQuaternion($e.r.quaternion).add($e.r.position),t.y+=.31,t.project(ve),t.y+=10/innerHeight,I==="hit"&&(t.x-=$e.s*at(0,.42,.61-gt)*.039)):t=Bp.set($e.x,2.05+$e.jump-(I==="hit"?.35:0),$e.z+(I==="hit"?.22:0)).project(ve),I==="hit"&&!ye&&$e!==V&&(t.x-=.012),t.x=K(t.x,-.934,.94),D("marker").style.left=(t.x+1)*50+"%",D("marker").style.top=(1-t.y)*50+"%",wo.position.set($e.x,.03,$e.z),lf.position.copy(wo.position),tf.position.copy(wo.position),tf.position.y=.035;let e=I==="dig"&&(Y.kind==="cover"||Y.help),i=lh(ht)&&I==="serve",s=!e&&(lh(ht)&&["dig","set","hit"].includes(I)||I==="hit"),r=lh(ht)&&I==="hit",o=I==="hit"&&ht!==At&&!Qt,a=ht<0?V:I==="hit"?Xt:hn(-1,1),l=oe(a.x,2.16+a.jump,a.z).project(ve);D("opp").hidden=!Qt,D("opp").style.left=(l.x+1)*50+"%",D("opp").style.top=(1-l.y)*50+"%",af.visible=Qt,af.position.set(a.x,.03,a.z),Qt&&I==="hit"?$("p2hint",ht===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):$("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),An.visible=i||r;let c=r&&Ir(),h=c&&!c.done&&c.win===Dn,u=r&&(h?c.soft:Tt?.soft??Qi()?.soft),m=h?Mr(u):Tt?.aim??Mr(u);if(An.position.set(m.x,.032,m.z),mr.visible=An.visible,mr.position.copy(An.position),mr.scale.setScalar(1+Math.sin(xe*8)*.22),Ua.visible=Na.visible=s&&!(r&&V.run&&(V.run.plant||V.jump>.02)),s){let d=yh(o?Xt:V);Ua.position.set(d.x,.032,d.z),Na.position.copy(Ua.position),Na.scale.setScalar(.75+gt*1.53)}let f=r&&Tt?.soft;Da.visible=ah.visible=r&&!Vi()&&!Tt&&(!wt||Math.abs(wt.z)>4.55);let g=Mr(!0);Da.position.set(g.x,.052,g.z),ah.position.copy(Da.position),r&&wt&&!Tt?An.material.color.setHex(Math.abs(wt.z)<=4.55?5505021:16772442):An.material.color.setHex(16776430);let x=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",wt?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&I==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&I==="set"?["\u30C8\u30B9","\u901F\u653B",ye?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",I==="point"?Oe.join("\u3000\u2013\u3000"):I==="throw"?"\u30B5\u30FC\u30D6":ht<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(mr.material.color.setHex(r&&(wt&&Math.abs(wt.z)<=4.55||Tt?.soft)?1306623:16769844),wo.material.color.setHex(s&&gt<=.44?7339909:65522),$("title",(Qt&&(i||s)?ht===1?"1P\u3000":"2P\u3000":"")+(Tt||!Qt&&Se&&o?f?"\u30D5\u30A7\u30A4\u30F3\u30C8":Tt?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":x[2])),I==="feed"&&$("title",rl[tn]+"\u3092\u8A66\u3059"),ks()&&I==="point")$("title",wt?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),$("sub","");else if(ue&&I==="point"){let d=D("flash").textContent;$("title",Ke===1?d.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":d.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":d.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(ue&&r&&!Tt&&!wt&&$("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&wt&&!Tt&&Math.abs(wt.z)<=4.55&&$("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),$("actT",x[0]),$("altT",x[1]),$("sub",i?Qt?ht===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?Tt||!Qt&&Se?"":gt<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!ut&&I==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(d=>D("flash").textContent.includes(d))&&(An.visible=!0,An.position.set(he.position.x,.032,he.position.z),An.material.color.setHex(D("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!ut){let d=Cr(m.x,m.z),p=d>1e-5,_=Math.abs(m.z)<(i?5.38:3.59),T=p?16726856:_?16750638:d>-.36?16768597:8454134;r&&Vi()&&!p&&(T=u?4390896:16768582),An.material.color.setHex(T),mr.material.color.setHex(T),An.scale.setScalar(p?1.19:1),Tt||(p?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*d)+" cm"):_?$("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):d>-.36?$("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*d))+" cm"):i&&$("title",wt?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&$("sub",Qt?ht===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!ut&&Zn!==2){let d=o?Xt:V,p=yh(d),_=Qe(d,p.x,p.z),T=r&&gt<=.41;!Tt&&!(o&&Se)&&(T?(!wt&&Cr(m.x,m.z)<-.36&&Math.abs(m.z)>3.59&&$("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),$("sub",gt<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):_>.55?($("title",(Qt?ht===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":I==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+_.toFixed(1)+" m"),$("sub",gt<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):($("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":I==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),$("sub",gt<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":I==="set"?ye?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}ks()&&I==="serve"&&$("sub",wt?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),I==="serveTest"&&$("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&($("title",ht===At?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),$("actT","\u30AB\u30D0\u30FC"),$("sub",ht===At?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),$("altT","\u2014")),(!un()||ut||Pe||!bs(At))&&(D("sweet").style.right=(i?10:11.9/ge)+"%",D("sweet").style.width=(i?11:8.8/ge)+"%"),D("bar").hidden=!(i||s),D("tick").style.left=100*(i?Qn:1-gt/ge)+"%",D("good").style.width=i?"32%":Math.min(100,44/ge)+"%",D("action").style.opacity=D("alt").style.opacity=i||s?"1":".45",D("action").style.background=s&&gt<.44?"#087c56":"";for(let d of[wo,tf,lf])d.visible=!ut;if(ut)for(let d of[An,mr,Ua,Na,Da,ah])d.visible=!1;Gv(i,r),Qv(i,s,r,o),Kv(i,s,r,o),pf=!1;for(let d of p0)hh[d]!==void 0&&$(d,hh[d]),hh[d]=void 0;Ws.render(ni,ve),pv()}var ef;function ey(){let n=gn.map(r=>({...r})),t=he.position.clone(),e=he.rotation.clone(),i={serveOrder:Uo,lastWall:Ya,wall:ee,highlight:_h,until:Fo,course:In,clock:xe,training:ue,feed:Oi,assist:Za,phase:I,owner:ht,selected:$e,actor:V,server:Ke,scores:Oe,rem:gt,dur:ge,move:Ja,flight:Y,wait:pi,flashTime:$a,queue:Tt,combo:Bi,blockX:Ze,stop:ii,serveMeter:Qn,tip:mh,impact:Tr,quality:bn,teamHit:No,second:be,aimed:wt,cpuSoft:Ni,reason:xr,memory:ki,guard:Xt,defense:Se,burst:Ye,freeze:ji},s=D("flash").textContent;return()=>{({serveOrder:Uo,lastWall:Ya,wall:ee,highlight:_h,until:Fo,course:In,clock:xe,training:ue,feed:Oi,assist:Za,phase:I,owner:ht,selected:$e,actor:V,server:Ke,scores:Oe,rem:gt,dur:ge,move:Ja,flight:Y,wait:pi,flashTime:$a,queue:Tt,combo:Bi,blockX:Ze,stop:ii,serveMeter:Qn,tip:mh,impact:Tr,quality:bn,teamHit:No,second:be,aimed:wt,cpuSoft:Ni,reason:xr,memory:ki,guard:Xt,defense:Se,burst:Ye,freeze:ji}=i),gn.forEach((r,o)=>Object.assign(r,n[o])),he.position.copy(t),he.rotation.copy(e),D("a").textContent=Oe[0],D("b").textContent=Oe[1],D("s1").textContent=Ke===1?"\u25CF":"",D("s2").textContent=Ke===-1?"\u25CF":"",D("flash").textContent=s,nn={},gi()}}var rn=0,Eo=.42,tl=!0,Sh=!1,mf=!1,br=1.91,ln=0;var ny=[.14,1.59,2.88,1.24,.3,.3],iy=[1.55,1.39,1.57,4.87,1.91,1.91];function Ef(){if(xe=0,gn.forEach((n,t)=>{n.step=t*.81,n.col=void 0,n.facing=void 0,n.faceAt=void 0}),bf(),Ke=ht=1,Oi=0,ue=ln>=4,ii=Fe=!1,Oe=[0,0],nn={},gi(),xn(""),Sh=ln===5,rn=-ny[ln],br=iy[ln],D("seek").max=Math.round(br*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===ln)),ln>=4)cf(),wt=Sh?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{wr();let n=vh(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Jn(n,"",2),V=hn(-1,0),he.position.set(-2.6,3.08,-1.29),r0(1,2,5.3,1.02,.71,"spike")}ji=0}function Hs(n){for(n<rn-1e-5&&Ef();rn<n-1e-6;){!Tt&&gt<.17&&ht===1&&(I==="hit"&&ln<4&&(wt={x:Ze+(Ze-Y.to.x)*6.2/Math.abs(Y.to.z),z:-6.2}),["hit","dig","set"].includes(I)&&Rr(Sh));let i=Math.min(.006,n-rn);Ho(i),rn+=i}ji=0,D("seek").value=Math.round(rn*1e3);let t=xe,e=ln===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":ln===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":ln===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":ln===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":I==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":I==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":rn<.49?"\u52A9\u8D70":rn<.741?"\u8E0F\u307F\u5207\u308A":rn<1.064?"\u7A7A\u4E2D\u59FF\u52E2":rn<1.212?Sh?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":rn<1.53?"\u632F\u308A\u629C\u304D":rn<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";$("motionName",e),$("elapsed",rn.toFixed(2)+"s")}function m0(n){ln=n,Ef(),Hs(0),ul(!1),Ai()}function sy(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[ln],i=e*K(1.785/n,ln===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][ln],r=[-.143,.062,-.092,-.036][ln];return ln===3&&t&&(s=yt(-.346,-.223,at(1.91,3.41,xe))),{zoom:e,sx:i,mid:K(s,1/i-1,1-1/i),shift:r}}function ry(n){let t=K(innerWidth/1070,.64,1.3);n.save();for(let e of fn(1)){let i=I==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":I==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":I==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":I==="dig"&&e===V?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=ui(oe(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),I==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function Af(n){n!==ut&&(pe=null,gi(),n?(ef=ey(),mf=ye,ye=!1,Za=!0,$("closeFilm",ue?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):ye=innerWidth/innerHeight<=1.1||mf,ut=n,document.body.classList.toggle("film",ut),D("filmBar").hidden=!ut,D("filmTop").hidden=!ut,n?(tl=!0,D("run").textContent="\u505C\u6B62",Ef(),Hs(0)):(ef(),ef=null,i0()),hl(),Ai())}function ul(n){tl=!n,D("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}D("form").onclick=()=>Af(!0);D("closeFilm").onclick=()=>Af(!1);D("run").onclick=()=>{ul(tl),tl&&rn>=br-1e-4&&Hs(0)};D("seek").oninput=()=>{ul(!0),Hs(Number(D("seek").value)*.001),Ai()};D("rate").onclick=()=>{Eo=Eo===.42?1:Eo===1?.2:.42,$("rate",Eo===.42?"\u30B9\u30ED\u30FC":Eo===1?"\u7B49\u901F":"\u4F4E\u901F")};function Th(n){ul(!0),Hs(K(rn+n/60,0,br)),Ai()}D("backFrame").onclick=()=>Th(-1);D("nextFrame").onclick=()=>Th(1);D("shot").onclick=()=>m0((ln+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>m0(t));function oy(n){if(!tl)return;let t=rn+n*Eo;t>=br?(Hs(br),rn=t,rn>br+.2&&Hs(0)):Hs(t),Ai()}var Ei=0,on=2,an=0,g0=null;function zp(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function Gs(n,t){let e=D(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}var ay=[[122,208],[120,206],[113,209],[113,205],[110,203],[118,203],[122,203],[112,201],[111,202],[114,203],[121,198],[116,198],[113,198],[110,198],[110,198],[116,196],[120,196],[113,196],[110,196],[112,196]];function x0(){let n=D("bust"),t=n.getContext("2d"),e=uh[an]?.[0].image;if(!e){n.hidden=!0;return}let i=Ei===1;t.clearRect(0,0,320,320);let s=(g,x,d)=>{let p=new Path2D(g);t.fillStyle=x,t.fill(p),d&&(t.lineWidth=2,t.strokeStyle=d,t.stroke(p))},r="#"+_f[an].toString(16),o="#10172b",a=i?"#70142c":"#0b2768",l=i?"#dd293c":"#164fb3",c=i?"#ffab44":"#66edff";s("M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",r,o),s("M122 168L198 168L198 190L160 216L130 204L119 197Z","#66242a77"),s("M122 186L145 234L114 215Z","#81332c50"),s("M199 191L176 236L198 214L209 209Z","#79352c42"),s("M143 223L159 227L175 223L161 231Z","#75362c72"),s("M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",l,o);for(let g of[0,1])t.save(),g&&(t.translate(320,0),t.scale(-1,1)),s("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z",a),s("M0 320L11 262L23 250L6 320Z",c),s("M25 240L94 210L107 220L42 242L57 262Z","#ffffff"),s("M27 248L85 228L34 252Z",c),s("M94 208L107 199L115 217L160 240V266L105 229Z",o),s("M95 217L113 233L160 259V265L106 234Z","#ffffff"),s("M78 247L90 282L87 260L128 274Z","#ffffff20"),s("M57 320L71 294L95 320Z",a),t.restore();s("M228 267L248 265L246 288L237 294L226 289Z","#fff"),s("M229 270H245L237 288Z",c),s("M89 284L103 270L107 273L110 269L119 282L108 276Z","#fff"),t.fillStyle="white",t.font="italic 900 26px Arial",t.textAlign="center",t.fillText(i?"AKATSUKI":"AONAGI",160,309,135);let[h,u]=ay[an],m=191/u,f=(u+3)/220;t.drawImage(e,0,0,e.width,e.height*f,160-h*m,5,220*m,220*m*f),n.hidden=!1}var kp="",nf=-1,Vp=-1,oh=-1;function Lr(){dr[3]=si?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=Oo(),t=Kn[Ei],e=Os[an],i=t.indexOf(an);Gs("format",ei?0:si?1:2),Gs("myTeam",Ei),Gs("moveTypes",tn),ts?M0():$("explain",sv[tn]);let s=Qt?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU";D("myTeam").lastElementChild.textContent!==s&&(D("myTeam").lastElementChild.textContent=s);let r=D("cards"),o=D("positions");r.childElementCount||(r.innerHTML=Os.map((l,c)=>'<button class="card4" data-id="'+c+'" aria-pressed="false" aria-label="'+l.name+" "+l.role+'">'+zp(c)+"<i></i><b>"+l.name+"</b></button>").join(""),D("meter").innerHTML=ev.map(l=>"<span>"+l+"<b></b><i></i></span>").join(""));let a=t.slice(0,n).join(",");if(a!==kp){kp=a;for(let l=0;l<Os.length;l++){let c=t.indexOf(l),h=c>=0&&c<n,u=r.children[l].children[1],m=h?dr[c]:Os[l].role;u.textContent!==m&&(u.textContent=m),u.classList.toggle("pick",h)}o.childElementCount!==n&&(o.innerHTML=t.slice(0,n).map((l,c)=>'<button data-slot="'+c+'" aria-pressed="false">'+zp(0)+"<span><small></small><b></b></span></button>").join(""),oh=-1);for(let l=0;l<n;l++){let c=o.children[l],h=t[l];c.dataset.player!==String(h)&&(c.dataset.player=h,c.firstElementChild.style.setProperty("--spot",h%5*25+"% "+Math.floor(h/5)*100/3+"%"),c.querySelector("small").textContent=Sn()&&l===2?"\u53F3\u7FFC\u30FB\u521D\u7403":dr[l],c.querySelector("b").textContent=Os[h].name.split(" ")[0])}}oh!==on&&(o.children[oh]?.setAttribute("aria-pressed","false"),o.children[on].setAttribute("aria-pressed","true"),oh=on),(nf!==an||Vp!==Ei)&&(r.children[nf]?.setAttribute("aria-pressed","false"),r.children[an].setAttribute("aria-pressed","true"),nf=an,Vp=Ei,D("hero").firstElementChild.style.setProperty("--spot",an%5*25+"% "+Math.floor(an/5)*100/3+"%"),x0(),D("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",D("heroInk").lastElementChild.textContent=e.name,e.v.forEach((l,c)=>{let h=D("meter").children[c];h.style.setProperty("--rank",l+"%"),h.style.setProperty("--hue",l>=90?"#ffdd67":"#66e8ff"),h.firstElementChild.textContent=l}),D("note").innerHTML="<b>"+Ro[an][0]+"</b>\u3000"+Ro[an][1]),D("sign").disabled=on===i,$("sign",on===i?dr[on]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?dr[i]+" \u3068 "+dr[on]+" \u3092\u5165\u308C\u66FF\u3048":dr[on]+"\u306E"+Os[t[on]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3")}function Cf(n){g0=JSON.stringify([Kn,ei,tn,si]),Pe=!0,nn={},gi(),Ei=ts&&At===-1?1:0,on=2,an=Kn[Ei][on],D("draft").hidden=!1,D("exitDraft").hidden=!n,D("home").hidden=n,Lr()}D("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(g0);Kn[0]=n[0],Kn[1]=n[1],ei=t,si=i,tn=e,Pe=!1,D("draft").hidden=!0,ii||Xs(!1)};D("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(an=Number(t.dataset.id),Lr())};D("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&(on=Number(t.dataset.slot),an=Kn[Ei][on],Lr())};D("sign").onclick=()=>{let n=Kn[Ei],t=n.indexOf(an);t>=0&&(n[t]=n[on]),n[on]=an,Lr()};var Dr=(n,t)=>Array.from(D(n).children).forEach((e,i)=>e.onclick=()=>t(i));Dr("format",n=>{ei=n===0,si=n===1,on>=Oo()&&(on=2,an=Kn[Ei][on]),Lr()});Dr("myTeam",n=>{Ei=n,an=Kn[n][on],Lr()});Dr("moveTypes",n=>{tn=n,Lr()});Dr("aimLane",n=>Ar(n+1));Dr("variants",n=>{n===3?vf*=-1:n===4?Lo=!Lo:tn=n,D("reset").click(),pi=.46,xn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?Lo?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":rl[n],.55)});function Rf(n){Pe=!1,D("draft").hidden=!0,ue=!!n,al=n==="block",Lo=!1,yr=!1,vf=Ei===0&&on===0?-1:1,Oi=0,n&&Qt&&(Qt=!1,document.body.classList.remove("duo"),D("form").hidden=!1,D("practice").hidden=!1,$("duo","2\u4EBA\u5BFE\u6226")),D("duo").hidden=ue,$("practice",ue?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),$("approach","\u64CD\u4F5C\u3000"+rl[tn]),D("reset").click(),Lh(),Ho(0),Ai()}D("editTeam").onclick=()=>Cf(!0);D("approach").onclick=()=>{tn=(tn+1)%3,$("approach","\u64CD\u4F5C\u3000"+rl[tn]),V?.run&&V.run.time<-.42&&te(V.s)&&(V.run=null)};D("kickoff").onclick=()=>cy();D("trial").onclick=()=>Rf(!0);D("blockTrial").onclick=()=>Rf("block");Dr("lessons",n=>{xh=n,D("reset").click(),pi=.48,xn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});Dr("wallLane",n=>Ar(n+1,1));var Wa={timeout:"\u5FA9\u5E30\u3067\u304D\u308B\u6642\u9593\u3092\u904E\u304E\u307E\u3057\u305F\u3002\u65B0\u3057\u3044\u30EB\u30FC\u30E0\u3067\u5BFE\u6226\u3057\u3066\u304F\u3060\u3055\u3044\u3002",revision:"\u5BFE\u6226\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u9055\u3044\u307E\u3059\u30022\u4EBA\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Hp=Kn.map(n=>n.slice()),el=n=>{di?.readyState===1&&di.send(JSON.stringify(n))};function _0(n,t=!1){$("notice",n),D("notice").classList.toggle("warn",t)}function Sr(n=""){ye=innerWidth/innerHeight<=1.1;let t=di;di=null,t&&(t.readyState===1&&Ht&&!Ht.ended&&t.send(JSON.stringify({type:"leave"})),t.close(4e3,"Leave")),clearTimeout(wh),clearTimeout(nl),Xa="",clearTimeout(Io),clearInterval(ph),Ht=null,Te=!1,ts="",At=1,Pr=0,vr=!1,Pe=!0,Fe=ii=Qt=ue=yr=al=ut=!1,nn={},gi(),pe=null,D("gestureGuide").hidden=!0,D("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),D("modal").hidden=D("draft").hidden=D("curtain").hidden=D("roomNum").hidden=D("status").hidden=D("quit").hidden=!0,D("lobby").hidden=!1,D("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])D(e).disabled=!1;D("practice").hidden=D("form").hidden=!1,D("duo").hidden=!0,hl(),$("practice","\u653B\u6483\u7DF4\u7FD2"),$("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),$("marker","1P"),Kn[0]=Hp[0].slice(),Kn[1]=Hp[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),_0(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}var Xa="",wh,nl;function v0(n=2e4,t=!1){let e=Ht;if(!e||e.ended)return;let i=Date.now();e.until=Math.min(e.until||1/0,i+n),clearTimeout(nl),nl=setTimeout(()=>{Ht===e&&e.until&&Sr(Wa.timeout)},Math.max(0,e.until-i)),gi(),nn={},pe=null,Bo(t?"\u76F8\u624B\u306E\u901A\u4FE1\u3092\u5F85\u3063\u3066\u3044\u307E\u3059":"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F","\u81EA\u52D5\u3067\u518D\u63A5\u7D9A\u4E2D\u2026")}function za(n){if(di!==n)return;if(!Xa||!Ht||Ht.ended)return Sr(Wa.lost);let t=Ht;di=null,clearTimeout(Io),n&&n.readyState<2&&n.close(4011,"Retry"),v0(),clearTimeout(wh),wh=setTimeout(()=>{Ht===t&&t.until&&!di&&If(ts,!0)},Math.min(2100,450*(1+t.attempts++)))}function ly(){let n=Ht;if(!(!n||n.ended)){clearTimeout(nl),clearTimeout(Io),clearTimeout(wh),n.until=0,n.attempts=0,n.next=n.nextPart=n.last=performance.now();for(let t of n.local.values())el(t);n.finished?(Bo((Oe[0]>Oe[1]?1:-1)===At?"\u52DD\u5229":"\u6557\u5317",Oe.join("\u3000\u2212\u3000")),el({type:"end"})):n.tick<60?Bo("\u901A\u4FE1\u304C\u623B\u308A\u307E\u3057\u305F",String(Math.ceil((60-n.tick)/20)),!0):(D("curtain").hidden=!0,xn("\u5BFE\u6226\u518D\u958B",.8))}}function If(n,t=!1){if(di)return;let e;try{let i=(location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n+"?v=10";e=t?new WebSocket(i,["court-v5","seat."+Xa]):new WebSocket(i)}catch{return t?za(null):Sr("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}di=e,_0("\u63A5\u7D9A\u4E2D\u2026");for(let i of["cpuGame","make","join"])D(i).disabled=!0;Io=setTimeout(()=>{di===e&&(t?za(e):Sr(Wa.lost))},t?3800:12e3),e.onclose=()=>za(e),e.onerror=()=>{e===di&&za(e)},e.onmessage=i=>{if(e!==di)return;let s=JSON.parse(i.data);if(Array.isArray(s)){if(!Ht||Ht.finished)return;let r=s[0];if(r<Ht.tick||r>Ht.tick+15)return;Ht.remote.set(r,s),Ht.last=performance.now();return}if(s.type==="error")return Sr(Wa[s.why]||Wa.lost);s.type==="hello"&&(clearTimeout(Io),At=s.slot?-1:1,ts=s.num,document.body.classList.add("net"),D("lobby").hidden=!0,D("roomNum").hidden=D("status").hidden=!1,$("roomNum","ROOM\u3000"+ts),$("home","\u9000\u51FA"),$("kickoff","\u6E96\u5099\u5B8C\u4E86"),y0()),s.type==="lobby"&&(Ga=s.ready,Pe&&M0()),s.type==="start"&&(Xa=s.key,hy(s.teams)),s.type==="hold"&&(clearTimeout(Io),v0(s.ms,!0)),s.type==="resumed"&&ly(),s.type==="finished"&&(clearTimeout(nl),Xa="",Ga=[!1,!1],Ht&&(Ht.ended=!0,D("again").hidden=!1))}}function y0(){Te=!1,Ht=null,ii=Fe=!1,vr=!1,ue=!1,D("curtain").hidden=D("quit").hidden=!0,tn=0,ei=!1,si=!0,Cf(!1)}function M0(){let n=At===1?0:1;vr=!!Ga[n],D("draft").classList.toggle("locked",vr),$("kickoff",vr?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),$("status",Ga.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":Ga[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),$("explain",At===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function cy(){if(!ts)return Rf(!1);let n=Kn[At===1?0:1].slice(0,4);new Set(n).size===4&&el({type:"ready",team:vr?null:n})}function Bo(n,t,e=!1,i=!1){D("curtain").hidden=!1,D("curtain").classList.toggle("count",e),$("flag",n),$("countdown",t),D("again").hidden=!Ht?.ended,D("cancelQuit").hidden=!i}function hy(n){Pe=!1,Te=!0,vr=!1,D("draft").hidden=!0,D("draft").classList.remove("locked"),D("quit").hidden=!1;for(let t=0;t<2;t++)Kn[t]=[...n[t],...Os.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(At===1?0:1))),$("marker","\u81EA\u5206"),Pr=0,xe=0,cn=1,Zn=1,tn=0,Za=!1,Ha=!0,ue=Qt=!1,si=!0,ei=!1,ye=!1,Ht={attempts:0,until:0,remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},D("reset").click(),Lh(),Ho(0),Ai(),Bo(At===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(ph),ph=setInterval(Wp,10),Wp()}function uy(){if(!Ht||Ht.finished)return;Ht.finished=!0,Fe=ii=!0,clearInterval(ph),gi();let n=Oe[0]>Oe[1]?1:-1;Bo(n===At?"\u52DD\u5229":"\u6557\u5317",Oe.join("\u3000\u2212\u3000")),el({type:"end"})}function fy(n,t=!1,e=gt){if(!Ht||Ht.finished||Ht.tick<60||Ht.action||!D("curtain").hidden||ht!==At&&I!=="hit"||!["serve","hit","set","dig"].includes(I))return;if(I!=="serve"&&gt>.71){xn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let i=ht===At?Mr(I==="hit"&&n,At):null;Ht.action={a:n?2:1,stage:Pr,reserved:t,meter:I==="serve"?1+Math.round(Qn*1e3):bs(At)?1+Math.round(e*1e3):0,x:Math.round((i?.x||0)*100),z:Math.round((i?.z||0)*100),pick:Ne}}function dy(){c0();let n=Ht.action;Ht.action=null;let t=Vs(At),e=Ht.wall;return Ht.wall=0,[Ht.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??Pr,n?.reserved?1:0,n?.meter??0]}function Gp(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(Ht.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===Pr&&(s[4]&&I==="hit"&&ht!==r&&Sf(s[4],r),s[3])){let o=wt,a=Ne;wt=s[6]?{x:s[5]/100,z:s[6]/100}:null,Ne=s[7],r===ht&&I==="serve"&&s[10]>=1&&s[10]<=1001&&(Qn=(s[10]-1)/1e3);let l=bs(r),c=l&&s[10]>0?K((s[10]-1)/1e3,gt,gt+.2):gt;Rr(s[3]===2,r,!!l&&s[9]===1,c),wt=o,Ne=a}}Ht.remaining=5}function Wp(){let n=Ht;if(!n||n.finished||n.until)return;let t=performance.now();if(t-n.last>5500)return za(di);if(t-n.last>1900&&n.tick>=60&&D("curtain").hidden&&$("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=dy();n.local.set(e[0],e),el(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),zs=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i-12),n.remote.delete(i),n.tick<60){$("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(D("curtain").hidden=!0,$("flash","")),At===1?Gp(s,r):Gp(r,s)}Ho(.0076*l0()),n.remaining--,n.nextPart+=10}}finally{zs=!1}}D("cpuGame").onclick=()=>{D("lobby").hidden=!0,ei=!1,si=!0,$("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),Cf(!1)};D("make").onclick=()=>If("create");D("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};D("joinForm").onsubmit=n=>{n.preventDefault();let t=D("pin").value;/^[1-9]\d{5}$/.test(t)&&If(t)};D("home").onclick=D("homeCpu").onclick=D("leaveNow").onclick=()=>Sr();D("quit").onclick=()=>{!Ht?.finished&&!Ht?.until&&Ht.tick>=60&&Bo("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};D("cancelQuit").onclick=()=>D("curtain").hidden=!0;D("again").onclick=()=>{Ht?.ended&&y0()};D("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(ts),$("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>$("roomNum","ROOM\u3000"+ts),1050)}catch{$("roomNum",ts)}};Sr();wf(cl,!1);wr();Ho(0);ve.updateMatrixWorld();var sf=performance.now();function ka(n){ty(n-sf,n);let t=Math.max(0,Math.min(.09,(n-sf)*.001));if(sf=n,Te){Ht.finished||Ai(),requestAnimationFrame(ka);return}if(Pe){requestAnimationFrame(ka);return}if(ut){oy(t),requestAnimationFrame(ka);return}if(!Fe){if(ji>0){let e=Math.min(ji,t);t-=e,ji-=e}for(t*=(Ha?.76:1)*(ue?.85:1);t>0&&!Fe;){c0();let e=Math.min(.01,t);Ho(e*l0()),t-=e}Ai()}requestAnimationFrame(ka)}requestAnimationFrame(ka);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

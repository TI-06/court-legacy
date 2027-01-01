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
(()=>{var od=0,pu=1,ad=2;var Ta=1,ld=2,Yi=3,us=0,An=1,Si=2,ds=0,tr=1,mu=2,gu=3,xu=4,cd=5,Is=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,gd=202,xd=203,Ol=204,Bl=205,_d=206,yd=207,vd=208,Md=209,bd=210,Sd=211,Td=212,wd=213,Ed=214,rc=0,oc=1,ac=2,er=3,lc=4,cc=5,hc=6,uc=7,fc=0,Ad=1,Cd=2,ps=0,Rd=1,Id=2,Pd=3,Ld=4,Dd=5,Ud=6,Nd=7;var _u=300,ar=301,lr=302,dc=303,pc=304,wa=306,jr=1e3,Xi=1001,to=1002,bi=1003,Fd=1004;var Ea=1005;var Di=1006,mc=1007;var Zi=1008;var Ni=1009,yu=1010,vu=1011,mo=1012,gc=1013,Fs=1014,Ji=1015,go=1016,xc=1017,_c=1018,xo=1020,Mu=35902,bu=35899,Su=1021,Tu=1022,Ti=1023,eo=1026,_o=1027,wu=1028,yc=1029,Eu=1030,vc=1031;var Mc=1033,Aa=33776,Ca=33777,Ra=33778,Ia=33779,bc=35840,Sc=35841,Tc=35842,wc=35843,Ec=36196,Ac=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Zc=36285,Jc=36286;var Qo=2300,zl=2301,Nl=2302,ou=2400,au=2401,lu=2402;var Od=3200,Bd=3201;var $c=0,zd=1,ms="",Fn="srgb",nr="srgb-linear",jo="linear",Pe="srgb";var js=7680;var cu=519,kd=512,Vd=513,Hd=514,Au=515,Gd=516,Wd=517,Xd=518,qd=519,kl=35044;var Cu="300 es",Li=2e3,ta=2001;var fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nh=Math.PI/180,Vl=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function L0(n,t){return(n%t+t)%t}function Fh(n,t,e){return(1-e)*n+e*t}function Wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function De(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-a,d=l*p+c*u+h*g+f*x,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let C=Math.sqrt(S),w=Math.atan2(C,d*_);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let y=a*_;if(l=l*m+p*y,c=c*m+u*y,h=h*m+g*y,f=f*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-a*u,t[e+2]=c*g+h*u+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new V,Of=new Ze,ae=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],S=s[4],y=s[7],C=s[2],w=s[5],E=s[8];return r[0]=o*x+a*_+l*C,r[3]=o*m+a*S+l*w,r[6]=o*d+a*y+l*E,r[1]=c*x+h*_+f*C,r[4]=c*m+h*S+f*w,r[7]=c*d+h*y+f*E,r[2]=p*x+u*_+g*C,r[5]=p*m+u*S+g*w,r[8]=p*d+u*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new ae;function Ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=no("canvas");return n.style.display="block",n}var Bf={};function io(n){n in Bf||(Bf[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:t,whitePoint:i,transfer:jo,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var be=D0();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=no("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U0=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,kh=new V,Hn=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=Di,o=Zi,a=Ti,l=Ni,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Rs(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=_u;Hn.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,C=(d+1)/2,w=(h+p)/4,E=(f+x)/4,P=(g+m)/4;return S>y&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=E/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=P/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new so(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),ml.subVectors(this.max,Xo),Fr.subVectors(t.a,Xo),Or.subVectors(t.b,Xo),Br.subVectors(t.c,Xo),Ss.subVectors(Or,Fr),Ts.subVectors(Br,Or),Js.subVectors(Fr,Br);let e=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-Js.z,Js.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,Js.z,0,-Js.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-Js.y,Js.x,0];return!Vh(e,Fr,Or,Br,ml)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,Fr,Or,Br,ml))?!1:(gl.crossVectors(Ss,Ts),e=[gl.x,gl.y,gl.z],Vh(e,Fr,Or,Br,ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new V,new V,new V,new V,new V,new V,new V,new V],Ri=new V,pl=new Ps,Fr=new V,Or=new V,Br=new V,Ss=new V,Ts=new V,Js=new V,Xo=new V,ml=new V,gl=new V,$s=new V;function Vh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var F0=new Ps,qo=new V,Hh=new V,ro=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):F0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let e=qo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(Hh)),this.expandByPoint(qo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ss=new V,Gh=new V,xl=new V,ws=new V,Wh=new V,_l=new V,Xh=new V,na=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gh.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xl),a=ws.dot(this.direction),l=-ws.dot(xl),c=ws.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gh).addScaledVector(xl,p),u}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){Wh.subVectors(e,t),_l.subVectors(i,t),Xh.crossVectors(Wh,_l);let o=this.direction.dot(Xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let l=a*this.direction.dot(_l.crossVectors(ws,_l));if(l<0)return null;let c=a*this.direction.dot(Wh.cross(ws));if(c<0||l+c>o)return null;let h=-a*ws.dot(Xh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O0,t,B0)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Es.crossVectors(i,li),Es.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Es.crossVectors(i,li)),Es.normalize(),yl.crossVectors(li,Es),s[0]=Es.x,s[4]=yl.x,s[8]=li.x,s[1]=Es.y,s[5]=yl.y,s[9]=li.y,s[2]=Es.z,s[6]=yl.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],S=i[7],y=i[11],C=i[15],w=s[0],E=s[4],P=s[8],b=s[12],M=s[1],L=s[5],F=s[9],N=s[13],z=s[2],q=s[6],W=s[10],st=s[14],k=s[3],dt=s[7],ot=s[11],pt=s[15];return r[0]=o*w+a*M+l*z+c*k,r[4]=o*E+a*L+l*q+c*dt,r[8]=o*P+a*F+l*W+c*ot,r[12]=o*b+a*N+l*st+c*pt,r[1]=h*w+f*M+p*z+u*k,r[5]=h*E+f*L+p*q+u*dt,r[9]=h*P+f*F+p*W+u*ot,r[13]=h*b+f*N+p*st+u*pt,r[2]=g*w+x*M+m*z+d*k,r[6]=g*E+x*L+m*q+d*dt,r[10]=g*P+x*F+m*W+d*ot,r[14]=g*b+x*N+m*st+d*pt,r[3]=_*w+S*M+y*z+C*k,r[7]=_*E+S*L+y*q+C*dt,r[11]=_*P+S*F+y*W+C*ot,r[15]=_*b+S*N+y*st+C*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*u-i*l*u)+x*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+d*(-s*a*h-e*l*f+e*a*p+s*o*f-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=f*m*c-x*p*c+x*l*u-a*m*u-f*l*d+a*p*d,S=g*p*c-h*m*c-g*l*u+o*m*u+h*l*d-o*p*d,y=h*x*c-g*f*c+g*a*u-o*x*u-h*a*d+o*f*d,C=g*f*l-h*x*l-g*a*p+o*x*p+h*a*m-o*f*m,w=e*_+i*S+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=_*E,t[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*E,t[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*u-i*l*u)*E,t[4]=S*E,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*d+e*p*d)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*E,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*E,t[8]=y*E,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*d-e*f*d)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*E,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*E,t[12]=C*E,t[13]=(h*x*s-g*f*s+g*i*p-e*x*p-h*i*m+e*f*m)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*p+e*a*p)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,x=o*h,m=o*f,d=a*f,_=l*c,S=l*h,y=l*f,C=i.x,w=i.y,E=i.z;return s[0]=(1-(x+d))*C,s[1]=(u+y)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+S)*E,s[9]=(m-_)*E,s[10]=(1-(p+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let c=1/r,h=1/o,f=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ta)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new V,Ii=new qe,O0=new V(0,0,0),B0=new V(1,1,1),Es=new V,yl=new V,li=new V,Vf=new qe,Hf=new Ze,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z0=0,Gf=new V,kr=new Ze,rs=new qe,vl=new V,Yo=new V,k0=new V,V0=new Ze,Wf=new V(1,0,0),Xf=new V(0,1,0),qf=new V(0,0,1),Yf={type:"added"},H0={type:"removed"},Vr={type:"childadded",child:null},qh={type:"childremoved",child:null},En=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Gn,i=new Ze,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ae}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Yo,vl,this.up):rs.lookAt(vl,Yo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(rs),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H0),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,k0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};En.DEFAULT_UP=new V(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new V,os=new V,Yh=new V,as=new V,Hr=new V,Gr=new V,Zf=new V,Zh=new V,Jh=new V,$h=new V,Kh=new Je,Qh=new Je,jh=new Je,ls=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),os.subVectors(i,e),Yh.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(os),l=Pi.dot(Yh),c=os.dot(os),h=os.dot(Yh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kh.setScalar(0),Qh.setScalar(0),jh.setScalar(0),Kh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),os.subVectors(t,e),Pi.cross(os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Pi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,i),Gr.subVectors(r,i),Zh.subVectors(t,i);let l=Hr.dot(Zh),c=Gr.dot(Zh);if(l<=0&&c<=0)return e.copy(i);Jh.subVectors(t,s);let h=Hr.dot(Jh),f=Gr.dot(Jh);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Hr,o);$h.subVectors(t,r);let u=Hr.dot($h),g=Gr.dot($h);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Gr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Zf.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Zf,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(i).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function tu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=L0(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=tu(o,r,t+1/3),this.g=tu(o,r,t),this.b=tu(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=Jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return be.workingToColorSpace(Nn.copy(this),t),Math.round(_e(Nn.r*255,0,255))*65536+Math.round(_e(Nn.g*255,0,255))*256+Math.round(_e(Nn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Fn){be.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,s=Nn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Ml);let i=Fh(As.h,Ml.h,e),s=Fh(As.s,Ml.s,e),r=Fh(As.l,Ml.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new jt;jt.NAMES=Jd;var G0=0,Ui=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=tr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ol&&(i.blendSrc=this.blendSrc),this.blendDst!==Bl&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ls=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new V,bl=new qt,W0=0,mn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kl,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}};var ia=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sa=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ye=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=0,vi=new qe,eu=new En,Wr=new V,ci=new Ps,Zo=new Ps,Mn=new V,Wn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ci.min,Zo.min),ci.expandByPoint(Mn),Mn.addVectors(ci.max,Zo.max),ci.expandByPoint(Mn)):(ci.expandByPoint(Zo.min),ci.expandByPoint(Zo.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),Mn.add(Wr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new V,l[P]=new V;let c=new V,h=new V,f=new V,p=new qt,u=new qt,g=new qt,x=new V,m=new V;function d(P,b,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(L),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(x),a[b].add(x),a[M].add(x),l[P].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let M=_[P],L=M.start,F=M.count;for(let N=L,z=L+F;N<z;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new V,y=new V,C=new V,w=new V;function E(P){C.fromBufferAttribute(s,P),w.copy(C);let b=a[P];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(w,b);let L=y.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,b=_.length;P<b;++P){let M=_[P],L=M.start,F=M.count;for(let N=L,z=L+F;N<z;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new mn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new qe,Ks=new na,Sl=new ro,$f=new V,Tl=new V,wl=new V,El=new V,nu=new V,Al=new V,Kf=new V,Cl=new V,ti=class extends En{constructor(t=new Wn,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(nu.fromBufferAttribute(f,t),o?Al.addScaledVector(nu,h):Al.addScaledVector(nu.sub(e),h))}e.add(Al)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Sl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Sl,$f)===null||Ks.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,C=S;y<C;y+=3){let w=a.getX(y),E=a.getX(y+1),P=a.getX(y+2);s=Rl(this,d,t,i,c,h,f,w,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Rl(this,o,t,i,c,h,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,C=S;y<C;y+=3){let w=y,E=y+1,P=y+2;s=Rl(this,d,t,i,c,h,f,w,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=m,S=m+1,y=m+2;s=Rl(this,o,t,i,c,h,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function q0(n,t,e,i,s,r,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===us,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:n}}function Rl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Tl),n.getVertexPosition(l,wl),n.getVertexPosition(c,El);let h=q0(n,t,e,i,Tl,wl,El,Kf);if(h){let f=new V;ls.getBarycoord(Kf,Tl,wl,El,f),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,f,new qt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,f,new qt)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(Tl,wl,El,p.normal),h.face=p,h.barycoord=f}return h}var Ds=class n extends Wn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function g(x,m,d,_,S,y,C,w,E,P,b){let M=y/E,L=C/P,F=y/2,N=C/2,z=w/2,q=E+1,W=P+1,st=0,k=0,dt=new V;for(let ot=0;ot<W;ot++){let pt=ot*L-N;for(let St=0;St<q;St++){let Vt=St*M-F;dt[x]=Vt*_,dt[m]=pt*S,dt[d]=z,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[m]=0,dt[d]=w>0?1:-1,h.push(dt.x,dt.y,dt.z),f.push(St/E),f.push(1-ot/P),st+=1}}for(let ot=0;ot<P;ot++)for(let pt=0;pt<E;pt++){let St=p+pt+q*ot,Vt=p+pt+q*(ot+1),ue=p+(pt+1)+q*(ot+1),se=p+(pt+1)+q*ot;l.push(St,Vt,se),l.push(Vt,ue,se),k+=6}a.addGroup(u,k,b),u+=k,p+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function On(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function Y0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var $d={clone:cr,merge:On},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ra=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new V,Qf=new qt,jf=new qt,wn=class extends ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,jf),e.subVectors(jf,Qf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,qr=1,Xl=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let o=new wn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let a=new wn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let l=new wn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oa=class extends Hn{constructor(t=[],e=ar,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:ds});r.uniforms.tEquirect.value=e;let o=new ti(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Di),new Xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},cs=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},aa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var la=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new V,lo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,Jo=new V,Zr=new V,Jr=new V,$r=new qt,$o=new qt,Kd=new qe,Il=new V,Ko=new V,Pl=new V,td=new qt,iu=new qt,ed=new qt,ha=class extends En{constructor(t=new co){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Wn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ca(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new lo(i,3,0,!1)),Yr.setAttribute("uv",new lo(i,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new qt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ll(Il.set(-.5,-.5,0),Jr,o,Zr,s,r),Ll(Ko.set(.5,-.5,0),Jr,o,Zr,s,r),Ll(Pl.set(.5,.5,0),Jr,o,Zr,s,r),td.set(0,0),iu.set(1,0),ed.set(1,1);let a=t.ray.intersectTriangle(Il,Ko,Pl,!1,Jo);if(a===null&&(Ll(Ko.set(-.5,.5,0),Jr,o,Zr,s,r),iu.set(0,1),a=t.ray.intersectTriangle(Il,Pl,Ko,!1,Jo),a===null))return;let l=t.ray.origin.distanceTo(Jo);l<t.near||l>t.far||e.push({distance:l,point:Jo.clone(),uv:ls.getInterpolation(Jo,Il,Ko,Pl,td,iu,ed,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ll(n,t,e,i,s,r){$r.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?($o.x=r*$r.x-s*$r.y,$o.y=s*$r.x+r*$r.y):$o.copy($r),n.copy(t),n.x+=$o.x,n.y+=$o.y,n.applyMatrix4(Kd)}var su=new V,K0=new V,Q0=new ae,Mi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=su.subVectors(i,e).cross(K0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new ro,j0=new qt(.5,.5),Dl=new V,ho=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],S=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,d-g,C-_).normalize(),s[1].setComponents(c+o,u+h,d+g,C+_).normalize(),s[2].setComponents(c+a,u+f,d+x,C+S).normalize(),s[3].setComponents(c-a,u-f,d-x,C-S).normalize(),i)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,u-p,d-m,C-y).normalize();else if(s[4].setComponents(c-l,u-p,d-m,C-y).normalize(),e===Li)s[5].setComponents(c+l,u+p,d+m,C+y).normalize();else if(e===ta)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=j0.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ua=class extends Hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Hn{constructor(t,e,i=Fs,s,r,o,a=bi,l=bi,c,h=eo,f=1){if(h!==eo&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},da=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var pa=class n extends Wn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(u,2));function _(){let y=new V,C=new V,w=0,E=(e-t)/i;for(let P=0;P<=r;P++){let b=[],M=P/r,L=M*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,z=N*l+a,q=Math.sin(z),W=Math.cos(z);C.x=L*q,C.y=-M*i+m,C.z=L*W,f.push(C.x,C.y,C.z),y.set(q,E,W).normalize(),p.push(y.x,y.y,y.z),u.push(N,1-M),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=x[b][P],L=x[b+1][P],F=x[b+1][P+1],N=x[b][P+1];(t>0||b!==0)&&(h.push(M,L,N),w+=3),(e>0||b!==r-1)&&(h.push(L,F,N),w+=3)}c.addGroup(d,w,0),d+=w}function S(y){let C=g,w=new qt,E=new V,P=0,b=y===!0?t:e,M=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let z=F/s*l+a,q=Math.cos(z),W=Math.sin(z);E.x=b*W,E.y=m*M,E.z=b*q,f.push(E.x,E.y,E.z),p.push(0,M,0),w.x=q*.5+.5,w.y=W*.5*M+.5,u.push(w.x,w.y),g++}for(let F=0;F<s;F++){let N=C+F,z=L+F;y===!0?h.push(z,z+1,N):h.push(z+1,z,N),P+=3}c.addGroup(d,P,y===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var uo=class n extends Wn{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new V,p=new qt,u=new V,g=new V,x=new V,m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){let S=i+_*h*s,y=Math.sin(S),C=Math.cos(S);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*y,f.y=t[w].y,f.z=t[w].x*C,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let E=l[3*w+0]*y,P=l[3*w+1],b=l[3*w+0]*C;c.push(E,P,b)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let y=S+_*t.length,C=y,w=y+t.length,E=y+t.length+1,P=y+1;r.push(C,w,P),r.push(E,P,w)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ir=class n extends Wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*p-o;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-_,0),x.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let S=_+c*d,y=_+c*(d+1),C=_+1+c*(d+1),w=_+1+c*d;u.push(S,y,w),u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ma=class n extends Wn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new V,g=new qt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let _=d+m,S=_,y=_+i+1,C=_+i+2,w=_+1;a.push(S,y,w),a.push(y,C,w)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var sr=class n extends Wn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,p=new V,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],S=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let w=C/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(w+y,1-S),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<e;_++){let S=h[d][_+1],y=h[d][_],C=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&u.push(S,y,w),(d!==i-1||l<Math.PI)&&u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ga=class extends Ui{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var xa=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rr=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ul(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=t,a=2*e-i;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case au:o=t,l=2*i-e;break;case lu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+_*o[c+C]+S*o[l+C]+y*o[f+C];return r}},$l=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Kl=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ul(e,this.TimeBufferType),this.values=Ul(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ul(t.times,Array),values:Ul(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=zl;var Us=class extends ui{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Qo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="color";var jl=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="number";var tc=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ui{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Qo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="vector";var Fl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new nc,fo=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new WeakMap,ic=class extends fo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Kr.get(o);f===void 0&&(f=[],Kr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=no("img");function l(){h(),e&&e(this);let f=Kr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Fl.remove(`image:${t}`);let p=Kr.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(f)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var ya=class extends fo{constructor(t){super(t)}load(t,e,i,s){let r=new Hn,o=new ic(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},va=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ma=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ru=new qe,nd=new V,id=new V,hu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ba=class extends ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends hu{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sc=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pu="\\[\\]\\.:\\/",em=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",nm="[^"+Pu.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Lu),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],fu=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=fu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);var sd=new qe,Sa=class{constructor(t,e,i=0,s=1/0){this.ray=new na(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(t,e=!0,i=[]){return du(t,this,i,e),i.sort(rd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)du(t[s],this,i,e);return i.sort(rd),i}};function rd(n,t){return n.distance-t.distance}function du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)du(r[o],t,e,!0)}}function Du(n,t,e,i){let s=cm(i);switch(e){case Su:return n*t;case wu:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Eu:return n*t*2/s.components*s.byteLength;case vc:return n*t*2/s.components*s.byteLength;case Tu:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case Mc:return n*t*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case wc:return Math.max(n,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(n){switch(n){case Ni:case yu:return{byteLength:1,components:1};case mo:case vu:case go:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Fs:case gc:case Ji:return{byteLength:4,components:1};case Mu:case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:_m,alphamap_pars_fragment:ym,alphatest_fragment:vm,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Sm,batching_pars_vertex:Tm,batching_vertex:wm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:km,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:Km,envmap_physical_pars_fragment:lg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Sg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:tx,skinbase_vertex:ex,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:vx,depth_vert:Mx,depth_frag:bx,distanceRGBA_vert:Sx,distanceRGBA_frag:Tx,equirect_vert:wx,equirect_frag:Ex,linedashed_vert:Ax,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Ix,meshlambert_vert:Px,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:zx,meshphysical_frag:kx,meshtoon_vert:Vx,meshtoon_frag:Hx,points_vert:Gx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},$i={basic:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:On([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:On([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:On([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:On([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:On([vt.points,vt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:On([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:On([vt.common,vt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:On([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:On([vt.sprite,vt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:On([vt.common,vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:On([vt.lights,vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$i.physical={uniforms:On([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Kc={r:0,b:0,g:0},hr=new Gn,Jx=new qe;function $x(n,t,e,i,s,r,o){let a=new jt(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,C=g(S);C===null?d(a,l):C&&C.isColor&&(d(C,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===wa)?(h===void 0&&(h=new ti(new Ds(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:cr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hr.copy(y.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(hr)),h.material.toneMapped=be.getTransfer(C.colorSpace)!==Pe,(f!==C||p!==C.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,u=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ti(new ir(2,2),new hi({name:"BackgroundMaterial",uniforms:cr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=be.getTransfer(C.colorSpace)!==Pe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=C,p=C.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(Kc,Iu(n)),i.buffers.color.setClear(Kc.r,Kc.g,Kc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:m,dispose:_}}function Kx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(M,L,F,N,z){let q=!1,W=f(N,F,L);r!==W&&(r=W,c(r.object)),q=u(M,N,F,z),q&&g(M,N,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,L,F,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,L,F){let N=F.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let q=z[L.id];q===void 0&&(q={},z[L.id]=q);let W=q[N];return W===void 0&&(W=p(l()),q[N]=W),W}function p(M){let L=[],F=[],N=[];for(let z=0;z<e;z++)L[z]=0,F[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function u(M,L,F,N){let z=r.attributes,q=L.attributes,W=0,st=F.getAttributes();for(let k in st)if(st[k].location>=0){let ot=z[k],pt=q[k];if(pt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(M,L,F,N){let z={},q=L.attributes,W=0,st=F.getAttributes();for(let k in st)if(st[k].location>=0){let ot=q[k];ot===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),z[k]=pt,W++}r.attributes=z,r.attributesNum=W,r.index=N}function x(){let M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function m(M){d(M,0)}function d(M,L){let F=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;F[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),z[M]!==L&&(n.vertexAttribDivisor(M,L),z[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let F=0,N=L.length;F<N;F++)L[F]!==M[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function S(M,L,F,N,z,q,W){W===!0?n.vertexAttribIPointer(M,L,F,z,q):n.vertexAttribPointer(M,L,F,N,z,q)}function y(M,L,F,N){x();let z=N.attributes,q=F.getAttributes(),W=L.defaultAttributeValues;for(let st in q){let k=q[st];if(k.location>=0){let dt=z[st];if(dt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let ot=dt.normalized,pt=dt.itemSize,St=t.get(dt);if(St===void 0)continue;let Vt=St.buffer,ue=St.type,se=St.bytesPerElement,K=ue===n.INT||ue===n.UNSIGNED_INT||dt.gpuType===gc;if(dt.isInterleavedBufferAttribute){let tt=dt.data,Rt=tt.stride,Ut=dt.offset;if(tt.isInstancedInterleavedBuffer){for(let It=0;It<k.locationSize;It++)d(k.location+It,tt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let It=0;It<k.locationSize;It++)m(k.location+It);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let It=0;It<k.locationSize;It++)S(k.location+It,pt/k.locationSize,ue,ot,Rt*se,(Ut+pt/k.locationSize*It)*se,K)}else{if(dt.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)d(k.location+tt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let tt=0;tt<k.locationSize;tt++)S(k.location+tt,pt/k.locationSize,ue,ot,pt*se,pt/k.locationSize*tt*se,K)}}else if(W!==void 0){let ot=W[st];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(k.location,ot);break;case 3:n.vertexAttrib3fv(k.location,ot);break;case 4:n.vertexAttrib4fv(k.location,ot);break;default:n.vertexAttrib1fv(k.location,ot)}}}}_()}function C(){P();for(let M in i){let L=i[M];for(let F in L){let N=L[F];for(let z in N)h(N[z].object),delete N[z];delete L[F]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let F in L){let N=L[F];for(let z in N)h(N[z].object),delete N[z];delete L[F]}delete i[M.id]}function E(M){for(let L in i){let F=i[L];if(F[M.id]===void 0)continue;let N=F[M.id];for(let z in N)h(N[z].object),delete N[z];delete F[M.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Qx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ti&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ni&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ji&&!P)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function t_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Mi,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,S=_*4,y=d.clippingState||null;l.value=y,y=h(g,p,S,u);for(let C=0;C!==S;++C)y[C]=e[C];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,y=u;S!==x;++S,y+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function e_(n){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=ar:a===pc&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===pc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var vo=4,jd=[.125,.215,.35,.446,.526,.582],dr=20,Uu=new ba,tp=new jt,Nu=null,Fu=0,Ou=0,Bu=!1,fr=(1+Math.sqrt(5))/2,yo=1/fr,ep=[new V(-fr,yo,0),new V(fr,yo,0),new V(-yo,0,fr),new V(yo,0,fr),new V(0,fr,-yo),new V(0,fr,yo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],n_=new V,th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=n_}=r;Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nu,Fu,Ou),this._renderer.xr.enabled=Bu,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:go,format:Ti,colorSpace:nr,depthBuffer:!1},s=np(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(r)),this._blurMaterial=s_(r,t,e)}return s}_compileMaterial(t){let e=new ti(this._lodPlanes[0],t);this._renderer.compile(e,Uu)}_sceneToCubeUV(t,e,i,s,r){let l=new wn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(tp),f.toneMapping=ps,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Ls({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),m=new ti(new Ds,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(tp),d=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let C=this._cubeSize;Qc(s,y*C,S>2?C:0,C,C),f.setRenderTarget(s),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ti(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Uu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ti(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*dr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);let d=[],_=0;for(let E=0;E<dr;++E){let P=E/x,b=Math.exp(-P*P/2);d.push(b),E===0?_+=b:E<m&&(_+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;let y=this._sizeLods[s],C=3*y*(s>S-vo?s-S+vo:0),w=4*(this._cubeSize-y);Qc(e,C,w,3*y,2*y),l.setRenderTarget(e),l.render(f,Uu)}};function i_(n){let t=[],e=[],i=[],s=n,r=n-vo+1+jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-vo?l=jd[o-n+vo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*u),S=new Float32Array(m*g*u),y=new Float32Array(d*g*u);for(let w=0;w<u;w++){let E=w%3*2/3-1,P=w>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];_.set(b,x*g*w),S.set(p,m*g*w);let M=[w,w,w,w,w,w];y.set(M,d*g*w)}let C=new Wn;C.setAttribute("position",new mn(_,x)),C.setAttribute("uv",new mn(S,m)),C.setAttribute("faceIndex",new mn(y,d)),t.push(C),s>vo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function np(n,t,e){let i=new qi(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function s_(n,t,e){let i=new Float32Array(dr),s=new V(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function ip(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function sp(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function r_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dc||l===pc,h=l===ar||l===lr;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new th(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new th(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function o_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function a_(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let S=0,y=_.length;S<y;S+=3){let C=_[S+0],w=_[S+1],E=_[S+2];p.push(C,w,w,E,E,C)}}else if(g!==void 0){let _=g.array;x=g.version;for(let S=0,y=_.length/3-1;S<y;S+=3){let C=S+0,w=S+1,E=S+2;p.push(C,w,w,E,E,C)}}else return;let m=new(Ru(p)?sa:ia)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function l_(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*o),e.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*o,g),e.update(u,i,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=u[_]*x[_];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function c_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function h_(n,t,e){let i=new WeakMap,s=new Je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*C*4*f),E=new ea(w,y,C,f);E.type=Ji,E.needsUpdate=!0;let P=S*4;for(let M=0;M<f;M++){let L=m[M],F=d[M],N=_[M],z=y*C*4*M;for(let q=0;q<L.count;q++){let W=q*P;u===!0&&(s.fromBufferAttribute(L,q),w[z+W+0]=s.x,w[z+W+1]=s.y,w[z+W+2]=s.z,w[z+W+3]=0),g===!0&&(s.fromBufferAttribute(F,q),w[z+W+4]=s.x,w[z+W+5]=s.y,w[z+W+6]=s.z,w[z+W+7]=0),x===!0&&(s.fromBufferAttribute(N,q),w[z+W+8]=s.x,w[z+W+9]=s.y,w[z+W+10]=s.z,w[z+W+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new qt(y,C)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function u_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Sp=new Hn,rp=new fa(1,1),Tp=new ea,wp=new Wl,Ep=new oa,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function bo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nh(n,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;hp.set(i),n.uniformMatrix2fv(this.addr,!1,hp),xn(e,i)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),xn(e,i)}}function __(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),xn(e,i)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rp.compareFunction=Au,r=rp):r=Sp,e.setTexture2D(t||r,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wp,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ep,s)}function I_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tp,s)}function P_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return T_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return I_}}function L_(n,t){n.uniform1fv(this.addr,t)}function D_(n,t){let e=bo(t,this.size,2);n.uniform2fv(this.addr,e)}function U_(n,t){let e=bo(t,this.size,3);n.uniform3fv(this.addr,e)}function N_(n,t){let e=bo(t,this.size,4);n.uniform4fv(this.addr,e)}function F_(n,t){let e=bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O_(n,t){let e=bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B_(n,t){let e=bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z_(n,t){n.uniform1iv(this.addr,t)}function k_(n,t){n.uniform2iv(this.addr,t)}function V_(n,t){n.uniform3iv(this.addr,t)}function H_(n,t){n.uniform4iv(this.addr,t)}function G_(n,t){n.uniform1uiv(this.addr,t)}function W_(n,t){n.uniform2uiv(this.addr,t)}function X_(n,t){n.uniform3uiv(this.addr,t)}function q_(n,t){n.uniform4uiv(this.addr,t)}function Y_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sp,r[o])}function Z_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wp,r[o])}function J_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ep,r[o])}function $_(n,t,e){let i=this.cache,s=t.length,r=nh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tp,r[o])}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return $_}}var ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}},Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function up(n,t){n.seq.push(t),n.map[t.id]=t}function Q_(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(e,c===void 0?new ku(a,n,t):new Vu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Hu(a),up(e,f)),e=f}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j_=37297,t1=0;function e1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var dp=new ae;function n1(n){be._getMatrix(dp,be.workingColorSpace,n);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case jo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e1(n.getShaderSource(t),a)}else return r}function i1(n,t){let e=n1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s1(n,t){let e;switch(t){case Rd:e="Linear";break;case Id:e="Reinhard";break;case Pd:e="Cineon";break;case Ld:e="ACESFilmic";break;case Ud:e="AgX";break;case Nd:e="Neutral";break;case Dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new V;function r1(){be.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function a1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Pa(n){return n!==""}function mp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(n){return n.replace(c1,u1)}var h1=new Map;function u1(n,t){let e=he[t];if(e===void 0){let i=h1.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gu(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(n){return n.replace(f1,d1)}function d1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function p1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ta?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function m1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function x1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function _1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p1(e),c=m1(e),h=g1(e),f=x1(e),p=_1(e),u=o1(e),g=a1(r),x=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(m=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?he.tonemapping_pars_fragment:"",e.toneMapping!==ps?s1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,i1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Gu(o),o=mp(o,e),o=gp(o,e),a=Gu(a),a=mp(a,e),a=gp(a,e),o=xp(o),a=xp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=_+m+o,y=_+d+a,C=fp(s,s.VERTEX_SHADER,S),w=fp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(w)||"",q=F.trim(),W=N.trim(),st=z.trim(),k=!0,dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,w);else{let ot=pp(s,C,"vertex"),pt=pp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+ot+`
`+pt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||st==="")&&(dt=!1);dt&&(L.diagnostics={runnable:k,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:st,prefix:d}})}s.deleteShader(C),s.deleteShader(w),P=new Mo(s,x),b=l1(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,j_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var v1=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xu(t),e.set(t,i)),i}},Xu=class{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}};function M1(n,t,e,i,s,r,o){let a=new oo,l=new Wu,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,F,N){let z=F.fog,q=N.geometry,W=b.isMeshStandardMaterial?F.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),k=st&&st.mapping===wa?st.image.height:null,dt=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=ot!==void 0?ot.length:0,St=0;q.morphAttributes.position!==void 0&&(St=1),q.morphAttributes.normal!==void 0&&(St=2),q.morphAttributes.color!==void 0&&(St=3);let Vt,ue,se,K;if(dt){let Ie=$i[dt];Vt=Ie.vertexShader,ue=Ie.fragmentShader}else Vt=b.vertexShader,ue=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);let tt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,It=N.isBatchedMesh===!0,ee=!!b.map,en=!!b.matcap,R=!!st,pe=!!b.aoMap,Gt=!!b.lightMap,it=!!b.bumpMap,mt=!!b.normalMap,le=!!b.displacementMap,Mt=!!b.emissiveMap,Et=!!b.metalnessMap,Kt=!!b.roughnessMap,Zt=b.anisotropy>0,A=b.clearcoat>0,v=b.dispersion>0,G=b.iridescence>0,j=b.sheen>0,rt=b.transmission>0,Q=Zt&&!!b.anisotropyMap,kt=A&&!!b.clearcoatMap,xt=A&&!!b.clearcoatNormalMap,Ot=A&&!!b.clearcoatRoughnessMap,Bt=G&&!!b.iridescenceMap,ut=G&&!!b.iridescenceThicknessMap,wt=j&&!!b.sheenColorMap,$t=j&&!!b.sheenRoughnessMap,zt=!!b.specularMap,bt=!!b.specularColorMap,ce=!!b.specularIntensityMap,U=rt&&!!b.transmissionMap,ft=rt&&!!b.thicknessMap,yt=!!b.gradientMap,Dt=!!b.alphaMap,at=b.alphaTest>0,et=!!b.alphaHash,Ft=!!b.extensions,re=ps;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(re=n.toneMapping);let Fe={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:Vt,fragmentShader:ue,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:It,batchingColor:It&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:nr,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:en,envMap:R,envMapMode:R&&st.mapping,envMapCubeUVHeight:k,aoMap:pe,lightMap:Gt,bumpMap:it,normalMap:mt,displacementMap:p&&le,emissiveMap:Mt,normalMapObjectSpace:mt&&b.normalMapType===zd,normalMapTangentSpace:mt&&b.normalMapType===$c,metalnessMap:Et,roughnessMap:Kt,anisotropy:Zt,anisotropyMap:Q,clearcoat:A,clearcoatMap:kt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Ot,dispersion:v,iridescence:G,iridescenceMap:Bt,iridescenceThicknessMap:ut,sheen:j,sheenColorMap:wt,sheenRoughnessMap:$t,specularMap:zt,specularColorMap:bt,specularIntensityMap:ce,transmission:rt,transmissionMap:U,thicknessMap:ft,gradientMap:yt,opaque:b.transparent===!1&&b.blending===tr&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:at,alphaHash:et,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:pe&&x(b.aoMap.channel),lightMapUv:Gt&&x(b.lightMap.channel),bumpMapUv:it&&x(b.bumpMap.channel),normalMapUv:mt&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Mt&&x(b.emissiveMap.channel),metalnessMapUv:Et&&x(b.metalnessMap.channel),roughnessMapUv:Kt&&x(b.roughnessMap.channel),anisotropyMapUv:Q&&x(b.anisotropyMap.channel),clearcoatMapUv:kt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(b.sheenRoughnessMap.channel),specularMapUv:zt&&x(b.specularMap.channel),specularColorMapUv:bt&&x(b.specularColorMap.channel),specularIntensityMapUv:ce&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(mt||Zt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(ee||Dt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Rt,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:St,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&be.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Si,flipSided:b.side===An,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),S(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],L;if(M){let F=$i[M];L=$d.clone(F.uniforms)}else L=b.uniforms;return L}function C(b,M){let L;for(let F=0,N=h.length;F<N;F++){let z=h[F];if(z.cacheKey===M){L=z,++L.usedTimes;break}}return L===void 0&&(L=new y1(n,M,b,r),h.push(L)),L}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:P}}function b1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,u,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||S1),i.length>1&&i.sort(p||yp),s.length>1&&s.sort(p||yp)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function T1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vp,n.set(i,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function w1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new jt};break;case"SpotLight":e={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function E1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A1=0;function C1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function R1(n){let t=new w1,e=E1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new qe,o=new qe;function a(c){let h=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,_=0,S=0,y=0,C=0,w=0,E=0;c.sort(C1);for(let b=0,M=c.length;b<M;b++){let L=c[b],F=L.color,N=L.intensity,z=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*N,f+=F.g*N,p+=F.b*N;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],N);E++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,k=e.get(L);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=L.shadow.matrix,_++}i.directional[u]=W,u++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[x]=W;let st=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,st.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[x]=st.matrix,L.castShadow){let k=e.get(L);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=q,y++}x++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(F).multiplyScalar(N),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let st=L.shadow,k=e.get(L);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,k.shadowCameraNear=st.camera.near,k.shadowCameraFar=st.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=W,g++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(N),W.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[d]=W,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,P.directionalLength=u,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=E,i.version=A1++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let S=c[d];if(S.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Mp(n){let t=new R1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function I1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(n),t.set(s,[a])):r>=o.length?(a=new Mp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`;function D1(n,t,e){let i=new ho,s=new qt,r=new qt,o=new Je,a=new Yl({depthPacking:Bd}),l=new Zl,c={},h=e.maxTextureSize,f={[us]:An,[An]:us,[Si]:Si},p=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:P1,fragmentShader:L1}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Wn;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ti(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let d=this.type;this.render=function(w,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ds),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=d!==Yi&&this.type===Yi,z=d===Yi&&this.type!==Yi;for(let q=0,W=w.length;q<W;q++){let st=w[q],k=st.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let dt=k.getFrameExtents();if(s.multiply(dt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,k.mapSize.y=r.y)),k.map===null||N===!0||z===!0){let pt=this.type!==Yi?{minFilter:bi,magFilter:bi}:{};k.map!==null&&k.map.dispose(),k.map=new qi(s.x,s.y,pt),k.map.texture.name=st.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ot=k.getViewportCount();for(let pt=0;pt<ot;pt++){let St=k.getViewport(pt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),F.viewport(o),k.updateMatrices(st,pt),i=k.getFrustum(),y(E,P,k.camera,st,this.type)}k.isPointLightShadow!==!0&&this.type===Yi&&_(k,P),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,L)};function _(w,E){let P=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qi(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,P,p,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,P,u,x,null)}function S(w,E,P,b){let M=null,L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,N=E.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let q=z[N];q===void 0&&(q=M.clone(),z[N]=q,E.addEventListener("dispose",C)),M=q}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Yi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=P}return M}function y(w,E,P,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Yi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let N=t.update(w),z=w.material;if(Array.isArray(z)){let q=N.groups;for(let W=0,st=q.length;W<st;W++){let k=q[W],dt=z[k.materialIndex];if(dt&&dt.visible){let ot=S(w,dt,b,M);w.onBeforeShadow(n,w,E,P,N,ot,k),n.renderBufferDirect(P,null,N,ot,w,k),w.onAfterShadow(n,w,E,P,N,ot,k)}}}else if(z.visible){let q=S(w,z,b,M);w.onBeforeShadow(n,w,E,P,N,q,null),n.renderBufferDirect(P,null,N,q,w,null),w.onAfterShadow(n,w,E,P,N,q,null)}}let F=w.children;for(let N=0,z=F.length;N<z;N++)y(F[N],E,P,b,M)}function C(w){w.target.removeEventListener("dispose",C);for(let P in c){let b=c[P],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var U1={[rc]:oc,[ac]:hc,[lc]:uc,[er]:cc,[oc]:rc,[hc]:ac,[uc]:lc,[cc]:er};function N1(n,t){function e(){let U=!1,ft=new Je,yt=null,Dt=new Je(0,0,0,0);return{setMask:function(at){yt!==at&&!U&&(n.colorMask(at,at,at,at),yt=at)},setLocked:function(at){U=at},setClear:function(at,et,Ft,re,Fe){Fe===!0&&(at*=re,et*=re,Ft*=re),ft.set(at,et,Ft,re),Dt.equals(ft)===!1&&(n.clearColor(at,et,Ft,re),Dt.copy(ft))},reset:function(){U=!1,yt=null,Dt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,yt=null,Dt=null,at=null;return{setReversed:function(et){if(ft!==et){let Ft=t.get("EXT_clip_control");et?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ft=et;let re=at;at=null,this.setClear(re)}},getReversed:function(){return ft},setTest:function(et){et?tt(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(et){yt!==et&&!U&&(n.depthMask(et),yt=et)},setFunc:function(et){if(ft&&(et=U1[et]),Dt!==et){switch(et){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=et}},setLocked:function(et){U=et},setClear:function(et){at!==et&&(ft&&(et=1-et),n.clearDepth(et),at=et)},reset:function(){U=!1,yt=null,Dt=null,at=null,ft=!1}}}function s(){let U=!1,ft=null,yt=null,Dt=null,at=null,et=null,Ft=null,re=null,Fe=null;return{setTest:function(Ie){U||(Ie?tt(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Ie){ft!==Ie&&!U&&(n.stencilMask(Ie),ft=Ie)},setFunc:function(Ie,ns,Gi){(yt!==Ie||Dt!==ns||at!==Gi)&&(n.stencilFunc(Ie,ns,Gi),yt=Ie,Dt=ns,at=Gi)},setOp:function(Ie,ns,Gi){(et!==Ie||Ft!==ns||re!==Gi)&&(n.stencilOp(Ie,ns,Gi),et=Ie,Ft=ns,re=Gi)},setLocked:function(Ie){U=Ie},setClear:function(Ie){Fe!==Ie&&(n.clearStencil(Ie),Fe=Ie)},reset:function(){U=!1,ft=null,yt=null,Dt=null,at=null,et=null,Ft=null,re=null,Fe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,S=null,y=null,C=null,w=null,E=new jt(0,0,0),P=0,b=!1,M=null,L=null,F=null,N=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,st=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=st>=1):k.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=st>=2);let dt=null,ot={},pt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Vt=new Je().fromArray(pt),ue=new Je().fromArray(St);function se(U,ft,yt,Dt){let at=new Uint8Array(4),et=n.createTexture();n.bindTexture(U,et),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<yt;Ft++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ft+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return et}let K={};K[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(er),it(!1),mt(pu),tt(n.CULL_FACE),pe(ds);function tt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ut(U,ft){return f[U]!==ft?(n.bindFramebuffer(U,ft),f[U]=ft,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function It(U,ft){let yt=u,Dt=!1;if(U){yt=p.get(ft),yt===void 0&&(yt=[],p.set(ft,yt));let at=U.textures;if(yt.length!==at.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ft=at.length;et<Ft;et++)yt[et]=n.COLOR_ATTACHMENT0+et;yt.length=at.length,Dt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(yt)}function ee(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let en={[Is]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};en[fd]=n.MIN,en[dd]=n.MAX;let R={[pd]:n.ZERO,[md]:n.ONE,[gd]:n.SRC_COLOR,[Ol]:n.SRC_ALPHA,[bd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[xd]:n.ONE_MINUS_SRC_COLOR,[Bl]:n.ONE_MINUS_SRC_ALPHA,[Md]:n.ONE_MINUS_DST_COLOR,[yd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(U,ft,yt,Dt,at,et,Ft,re,Fe,Ie){if(U===ds){x===!0&&(Rt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),U!==cd){if(U!==m||Ie!==b){if((d!==Is||y!==Is)&&(n.blendEquation(n.FUNC_ADD),d=Is,y=Is),Ie)switch(U){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,S=null,C=null,w=null,E.set(0,0,0),P=0,m=U,b=Ie}return}at=at||ft,et=et||yt,Ft=Ft||Dt,(ft!==d||at!==y)&&(n.blendEquationSeparate(en[ft],en[at]),d=ft,y=at),(yt!==_||Dt!==S||et!==C||Ft!==w)&&(n.blendFuncSeparate(R[yt],R[Dt],R[et],R[Ft]),_=yt,S=Dt,C=et,w=Ft),(re.equals(E)===!1||Fe!==P)&&(n.blendColor(re.r,re.g,re.b,Fe),E.copy(re),P=Fe),m=U,b=!1}function Gt(U,ft){U.side===Si?Rt(n.CULL_FACE):tt(n.CULL_FACE);let yt=U.side===An;ft&&(yt=!yt),it(yt),U.blending===tr&&U.transparent===!1?pe(ds):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Dt=U.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function mt(U){U!==od?(tt(n.CULL_FACE),U!==L&&(U===pu?n.cullFace(n.BACK):U===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),L=U}function le(U){U!==F&&(W&&n.lineWidth(U),F=U)}function Mt(U,ft,yt){U?(tt(n.POLYGON_OFFSET_FILL),(N!==ft||z!==yt)&&(n.polygonOffset(ft,yt),N=ft,z=yt)):Rt(n.POLYGON_OFFSET_FILL)}function Et(U){U?tt(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Kt(U){U===void 0&&(U=n.TEXTURE0+q-1),dt!==U&&(n.activeTexture(U),dt=U)}function Zt(U,ft,yt){yt===void 0&&(dt===null?yt=n.TEXTURE0+q-1:yt=dt);let Dt=ot[yt];Dt===void 0&&(Dt={type:void 0,texture:void 0},ot[yt]=Dt),(Dt.type!==U||Dt.texture!==ft)&&(dt!==yt&&(n.activeTexture(yt),dt=yt),n.bindTexture(U,ft||K[U]),Dt.type=U,Dt.texture=ft)}function A(){let U=ot[dt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){Vt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Vt.copy(U))}function $t(U){ue.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function zt(U,ft){let yt=c.get(ft);yt===void 0&&(yt=new WeakMap,c.set(ft,yt));let Dt=yt.get(U);Dt===void 0&&(Dt=n.getUniformBlockIndex(ft,U.name),yt.set(U,Dt))}function bt(U,ft){let Dt=c.get(ft).get(U);l.get(ft)!==Dt&&(n.uniformBlockBinding(ft,Dt,U.__bindingPointIndex),l.set(ft,Dt))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},dt=null,ot={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,S=null,y=null,C=null,w=null,E=new jt(0,0,0),P=0,b=!1,M=null,L=null,F=null,N=null,z=null,Vt.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Rt,bindFramebuffer:Ut,drawBuffers:It,useProgram:ee,setBlending:pe,setMaterial:Gt,setFlipSided:it,setCullFace:mt,setLineWidth:le,setPolygonOffset:Mt,setScissorTest:Et,activeTexture:Kt,bindTexture:Zt,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:Bt,texImage3D:ut,updateUBOMapping:zt,uniformBlockBinding:bt,texStorage2D:xt,texStorage3D:Ot,texSubImage2D:j,texSubImage3D:rt,compressedTexSubImage2D:Q,compressedTexSubImage3D:kt,scissor:wt,viewport:$t,reset:ce}}function F1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return u?new OffscreenCanvas(A,v):no("canvas")}function x(A,v,G){let j=1,rt=Zt(A);if((rt.width>G||rt.height>G)&&(j=G/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(j*rt.width),kt=Math.floor(j*rt.height);f===void 0&&(f=g(Q,kt));let xt=v?g(Q,kt):f;return xt.width=Q,xt.height=kt,xt.getContext("2d").drawImage(A,0,0,Q,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+kt+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,v,G,j,rt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=v;if(v===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),v===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let kt=rt?jo:be.getTransfer(j);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=kt===Pe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,v){let G;return A?v===null||v===Fs||v===xo?G=n.DEPTH24_STENCIL8:v===Ji?G=n.DEPTH32F_STENCIL8:v===mo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fs||v===xo?G=n.DEPTH_COMPONENT24:v===Ji?G=n.DEPTH_COMPONENT32F:v===mo&&(G=n.DEPTH_COMPONENT16),G}function C(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bi&&A.minFilter!==Di?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){let v=A.target;v.removeEventListener("dispose",w),P(v),v.isVideoTexture&&h.delete(v)}function E(A){let v=A.target;v.removeEventListener("dispose",E),M(v)}function P(A){let v=i.get(A);if(v.__webglInit===void 0)return;let G=A.source,j=p.get(G);if(j){let rt=j[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(A),Object.keys(j).length===0&&p.delete(G)}i.remove(A)}function b(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let G=A.source,j=p.get(G);delete j[v.__cacheKey],o.memory.textures--}function M(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let rt=0;rt<v.__webglFramebuffer[j].length;rt++)n.deleteFramebuffer(v.__webglFramebuffer[j][rt]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=A.textures;for(let j=0,rt=G.length;j<rt;j++){let Q=i.get(G[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(A)}let L=0;function F(){L=0}function N(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function z(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function q(A,v){let G=i.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function W(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){K(G,A,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function st(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){K(G,A,v);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function k(A,v){let G=i.get(A);if(A.version>0&&G.__version!==A.version){tt(G,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let dt={[jr]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},ot={[bi]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[Di]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},pt={[kd]:n.NEVER,[qd]:n.ALWAYS,[Vd]:n.LESS,[Au]:n.LEQUAL,[Hd]:n.EQUAL,[Xd]:n.GEQUAL,[Gd]:n.GREATER,[Wd]:n.NOTEQUAL};function St(A,v){if(v.type===Ji&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Di||v.magFilter===mc||v.magFilter===Ea||v.magFilter===Zi||v.minFilter===Di||v.minFilter===mc||v.minFilter===Ea||v.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,dt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,dt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,dt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ot[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ot[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===bi||v.minFilter!==Ea&&v.minFilter!==Zi||v.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Vt(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",w));let j=v.source,rt=p.get(j);rt===void 0&&(rt={},p.set(j,rt));let Q=z(v);if(Q!==A.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[Q].usedTimes++;let kt=rt[A.__cacheKey];kt!==void 0&&(rt[A.__cacheKey].usedTimes--,kt.usedTimes===0&&b(v)),A.__cacheKey=Q,A.__webglTexture=rt[Q].texture}return G}function ue(A,v,G){return Math.floor(Math.floor(A/G)/v)}function se(A,v,G,j){let Q=A.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,j,v.data);else{Q.sort((ut,wt)=>ut.start-wt.start);let kt=0;for(let ut=1;ut<Q.length;ut++){let wt=Q[kt],$t=Q[ut],zt=wt.start+wt.count,bt=ue($t.start,v.width,4),ce=ue(wt.start,v.width,4);$t.start<=zt+1&&bt===ce&&ue($t.start+$t.count-1,v.width,4)===bt?wt.count=Math.max(wt.count,$t.start+$t.count-wt.start):(++kt,Q[kt]=$t)}Q.length=kt+1;let xt=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ut=0,wt=Q.length;ut<wt;ut++){let $t=Q[ut],zt=Math.floor($t.start/4),bt=Math.ceil($t.count/4),ce=zt%v.width,U=Math.floor(zt/v.width),ft=bt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ce,U,ft,yt,G,j,v.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function K(A,v,G){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let rt=Vt(A,v),Q=v.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+G);let kt=i.get(Q);if(Q.version!==kt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);let xt=be.getPrimaries(be.workingColorSpace),Ot=v.colorSpace===ms?null:be.getPrimaries(v.colorSpace),Bt=v.colorSpace===ms||xt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ut=x(v.image,!1,s.maxTextureSize);ut=Kt(v,ut);let wt=r.convert(v.format,v.colorSpace),$t=r.convert(v.type),zt=S(v.internalFormat,wt,$t,v.colorSpace,v.isVideoTexture);St(j,v);let bt,ce=v.mipmaps,U=v.isVideoTexture!==!0,ft=kt.__version===void 0||rt===!0,yt=Q.dataReady,Dt=C(v,ut);if(v.isDepthTexture)zt=y(v.format===_o,v.type),ft&&(U?e.texStorage2D(n.TEXTURE_2D,1,zt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,zt,ut.width,ut.height,0,wt,$t,null));else if(v.isDataTexture)if(ce.length>0){U&&ft&&e.texStorage2D(n.TEXTURE_2D,Dt,zt,ce[0].width,ce[0].height);for(let at=0,et=ce.length;at<et;at++)bt=ce[at],U?yt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,bt.width,bt.height,wt,$t,bt.data):e.texImage2D(n.TEXTURE_2D,at,zt,bt.width,bt.height,0,wt,$t,bt.data);v.generateMipmaps=!1}else U?(ft&&e.texStorage2D(n.TEXTURE_2D,Dt,zt,ut.width,ut.height),yt&&se(v,ut,wt,$t)):e.texImage2D(n.TEXTURE_2D,0,zt,ut.width,ut.height,0,wt,$t,ut.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,zt,ce[0].width,ce[0].height,ut.depth);for(let at=0,et=ce.length;at<et;at++)if(bt=ce[at],v.format!==Ti)if(wt!==null)if(U){if(yt)if(v.layerUpdates.size>0){let Ft=Du(bt.width,bt.height,v.format,v.type);for(let re of v.layerUpdates){let Fe=bt.data.subarray(re*Ft/bt.data.BYTES_PER_ELEMENT,(re+1)*Ft/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,re,bt.width,bt.height,1,wt,Fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,bt.width,bt.height,ut.depth,wt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,zt,bt.width,bt.height,ut.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,bt.width,bt.height,ut.depth,wt,$t,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,zt,bt.width,bt.height,ut.depth,0,wt,$t,bt.data)}else{U&&ft&&e.texStorage2D(n.TEXTURE_2D,Dt,zt,ce[0].width,ce[0].height);for(let at=0,et=ce.length;at<et;at++)bt=ce[at],v.format!==Ti?wt!==null?U?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?yt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,bt.width,bt.height,wt,$t,bt.data):e.texImage2D(n.TEXTURE_2D,at,zt,bt.width,bt.height,0,wt,$t,bt.data)}else if(v.isDataArrayTexture)if(U){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,zt,ut.width,ut.height,ut.depth),yt)if(v.layerUpdates.size>0){let at=Du(ut.width,ut.height,v.format,v.type);for(let et of v.layerUpdates){let Ft=ut.data.subarray(et*at/ut.data.BYTES_PER_ELEMENT,(et+1)*at/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ut.width,ut.height,1,wt,$t,Ft)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,wt,$t,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ut.width,ut.height,ut.depth,0,wt,$t,ut.data);else if(v.isData3DTexture)U?(ft&&e.texStorage3D(n.TEXTURE_3D,Dt,zt,ut.width,ut.height,ut.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,wt,$t,ut.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ut.width,ut.height,ut.depth,0,wt,$t,ut.data);else if(v.isFramebufferTexture){if(ft)if(U)e.texStorage2D(n.TEXTURE_2D,Dt,zt,ut.width,ut.height);else{let at=ut.width,et=ut.height;for(let Ft=0;Ft<Dt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,zt,at,et,0,wt,$t,null),at>>=1,et>>=1}}else if(ce.length>0){if(U&&ft){let at=Zt(ce[0]);e.texStorage2D(n.TEXTURE_2D,Dt,zt,at.width,at.height)}for(let at=0,et=ce.length;at<et;at++)bt=ce[at],U?yt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,wt,$t,bt):e.texImage2D(n.TEXTURE_2D,at,zt,wt,$t,bt);v.generateMipmaps=!1}else if(U){if(ft){let at=Zt(ut);e.texStorage2D(n.TEXTURE_2D,Dt,zt,at.width,at.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,$t,ut)}else e.texImage2D(n.TEXTURE_2D,0,zt,wt,$t,ut);m(v)&&d(j),kt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function tt(A,v,G){if(v.image.length!==6)return;let j=Vt(A,v),rt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let Q=i.get(rt);if(rt.version!==Q.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let kt=be.getPrimaries(be.workingColorSpace),xt=v.colorSpace===ms?null:be.getPrimaries(v.colorSpace),Ot=v.colorSpace===ms||kt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Bt=v.isCompressedTexture||v.image[0].isCompressedTexture,ut=v.image[0]&&v.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Bt&&!ut?wt[et]=x(v.image[et],!0,s.maxCubemapSize):wt[et]=ut?v.image[et].image:v.image[et],wt[et]=Kt(v,wt[et]);let $t=wt[0],zt=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),ce=S(v.internalFormat,zt,bt,v.colorSpace),U=v.isVideoTexture!==!0,ft=Q.__version===void 0||j===!0,yt=rt.dataReady,Dt=C(v,$t);St(n.TEXTURE_CUBE_MAP,v);let at;if(Bt){U&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ce,$t.width,$t.height);for(let et=0;et<6;et++){at=wt[et].mipmaps;for(let Ft=0;Ft<at.length;Ft++){let re=at[Ft];v.format!==Ti?zt!==null?U?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft,0,0,re.width,re.height,zt,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft,ce,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft,0,0,re.width,re.height,zt,bt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft,ce,re.width,re.height,0,zt,bt,re.data)}}}else{if(at=v.mipmaps,U&&ft){at.length>0&&Dt++;let et=Zt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ce,et.width,et.height)}for(let et=0;et<6;et++)if(ut){U?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,zt,bt,wt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ce,wt[et].width,wt[et].height,0,zt,bt,wt[et].data);for(let Ft=0;Ft<at.length;Ft++){let Fe=at[Ft].image[et].image;U?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft+1,0,0,Fe.width,Fe.height,zt,bt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft+1,ce,Fe.width,Fe.height,0,zt,bt,Fe.data)}}else{U?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt,bt,wt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ce,zt,bt,wt[et]);for(let Ft=0;Ft<at.length;Ft++){let re=at[Ft];U?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft+1,0,0,zt,bt,re.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft+1,ce,zt,bt,re.image[et])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Rt(A,v,G,j,rt,Q){let kt=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),Ot=S(G.internalFormat,kt,xt,G.colorSpace),Bt=i.get(v),ut=i.get(G);if(ut.__renderTarget=v,!Bt.__hasExternalTextures){let wt=Math.max(1,v.width>>Q),$t=Math.max(1,v.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Ot,wt,$t,v.depth,0,kt,xt,null):e.texImage2D(rt,Q,Ot,wt,$t,0,kt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,rt,ut.__webglTexture,0,le(v)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,rt,ut.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(A,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let j=v.depthTexture,rt=j&&j.isDepthTexture?j.type:null,Q=y(v.stencilBuffer,rt),kt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=le(v);Mt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,Q,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,A)}else{let j=v.textures;for(let rt=0;rt<j.length;rt++){let Q=j[rt],kt=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),Ot=S(Q.internalFormat,kt,xt,Q.colorSpace),Bt=le(v);G&&Mt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ot,v.width,v.height):Mt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ot,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let rt=j.__webglTexture,Q=le(v);if(v.depthTexture.format===eo)Mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(v.depthTexture.format===_o)Mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ee(A){let v=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",rt)};j.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=j}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let j=A.texture.mipmaps;j&&j.length>0?It(v.__webglFramebuffer[0],A):It(v.__webglFramebuffer,A)}else if(G){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),Ut(v.__webglDepthbuffer[j],A,!1);else{let rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else{let j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ut(v.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function en(A,v,G){let j=i.get(A);v!==void 0&&Rt(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ee(A)}function R(A){let v=A.texture,G=i.get(A),j=i.get(v);A.addEventListener("dispose",E);let rt=A.textures,Q=A.isWebGLCubeRenderTarget===!0,kt=rt.length>1;if(kt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Ot=0;Ot<v.mipmaps.length;Ot++)G.__webglFramebuffer[xt][Ot]=n.createFramebuffer()}else G.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<v.mipmaps.length;xt++)G.__webglFramebuffer[xt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(kt)for(let xt=0,Ot=rt.length;xt<Ot;xt++){let Bt=i.get(rt[xt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Mt(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Ot=rt[xt];G.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let Bt=r.convert(Ot.format,Ot.colorSpace),ut=r.convert(Ot.type),wt=S(Ot.internalFormat,Bt,ut,Ot.colorSpace,A.isXRRenderTarget===!0),$t=le(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,wt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),St(n.TEXTURE_CUBE_MAP,v);for(let xt=0;xt<6;xt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Rt(G.__webglFramebuffer[xt][Ot],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot);else Rt(G.__webglFramebuffer[xt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(v)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let xt=0,Ot=rt.length;xt<Ot;xt++){let Bt=rt[xt],ut=i.get(Bt),wt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(wt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),St(wt,Bt),Rt(G.__webglFramebuffer,A,Bt,n.COLOR_ATTACHMENT0+xt,wt,0),m(Bt)&&d(wt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,j.__webglTexture),St(xt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Rt(G.__webglFramebuffer[Ot],A,v,n.COLOR_ATTACHMENT0,xt,Ot);else Rt(G.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,xt,0);m(v)&&d(xt),e.unbindTexture()}A.depthBuffer&&ee(A)}function pe(A){let v=A.textures;for(let G=0,j=v.length;G<j;G++){let rt=v[G];if(m(rt)){let Q=_(A),kt=i.get(rt).__webglTexture;e.bindTexture(Q,kt),d(Q),e.unbindTexture()}}}let Gt=[],it=[];function mt(A){if(A.samples>0){if(Mt(A)===!1){let v=A.textures,G=A.width,j=A.height,rt=n.COLOR_BUFFER_BIT,Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(A),xt=v.length>1;if(xt)for(let Bt=0;Bt<v.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ot=A.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Bt=0;Bt<v.length;Bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);let ut=i.get(v[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,rt,n.NEAREST),l===!0&&(Gt.length=0,it.length=0,Gt.push(n.COLOR_ATTACHMENT0+Bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Gt.push(Q),it.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Bt=0;Bt<v.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);let ut=i.get(v[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function le(A){return Math.min(s.maxSamples,A.samples)}function Mt(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Kt(A,v){let G=A.colorSpace,j=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==nr&&G!==ms&&(be.getTransfer(G)===Pe?(j!==Ti||rt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=st,this.setTextureCube=k,this.rebindTextures=en,this.setupRenderTarget=R,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Mt}function O1(n,t){function e(i,s=ms){let r,o=be.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yu)return n.BYTE;if(i===vu)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Fs)return n.UNSIGNED_INT;if(i===Ji)return n.FLOAT;if(i===go)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===Tu)return n.RGB;if(i===Ti)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===_o)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Eu)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===Aa||i===Ca||i===Ra||i===Ia)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Sc||i===Tc||i===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Ac||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Ac)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===Zc||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hi({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ti(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new qu,d={},_=e.getContextAttributes(),S=null,y=null,C=[],w=[],E=new qt,P=null,b=new wn;b.viewport=new Je;let M=new wn;M.viewport=new Je;let L=[b,M],F=new sc,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=C[K];return tt===void 0&&(tt=new ao,C[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=C[K];return tt===void 0&&(tt=new ao,C[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=C[K];return tt===void 0&&(tt=new ao,C[K]=tt),tt.getHandSpace()};function q(K){let tt=w.indexOf(K.inputSource);if(tt===-1)return;let Rt=C[tt];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,c||o),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",st);for(let K=0;K<C.length;K++){let tt=w[K];tt!==null&&(w[K]=null,C[K].disconnect(tt))}N=null,z=null,m.reset();for(let K in d)delete d[K];t.setRenderTarget(S),u=null,p=null,f=null,s=null,y=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ut=null,It=null;_.depth&&(It=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?_o:eo,Ut=_.stencil?xo:Fs);let ee={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ee),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new qi(p.textureWidth,p.textureHeight,{format:Ti,type:Ni,depthTexture:new fa(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new qi(u.framebufferWidth,u.framebufferHeight,{format:Ti,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(K){for(let tt=0;tt<K.removed.length;tt++){let Rt=K.removed[tt],Ut=w.indexOf(Rt);Ut>=0&&(w[Ut]=null,C[Ut].disconnect(Rt))}for(let tt=0;tt<K.added.length;tt++){let Rt=K.added[tt],Ut=w.indexOf(Rt);if(Ut===-1){for(let ee=0;ee<C.length;ee++)if(ee>=w.length){w.push(Rt),Ut=ee;break}else if(w[ee]===null){w[ee]=Rt,Ut=ee;break}if(Ut===-1)break}let It=C[Ut];It&&It.connect(Rt)}}let k=new V,dt=new V;function ot(K,tt,Rt){k.setFromMatrixPosition(tt.matrixWorld),dt.setFromMatrixPosition(Rt.matrixWorld);let Ut=k.distanceTo(dt),It=tt.projectionMatrix.elements,ee=Rt.projectionMatrix.elements,en=It[14]/(It[10]-1),R=It[14]/(It[10]+1),pe=(It[9]+1)/It[5],Gt=(It[9]-1)/It[5],it=(It[8]-1)/It[0],mt=(ee[8]+1)/ee[0],le=en*it,Mt=en*mt,Et=Ut/(-it+mt),Kt=Et*-it;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Kt),K.translateZ(Et),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Zt=en+Et,A=R+Et,v=le-Kt,G=Mt+(Ut-Kt),j=pe*R/A*Zt,rt=Gt*R/A*Zt;K.projectionMatrix.makePerspective(v,G,j,rt,Zt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function pt(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,Rt=K.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),F.near=M.near=b.near=tt,F.far=M.far=b.far=Rt,(N!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,z=F.far),F.layers.mask=K.layers.mask|6,b.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Ut=K.parent,It=F.cameras;pt(F,Ut);for(let ee=0;ee<It.length;ee++)pt(It[ee],Ut);It.length===2?ot(F,b,M):F.projectionMatrix.copy(b.projectionMatrix),St(K,F,Ut)};function St(K,tt,Rt){Rt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return d[K]};let Vt=null;function ue(K,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let Rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Ut=!1;Rt.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let R=0;R<Rt.length;R++){let pe=Rt[R],Gt=null;if(u!==null)Gt=u.getViewport(pe);else{let mt=f.getViewSubImage(p,pe);Gt=mt.viewport,R===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let it=L[R];it===void 0&&(it=new wn,it.layers.enable(R),it.viewport=new Je,L[R]=it),it.matrix.fromArray(pe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),R===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(it)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let R=f.getDepthInformation(Rt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let R=0;R<Rt.length;R++){let pe=Rt[R].camera;if(pe){let Gt=d[pe];Gt||(Gt=new da,d[pe]=Gt);let it=f.getCameraImage(pe);Gt.sourceTexture=it}}}}for(let Rt=0;Rt<C.length;Rt++){let Ut=w[Rt],It=C[Rt];Ut!==null&&It!==void 0&&It.update(Ut,tt,c||o)}Vt&&Vt(K,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let se=new bp;se.setAnimationLoop(ue),this.setAnimationLoop=function(K){Vt=K},this.dispose=function(){}}},ur=new Gn,k1=new qe;function V1(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Iu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===An&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===An&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),S=_.envMap,y=_.envMapRotation;S&&(m.envMap.value=S,ur.copy(y),ur.x*=-1,ur.y*=-1,ur.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(ur)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let y=S.program;i.uniformBlockBinding(_,y)}function c(_,S){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let C=S.program;i.updateUBOMapping(_,C);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let S=f();_.__bindingPointIndex=S;let y=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let S=s[_.id],y=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,E=y.length;w<E;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=P.length;b<M;b++){let L=P[b];if(u(L,w,b,C)===!0){let F=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],z=0;for(let q=0;q<N.length;q++){let W=N[q],st=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,z),z+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,S,y,C){let w=_.value,E=S+"_"+y;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let P=C[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(_){let S=_.uniforms,y=0,C=16;for(let E=0,P=S.length;E<P;E++){let b=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,L=b.length;M<L;M++){let F=b[M],N=Array.isArray(F.value)?F.value:[F.value];for(let z=0,q=N.length;z<q;z++){let W=N[z],st=x(W),k=y%C,dt=k%st.boundary,ot=k+dt;y+=dt,ot!==0&&C-ot<st.storage&&(y+=C-ot),F.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=st.storage}}}let w=y%C;return w>0&&(y+=C-w),_.__size=y,_.__cache={},this}function x(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){let S=_.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var eh=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Fn;let w=0,E=0,P=null,b=-1,M=null,L=new Je,F=new Je,N=null,z=new jt(0),q=0,W=e.width,st=e.height,k=1,dt=null,ot=null,pt=new Je(0,0,W,st),St=new Je(0,0,W,st),Vt=!1,ue=new ho,se=!1,K=!1,tt=new qe,Rt=new V,Ut=new Je,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function en(){return P===null?k:1}let R=i;function pe(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",at,!1),R===null){let O="webgl2";if(R=pe(O,T),R===null)throw pe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,it,mt,le,Mt,Et,Kt,Zt,A,v,G,j,rt,Q,kt,xt,Ot,Bt,ut,wt,$t,zt,bt,ce;function U(){Gt=new o_(R),Gt.init(),zt=new O1(R,Gt),it=new jx(R,Gt,t,zt),mt=new N1(R,Gt),it.reversedDepthBuffer&&p&&mt.buffers.depth.setReversed(!0),le=new c_(R),Mt=new b1,Et=new F1(R,Gt,mt,Mt,it,zt,le),Kt=new e_(y),Zt=new r_(y),A=new mm(R),bt=new Kx(R,A),v=new a_(R,A,le,bt),G=new u_(R,v,A,le),ut=new h_(R,it,Et),xt=new t_(Mt),j=new M1(y,Kt,Zt,Gt,it,bt,xt),rt=new V1(y,Mt),Q=new T1,kt=new I1(Gt),Bt=new $x(y,Kt,Zt,mt,G,u,l),Ot=new D1(y,G,it),ce=new H1(R,le,it,mt),wt=new Qx(R,Gt,le),$t=new l_(R,Gt,le),le.programs=j.programs,y.capabilities=it,y.extensions=Gt,y.properties=Mt,y.renderLists=Q,y.shadowMap=Ot,y.state=mt,y.info=le}U();let ft=new Yu(y,R);this.xr=ft,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(W,st,!1))},this.getSize=function(T){return T.set(W,st)},this.setSize=function(T,O,Y=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,st=O,e.width=Math.floor(T*k),e.height=Math.floor(O*k),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(W*k,st*k).floor()},this.setDrawingBufferSize=function(T,O,Y){W=T,st=O,k=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,O,Y,Z){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,O,Y,Z),mt.viewport(L.copy(pt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(St)},this.setScissor=function(T,O,Y,Z){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,O,Y,Z),mt.scissor(F.copy(St).multiplyScalar(k).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(T){mt.setScissorTest(Vt=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let Z=0;if(T){let B=!1;if(P!==null){let ct=P.texture.format;B=ct===Mc||ct===vc||ct===yc}if(B){let ct=P.texture.type,Tt=ct===Ni||ct===Fs||ct===mo||ct===xo||ct===xc||ct===_c,Nt=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Jt=Nt.r,Qt=Nt.g,Ht=Nt.b;Tt?(g[0]=Jt,g[1]=Qt,g[2]=Ht,g[3]=Pt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Jt,x[1]=Qt,x[2]=Ht,x[3]=Pt,R.clearBufferiv(R.COLOR,0,x))}else Z|=R.COLOR_BUFFER_BIT}O&&(Z|=R.DEPTH_BUFFER_BIT),Y&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Bt.dispose(),Q.dispose(),kt.dispose(),Mt.dispose(),Kt.dispose(),Zt.dispose(),G.dispose(),bt.dispose(),ce.dispose(),j.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Gi),ft.removeEventListener("sessionend",Pf),Ys.stop()};function yt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=le.autoReset,O=Ot.enabled,Y=Ot.autoUpdate,Z=Ot.needsUpdate,B=Ot.type;U(),le.autoReset=T,Ot.enabled=O,Ot.autoUpdate=Y,Ot.needsUpdate=Z,Ot.type=B}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){let O=T.target;O.removeEventListener("dispose",et),Ft(O)}function Ft(T){re(T),Mt.remove(T)}function re(T){let O=Mt.get(T).programs;O!==void 0&&(O.forEach(function(Y){j.releaseProgram(Y)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,Z,B,ct){O===null&&(O=It);let Tt=B.isMesh&&B.matrixWorld.determinant()<0,Nt=E0(T,O,Y,Z,B);mt.setMaterial(Z,Tt);let Pt=Y.index,Jt=1;if(Z.wireframe===!0){if(Pt=v.getWireframeAttribute(Y),Pt===void 0)return;Jt=2}let Qt=Y.drawRange,Ht=Y.attributes.position,xe=Qt.start*Jt,Le=(Qt.start+Qt.count)*Jt;ct!==null&&(xe=Math.max(xe,ct.start*Jt),Le=Math.min(Le,(ct.start+ct.count)*Jt)),Pt!==null?(xe=Math.max(xe,0),Le=Math.min(Le,Pt.count)):Ht!=null&&(xe=Math.max(xe,0),Le=Math.min(Le,Ht.count));let Ke=Le-xe;if(Ke<0||Ke===1/0)return;bt.setup(B,Z,Nt,Y,Pt);let Ve,Ue=wt;if(Pt!==null&&(Ve=A.get(Pt),Ue=$t,Ue.setIndex(Ve)),B.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*en()),Ue.setMode(R.LINES)):Ue.setMode(R.TRIANGLES);else if(B.isLine){let Xt=Z.linewidth;Xt===void 0&&(Xt=1),mt.setLineWidth(Xt*en()),B.isLineSegments?Ue.setMode(R.LINES):B.isLineLoop?Ue.setMode(R.LINE_LOOP):Ue.setMode(R.LINE_STRIP)}else B.isPoints?Ue.setMode(R.POINTS):B.isSprite&&Ue.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Xt=B._multiDrawStarts,We=B._multiDrawCounts,Ee=B._multiDrawCount,oi=Pt?A.get(Pt).bytesPerElement:1,Ur=Mt.get(Z).currentProgram.getUniforms();for(let ai=0;ai<Ee;ai++)Ur.setValue(R,"_gl_DrawID",ai),Ue.render(Xt[ai]/oi,We[ai])}else if(B.isInstancedMesh)Ue.renderInstances(xe,Ke,B.count);else if(Y.isInstancedBufferGeometry){let Xt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,We=Math.min(Y.instanceCount,Xt);Ue.renderInstances(xe,Ke,We)}else Ue.render(xe,Ke)};function Fe(T,O,Y){T.transparent===!0&&T.side===Si&&T.forceSinglePass===!1?(T.side=An,T.needsUpdate=!0,dl(T,O,Y),T.side=us,T.needsUpdate=!0,dl(T,O,Y),T.side=Si):dl(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),d=kt.get(Y),d.init(O),S.push(d),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),T!==Y&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Z=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let Tt=0;Tt<ct.length;Tt++){let Nt=ct[Tt];Fe(Nt,Y,B),Z.add(Nt)}else Fe(ct,Y,B),Z.add(ct)}),d=S.pop(),Z},this.compileAsync=function(T,O,Y=null){let Z=this.compile(T,O,Y);return new Promise(B=>{function ct(){if(Z.forEach(function(Tt){Mt.get(Tt).currentProgram.isReady()&&Z.delete(Tt)}),Z.size===0){B(T);return}setTimeout(ct,10)}Gt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ie=null;function ns(T){Ie&&Ie(T)}function Gi(){Ys.stop()}function Pf(){Ys.start()}let Ys=new bp;Ys.setAnimationLoop(ns),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(T){Ie=T,ft.setAnimationLoop(T),T===null?Ys.stop():Ys.start()},ft.addEventListener("sessionstart",Gi),ft.addEventListener("sessionend",Pf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,P),d=kt.get(T,S.length),d.init(O),S.push(d),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ue.setFromProjectionMatrix(tt,Li,O.reversedDepth),K=this.localClippingEnabled,se=xt.init(this.clippingPlanes,K),m=Q.get(T,_.length),m.init(),_.push(m),ft.enabled===!0&&ft.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&Dh(ct,O,-1/0,y.sortObjects)}Dh(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(dt,ot),ee=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ee&&Bt.addToRenderList(m,T),this.info.render.frame++,se===!0&&xt.beginShadows();let Y=d.state.shadowsArray;Ot.render(Y,T,O),se===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,B=m.transmissive;if(d.setupLights(),O.isArrayCamera){let ct=O.cameras;if(B.length>0)for(let Tt=0,Nt=ct.length;Tt<Nt;Tt++){let Pt=ct[Tt];Df(Z,B,T,Pt)}ee&&Bt.render(T);for(let Tt=0,Nt=ct.length;Tt<Nt;Tt++){let Pt=ct[Tt];Lf(m,T,Pt,Pt.viewport)}}else B.length>0&&Df(Z,B,T,O),ee&&Bt.render(T),Lf(m,T,O);P!==null&&E===0&&(Et.updateMultisampleRenderTarget(P),Et.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,O),bt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],se===!0&&xt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Dh(T,O,Y,Z){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ue.intersectsSprite(T)){Z&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);let Tt=G.update(T),Nt=T.material;Nt.visible&&m.push(T,Tt,Nt,Y,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ue.intersectsObject(T))){let Tt=G.update(T),Nt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ut.copy(Tt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(Nt)){let Pt=Tt.groups;for(let Jt=0,Qt=Pt.length;Jt<Qt;Jt++){let Ht=Pt[Jt],xe=Nt[Ht.materialIndex];xe&&xe.visible&&m.push(T,Tt,xe,Y,Ut.z,Ht)}}else Nt.visible&&m.push(T,Tt,Nt,Y,Ut.z,null)}}let ct=T.children;for(let Tt=0,Nt=ct.length;Tt<Nt;Tt++)Dh(ct[Tt],O,Y,Z)}function Lf(T,O,Y,Z){let B=T.opaque,ct=T.transmissive,Tt=T.transparent;d.setupLightsView(Y),se===!0&&xt.setGlobalState(y.clippingPlanes,Y),Z&&mt.viewport(L.copy(Z)),B.length>0&&fl(B,O,Y),ct.length>0&&fl(ct,O,Y),Tt.length>0&&fl(Tt,O,Y),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Df(T,O,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new qi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?go:Ni,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let ct=d.state.transmissionRenderTarget[Z.id],Tt=Z.viewport||L;ct.setSize(Tt.z*y.transmissionResolutionScale,Tt.w*y.transmissionResolutionScale);let Nt=y.getRenderTarget(),Pt=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(z),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),ee&&Bt.render(Y);let Qt=y.toneMapping;y.toneMapping=ps;let Ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),se===!0&&xt.setGlobalState(y.clippingPlanes,Z),fl(T,Y,Z),Et.updateMultisampleRenderTarget(ct),Et.updateRenderTargetMipmap(ct),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Le=0,Ke=O.length;Le<Ke;Le++){let Ve=O[Le],Ue=Ve.object,Xt=Ve.geometry,We=Ve.material,Ee=Ve.group;if(We.side===Si&&Ue.layers.test(Z.layers)){let oi=We.side;We.side=An,We.needsUpdate=!0,Uf(Ue,Y,Z,Xt,We,Ee),We.side=oi,We.needsUpdate=!0,xe=!0}}xe===!0&&(Et.updateMultisampleRenderTarget(ct),Et.updateRenderTargetMipmap(ct))}y.setRenderTarget(Nt,Pt,Jt),y.setClearColor(z,q),Ht!==void 0&&(Z.viewport=Ht),y.toneMapping=Qt}function fl(T,O,Y){let Z=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ct=T.length;B<ct;B++){let Tt=T[B],Nt=Tt.object,Pt=Tt.geometry,Jt=Tt.group,Qt=Tt.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Nt.layers.test(Y.layers)&&Uf(Nt,O,Y,Pt,Qt,Jt)}}function Uf(T,O,Y,Z,B,ct){T.onBeforeRender(y,O,Y,Z,B,ct),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,Y,Z,T,ct),B.transparent===!0&&B.side===Si&&B.forceSinglePass===!1?(B.side=An,B.needsUpdate=!0,y.renderBufferDirect(Y,O,Z,B,T,ct),B.side=us,B.needsUpdate=!0,y.renderBufferDirect(Y,O,Z,B,T,ct),B.side=Si):y.renderBufferDirect(Y,O,Z,B,T,ct),T.onAfterRender(y,O,Y,Z,B,ct)}function dl(T,O,Y){O.isScene!==!0&&(O=It);let Z=Mt.get(T),B=d.state.lights,ct=d.state.shadowsArray,Tt=B.state.version,Nt=j.getParameters(T,B.state,ct,O,Y),Pt=j.getProgramCacheKey(Nt),Jt=Z.programs;Z.environment=T.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(T.isMeshStandardMaterial?Zt:Kt).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",et),Jt=new Map,Z.programs=Jt);let Qt=Jt.get(Pt);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===Tt)return Ff(T,Nt),Qt}else Nt.uniforms=j.getUniforms(T),T.onBeforeCompile(Nt,y),Qt=j.acquireProgram(Nt,Pt),Jt.set(Pt,Qt),Z.uniforms=Nt.uniforms;let Ht=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=xt.uniform),Ff(T,Nt),Z.needsLights=C0(T),Z.lightsStateVersion=Tt,Z.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMap.value=B.state.directionalShadowMap,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotShadowMap.value=B.state.spotShadowMap,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMap.value=B.state.pointShadowMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function Nf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Mo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ff(T,O){let Y=Mt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function E0(T,O,Y,Z,B){O.isScene!==!0&&(O=It),Et.resetTextureUnits();let ct=O.fog,Tt=Z.isMeshStandardMaterial?O.environment:null,Nt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nr,Pt=(Z.isMeshStandardMaterial?Zt:Kt).get(Z.envMap||Tt),Jt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Le=!!Y.morphAttributes.color,Ke=ps;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ke=y.toneMapping);let Ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ue=Ve!==void 0?Ve.length:0,Xt=Mt.get(Z),We=d.state.lights;if(se===!0&&(K===!0||T!==M)){let kn=T===M&&Z.id===b;xt.setState(Z,T,kn)}let Ee=!1;Z.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==We.state.version||Xt.outputColorSpace!==Nt||B.isBatchedMesh&&Xt.batching===!1||!B.isBatchedMesh&&Xt.batching===!0||B.isBatchedMesh&&Xt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Xt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Xt.instancing===!1||!B.isInstancedMesh&&Xt.instancing===!0||B.isSkinnedMesh&&Xt.skinning===!1||!B.isSkinnedMesh&&Xt.skinning===!0||B.isInstancedMesh&&Xt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Xt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Xt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Xt.instancingMorph===!1&&B.morphTexture!==null||Xt.envMap!==Pt||Z.fog===!0&&Xt.fog!==ct||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==xt.numPlanes||Xt.numIntersection!==xt.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==Qt||Xt.morphTargets!==Ht||Xt.morphNormals!==xe||Xt.morphColors!==Le||Xt.toneMapping!==Ke||Xt.morphTargetsCount!==Ue)&&(Ee=!0):(Ee=!0,Xt.__version=Z.version);let oi=Xt.currentProgram;Ee===!0&&(oi=dl(Z,O,B));let Ur=!1,ai=!1,Wo=!1,Xe=oi.getUniforms(),_i=Xt.uniforms;if(mt.useProgram(oi.program)&&(Ur=!0,ai=!0,Wo=!0),Z.id!==b&&(b=Z.id,ai=!0),Ur||M!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Xe.setValue(R,"projectionMatrix",T.projectionMatrix),Xe.setValue(R,"viewMatrix",T.matrixWorldInverse);let jn=Xe.map.cameraPosition;jn!==void 0&&jn.setValue(R,Rt.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&Xe.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Xe.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,ai=!0,Wo=!0)}if(B.isSkinnedMesh){Xe.setOptional(R,B,"bindMatrix"),Xe.setOptional(R,B,"bindMatrixInverse");let kn=B.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Xe.setValue(R,"boneTexture",kn.boneTexture,Et))}B.isBatchedMesh&&(Xe.setOptional(R,B,"batchingTexture"),Xe.setValue(R,"batchingTexture",B._matricesTexture,Et),Xe.setOptional(R,B,"batchingIdTexture"),Xe.setValue(R,"batchingIdTexture",B._indirectTexture,Et),Xe.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&Xe.setValue(R,"batchingColorTexture",B._colorsTexture,Et));let yi=Y.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ut.update(B,Y,oi),(ai||Xt.receiveShadow!==B.receiveShadow)&&(Xt.receiveShadow=B.receiveShadow,Xe.setValue(R,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(_i.envMap.value=Pt,_i.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(_i.envMapIntensity.value=O.environmentIntensity),ai&&(Xe.setValue(R,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&A0(_i,Wo),ct&&Z.fog===!0&&rt.refreshFogUniforms(_i,ct),rt.refreshMaterialUniforms(_i,Z,k,st,d.state.transmissionRenderTarget[T.id]),Mo.upload(R,Nf(Xt),_i,Et)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mo.upload(R,Nf(Xt),_i,Et),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Xe.setValue(R,"center",B.center),Xe.setValue(R,"modelViewMatrix",B.modelViewMatrix),Xe.setValue(R,"normalMatrix",B.normalMatrix),Xe.setValue(R,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let kn=Z.uniformsGroups;for(let jn=0,Uh=kn.length;jn<Uh;jn++){let Zs=kn[jn];ce.update(Zs,oi),ce.bind(Zs,oi)}}return oi}function A0(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function C0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,O,Y){let Z=Mt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Mt.get(T.texture).__webglTexture=O,Mt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=Mt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let R0=R.createFramebuffer();this.setRenderTarget=function(T,O=0,Y=0){P=T,w=O,E=Y;let Z=!0,B=null,ct=!1,Tt=!1;if(T){let Pt=Mt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Pt.__webglFramebuffer===void 0)Et.setupRenderTarget(T);else if(Pt.__hasExternalTextures)Et.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(Pt.__boundDepthTexture!==Ht){if(Ht!==null&&Mt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(T)}}let Jt=T.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Tt=!0);let Qt=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[O])?B=Qt[O][Y]:B=Qt[O],ct=!0):T.samples>0&&Et.useMultisampledRTT(T)===!1?B=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?B=Qt[Y]:B=Qt,L.copy(T.viewport),F.copy(T.scissor),N=T.scissorTest}else L.copy(pt).multiplyScalar(k).floor(),F.copy(St).multiplyScalar(k).floor(),N=Vt;if(Y!==0&&(B=R0),mt.bindFramebuffer(R.FRAMEBUFFER,B)&&Z&&mt.drawBuffers(T,B),mt.viewport(L),mt.scissor(F),mt.setScissorTest(N),ct){let Pt=Mt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,Y)}else if(Tt){let Pt=O;for(let Jt=0;Jt<T.textures.length;Jt++){let Qt=Mt.get(T.textures[Jt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Jt,Qt.__webglTexture,Y,Pt)}}else if(T!==null&&Y!==0){let Pt=Mt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,O,Y,Z,B,ct,Tt,Nt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt){mt.bindFramebuffer(R.FRAMEBUFFER,Pt);try{let Jt=T.textures[Nt],Qt=Jt.format,Ht=Jt.type;if(!it.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Z&&Y>=0&&Y<=T.height-B&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Nt),R.readPixels(O,Y,Z,B,zt.convert(Qt),zt.convert(Ht),ct))}finally{let Jt=P!==null?Mt.get(P).__webglFramebuffer:null;mt.bindFramebuffer(R.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,Z,B,ct,Tt,Nt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt)if(O>=0&&O<=T.width-Z&&Y>=0&&Y<=T.height-B){mt.bindFramebuffer(R.FRAMEBUFFER,Pt);let Jt=T.textures[Nt],Qt=Jt.format,Ht=Jt.type;if(!it.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,xe),R.bufferData(R.PIXEL_PACK_BUFFER,ct.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Nt),R.readPixels(O,Y,Z,B,zt.convert(Qt),zt.convert(Ht),0);let Le=P!==null?Mt.get(P).__webglFramebuffer:null;mt.bindFramebuffer(R.FRAMEBUFFER,Le);let Ke=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Zd(R,Ke,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,xe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ct),R.deleteBuffer(xe),R.deleteSync(Ke),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let Z=Math.pow(2,-Y),B=Math.floor(T.image.width*Z),ct=Math.floor(T.image.height*Z),Tt=O!==null?O.x:0,Nt=O!==null?O.y:0;Et.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Tt,Nt,B,ct),mt.unbindTexture()};let I0=R.createFramebuffer(),P0=R.createFramebuffer();this.copyTextureToTexture=function(T,O,Y=null,Z=null,B=0,ct=null){ct===null&&(B!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let Tt,Nt,Pt,Jt,Qt,Ht,xe,Le,Ke,Ve=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(Y!==null)Tt=Y.max.x-Y.min.x,Nt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Jt=Y.min.x,Qt=Y.min.y,Ht=Y.isBox3?Y.min.z:0;else{let yi=Math.pow(2,-B);Tt=Math.floor(Ve.width*yi),Nt=Math.floor(Ve.height*yi),T.isDataArrayTexture?Pt=Ve.depth:T.isData3DTexture?Pt=Math.floor(Ve.depth*yi):Pt=1,Jt=0,Qt=0,Ht=0}Z!==null?(xe=Z.x,Le=Z.y,Ke=Z.z):(xe=0,Le=0,Ke=0);let Ue=zt.convert(O.format),Xt=zt.convert(O.type),We;O.isData3DTexture?(Et.setTexture3D(O,0),We=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Et.setTexture2DArray(O,0),We=R.TEXTURE_2D_ARRAY):(Et.setTexture2D(O,0),We=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let Ee=R.getParameter(R.UNPACK_ROW_LENGTH),oi=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ur=R.getParameter(R.UNPACK_SKIP_PIXELS),ai=R.getParameter(R.UNPACK_SKIP_ROWS),Wo=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ve.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ve.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ht);let Xe=T.isDataArrayTexture||T.isData3DTexture,_i=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let yi=Mt.get(T),kn=Mt.get(O),jn=Mt.get(yi.__renderTarget),Uh=Mt.get(kn.__renderTarget);mt.bindFramebuffer(R.READ_FRAMEBUFFER,jn.__webglFramebuffer),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let Zs=0;Zs<Pt;Zs++)Xe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(T).__webglTexture,B,Ht+Zs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(O).__webglTexture,ct,Ke+Zs)),R.blitFramebuffer(Jt,Qt,Tt,Nt,xe,Le,Tt,Nt,R.DEPTH_BUFFER_BIT,R.NEAREST);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Mt.has(T)){let yi=Mt.get(T),kn=Mt.get(O);mt.bindFramebuffer(R.READ_FRAMEBUFFER,I0),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,P0);for(let jn=0;jn<Pt;jn++)Xe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yi.__webglTexture,B,Ht+jn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yi.__webglTexture,B),_i?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kn.__webglTexture,ct,Ke+jn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kn.__webglTexture,ct),B!==0?R.blitFramebuffer(Jt,Qt,Tt,Nt,xe,Le,Tt,Nt,R.COLOR_BUFFER_BIT,R.NEAREST):_i?R.copyTexSubImage3D(We,ct,xe,Le,Ke+jn,Jt,Qt,Tt,Nt):R.copyTexSubImage2D(We,ct,xe,Le,Jt,Qt,Tt,Nt);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _i?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(We,ct,xe,Le,Ke,Tt,Nt,Pt,Ue,Xt,Ve.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(We,ct,xe,Le,Ke,Tt,Nt,Pt,Ue,Ve.data):R.texSubImage3D(We,ct,xe,Le,Ke,Tt,Nt,Pt,Ue,Xt,Ve):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ct,xe,Le,Tt,Nt,Ue,Xt,Ve.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ct,xe,Le,Ve.width,Ve.height,Ue,Ve.data):R.texSubImage2D(R.TEXTURE_2D,ct,xe,Le,Tt,Nt,Ue,Xt,Ve);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,oi),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ur),R.pixelStorei(R.UNPACK_SKIP_ROWS,ai),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wo),ct===0&&O.generateMipmaps&&R.generateMipmap(We),mt.unbindTexture()},this.initRenderTarget=function(T){Mt.get(T).__webglFramebuffer===void 0&&Et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Et.setTextureCube(T,0):T.isData3DTexture?Et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Et.setTexture2DArray(T,0):Et.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function Ju(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Wn,c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ap(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][p]);let g=Ap(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ap(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new mn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var D=n=>document.getElementById(n),rn=Math.PI,J=(n,t,e)=>Math.min(e,Math.max(t,n)),oe=(...n)=>new V(...n),gt=(n,t,e)=>n+(t-n)*e,ii=new la,W1=new wn(43,1,.12,85),Xs=X1();function X1(){let n=D("court"),t;try{if(t=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}),t)return new eh({antialias:!0,context:t,canvas:n})}catch{let s=n.cloneNode(!1);n.replaceWith(s),n=s}let e=n.getContext("2d",{alpha:!1});if(!e)throw D("error").hidden=!1,Error("Canvas unavailable");document.body.classList.add("lite");let i=1;return{lite:!0,shadowMap:{},setPixelRatio(s){i=Math.min(2,s),this.setSize(innerWidth,innerHeight)},setSize(s,r){let o=Math.round(s*i),a=Math.round(r*i);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),e.setTransform(o/s,0,0,a/r,0,0)},render(){q1(e)}}}function q1(n){let t=innerWidth,e=innerHeight,i=Se===gf,s=(m,d,_)=>ei(oe(m,d,_)),r=(m,d=0,_=0,S=0)=>ei(oe(d,_,S).applyMatrix4(m.matrixWorld)),o=(m,d,_)=>[gt(m[0],d[0],_),gt(m[1],d[1],_)];function a(m,d,_,S){n.beginPath(),n.moveTo(...m),n.lineTo(...d),n.lineWidth=S,n.strokeStyle=_,n.stroke()}function l(m,d,_,S,y=0){n.beginPath(),n.ellipse(...m,d,_,0,0,rn*2),y?(n.lineWidth=y,n.strokeStyle=S,n.stroke()):(n.fillStyle=S,n.fill())}n.lineCap="round",n.lineJoin="round",n.fillStyle="#09677a",n.fillRect(0,0,t,e);let c=Sn.image;if(i&&c?.width){let m=Sn.repeat,d=Sn.offset;n.drawImage(c,-d.x*t/m.x,(m.y+d.y-1)*e/m.y,t/m.x,e/m.y)}else{c?.width&&n.drawImage(c,0,0,c.width,c.height*.29,0,0,t,e*.23),n.beginPath();for(let[m,d]of[[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9]])n.lineTo(...s(m,0,d));n.closePath(),n.fillStyle="#f29650",n.fill(),n.strokeStyle="white",n.lineWidth=2,n.stroke();for(let m of[-3,0,3])a(s(-4.5,0,m),s(4.5,0,m),"white",2)}let h=yn.filter(m=>m.r.visible).sort((m,d)=>i?m.x-d.x:m.z-d.z);for(let m of h){m.r.updateMatrixWorld(!0);let d=s(m.x,0,m.z),_=Math.max(7,Math.abs(d[1]-s(m.x,1,m.z)[1]));l(d,_*.55,_*.16,"#11132d45")}let f=de.position;l(s(f.x,0,f.z),6,2.5,"#11132d55");for(let m of[wo,lf,af,Cn,gr,Na,Fa,Ua,ah]){if(!m.visible)continue;let{x:d,y:_,z:S}=m.position,y=m.geometry.parameters,C=y.outerRadius*m.scale.x,w=s(d,_,S),E=i?s(d,_,S+C):s(d+C,_,S),P=Math.max(2,Math.abs(w[0]-E[0]));l(w,P,P*(i?.36:.45),"#"+m.material.color.getHexString(),Math.max(1,P*(1-y.innerRadius/y.outerRadius)))}function p(){let m=(d,_)=>s(d,_,0);if(!i){for(let d=-20;d<=20;d++)a(m(d*.25,1.45),m(d*.25,2.4),"#03163355",.8);for(let d=1.45;d<2.4;d+=.15)a(m(-5,d),m(5,d),"#03163355",.8)}for(let d of[-5.2,5.2]){a(m(d,0),m(d,2.52),"#142757",8),a(m(d,0),m(d,2.5),"#1860c6",5),a(m(d,2.4),m(d,3.2),"white",2);for(let _=0;_<4;_++)a(m(d,2.4+_*.2),m(d,2.49+_*.2),"#ef2444",2)}a(m(-5.2,2.43),m(5.2,2.43),"#10254266",4),a(m(-5.2,2.43),m(5.2,2.43),"#fff",2)}function u(m){let d=s(m.x,0,m.z),_=Math.max(9,Math.abs(d[1]-s(m.x,1,m.z)[1])*m.height),S="#0b1735",y=m.s>0?"#1458d0":"#dc2539",C=m.s>0?"#61edff":"#ffcf62",w="#"+_f[$n(m).id].toString(16),E=r(m.r),P=r(m.body,0,.46),b=r(m.body,0,.738,-.031),M=(k,dt,ot,pt)=>{a(k,dt,S,_*pt+1.15),a(k,dt,ot,_*pt)},L=m.s>0?"#0a3183":"#99162f";for(let{thigh:k,shin:dt,foot:ot}of m.legs){let pt=r(k),St=r(dt),Vt=r(ot),ue=r(ot,0,0,-.18);M(pt,St,w,.144),a(pt,o(pt,St,.4),S,_*.225),a(o(pt,St,.43),o(pt,St,.46),C,_*.184),M(St,Vt,w,.103),a(o(St,Vt,.6),Vt,"#f7fbff",_*.114),a(o(St,Vt,.55),o(St,Vt,.58),y,_*.114),a(o(pt,St,.87),o(St,Vt,.09),S,_*.158),M(Vt,ue,"white",.119),a(Vt,o(Vt,ue,.39),y,_*.078)}let F=({arm:k,fore:dt,hand:ot,u:pt})=>{let St=r(k),Vt=r(dt),ue=r(ot);M(St,Vt,w,.112),M(Vt,ue,m.n===2||m.n===3&&pt<0?S:w,.096),a(ue,r(ot,0,-.106),w,_*.095),a(St,o(St,Vt,.41),y,_*.173),a(o(St,Vt,.4),o(St,Vt,.48),C,_*.135)},N=m.arms[0].arm.matrixWorld.elements[i?12:14]>m.arms[1].arm.matrixWorld.elements[i?12:14]?0:1;F(m.arms[1-N]),a(P,b,w,_*.165);let z=o(E,P,.58);n.save(),n.translate(...E),n.rotate(Math.atan2(P[0]-E[0],E[1]-P[1]));let q=Math.max(.23,Math.hypot(P[0]-E[0],P[1]-E[1])/_);n.scale(_,_),n.beginPath(),n.moveTo(-.16,0),n.quadraticCurveTo(-.145,-q*.35,-.2,-q*.8),n.bezierCurveTo(-.237,-q-.16,.208,-q-.16,.193,-q*.91),n.quadraticCurveTo(.145,-q*.48,.169,0),n.closePath(),n.fillStyle=y,n.fill(),n.strokeStyle=S,n.lineWidth=.038,n.stroke(),n.beginPath(),n.moveTo(-.174,-q*.79),n.lineTo(-.091,-.15),n.lineTo(.135,0),n.lineTo(-.155,0),n.closePath(),n.fillStyle=L,n.fill(),n.beginPath(),n.moveTo(-.154,-q*.83),n.lineTo(-.092,-.124),n.lineTo(-.135,-.045),n.strokeStyle=C,n.lineWidth=.032,n.stroke(),n.restore(),n.font="900 "+Math.max(6,_*.24)+"px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="white",n.fillText([11,2,7,3,5,1][m.n],...z);let W=m.portrait.material,st=W.map;st?.image?(n.save(),n.translate(...b),n.rotate(-W.rotation),st.repeat.x<0&&n.scale(-1,1),n.drawImage(st.image,-_*.243,-_*.257,_*.486,_*.514),n.restore()):(l(b,_*.15,_*.18,w),l([b[0],b[1]-_*.12],_*.16,_*.09,S)),F(m.arms[N])}i&&p();for(let m of h)(i||m.z<0)&&u(m);if(!i){p();for(let m of h)m.z>=0&&u(m)}let g=ei(f),x=Math.max(4,e*.014);n.save(),n.translate(...g),n.rotate(de.rotation.x),l([0,0],x,x,"#ffe04d"),l([0,0],x,x,"#0b1840",1.2);for(let m=0;m<3;m++)n.rotate(2*rn/3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(x*.3,-x*.6,0,-x*.85),n.lineWidth=x*.31,n.strokeStyle=m===0?"white":"#174dbc",n.stroke();n.restore()}var gf=new wn(36,1,.15,90),Se=gf;ii.background=new jt(1055280);ii.fog=new aa(2437196,.004);var ys=new po(16772569,2.05);ys.position.set(-6,14,4);var Yp=new po(10803967,1.6);Yp.position.set(4,6,-6);ii.add(ys,Yp,new Ma(16448255,16768974,1.53));function wi(n=ii,t=0,e=0,i=0){let s=new cs;return n.add(s),s.position.set(t,e,i),s}function vs(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ua(i);return s.colorSpace=Fn,s.anisotropy=4,s}var il=n=>new Ls({color:n}),ko=(n,t=!1)=>new Ls({map:n,transparent:t,depthWrite:!t,side:Si}),$u=new Map;function Zp(n){return n.isMaterial?n:($u.has(n)||$u.set(n,new rr({color:n})),$u.get(n))}var Y1=new Ds,Z1=new sr(1,8,6),Jp=new sr(1,6,4),J1=new ir(1,1);function gi(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new ti(t,Zp(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Xn=(n,t,e,i,s,r,o,a)=>gi(n,Y1,t,e,i,s,r,o,a),bn=(n,t,e,i,s,r,o,a)=>gi(n,Math.max(r,o,a)<.082?Jp:Z1,t,e,i,s,r,o,a),Ha=(n,t,e,i,s,r,o)=>gi(n,J1,t,e,i,s,r,o),sl=(n,t,e,i,s,r,o)=>{let a=Ha(n,t,e,i,s,r,o);return a.rotation.x=-rn/2,a};function $p(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)gi(n,Ju(i),e)}var rf=415,Bn=()=>(rf=Math.imul(1664525,rf)+1013904223>>>0)/4294967296,fi=wi();function Da(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return ko(vs(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var $1=Xs.lite?null:vs(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+Bn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=Bn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*Bn(),o,.004,Bn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*rn/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});sl(fi,ko($1),0,0,0,20,30);var Sn=new ya().load("/g0.webp");Sn.colorSpace=Fn;Sn.wrapS=to;Sn.wrapT=Xi;var xf=fi.children[0];fi.remove(xf);ii.add(xf);var K1=new ga({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),Kp=sl(ii,K1,0,.008,0,20,30);Kp.receiveShadow=!0;Xs.shadowMap.enabled=!0;Xs.shadowMap.type=Ta;ys.castShadow=!0;ys.position.set(-5,18,8);Object.assign(ys.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});ys.shadow.mapSize.set(1024,1024);ys.shadow.bias=-4e-4;ys.shadow.normalBias=.012;ys.shadow.radius=1.65;function Q1(n){let t=lt||Re||!Te&&n>1.1;Se=t?gf:W1,xf.visible=!t,Kp.visible=Xs.shadowMap.enabled=!t&&Ei!=="light";for(let a=0;a<4;a++)ii.getObjectByName("wall"+a).visible=!t&&a!==3;if(ii.background=t?Sn:new jt(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;Sn.repeat.set(s,1),Sn.offset.set((1-s)/2,0),Se.position.set(31,17.2,0),Se.lookAt(0,0,0),Se.updateMatrixWorld();let r=Se.position.length();Se.aspect=n,Se.fov=2*Math.atan(i/r)*180/rn,Se.updateProjectionMatrix();let o=Se.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),!0}var j1=[Da("///  COURT LEGACY","#fff","#12284c"),Da("SKYLINE","#142849","#e7ffff"),Da("V  /  LEAGUE","#fff","#075bab"),Da("APEX   SPORT","#fff","#ef4b33")],Cp=il(10091263),Ya=il(16252927),Rp=il(1451065),ty=vs(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*rn),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+Bn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),Bn()<.11))continue;let c=o-40-Bn()*14,h=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(Bn()*8)];i(l,o-20,15,21,h),i(l,c+6,10,12,Bn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),Bn()<.23&&(n.fillStyle=h,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),ey=ko(ty),ny=Da("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=wi();t.name="wall"+n,t.rotation.y=n===0?0:n===1?rn/2:n===2?-rn/2:rn;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Xn(t,1124934,4*i,.47,e,4,.95,.24),Ha(t,j1[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Xn(t,Rp,0,.75,e-1,38,1.5,.4),Xn(t,Cp,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=Ha(t,ey,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Xn(t,Rp,0,9.3,e-8.1,42,6,.4),Xn(t,Cp,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Xn(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Xn(t,Ya,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&Ha(t,ny,i*2.6,6.84,e-7.18,9.85,1.04);$p(t)}var iy=vs(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});Ha(fi,ko(iy,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Xn(fi,1132167,n*5.22,1.31,0,.27,2.62,.32),Xn(fi,1200841,5.22*n,.99,0,.35,1.99,.34),Xn(fi,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Xn(fi,931990,5.22*n,t,0,.37,.04,.355);Xn(fi,Ya,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Xn(fi,t%2?Ya:il(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Xn(fi,Ya,0,2.4,0,10.4,.065,.055);Xn(fi,Ya,0,1.44,0,10.4,.028,.026);$p(fi);var Qp=ko(vs(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),sy=(n,t,e)=>new pa(n,t,e,8);function Ku(n,t,e,i,s,r,o,a,l=1){return gi(n,sy(r,o,a),t,e,i,s,1,1,l)}var Eh=new rr({vertexColors:!0});Eh.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.48+.43*smoothstep(.585,.82,l)+.29*smoothstep(.88,1.115,l)+.26*smoothstep(1.24,1.52,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.82)+rim*vec3(.063,.093,.15);
#include <opaque_fragment>`);var jp=new hi({side:An,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0075,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function Qu(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);if(s.index&&(s=s.toNonIndexed()),!s.attributes.color){let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new mn(r,3))}t.push(s),n.remove(i)}if(!t.length)return;let e=Ju(t);gi(n,e,Eh).castShadow=!0,gi(n,e,jp)}var Os=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),Kn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],ry=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],pr=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],$n=n=>Os[Kn[n.s===1?0:1][n.n]],Ro=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],ve=(n,t)=>!lt&&n&&$n(n).id===t;function Rn(n){!lt&&lh(n.s)&&(_h=$n(n).name.split(" ")[0]+"\u3000/\u3000"+Ro[$n(n).id][0],Oo=ge+.87)}function we(n,t){return lt||!n?0:($n(n).v[t]-80)/20}var _f=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function oy(n){if(n.worn===$n(n).id)return;n.worn=$n(n).id;let t=$n(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*we(n,0)),e,e*1.115);let i=new jt(_f[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0,n.facing=void 0,n.faceAt=void 0}function ay(n,t){let e=[],i=new jt(t);return n.traverse(s=>{if(s.material!==Eh)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var Ne=!0,tn=0,In=0,yf=1,rl=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],ly=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],Tn=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],uh=[],cy=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),hy=["/g1.webp","/g2.webp","/g3.webp"],VS=Promise.all(hy.map(cy)).then(async n=>{for(let t=0;t<20;t++){t&&t%2===0&&await new Promise(i=>setTimeout(i,0));let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=vs(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let h=c.getImageData(0,0,144,144),f=h.data;for(let p=0;p<f.length;p+=4){let u=f[p+1]-Math.max(f[p],f[p+2]);u>12&&(f[p+3]=Math.max(0,255-(u-12)*4),f[p+1]=Math.max(f[p],f[p+2]))}c.putImageData(h,0,0)});a.minFilter=Zi;let l=a.clone();l.wrapS=jr,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}uh.push(e),cn===t&&Ne&&M0()}Ne||Ci()}),ih=oe(),uy=oe(),So=oe(),To=oe(),Ip=oe(),fy=new Ze;function dy(n){if(Math.abs(n.z)>1.64)return;let{r:t,body:e,s:i}=n;To.set(0,.738,-.031).applyQuaternion(e.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let s=.29*n.height+.064,r=i*To.z,o=s-i*t.position.z;if(r>=o+.07)return;let a=Math.hypot(To.y,r),l=o+.07*nt(-.07,.07,r-o),c=Math.asin(J(l/Math.max(.001,a),-.999,.999))-Math.atan2(r,To.y);if(c>0){let h=t.rotation.y;Ip.set(i*Math.cos(h),0,i*Math.sin(h)),e.quaternion.premultiply(fy.setFromAxisAngle(Ip,c)),To.set(0,.738,-.031).applyQuaternion(e.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let f=o-i*To.z;f>0&&(t.position.z+=i*f,n.shade.position.z=t.position.z)}}function py(n){if(uh.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;ih.set(-Math.sin(r),0,-Math.cos(r)),So.copy(Se.position).sub(uy.set(n.x,1,n.z)),So.y=0,So.normalize();let o=ih.x*So.z-ih.z*So.x,a=So.dot(ih);(n.facing===void 0||Math.abs(o)>.16)&&(n.facing=o<0);let l=n.facing,c=a>.39?0:a>-.33?1:a>-.84?2:3;n.col!==void 0&&Math.abs(a-[.39,-.33,-.84][Math.min(n.col,c)])<.066&&(c=n.col),n.col=c;let h=s.material,f=$n(n).id;h.map||(h.needsUpdate=!0);let p=c===0?0:c===3?2:1;h.map=uh[f][p*2+Number(l)];let u=J((de.position.y-1.7)/Math.max(2.3,Ge(n,de.position.x,de.position.z)),-.23,.45),g=e.rotation.x*.42+u+.076;n.run&&(g+=(.17-.27*nt(-.09,.12,n.run.time))*nt(-.45,-.27,n.run.time)*(1-nt(.23,.38,n.run.time)));let x=(l?-1:1)*g*(c===3?.12:c===0?.72:1),m=ge-n.faceAt;h.rotation=m>=0&&m<.2?gt(h.rotation,x,1-Math.exp(-m*24)):x,n.faceAt=ge,s.position.set(0,.738,-.031)}function my(n,t,e,i,s){let r=t===4,o=new jt(i),a=vs(512,512,(u,g,x)=>{u.fillStyle="#"+o.getHexString(),u.fillRect(0,0,g,x);let m=(y,...C)=>{u.beginPath();for(let w=0;w<C.length;w+=2)u.lineTo(C[w],C[w+1]);u.closePath(),u.fillStyle=y,u.fill()},d=e>0?"#50e6ff":"#ffcd67",_=e>0?"#0b266e":"#8f1530",S=u.createLinearGradient(0,0,0,x);S.addColorStop(0,"#ffffff44"),S.addColorStop(.4,"#ffffff00"),S.addColorStop(1,"#07103e77"),u.fillStyle=S,u.fillRect(0,0,g,x);for(let y of[128,384])u.save(),u.translate(y,0),m("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),m(_,-48,0,-48,194,-24,359,-43,511,45,511,27,384,49,170,45,0),m(d,-38,4,-26,148,15,257,-12,479,25,364,36,211,7,114,33,4),m("#ffffffdf",-46,84,-19,222,-34,427,-12,318,-7,235),m(d,-8,475,12,377,16,408),u.fillStyle=_,u.fillRect(-22,94,44,99),u.textAlign="center",u.fillStyle="white",u.font="900 70px Arial",u.fillText([11,2,7,3,5,1][t],0,169,39),m(d,22,194,44,99,57,76,26,202,15,320),m("#ffffff8c",-58,11,-45,18,-35,102),m("#16294a80",-64,440,4,375,-16,419,-49,464),u.restore();for(let y of[0,256,512]){u.save(),u.translate(y,0);for(let C of[1,-1])u.save(),u.scale(C,1),m(d,23,25,97,49,105,66,35,41),m("#08153668",95,91,70,158,50,190,76,172),m("#09154169",95,184,45,256,97,202),m("#05123a80",110,274,50,391,-7,422,74,362),m("#05123a63",99,328,87,393,17,464,100,415),m("#f4faff73",28,430,96,385,87,401),m("#ffffff65",45,116,66,56,73,78),m("#07183859",96,456,-8,491,55,468),u.restore();u.fillStyle=r&&e>0?"#103574":"white",u.textAlign="center",u.font="900 32px Arial",u.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),u.lineWidth=9,u.strokeStyle=_,u.font="900 211px Arial",u.strokeText([11,2,7,3,5,1][t],0,334,135),u.fillText([11,2,7,3,5,1][t],0,334,135),m(_,-61,0,0,82,61,0),m(d,-48,0,0,60,48,0),m("#091536",-30,0,0,38,30,0),u.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new uo(l.map(([u,g])=>new qt(u,g)),20),h=c.attributes.position,f=c.attributes.uv;for(let u=0;u<h.count;u++){let g=h.getX(u),x=h.getY(u),m=h.getZ(u);f.setY(u,(x+.015)/.571),m*=.715+.061*Math.sin(22*x+3*g)*J((.24-x)*7,0,1),h.setXYZ(u,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),m)}c.computeVertexNormals();let p=new rr({map:a});p.onBeforeCompile=Eh.onBeforeCompile,gi(n,c,p).castShadow=!0,gi(n,c,jp)}function sh(n,t,e=1,i=10){let s=t.map(([c,h])=>new qt(h,c)),r=new uo(s,i).toNonIndexed(),o=new Float32Array(r.attributes.position.count*3),a=t.map(c=>Zp(c[2]).color),l=t.length-1;for(let c=0;c<o.length/3;c++){let h=Math.floor(c/6)%l;a[h].toArray(o,3*c)}r.setAttribute("color",new mn(o,3)),gi(n,r,t[0][2],0,0,0,1,1,e)}function gy(n,t,e,i){let s=wi(),r=wi(s),o=wi(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1397963:14426936,h=t===4?2313114:15922943,f=n>0?727870:2365748,p=wi(r),u=new ha(new co({alphaTest:.16,transparent:!1,alphaToCoverage:!0,depthWrite:!0,fog:!1}));u.scale.set(.447,.468,1),u.visible=!1,r.add(u),Ku(p,a,0,.598,0,.069,.078,.155),Ku(p,h,0,.555,0,.089,.116,.032,.84),bn(p,f,0,-.035,0,.177,.121,.128),bn(o,a,0,0,-.01,.111,.138,.111),bn(o,l,0,.064,.003,.12,.101,.128),bn(o,l,0,.009,.061,.11,.107,.069);for(let d=0;d<9;d++)bn(o,l,(Bn()-.5)*.158,.123+Bn()*.035,(Bn()-.5)*.146,.045,.043,.06).rotation.z=Bn()-.5;for(let d=0;d<13;d++){let _=d*2.4+.14*t,S=d%3===0?.138:.102,y=Ku(o,d%3===1?l+1052952:l,Math.sin(_)*.082,.1+Bn()*.036,Math.cos(_)*.087,.002,.048,S);y.rotation.z=-Math.sin(_)*.95+.21,y.rotation.x=Math.cos(_)*.95}o.scale.setScalar(1.17),bn(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let d of[-1,1]){bn(o,a,d*.108,-.008,0,.02,.036,.024),bn(o,16777215,d*.043,.001,-.113,.024,.013,.007),bn(o,1451064,d*.042,0,-.12,.012,.015,.005),bn(o,l,d*.043,.021,-.119,.025,.006,.007).rotation.z=.21*d;let _=wi(r,d*.196,.46,0),S=wi(_,0,-.305,0),y=n>0?4255231:16762194,C=t%3===2||t===3&&d<0;sh(_,[[-.351,0,a],[-.332,.04,a],[-.287,.049,a],[-.214,.061,a],[-.152,.066,a],[-.149,.078,y],[-.131,.082,h],[-.117,.082,c],[-.045,.092,c],[.018,.095,c],[.056,.075,c],[.083,.036,c],[.09,0,c]],1.02);let w=C?f:a;sh(S,[[-.295,.018,a],[-.267,.036,h],[-.236,.04,C?y:w],[-.222,.042,w],[-.135,.053,w],[-.076,.062,w],[-.034,.057,w],[.001,.046,w],[.032,.022,w]],1.02,9);let E=wi(S,0,-.276,0);bn(E,a,0,-.049,-.005,.048,.082,.032);for(let L=0;L<4;L++){let F=gi(E,Jp,a,(L-1.5)*.019,-.111,0,.011,.04-Math.abs(L-1.5)*.004,.012);F.rotation.z=(L-1.5)*.105}bn(E,a,-d*.04,-.06,-.01,.016,.041,.018).rotation.z=-d*.55;let P=wi(s,d*.096,-.016,0),b=wi(P,0,-.436,0);sh(P,[[-.514,0,f],[-.489,.062,f],[-.443,.076,f],[-.394,.077,3425893],[-.376,.074,f],[-.354,.069,a],[-.295,.082,a],[-.226,.092,a],[-.218,.109,y],[-.205,.111,f],[-.18,.112,f],[-.09,.119,f],[-.007,.12,f],[.066,.073,f],[.084,0,f]],1.145),sh(b,[[-.415,.039,15857407],[-.34,.047,15857407],[-.274,.057,c],[-.254,.06,h],[-.239,.061,c],[-.222,.061,a],[-.158,.066,a],[-.113,.074,a],[-.067,.065,f],[-.049,.068,f],[0,.073,f],[.042,.034,f]],1.1);let M=wi(b,0,-.413,0);bn(M,16186367,0,.008,-.054,.071,.066,.143),bn(M,f,0,-.034,-.056,.074,.031,.15),bn(M,c,0,.026,.028,.072,.053,.064),bn(M,h,0,.035,-.035,.071,.038,.064),bn(M,y,0,-.035,-.067,.075,.017,.147),bn(M,c,d*.062,.008,-.074,.014,.019,.071).rotation.x=-.44;for(let L of[_,S,E,P,b,M])Qu(L);g.push({arm:_,fore:S,hand:E,u:d}),x.push({thigh:P,shin:b,foot:M,u:d})}Qu(p),Qu(o),my(p,t,n,c,h);let m=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(m*1.115,m,m*1.13),{r:s,body:r,head:o,portrait:u,arms:g,legs:x,paint:ay(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:m,shade:sl(ii,Qp,e,.014,i,1.48,.92),step:Bn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}rf=415;var yn=[];for(let n of[1,-1])for(let t=0;t<6;t++)yn.push(gy(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var xs,Ao=!0,of;function vf(){if(Ao)try{if(!xs){xs=new AudioContext,of=xs.createBuffer(1,xs.sampleRate,xs.sampleRate);let n=of.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}xs.state==="suspended"&&xs.resume()}catch{}}addEventListener("pointerdown",vf,{capture:!0});addEventListener("keydown",vf,{capture:!0});function es(n){if(!xs||!Ao||lt)return;let t=xs,e=t.currentTime;function i(a,l,c,h=1,f=0,p=1){let u=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),m=e+f;u.buffer=of,u.loop=!0,g.type="bandpass",g.Q.value=p,g.frequency.setValueAtTime(a,m),g.frequency.exponentialRampToValueAtTime(a*h,m+l),x.gain.setValueAtTime(1e-4,m),x.gain.exponentialRampToValueAtTime(c,m+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,m+l),u.connect(g).connect(x).connect(t.destination),u.start(m),u.stop(m+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="winner"){i(260,.185,.39,.42,0,1.8),i(1220,.28,.17,1.54,.075,.65),i(1950,.46,.098,.91,.17,.86);return}if(n==="floor"){i(390,.21,.34,.38,0,2),i(1600,.075,.3,.3);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}if(n==="clean"){i(3500,.055,.29,.44,0,.9),i(670,.128,.24,.33,.004,1.55),i(1450,.18,.085,.67,.064,1.3);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var me=null,xy=[],ji=0,sn=1,Ga=!0,mr=D("effects"),Mf=mr.getContext("2d");function gs(n,t){es(n);let e=n==="smash"||n==="block";me={pos:de.position.clone(),c:t>0?"#47edff":"#ff7948",t:ge,big:e},e&&!lt&&(ji=.013)}var _y=oe();function ei(n){let t=_y.copy(n).project(Se);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}var Pp=matchMedia("(prefers-reduced-motion: reduce)"),yy=oe();function vy(n,t,e,i,s){let r=1-s;n.save(),n.translate(t,e),n.scale(i,i),n.globalAlpha=r*r,n.fillStyle="#fff8bf",n.beginPath();for(let o=-4;o<=4;o++){let a=o*12,l=-11-(4-Math.abs(o))*6-(o%2?13:0),c=(o%2?.84:1.18)+s;n.moveTo(a*s*.85-2,l*s),n.lineTo(a*c,l*c),n.lineTo(a*s*.85+2,l*s)}n.fill(),n.restore()}function My(){let n=Mf,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(I==="serve"||I==="point"||!X)&&(xy.length=0);let[s,r]=ei(de.position);if(X&&I!=="point"){let h=[s,r];n.lineCap="round";let f=X.through,p=yy,u=f?f.original:X,g=f&&I==="fall"?u.d+X.t:X.t,x=f&&g>=f.crossAt&&!Pp.matches;if(x){let m=Math.max(0,(g-.144)/u.d);p.lerpVectors(u.from,u.to,m),p.y+=4.905*u.d*u.d*m*(1-m)*u.gravity;let[d,_]=ei(p),S=s-d,y=r-_,C=i/Math.max(1,Math.hypot(S,y));n.fillStyle="#ffd45d",n.globalAlpha=.88,n.beginPath();for(let w=-1;w<=1;w+=2){let E=-w*y*C,P=w*S*C;n.moveTo(s-.12*S+4*E,r-.12*y+4*P),n.lineTo(s-.28*S+9*E,r-.28*y+9*P),n.lineTo(d+15*E,_+15*P)}n.fill()}for(let m=1;m<=13;m++){let d=(g-m*(x?.012:.009))/u.d;if(d<0)break;p.lerpVectors(u.from,u.to,d),p.y+=4.905*u.d*u.d*d*(1-d)*u.gravity;let _=ei(p);if(x&&(s-h[0])**2+(r-h[1])**2<(12*i)**2){h=_;continue}n.globalAlpha=(x?.93:me?.clean&&ge-me.t<.22?.77:.48)*(1-m/14),n.strokeStyle=x?m<4?"#fffde0":"#ffbd2c":I==="dig"?ht<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-m)),n.beginPath(),n.moveTo(...h),n.lineTo(..._),n.stroke(),h=_}n.globalAlpha=1}if(I==="hit"&&ht===Lt&&Hi()&&Cn.visible){let h=ei(X.to),f=ei(Cn.position),p=Ir(),u=p&&!p.done,g=u?p.soft:At?.soft??Qi()?.soft,x=Cr(Cn.position.x,Cn.position.z)>0?"#ff4357":g?"#41ffed":"#ffdf48";n.save(),(u||Qi())&&(n.strokeStyle=x,n.globalAlpha=u?.8:.48,n.setLineDash([4,6]),n.lineWidth=1.65,n.beginPath(),n.moveTo(...h),n.lineTo(...f),n.stroke(),n.setLineDash([])),n.globalAlpha=.92;let m=J(t*.025,14,26);n.beginPath();for(let d of[-1,1]){let _=f[0]+d*m,S=f[1];n.moveTo(_+4*d,S-3),n.lineTo(_,S),n.lineTo(_+4*d,S+3)}n.strokeStyle="#12234cb5",n.lineWidth=3.6,n.stroke(),n.strokeStyle=x,n.lineWidth=1.9,n.stroke(),n.restore()}if(nv(),lt&&hn===3&&xv(n),!lt&&!Te&&I==="hit"&&H.jump>.15){let[h,f]=ei(oe(H.x,H.jump+1.48,H.z)),p=H.s*i;n.save(),n.globalAlpha=Math.min(.78,H.jump),n.strokeStyle=H.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let u=0;u<4;u++)n.lineWidth=i*(1.3+u*.55),n.beginPath(),n.moveTo(h-20*p,f+u*8*i),n.quadraticCurveTo(h-(39+u*6)*p,f+(u*13+6)*i,h-(57+u*8)*p,f+(u*13+49)*i),n.stroke();n.restore()}if(!me||lt)return;if(me.ground){let h=(ge-me.t)/.36;if(h>=1)return;let[f,p]=ei(me.pos);n.save(),n.globalAlpha=(1-h)**2,n.lineWidth=3.5*i,n.strokeStyle="#ffe878",n.beginPath(),n.ellipse(f,p,(12+h*84)*i,(6+h*36)*i,0,0,2*rn),n.stroke(),n.restore(),me.lane&&!Pp.matches&&vy(n,f,p,i,h);return}let o=(ge-me.t)/(me.big?.29:.18);if(o>=1)return;let[a,l]=ei(me.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=me.clean?"#fff5ab":me.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(me.big?68:32),0,2*rn),n.stroke();let c=me.big?16:10;for(let h=0;h<c;h++){n.rotate(2*rn/c);let f=(me.big?44:15)*i*(.54+Math.sin(h*21)**2)*(.5+o);n.fillStyle=h%3?me.c:"#fff",n.beginPath(),n.moveTo(f,-2*i),n.lineTo(f*(1.6+Math.cos(h*7)*.59),0),n.lineTo(f,2*i),n.fill()}if(me.big&&!lt){n.globalAlpha=.35*(1-o),n.fillStyle="#fff",n.beginPath();for(let h=0;h<46;h++){n.rotate(2*rn/46);let f=(.4+.15*Math.cos(h*43)+o*.13)*t;n.moveTo(f,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6)}n.fill()}n.restore()}function nt(n,t,e){let i=J((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Bi(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(f,p){if(f===0||f===t.length-1)return 0;let u=t[f-1],g=t[f],x=t[f+1],m=(g[p]-u[p])/(g[0]-u[0]),d=(x[p]-g[p])/(x[0]-g[0]);return m*d<=0?0:2*m*d/(m+d)}let h=[];for(let f=1;f<i.length;f++)h.push((2*l-3*a+1)*i[f]+(l-2*a+o)*r*c(e,f)+(-2*l+3*a)*s[f]+(l-a)*r*c(e+1,f));return h}var Uo=.207,fh=.488,t0=.91,_r=t0*.4,dh=fh+_r;function by(n){let t=X.to.x-n.s*Uo,e=X.to.z*n.s+fh,i=J(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-_t,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:_t,approachTime:_t,automatic:!zn(n)||tn===1,contact:X.to.clone(),gap:i,velocity:t0,yaw:n.yaw,inX:n.vx,inZ:n.vz},n.run.automatic&&e0(n,n.run),n.tip=!ne(n.s)&&Oi}function e0(n,t){let e=Math.max(.02,t.duration-.4),i=(t.depth+_r)*n.s-n.z,s=t.lane-n.x,r=Math.min(1,e*6.2/Math.max(.001,Math.hypot(s,i)));t.lane=n.x+s*r,t.depth=(n.z+i*r)*n.s-_r,X.back&&t.depth+_r<3.14&&(t.footFault=!0),t.inX=J(n.vx,-4.8,4.8),t.inZ=J(n.vz,-5.6,5.6)}function Sy(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,e.recovering||(n.vx=n.vz=0),!1;if(i>.565&&(e.recovering||I!=="point"&&n!==H&&n!==Yt&&n!==Ae))return e.recovering=!0,n.jump=0,!1;if(r||tv(n,e,i),!e.automatic)return Qy(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.duration,c=e.lane,h=e.depth,f=e.velocity;if(i<-.4){let u=Math.max(.02,l-.4),g=J((i+l)/u,0,1),x=g*(1-g)*(1-g)*u,m=g*g*(g-1)*u,d=g*g*(3-2*g),_=.062*Math.min(1,u/.42)*Math.sin(rn*g)**2;n.x=gt(e.fromX,c,d)+x*e.inX+_*s,n.z=gt(e.fromZ,s*(h+_r),d)+x*e.inZ-m*f*s}else{n.x=c;let u=i<.36?i*f:.36*f+.091*(1-Math.exp(-10*(i-.36)));n.z=s*(h-u+.115*nt(.565,.758,i))}n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let p=Math.hypot(n.vx,n.vz);n.spd=gt(n.spd,J(p/6.9,0,1),t*18),r0(n,p,t),n.yaw=gt(e.yaw,0,nt(-e.duration,Math.max(-.52,-e.duration+.11),i))+.17*Math.sin(rn*J((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*we(n,0)),i>=.422&&i-t<.422&&es("shoe"),e.automatic}function Ty(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,h=s.gap,f=n.s*n.z-s.depth,p=c?Bi(t,[[-1.03,h+.08,0],[-.887,h+.065,0],[-.727,(h+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Bi(t,[[-1.03,h-.12,0],[-.86,h-.34,.07],[-.807,h-.46,0],[-.699,h-.46,0],[-.596,(h-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),u=(p[0]-f)/n.height,g=.063-e+.016+p[1]/n.height,x=Bi(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),m=nt(-.444,-.369,t),d=nt(c?.379:.366,c?.442:.423,t);t>.25&&(u=((c?-.293:-.566)-f)/n.height,g=.063-e+.016+(c?.038:0)*(1-d));let _=m*(1-d),S=J(gt(u,x[1],_),-.54,.61),y=gt(g,x[0],_),C=l*(.127+.079*nt(.16,.45,t));t>.442&&c&&(S+=.048*nt(.55,.706,t));let w=oe(C,y,S),E=J(w.length(),.08,.8489);w.normalize();let P=oe(.26*l,0,-1);P.addScaledVector(w,-P.dot(w)).normalize();let b=(E*E+.436**2-.413**2)/(2*E),M=w.clone().multiplyScalar(b).addScaledVector(P,Math.sqrt(Math.max(0,.436**2-b*b))),L=oe(0,-1,0),F=new Ze().setFromUnitVectors(L,M.clone().normalize()),N=new Ze().setFromUnitVectors(L,w.multiplyScalar(E).sub(M).normalize()),z=new Ze().setFromEuler(new Gn(x[2]*_-l*.005,-l*.135,0));r.quaternion.slerp(F,i),o.quaternion.slerp(F.clone().invert().multiply(N),i),a.quaternion.slerp(N.invert().multiply(z),i)}}var wy=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.477,.664,-.486,.249,-.037],[.535,.568,-.63,.168,-.064],[.61,.626,-.517,.115,-.032],[.68,.726,-.354,.104,.014],[.737,.737,-.326,.096,0]],Ey=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.056,-.13,.102,-.54,-.48],[.139,-.353,-.241,-.36,-.42],[.235,-.357,-.394,-.118,-.18],[.338,-.159,-.479,.062,.013],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],Ay=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function Cy(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[h,f,p,u]=Bi(t,c?Ey:Ay),g=nt(-.63,-.27,t)*(1-nt(-.22,-.075,t));p+=g*(c?.13*we(n,0):-.095*we(n,5)),f+=g*.086*we(n,3);let x=oe(h,f,p);if(c){let M=nt(-.101,-.007,t)*(1-nt(.001,n.tip?.153:.095,t)),L=n.run.contact.clone().sub(n.r.position);if(L.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),L.y-=.185,L.z+=.088,M*=1-nt(.27,.765,Math.hypot(L.x,L.z+.22)),x.lerp(L,M),n.tip){let F=nt(-.044,.052,t)*(1-nt(.079,.31,t));x.lerp(oe(.013,.41,-.354),F*.88*nt(.004,.105,t)),u=gt(u,-.08,F)}}let m=J(x.length(),.072,.5808),d=x.normalize(),_=c?nt(-.362,-.16,t)*(1-nt(-.013,.112,t)):0,S=oe(l*.5,-.28,1).lerp(oe(.83,-.24,.78),_);S.addScaledVector(d,-d.dot(S)).normalize();let y=(.305**2-.276**2+m*m)/(2*m),C=d.clone().multiplyScalar(y).addScaledVector(S,Math.sqrt(Math.max(0,.305**2-y*y))),w=d.multiplyScalar(m).sub(C).normalize(),E=oe(0,-1,0),P=new Ze().setFromUnitVectors(E,C.normalize().applyQuaternion(s)),b=new Ze().setFromUnitVectors(E,w.applyQuaternion(s));r.quaternion.slerp(P,e),o.quaternion.slerp(P.invert().multiply(b),e),a.rotation.set(u*e,0,0)}}function Ah(n,t,e,i){n.contact={kind:t,at:ge+e,spot:i.clone(),push:0,wide:!1,started:ge,delay:0,side:J((i.x-n.x)*n.s/1.3,-1,1)}}function Ry(n){let t=n.contact;if(!t||n.run)return null;let e=ge-t.at,i=t.kind==="block"&&ne(n.s),s=i&&!t.active?1-nt(-.065,.14,e):1;if(i&&e>-.422){let d=t.active?nt(t.command,t.command+J(t.at-t.command+.025,.145,.238),ge):0;e=gt(-.422,e,d)}let r=t.kind==="dig",o=t.kind==="set",a=t.kind==="block",l=s*nt(r?-.405:o?-.545:-.67,r?-.18:o?-.205:-.41,e)*(1-nt(a?.49:r?.27:.24,a?.758:r?.62:.53,e));if(!l)return null;let c=r?(t.sink||0)*nt(-.29,-.01,e)*(1-nt(.1,.52,e)):0,h=J(t.side,-1,1),f=r?Bi(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):o?Bi(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Bi(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[p,u,g]=f,x=0,m=0;if(r){let d=nt(.025,.17,e)*(1-nt(.19,.48,e));p-=d*(.046+.048*n.dive),u-=d*(.06+.082*n.dive),p-=c*.108,u-=c*.265,m=-h*.16-c*h*.155,x=-h*.245+t.push*.135*nt(.01,.23,e),g+=.064*c}return o&&(x=-t.push*.409*nt(-.087,.16,e),m=-t.push*.116*nt(-.02,.105,e)),a&&(m=-.078*h,x=-.082*h),{c:t,t:e,weight:l,height:p,tilt:u,stance:g,turn:x,lean:m,low:c}}function ju(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u:h}=n,f=t.body.quaternion.clone().invert(),p=a.position.clone().applyQuaternion(t.body.quaternion),u=e.sub(p),g=J(u.length(),.054,.58098);u.normalize(),i.addScaledVector(u,-i.dot(u)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),m=u.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),d=u.multiplyScalar(g).sub(m),_=oe(0,-1,0),S=new Ze().setFromUnitVectors(_,m.normalize().applyQuaternion(f)),y=new Ze().setFromUnitVectors(_,d.normalize().applyQuaternion(f)),C=new Ze().setFromUnitVectors(_,s.normalize().applyQuaternion(f)),w=a.quaternion.clone(),E=w.clone().multiply(l.quaternion);function P(F,N){let z=_.clone().applyQuaternion(F),q=_.clone().applyQuaternion(N),W=new Ze().setFromUnitVectors(z,q);return new Ze().slerp(W,r).multiply(F)}let b=P(w,S),M=P(E,y),L=P(E.clone().multiply(c.quaternion),C);a.quaternion.copy(b),l.quaternion.copy(b).invert().multiply(M),c.quaternion.copy(M).invert().multiply(L),c.scale.set(1+r*o,.99,1)}function Iy(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,h,f]=Bi(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),p=J(o.x,-.29,.29),u=oe(l*c+p*.53+r*i.side*.11,h,-.02+f-.13*r),g=oe(l*.038+p,o.y-.19,J(o.z-.174,-1.06,-.63));if(u.lerp(g,nt(-.145,-.021,e)*(1-nt(.015,.161,e))),i.reachSide){let m=nt(i.stretchAt,i.stretchAt+.095,ge)*(1-nt(.08,.38,e));i.reachSide===l?(u.x+=l*m*.12,u.z-=m*.06):u.lerp(oe(l*.43,-.09,-.22),m)}let x=oe(-l*.055,.036+h*.5,-.234);ju(a,n,u,oe(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,h,f]=Bi(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),p=nt(-.027,.155,e)*(1-nt(.217,.425,e)),u=oe(l*c+p*i.push*.289,h,f),g=oe(l*.12+J(o.x,-.123,.123),J(o.y-.223,.708,.946),J(o.z+.016,-.34,-.126));u.lerp(g,nt(-.105,-.031,e)*(1-nt(-.008,.085,e))),ju(a,n,u,oe(l*.72,-.92,.37),oe(-l*.056+p*i.push*.134,.12,-.035-.051*p),s,.29)}else{let[c,h,f]=Bi(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),p=nt(-.2,-.012,e)*(1-nt(.13,.3,e)),u=J(o.x,-.216,.216)*p,g=oe(l*(c+(i.wide?.098:-.084)*p)+u,h-.066*p,f-.13*p);ju(a,n,g,oe(l,.087,-.48),oe(l*.011,.149,-.028-.135*p),s,.53)}}}function Py(n,t){let e=n.contact;if(!e)return;let i=ge-e.at;if(i>.78){n.contact=null;return}if(e.kind==="dig"){let s=(e.spot.x-n.x)*n.s;e.sink=gt(e.sink||0,n.dive,Math.min(1,t*23)),i<0&&!e.reachSide&&i>-.125&&n.dive&&Math.abs(s)>.47&&(e.reachSide=Math.sign(s),e.stretchAt=ge)}if(e.kind==="block"){let s=e.active||!ne(n.s),r=i-e.delay,o=s?Math.max(0,4.905*(r+.385)*(.415-r)):0,a=e.active?nt(e.command,e.command+(ve(n,15)?.145:.215),ge):1;n.jump=o*(e.active?1.07:1.02)*a*(1+.072*we(n,4))}else e.kind==="set"&&(n.jump=Math.max(0,4.905*(i+.069)*(.224-i)))}function Bs(n,t,e,i){n.role=t,n.tx=J(e,-4.26,4.26),n.tz=n.s*J(i,.42,8.87)}function Oe(n,t,e,i){Bs(n,t,e*n.s,i)}function Ly(n,t,e,i,s){if(Vi())return Yy(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=pn(n).filter(c=>c!==t&&c!==e&&c.n<3);Oe(e,"cover",r-o*1.64,2.61);for(let c of a)Oe(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=pn(n).filter(c=>c.n>=3).sort((c,h)=>Math.abs(c.hx-i)-Math.abs(h.hx-i));Oe(l[0],"short",r*.9+o*.5,s?4.05:3.64),Oe(l[1],"deep",r*.36,5.53),Oe(l[2],"deep",-o*2.42,6.72)}function n0(n,t){let e=[1,2,0].map(i=>un(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&ge-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function i0(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=n0(n,t),l=pn(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,h)=>Ge(c,e,i)-Ge(h,e,i))[0];for(let c of pn(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let h=c.hx*n;c===a?Oe(c,"setter",r*.12+.48,1.48+J((o-5)*.1,0,.5)):vn()&&c.n===3?Oe(c,"deep",r*.24,7.3):c===l?Oe(c,"backup",r+(h>r?1.33:-1.33),J(o+1.72,2.28,8.63)):c.n<3?Oe(c,"approach",h*1.15,3.77):Oe(c,"balance",h*.855+r*.147,J(5.33+.22*o,4,7.58))}if(Vi())return l0(-n,-r);for(let c of pn(-n)){let h=c.hx*c.s;c.n<3?Oe(c,"read",h*.827-.16*r,1.23+.19*Math.abs(h)):Oe(c,"base",h-.105*r,c.n===4?6.86:5.39)}}function Dy(n,t,e,i,s){let r=i*n;for(let o of pn(n)){if(o===e){o.role="setter";continue}if(vn()&&o.n===3){Oe(o,"pipe",-.32,5.62);continue}let a=o.hx*n;o.n<3?Oe(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?Oe(o,"balance",a*.77+r*.23,5.44):Oe(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(Vi())return l0(-n,-r);for(let o of pn(-n)){let a=o.hx*o.s;o.n<3?Oe(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):Oe(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function Uy(n,t,e){let i=t,s=e;if(!n.run&&n!==H&&n!==Yt&&n!==Ae){let r=X?nt(.16,.86,X.t/X.d):0;if(I==="hit")n.role==="short"||n.role==="cover"?(i+=J(X.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==ht&&(i+=J($e-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r);else if((I==="dig"||I==="set")&&(n.role==="read"&&(i+=J(de.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=J(de.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r),I==="dig"&&n.s===ht&&(n.role==="backup"||n.role==="deep"||n.role==="approach"))){let o=(n.tz-H.tz)*n.s,a=n.tx-H.tx;if(Math.abs(o)<1.1&&Math.abs(a)<2.15){let l=H.tz*n.s>6.75?-1:1;s+=l*(1.44-o*l)*nt(0,.42,X.t/X.d)}}}return[i,s]}function Ny(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=J((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),h=a<.24&&i<.78||a<.2&&ki>=3&&i<.93||ne(-n)&&Ce?.q>.86&&a<.33,f=J(t-c*(.76+.06*Math.min(4,ki))+l*.91,-4.14,4.14),p=(h?.96:2.15+.81*a+.31*Math.abs(Math.sin(ki*1.8)))*n,u=h?.234:.493+.17*a+.086*i;mi[-n].soft=0,I="rebound",Pn(t,2.94,0,.128),ht=n,X.blockReturn={s:n,x:f,z:p,dt:u,steep:h,blocker:o,hitter:H},o.contact&&o.contact.spot.set(t,2.94,0)}function Fy(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(fe&&!lt){I="drop",Pn(e,.14,i,.33);return}let a=pn(t).filter(p=>p!==o&&!p.run&&p.jump<.08).map(p=>{let u=p.role==="cover"||p.role==="short",g=u?.042:.133,x=Ge(p,e,i+t*.76),m=(s-g-.076)*5.4+.58-x;return{p,travel:x,slack:m,latency:g}}).sort((p,u)=>u.slack-p.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){I="drop",Pn(e,.14,i,s+.095);return}let{p:l,slack:c,travel:h,latency:f}=a[0];Ch(),ht=t,H=l,Qe=t===1?l:un(1,1),Yt=Ae=Ce=null,I="dig",l.dive=J(.92-c*.62,.18,1),l.delay=f,l.tx=e,l.tz=i+t*(.84+.102*l.dive),Fo=.75,i0(t,l,e,i,"cover"),Pn(e,.84,i,s),X.kind="cover",X.pressure=-c,X.attacker=o,Ah(l,"dig",s,X.to),fn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function s0(n){return Math.min(3.55,1.12+n*.32)}function r0(n,t,e){n.step+=2*rn*s0(t)*Math.min(1,t/.65)*e}var Lp=oe(0,-1,0),Oy=oe(),By=oe(),zy=new Ze,ky=new Ze,Vy=new Gn;function Hy(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.r,c=n.gaitX??0,h=n.gaitZ??0,f=Math.sqrt(c*c+h*h),p=nt(.06,1.82,f),u=.47-.105*nt(1,6.5,f)-.075*s,g=u/s0(f),x=J((o*c-a*h)*g/l.scale.x,-.54,.54),m=J((a*c+o*h)*g/l.scale.z,-.74,.74),d=gt(i,.085+.184*s,p),_=(.082+.115*J(f/6.7,0,1))*(1-.42*s)*p,S=(.136+.05*Math.sin(n.n*8))*(1-p)+.057*s;for(let{u:y,thigh:C,shin:w,foot:E}of n.legs){let P=n.step/(2*rn)+(y>0?.5:0),b=P-Math.floor(P),M=J((b-u)/(1-u),0,1),L=M*(1-M),F=16*L*L*_*(1.23-.46*M),N=b<u?.5-b/u:M*M*(3-2*M)-.5-(1-u)/u*L*(1-2*M)*(1-3.6*L),z=y*d+N*x,q=y*S+N*m,W=.08-t+F;if(n.contact?.kind==="dig"){let Gt=l.position.x-n.x,it=l.position.z-n.z,mt=(y===1?.78:.51)/n.height;z-=(o*Gt-a*it)*mt,q-=(a*Gt+o*it)*mt}let st=J(e*2.3,0,1),k=n.contact?.kind==="block",dt=n.contact?.kind==="dig";z+=y*.065*n.brake,q-=y*.039*n.brake,dt&&(q+=y*J(ge-n.contact.at+.32,0,.32)*.29),z=gt(z,y*.11,st),W=gt(W,k?-.807:-.637+y*.052,st),q=gt(q,k?.085:.29+.17*y,st);let ot=Math.hypot(z,W,q),pt=J(ot,.05,.848),St=z/ot,Vt=W/ot,ue=q/ot,se=y*(.362+.21*s),K=-.94,tt=se*St+K*ue,Rt=se-tt*St,Ut=-tt*Vt,It=K-tt*ue,ee=(pt*pt+.436**2-.413**2)/(2*pt),en=Math.sqrt(Math.max(0,.436**2-ee*ee))/Math.hypot(Rt,Ut,It),R=Oy.set(ee*St+en*Rt,ee*Vt+en*Ut,ee*ue+en*It),pe=zy.setFromUnitVectors(Lp,By.set(St*pt,Vt*pt,ue*pt).sub(R).normalize());C.quaternion.setFromUnitVectors(Lp,R.normalize()),w.quaternion.copy(C.quaternion).invert().multiply(pe),E.quaternion.copy(pe).invert().multiply(ky.setFromEuler(Vy.set(F*(3.75*M-3.55)-.81*st,-y*(.165+.1*s),0)))}}function Gy(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=J(n.spd,0,1),h=n.jump,f=(t===1?0:rn)+n.yaw;e.rotation.y=f;let p=n.gaitX||0,u=n.gaitZ||0,g=-(p*Math.sin(f)+u*Math.cos(f)),x=nt(.6,3.4,Math.abs(p*Math.cos(f)-u*Math.sin(f))-.48*Math.abs(g)),m=J(g/1.7,-1,1),d=Math.cos(n.step-.14)*m,_=Math.cos(2*n.step-2.48),S=it=>{let mt=J(it,0,1);return mt*mt*(3-2*mt)},y=(it,mt)=>S(1-Math.abs(a)/(a<0?it:mt)),C=l==="dig"?y(.29,.42):0,w=l==="set"?y(.35,.34):0,E=l==="hit"?y(.4,.41):0,P=l==="block"?S((a+.368)/.246)*(1-S((a-.115)/.34)):0,b=l==="hold"?1:l==="hit"&&I==="throw"&&n===H?1-nt(-.51,-.29,a):0;n.contact&&(C=0,w=0,P=0);let M=l==="hit"||l==="block"&&!n.contact?S(1-Math.abs(Math.abs(a)-.41)/.18):0;M*=1-b;let L=C*n.dive,F=n.alert??0,N=I==="point"?S((1.85-pi)*3):0,z=J(.32+.205*n.brake+n.readiness*.176+F*.15+.07*Math.sin(n.n*3.75)+.35*L+M*.44+.12*c+.35*C+.044*Math.sin(ge*3+n.n*2)-h*.69-.35*b-.2*w-N*.33,0,1),q=.29+.71*z,W=.155+.318*z,st=S((a+.15)/.31);s.rotation.x=-.135-.26*L-z*.72-.32*C+.167*w+.16*P+.14*b+(.46-st*(n.tip?.39:.78))*E+.034*c*_+.12*c*(1-m),s.rotation.y=E*gt(-.83,.74,st)+.175*d*c+n.s*.115*(1-E),s.rotation.z=J(-(n.gaitX||0)*.027*t+n.sway,-.285,.285)+E*.1,r.rotation.x=-s.rotation.x*.73+.08+J((de.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62+J(n.turnSpeed*.046,-.27,.27);let k=.083+.84*Math.cos(q)*Math.cos(W)-.024*c*_-.046*c,dt=c*(1-Math.max(C,w,P,E,b,M));k=gt(k,.757-.081*x-.051*n.brake-(.036-.017*x)*_,dt),k=gt(k,.908,S(h*1.9));let ot=n.run?.time??9,pt=n.run?nt(-n.run.approachTime,Math.max(-.73,-n.run.approachTime+.13),ot)*nt(-1.04,-.754,ot)*(1-nt(.561,.734,ot)):0;if(pt){let[it,mt,le,Mt]=Bi(ot,wy),Et=nt(-.85,-.48,ot)*(1-nt(-.32,-.07,ot)),Kt=J(we(n,0)-.6*we(n,5),-1,1)*Et;if(it-=.048*Kt,mt-=.16*Kt,le-=.23*Kt,!ne(t)&&!fe&&I==="hit"&&H===n&&ie?.attack){let Zt=nt(-1,-.54,ot)*(1-nt(-.25,-.068,ot)),A=ie.attack===3?0:(ie.attack===1?1:-1)*Math.sign(X.to.x||t)*t;le-=A*.54*Zt,Mt-=A*.154*Zt,Oi&&(mt+=.19*Zt)}if(n.tip){let Zt=nt(-.04,.078,ot)*(1-nt(.093,.344,ot));mt+=.18*Zt,le-=.33*Zt}k=gt(k,it,pt),s.rotation.set(gt(s.rotation.x,mt,pt),gt(s.rotation.y,le,pt),gt(s.rotation.z,Mt,pt),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let it of n.arms)it.hand.scale.setScalar(1);let St=Ry(n);if(St){let{weight:it,height:mt,tilt:le,turn:Mt,lean:Et,stance:Kt}=St;k=gt(k,mt,it),W=gt(W,Kt,it),s.rotation.set(gt(s.rotation.x,le,it),gt(s.rotation.y,Mt,it),gt(s.rotation.z,Et,it),"ZXY"),r.rotation.x=gt(r.rotation.x,-s.rotation.x*.84+J((de.position.y-1.28)*.18,-.15,.29),it),r.rotation.y=gt(r.rotation.y,-s.rotation.y*.44,it)}let Vt=n===Yt&&I==="hit"&&ie?.choice?(ie.choice===1?1:-1)*Math.sign(X.to.x||ht)*n.s*nt(0,.24,Me-_t)*(1-nt(-.39,-.105,-_t)):0;Vt&&(s.rotation.z-=.22*Vt,s.rotation.y-=.27*Vt,r.rotation.y+=.18*Vt,W+=Math.abs(Vt)*.069);let ue=(1-pt)*(1-(St?.weight||0))*(1-N)*(1-b)*(1-Math.max(C,w,P,E)),se=(n.prepare||0)*ue,K=(n.opening||0)*ue,tt=(n.covering||0)*ue,Rt=n.hx*t>=0?1:-1;if(se+K+tt>.001){let it=J((n.x-de.position.x)*t*.38,-1,1),mt=se*it*.86+K*Rt*.64;s.rotation.y+=mt,r.rotation.y-=mt*.44;let le=se*.31+K*.13-tt*.063;s.rotation.x+=le,r.rotation.x-=le*.71,k+=se*(.869-.055*c-k)+K*(.81-.075*c-k)+tt*(.682-.05*c-k),W=J(W-.105*se+.081*tt,.125,.48)}let Ut=n.s===je,It=(n.n+ke[0]+2*ke[1])%4,ee=1.85-pi-.065*((n.n+1)%4),R=N*(1-pt)*(1-(St?.weight||0))*(1-nt(0,.16,h))*nt(.09,.37,ee)*(1-nt(1.03,1.64,ee)),pe=R*nt(.24,.46,ee)*(1-nt(.55,.84,ee));if(R&&(k+=Ut?.035*R-.049*pe:-.074*R,s.rotation.x+=Ut?.18*R-.27*pe:-.22*R,s.rotation.z+=(n.n%2?1:-1)*(Ut?.105*pe:.065*R),r.rotation.x+=Ut?.11*R-.19*pe:-.33*R,r.rotation.y+=J(n.x*t*.16,-.45,.45)*R,It===3&&(s.rotation.y+=.48*R,s.rotation.x-=Ut?.27*pe:.19*R),!Ut&&It===1&&(k-=.09*R,s.rotation.x-=.28*R,r.rotation.x+=.13*R),Ut&&It===2&&(s.rotation.z+=.16*pe,r.rotation.y-=.26*R)),e.position.set(n.x,o*k+h,n.z),St?.c.kind==="dig"){let it=St.t,mt=St.c.spot,le=mt.x-n.x,Mt=mt.z+.827*t-n.z,Et=nt(-.275,-.013,it)*(1-nt(.043,.33+.14*St.low,it)),Kt=Math.min(1,(.38+.23*St.low)/Math.max(.01,Math.hypot(le,Mt)));e.position.x+=le*Kt*Et,e.position.z+=Mt*Kt*Et}if(n.shade.position.set(e.position.x,.018,e.position.z),Hy(n,k,h,W,x),pt&&(n.run.automatic||n.run.plant)){let it=n.run.automatic?pt:pt*nt(-.4,-.31,ot);Ty(n,ot,k,it)}let Gt=c*(1-(St?.weight||0));for(let{u:it,arm:mt,fore:le}of i){let Mt=it*d*Gt,Et=-.11+.14*it*(1-Gt)+.42*z+Mt*.88+.17*x,Kt=it*(.22+.28*z+x*.27)+.35*n.sway,Zt=.64+.23*it*(1-Gt)+.65*Gt+.28*Mt-.29*x;if(se+K+tt>.001&&(Et+=se*(.36+.11*it+.26*Mt-Et)+K*(-.63+.38*Mt+.14*Rt*it-Et)+tt*(.05+.24*Mt-Et),Zt+=se*(2.08-.17*Gt-Zt)+K*(.46+.25*Gt-Zt)+tt*(.4-Zt),Kt+=se*(it*.17-Kt)+K*(it*.29-Kt)+tt*(it*.79-Kt)),C&&(Et=gt(Et,2.32+.32*L,C),Kt=gt(Kt,-it*.31,C),Zt*=1-C),w||P){let A=Math.max(w,P);Et=gt(Et,2.69+.18*P,A),Zt=gt(Zt,.47-.33*P,A),Kt=gt(Kt,-it*.145,A)}if(E){let A=S((a+.115)/.227),v=n.tip?S((a+.095)/.135):0,G=gt(3.88,1.41,A)+v*.98*S((a+.04)/.17);Et=gt(Et,it===1?G:2.58-A*2.62,Math.min(1,E*1.45)),Zt=gt(Zt,it===1?1.42*(1-S((a+.15)/.14)):.26,E),Kt=gt(Kt,it===1?.04:-.94,E)}if(M&&a<0&&(Et=gt(Et,l==="block"?.38:-1.02,M),Zt=gt(Zt,l==="block"?1.58:.16,M)),b){let A=b*(1-b)*4;Et=gt(Et,it===-1?1.05:.075,b),it===-1&&(Et+=A*1.31),Zt=gt(Zt,it===-1?.62:.55,b),Kt=gt(Kt,-it*.13,b)}if(R){let A=Ut&&(It===0||it===(It===1?1:-1));Et=gt(Et,A?2.54:Ut?.35:-.32,R)-(A?1.36:0)*pe,Zt=gt(Zt,A?.58:Ut?1.21:.24,R)+(A?1.31:0)*pe,Kt=gt(Kt,it*(A?.55:Ut?.34:.105),R),It===3&&Ut?(Et=gt(Et,.62+.44*pe,R),Kt=gt(Kt,it*.46,R),Zt=gt(Zt,1.86,R)):!Ut&&It===2&&it===1&&(Et=gt(Et,1.18,R),Zt=gt(Zt,2.09,R),Kt=gt(Kt,-.12,R))}mt.rotation.set(Et,0,Kt,"ZXY"),le.rotation.x=Zt,le.rotation.y=le.rotation.z=0,n.arms[it>0?1:0].hand.rotation.set(0,0,0)}if(St&&Iy(n,St),Vt)for(let it of i)it.arm.rotation.z+=.174*Vt;pt&&Cy(n,ot,pt)}var Wy=vs(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),de=gi(ii,new sr(.173,24,18),new xa({map:Wy})),Xy=sl(ii,Qp,0,.025,0,.58,.48);function Ms(n,t,e){let i=gi(ii,new ma(t,e,64),il(n));return i.rotation.x=-rn/2,i}var tf=sl(ii,ko(vs(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),Ua=Ms(16055807,.29,.347),ah=Ms(1109759,.04,.22),af=Ms(16734538,.53,.6),wo=Ms(65522,.53,.6),lf=Ms(11796476,.6,.63),Na=Ms(16772685,.41,.48),Fa=Ms(16777215,.66,.7),Cn=Ms(16711676,.44,.5),gr=Ms(16772152,.11,.26),lt=!1,fe=!1,zi=0,Ae=null,Ct=null,Oi=!1,xr="",mi,Io,No;function bf(){No={1:2,"-1":1},Io={1:0,"-1":0},mi={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}bf();var Wt=null,Lt=1,Re=!1,Pr=0,ks=!1,ts="",di=null,yr=!1,Po,ph,Wa=[],lh=n=>Re?Lt===n:ne(n),te=!1,Yt=null,Ce=null,ne=n=>n===1||te||Re,ge=0,ze=!1,Te=innerWidth/innerHeight<=1.1,Za=!1,I,ht,Qe,H,je=1,ke=[0,0],_t=0,Me=0,Ja=null,X=null,pi=0,$a=0,At=null,ki=0,$e=0,si=!1,Qn=0,mh=!1,Tr=0,Lo={x:0,z:0},nn={},_n=1,Fo=0,Be=0,ol=0,ye=null,Ka=0,Qa=null;function Vo(){Ka=0,Qn=0}function gh(){return ye?.name==="serveLane"||Ir()?.serve&&ye.moved||Qa!==null}function o0(){return!Ct||gh()||Ka<.28}async function qy(){if(!(!navigator.maxTouchPoints||!Dp.orientation?.lock))try{!document.fullscreenElement&&document.fullscreenEnabled&&await document.documentElement.requestFullscreen({navigationUI:"hide"}),await Dp.orientation.lock("landscape")}catch{}}var Dp=window.screen;for(let n of["cpuGame","join","make","kickoff"])D(n).addEventListener("click",qy);var dn=()=>!te&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),Do=!1,ri=!0,al=!1,xh=0,ie=null,_h="",Oo=-1,Bo=()=>ni?3:ri?4:6,vn=()=>ri&&!ni&&!lt,Yn=()=>al&&!lt,ni=!1,Zn=1,vr=!1,Vs=()=>vr&&!lt,Vi=()=>(ni||ri)&&!lt,pn=n=>yn.filter(t=>t.s===n&&(!Vi()||t.n<Bo())),un=(n,t)=>yn[(n===1?0:6)+t],Ge=(n,t,e)=>Math.hypot(n.x-t,n.z-e),yh=n=>un(n,vn()&&!fe?No[n]:Vi()?2:5);function a0(){for(let n of yn){oy(n);let t=Vi(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<Bo(),vn()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function l0(n,t){for(let e of pn(n)){let i=e.hx*n;e.n===1?Oe(e,"read",t*.19,1.27):vn()&&e.n===3?Oe(e,"deep",t*.21,7.45):Oe(e,"base",i*.91+t*.095,(vn()?4.72:5.77)+.27*Math.sign(i*t))}}function Yy(n,t,e,i){let s=n*i,r=Math.sign(s||1);if(vn()&&t.n===3){Oe(e,"cover",r*1.23,1.86);for(let a of pn(n))a!==t&&a!==e&&Oe(a,"deep",a.n===0||a.n===1&&e.n===2?-2.28:2.36,a.n===0||a.n===1&&e.n===2?5.15:6.57);return}Oe(e,"cover",s*.78-.51*r,2.43);let o=pn(n).find(a=>a!==e&&a!==t);Oe(o,"deep",-.9*r+.22*s,5.34);for(let a of pn(n))a!==e&&a!==t&&a!==o&&Oe(a,"deep",s*.38,7.38)}function Zy(n){let t=pn(n).filter(e=>e!==Yt).sort((e,i)=>e.x-i.x);if(vn()){t.forEach((e,i)=>Bs(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*$e,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)Bs(t[e],"base",(e?2.02:-2.02)+.108*$e,5.84-.32*Math.sign((e?1:-1)*$e))}function Up(n,t,e,i=!1,s=null){return pn(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>Ge(r,t,e)-Ge(o,t,e))[0]}function Jy(n=1){if(n<0)return{x:+!!nn.ArrowRight-!!nn.ArrowLeft,z:+!!nn.ArrowDown-!!nn.ArrowUp};let t=Lo.x+ +!!(nn.KeyD||!te&&nn.ArrowRight)-+!!(nn.KeyA||!te&&nn.ArrowLeft),e=Lo.z+ +!!(nn.KeyS||!te&&nn.ArrowDown)-+!!(nn.KeyW||!te&&nn.ArrowUp);return{x:J(t,-1,1),z:J(e,-1,1)}}function Hs(n=1){if(Re&&ks)return Wt.axes[n===1?0:1];let t=Jy(Re?1:n);return Te?t:{x:t.z,z:-t.x}}function fn(n,t=.65){D("flash").textContent=n,$a=t}function Jn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&I==="throw"?.58:.86}function wr(){Ln=null,Re&&Pr++,Ph=!1,ye=null,Be=0,ol=0,Qa=null,Vo(),ie=null,Oo=-1,a0(),Ae=Ct=null,xr="",me=null,ji=0,Ce=Yt=null,ht=je,H=yh(je),Qe=je===1?H:un(1,Vi()?1:4);for(let n of yn)n.role="base",n.contact=null,n.readiness=0,n.faceAt=void 0,n.gaitX=n.gaitZ=0,n.prepare=n.s!==je&&n.n===1?1:0,n.opening=n.covering=0,n.alert=n.s===je?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.brake=n.turnSpeed=n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Jn(n,"",2);H.z=H.tz=je*9.42,H.x=H.tx=-2.36,Jn(H,"hold"),I="serve",_t=Me=1.35,X=At=null,ki=0,_n=1,Qn=0,Fo=0,D("s1").textContent=je===1?"\u25CF":"",D("s2").textContent=je===-1?"\u25CF":""}function cf(){if(Yn()){je=-1,wr();let e=yh(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Jn(e,"",2);let i=un(-1,1);i.x=-.54,i.z=-1.54,H=i;for(let s of[0,2])un(-1,s).z=-3.64;de.position.set(-.54,2.11,-1.3),hf(-1,i,1,zi%2?.92:-.92,!1),zi++;return}wr(),je=ht=1;let n=un(1,1);n.x=.54,n.z=1.54,H=n;let t=yh(1);t.x=t.hx,t.z=t.hz,Jn(t,"",2);for(let e of[0,2])un(1,e).z=3.64;if(de.position.set(.54,2.11,1.3),hf(1,n,1,lt?.92:yf*.92,Do&&!lt),zi++,!X.quick){X.d=Me=_t=ve(n,1)?1.68:1.44,X.gravity=ve(n,1)?.67:.7;for(let e of[Yt,Ae])e&&(e.contact.at=ge+Me+(e===Yt?.085:.126))}}function Ki(n,t){vn()&&!fe&&n!==je&&(No[n]=(No[n]+1)%4);for(let e of yn)e.tx=e.x,e.tz=e.z;Ln=null,es("point"),ke[n===1?0:1]++,D("a").textContent=ke[0],D("b").textContent=ke[1],I="point",je=n,pi=1.85,At=null,X=null,fn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,pi),Tr=.18}function Pn(n,t,e,i){Ln=null,ye=null,Ph=!1,Re&&Pr++,X={from:de.position.clone(),to:oe(n,t,e),d:i,t:0,gravity:I==="dig"&&Fo>.4&&i<1.1?.76:1},Me=_t=i,At=null}function Ch(){for(let n of yn)n.role="base",n.tx=n.hx,n.tz=n.hz}function c0(n,t,e,i,s,r="serve"){let o=Yt,a=Ae,l=r==="tip",c=H,h=ne(n),f=mi[n],p=l&&f.soft>0||r==="spike"&&Math.abs(f.x-t)<.8&&f.hard>0,u=r==="serve"?.09:l?.498:.163;h||(u+=.045*(1-sn)-(p?.115:0)),h&&(u*=.39);let g=!h&&!lt&&r==="serve",x=J((s-.53)*1.85+(1.2-i)*.78,0,1.28);g&&(u+=.115+.145*x);let m=pn(n).map(E=>{let b=(E===o||E===a)&&E.jump>.05?l?.685:.49:0,M=Ge(E,t,e+n*.821),L=Math.max(u,b);return{p:E,travel:M,latency:L,cost:M+L*5.7}}).sort((E,P)=>E.cost-P.cost),d=r==="spike"&&ie?.side===n&&ie.choice&&ne(n)?Math.abs(ie.openX-t)<1.72?ie.coverer:Math.abs(t)<1.25?ie.deep:null:null,_=d&&m.find(E=>E.p===d&&!E.p.run&&E.p.jump<.05&&E.travel<Math.min((i-E.latency)*6.1+.73,1.48+.32*we(E.p,2)+.23*Number(ve(E.p,16))-.53*nt(.82,1,s))),S=_||m.find(E=>!E.p.run&&E.p.jump<.05)||m[0];I="dig",ht=n,Ce=Yt=Ae=null,Ch();for(let E of yn)E.delay=0;H=S.p,H.dive=0,H.delay=S.latency,H.tx=t,H.tz=e+.827*n,Qe=n===1?H:un(1,1),Fo=s;let y=Math.max(0,i-S.latency-.073),C=y*(5.32+sn*.38)+.61,w=S.travel-C;if(w-=.31*we(H,2)+.26*we(H,5),r==="spike"&&ve(H,16)&&(w-=.6),r==="spike"&&!h&&!lt){let E=J((i-.33)*4,0,1),P=J((s-.63)*3.4,0,1),b=J(.43+.24*sn+.26*we(H,2)+(p?.36:0)+(ve(H,16)?.22:0),.29,1.5),M=Math.abs(t)>.64&&Math.abs(t)<1.22,L=b+E*.53+.46*(1-P)-(M&&!p?.22*P:0);w=Math.max(w,S.travel-L+.29*P+.64*nt(4,12,ki)*P)}if(!h&&w>-.08&&(H.dive=.85,H.tz+=.128*n),r!=="serve"&&(l&&(f.cross=c.x*t<0),f.soft=l?Math.min(3,f.soft+1):0,f.hard=l?0:Math.abs(f.x-t)<.8?f.hard+1:1,f.x=t),i0(n,H,t,e,r),Pn(t,.84,e,i),Ah(H,"dig",i,X.to),X.help=!!_,X.kind=r,X.pressure=w,X.prepared=p,X.attacker=c,g){let E=J((S.travel-.55)/Math.max(.45,i-S.latency),0,3.6);X.load=x*(.46+.2*E-.215*we(H,2)-.05*(sn-1))}if(r==="tip"){let E=Math.abs(X.from.z)/(Math.abs(X.from.z)+Math.abs(e));X.gravity=Math.max(1.18,(3.29-gt(X.from.y,.84,E))/(4.905*i*i*E*(1-E)))}}function $y(n,t,e){Be=0,I="set",_n=e,H=pn(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||n0(n,t),Ch();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));!ne(n)&&!lt&&e<.5&&(i+=J(t.x,-3,3)*(.5-e),s+=n*3.8*(.5-e)),H.tx=i,H.tz=s+.223*n,Qe=n===1?H:un(1,1),Dy(n,t,H,i,s),t.contact&&(t.contact.push=J((i-t.x)*t.s/3,-1,1)),Pn(i,2.1,s,1.22+.12*e),Ah(H,"set",Me,X.to)}function hf(n,t,e,i,s,r=!1){r=r&&vn()&&t.n!==3,Ch(),_n=(_n+e)/2,ve(t,8)&&Math.abs(i)>.24&&(_n=Math.max(_n,.995),Rn(t)),I="hit";let o=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===o&&(o=t.n===1?t.x>1?0:2:1),r&&(o=3),H=un(n,o),H.tip=!1;let a=r?.48*n:H.hx+.17*n,l=n*(r?2.58+.28*(1-_n):1.04+.8*(1-_n));H.tx=a-.21*n,H.tz=l+.35*n,$e=a*.91,t.contact&&(t.contact.push=J((a-t.x)*t.s/2.51,-1,1)),Ly(n,H,t,a,s),Yt=Vi()?un(-n,1):Up(-n,$e,-n*.5,!0),Qe=n===1?H:Yt,Ce=null;let c=mi[-n],h=c.soft>=1;Yt.tx=$e,Yt.tz=-n*.625,!ne(-n)&&c.hard>0&&(Yt.tx=J($e+(c.x-$e)*.155,-4.1,4.1)),Ae=!Vi()&&!s&&!h?Up(-n,$e,-n*.53,!0,Yt):null,Ae&&(Ae.tx=Yt.tx-Math.sign($e||1)*.9,Ae.tz=-n*.65);for(let u of pn(-n))u===Yt||u===Ae||(u.n<3?(u.tz=-n*(h?2.2:3.79),u.tx=u.hx*.82+$e*.17):(u.tz=-n*(h?5.1:6.63+Math.cos(u.n*2.1)*.55),u.tx=u.hx*.99+.11*$e));Vi()&&Zy(-n),In=0,Ct=null,Oi=!ne(n)&&Math.random()<(c.soft?.11:.28);let f=s?zn(H)?1.12:.94:zn(H)?1.42:1.215;if(!r&&zn(H)&&Zn===1&&tn===0){let u=Ge(H,a-Uo*n,l+dh*n);f=Math.max(f,Math.min(s?1.25:1.56,.72+u/6.14))}if(lt||(f+=.066*we(t,3)),!s&&ve(t,1)&&(f+=.33,Rn(t)),s&&ve(t,3)&&(f-=.19,Rn(t)),r){let u=Ge(H,a-Uo*n,l+dh*n);f=Math.max(s?1.21:1.51,u/5.18+.49)}Yn()&&(f=1.68);let p=lt?3.08:3.08+(H.height-1.057)*1.5+.062*we(H,0);Pn(a,p,l,f),X.gravity=.92*Math.pow((!s&&ve(t,1)?1.39:1.215)/f,2)*(s?.64:1);for(let u of[Yt,Ae])u&&(u.role="block",Ah(u,"block",Me+(u===Yt?.085:.126),oe(u.tx,2.94,0)));X.quick=s,X.back=r,jy(n)}function zn(n){return!lt&&ne(n.s)&&Zn!==2}function vh(n){return n===Yt?{x:$e,z:n.s*.63}:I==="hit"?{x:X.to.x-.207*n.s,z:X.to.z+dh*n.s}:{x:n.tx,z:n.tz}}function Ky(n,t){if(!t&&n===Yt&&I==="hit"&&ie?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Hs(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=vh(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),h=I==="hit"&&n===H,f=h?.42:n===Yt?.27:I==="set"?.09:.035,p=a*e+l*i>0;if(Zn===1&&c<=(h&&tn===2?.73:.62)&&_t<f+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(Zn===1&&I==="dig"&&p&&c<1.45&&s>.145){let x=(a*e+l*i)/(c*s),m=nt(.35,.86,x)*(1-nt(.5,1.45,c))*.68;e=gt(e,a*s/c,m),i=gt(i,l*s/c,m)}if(I==="dig"&&At&&_t<.235){let x=At.soft?ve(n,18)?2.55:1.91:.81;if(c<x&&(At.soft||Zn===1&&p)){let m=Math.min(1,1.85/Math.max(.01,c));return[a*m,l*m]}}if(I==="set"&&_t<.34&&c<.47)return[0,0];if(Zn===1&&c<.125&&p)return[0,0];let g=p&&Zn===1?J((c-.12)*(I==="dig"?1.28:1.8),.04,1):1;return[e*r*g,i*r*g]}function Qy(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){X?.back&&I==="hit"&&n===H&&n.z*s<3.14&&(t.footFault=!0);let c=J(n.vx*.112,-.2,.2),h=J(n.vz*.115,-.28,.28),f=t.lane-n.x-c,p=t.depth*s-n.z-h,u=Math.hypot(f,p);if(Zn===1&&u<(tn===2?.83:.78)){let g=Math.min(.58/Math.max(.01,u),1);c+=f*g,h+=p*g}t.plant={x:n.x,z:n.z,vx:c,vz:h,yaw:n.yaw},t.depth=(n.z+h)*s}let r=t.plant,o=J((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=J(r.x+r.vx*o*2,-4.78,4.78),n.z=s*J(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-nt(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*we(n,0)),e>=.422&&e-i<.422&&es("shoe"),!0}function Er(n,t){let e=Math.sign(X.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:ne(t)?-.98*e:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function Sf(n,t){if(!ie||ie.side!==t||Ce||n<1||n>2||_t<.09)return;let e=Er(n,ht),i=Er(3-n,ht),s=Math.abs(X.to.z)/(Math.abs(X.to.z)+Math.abs(e.z));if(Yt.tx=$e=gt(X.to.x,e.x,s),!ne(t)&&!lt){let p=mi[t],g=(p.hard>0&&Math.abs(p.x-e.x)<1.45?.04:.144)*J(1.04-.135*sn-.15*we(Yt,4),.5,1.32);Yt.tx=$e+=g*Math.sin(2.71*ki+.73*X.to.x+1.43*(ke[0]+ke[1])+n)}Yt.contact&&(Yt.contact.spot.x=$e),Ae&&(Ae.tx=$e-Math.sign($e||1)*.91,Ae.contact&&(Ae.contact.spot.x=Ae.tx));let r=pn(t).filter(p=>p!==Yt&&p!==Ae),o=(p,u)=>r.sort((g,x)=>Ge(g,p,u*t)-Ge(x,p,u*t)).shift(),a=mi[t],l=!ne(t)&&!fe&&vn()&&r.length>=3&&a.soft>0&&Math.random()<.16+.125*sn+.105*a.soft;if(l){let p=Math.sign(X.to.x||1)*(a.cross?-1:1)*Math.min(3.15,Math.abs(a.x))*(a.soft>=2?.96:.71);Bs(o(p,3.36),"short",p,a.soft>=2?3.11:3.76)}let c=o(i.x,Math.abs(i.z)),h=ne(t)||a.hard&&Math.abs(a.x-i.x)<1;Bs(c,"seam",i.x*(h?.84:.61),h?Math.abs(i.z)-.13:6.15);let f=null;(r.length>1||l&&r.length)&&(f=o(0,7.55),Bs(f,"deep",-.14*i.x,l?6.86:7.48)),r.length&&Bs(o(X.to.x,3.25),"short",X.to.x*.67,3.16),r.length&&Bs(r.shift(),"base",-i.x*.79,5.77),Object.assign(ie,{choice:n,coverer:c,deep:f,openX:i.x})}function jy(n){if(lt)return;let t=Yn()&&xh<2?xh+1:Math.random()<.5?1:2;if(ie={side:-n,choice:0,attack:!Yn()&&!ne(n)&&Math.random()<.2?3:t},Yn()&&(Oi=!1),!ne(n)&&!lt&&!fe){let e=mi[-n].bias||0,i=.5+.11*we(H,0)-.08*we(H,5),s=Math.random()<i-.31*e?1:2,o=pn(-n).filter(a=>a!==Yt&&a!==Ae).some(a=>Math.abs(a.z)<3.6);Oi=Math.random()<(mi[-n].soft?.055:o?.09:.24),ie.attack=Math.random()<.12+.21*(1-_n)?3:s,ie.cut=!Oi&&Math.random()<.42,ie.drive=!Oi&&_n>.59&&Math.random()<.15+sn*.265}if(!ne(-n)&&!fe&&Vi()){let e=mi[-n];Sf(e.hard>0&&Math.random()<.7?e.x*X.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function Ar(n,t=ht){if(Re&&!ks){if(!Wt||Wt.finished||I!=="hit")return;if(t=Lt,ht!==Lt){n<=2&&!Ce&&(Wt.wall=n);return}}if(!lt&&!ze&&!Ne&&I==="hit"&&ne(t)&&ht===-t)return Sf(n,t);!lt&&!ze&&!Ne&&I==="hit"&&ne(t)&&ht===t&&!At&&(In=n,Ct=Er(n,t))}function tv(n,t,e){if(lt||!zn(n)||tn!==0||I!=="hit"||n!==H||e>=-.425)return;let i=Hs(n.s),s=t.lane-n.x,r=(t.depth+_r)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){if(X.back&&n.z*n.s<3.14)return;let a=Math.max(.01,-.4-e);if(o>a*6.14+(Zn===1?.23:.06))return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(_r,n.z*n.s-t.depth),e0(n,t)}}function ev(n,t){let e=fe&&!Vs()&&!te&&!lt&&!Yn(),i=!lt&&I==="hit"&&ht!==Lt&&!te;if(D("lessons").hidden=!Yn(),D("wallLane").hidden=Hi()||!i,Yn()&&I==="hit"&&$("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+zi+"\u7403\u76EE"),lt&&(D("skillRead").hidden=!0),Yn()&&(Ws("lessons",xh),I==="feed"&&($("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("sub",dn()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),I==="point"&&($("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+Tn[ie?.attack||0]),$("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=ie?.choice||0;Ws("wallLane",o-1);let a=o?$n(ie.coverer).name.split(" ")[0]+"\u304C"+Tn[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";$("title",Ce?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(Tn[o]||"\u6B63\u9762"):_t<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?Tn[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),$("sub",o&&!Ce&&_t<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),dn()||(D("sweet").style.right=6/Me+"%",D("sweet").style.width=19/Me+"%")}if(I==="dig"&&X.help&&!te&&ht===Lt&&($("title",$n(H).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),$("sub",Yn()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),D("variants").hidden=!e,D("aimLane").hidden=Hi()||!t||lt||!!At,D("playerName").hidden=lt,lt)return;let s=Qe,r=$n(s);if($("playerName",r.name+"\u3000/\u3000"+Ro[r.id][0]),D("playerName").title!==Ro[r.id][1]&&(D("playerName").title=Ro[r.id][1]),D("skillRead").hidden=ge>=Oo,ge<Oo&&$("skillRead",_h),e&&Array.from(D("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?Do:a===tn)),t){let o=H.run?.automatic;if(D("aimLane").hidden||Ws("aimLane",Ct?In-1:-1),At)$("title",(At.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(Tn[In]||"\u5165\u529B\u6E08\u307F")),$("sub",At.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=zn(H)&&!o&&_t>.404&&Ge(H,X.to.x-Uo*ht,X.to.z+dh*ht)>.55;X.back&&_t>.44?$("title","\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF\u3000/\u30003m\u7DDA\u306E\u5F8C\u308D\u304B\u3089"):a?$("title",tn===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):_t>.45?$("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(In?"\u3000/\u3000"+Tn[In]:"")):$("title",_t>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),Ct&&Cr(Ct.x,Ct.z)>.001?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Cr(Ct.x,Ct.z)*100)+" cm"):Ct&&Math.abs(Ct.z)<3.54&&$("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),$("sub",a?Te?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":Ct?(Tn[In]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}D("sweet").style.right=100*Dn.close/Me+"%",D("sweet").style.width=100*(Dn.open-Dn.close)/Me+"%",D("good").style.width=Math.min(100,58/Me)+"%"}}function Mr(n=!1,t=ht){if(Ct&&(I==="hit"||Re||t===1&&!te))return{x:Ct.x,z:n?-t*J(Math.abs(Ct.z),1.25,4.55):Ct.z};if(I==="hit"&&!ks&&Hi()&&t===Lt&&!Ct)return{x:0,z:-t*(n?2.36:6.43)};let e=I!=="hit"||!zn(H)||_t<=.409;if(I==="hit"&&H.run?.guided&&_t<.413&&Math.abs(Hs(t).x)<.16&&Hs(t).z*t<-.4&&!n)return Er(2,t);let{x:i,z:s}=e?Hs(t):{x:0,z:0};if(I==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(H.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?H.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function nv(){let n=I==="dig"&&X.kind!=="cover"&&!X.help;if(lt||!X||!["dig","set","hit"].includes(I)||I==="dig"&&!n)return;let t=Mf,e=J(innerWidth/1100,.7,1.35),i=te?[H,...I==="hit"?[Yt]:[]]:[ht===Lt?H:I==="hit"?Yt:null];for(let s of i){if(!s||!zn(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=vh(s),o=Ge(s,r.x,r.z),[a,l]=ei(oe(s.x,.045,s.z)),[c,h]=ei(oe(r.x,.045,r.z)),f=Math.hypot(c-a,h-l);t.save(),f>35*e&&(t.translate(a,l),t.rotate(Math.atan2(h-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(f,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(f*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,h),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,rn*2),t.fill(),t.stroke(),t.restore()}}function h0(){I="throw";let n=H;Jn(n,"hit",-.51),Pn(n.x+.21*ht,2.85,n.z-.28*ht,.51)}var rh=2.43,Fi=.14,Cr=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function iv(n,t,e,i){let s=J((.739-i)/.739,0,1),r=J((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*we(H,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=J(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,h=e?9.4:6.16-s*1.57+r*.12+.32*we(H,1);return u0(n,a,c,h,"serve",e?.48:_n)}function u0(n,t,e,i,s,r){let o=de.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=gt(o.x,t,l),f=((d,_)=>gt(a,Fi,d)+_*d*(1-d))(l,i),p=f<rh+.036,u=Math.abs(c)>4.5,g=!p&&f<rh+Fi;if(g&&!u){let d=J((rh+Fi-f)/.104,0,1);e*=1-.29*d;let _=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(rh+Fi+.008-gt(a,Fi,_))/(_*(1-_))}let x=i+Fi-a,m=J((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:f,arc:i,kind:s,power:r,netFault:p,antenna:u,clipTape:g,f:l,u:m,margin:Cr(t,e),s:n}}function sv(n,t,e,i,s,r){let o=J((s-.071)/.323,0,1),a=J((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),h=-n*J(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),f=1.04+.24*(1-r)-.6*o;if(X?.back&&!e){let p=Math.abs(de.position.z)/(Math.abs(de.position.z)+Math.abs(h));Math.abs(h)>3.35&&(f=Math.max(f,(2.73-gt(de.position.y,Fi,p))/(p*(1-p))-.94*o))}if(e){let p=Math.abs(de.position.z)/(Math.abs(de.position.z)+Math.abs(h));f=Math.max(3.9,(2.98-gt(de.position.y,Fi,p))/(p*(1-p)))-o*1.51}return u0(n,c,h,f,e?"tip":"spike",r)}function uf(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:h,netFault:f,margin:p,clipTape:u,kind:g,power:x}=n,m=de.position;if(f||h||p>1e-5){ht=e,h||f?(I="net",Pn(o,c,0,Math.max(.075,t*a/l)),X.gravity=r*a*a/(4.905*Me*Me),X.path=n):(I="out",Pn(i,Fi,s,t/l),X.gravity=r/(4.905*Me*Me),X.path=n,ne(-e)&&fn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(Vs()&&g==="serve"){I="serveTest",ht=e,Pn(i,Fi,s,t/l),X.gravity=r/(4.905*Me*Me),X.path=n,u&&(X.tapeAt=a*Me);return}let d=gt(m.x,i,l),_=gt(m.z,s,l);c0(-e,d,_,t+(u?.14:0),x,g),X.gravity=r*l*l/(4.905*Me*Me),X.path=n,u&&(X.tapeAt=Math.abs(X.from.z/(X.from.z-_))*Me)}function Np(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function rv(){let n=ht,t=ne(n),e=t?Ja:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?Ja.meter:.57+.405*Math.random();t||(_n=.64+.22*Math.random());let s=t?mh:ve(H,12),r=ve(H,9)&&!s&&i>=.79&&i<=.9,o=ve(H,12)&&s,a=(t&&!s?1.36-.2*_n:1.46)*(1-.1*we(H,1));(r||o)&&Rn(H),uf(iv(n,e,s,i),a*(r?.74:1)),Tr=.09,o&&(I==="dig"||I==="serveTest")&&(X.bend=-Math.sign(X.to.x||n)*.92,X.start=Math.abs(X.from.z/(X.from.z-X.to.z)),I==="dig"&&!ne(ht)&&(X.load=J(.79-.19*we(H,2)-.09*(sn-1)+.045*Ge(H,H.tx,H.tz),.46,1.14)))}function La(n,t,e,i,s=0){gs(e?"pass":"smash",n),ki++;let r=!ne(n),o=J(t*.68+_n*.32+.087*we(H,0),0,1);if(ve(H,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.28,Rn(H)),e&&ve(H,14)&&(i={...i,z:-n*Math.min(1.42,Math.abs(i.z))},Rn(H)),!r&&!e&&!lt&&t>.79&&Math.abs(i.x)>3){let N=i.x*de.position.x>0,z=Er(N?1:2,n);if(Math.hypot(i.x-z.x,i.z-z.z)<.02){let q=nt(.79,1,t);i={x:i.x+Math.sign(i.x)*(.08+.29*q),z:i.z+n*(N?-.52:.81)*q}}}let a=sv(n,t,e,i,s,o),{x:l,z:c,bx:h}=a,f=e?.77+(1-o)*.26+Math.abs(c)*.016:ne(-n)?1.033-.186*o+(te?0:(1-sn)*.13):.91-.432*o;e||(f*=1-.125*we(H,0),!r&&!lt&&(f*=1-.11*nt(.75,.99,o)));let p=Math.abs(l)<1.2?3:l*de.position.x>=0?1:2;if(e||((ve(H,0)&&p===2||ve(H,17)&&p===1)&&(f*=.745,Rn(H)),ve(H,6)&&X.quick&&(f*=.7,Rn(H))),r&&!fe&&!lt&&!e){let N=ie?.drive||X.quick;f=Math.max(sn===0?.61:sn===1?.49:.45,f*(N?ie?.cut?.61:.65:ie?.cut?.78:.93))}if(X.back&&!e&&(f+=.074),(te||Re)&&(f+=.069),a.netFault||a.antenna){uf(a,f);return}if(r&&!fe&&!lt){Io[-n]=ie?.choice||0;let N=Io[-n]===1?1:Io[-n]===2?-1:0,z=mi[-n];z.bias=gt(z.bias||0,N,.34)}let u=Yt,g=Math.abs(Yt.x-h);Ae&&Math.abs(Ae.x-h)<g&&(u=Ae,g=Math.abs(Ae.x-h));let x=ne(-n),m=x?Ce?.q||0:J(.73+sn*.105+.07*Math.sin(ki),0,1),d=u.jump;x&&Ce&&u.contact&&(d=Math.max(d,.801*nt(.02,.25,ge-u.contact.command+.122)));let _=x?(Ce?.soft?.96:.69)*m:(.37+sn*.07)*m;_*=1+.19*we(u,4),d*=J((1.32-Math.abs(u.z))/.56,0,1);let S=ie?.choice||0,y=S&&p!==3&&p!==S;!e&&ve(u,15)&&x&&Ce&&_t<=.01&&ge-u.contact.command<.115&&(d=Math.max(d,Math.abs(u.z)<.91?.82:0),_*=1.58,m=Math.max(m,.9),Rn(u));let C=S===p&&(p===1&&ve(u,7)||p===2&&ve(u,13));if(!e&&C&&(_=_*1.58+.245*m,m&&Rn(u)),!e&&ve(H,2)&&o>.84&&(_*=.42,Rn(H)),x&&Ce&&!lt){let N=ge-u.contact.command;!ve(u,15)&&N<.058&&(d*=nt(.006,.058,N)),N>.29&&(d*=1-nt(.29,C?.61:.47,N)),C&&N>.04&&N<.34&&(d*=1.18)}if(y&&(_=0),!e&&!lt&&!r&&o>.8){let N=nt(.8,.98,o),z=S===p&&p!==3;_*=1-N*(z?.21:.51),!x&&z&&!C&&(d*=1-N*.23)}!e&&x&&S===p&&!C&&o>.8&&(_*=1-.32*nt(.8,1,o)*(1-.62*nt(.83,.99,m)));let w=nt(4,12,ki);!e&&o>.72&&w>0&&!C&&(_*=1-.19*w,f*=1-.16*w*nt(.72,.96,o));let E=d>.48&&g<_&&m>.27&&(o<.8||g<_*(x?.41:.34)),P=!e&&d>.5&&m>.25&&o>.83&&g>_*.47&&g<_*.83;!r&&!e&&t>.94&&o>.8&&Math.abs(l)>3.22&&a.margin<=0&&d>.54&&m>.34&&_>.06&&g>=_*.43&&g<=_*.98&&(h-u.x)*l>0&&(P=!0,E=!1);let M=!1;!e&&ve(u,10)&&d>.42&&m>.3&&_>0&&g<_+.33&&(!E||P)&&(E=!1,f*=1.65,M=!0,P=!1,Rn(u));let L=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":Tn[p],F=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||fn(F+"\u3000"+L,.53),!e&&!E&&o>.82&&me&&!lt&&(me.clean=!0,!r&&t>.94&&(es("clean"),!Re&&!te&&(ji=.021))),P&&Math.abs(l)>2.94){mi[-n].soft=0,I="wipe",ht=n,u.contact&&u.contact.spot.set(h,2.98,0),Pn(h,2.98,0,.11),X.wipeSide=Math.sign(l)||1;return}if(!e&&E){Ny(n,h,c,o,g,_,u);return}if(uf(a,f),!r&&!lt&&!e&&!P&&!M&&!a.clipTape&&p!==3&&d>.48&&m>.27&&g>_+.035&&I==="dig"&&X.kind==="spike"){let{from:N,to:z,d:q,gravity:W}=X;X.through={lane:p,original:{from:N,to:z,d:q,gravity:W},crossAt:q*a.f/a.u}}Tr=e?.055:.15}function ov(){let n=ht,t=H,e=ne(n),i=de.position,s=Ge(t,i.x,i.z);if(I==="serveTest"){let u=X.path,g=Math.max(0,Math.round(-u.margin*100));Ki(n,(u.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(I==="wipe"){gs("block",-n),I="wipeout",Pn(4.75*(X.wipeSide||Math.sign(i.x||1)),.15,-n*2.68,.48);return}if(I==="wipeout"){Ki(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(I==="out"){Ki(-n,Np(X.path));return}if(I==="throw"){gs("smash",n),rv();return}if(I==="net"){let u=X.path;gs("block",-n),I="netDrop",Pn(i.x*.98,.14,n*.57,.36),X.gravity=.47,X.path=u;return}if(I==="netDrop"){Ki(-n,Np(X.path));return}if(I==="rebound"){gs("block",-n),Fy(X.blockReturn);return}if(I==="shank"){Ki(-n,"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9");return}if(I==="drop"){Ki(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(I==="fall"){if(xr==="\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A"&&!lt){let u=X.through?.lane||0;es("floor"),u&&es("winner");let g=Math.max(.001,Ge(i,X.from.x,X.from.z));me={lane:u,dx:(i.x-X.from.x)/g,dz:(i.z-X.from.z)/g,pos:i.clone(),t:ge,c:"#ffe479",big:!1,ground:!0}}Ki(-n,me?.ground&&me.lane?Tn[me.lane]+"\u6C7A\u5B9A\uFF01":xr||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(I==="hit"&&!e&&s<=1.1){let u=Oi;if(!lt&&!fe&&ie?.attack){let g=Er(ie.attack,n);if(u){let S=Math.sign(g.x||-n);La(n,.58+.28*Math.random(),!0,{x:S*(1.45+Math.random()*1.45),z:-n*(1.49+Math.random()*1.16)});return}let x=ie.cut,d=Math.sign(g.x||-n)*(ie.attack===3?.68+Math.random()*.59:ie.drive?4.14+Math.random()*.29:x?3.68+Math.random()*.52:2.88+Math.random()*1.19),_=x?3.8+Math.random()*1.21:ie.drive?8.86:7.49+Math.random()*1.31;La(n,.575+sn*.105+Math.random()*.31,!1,{x:d,z:-n*_});return}if(!u&&ie?.attack){let g=Er(ie.attack,-1);Yn()||(g.x=J(g.x+Math.random()*1.78-.89,-4.45,4.45),g.z=J(g.z+Math.random()*3.38-1.87,3.85,8.95)),La(-1,.54+sn*.105+Math.random()*.32,!1,g);return}La(-1,.51+sn*.1+Math.random()*.29,u,{x:J(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:u?2.7:5+Math.random()*3.44});return}let r=I==="dig"&&(X.kind==="cover"||X.help),o=r?{q:J(.745-.21*X.pressure,.48,.91),soft:!1}:e?At:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=I==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=I==="dig"&&!e&&X.kind!=="serve"&&X.pressure>.28,h=zn(t)&&!r,f=h?I==="hit"?Ge(t,i.x-Uo*n,i.z+n*fh):Ge(t,t.tx,t.tz):0;if(h&&(s=f,l=I==="dig"?o?.soft?1.28:.79:I==="hit"?tn===2?1.12:.95:.86),I==="dig"&&(l+=.168*we(t,2),a=J(a+.075*we(t,2),.08,1)),I==="set"&&(l+=.116*we(t,3),a=J(a+.079*we(t,3),.08,1)),o&&I==="dig"&&X.kind==="spike"&&ve(t,16)&&(l+=.34,a=Math.max(.96,a),s<=l&&Rn(t)),o&&I==="dig"&&(o.soft||t.dive)&&ve(t,18)&&(l+=.72,s<=l&&Rn(t)),o&&I==="set"&&ve(t,11)&&(l+=.76,s>.72&&s<=l&&Rn(t)),I==="dig"){let g=(t.contact?.reachSide&&t.dive&&!c?.82:t.dive||o?.soft?.67:.51)+.055*we(t,2);Ge(t,t.tx,t.tz)>g&&(s=l+1)}if(I==="hit"&&Ge(t,i.x-Uo*n,i.z+fh*n)>.32&&(s=l+1),I==="hit"&&X.back&&t.run?.footFault&&o&&s<=l){Ki(-n,"\u8E0F\u307F\u8D8A\u3057");return}let p=!o||s>l||c;if(xr=I==="dig"?X.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":X.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":I==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!p&&Yn()&&I==="dig"){gs("pass",n),Ki(1,r?$n(H).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&fe&&I==="dig"&&!r){gs("pass",n),Ki(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&I==="dig"&&!e){let u=X.load||0,g=J(u-.425,0,.574)+.41*J(X.pressure+.5,0,1);if(u&&(a+=.24*(a-.825-.075*we(t,2))),a=J(a-g,.04,1),u&&a<.2){gs("pass",n),Jn(t,"dig"),I="shank",Pn(Math.sign(i.x||n)*5.18,.14,n*J(Math.abs(i.z)+2.35,3,9.75),.53);return}o.q=a}if(r&&!X.help&&(xr="\u30D6\u30ED\u30C3\u30AF\uFF01"),p){if(e&&!r&&fn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),I==="dig"&&X.path){let{x,z:m,arc:d,u:_}=X.path,S=X.through,y=Me*(1-_)/_;I="fall",Pn(x,.14,m,y),S&&(X.through=S),X.gravity=d*(1-_)**2/(4.905*y*y);return}let u=J((i.z-X.from.z)/Me,-3,3),g=I==="dig"?.16:.54;I="fall",Pn(i.x,.14,i.z+u*g,g);return}if(r&&!p&&fn(X.help?"\u30AB\u30D0\u30FC\u6210\u529F":"\u30AB\u30D0\u30FC\u6210\u529F\u3000\u53CD\u6483\uFF01",.55),e&&!r&&(a=J(a-Math.max(0,s-(h?.27:I==="dig"?.85:.77))*.52,0,1),fn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),I==="dig"&&ve(t,16)&&X.kind==="spike"&&(a=Math.max(.96,a)),I==="dig"&&t.dive&&t.contact?.reachSide&&Ge(t,t.tx,t.tz)>.57&&(a=Math.min(.49,a),fn("\u7247\u624B\u3067\u3064\u306A\u3044\u3060\uFF01",.58)),I!=="hit"&&gs("pass",n),Jn(t,I),I==="dig")$y(n,t,o.soft?a*.73:a);else if(I==="set"){let u=!e&&!lt&&!fe,g=o.back||u&&vn()&&_n>.53&&Math.random()<.22,x=o.soft||u&&_n>.45&&Math.random()<(ve(t,3)||ve(un(n,o.x<-.24?2:o.x>.24?0:1),6)?.47:.22);hf(n,t,a,o.x,x,g)}else I==="hit"&&La(n,a,o.soft,o.aim,o.timing)}var ll={open:.33,close:.071,commit:.215,normal:"\u30EC\u30B7\u30FC\u30D6",soft:"\u30C0\u30A4\u30D6"},Dn={open:.34,close:.075,commit:.2,normal:"\u30B9\u30D1\u30A4\u30AF",soft:"\u30D5\u30A7\u30A4\u30F3\u30C8"},Ho={open:.3,close:.09,commit:.19,normal:"\u30C8\u30B9",soft:"\u901F\u653B"},qn={open:.27,close:.075,commit:.19,normal:"\u30D6\u30ED\u30C3\u30AF",soft:"\u30EF\u30A4\u30C9"},Fp=new Map([Dn,Ho,qn,ll].map(n=>[n,{...n,open:n.open+.05,close:n.close+.05}]));function zs(n){return Re&&Fp.has(n)?Fp.get(n):n}function bs(n){return I==="dig"&&ht===n&&!X.help&&X.kind!=="cover"?ll:I==="set"&&ht===n?Ho:I==="hit"?ht===n?Dn:qn:null}function f0(){if(lt)return 1;if(!Re&&!dn())return I==="hit"&&ne(ht)&&_t<.54?.71:1;if(I==="dig"&&ne(ht)&&bs(ht))return gt(.68,1,nt(.33,.54,_t));if(I==="hit"){let n=.35+.16*nt(.095,.3,_t)+.49*nt(.35,.65,_t);return gt(n,1,nt(.12,0,_t)*.12)}return I==="set"&&(Re||ht===Lt)?gt(.66,1,nt(.31,.53,_t)):1}var Ln=null;function Qi(){return Ln&&Ln.ball===X&&Ln.phase===I&&Ln.side===Lt?Ln:null}function Rh(n,t=_t){let e=n===qn?Ce:At,{open:i,close:s}=zs(n);return!!e?.reserved&&t>=s&&t<=i}function Ih(n){return n===qn?!!Ce:!!At}function Mh(n){if(Ne||lt||ze||si)return;let t=dn()&&bs(Lt);if(t){if(Ih(t)&&!Rh(t)||Re&&(Wt?.action||Wt?.tick<60||!D("curtain").hidden))return;if(_t>zs(t).open){Ln={soft:n,phase:I,ball:X,side:Lt};return}Ln=null}Rr(n)}function ja(n){return n===Dn?Re?.087:.012:Re?.185:.097}function d0(){let n=Ir();if(n?.hot&&!n.done&&_t<=ja(n.win)&&ff(n),!Ln||ze||lt||Ne)return;let t=bs(Lt),e=Qi();if(!e||!t||Ih(t)){Ln=null;return}_t>(n&&!n.done&&t===Dn?ja(n.win):t.commit)||(Ln=null,n&&(n.done=!0),Rr(e.soft,Lt,!0))}function av(n){let t=Ih(n),e=Qi(),{close:i,open:s}=zs(n),r=_t<=s&&_t>=i&&(!t||Rh(n));if(D("sweet").style.right=100*i/Me+"%",D("sweet").style.width=100*(s-i)/Me+"%",D("action").classList.toggle("now",r),D("alt").classList.toggle("now",r),D("action").classList.toggle("booked",!!e&&!e.soft),D("alt").classList.toggle("booked",!!e?.soft),t&&r){$("title",((n===qn?Ce:At).soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub","\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01");return}if(n===ll){let o=Ge(H,H.tx,H.tz),a=zn(H)&&o>.64?"\u5DE6\u624B\u3067\u5186\u3078\u3000\u3042\u3068 "+o.toFixed(1)+" m":"\u5C0F\u30DC\u30BF\u30F3\u3067\u30C0\u30A4\u30D6";if(t||e){let l=At||e;$("title",(l.soft?n.soft:n.normal)+(t?l.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":"\u3000\u5165\u529B OK":"\u3000\u4E88\u7D04\u4E2D")),$("sub",!t&&r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":a)}else $("title",r?"\u4ECA\u3060\uFF01\u3000\u30EC\u30B7\u30FC\u30D6":"\u30BF\u30C3\u30D7\u3067\u30EC\u30B7\u30FC\u30D6\u4E88\u7D04"),$("sub",a);return}if(t){let o=n===qn?Ce:At;$("title",(o.soft?n.soft:n.normal)+(o.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":o.q>=.94?"\u3000\u30B8\u30E3\u30B9\u30C8\uFF01":"\u3000\u5165\u529B OK")),$("sub",n===qn?Tn[ie?.choice]||"\u6B63\u9762":n===Dn&&Tn[In]||"");return}if(e){$("title",(e.soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub",r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":"\u30B3\u30FC\u30B9\u5909\u66F4 OK\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7");return}r?($("title","\u4ECA\u3060\uFF01\u3000"+n.normal),$("sub",n===qn?Tn[ie?.choice]||"\u6B63\u9762":n===Dn?Tn[In]||"\u5C0F\u30DC\u30BF\u30F3\u3067\u30D5\u30A7\u30A4\u30F3\u30C8":"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B")):_t>s&&((n===qn?ie?.choice:n===Dn?Ct:Be)?$("sub","\u30BF\u30C3\u30D7\u3067\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u30B8\u30E3\u30B9\u30C8"):n===Ho?$("sub","\u30C8\u30B9\u5148\u3092\u9078\u3093\u3067\u4E88\u7D04"):n===qn?$("sub","\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u4E88\u7D04"):(H.run?.automatic||!zn(H))&&$("sub","\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u4E88\u7D04"))}function Rr(n,t=1,e=!1,i=_t){if(!ks&&!n&&I==="serve"&&ht===Lt&&dn()&&!Ne&&!ze&&!lt){if(!Ct){ch("serveLane",2);return}if(o0())return}if(Re&&!ks)return Tv(n,e,i);if(Ne&&!lt||ze||I==="point"||!ne(t)||I==="dig"&&(X.kind==="cover"||X.help))return;let s=bs(t),r=s&&!e&&!lt&&Rh(s,i);if(ht!==t){if(r&&s===qn){Ce={soft:n,reserved:!1,q:1};for(let a of[Yt,Ae])a?.contact&&(a.contact.wide=n);return}if(I==="hit"&&!Ce&&_t<=.63){Ce={soft:n,reserved:e,q:e?.83:i>=zs(qn).close&&i<=zs(qn).open?1:J(1-Math.abs(i-.155)*1.45,0,1)},Jn(Yt,"block",-_t);for(let a of[Yt,Ae])a&&a.contact&&(a.contact.active=!0,a.contact.wide=n,a.contact.command=ge)}else I==="hit"&&_t>.63&&!te&&fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(At&&!r){s===Dn&&!e&&!At.reserved&&At.soft===n&&Ct&&(ks||Hi())&&(At.aim=Mr(n,t));return}if(I==="serve"){Ja={...Mr(),meter:Qn},mh=n,_n=n?.53:J(1-Math.abs(Qn-.85)*1.23,.21,1),h0();return}if(!["dig","set","hit"].includes(I))return;if(_t>(I==="hit"?.58:.66)){fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let o=i-.163;if(I==="hit"&&!lt){let{open:a,close:l}=zs(Dn);o=i>a?.044+(i-a)*.62:i<l?-.044-(l-i)*1.4:(i-(a+l)/2)*(.088/(a-l))}else if(!lt&&(I==="set"||I==="dig")){let{open:a,close:l}=zs(I==="dig"?ll:Ho);o=(i-(a+l)/2)*(.088/(a-l))}else lt||(o*=.82);I==="hit"&&!n&&ve(H,19)&&o<-.044&&(o*=.12,Rn(H)),At={soft:n,reserved:e,...Hs(t),aim:Mr(n,t),timing:o,q:e?.84:J(1-Math.max(0,Math.abs(o)-.044)*(o<0?4.85:2.68),0,1)},I==="set"&&Be&&Be<=(vn()?3:2)&&(At.back=vn()&&Be===3,At.x=At.back?0:Be===1?-1:1),I==="hit"&&(H.tip=n),H.dive=n&&I==="dig"?1:0,r||Jn(H,I,-_t)}function lv(n){if(!(I==="serve"||I==="point"||I==="feed"||!n))for(let t=0;t<yn.length;t++){let e=yn[t];if(e.r.visible)for(let i=t+1;i<yn.length;i++){let s=yn[i];if(!s.r.visible||e.s!==s.s)continue;let r=e.x-s.x,o=e.z-s.z,a=r*r+o*o;if(a>=.96*.96)continue;let l=g=>!g.run&&g!==H&&g!==Yt&&g!==Ae&&g.jump<.055,c=l(e),h=l(s);if(!c&&!h)if((s.run&&s.run.time>0||s.jump>.054)&&e.jump<.04&&!e.run)c=!0;else if((e.run&&e.run.time>0||e.jump>.054)&&s.jump<.04&&!s.run)h=!0;else continue;c&&h&&(e.n===1&&e.s!==ht&&zn(e)?c=!1:s.n===1&&s.s!==ht&&zn(s)&&(h=!1));let f=Math.sqrt(a);f<.001?(r=-1,o=0):(r/=f,o/=f);let p=Math.max(0,-(e.vx-s.vx)*r-(e.vz-s.vz)*o),u=Math.min(n*6.55,Math.max(0,.76-f)+p*n*nt(.96,.69,f))/(c&&h?2:1);c&&(e.x=J(e.x+r*u,-4.75,4.75),e.z=e.s*J((e.z+o*u)*e.s,.585,9.54)),h&&(s.x=J(s.x-r*u,-4.75,4.75),s.z=s.s*J((s.z-o*u)*s.s,.585,9.54))}}}function Go(n){ge+=n,$a-=n,Tr=Math.max(0,Tr-n),$a<=0&&D("flash").textContent&&(D("flash").textContent="");let t=de.position;for(let e of yn){if(!e.r.visible)continue;let i=I==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==ht)||I==="dig"&&e.role==="backup"?1:0,s=(I==="serve"||I==="throw")&&e.s!==ht,r=I==="dig"&&e.s===ht&&e!==H,o=I==="set"&&e.s===ht,a=Math.min(1,n*12);e.prepare+=a*((s&&e.n===1||r&&e.role==="setter"||o&&e===H?1:0)-e.prepare),e.opening+=a*((r&&e.role==="approach"||o&&(e.role==="approach"||e.role==="pipe")?1:s&&e.n===2?.43:0)-e.opening),e.covering+=a*((r&&(e.role==="backup"||e.role==="deep")||s&&e.n===3?1:0)-e.covering),e.alert+=n*8*((I!=="point"&&e.s!==ht?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness);let l=1-Math.exp(-n*21);if(e.gaitX=gt(e.gaitX||0,e.vx,l),e.gaitZ=gt(e.gaitZ||0,e.vz,l),I==="hit"&&H===e&&!e.run&&by(e),e.run&&Sy(e,n)){e.turnSpeed=e.brake=e.sway=0;continue}let c=e.s!==ht&&ne(e.s)&&e===(Re?un(e.s,1):e.s===1?Qe:un(-1,1))&&["serve","set","dig"].includes(I),h=zn(e)&&(e===H&&["dig","set","hit"].includes(I)&&X.kind!=="cover"&&!X.help||e===Yt&&I==="hit"),[f,p]=Uy(e,e.tx-e.x,e.tz-e.z);if(!h&&e===H&&I==="dig"&&X.bend&&(f+=X.bend*.81*nt(X.start,.88,X.t/Me)*(1-nt(.87,.997,X.t/Me))),h||c&&zn(e))[f,p]=Ky(e,c);else if(ne(e.s)&&e===Yt&&I==="hit"&&!ie?.choice){let N=Hs(e.s);f+=N.x*.52,p+=N.z*.33}if(!c&&!h&&e===H&&I==="dig"&&At?.soft&&(p+=.12*e.s),!c&&e!==H&&e!==Yt&&e!==Ae&&I!=="point"&&I!=="serve")for(let N of yn){if(!N.r.visible||e===N||N.s!==e.s)continue;let z=e.x-N.x,q=e.z-N.z,W=Math.hypot(z,q);if(W>.001&&W<2.09){let st=-(f*z+p*q)/W;if(N===H&&W<1.58){let k=J((N.vx*z+N.vz*q)/W,0,6)*nt(1.58,.8,W);f+=z/W*.31*k,p+=q/W*.31*k}if(st>0){let k=(f*q-p*z)/W,ot=(Math.abs(k)>.08?Math.sign(k):1)*nt(1.9,.66,W)*Math.max(0,1-Math.abs(k)/1.19)*Math.min(2.6,st+.35);f+=q/W*ot,p-=z/W*ot}if(W<1.17){let k=(1.17-W)*1.28/W;f+=z*k,p+=q*k}}}let u=Math.hypot(f,p),g=ne(e.s)?6.8:5.32+sn*.38;e===H&&I==="dig"&&At?.soft&&(g=ve(e,18)?9.22:8.2),g*=1+.126*we(e,5),e.run?.recovering&&(g*=nt(.565,.74,e.run.time));let x=e.contact?ge-e.contact.at:5;if(e!==H&&e!==Yt&&e!==Ae&&!c&&(g*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&x>=0&&x<.46){let N=e.contact,z=N.kind==="block"?.418:N.kind==="set"?.201:e.dive?.206:.147;g*=nt(z,z+.18,x)}let m=I==="dig"&&e===H&&ve(e,5)&&Ge(e,e.tx,e.tz)>1.45&&u>.18;m&&(g=Math.min(9.25,g*1.41),X.sprinted||(Rn(e),X.sprinted=!0));let d=Math.min(g,u*(h?18:9.6));e.delay>0&&(e.delay-=n,d=0),e.contact?.kind==="block"&&(e.contact.active||!ne(e.s))&&x>-.308&&x<.399&&(d*=.02);let _=d*f/(u||1),S=d*p/(u||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(_=e.vx*.93,S=e.vz*.95,e===H&&!e.run&&I==="hit"&&e.age<0&&(_=J(f*5,-1.3,1.3),S=J(p*6,-1.62,1.62)));let y=e.vx,C=e.vz,w=h?32:e.contact?.kind==="block"&&x>=-.375&&x<=.4?28:e.jump>.025?10:u<.42?20:13,E=(h?84:42)*n*(m?1.59:1);h&&e===H&&I==="dig"&&At?.soft&&_t<.235&&(E=n*108),e.vx+=J((_-e.vx)*w*n,-E,E),e.vz+=J((S-e.vz)*w*n,-E,E),e.x=J(e.x+e.vx*n,-4.75,4.75),e.z=e.s*J((e.z+e.vz*n)*e.s,.585,9.54);let P=Math.hypot(e.vx,e.vz);e.spd=gt(e.spd,P/6.9,n*19),r0(e,P,n);let b=J((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===H&&I==="hit"||e===Yt&&I==="hit")&&(b*=.24),e.contact&&x>-.31&&x<.24){let N=e.contact,z=N.kind==="dig"?J((e.x-N.spot.x)*e.s*.82,-.49,.49):N.kind==="set"?-N.push*.24:0;b=gt(b,z,nt(-.31,-.043,x)*(1-nt(.08,.24,x)))}let M=e.vx-y,L=e.vz-C,F=J(-(M*y+L*C)/Math.max(n*232,.001),0,1);if(e.brake=gt(e.brake,F,1-Math.exp(-n*(F>e.brake?27:9))),e.sway=gt(e.sway,J(-M*e.s*.003/Math.max(.001,n),-.18,.18),1-Math.exp(-n*13)),I==="point"&&!e.run){let N=J(e.x*e.s*.34,-1.07,1.07);b=gt(b,N,nt(.23,.72,1.85-pi))}e.turnSpeed+=n*(242*(b-e.yaw)-30*e.turnSpeed),e.yaw+=J(e.turnSpeed,-8,8)*n,e.age<.355&&e.age+n>=.355&&e.jump>0&&es("shoe"),e.age+=n,e===H&&!e.run&&ne(ht)&&I==="hit"&&!At&&_t<.54&&Jn(e,"hit",-_t),(e===Yt||e===Ae)&&I==="hit"&&_t<.52&&(!ne(e.s)||Ce)&&Jn(e,"block",-_t),e===H&&I==="hit"&&!ne(e.s)&&(e.tip=Oi,_t<.52&&Jn(e,"hit",-_t)),e===H&&ne(ht)&&["dig","set"].includes(I)&&!At&&_t<.32&&Jn(e,I,-_t),e===H&&!ne(ht)&&["dig","set","hit"].includes(I)&&_t<.38&&Jn(e,I,-_t),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,Py(e,n)}if(lv(n),I==="feed"){(pi-=n)<=0&&cf();return}if(I==="point"){if(pi-=n,me?.ground){let e=ge-me.t,i=Math.min(e,.94),s=me.lane?.64:.51,r=i<s?i:i-s,o=i<s?s:s*.45,a=(me.lane?1.75:1.23)*(1-Math.exp(-2.15*i));t.set(me.pos.x+me.dx*a,Fi+4.905*r*Math.max(0,o-r),me.pos.z+me.dz*a),e<.94&&(de.rotation.x+=n*8*ht)}else t.y=Math.max(.15,t.y-n*5);if(pi<=0)if(Vs()){let e=Ct;je=1,wr(),Ct=e}else if(fe)je=1,cf();else if(Math.max(...ke)>=5){if(Re)return Sv();si=!0,qs(!0)}else wr();return}if(I==="serve"){t.set(H.x-.14*ht,1.27,H.z-.62*ht),dn()&&ht===Lt&&!lt?!Ct||gh()?Vo():Wt?.action||(Ka+=n,Qn=(1-Math.cos(Math.max(0,Ka-.28)*1.94))*.5):Qn=(1-Math.cos(ge*3.55))*.5,!ne(ht)&&(_t-=n)<=0&&h0();return}if(X){let e=X;e.t+=n;let i=J(e.t/e.d,0,1);if(_t=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,de.rotation.z+=n*9,de.rotation.x+=n*7*ht,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,fn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),es("pass")),i>=1&&ov()}}function qs(n){Re&&n||(ze=n,n&&(D("gestureGuide").hidden=!0),ye=null,$("approach","\u64CD\u4F5C\u3000"+rl[tn]),D("servePractice").hidden=te,$("servePractice",Vs()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),D("swap").textContent=(ni?"4":ri?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",D("modal").hidden=!n,D("resume").hidden=si,D("heading").textContent=si?(ke[0]>ke[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+ke.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",nn={},xi())}D("servePractice").onclick=()=>{al=!1,vr=!vr,fe=vr,zi=0,$("practice",fe?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=fe,D("reset").click()};D("practice").onclick=()=>{al=!1,vr=!1,fe=!fe,zi=0,$("practice",fe?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),D("duo").hidden=fe,$("mode",fe?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),D("reset").click()};D("duo").onclick=()=>{te=!te,document.body.classList.toggle("touchUI",dn()),D("form").hidden=te,D("practice").hidden=te,document.body.classList.toggle("duo",te),$("mode",te?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),$("duo",te?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),$("guide",te?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),D("reset").click()};D("difficulty").onclick=()=>{sn=(sn+1)%3,$("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][sn])};D("speed").onclick=()=>{Ga=!Ga,$("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(Ga?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};D("sound").onclick=()=>{Ao=!Ao,$("sound","\u52B9\u679C\u97F3\u3000"+(Ao?"ON":"OFF")),Ao&&(vf(),es("pass"))};D("resume").onclick=()=>qs(!1);D("pause").onclick=()=>qs(!0);D("assist").onclick=()=>{Zn=(Zn+1)%3,Za=Zn===2,H?.run&&H.run.time<-.4&&ne(H.s)&&(H.run=null),$("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][Zn])};function p0(){[ni,ri]=[!ni&&!ri,ni],D("reset").click(),Ci()}D("size").onclick=()=>{I==="serve"&&ke[0]+ke[1]===0||fe?p0():qs(!0)};D("swap").onclick=p0;D("reset").onclick=()=>{bf(),ke=[0,0],D("a").textContent=D("b").textContent="0",je=1,si=!1,fn(""),wr(),fe&&!Vs()&&(I="feed",zi=0,pi=1.32,fn(Yn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),qs(!1)};D("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){fn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}Te=!Te,hl(),fn(Te?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function m0(n){if(lt||ze||te||ht!==Lt||At||!["serve","hit"].includes(I))return;let t=new Sa;t.setFromCamera(new qt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Se);let e=t.ray.intersectPlane(new Mi(oe(0,1,0),0),oe());e&&e.z*Lt<0&&e.z*Lt>=-11.4&&Math.abs(e.x)<6.1&&(I==="serve"&&dn()&&(Qa=n.pointerId,Vo()),Ph=!0,ol=0,In=0,Ct={x:J(e.x,-5.48,5.48),z:Lt*J(e.z*Lt,-10.8,-.63)})}D("court").onpointerdown=n=>{D("court").setPointerCapture(n.pointerId),m0(n)};D("court").onpointerup=D("court").onpointercancel=D("court").onlostpointercapture=n=>{n.pointerId===Qa&&(Qa=null)};D("court").onpointermove=n=>{D("court").hasPointerCapture(n.pointerId)&&m0(n)};var Co=null,Tf=null;function xi(){Co=null,Lo={x:0,z:0},Tf=null;let n=D("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),D("knob").style.transform=""}function Op(n){if(Co!==n.pointerId)return;I==="serve"&&!dn()&&(Ct=null);let t=Tf,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=dn()?Math.min(7,t.width*.067):0,o=dn()?Math.min(35,t.width*.29):t.width*.31,a=J((s-r)/(o-r),0,1),l=s<=r?0:a*(.74+.26*a)/s;Lo={x:e*l,z:i*l},D("knob").style.transform="translate("+Lo.x*61+"%,"+Lo.z*61+"%)"}for(let n of[D("stick"),D("padZone")])n.onpointerdown=t=>{if(Co!==null||ze||Ne||lt)return;t.preventDefault(),Co=t.pointerId,n.setPointerCapture(Co);let e=D("stick"),i=e.getBoundingClientRect();if(n===D("padZone")){let s=J(t.clientX,i.width*.54,innerWidth*.27),r=J(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),Tf=e.getBoundingClientRect(),Op(t)},n.onpointermove=Op,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===Co&&xi()};var cl="swipe";try{localStorage.getItem("court.controls")==="buttons"&&(cl="buttons")}catch{}var Hi=()=>cl==="swipe"&&dn()&&!lt;function wf(n,t=!0){cl=n,document.body.classList.toggle("swipeInput",n==="swipe"),ye=null,xi();for(let e of document.querySelectorAll("[data-control]"))e.setAttribute("aria-pressed",String(e.dataset.control===n));if($("toggleControls",n==="swipe"?"\u64CD\u4F5C\u3000\u30B9\u30EF\u30A4\u30D7\u3000\u2192\u3000\u30DC\u30BF\u30F3\u306B\u5909\u66F4":"\u64CD\u4F5C\u3000\u30DC\u30BF\u30F3\u3000\u2192\u3000\u30B9\u30EF\u30A4\u30D7\u306B\u5909\u66F4"),D("rightHelp").textContent=n==="swipe"?"\u5927\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u6ED1\u3089\u305B\u308B\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002\u5C0F\u30DC\u30BF\u30F3\u3067\u7279\u6B8A\u6280\u3002":"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u5927\u30DC\u30BF\u30F3\u3002\u65E9\u62BC\u3057\u3067\u4E88\u7D04\u3001\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7\u3002",t)try{localStorage.setItem("court.controls",n)}catch{}}for(let n of document.querySelectorAll("[data-control]"))n.onclick=()=>wf(n.dataset.control);D("toggleControls").onclick=()=>wf(cl==="swipe"?"buttons":"swipe");function Ir(){return ye?.name==="stroke"&&ye.phase===I&&ye.owner===ht&&ye.flight===X?ye:null}function Bp(n,t){if(!t||t.done)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=Math.hypot(e,i);if(!(s<8&&!t.moved)){if(t.moved=!0,t.serve||t.win===Dn){let r=t.soft&&!t.serve,o=J(innerHeight*.105,34,46),a=Te?e:i,l=Te?i:e,c=nt(7,18,s),f=J(a/o,-1.12,1.12)*(t.serve?3.65:r?3.74:4.12),p=J((Math.hypot(l,a*.68)-7)/(o-5),0,1.12),u=t.serve?5.55+3.12*p:r?1.48+2.32*p:5.14+3.55*p,g=t.base;Ct={x:gt(g.x,f,c),z:gt(g.z,-Lt*u,c)},In=ol=0,t.serve&&Vo()}else if(t.win===Ho)s>7&&(Be=vn()&&Math.abs(e)>Math.abs(i)*1.26?3:i<0?1:2);else if(t.win===qn&&Math.abs(i)>6){let r=i<0?1:2;r!==t.lane&&(Ar(r,Lt),t.lane=r)}}}function ff(n){if(!(!n||n.done)){if(n.done=!0,n.serve){if(n.moved||!n.armed&&!n.soft){Ct||(Ct={x:0,z:-Lt*7.13}),Vo();return}if(Ct||(Ct={x:0,z:-Lt*7.13}),!n.soft&&n.elapsed<.28)return;Qn=n.meter,Mh(n.soft);return}n.redirect&&!n.moved||n.hot&&(Ln=null,Rr(n.soft,Lt,!1,n.at))}}for(let n of["action","alt"]){let t=D(n),e=n==="alt";t.onpointerdown=i=>{i.preventDefault();let s=bs(Lt),r=I==="serve"&&ht===Lt;if(!Hi()||s===ll)return Mh(e);if(!r&&!s||ze||si||Ne||ye||Re&&(!D("curtain").hidden||!Wt||Wt.action))return;let o=s===Dn&&At&&!At.reserved&&At.soft===e&&_t>ja(s);if(s&&Ih(s)&&!Rh(s)&&!o)return;let a=ye={id:i.pointerId,name:"stroke",phase:I,owner:ht,flight:X,soft:e,serve:r,win:s,x:i.clientX,y:i.clientY,at:_t,hot:!!s&&_t<=zs(s).open,armed:!!Ct,elapsed:Ka,meter:Qn,previous:Ln,target:Ct,pick:Be,course:In,redirect:o,originalWall:ie?.choice};if(t.setPointerCapture(i.pointerId),a.base=Ct||{x:0,z:-Lt*(r?7.13:e?2.36:6.43)},!r){if(s===Ho&&!Be&&(Be=1),s===Dn){let l=At||Qi();l&&l.soft!==e&&!Ph&&(a.base={x:J(a.base.x,-3.85,3.85),z:-Lt*(e?2.36:6.43)}),Ct=a.base,In=0}a.hot?(Ln=null,_t<=ja(a.win)&&ff(a)):Mh(e)}},t.onpointermove=i=>{let s=Ir();s&&s.id===i.pointerId&&Bp(i,s)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=i=>{if(ye?.name!=="stroke"||i.pointerId!==ye.id)return;let s=Ir();ye=null,!(!s||s.done)&&(i.type==="pointerup"?(Bp(i,s),ff(s)):(Ln=s.previous,Ct=s.target,Be=s.pick,In=s.course,s.win===qn&&s.originalWall&&Ar(s.originalWall,Lt)))}}var Ph=!1;function cv(n,t,e,i){let s=D("gestureGuide"),r=Hi()&&!ze&&!Ne&&(n||t&&I!=="dig")&&(!At||At.reserved||e&&_t>ja(Dn))&&(!i||!Ce);if(s.hidden===r&&(s.hidden=!r),!r){if(e&&Hi()&&At&&!At.reserved){let l=At.aim.x;$("sub",Math.abs(l)<1.2?"\u4E2D\u592E":l*(X.to.x||Lt)>0?Tn[1]:Tn[2])}return}let o=Ir(),a="";if(n)a=Ct&&!o?.moved?"\u9EC4\u8272\u3067\u30BF\u30C3\u30D7\u3000/\u3000\u306A\u305E\u3063\u3066\u5909\u66F4":Te?"\u2190 \u5DE6\u3000\u53F3 \u2192":"\u2191 \u5965\u5074\u3000\u2193 \u624B\u524D\u5074",$("actT",Ct?"\u30B5\u30FC\u30D6":"\u72D9\u3046"),$("title",o?.moved?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":Ct?o0()?"\u30B3\u30FC\u30B9\u6C7A\u5B9A":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u5927\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u72D9\u3046"),$("sub",Ct?"\u5C0F\u30DC\u30BF\u30F3\u3067\u5B89\u5168\u30B5\u30FC\u30D6":"\u30BF\u30C3\u30D7\u306A\u3089\u4E2D\u592E\u3078");else if(i){let l=o?.lane||ie?.choice;a="\u2191 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000\u2193 \u30AF\u30ED\u30B9",l&&!Ce&&$("title",Tn[l]+"\u3092\u585E\u3050")}else if(I==="set"){let l=g0();a="\u2191 "+l[0]+"\u3000\u2193 "+l[1]+(vn()?"\u3000\u2194 \u30D0\u30C3\u30AF":""),Be&&!At&&$("title",l[Be-1]+"\u3078"+(Qi()||o?"\u3000\u4E88\u7D04\u4E2D":""))}else if(e){let l=(X.to.x||Lt)<0,c=Tn[l?1:2],h=Tn[l?2:1];a=(Te?"\u2190 ":"\u2191 ")+c+(Te?"\u3000\u2192 ":"\u3000\u2193 ")+h;let f=o&&!o.done,p=f?Ct:At?.aim||Ct;if(p&&(f||Qi()||At)){let u=Math.abs(p.x)<1.2?"\u4E2D\u592E":p.x<0?c:h,g=Cr(p.x,p.z)>0,x=(f?o.soft:(At||Qi())?.soft)?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";g?$("title","\u30E9\u30A4\u30F3\u306E\u5916"):f?$("title",x+"\u3000"+u):!At||At.reserved?$("title",u+"\u3000\u4E88\u7D04\u4E2D"):$("sub",u+"\u3000/\u3000\u540C\u3058\u30DC\u30BF\u30F3\u3067\u5909\u66F4")}}s.textContent!==a&&(s.textContent=a),s.classList.toggle("tracking",!!o&&!o.done),!n&&!At&&!Ce&&_t>.42&&$("sub",o?"\u6307\u3092\u96E2\u3057\u3066\u3082\u4E88\u7D04\u3092\u30AD\u30FC\u30D7":Qi()?"\u4E88\u7D04\u6E08\u307F\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7":"\u53F3\u30DC\u30BF\u30F3\u3092\u306A\u305E\u3063\u3066\u4E88\u7D04")}function g0(){let n=H.n===1?[0,2]:H.n===0?[1,2]:[0,1];Lt<0&&n.reverse();let t=n.map(e=>$n(un(Lt,e)).name.split(" ")[0]);return vn()&&t.push("\u30D0\u30C3\u30AF"),t}function ch(n,t){ze||lt||Ne||!dn()||D(n).hidden||(n==="serveLane"&&I==="serve"&&ht===Lt?(Vo(),ol=t,Ct={x:(t-2)*3.06,z:-7.13*Lt}):n==="passLane"&&I==="set"&&ht===Lt&&!At?Be=t:I==="hit"&&Ar(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=D(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!dn()||ze||Ne||lt||ye||(s.preventDefault(),ch(n,i+1),ye={id:s.pointerId,phase:I,owner:ht,flight:X,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!ye||ye.id!==s.pointerId)return;if(ye.phase!==I||ye.owner!==ht||ye.flight!==X||ze||lt||Ne){ye=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;ye.index!==o&&(ch(n,o),ye.index=o)}if(r===D("action")||r===D("alt")){if(n==="serveLane"&&r===D("action"))return;ye=null,Mh(r===D("alt"))}},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{ye?.id===s.pointerId&&(ye=null)},e.addEventListener("click",s=>{dn()&&(s.stopImmediatePropagation(),s.detail===0&&ch(n,i+1))},!0)})}var zp=null;function hv(n,t,e,i){let s=dn(),r=s&&!lt&&!Ne,o=Hi();if(zp!==s){zp=s;for(let l of["aimLane","wallLane"])for(let c of D(l).children)c.textContent=s?c.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):c.dataset.label}if(D("padZone").hidden=!r||!bh,D("serveLane").hidden=o||!r||!n,D("passLane").hidden=o||!r||!t||I!=="set"||!!At,!r)return;if(n){Ws("serveLane",ol-1);let l=Te?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(D("serveLane").children).forEach((c,h)=>{c.textContent!==l[h]&&(c.textContent=l[h])}),Ct||$("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("actT",Ct?"\u30B5\u30FC\u30D6":"\u4E2D\u592E\u3067\u6E96\u5099"),$("sub",Ct?gh()?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B"),gh()&&$("title","\u30B3\u30FC\u30B9\u3092\u9078\u629E\u4E2D")}else if(t&&I==="set"&&!At){let l=g0();Array.from(D("passLane").children).forEach((c,h)=>{c.hidden=h>=l.length,!c.hidden&&c.textContent!==l[h]&&(c.textContent=l[h])}),Ws("passLane",Be-1),Be||$("title","\u30C8\u30B9\u5148\u3092\u9078\u307C\u3046"),Be&&$("title",Be===3?$n(un(Lt,3)).name.split(" ")[0]+"\u3000\u30D0\u30C3\u30AF\u30A2\u30BF\u30C3\u30AF":l[Be-1]+"\u306B\u30C8\u30B9"),$("sub",_t<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Be?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?ie?.choice?!Ce&&_t<.55&&$("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):$("sub",Ce?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!At?Ct||$("sub",H.run?.automatic||!zn(H)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":Te?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":Lt===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&I==="dig"&&!At&&$("sub",_t<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");let a=bs(Lt);a?av(a):(D("action").classList.toggle("now",!!n&&Qn>.79&&Qn<.9),D("action").classList.remove("booked"),D("alt").classList.remove("booked","now")),I==="feed"&&$("sub",Yn()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}onkeydown=n=>{if(!Ne){if(Re&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&D("quit").click();return}if(!lt&&!ze&&!Ne&&I==="set"&&!n.repeat&&!At&&ne(ht)&&(!Re||Lt===ht)){let t=(te&&ht===-1?["KeyJ","KeyK","KeyL"]:["Digit1","Digit2","Digit3"]).indexOf(n.code);if(t>=0&&(t<2||vn())){Be=t+1;return}}if(!lt&&!ze&&I==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),te?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){Ar(t+1,1);return}if(e>=0){Ar(e+1,te?-1:1);return}n.code==="KeyR"&&(In=0)}if(lt){n.preventDefault(),n.code==="Escape"&&Af(!1),n.code==="Space"&&!n.repeat&&D("run").click(),n.code==="ArrowLeft"&&Th(-1),n.code==="ArrowRight"&&Th(1);return}if(!n.repeat){if((n.code==="KeyR"||I==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(Ct=null),n.code==="Enter"&&te&&!ze&&n.preventDefault(),nn[n.code]=!0,n.code==="Escape"&&!si&&qs(!ze),n.code==="KeyC"&&D("camera").click(),te&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),Rr(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),Rr(n.code!=="Space"))}}};onkeyup=n=>nn[n.code]=!1;onblur=()=>{if(ye=null,xi(),!Ne){if(lt){ul(!0);return}(I!=="serve"||ht<0)&&qs(!0),nn={},xi()}};oncontextmenu=n=>n.preventDefault();var Ei="auto",_s=1,Oa=0,Ba=0,df=0,za=0,uv=["high","auto","light"];try{let n=localStorage.getItem("court.picture");uv.includes(n)&&(Ei=n)}catch{}function x0(){return Math.min(Ei==="light"?1.1:Ei==="high"?2.2:1.65,devicePixelRatio,Math.sqrt((Ei==="high"?215e4:Ei==="light"?84e4:15e5)/(innerWidth*innerHeight)))}function Lh(){Oa=Ba=za=0,df=performance.now(),_s=1;for(let n of D("picture").querySelectorAll("button"))n.setAttribute("aria-pressed",n.dataset.grade===Ei);hl()}for(let n of D("picture").querySelectorAll("button"))n.onclick=()=>{Ei=n.dataset.grade;try{localStorage.setItem("court.picture",Ei)}catch{}Lh()};function fv(n,t){if(!dn()||document.hidden||Ne||lt||ze||Wt?.until||n<=0||t-df<1400||(Oa+=Math.min(100,n),Ba++,Ba<22||Oa<1e3))return;let e=Oa/Ba,i=x0(),s=Math.min(1,(Ei==="light"?1:Ei==="high"?1.45:1.22)/i),r=_s;za=e<21?za+1:0,e>28?_s=Math.max(s,_s-.14):za>=2&&(_s=Math.min(1,_s+.14),za=0),Math.abs(r-_s)>1e-4&&(Xs.setPixelRatio(i*_s),df=t),Ba=Oa=0}function hl(){document.body.classList.toggle("touchUI",dn());let n=innerWidth,t=innerHeight,e=n/t;Xs.setPixelRatio(x0()*_s),Xs.setSize(n,t,!1);let i=Math.min(devicePixelRatio,Ei==="light"?1:1.6,Math.sqrt(125e4/(n*t)));mr.width=Math.round(n*i),mr.height=Math.round(t*i),mr.style.width=n+"px",mr.style.height=t+"px",Mf.setTransform(mr.width/n,0,0,mr.height/t,0,0),!Q1(e)&&(Se.aspect=e,Se.position.set(0,Te?13.8:8.7,Te?17.8:16.9),Se.lookAt(0,.8,Te?2.95:3.65),Se.fov=Math.max(Te?44:46,Math.atan((Te?.392:.461)/e)*360/rn),Se.updateProjectionMatrix(),Se.updateMatrixWorld())}var bh=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==bh&&(ye=null,xi(),bh=n,Te=lt||Re?!1:!n,mf=!n),hl(),ze&&Ci()};Lh();var _0=["title","sub","actT","altT"],hh=Object.create(null),pf=!1,$=(n,t)=>{pf&&_0.includes(n)?hh[n]=t:D(n).textContent!==t&&(D(n).textContent=t)},kp=oe();function Ci(){if(pf=!0,!lt&&!Re){let d=Bo()+" vs "+Bo();$("size",d),$("mode",Vs()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+d:Yn()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+d:fe?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+d:(te?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let d of yn)d.r.visible&&(Gy(d),py(d),dy(d));let n=de.position;if(Xy.position.set(n.x,.024,n.z),!lt&&!Te&&n.y>3.3){let d=J((n.y-3.3)*.022,0,.044);Se.projectionMatrix.elements[9]=.121+d*2,Sn.offset.y=d}else Te||(Se.projectionMatrix.elements[9]=.121,Sn.offset.y=0);if(!Te){let d=Se.projectionMatrix.elements,_=Se.position.length(),S=innerWidth/innerHeight,y=nt(.54,1.155,an),C=lt&&hn<4?gv(S):null,w=C?C.zoom:lt?S<1.1?gt(1.37,1.54,y):gt(1.48,1.82,y):1,E=C?C.sx:lt?w*J(1.785/S,.84,3.78):1;if(d[0]=_/9.55*E,d[5]=_/5.35*w,lt){let P=nt(.37,1.22,an),b=S>1.1?-.169:gt(-.342,-.141,P),M=S>1.1?gt(-.052,-.144,y):gt(-.065,-.111,y);C&&(b=C.mid,M=C.shift),d[8]=E*b,d[9]=w*(.121+M),Sn.repeat.set(1/E,1/w),Sn.offset.set((1-1/E+b)/2,(1-1/w+M)/2)}else d[8]=0,Sn.repeat.set(1,1),Sn.offset.x=0}if(!Te&&!lt&&dn()&&bh){let d=Se.projectionMatrix.elements,_=J(.9+(innerHeight-390)*43e-5,.86,1);d[5]*=_,d[9]=(1+d[9])*_-1,Sn.repeat.y=1/_,Sn.offset.y=1-(1-Sn.offset.y)/_}Te||Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Re&&(Qe=ht===Lt?H:I==="hit"?Yt:un(Lt,1),$("mode",Lt===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t;(I==="dig"||I==="set"||I==="hit")&&Qe===H?(t=kp.set(0,.738,-.031).applyQuaternion(Qe.body.quaternion).multiply(Qe.r.scale).applyQuaternion(Qe.r.quaternion).add(Qe.r.position),t.y+=.31,t.project(Se),t.y+=10/innerHeight,I==="hit"&&(t.x-=Qe.s*nt(0,.42,.61-_t)*.039)):t=kp.set(Qe.x,2.05+Qe.jump-(I==="hit"?.35:0),Qe.z+(I==="hit"?.22:0)).project(Se),I==="hit"&&!Te&&Qe!==H&&(t.x-=.012),t.x=J(t.x,-.934,.94),D("marker").style.left=(t.x+1)*50+"%",D("marker").style.top=(1-t.y)*50+"%",wo.position.set(Qe.x,.03,Qe.z),lf.position.copy(wo.position),tf.position.copy(wo.position),tf.position.y=.035;let e=I==="dig"&&(X.kind==="cover"||X.help),i=lh(ht)&&I==="serve",s=!e&&(lh(ht)&&["dig","set","hit"].includes(I)||I==="hit"),r=lh(ht)&&I==="hit",o=I==="hit"&&ht!==Lt&&!te,a=ht<0?H:I==="hit"?Yt:un(-1,1),l=oe(a.x,2.16+a.jump,a.z).project(Se);D("opp").hidden=!te,D("opp").style.left=(l.x+1)*50+"%",D("opp").style.top=(1-l.y)*50+"%",af.visible=te,af.position.set(a.x,.03,a.z),te&&I==="hit"?$("p2hint",ht===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):$("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),Cn.visible=i||r;let c=r&&Ir(),h=c&&!c.done&&c.win===Dn,f=r&&(h?c.soft:At?.soft??Qi()?.soft),p=h?Mr(f):At?.aim??Mr(f);if(Cn.position.set(p.x,.032,p.z),gr.visible=Cn.visible,gr.position.copy(Cn.position),gr.scale.setScalar(1+Math.sin(ge*8)*.22),Na.visible=Fa.visible=s&&!(r&&H.run&&(H.run.plant||H.jump>.02)),s){let d=vh(o?Yt:H);Na.position.set(d.x,.032,d.z),Fa.position.copy(Na.position),Fa.scale.setScalar(.75+_t*1.53)}let u=r&&At?.soft;Ua.visible=ah.visible=r&&!Hi()&&!At&&(!Ct||Math.abs(Ct.z)>4.55);let g=Mr(!0);Ua.position.set(g.x,.052,g.z),ah.position.copy(Ua.position),r&&Ct&&!At?Cn.material.color.setHex(Math.abs(Ct.z)<=4.55?5505021:16772442):Cn.material.color.setHex(16776430);let x=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",Ct?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&I==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&I==="set"?["\u30C8\u30B9","\u901F\u653B",Te?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",I==="point"?ke.join("\u3000\u2013\u3000"):I==="throw"?"\u30B5\u30FC\u30D6":ht<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(gr.material.color.setHex(r&&(Ct&&Math.abs(Ct.z)<=4.55||At?.soft)?1306623:16769844),wo.material.color.setHex(s&&_t<=.44?7339909:65522),$("title",(te&&(i||s)?ht===1?"1P\u3000":"2P\u3000":"")+(At||!te&&Ce&&o?u?"\u30D5\u30A7\u30A4\u30F3\u30C8":At?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":x[2])),I==="feed"&&$("title",rl[tn]+"\u3092\u8A66\u3059"),Vs()&&I==="point")$("title",Ct?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),$("sub","");else if(fe&&I==="point"){let d=D("flash").textContent;$("title",je===1?d.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":d.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":d.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(fe&&r&&!At&&!Ct&&$("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&Ct&&!At&&Math.abs(Ct.z)<=4.55&&$("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),$("actT",x[0]),$("altT",x[1]),$("sub",i?te?ht===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?At||!te&&Ce?"":_t<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!lt&&I==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(d=>D("flash").textContent.includes(d))&&(Cn.visible=!0,Cn.position.set(de.position.x,.032,de.position.z),Cn.material.color.setHex(D("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!lt){let d=Cr(p.x,p.z),_=d>1e-5,S=Math.abs(p.z)<(i?5.38:3.59),y=_?16726856:S?16750638:d>-.36?16768597:8454134;r&&Hi()&&!_&&(y=f?4390896:16768582),Cn.material.color.setHex(y),gr.material.color.setHex(y),Cn.scale.setScalar(_?1.19:1),At||(_?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*d)+" cm"):S?$("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):d>-.36?$("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*d))+" cm"):i&&$("title",Ct?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&$("sub",te?ht===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!lt&&Zn!==2){let d=o?Yt:H,_=vh(d),S=Ge(d,_.x,_.z),y=r&&_t<=.41;!At&&!(o&&Ce)&&(y?(!Ct&&Cr(p.x,p.z)<-.36&&Math.abs(p.z)>3.59&&$("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),$("sub",_t<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):S>.55?($("title",(te?ht===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":I==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+S.toFixed(1)+" m"),$("sub",_t<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):($("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":I==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),$("sub",_t<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":I==="set"?Te?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}Vs()&&I==="serve"&&$("sub",Ct?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),I==="serveTest"&&$("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&($("title",ht===Lt?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),$("actT","\u30AB\u30D0\u30FC"),$("sub",ht===Lt?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),$("altT","\u2014")),(!dn()||lt||Ne||!bs(Lt))&&(D("sweet").style.right=(i?10:11.9/Me)+"%",D("sweet").style.width=(i?11:8.8/Me)+"%"),D("bar").hidden=!(i||s),D("tick").style.left=100*(i?Qn:1-_t/Me)+"%",D("good").style.width=i?"32%":Math.min(100,44/Me)+"%",D("action").style.opacity=D("alt").style.opacity=i||s?"1":".45",D("action").style.background=s&&_t<.44?"#087c56":"";for(let d of[wo,tf,lf])d.visible=!lt;if(lt)for(let d of[Cn,gr,Na,Fa,Ua,ah])d.visible=!1;ev(i,r),hv(i,s,r,o),cv(i,s,r,o);let m=!lt&&I==="point"&&me?.ground&&me.lane;D("flash").classList.toggle("finish",!!m),m&&!fe&&$("sub","\u30D6\u30ED\u30C3\u30AF\u3092\u304B\u308F\u3057\u305F\uFF01"),pf=!1;for(let d of _0)hh[d]!==void 0&&$(d,hh[d]),hh[d]=void 0;Xs.render(ii,Se),My()}var ef;function dv(){let n=yn.map(r=>({...r})),t=de.position.clone(),e=de.rotation.clone(),i={serveOrder:No,lastWall:Io,wall:ie,highlight:_h,until:Oo,course:In,clock:ge,training:fe,feed:zi,assist:Za,phase:I,owner:ht,selected:Qe,actor:H,server:je,scores:ke,rem:_t,dur:Me,move:Ja,flight:X,wait:pi,flashTime:$a,queue:At,combo:ki,blockX:$e,stop:si,serveMeter:Qn,tip:mh,impact:Tr,quality:_n,teamHit:Fo,second:Ae,aimed:Ct,cpuSoft:Oi,reason:xr,memory:mi,guard:Yt,defense:Ce,burst:me,freeze:ji},s=D("flash").textContent;return()=>{({serveOrder:No,lastWall:Io,wall:ie,highlight:_h,until:Oo,course:In,clock:ge,training:fe,feed:zi,assist:Za,phase:I,owner:ht,selected:Qe,actor:H,server:je,scores:ke,rem:_t,dur:Me,move:Ja,flight:X,wait:pi,flashTime:$a,queue:At,combo:ki,blockX:$e,stop:si,serveMeter:Qn,tip:mh,impact:Tr,quality:_n,teamHit:Fo,second:Ae,aimed:Ct,cpuSoft:Oi,reason:xr,memory:mi,guard:Yt,defense:Ce,burst:me,freeze:ji}=i),yn.forEach((r,o)=>Object.assign(r,n[o])),de.position.copy(t),de.rotation.copy(e),D("a").textContent=ke[0],D("b").textContent=ke[1],D("s1").textContent=je===1?"\u25CF":"",D("s2").textContent=je===-1?"\u25CF":"",D("flash").textContent=s,nn={},xi()}}var an=0,Eo=.42,tl=!0,Sh=!1,mf=!1,br=1.91,hn=0;var pv=[.14,1.59,2.88,1.24,.3,.3],mv=[1.55,1.39,1.57,4.87,1.91,1.91];function Ef(){if(ge=0,yn.forEach((n,t)=>{n.step=t*.81,n.col=void 0,n.facing=void 0,n.faceAt=void 0}),bf(),je=ht=1,zi=0,fe=hn>=4,si=ze=!1,ke=[0,0],nn={},xi(),fn(""),Sh=hn===5,an=-pv[hn],br=mv[hn],D("seek").max=Math.round(br*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===hn)),hn>=4)cf(),Ct=Sh?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{wr();let n=yh(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Jn(n,"",2),H=un(-1,0),de.position.set(-2.6,3.08,-1.29),c0(1,2,5.3,1.02,.71,"spike")}ji=0}function Gs(n){for(n<an-1e-5&&Ef();an<n-1e-6;){!At&&_t<.17&&ht===1&&(I==="hit"&&hn<4&&(Ct={x:$e+($e-X.to.x)*6.2/Math.abs(X.to.z),z:-6.2}),["hit","dig","set"].includes(I)&&Rr(Sh));let i=Math.min(.006,n-an);Go(i),an+=i}ji=0,D("seek").value=Math.round(an*1e3);let t=ge,e=hn===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":hn===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":hn===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":hn===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":I==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":I==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":an<.49?"\u52A9\u8D70":an<.741?"\u8E0F\u307F\u5207\u308A":an<1.064?"\u7A7A\u4E2D\u59FF\u52E2":an<1.212?Sh?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":an<1.53?"\u632F\u308A\u629C\u304D":an<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";$("motionName",e),$("elapsed",an.toFixed(2)+"s")}function y0(n){hn=n,Ef(),Gs(0),ul(!1),Ci()}function gv(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[hn],i=e*J(1.785/n,hn===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][hn],r=[-.143,.062,-.092,-.036][hn];return hn===3&&t&&(s=gt(-.346,-.223,nt(1.91,3.41,ge))),{zoom:e,sx:i,mid:J(s,1/i-1,1-1/i),shift:r}}function xv(n){let t=J(innerWidth/1070,.64,1.3);n.save();for(let e of pn(1)){let i=I==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":I==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":I==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":I==="dig"&&e===H?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=ei(oe(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),I==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function Af(n){n!==lt&&(ye=null,xi(),n?(ef=dv(),mf=Te,Te=!1,Za=!0,$("closeFilm",fe?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):Te=innerWidth/innerHeight<=1.1||mf,lt=n,document.body.classList.toggle("film",lt),D("filmBar").hidden=!lt,D("filmTop").hidden=!lt,n?(tl=!0,D("run").textContent="\u505C\u6B62",Ef(),Gs(0)):(ef(),ef=null,a0()),hl(),Ci())}function ul(n){tl=!n,D("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}D("form").onclick=()=>Af(!0);D("closeFilm").onclick=()=>Af(!1);D("run").onclick=()=>{ul(tl),tl&&an>=br-1e-4&&Gs(0)};D("seek").oninput=()=>{ul(!0),Gs(Number(D("seek").value)*.001),Ci()};D("rate").onclick=()=>{Eo=Eo===.42?1:Eo===1?.2:.42,$("rate",Eo===.42?"\u30B9\u30ED\u30FC":Eo===1?"\u7B49\u901F":"\u4F4E\u901F")};function Th(n){ul(!0),Gs(J(an+n/60,0,br)),Ci()}D("backFrame").onclick=()=>Th(-1);D("nextFrame").onclick=()=>Th(1);D("shot").onclick=()=>y0((hn+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>y0(t));function _v(n){if(!tl)return;let t=an+n*Eo;t>=br?(Gs(br),an=t,an>br+.2&&Gs(0)):Gs(t),Ci()}var Ai=0,ln=2,cn=0,v0=null;function Vp(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function Ws(n,t){let e=D(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}var yv=[[122,208],[120,206],[113,209],[113,205],[110,203],[118,203],[122,203],[112,201],[111,202],[114,203],[121,198],[116,198],[113,198],[110,198],[110,198],[116,196],[120,196],[113,196],[110,196],[112,196]];function M0(){let n=D("bust"),t=n.getContext("2d"),e=uh[cn]?.[0].image;if(!e){n.hidden=!0;return}let i=Ai===1;t.clearRect(0,0,320,320);let s=(g,x,m)=>{let d=new Path2D(g);t.fillStyle=x,t.fill(d),m&&(t.lineWidth=2,t.strokeStyle=m,t.stroke(d))},r="#"+_f[cn].toString(16),o="#10172b",a=i?"#70142c":"#0b2768",l=i?"#dd293c":"#164fb3",c=i?"#ffab44":"#66edff";s("M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",r,o),s("M122 168L198 168L198 190L160 216L130 204L119 197Z","#66242a77"),s("M122 186L145 234L114 215Z","#81332c50"),s("M199 191L176 236L198 214L209 209Z","#79352c42"),s("M143 223L159 227L175 223L161 231Z","#75362c72"),s("M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",l,o);for(let g of[0,1])t.save(),g&&(t.translate(320,0),t.scale(-1,1)),s("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z",a),s("M0 320L11 262L23 250L6 320Z",c),s("M25 240L94 210L107 220L42 242L57 262Z","#ffffff"),s("M27 248L85 228L34 252Z",c),s("M94 208L107 199L115 217L160 240V266L105 229Z",o),s("M95 217L113 233L160 259V265L106 234Z","#ffffff"),s("M78 247L90 282L87 260L128 274Z","#ffffff20"),s("M57 320L71 294L95 320Z",a),t.restore();s("M228 267L248 265L246 288L237 294L226 289Z","#fff"),s("M229 270H245L237 288Z",c),s("M89 284L103 270L107 273L110 269L119 282L108 276Z","#fff"),t.fillStyle="white",t.font="italic 900 26px Arial",t.textAlign="center",t.fillText(i?"AKATSUKI":"AONAGI",160,309,135);let[h,f]=yv[cn],p=191/f,u=(f+3)/220;t.drawImage(e,0,0,e.width,e.height*u,160-h*p,5,220*p,220*p*u),n.hidden=!1}var Hp="",nf=-1,Gp=-1,oh=-1;function Lr(){pr[3]=ri?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=Bo(),t=Kn[Ai],e=Os[cn],i=t.indexOf(cn);Ws("format",ni?0:ri?1:2),Ws("myTeam",Ai),Ws("moveTypes",tn),ts?w0():$("explain",ly[tn]);let s=te?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU";D("myTeam").lastElementChild.textContent!==s&&(D("myTeam").lastElementChild.textContent=s);let r=D("cards"),o=D("positions");r.childElementCount||(r.innerHTML=Os.map((l,c)=>'<button class="card4" data-id="'+c+'" aria-pressed="false" aria-label="'+l.name+" "+l.role+'">'+Vp(c)+"<i></i><b>"+l.name+"</b></button>").join(""),D("meter").innerHTML=ry.map(l=>"<span>"+l+"<b></b><i></i></span>").join(""));let a=t.slice(0,n).join(",");if(a!==Hp){Hp=a;for(let l=0;l<Os.length;l++){let c=t.indexOf(l),h=c>=0&&c<n,f=r.children[l].children[1],p=h?pr[c]:Os[l].role;f.textContent!==p&&(f.textContent=p),f.classList.toggle("pick",h)}o.childElementCount!==n&&(o.innerHTML=t.slice(0,n).map((l,c)=>'<button data-slot="'+c+'" aria-pressed="false">'+Vp(0)+"<span><small></small><b></b></span></button>").join(""),oh=-1);for(let l=0;l<n;l++){let c=o.children[l],h=t[l];c.dataset.player!==String(h)&&(c.dataset.player=h,c.firstElementChild.style.setProperty("--spot",h%5*25+"% "+Math.floor(h/5)*100/3+"%"),c.querySelector("small").textContent=vn()&&l===2?"\u53F3\u7FFC\u30FB\u521D\u7403":pr[l],c.querySelector("b").textContent=Os[h].name.split(" ")[0])}}oh!==ln&&(o.children[oh]?.setAttribute("aria-pressed","false"),o.children[ln].setAttribute("aria-pressed","true"),oh=ln),(nf!==cn||Gp!==Ai)&&(r.children[nf]?.setAttribute("aria-pressed","false"),r.children[cn].setAttribute("aria-pressed","true"),nf=cn,Gp=Ai,D("hero").firstElementChild.style.setProperty("--spot",cn%5*25+"% "+Math.floor(cn/5)*100/3+"%"),M0(),D("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",D("heroInk").lastElementChild.textContent=e.name,e.v.forEach((l,c)=>{let h=D("meter").children[c];h.style.setProperty("--rank",l+"%"),h.style.setProperty("--hue",l>=90?"#ffdd67":"#66e8ff"),h.firstElementChild.textContent=l}),D("note").innerHTML="<b>"+Ro[cn][0]+"</b>\u3000"+Ro[cn][1]),D("sign").disabled=ln===i,$("sign",ln===i?pr[ln]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?pr[i]+" \u3068 "+pr[ln]+" \u3092\u5165\u308C\u66FF\u3048":pr[ln]+"\u306E"+Os[t[ln]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3")}function Cf(n){v0=JSON.stringify([Kn,ni,tn,ri]),Ne=!0,nn={},xi(),Ai=ts&&Lt===-1?1:0,ln=2,cn=Kn[Ai][ln],D("draft").hidden=!1,D("exitDraft").hidden=!n,D("home").hidden=n,Lr()}D("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(v0);Kn[0]=n[0],Kn[1]=n[1],ni=t,ri=i,tn=e,Ne=!1,D("draft").hidden=!0,si||qs(!1)};D("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(cn=Number(t.dataset.id),Lr())};D("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&(ln=Number(t.dataset.slot),cn=Kn[Ai][ln],Lr())};D("sign").onclick=()=>{let n=Kn[Ai],t=n.indexOf(cn);t>=0&&(n[t]=n[ln]),n[ln]=cn,Lr()};var Dr=(n,t)=>Array.from(D(n).children).forEach((e,i)=>e.onclick=()=>t(i));Dr("format",n=>{ni=n===0,ri=n===1,ln>=Bo()&&(ln=2,cn=Kn[Ai][ln]),Lr()});Dr("myTeam",n=>{Ai=n,cn=Kn[n][ln],Lr()});Dr("moveTypes",n=>{tn=n,Lr()});Dr("aimLane",n=>Ar(n+1));Dr("variants",n=>{n===3?yf*=-1:n===4?Do=!Do:tn=n,D("reset").click(),pi=.46,fn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?Do?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":rl[n],.55)});function Rf(n){Ne=!1,D("draft").hidden=!0,fe=!!n,al=n==="block",Do=!1,vr=!1,yf=Ai===0&&ln===0?-1:1,zi=0,n&&te&&(te=!1,document.body.classList.remove("duo"),D("form").hidden=!1,D("practice").hidden=!1,$("duo","2\u4EBA\u5BFE\u6226")),D("duo").hidden=fe,$("practice",fe?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),$("approach","\u64CD\u4F5C\u3000"+rl[tn]),D("reset").click(),Lh(),Go(0),Ci()}D("editTeam").onclick=()=>Cf(!0);D("approach").onclick=()=>{tn=(tn+1)%3,$("approach","\u64CD\u4F5C\u3000"+rl[tn]),H?.run&&H.run.time<-.42&&ne(H.s)&&(H.run=null)};D("kickoff").onclick=()=>Mv();D("trial").onclick=()=>Rf(!0);D("blockTrial").onclick=()=>Rf("block");Dr("lessons",n=>{xh=n,D("reset").click(),pi=.48,fn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});Dr("wallLane",n=>Ar(n+1,1));var Xa={timeout:"\u5FA9\u5E30\u3067\u304D\u308B\u6642\u9593\u3092\u904E\u304E\u307E\u3057\u305F\u3002\u65B0\u3057\u3044\u30EB\u30FC\u30E0\u3067\u5BFE\u6226\u3057\u3066\u304F\u3060\u3055\u3044\u3002",revision:"\u5BFE\u6226\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u9055\u3044\u307E\u3059\u30022\u4EBA\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Wp=Kn.map(n=>n.slice()),el=n=>{di?.readyState===1&&di.send(JSON.stringify(n))};function b0(n,t=!1){$("notice",n),D("notice").classList.toggle("warn",t)}function Sr(n=""){Te=innerWidth/innerHeight<=1.1;let t=di;di=null,t&&(t.readyState===1&&Wt&&!Wt.ended&&t.send(JSON.stringify({type:"leave"})),t.close(4e3,"Leave")),clearTimeout(wh),clearTimeout(nl),qa="",clearTimeout(Po),clearInterval(ph),Wt=null,Re=!1,ts="",Lt=1,Pr=0,yr=!1,Ne=!0,ze=si=te=fe=vr=al=lt=!1,nn={},xi(),ye=null,D("gestureGuide").hidden=!0,D("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),D("modal").hidden=D("draft").hidden=D("curtain").hidden=D("roomNum").hidden=D("status").hidden=D("quit").hidden=!0,D("lobby").hidden=!1,D("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])D(e).disabled=!1;D("practice").hidden=D("form").hidden=!1,D("duo").hidden=!0,hl(),$("practice","\u653B\u6483\u7DF4\u7FD2"),$("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),$("marker","1P"),Kn[0]=Wp[0].slice(),Kn[1]=Wp[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),b0(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}var qa="",wh,nl;function S0(n=2e4,t=!1){let e=Wt;if(!e||e.ended)return;let i=Date.now();e.until=Math.min(e.until||1/0,i+n),clearTimeout(nl),nl=setTimeout(()=>{Wt===e&&e.until&&Sr(Xa.timeout)},Math.max(0,e.until-i)),xi(),nn={},ye=null,zo(t?"\u76F8\u624B\u306E\u901A\u4FE1\u3092\u5F85\u3063\u3066\u3044\u307E\u3059":"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F","\u81EA\u52D5\u3067\u518D\u63A5\u7D9A\u4E2D\u2026")}function ka(n){if(di!==n)return;if(!qa||!Wt||Wt.ended)return Sr(Xa.lost);let t=Wt;di=null,clearTimeout(Po),n&&n.readyState<2&&n.close(4011,"Retry"),S0(),clearTimeout(wh),wh=setTimeout(()=>{Wt===t&&t.until&&!di&&If(ts,!0)},Math.min(2100,450*(1+t.attempts++)))}function vv(){let n=Wt;if(!(!n||n.ended)){clearTimeout(nl),clearTimeout(Po),clearTimeout(wh),n.until=0,n.attempts=0,n.next=n.nextPart=n.last=performance.now();for(let t of n.local.values())el(t);n.finished?(zo((ke[0]>ke[1]?1:-1)===Lt?"\u52DD\u5229":"\u6557\u5317",ke.join("\u3000\u2212\u3000")),el({type:"end"})):n.tick<60?zo("\u901A\u4FE1\u304C\u623B\u308A\u307E\u3057\u305F",String(Math.ceil((60-n.tick)/20)),!0):(D("curtain").hidden=!0,fn("\u5BFE\u6226\u518D\u958B",.8))}}function If(n,t=!1){if(di)return;let e;try{let i=(location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n+"?v=12";e=t?new WebSocket(i,["court-v5","seat."+qa]):new WebSocket(i)}catch{return t?ka(null):Sr("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}di=e,b0("\u63A5\u7D9A\u4E2D\u2026");for(let i of["cpuGame","make","join"])D(i).disabled=!0;Po=setTimeout(()=>{di===e&&(t?ka(e):Sr(Xa.lost))},t?3800:12e3),e.onclose=()=>ka(e),e.onerror=()=>{e===di&&ka(e)},e.onmessage=i=>{if(e!==di)return;let s=JSON.parse(i.data);if(Array.isArray(s)){if(!Wt||Wt.finished)return;let r=s[0];if(r<Wt.tick||r>Wt.tick+15)return;Wt.remote.set(r,s),Wt.last=performance.now();return}if(s.type==="error")return Sr(Xa[s.why]||Xa.lost);s.type==="hello"&&(clearTimeout(Po),Lt=s.slot?-1:1,ts=s.num,document.body.classList.add("net"),D("lobby").hidden=!0,D("roomNum").hidden=D("status").hidden=!1,$("roomNum","ROOM\u3000"+ts),$("home","\u9000\u51FA"),$("kickoff","\u6E96\u5099\u5B8C\u4E86"),T0()),s.type==="lobby"&&(Wa=s.ready,Ne&&w0()),s.type==="start"&&(qa=s.key,bv(s.teams)),s.type==="hold"&&(clearTimeout(Po),S0(s.ms,!0)),s.type==="resumed"&&vv(),s.type==="finished"&&(clearTimeout(nl),qa="",Wa=[!1,!1],Wt&&(Wt.ended=!0,D("again").hidden=!1))}}function T0(){Re=!1,Wt=null,si=ze=!1,yr=!1,fe=!1,D("curtain").hidden=D("quit").hidden=!0,tn=0,ni=!1,ri=!0,Cf(!1)}function w0(){let n=Lt===1?0:1;yr=!!Wa[n],D("draft").classList.toggle("locked",yr),$("kickoff",yr?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),$("status",Wa.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":Wa[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),$("explain",Lt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function Mv(){if(!ts)return Rf(!1);let n=Kn[Lt===1?0:1].slice(0,4);new Set(n).size===4&&el({type:"ready",team:yr?null:n})}function zo(n,t,e=!1,i=!1){D("curtain").hidden=!1,D("curtain").classList.toggle("count",e),$("flag",n),$("countdown",t),D("again").hidden=!Wt?.ended,D("cancelQuit").hidden=!i}function bv(n){Ne=!1,Re=!0,yr=!1,D("draft").hidden=!0,D("draft").classList.remove("locked"),D("quit").hidden=!1;for(let t=0;t<2;t++)Kn[t]=[...n[t],...Os.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(Lt===1?0:1))),$("marker","\u81EA\u5206"),Pr=0,ge=0,sn=1,Zn=1,tn=0,Za=!1,Ga=!0,fe=te=!1,ri=!0,ni=!1,Te=!1,Wt={attempts:0,until:0,remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},D("reset").click(),Lh(),Go(0),Ci(),zo(Lt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(ph),ph=setInterval(qp,10),qp()}function Sv(){if(!Wt||Wt.finished)return;Wt.finished=!0,ze=si=!0,clearInterval(ph),xi();let n=ke[0]>ke[1]?1:-1;zo(n===Lt?"\u52DD\u5229":"\u6557\u5317",ke.join("\u3000\u2212\u3000")),el({type:"end"})}function Tv(n,t=!1,e=_t){if(!Wt||Wt.finished||Wt.tick<60||Wt.action||!D("curtain").hidden||ht!==Lt&&I!=="hit"||!["serve","hit","set","dig"].includes(I))return;if(I!=="serve"&&_t>.71){fn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let i=ht===Lt?Mr(I==="hit"&&n,Lt):null;Wt.action={a:n?2:1,stage:Pr,reserved:t,meter:I==="serve"?1+Math.round(Qn*1e3):bs(Lt)?1+Math.round(e*1e3):0,x:Math.round((i?.x||0)*100),z:Math.round((i?.z||0)*100),pick:Be}}function wv(){d0();let n=Wt.action;Wt.action=null;let t=Hs(Lt),e=Wt.wall;return Wt.wall=0,[Wt.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??Pr,n?.reserved?1:0,n?.meter??0]}function Xp(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(Wt.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===Pr&&(s[4]&&I==="hit"&&ht!==r&&Sf(s[4],r),s[3])){let o=Ct,a=Be;Ct=s[6]?{x:s[5]/100,z:s[6]/100}:null,Be=s[7],r===ht&&I==="serve"&&s[10]>=1&&s[10]<=1001&&(Qn=(s[10]-1)/1e3);let l=bs(r),c=l&&s[10]>0?J((s[10]-1)/1e3,_t,_t+.2):_t;Rr(s[3]===2,r,!!l&&s[9]===1,c),Ct=o,Be=a}}Wt.remaining=5}function qp(){let n=Wt;if(!n||n.finished||n.until)return;let t=performance.now();if(t-n.last>5500)return ka(di);if(t-n.last>1900&&n.tick>=60&&D("curtain").hidden&&$("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=wv();n.local.set(e[0],e),el(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),ks=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i-12),n.remote.delete(i),n.tick<60){$("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(D("curtain").hidden=!0,$("flash","")),Lt===1?Xp(s,r):Xp(r,s)}Go(.0076*f0()),n.remaining--,n.nextPart+=10}}finally{ks=!1}}D("cpuGame").onclick=()=>{D("lobby").hidden=!0,ni=!1,ri=!0,$("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),Cf(!1)};D("make").onclick=()=>If("create");D("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};D("joinForm").onsubmit=n=>{n.preventDefault();let t=D("pin").value;/^[1-9]\d{5}$/.test(t)&&If(t)};D("home").onclick=D("homeCpu").onclick=D("leaveNow").onclick=()=>Sr();D("quit").onclick=()=>{!Wt?.finished&&!Wt?.until&&Wt.tick>=60&&zo("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};D("cancelQuit").onclick=()=>D("curtain").hidden=!0;D("again").onclick=()=>{Wt?.ended&&T0()};D("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(ts),$("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>$("roomNum","ROOM\u3000"+ts),1050)}catch{$("roomNum",ts)}};Sr();wf(cl,!1);wr();Go(0);Se.updateMatrixWorld();var sf=performance.now();function Va(n){fv(n-sf,n);let t=Math.max(0,Math.min(.09,(n-sf)*.001));if(sf=n,Re){Wt.finished||Ci(),requestAnimationFrame(Va);return}if(Ne){requestAnimationFrame(Va);return}if(lt){_v(t),requestAnimationFrame(Va);return}if(!ze){if(ji>0){let e=Math.min(ji,t);t-=e,ji-=e}for(t*=(Ga?.76:1)*(fe?.85:1);t>0&&!ze;){d0();let e=Math.min(.01,t);Go(e*f0()),t-=e}Ci()}requestAnimationFrame(Va)}requestAnimationFrame(Va);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

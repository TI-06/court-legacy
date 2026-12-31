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
(()=>{var Vf=0,$h=1,Hf=2;var ua=1,Gf=2,Vi=3,ns=0,vn=1,gi=2,ss=0,qs=1,Kh=2,Qh=3,jh=4,Wf=5,Ts=100,Xf=101,qf=102,Yf=103,Zf=104,Jf=200,$f=201,Kf=202,Qf=203,bl=204,Tl=205,jf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,Xl=0,ql=1,Yl=2,Ys=3,Zl=4,Jl=5,$l=6,Kl=7,Ql=0,ld=1,cd=2,rs=0,hd=1,ud=2,fd=3,dd=4,pd=5,md=6,gd=7;var tu=300,js=301,tr=302,jl=303,tc=304,fa=306,Gr=1e3,zi=1001,Wr=1002,mi=1003,xd=1004;var da=1005;var Ri=1006,io=1007;var Is=1008;var Pi=1009,eu=1010,nu=1011,so=1012,ec=1013,Ps=1014,Hi=1015,ro=1016,nc=1017,ic=1018,oo=1020,iu=35902,su=35899,ru=1021,ou=1022,xi=1023,Xr=1026,ao=1027,au=1028,sc=1029,lu=1030,rc=1031;var oc=1033,pa=33776,ma=33777,ga=33778,xa=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,yc=37813,vc=37814,Mc=37815,Sc=37816,bc=37817,Tc=37818,wc=37819,Ec=37820,Ac=37821,Cc=36492,Rc=36494,Ic=36495,Pc=36283,Lc=36284,Dc=36285,Uc=36286;var Bo=2300,wl=2301,Ml=2302,Hh=2400,Gh=2401,Wh=2402;var _d=3200,yd=3201;var Nc=0,vd=1,os="",En="srgb",Zs="srgb-linear",zo="linear",ye="srgb";var Xs=7680;var Xh=519,Md=512,Sd=513,bd=514,cu=515,Td=516,wd=517,Ed=518,Ad=519,El=35044;var hu="300 es",Ci=2e3,ko=2001;var is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,Al=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function im(n,t){return(n%t+t)%t}function _h(n,t,e){return(1-e)*n+e*t}function Bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-a,d=l*p+c*u+h*g+f*x,_=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let C=Math.sqrt(T),w=Math.atan2(C,d*_);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let M=a*_;if(l=l*m+p*M,c=c*m+u*M,h=h*m+g*M,f=f*m+x*M,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-a*u,t[e+2]=c*g+h*u+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new B,_f=new qe,te=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],T=s[4],M=s[7],C=s[2],w=s[5],E=s[8];return r[0]=o*x+a*_+l*C,r[3]=o*m+a*T+l*w,r[6]=o*d+a*M+l*E,r[1]=c*x+h*_+f*C,r[4]=c*m+h*T+f*w,r[7]=c*d+h*M+f*E,r[2]=p*x+u*_+g*C,r[5]=p*m+u*T+g*w,r[8]=p*d+u*M+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vh.makeScale(t,e)),this}rotate(t){return this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new te;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cd(){let n=qr("canvas");return n.style.display="block",n}var yf={};function Yr(n){n in yf||(yf[n]=!0,console.warn(n))}function Rd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var vf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:t,whitePoint:i,transfer:zo,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var he=sm();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=qr("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,Sh=new B,Ln=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=Ri,o=Is,a=xi,l=Pi,c=n.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=bs(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=tu;Ln.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(u+1)/2,C=(d+1)/2,w=(h+p)/4,E=(f+x)/4,R=(g+m)/4;return T>M&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=E/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=R/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ln(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vo=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),el.subVectors(this.max,Po),Er.subVectors(t.a,Po),Ar.subVectors(t.b,Po),Cr.subVectors(t.c,Po),xs.subVectors(Ar,Er),_s.subVectors(Cr,Ar),Vs.subVectors(Er,Cr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Vs.z,Vs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Vs.z,0,-Vs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Vs.y,Vs.x,0];return!bh(e,Er,Ar,Cr,el)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,Er,Ar,Cr,el))?!1:(nl.crossVectors(xs,_s),e=[nl.x,nl.y,nl.z],bh(e,Er,Ar,Cr,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new B,new B,new B,new B,new B,new B,new B,new B],wi=new B,tl=new ws,Er=new B,Ar=new B,Cr=new B,xs=new B,_s=new B,Vs=new B,Po=new B,el=new B,nl=new B,Hs=new B;function bh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hs.fromArray(n,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var am=new ws,Lo=new B,Th=new B,Jr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):am.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Th)),this.expandByPoint(Lo.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ji=new B,wh=new B,il=new B,ys=new B,Eh=new B,sl=new B,Ah=new B,Ho=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wh.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(il),a=ys.dot(this.direction),l=-ys.dot(il),c=ys.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wh).addScaledVector(il,p),u}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){Eh.subVectors(e,t),sl.subVectors(i,t),Ah.crossVectors(Eh,sl);let o=this.direction.dot(Ah),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let l=a*this.direction.dot(sl.crossVectors(ys,sl));if(l<0)return null;let c=a*this.direction.dot(Eh.cross(ys));if(c<0||l+c>o)return null;let h=-a*ys.dot(Ah);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,i){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),vs.crossVectors(i,Kn),vs.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),vs.crossVectors(i,Kn)),vs.normalize(),rl.crossVectors(Kn,vs),s[0]=vs.x,s[4]=rl.x,s[8]=Kn.x,s[1]=vs.y,s[5]=rl.y,s[9]=Kn.y,s[2]=vs.z,s[6]=rl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],T=i[7],M=i[11],C=i[15],w=s[0],E=s[4],R=s[8],S=s[12],v=s[1],I=s[5],N=s[9],V=s[13],H=s[2],Z=s[6],X=s[10],rt=s[14],k=s[3],it=s[7],tt=s[11],ft=s[15];return r[0]=o*w+a*v+l*H+c*k,r[4]=o*E+a*I+l*Z+c*it,r[8]=o*R+a*N+l*X+c*tt,r[12]=o*S+a*V+l*rt+c*ft,r[1]=h*w+f*v+p*H+u*k,r[5]=h*E+f*I+p*Z+u*it,r[9]=h*R+f*N+p*X+u*tt,r[13]=h*S+f*V+p*rt+u*ft,r[2]=g*w+x*v+m*H+d*k,r[6]=g*E+x*I+m*Z+d*it,r[10]=g*R+x*N+m*X+d*tt,r[14]=g*S+x*V+m*rt+d*ft,r[3]=_*w+T*v+M*H+C*k,r[7]=_*E+T*I+M*Z+C*it,r[11]=_*R+T*N+M*X+C*tt,r[15]=_*S+T*V+M*rt+C*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*u-i*l*u)+x*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+d*(-s*a*h-e*l*f+e*a*p+s*o*f-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=f*m*c-x*p*c+x*l*u-a*m*u-f*l*d+a*p*d,T=g*p*c-h*m*c-g*l*u+o*m*u+h*l*d-o*p*d,M=h*x*c-g*f*c+g*a*u-o*x*u-h*a*d+o*f*d,C=g*f*l-h*x*l-g*a*p+o*x*p+h*a*m-o*f*m,w=e*_+i*T+s*M+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=_*E,t[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*E,t[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*u-i*l*u)*E,t[4]=T*E,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*d+e*p*d)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*E,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*E,t[8]=M*E,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*d-e*f*d)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*E,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*E,t[12]=C*E,t[13]=(h*x*s-g*f*s+g*i*p-e*x*p-h*i*m+e*f*m)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*p+e*a*p)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,x=o*h,m=o*f,d=a*f,_=l*c,T=l*h,M=l*f,C=i.x,w=i.y,E=i.z;return s[0]=(1-(x+d))*C,s[1]=(u+M)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+T)*E,s[9]=(m-_)*E,s[10]=(1-(p+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ei.copy(this);let c=1/r,h=1/o,f=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,e.setFromRotationMatrix(Ei),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ci)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ci)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new B,Ei=new Be,lm=new B(0,0,0),cm=new B(1,1,1),vs=new B,rl=new B,Kn=new B,Sf=new Be,bf=new qe,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,Tf=new B,Ir=new qe,$i=new Be,ol=new B,Do=new B,um=new B,fm=new qe,wf=new B(1,0,0),Ef=new B(0,1,0),Af=new B(0,0,1),Cf={type:"added"},dm={type:"removed"},Pr={type:"childadded",child:null},Ch={type:"childremoved",child:null},yn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Dn,i=new qe,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new te}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ol.copy(t):ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Do,ol,this.up):$i.lookAt(ol,Do,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix($i),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};yn.DEFAULT_UP=new B(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new B,Ki=new B,Rh=new B,Qi=new B,Lr=new B,Dr=new B,Rf=new B,Ih=new B,Ph=new B,Lh=new B,Dh=new ke,Uh=new ke,Nh=new ke,ji=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ai.subVectors(s,e),Ki.subVectors(i,e),Rh.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(Ki),l=Ai.dot(Rh),c=Ki.dot(Ki),h=Ki.dot(Rh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dh.setScalar(0),Uh.setScalar(0),Nh.setScalar(0),Dh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,i),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,i,s){return Ai.subVectors(i,e),Ki.subVectors(t,e),Ai.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ai.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,i),Dr.subVectors(r,i),Ih.subVectors(t,i);let l=Lr.dot(Ih),c=Dr.dot(Ih);if(l<=0&&c<=0)return e.copy(i);Ph.subVectors(t,s);let h=Lr.dot(Ph),f=Dr.dot(Ph);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Lr,o);Lh.subVectors(t,r);let u=Lr.dot(Lh),g=Dr.dot(Lh);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Dr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Rf.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Rf,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},al={h:0,s:0,l:0};function Fh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=im(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fh(o,r,t+1/3),this.g=Fh(o,r,t),this.b=Fh(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=Id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return he.workingToColorSpace(wn.copy(this),t),Math.round(le(wn.r*255,0,255))*65536+Math.round(le(wn.g*255,0,255))*256+Math.round(le(wn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=En){he.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(al);let i=_h(Ms.h,al.h,e),s=_h(Ms.s,al.s,e),r=_h(Ms.l,al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Zt;Zt.NAMES=Id;var pm=0,Ii=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=qs,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Tl,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new B,ll=new kt,mm=0,dn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}};var Go=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wo=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ze=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},gm=0,di=new Be,Oh=new yn,Ur=new B,Qn=new ws,Uo=new ws,fn=new B,Un=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Qn.min,Uo.min),Qn.expandByPoint(fn),fn.addVectors(Qn.max,Uo.max),Qn.expandByPoint(fn)):(Qn.expandByPoint(Uo.min),Qn.expandByPoint(Uo.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(t,c),fn.add(Ur)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new B,l[R]=new B;let c=new B,h=new B,f=new B,p=new kt,u=new kt,g=new kt,x=new B,m=new B;function d(R,S,v){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,v),p.fromBufferAttribute(r,R),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(I),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[S].add(x),a[v].add(x),l[R].add(m),l[S].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){let v=_[R],I=v.start,N=v.count;for(let V=I,H=I+N;V<H;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new B,M=new B,C=new B,w=new B;function E(R){C.fromBufferAttribute(s,R),w.copy(C);let S=a[R];T.copy(S),T.sub(C.multiplyScalar(C.dot(S))).normalize(),M.crossVectors(w,S);let I=M.dot(l[R])<0?-1:1;o.setXYZW(R,T.x,T.y,T.z,I)}for(let R=0,S=_.length;R<S;++R){let v=_[R],I=v.start,N=v.count;for(let V=I,H=I+N;V<H;V+=3)E(t.getX(V+0)),E(t.getX(V+1)),E(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new dn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},If=new Be,Gs=new Ho,cl=new Jr,Pf=new B,hl=new B,ul=new B,fl=new B,Bh=new B,dl=new B,Lf=new B,pl=new B,Hn=class extends yn{constructor(t=new Un,e=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Bh.fromBufferAttribute(f,t),o?dl.addScaledVector(Bh,h):dl.addScaledVector(Bh.sub(e),h))}e.add(dl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(cl.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(cl,Pf)===null||Gs.origin.distanceToSquared(Pf)>(t.far-t.near)**2))&&(If.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(If),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,C=T;M<C;M+=3){let w=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);s=ml(this,d,t,i,c,h,f,w,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=ml(this,o,t,i,c,h,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,C=T;M<C;M+=3){let w=M,E=M+1,R=M+2;s=ml(this,d,t,i,c,h,f,w,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let _=m,T=m+1,M=m+2;s=ml(this,o,t,i,c,h,f,_,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xm(n,t,e,i,s,r,o,a){let l;if(t.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;pl.copy(a),pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,hl),n.getVertexPosition(l,ul),n.getVertexPosition(c,fl);let h=xm(n,t,e,i,hl,ul,fl,Lf);if(h){let f=new B;ji.getBarycoord(Lf,hl,ul,fl,f),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,f,new kt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,f,new kt)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};ji.getNormal(hl,ul,fl,p.normal),h.face=p,h.barycoord=f}return h}var As=class n extends Un{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(f,2));function g(x,m,d,_,T,M,C,w,E,R,S){let v=M/E,I=C/R,N=M/2,V=C/2,H=w/2,Z=E+1,X=R+1,rt=0,k=0,it=new B;for(let tt=0;tt<X;tt++){let ft=tt*I-V;for(let Nt=0;Nt<Z;Nt++){let oe=Nt*v-N;it[x]=oe*_,it[m]=ft*T,it[d]=H,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[d]=w>0?1:-1,h.push(it.x,it.y,it.z),f.push(Nt/E),f.push(1-tt/R),rt+=1}}for(let tt=0;tt<R;tt++)for(let ft=0;ft<E;ft++){let Nt=p+ft+Z*tt,oe=p+ft+Z*(tt+1),Vt=p+(ft+1)+Z*(tt+1),Wt=p+(ft+1)+Z*tt;l.push(Nt,oe,Wt),l.push(oe,Vt,Wt),k+=6}a.addGroup(u,k,S),u+=k,p+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function _m(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Pd={clone:er,merge:An},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new B,Df=new kt,Uf=new kt,_n=class extends Xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Df,Uf),e.subVectors(Uf,Df)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nr=-90,Fr=1,Pl=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Nr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new _n(Nr,Fr,t,e);r.layers=this.layers,this.add(r);let o=new _n(Nr,Fr,t,e);o.layers=this.layers,this.add(o);let a=new _n(Nr,Fr,t,e);a.layers=this.layers,this.add(a);let l=new _n(Nr,Fr,t,e);l.layers=this.layers,this.add(l);let c=new _n(Nr,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qo=class extends Ln{constructor(t=[],e=js,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ss});r.uniforms.tEquirect.value=e;let o=new Hn(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=Ri),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ts=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ts;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zo=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new B,Qr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Or,No=new B,Br=new B,zr=new B,kr=new kt,Fo=new kt,Ld=new Be,gl=new B,Oo=new B,xl=new B,Nf=new kt,zh=new kt,Ff=new kt,$o=class extends yn{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jo(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Qr(i,3,0,!1)),Or.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=Or,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),Ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;_l(gl.set(-.5,-.5,0),zr,o,Br,s,r),_l(Oo.set(.5,-.5,0),zr,o,Br,s,r),_l(xl.set(.5,.5,0),zr,o,Br,s,r),Nf.set(0,0),zh.set(1,0),Ff.set(1,1);let a=t.ray.intersectTriangle(gl,Oo,xl,!1,No);if(a===null&&(_l(Oo.set(-.5,.5,0),zr,o,Br,s,r),zh.set(0,1),a=t.ray.intersectTriangle(gl,xl,Oo,!1,No),a===null))return;let l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||e.push({distance:l,point:No.clone(),uv:ji.getInterpolation(No,gl,Oo,xl,Nf,zh,Ff,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _l(n,t,e,i,s,r){kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fo.x=r*kr.x-s*kr.y,Fo.y=s*kr.x+r*kr.y):Fo.copy(kr),n.copy(t),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(Ld)}var kh=new B,Sm=new B,bm=new te,pi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bm.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Jr,Tm=new kt(.5,.5),yl=new B,to=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],T=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,d-g,C-_).normalize(),s[1].setComponents(c+o,u+h,d+g,C+_).normalize(),s[2].setComponents(c+a,u+f,d+x,C+T).normalize(),s[3].setComponents(c-a,u-f,d-x,C-T).normalize(),i)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,u-p,d-m,C-M).normalize();else if(s[4].setComponents(c-l,u-p,d-m,C-M).normalize(),e===Ci)s[5].setComponents(c+l,u+p,d+m,C+M).normalize();else if(e===ko)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=Tm.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends Ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qo=class extends Ln{constructor(t,e,i=Ps,s,r,o,a=mi,l=mi,c,h=Xr,f=1){if(h!==Xr&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jo=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ta=class n extends Un{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(u,2));function _(){let M=new B,C=new B,w=0,E=(e-t)/i;for(let R=0;R<=r;R++){let S=[],v=R/r,I=v*(e-t)+t;for(let N=0;N<=s;N++){let V=N/s,H=V*l+a,Z=Math.sin(H),X=Math.cos(H);C.x=I*Z,C.y=-v*i+m,C.z=I*X,f.push(C.x,C.y,C.z),M.set(Z,E,X).normalize(),p.push(M.x,M.y,M.z),u.push(V,1-v),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let v=x[S][R],I=x[S+1][R],N=x[S+1][R+1],V=x[S][R+1];(t>0||S!==0)&&(h.push(v,I,V),w+=3),(e>0||S!==r-1)&&(h.push(I,N,V),w+=3)}c.addGroup(d,w,0),d+=w}function T(M){let C=g,w=new kt,E=new B,R=0,S=M===!0?t:e,v=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*v,0),p.push(0,v,0),u.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let H=N/s*l+a,Z=Math.cos(H),X=Math.sin(H);E.x=S*X,E.y=m*v,E.z=S*Z,f.push(E.x,E.y,E.z),p.push(0,v,0),w.x=Z*.5+.5,w.y=X*.5*v+.5,u.push(w.x,w.y),g++}for(let N=0;N<s;N++){let V=C+N,H=I+N;M===!0?h.push(H,H+1,V):h.push(H+1,H,V),R+=3}c.addGroup(d,R,M===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ea=class n extends Un{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new B,p=new kt,u=new B,g=new B,x=new B,m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){let T=i+_*h*s,M=Math.sin(T),C=Math.cos(T);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*C,o.push(f.x,f.y,f.z),p.x=_/e,p.y=w/(t.length-1),a.push(p.x,p.y);let E=l[3*w+0]*M,R=l[3*w+1],S=l[3*w+0]*C;c.push(E,R,S)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let M=T+_*t.length,C=M,w=M+t.length,E=M+t.length+1,R=M+1;r.push(C,w,R),r.push(E,R,w)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Js=class n extends Un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*p-o;for(let T=0;T<c;T++){let M=T*f-r;g.push(M,-_,0),x.push(0,0,1),m.push(T/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let T=_+c*d,M=_+c*(d+1),C=_+1+c*(d+1),w=_+1+c*d;u.push(T,M,w),u.push(M,C,w)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},na=class n extends Un{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new B,g=new kt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let _=d+m,T=_,M=_+i+1,C=_+i+2,w=_+1;a.push(T,M,w),a.push(M,C,w)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $s=class n extends Un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,p=new B,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],T=d/i,M=0;d===0&&o===0?M=.5/e:d===i&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let w=C/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+T*a),f.y=t*Math.cos(o+T*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(w+M,1-T),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<e;_++){let T=h[d][_+1],M=h[d][_],C=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&u.push(T,M,w),(d!==i-1||l<Math.PI)&&u.push(M,C,w)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ia=class extends Ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var sa=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ks=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,a=2*e-i;break;case Wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=t,l=2*i-e;break;case Wh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,T=(-1-u)*m+(1.5+u)*x+.5*g,M=u*m-u*x;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+_*o[c+C]+T*o[l+C]+M*o[f+C];return r}},Fl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Ol=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vl(e,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vl(t.times,Array),values:vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wl;var Cs=class extends ti{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Bo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="number";var kl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ti{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Bo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Vl.prototype.ValueTypeName="vector";var Sl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dd=new Hl,eo=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new WeakMap,Gl=class extends eo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Sl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Vr.get(o);f===void 0&&(f=[],Vr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=qr("img");function l(){h(),e&&e(this);let f=Vr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Vr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Sl.remove(`image:${t}`);let p=Vr.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(f)}Vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var oa=class extends eo{constructor(t){super(t)}load(t,e,i,s){let r=new Ln,o=new Gl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},aa=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},la=class extends aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vh=new Be,Of=new B,Bf=new B,qh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ca=class extends Xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends qh{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var du="\\[\\]\\.:\\/",Em=new RegExp("["+du+"]","g"),pu="[^"+du+"]",Am="[^"+du.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",pu),Rm=/(WCOD+)?/.source.replace("WCOD",Am),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Lm=new RegExp("^"+Cm+Rm+Im+Pm+"$"),Dm=["material","materials","bones","map"],Zh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Zh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var zf=new Be,ha=class{constructor(t,e,i=0,s=1/0){this.ray=new Ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(t,e=!0,i=[]){return Jh(t,this,i,e),i.sort(kf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jh(t[s],this,i,e);return i.sort(kf),i}};function kf(n,t){return n.distance-t.distance}function Jh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],t,e,!0)}}function mu(n,t,e,i){let s=Um(i);switch(e){case ru:return n*t;case au:return n*t/s.components*s.byteLength;case sc:return n*t/s.components*s.byteLength;case lu:return n*t*2/s.components*s.byteLength;case rc:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case oc:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(n,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Rc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(n){switch(n){case Pi:case eu:return{byteLength:1,components:1};case so:case nu:case ro:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Ps:case ec:case Hi:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ip(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function km(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t0=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,dx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Vm,alphahash_pars_fragment:Hm,alphamap_fragment:Gm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:$m,begin_vertex:Km,beginnormal_vertex:Qm,bsdfs:jm,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:y0,envmap_common_pars_fragment:v0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:T0,fog_pars_vertex:w0,fog_fragment:E0,fog_pars_fragment:A0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:V0,lights_fragment_end:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:$0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:j0,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:_g,dithering_pars_fragment:yg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:Tg,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:kg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:$g,equirect_frag:Kg,linedashed_vert:Qg,linedashed_frag:jg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:_x,sprite_frag:yx},pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:An([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:An([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:An([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:An([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:An([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:An([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:An([pt.points,pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:An([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:An([pt.common,pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:An([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:An([pt.sprite,pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:An([pt.common,pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:An([pt.lights,pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Gi.physical={uniforms:An([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Fc={r:0,b:0,g:0},nr=new Dn,vx=new Be;function Mx(n,t,e,i,s,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,C=g(T);C===null?d(a,l):C&&C.isColor&&(d(C,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===fa)?(h===void 0&&(h=new Hn(new As(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:er(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(nr)),h.material.toneMapped=he.getTransfer(C.colorSpace)!==ye,(f!==C||p!==C.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,u=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Hn(new Js(2,2),new jn({name:"BackgroundMaterial",uniforms:er(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=he.getTransfer(C.colorSpace)!==ye,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=C,p=C.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,M){T.getRGB(Fc,fu(n)),i.buffers.color.setClear(Fc.r,Fc.g,Fc.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:x,addToRenderList:m,dispose:_}}function Sx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(v,I,N,V,H){let Z=!1,X=f(V,N,I);r!==X&&(r=X,c(r.object)),Z=u(v,V,N,H),Z&&g(v,V,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(v,I,N,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function f(v,I,N){let V=N.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let Z=H[I.id];Z===void 0&&(Z={},H[I.id]=Z);let X=Z[V];return X===void 0&&(X=p(l()),Z[V]=X),X}function p(v){let I=[],N=[],V=[];for(let H=0;H<e;H++)I[H]=0,N[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:V,object:v,attributes:{},index:null}}function u(v,I,N,V){let H=r.attributes,Z=I.attributes,X=0,rt=N.getAttributes();for(let k in rt)if(rt[k].location>=0){let tt=H[k],ft=Z[k];if(ft===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ft=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ft=v.instanceColor)),tt===void 0||tt.attribute!==ft||ft&&tt.data!==ft.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(v,I,N,V){let H={},Z=I.attributes,X=0,rt=N.getAttributes();for(let k in rt)if(rt[k].location>=0){let tt=Z[k];tt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor));let ft={};ft.attribute=tt,tt&&tt.data&&(ft.data=tt.data),H[k]=ft,X++}r.attributes=H,r.attributesNum=X,r.index=V}function x(){let v=r.newAttributes;for(let I=0,N=v.length;I<N;I++)v[I]=0}function m(v){d(v,0)}function d(v,I){let N=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;N[v]=1,V[v]===0&&(n.enableVertexAttribArray(v),V[v]=1),H[v]!==I&&(n.vertexAttribDivisor(v,I),H[v]=I)}function _(){let v=r.newAttributes,I=r.enabledAttributes;for(let N=0,V=I.length;N<V;N++)I[N]!==v[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function T(v,I,N,V,H,Z,X){X===!0?n.vertexAttribIPointer(v,I,N,H,Z):n.vertexAttribPointer(v,I,N,V,H,Z)}function M(v,I,N,V){x();let H=V.attributes,Z=N.getAttributes(),X=I.defaultAttributeValues;for(let rt in Z){let k=Z[rt];if(k.location>=0){let it=H[rt];if(it===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let tt=it.normalized,ft=it.itemSize,Nt=t.get(it);if(Nt===void 0)continue;let oe=Nt.buffer,Vt=Nt.type,Wt=Nt.bytesPerElement,Y=Vt===n.INT||Vt===n.UNSIGNED_INT||it.gpuType===ec;if(it.isInterleavedBufferAttribute){let et=it.data,vt=et.stride,Xt=it.offset;if(et.isInstancedInterleavedBuffer){for(let Dt=0;Dt<k.locationSize;Dt++)d(k.location+Dt,et.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Dt=0;Dt<k.locationSize;Dt++)m(k.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Dt=0;Dt<k.locationSize;Dt++)T(k.location+Dt,ft/k.locationSize,Vt,tt,vt*Wt,(Xt+ft/k.locationSize*Dt)*Wt,Y)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)d(k.location+et,it.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<k.locationSize;et++)m(k.location+et);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let et=0;et<k.locationSize;et++)T(k.location+et,ft/k.locationSize,Vt,tt,ft*Wt,ft/k.locationSize*et*Wt,Y)}}else if(X!==void 0){let tt=X[rt];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(k.location,tt);break;case 3:n.vertexAttrib3fv(k.location,tt);break;case 4:n.vertexAttrib4fv(k.location,tt);break;default:n.vertexAttrib1fv(k.location,tt)}}}}_()}function C(){R();for(let v in i){let I=i[v];for(let N in I){let V=I[N];for(let H in V)h(V[H].object),delete V[H];delete I[N]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let N in I){let V=I[N];for(let H in V)h(V[H].object),delete V[H];delete I[N]}delete i[v.id]}function E(v){for(let I in i){let N=i[I];if(N[v.id]===void 0)continue;let V=N[v.id];for(let H in V)h(V[H].object),delete V[H];delete N[v.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function bx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==xi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Pi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hi&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:C,maxSamples:w}}function wx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,T=_*4,M=d.clippingState||null;l.value=M,M=h(g,p,T,u);for(let C=0;C!==T;++C)M[C]=e[C];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=u;T!==x;++T,M+=4)o.copy(f[T]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ex(n){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=js:a===tc&&(o.mapping=tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var co=4,Ud=[.125,.215,.35,.446,.526,.582],rr=20,gu=new ca,Nd=new Zt,xu=null,_u=0,yu=0,vu=!1,sr=(1+Math.sqrt(5))/2,lo=1/sr,Fd=[new B(-sr,lo,0),new B(sr,lo,0),new B(-lo,0,sr),new B(lo,0,sr),new B(0,sr,-lo),new B(0,sr,lo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ax=new B,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ax}=r;xu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xu,_u,yu),this._renderer.xr.enabled=vu,t.scissorTest=!1,Oc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:ro,format:xi,colorSpace:Zs,depthBuffer:!1},s=Od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(r)),this._blurMaterial=Rx(r,t,e)}return s}_compileMaterial(t){let e=new Hn(this._lodPlanes[0],t);this._renderer.compile(e,gu)}_sceneToCubeUV(t,e,i,s,r){let l=new _n(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(Nd),f.toneMapping=rs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Es({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new Hn(new As,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(Nd),d=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;Oc(s,M*C,T>2?C:0,C,C),f.setRenderTarget(s),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Hn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,gu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fd[(s-r-1)%Fd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Hn(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*rr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let d=[],_=0;for(let E=0;E<rr;++E){let R=E/x,S=Math.exp(-R*R/2);d.push(S),E===0?_+=S:E<m&&(_+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;let M=this._sizeLods[s],C=3*M*(s>T-co?s-T+co:0),w=4*(this._cubeSize-M);Oc(e,C,w,3*M,2*M),l.setRenderTarget(e),l.render(f,gu)}};function Cx(n){let t=[],e=[],i=[],s=n,r=n-co+1+Ud.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-co?l=Ud[o-n+co-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*u),T=new Float32Array(m*g*u),M=new Float32Array(d*g*u);for(let w=0;w<u;w++){let E=w%3*2/3-1,R=w>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(S,x*g*w),T.set(p,m*g*w);let v=[w,w,w,w,w,w];M.set(v,d*g*w)}let C=new Un;C.setAttribute("position",new dn(_,x)),C.setAttribute("uv",new dn(T,m)),C.setAttribute("faceIndex",new dn(M,d)),t.push(C),s>co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Od(n,t,e){let i=new ki(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rx(n,t,e){let i=new Float32Array(rr),s=new B(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Bd(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function zd(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function Ix(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===jl||l===tc,h=l===js||l===tr;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new zc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new zc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Px(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lx(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let T=0,M=_.length;T<M;T+=3){let C=_[T+0],w=_[T+1],E=_[T+2];p.push(C,w,w,E,E,C)}}else if(g!==void 0){let _=g.array;x=g.version;for(let T=0,M=_.length/3-1;T<M;T+=3){let C=T+0,w=T+1,E=T+2;p.push(C,w,w,E,E,C)}}else return;let m=new(uu(p)?Wo:Go)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Dx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*o),e.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*o,g),e.update(u,i,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=u[_]*x[_];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ux(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nx(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*C*4*f),E=new Vo(w,M,C,f);E.type=Hi,E.needsUpdate=!0;let R=T*4;for(let v=0;v<f;v++){let I=m[v],N=d[v],V=_[v],H=M*C*4*v;for(let Z=0;Z<I.count;Z++){let X=Z*R;u===!0&&(s.fromBufferAttribute(I,Z),w[H+X+0]=s.x,w[H+X+1]=s.y,w[H+X+2]=s.z,w[H+X+3]=0),g===!0&&(s.fromBufferAttribute(N,Z),w[H+X+4]=s.x,w[H+X+5]=s.y,w[H+X+6]=s.z,w[H+X+7]=0),x===!0&&(s.fromBufferAttribute(V,Z),w[H+X+8]=s.x,w[H+X+9]=s.y,w[H+X+10]=s.z,w[H+X+11]=V.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new kt(M,C)},i.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Fx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sp=new Ln,kd=new Qo(1,1),rp=new Vo,op=new Il,ap=new qo,Vd=[],Hd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function uo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vc(n,t){let e=Hd[t];e===void 0&&(e=new Int32Array(t),Hd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function Vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),ln(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),ln(e,i)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),ln(e,i)}}function Wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function Zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=cu,r=kd):r=sp,e.setTexture2D(t||r,s)}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||op,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ap,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rp,s)}function n_(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Vx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return $x;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(n,t){n.uniform1fv(this.addr,t)}function s_(n,t){let e=uo(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){let e=uo(t,this.size,3);n.uniform3fv(this.addr,e)}function o_(n,t){let e=uo(t,this.size,4);n.uniform4fv(this.addr,e)}function a_(n,t){let e=uo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){let e=uo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c_(n,t){let e=uo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h_(n,t){n.uniform1iv(this.addr,t)}function u_(n,t){n.uniform2iv(this.addr,t)}function f_(n,t){n.uniform3iv(this.addr,t)}function d_(n,t){n.uniform4iv(this.addr,t)}function p_(n,t){n.uniform1uiv(this.addr,t)}function m_(n,t){n.uniform2uiv(this.addr,t)}function g_(n,t){n.uniform3uiv(this.addr,t)}function x_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sp,r[o])}function y_(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||op,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ap,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=Vc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rp,r[o])}function S_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return M_}}var Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function qd(n,t){n.seq.push(t),n.map[t.id]=t}function b_(n,t,e){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),o=Mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qd(e,c===void 0?new Su(a,n,t):new bu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Tu(a),qd(e,f)),e=f}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var T_=37297,w_=0;function E_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zd=new te;function A_(n){he._getMatrix(Zd,he.workingColorSpace,n);let t=`mat3( ${Zd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case zo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E_(n.getShaderSource(t),a)}else return r}function C_(n,t){let e=A_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R_(n,t){let e;switch(t){case hd:e="Linear";break;case ud:e="Reinhard";break;case fd:e="Cineon";break;case dd:e="ACESFilmic";break;case md:e="AgX";break;case gd:e="Neutral";break;case pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new B;function I_(){he.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function L_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _a(n){return n!==""}function $d(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(U_,F_)}var N_=new Map;function F_(n,t){let e=se[t];if(e===void 0){let i=N_.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wu(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(O_,B_)}function B_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function z_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ua?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function k_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function H_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case ld:t="ENVMAP_BLENDING_MIX";break;case cd:t="ENVMAP_BLENDING_ADD";break}return t}function G_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function W_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z_(e),c=k_(e),h=V_(e),f=H_(e),p=G_(e),u=P_(e),g=L_(r),x=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),d.length>0&&(d+=`
`)):(m=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),d=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?se.tonemapping_pars_fragment:"",e.toneMapping!==rs?R_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=wu(o),o=$d(o,e),o=Kd(o,e),a=wu(a),a=$d(a,e),a=Kd(a,e),o=Qd(o),a=Qd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=_+m+o,M=_+d+a,C=Yd(s,s.VERTEX_SHADER,T),w=Yd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,C),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(C)||"",H=s.getShaderInfoLog(w)||"",Z=N.trim(),X=V.trim(),rt=H.trim(),k=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,w);else{let tt=Jd(s,C,"vertex"),ft=Jd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+tt+`
`+ft)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||rt==="")&&(it=!1);it&&(I.diagnostics={runnable:k,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:rt,prefix:d}})}s.deleteShader(C),s.deleteShader(w),R=new ho(s,x),S=D_(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,T_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var X_=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Au(t),e.set(t,i)),i}},Au=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};function q_(n,t,e,i,s,r,o){let a=new $r,l=new Eu,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,N,V){let H=N.fog,Z=V.geometry,X=S.isMeshStandardMaterial?N.environment:null,rt=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),k=rt&&rt.mapping===fa?rt.image.height:null,it=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=tt!==void 0?tt.length:0,Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let oe,Vt,Wt,Y;if(it){let xe=Gi[it];oe=xe.vertexShader,Vt=xe.fragmentShader}else oe=S.vertexShader,Vt=S.fragmentShader,l.update(S),Wt=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let et=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Xt=V.isInstancedMesh===!0,Dt=V.isBatchedMesh===!0,ce=!!S.map,bn=!!S.matcap,P=!!rt,De=!!S.aoMap,jt=!!S.lightMap,qt=!!S.bumpMap,At=!!S.normalMap,Ue=!!S.displacementMap,Ct=!!S.emissiveMap,ie=!!S.metalnessMap,un=!!S.roughnessMap,Ze=S.anisotropy>0,A=S.clearcoat>0,y=S.dispersion>0,z=S.iridescence>0,j=S.sheen>0,st=S.transmission>0,J=Ze&&!!S.anisotropyMap,Lt=A&&!!S.clearcoatMap,ht=A&&!!S.clearcoatNormalMap,Rt=A&&!!S.clearcoatRoughnessMap,It=z&&!!S.iridescenceMap,lt=z&&!!S.iridescenceThicknessMap,_t=j&&!!S.sheenColorMap,Ht=j&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,gt=!!S.specularColorMap,ee=!!S.specularIntensityMap,U=st&&!!S.transmissionMap,ct=st&&!!S.thicknessMap,dt=!!S.gradientMap,bt=!!S.alphaMap,ot=S.alphaTest>0,nt=!!S.alphaHash,Et=!!S.extensions,Kt=rs;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Ae={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:Vt,defines:S.defines,customVertexShaderID:Wt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&V._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&V.instanceColor!==null,instancingMorph:Xt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zs,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:bn,envMap:P,envMapMode:P&&rt.mapping,envMapCubeUVHeight:k,aoMap:De,lightMap:jt,bumpMap:qt,normalMap:At,displacementMap:p&&Ue,emissiveMap:Ct,normalMapObjectSpace:At&&S.normalMapType===vd,normalMapTangentSpace:At&&S.normalMapType===Nc,metalnessMap:ie,roughnessMap:un,anisotropy:Ze,anisotropyMap:J,clearcoat:A,clearcoatMap:Lt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Rt,dispersion:y,iridescence:z,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:j,sheenColorMap:_t,sheenRoughnessMap:Ht,specularMap:Pt,specularColorMap:gt,specularIntensityMap:ee,transmission:st,transmissionMap:U,thicknessMap:ct,gradientMap:dt,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:ot,alphaHash:nt,combine:S.combine,mapUv:ce&&x(S.map.channel),aoMapUv:De&&x(S.aoMap.channel),lightMapUv:jt&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:Ue&&x(S.displacementMap.channel),emissiveMapUv:Ct&&x(S.emissiveMap.channel),metalnessMapUv:ie&&x(S.metalnessMap.channel),roughnessMapUv:un&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(S.sheenRoughnessMap.channel),specularMapUv:Pt&&x(S.specularMap.channel),specularColorMapUv:gt&&x(S.specularColorMap.channel),specularIntensityMapUv:ee&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:bt&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||Ze),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(ce||bt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gi,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Et&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&S.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function d(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(v,S),T(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let v=g[S.type],I;if(v){let N=Gi[v];I=Pd.clone(N.uniforms)}else I=S.uniforms;return I}function C(S,v){let I;for(let N=0,V=h.length;N<V;N++){let H=h[N];if(H.cacheKey===v){I=H,++I.usedTimes;break}}return I===void 0&&(I=new W_(n,v,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function Y_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Z_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ep(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,u,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||Z_),i.length>1&&i.sort(p||tp),s.length>1&&s.sort(p||tp)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function J_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ep,n.set(i,[o])):s>=r.length?(o=new ep,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function j_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ty(n){let t=new $_,e=K_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Be,o=new Be;function a(c){let h=0,f=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,_=0,T=0,M=0,C=0,w=0,E=0;c.sort(j_);for(let S=0,v=c.length;S<v;S++){let I=c[S],N=I.color,V=I.intensity,H=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*V,f+=N.g*V,p+=N.b*V;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],V);E++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,k=e.get(I);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=I.shadow.matrix,_++}i.directional[u]=X,u++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(N).multiplyScalar(V),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;let rt=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,rt.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=rt.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=Z,M++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(N).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let rt=I.shadow,k=e.get(I);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[d]=X,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==_||R.numPointShadows!==T||R.numSpotShadows!==M||R.numSpotMaps!==C||R.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,R.directionalLength=u,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=_,R.numPointShadows=T,R.numSpotShadows=M,R.numSpotMaps=C,R.numLightProbes=E,i.version=Q_++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let T=c[d];if(T.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function np(n){let t=new ty(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ey(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new np(n),t.set(s,[a])):r>=o.length?(a=new np(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(n,t,e){let i=new to,s=new kt,r=new kt,o=new ke,a=new Dl({depthPacking:yd}),l=new Ul,c={},h=e.maxTextureSize,f={[ns]:vn,[vn]:ns,[gi]:gi},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Hn(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let d=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ss),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=d!==Vi&&this.type===Vi,H=d===Vi&&this.type!==Vi;for(let Z=0,X=w.length;Z<X;Z++){let rt=w[Z],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();if(s.multiply(it),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||V===!0||H===!0){let ft=this.type!==Vi?{minFilter:mi,magFilter:mi}:{};k.map!==null&&k.map.dispose(),k.map=new ki(s.x,s.y,ft),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let tt=k.getViewportCount();for(let ft=0;ft<tt;ft++){let Nt=k.getViewport(ft);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),N.viewport(o),k.updateMatrices(rt,ft),i=k.getFrustum(),M(E,R,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===Vi&&_(k,R),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,v,I)};function _(w,E){let R=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ki(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,R,p,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,R,u,x,null)}function T(w,E,R,S){let v=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=v.uuid,V=E.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Z=H[V];Z===void 0&&(Z=v.clone(),H[V]=Z,E.addEventListener("dispose",C)),v=Z}if(v.visible=E.visible,v.wireframe=E.wireframe,S===Vi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=n.properties.get(v);N.light=R}return v}function M(w,E,R,S,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Vi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let V=t.update(w),H=w.material;if(Array.isArray(H)){let Z=V.groups;for(let X=0,rt=Z.length;X<rt;X++){let k=Z[X],it=H[k.materialIndex];if(it&&it.visible){let tt=T(w,it,S,v);w.onBeforeShadow(n,w,E,R,V,tt,k),n.renderBufferDirect(R,null,V,tt,w,k),w.onAfterShadow(n,w,E,R,V,tt,k)}}}else if(H.visible){let Z=T(w,H,S,v);w.onBeforeShadow(n,w,E,R,V,Z,null),n.renderBufferDirect(R,null,V,Z,w,null),w.onAfterShadow(n,w,E,R,V,Z,null)}}let N=w.children;for(let V=0,H=N.length;V<H;V++)M(N[V],E,R,S,v)}function C(w){w.target.removeEventListener("dispose",C);for(let R in c){let S=c[R],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var ry={[Xl]:ql,[Yl]:$l,[Zl]:Kl,[Ys]:Jl,[ql]:Xl,[$l]:Yl,[Kl]:Zl,[Jl]:Ys};function oy(n,t){function e(){let U=!1,ct=new ke,dt=null,bt=new ke(0,0,0,0);return{setMask:function(ot){dt!==ot&&!U&&(n.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){U=ot},setClear:function(ot,nt,Et,Kt,Ae){Ae===!0&&(ot*=Kt,nt*=Kt,Et*=Kt),ct.set(ot,nt,Et,Kt),bt.equals(ct)===!1&&(n.clearColor(ot,nt,Et,Kt),bt.copy(ct))},reset:function(){U=!1,dt=null,bt.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,dt=null,bt=null,ot=null;return{setReversed:function(nt){if(ct!==nt){let Et=t.get("EXT_clip_control");nt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ct=nt;let Kt=ot;ot=null,this.setClear(Kt)}},getReversed:function(){return ct},setTest:function(nt){nt?et(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(nt){dt!==nt&&!U&&(n.depthMask(nt),dt=nt)},setFunc:function(nt){if(ct&&(nt=ry[nt]),bt!==nt){switch(nt){case Xl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=nt}},setLocked:function(nt){U=nt},setClear:function(nt){ot!==nt&&(ct&&(nt=1-nt),n.clearDepth(nt),ot=nt)},reset:function(){U=!1,dt=null,bt=null,ot=null,ct=!1}}}function s(){let U=!1,ct=null,dt=null,bt=null,ot=null,nt=null,Et=null,Kt=null,Ae=null;return{setTest:function(xe){U||(xe?et(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(xe){ct!==xe&&!U&&(n.stencilMask(xe),ct=xe)},setFunc:function(xe,Yi,Oi){(dt!==xe||bt!==Yi||ot!==Oi)&&(n.stencilFunc(xe,Yi,Oi),dt=xe,bt=Yi,ot=Oi)},setOp:function(xe,Yi,Oi){(nt!==xe||Et!==Yi||Kt!==Oi)&&(n.stencilOp(xe,Yi,Oi),nt=xe,Et=Yi,Kt=Oi)},setLocked:function(xe){U=xe},setClear:function(xe){Ae!==xe&&(n.clearStencil(xe),Ae=xe)},reset:function(){U=!1,ct=null,dt=null,bt=null,ot=null,nt=null,Et=null,Kt=null,Ae=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,T=null,M=null,C=null,w=null,E=new Zt(0,0,0),R=0,S=!1,v=null,I=null,N=null,V=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=rt>=1):k.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=rt>=2);let it=null,tt={},ft=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),oe=new ke().fromArray(ft),Vt=new ke().fromArray(Nt);function Wt(U,ct,dt,bt){let ot=new Uint8Array(4),nt=n.createTexture();n.bindTexture(U,nt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<dt;Et++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ct+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return nt}let Y={};Y[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(Ys),qt(!1),At($h),et(n.CULL_FACE),De(ss);function et(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Xt(U,ct){return f[U]!==ct?(n.bindFramebuffer(U,ct),f[U]=ct,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Dt(U,ct){let dt=u,bt=!1;if(U){dt=p.get(ct),dt===void 0&&(dt=[],p.set(ct,dt));let ot=U.textures;if(dt.length!==ot.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Et=ot.length;nt<Et;nt++)dt[nt]=n.COLOR_ATTACHMENT0+nt;dt.length=ot.length,bt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(dt)}function ce(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let bn={[Ts]:n.FUNC_ADD,[Xf]:n.FUNC_SUBTRACT,[qf]:n.FUNC_REVERSE_SUBTRACT};bn[Yf]=n.MIN,bn[Zf]=n.MAX;let P={[Jf]:n.ZERO,[$f]:n.ONE,[Kf]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[jf]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function De(U,ct,dt,bt,ot,nt,Et,Kt,Ae,xe){if(U===ss){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(et(n.BLEND),x=!0),U!==Wf){if(U!==m||xe!==S){if((d!==Ts||M!==Ts)&&(n.blendEquation(n.FUNC_ADD),d=Ts,M=Ts),xe)switch(U){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,T=null,C=null,w=null,E.set(0,0,0),R=0,m=U,S=xe}return}ot=ot||ct,nt=nt||dt,Et=Et||bt,(ct!==d||ot!==M)&&(n.blendEquationSeparate(bn[ct],bn[ot]),d=ct,M=ot),(dt!==_||bt!==T||nt!==C||Et!==w)&&(n.blendFuncSeparate(P[dt],P[bt],P[nt],P[Et]),_=dt,T=bt,C=nt,w=Et),(Kt.equals(E)===!1||Ae!==R)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ae),E.copy(Kt),R=Ae),m=U,S=!1}function jt(U,ct){U.side===gi?vt(n.CULL_FACE):et(n.CULL_FACE);let dt=U.side===vn;ct&&(dt=!dt),qt(dt),U.blending===qs&&U.transparent===!1?De(ss):De(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;a.setTest(bt),bt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function At(U){U!==Vf?(et(n.CULL_FACE),U!==I&&(U===$h?n.cullFace(n.BACK):U===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),I=U}function Ue(U){U!==N&&(X&&n.lineWidth(U),N=U)}function Ct(U,ct,dt){U?(et(n.POLYGON_OFFSET_FILL),(V!==ct||H!==dt)&&(n.polygonOffset(ct,dt),V=ct,H=dt)):vt(n.POLYGON_OFFSET_FILL)}function ie(U){U?et(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function un(U){U===void 0&&(U=n.TEXTURE0+Z-1),it!==U&&(n.activeTexture(U),it=U)}function Ze(U,ct,dt){dt===void 0&&(it===null?dt=n.TEXTURE0+Z-1:dt=it);let bt=tt[dt];bt===void 0&&(bt={type:void 0,texture:void 0},tt[dt]=bt),(bt.type!==U||bt.texture!==ct)&&(it!==dt&&(n.activeTexture(dt),it=dt),n.bindTexture(U,ct||Y[U]),bt.type=U,bt.texture=ct)}function A(){let U=tt[it];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){oe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Ht(U){Vt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Vt.copy(U))}function Pt(U,ct){let dt=c.get(ct);dt===void 0&&(dt=new WeakMap,c.set(ct,dt));let bt=dt.get(U);bt===void 0&&(bt=n.getUniformBlockIndex(ct,U.name),dt.set(U,bt))}function gt(U,ct){let bt=c.get(ct).get(U);l.get(ct)!==bt&&(n.uniformBlockBinding(ct,bt,U.__bindingPointIndex),l.set(ct,bt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,tt={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,_=null,T=null,M=null,C=null,w=null,E=new Zt(0,0,0),R=0,S=!1,v=null,I=null,N=null,V=null,H=null,oe.set(0,0,n.canvas.width,n.canvas.height),Vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:ce,setBlending:De,setMaterial:jt,setFlipSided:qt,setCullFace:At,setLineWidth:Ue,setPolygonOffset:Ct,setScissorTest:ie,activeTexture:un,bindTexture:Ze,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:It,texImage3D:lt,updateUBOMapping:Pt,uniformBlockBinding:gt,texStorage2D:ht,texStorage3D:Rt,texSubImage2D:j,texSubImage3D:st,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:_t,viewport:Ht,reset:ee}}function ay(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return u?new OffscreenCanvas(A,y):qr("canvas")}function x(A,y,z){let j=1,st=Ze(A);if((st.width>z||st.height>z)&&(j=z/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(j*st.width),Lt=Math.floor(j*st.height);f===void 0&&(f=g(J,Lt));let ht=y?g(J,Lt):f;return ht.width=J,ht.height=Lt,ht.getContext("2d").drawImage(A,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+Lt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,z,j,st=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=y;if(y===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),y===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let Lt=st?zo:he.getTransfer(j);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=Lt===ye?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(A,y){let z;return A?y===null||y===Ps||y===oo?z=n.DEPTH24_STENCIL8:y===Hi?z=n.DEPTH32F_STENCIL8:y===so&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ps||y===oo?z=n.DEPTH_COMPONENT24:y===Hi?z=n.DEPTH_COMPONENT32F:y===so&&(z=n.DEPTH_COMPONENT16),z}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mi&&A.minFilter!==Ri?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),R(y),y.isVideoTexture&&h.delete(y)}function E(A){let y=A.target;y.removeEventListener("dispose",E),v(y)}function R(A){let y=i.get(A);if(y.__webglInit===void 0)return;let z=A.source,j=p.get(z);if(j){let st=j[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(A),Object.keys(j).length===0&&p.delete(z)}i.remove(A)}function S(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let z=A.source,j=p.get(z);delete j[y.__cacheKey],o.memory.textures--}function v(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let st=0;st<y.__webglFramebuffer[j].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[j][st]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=A.textures;for(let j=0,st=z.length;j<st;j++){let J=i.get(z[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(z[j])}i.remove(A)}let I=0;function N(){I=0}function V(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function H(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Z(A,y){let z=i.get(A);if(A.isVideoTexture&&ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function X(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Y(z,A,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function rt(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Y(z,A,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function k(A,y){let z=i.get(A);if(A.version>0&&z.__version!==A.version){et(z,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let it={[Gr]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Wr]:n.MIRRORED_REPEAT},tt={[mi]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},ft={[Md]:n.NEVER,[Ad]:n.ALWAYS,[Sd]:n.LESS,[cu]:n.LEQUAL,[bd]:n.EQUAL,[Ed]:n.GEQUAL,[Td]:n.GREATER,[wd]:n.NOTEQUAL};function Nt(A,y){if(y.type===Hi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ri||y.magFilter===io||y.magFilter===da||y.magFilter===Is||y.minFilter===Ri||y.minFilter===io||y.minFilter===da||y.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,it[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,it[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,it[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,tt[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,tt[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mi||y.minFilter!==da&&y.minFilter!==Is||y.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function oe(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let j=y.source,st=p.get(j);st===void 0&&(st={},p.set(j,st));let J=H(y);if(J!==A.__cacheKey){st[J]===void 0&&(st[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[J].usedTimes++;let Lt=st[A.__cacheKey];Lt!==void 0&&(st[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(y)),A.__cacheKey=J,A.__webglTexture=st[J].texture}return z}function Vt(A,y,z){return Math.floor(Math.floor(A/z)/y)}function Wt(A,y,z,j){let J=A.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,j,y.data);else{J.sort((lt,_t)=>lt.start-_t.start);let Lt=0;for(let lt=1;lt<J.length;lt++){let _t=J[Lt],Ht=J[lt],Pt=_t.start+_t.count,gt=Vt(Ht.start,y.width,4),ee=Vt(_t.start,y.width,4);Ht.start<=Pt+1&&gt===ee&&Vt(Ht.start+Ht.count-1,y.width,4)===gt?_t.count=Math.max(_t.count,Ht.start+Ht.count-_t.start):(++Lt,J[Lt]=Ht)}J.length=Lt+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let lt=0,_t=J.length;lt<_t;lt++){let Ht=J[lt],Pt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),ee=Pt%y.width,U=Math.floor(Pt/y.width),ct=gt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,ct,dt,z,j,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function Y(A,y,z){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);let st=oe(A,y),J=y.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+z);let Lt=i.get(J);if(J.version!==Lt.__version||st===!0){e.activeTexture(n.TEXTURE0+z);let ht=he.getPrimaries(he.workingColorSpace),Rt=y.colorSpace===os?null:he.getPrimaries(y.colorSpace),It=y.colorSpace===os||ht===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=x(y.image,!1,s.maxTextureSize);lt=un(y,lt);let _t=r.convert(y.format,y.colorSpace),Ht=r.convert(y.type),Pt=T(y.internalFormat,_t,Ht,y.colorSpace,y.isVideoTexture);Nt(j,y);let gt,ee=y.mipmaps,U=y.isVideoTexture!==!0,ct=Lt.__version===void 0||st===!0,dt=J.dataReady,bt=C(y,lt);if(y.isDepthTexture)Pt=M(y.format===ao,y.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,Pt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,_t,Ht,null));else if(y.isDataTexture)if(ee.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,ee[0].width,ee[0].height);for(let ot=0,nt=ee.length;ot<nt;ot++)gt=ee[ot],U?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,_t,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,ot,Pt,gt.width,gt.height,0,_t,Ht,gt.data);y.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,lt.width,lt.height),dt&&Wt(y,lt,_t,Ht)):e.texImage2D(n.TEXTURE_2D,0,Pt,lt.width,lt.height,0,_t,Ht,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Pt,ee[0].width,ee[0].height,lt.depth);for(let ot=0,nt=ee.length;ot<nt;ot++)if(gt=ee[ot],y.format!==xi)if(_t!==null)if(U){if(dt)if(y.layerUpdates.size>0){let Et=mu(gt.width,gt.height,y.format,y.type);for(let Kt of y.layerUpdates){let Ae=gt.data.subarray(Kt*Et/gt.data.BYTES_PER_ELEMENT,(Kt+1)*Et/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Kt,gt.width,gt.height,1,_t,Ae)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,lt.depth,_t,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Pt,gt.width,gt.height,lt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,lt.depth,_t,Ht,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Pt,gt.width,gt.height,lt.depth,0,_t,Ht,gt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,ee[0].width,ee[0].height);for(let ot=0,nt=ee.length;ot<nt;ot++)gt=ee[ot],y.format!==xi?_t!==null?U?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,_t,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,_t,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,ot,Pt,gt.width,gt.height,0,_t,Ht,gt.data)}else if(y.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Pt,lt.width,lt.height,lt.depth),dt)if(y.layerUpdates.size>0){let ot=mu(lt.width,lt.height,y.format,y.type);for(let nt of y.layerUpdates){let Et=lt.data.subarray(nt*ot/lt.data.BYTES_PER_ELEMENT,(nt+1)*ot/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,_t,Ht,Et)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,Ht,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,lt.width,lt.height,lt.depth,0,_t,Ht,lt.data);else if(y.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,bt,Pt,lt.width,lt.height,lt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,Ht,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,lt.width,lt.height,lt.depth,0,_t,Ht,lt.data);else if(y.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,bt,Pt,lt.width,lt.height);else{let ot=lt.width,nt=lt.height;for(let Et=0;Et<bt;Et++)e.texImage2D(n.TEXTURE_2D,Et,Pt,ot,nt,0,_t,Ht,null),ot>>=1,nt>>=1}}else if(ee.length>0){if(U&&ct){let ot=Ze(ee[0]);e.texStorage2D(n.TEXTURE_2D,bt,Pt,ot.width,ot.height)}for(let ot=0,nt=ee.length;ot<nt;ot++)gt=ee[ot],U?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,_t,Ht,gt):e.texImage2D(n.TEXTURE_2D,ot,Pt,_t,Ht,gt);y.generateMipmaps=!1}else if(U){if(ct){let ot=Ze(lt);e.texStorage2D(n.TEXTURE_2D,bt,Pt,ot.width,ot.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ht,lt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,_t,Ht,lt);m(y)&&d(j),Lt.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function et(A,y,z){if(y.image.length!==6)return;let j=oe(A,y),st=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let J=i.get(st);if(st.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+z);let Lt=he.getPrimaries(he.workingColorSpace),ht=y.colorSpace===os?null:he.getPrimaries(y.colorSpace),Rt=y.colorSpace===os||Lt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let nt=0;nt<6;nt++)!It&&!lt?_t[nt]=x(y.image[nt],!0,s.maxCubemapSize):_t[nt]=lt?y.image[nt].image:y.image[nt],_t[nt]=un(y,_t[nt]);let Ht=_t[0],Pt=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),ee=T(y.internalFormat,Pt,gt,y.colorSpace),U=y.isVideoTexture!==!0,ct=J.__version===void 0||j===!0,dt=st.dataReady,bt=C(y,Ht);Nt(n.TEXTURE_CUBE_MAP,y);let ot;if(It){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,ee,Ht.width,Ht.height);for(let nt=0;nt<6;nt++){ot=_t[nt].mipmaps;for(let Et=0;Et<ot.length;Et++){let Kt=ot[Et];y.format!==xi?Pt!==null?U?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,Kt.width,Kt.height,Pt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,ee,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,Kt.width,Kt.height,Pt,gt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,ee,Kt.width,Kt.height,0,Pt,gt,Kt.data)}}}else{if(ot=y.mipmaps,U&&ct){ot.length>0&&bt++;let nt=Ze(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,ee,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){U?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,_t[nt].width,_t[nt].height,Pt,gt,_t[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,_t[nt].width,_t[nt].height,0,Pt,gt,_t[nt].data);for(let Et=0;Et<ot.length;Et++){let Ae=ot[Et].image[nt].image;U?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Ae.width,Ae.height,Pt,gt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,ee,Ae.width,Ae.height,0,Pt,gt,Ae.data)}}else{U?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt,gt,_t[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,Pt,gt,_t[nt]);for(let Et=0;Et<ot.length;Et++){let Kt=ot[Et];U?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Pt,gt,Kt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,ee,Pt,gt,Kt.image[nt])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),J.__version=st.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function vt(A,y,z,j,st,J){let Lt=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),Rt=T(z.internalFormat,Lt,ht,z.colorSpace),It=i.get(y),lt=i.get(z);if(lt.__renderTarget=y,!It.__hasExternalTextures){let _t=Math.max(1,y.width>>J),Ht=Math.max(1,y.height>>J);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,J,Rt,_t,Ht,y.depth,0,Lt,ht,null):e.texImage2D(st,J,Rt,_t,Ht,0,Lt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,st,lt.__webglTexture,0,Ue(y)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,st,lt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(A,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let j=y.depthTexture,st=j&&j.isDepthTexture?j.type:null,J=M(y.stencilBuffer,st),Lt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Ue(y);Ct(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,J,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,A)}else{let j=y.textures;for(let st=0;st<j.length;st++){let J=j[st],Lt=r.convert(J.format,J.colorSpace),ht=r.convert(J.type),Rt=T(J.internalFormat,Lt,ht,J.colorSpace),It=Ue(y);z&&Ct(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Rt,y.width,y.height):Ct(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Rt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let st=j.__webglTexture,J=Ue(y);if(y.depthTexture.format===Xr)Ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(y.depthTexture.format===ao)Ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ce(A){let y=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=j}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let j=A.texture.mipmaps;j&&j.length>0?Dt(y.__webglFramebuffer[0],A):Dt(y.__webglFramebuffer,A)}else if(z){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),Xt(y.__webglDepthbuffer[j],A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,J)}}else{let j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xt(y.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(A,y,z){let j=i.get(A);y!==void 0&&vt(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ce(A)}function P(A){let y=A.texture,z=i.get(A),j=i.get(y);A.addEventListener("dispose",E);let st=A.textures,J=A.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)z.__webglFramebuffer[ht][Rt]=n.createFramebuffer()}else z.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)z.__webglFramebuffer[ht]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ht=0,Rt=st.length;ht<Rt;ht++){let It=i.get(st[ht]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Ct(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){let Rt=st[ht];z.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);let It=r.convert(Rt.format,Rt.colorSpace),lt=r.convert(Rt.type),_t=T(Rt.internalFormat,It,lt,Rt.colorSpace,A.isXRRenderTarget===!0),Ht=Ue(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)vt(z.__webglFramebuffer[ht][Rt],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt);else vt(z.__webglFramebuffer[ht],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ht=0,Rt=st.length;ht<Rt;ht++){let It=st[ht],lt=i.get(It),_t=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,lt.__webglTexture),Nt(_t,It),vt(z.__webglFramebuffer,A,It,n.COLOR_ATTACHMENT0+ht,_t,0),m(It)&&d(_t)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Nt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)vt(z.__webglFramebuffer[Rt],A,y,n.COLOR_ATTACHMENT0,ht,Rt);else vt(z.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,ht,0);m(y)&&d(ht),e.unbindTexture()}A.depthBuffer&&ce(A)}function De(A){let y=A.textures;for(let z=0,j=y.length;z<j;z++){let st=y[z];if(m(st)){let J=_(A),Lt=i.get(st).__webglTexture;e.bindTexture(J,Lt),d(J),e.unbindTexture()}}}let jt=[],qt=[];function At(A){if(A.samples>0){if(Ct(A)===!1){let y=A.textures,z=A.width,j=A.height,st=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(A),ht=y.length>1;if(ht)for(let It=0;It<y.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Rt=A.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<y.length;It++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let lt=i.get(y[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,z,j,0,0,z,j,st,n.NEAREST),l===!0&&(jt.length=0,qt.length=0,jt.push(n.COLOR_ATTACHMENT0+It),A.depthBuffer&&A.resolveDepthBuffer===!1&&(jt.push(J),qt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,qt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let It=0;It<y.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let lt=i.get(y[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ue(A){return Math.min(s.maxSamples,A.samples)}function Ct(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ie(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function un(A,y){let z=A.colorSpace,j=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Zs&&z!==os&&(he.getTransfer(z)===ye?(j!==xi||st!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=k,this.rebindTextures=bn,this.setupRenderTarget=P,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ct}function ly(n,t){function e(i,s=os){let r,o=he.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===nu)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===ec)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===ro)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===xi)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===ao)return n.DEPTH_STENCIL;if(i===au)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===lu)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===oc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===fc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===Mc||i===Sc||i===bc||i===Tc||i===wc||i===Ec||i===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Rc||i===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jn({vertexShader:cy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Hn(new Js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends is{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Cu,d={},_=e.getContextAttributes(),T=null,M=null,C=[],w=[],E=new kt,R=null,S=new _n;S.viewport=new ke;let v=new _n;v.viewport=new ke;let I=[S,v],N=new Wl,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=C[Y];return et===void 0&&(et=new Kr,C[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=C[Y];return et===void 0&&(et=new Kr,C[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=C[Y];return et===void 0&&(et=new Kr,C[Y]=et),et.getHandSpace()};function Z(Y){let et=w.indexOf(Y.inputSource);if(et===-1)return;let vt=C[et];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",rt);for(let Y=0;Y<C.length;Y++){let et=w[Y];et!==null&&(w[Y]=null,C[Y].disconnect(et))}V=null,H=null,m.reset();for(let Y in d)delete d[Y];t.setRenderTarget(T),u=null,p=null,f=null,s=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",rt),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Xt=null,Dt=null;_.depth&&(Dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?ao:Xr,Xt=_.stencil?oo:Ps);let ce={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ce),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new ki(p.textureWidth,p.textureHeight,{format:xi,type:Pi,depthTexture:new Qo(p.textureWidth,p.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ki(u.framebufferWidth,u.framebufferHeight,{format:xi,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(Y){for(let et=0;et<Y.removed.length;et++){let vt=Y.removed[et],Xt=w.indexOf(vt);Xt>=0&&(w[Xt]=null,C[Xt].disconnect(vt))}for(let et=0;et<Y.added.length;et++){let vt=Y.added[et],Xt=w.indexOf(vt);if(Xt===-1){for(let ce=0;ce<C.length;ce++)if(ce>=w.length){w.push(vt),Xt=ce;break}else if(w[ce]===null){w[ce]=vt,Xt=ce;break}if(Xt===-1)break}let Dt=C[Xt];Dt&&Dt.connect(vt)}}let k=new B,it=new B;function tt(Y,et,vt){k.setFromMatrixPosition(et.matrixWorld),it.setFromMatrixPosition(vt.matrixWorld);let Xt=k.distanceTo(it),Dt=et.projectionMatrix.elements,ce=vt.projectionMatrix.elements,bn=Dt[14]/(Dt[10]-1),P=Dt[14]/(Dt[10]+1),De=(Dt[9]+1)/Dt[5],jt=(Dt[9]-1)/Dt[5],qt=(Dt[8]-1)/Dt[0],At=(ce[8]+1)/ce[0],Ue=bn*qt,Ct=bn*At,ie=Xt/(-qt+At),un=ie*-qt;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(un),Y.translateZ(ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Ze=bn+ie,A=P+ie,y=Ue-un,z=Ct+(Xt-un),j=De*P/A*Ze,st=jt*P/A*Ze;Y.projectionMatrix.makePerspective(y,z,j,st,Ze,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,vt=Y.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),N.near=v.near=S.near=et,N.far=v.far=S.far=vt,(V!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let Xt=Y.parent,Dt=N.cameras;ft(N,Xt);for(let ce=0;ce<Dt.length;ce++)ft(Dt[ce],Xt);Dt.length===2?tt(N,S,v):N.projectionMatrix.copy(S.projectionMatrix),Nt(Y,N,Xt)};function Nt(Y,et,vt){vt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Al*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return d[Y]};let oe=null;function Vt(Y,et){if(h=et.getViewerPose(c||o),g=et,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Xt=!1;vt.length!==N.cameras.length&&(N.cameras.length=0,Xt=!0);for(let P=0;P<vt.length;P++){let De=vt[P],jt=null;if(u!==null)jt=u.getViewport(De);else{let At=f.getViewSubImage(p,De);jt=At.viewport,P===0&&(t.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(M))}let qt=I[P];qt===void 0&&(qt=new _n,qt.layers.enable(P),qt.viewport=new ke,I[P]=qt),qt.matrix.fromArray(De.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(De.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(jt.x,jt.y,jt.width,jt.height),P===0&&(N.matrix.copy(qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Xt===!0&&N.cameras.push(qt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let P=f.getDepthInformation(vt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let P=0;P<vt.length;P++){let De=vt[P].camera;if(De){let jt=d[De];jt||(jt=new jo,d[De]=jt);let qt=f.getCameraImage(De);jt.sourceTexture=qt}}}}for(let vt=0;vt<C.length;vt++){let Xt=w[vt],Dt=C[vt];Xt!==null&&Dt!==void 0&&Dt.update(Xt,et,c||o)}oe&&oe(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Wt=new ip;Wt.setAnimationLoop(Vt),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},ir=new Dn,uy=new Be;function fy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,fu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===vn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===vn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),T=_.envMap,M=_.envMapRotation;T&&(m.envMap.value=T,ir.copy(M),ir.x*=-1,ir.y*=-1,ir.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(ir)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let M=T.program;i.uniformBlockBinding(_,M)}function c(_,T){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(_,C);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function h(_){let T=f();_.__bindingPointIndex=T;let M=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let T=s[_.id],M=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,E=M.length;w<E;w++){let R=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,v=R.length;S<v;S++){let I=R[S];if(u(I,w,S,C)===!0){let N=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],H=0;for(let Z=0;Z<V.length;Z++){let X=V[Z],rt=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,N+H,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,H),H+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,M,C){let w=_.value,E=T+"_"+M;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){let T=_.uniforms,M=0,C=16;for(let E=0,R=T.length;E<R;E++){let S=Array.isArray(T[E])?T[E]:[T[E]];for(let v=0,I=S.length;v<I;v++){let N=S[v],V=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Z=V.length;H<Z;H++){let X=V[H],rt=x(X),k=M%C,it=k%rt.boundary,tt=k+it;M+=it,tt!==0&&C-tt<rt.storage&&(M+=C-tt),N.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=rt.storage}}}let w=M%C;return w>0&&(M+=C-w),_.__size=M,_.__cache={},this}function x(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var kc=class{constructor(t={}){let{canvas:e=Cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=En;let w=0,E=0,R=null,S=-1,v=null,I=new ke,N=new ke,V=null,H=new Zt(0),Z=0,X=e.width,rt=e.height,k=1,it=null,tt=null,ft=new ke(0,0,X,rt),Nt=new ke(0,0,X,rt),oe=!1,Vt=new to,Wt=!1,Y=!1,et=new Be,vt=new B,Xt=new ke,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function bn(){return R===null?k:1}let P=i;function De(b,F){return e.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),P===null){let F="webgl2";if(P=De(F,b),P===null)throw De(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let jt,qt,At,Ue,Ct,ie,un,Ze,A,y,z,j,st,J,Lt,ht,Rt,It,lt,_t,Ht,Pt,gt,ee;function U(){jt=new Px(P),jt.init(),Pt=new ly(P,jt),qt=new Tx(P,jt,t,Pt),At=new oy(P,jt),qt.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),Ue=new Ux(P),Ct=new Y_,ie=new ay(P,jt,At,Ct,qt,Pt,Ue),un=new Ex(M),Ze=new Ix(M),A=new km(P),gt=new Sx(P,A),y=new Lx(P,A,Ue,gt),z=new Fx(P,y,A,Ue),lt=new Nx(P,qt,ie),ht=new wx(Ct),j=new q_(M,un,Ze,jt,qt,gt,ht),st=new fy(M,Ct),J=new J_,Lt=new ey(jt),It=new Mx(M,un,Ze,At,z,u,l),Rt=new sy(M,z,qt),ee=new dy(P,Ue,qt,At),_t=new bx(P,jt,Ue),Ht=new Dx(P,jt,Ue),Ue.programs=j.programs,M.capabilities=qt,M.extensions=jt,M.properties=Ct,M.renderLists=J,M.shadowMap=Rt,M.state=At,M.info=Ue}U();let ct=new Ru(M,P);this.xr=ct,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(X,rt,!1))},this.getSize=function(b){return b.set(X,rt)},this.setSize=function(b,F,G=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,rt=F,e.width=Math.floor(b*k),e.height=Math.floor(F*k),G===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*k,rt*k).floor()},this.setDrawingBufferSize=function(b,F,G){X=b,rt=F,k=G,e.width=Math.floor(b*G),e.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ft)},this.setViewport=function(b,F,G,q){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,F,G,q),At.viewport(I.copy(ft).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,F,G,q){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,F,G,q),At.scissor(N.copy(Nt).multiplyScalar(k).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){At.setScissorTest(oe=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){tt=b},this.getClearColor=function(b){return b.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,G=!0){let q=0;if(b){let O=!1;if(R!==null){let at=R.texture.format;O=at===oc||at===rc||at===sc}if(O){let at=R.texture.type,xt=at===Pi||at===Ps||at===so||at===oo||at===nc||at===ic,wt=It.getClearColor(),St=It.getClearAlpha(),zt=wt.r,Yt=wt.g,Ut=wt.b;xt?(g[0]=zt,g[1]=Yt,g[2]=Ut,g[3]=St,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=zt,x[1]=Yt,x[2]=Ut,x[3]=St,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),G&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),It.dispose(),J.dispose(),Lt.dispose(),Ct.dispose(),un.dispose(),Ze.dispose(),z.dispose(),gt.dispose(),ee.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Oi),ct.removeEventListener("sessionend",ff),zs.stop()};function dt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=Ue.autoReset,F=Rt.enabled,G=Rt.autoUpdate,q=Rt.needsUpdate,O=Rt.type;U(),Ue.autoReset=b,Rt.enabled=F,Rt.autoUpdate=G,Rt.needsUpdate=q,Rt.type=O}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let F=b.target;F.removeEventListener("dispose",nt),Et(F)}function Et(b){Kt(b),Ct.remove(b)}function Kt(b){let F=Ct.get(b).programs;F!==void 0&&(F.forEach(function(G){j.releaseProgram(G)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,q,O,at){F===null&&(F=Dt);let xt=O.isMesh&&O.matrixWorld.determinant()<0,wt=Kp(b,F,G,q,O);At.setMaterial(q,xt);let St=G.index,zt=1;if(q.wireframe===!0){if(St=y.getWireframeAttribute(G),St===void 0)return;zt=2}let Yt=G.drawRange,Ut=G.attributes.position,ae=Yt.start*zt,Se=(Yt.start+Yt.count)*zt;at!==null&&(ae=Math.max(ae,at.start*zt),Se=Math.min(Se,(at.start+at.count)*zt)),St!==null?(ae=Math.max(ae,0),Se=Math.min(Se,St.count)):Ut!=null&&(ae=Math.max(ae,0),Se=Math.min(Se,Ut.count));let Xe=Se-ae;if(Xe<0||Xe===1/0)return;gt.setup(O,q,wt,G,St);let Re,Ee=_t;if(St!==null&&(Re=A.get(St),Ee=Ht,Ee.setIndex(Re)),O.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*bn()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(O.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),At.setLineWidth(Ft*bn()),O.isLineSegments?Ee.setMode(P.LINES):O.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else O.isPoints?Ee.setMode(P.POINTS):O.isSprite&&Ee.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ft=O._multiDrawStarts,Fe=O._multiDrawCounts,de=O._multiDrawCount,Jn=St?A.get(St).bytesPerElement:1,Tr=Ct.get(q).currentProgram.getUniforms();for(let $n=0;$n<de;$n++)Tr.setValue(P,"_gl_DrawID",$n),Ee.render(Ft[$n]/Jn,Fe[$n])}else if(O.isInstancedMesh)Ee.renderInstances(ae,Xe,O.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fe=Math.min(G.instanceCount,Ft);Ee.renderInstances(ae,Xe,Fe)}else Ee.render(ae,Xe)};function Ae(b,F,G){b.transparent===!0&&b.side===gi&&b.forceSinglePass===!1?(b.side=vn,b.needsUpdate=!0,ja(b,F,G),b.side=ns,b.needsUpdate=!0,ja(b,F,G),b.side=gi):ja(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),d=Lt.get(G),d.init(F),T.push(d),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let q=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let xt=0;xt<at.length;xt++){let wt=at[xt];Ae(wt,G,O),q.add(wt)}else Ae(at,G,O),q.add(at)}),d=T.pop(),q},this.compileAsync=function(b,F,G=null){let q=this.compile(b,F,G);return new Promise(O=>{function at(){if(q.forEach(function(xt){Ct.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){O(b);return}setTimeout(at,10)}jt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let xe=null;function Yi(b){xe&&xe(b)}function Oi(){zs.stop()}function ff(){zs.start()}let zs=new ip;zs.setAnimationLoop(Yi),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(b){xe=b,ct.setAnimationLoop(b),b===null?zs.stop():zs.start()},ct.addEventListener("sessionstart",Oi),ct.addEventListener("sessionend",ff),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,R),d=Lt.get(b,T.length),d.init(F),T.push(d),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Vt.setFromProjectionMatrix(et,Ci,F.reversedDepth),Y=this.localClippingEnabled,Wt=ht.init(this.clippingPlanes,Y),m=J.get(b,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){let at=M.xr.getDepthSensingMesh();at!==null&&mh(at,F,-1/0,M.sortObjects)}mh(b,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(it,tt),ce=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ce&&It.addToRenderList(m,b),this.info.render.frame++,Wt===!0&&ht.beginShadows();let G=d.state.shadowsArray;Rt.render(G,b,F),Wt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){let at=F.cameras;if(O.length>0)for(let xt=0,wt=at.length;xt<wt;xt++){let St=at[xt];pf(q,O,b,St)}ce&&It.render(b);for(let xt=0,wt=at.length;xt<wt;xt++){let St=at[xt];df(m,b,St,St.viewport)}}else O.length>0&&pf(q,O,b,F),ce&&It.render(b),df(m,b,F);R!==null&&E===0&&(ie.updateMultisampleRenderTarget(R),ie.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(M,b,F),gt.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(d=T[T.length-1],Wt===!0&&ht.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function mh(b,F,G,q){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Vt.intersectsSprite(b)){q&&Xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et);let xt=z.update(b),wt=b.material;wt.visible&&m.push(b,xt,wt,G,Xt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Vt.intersectsObject(b))){let xt=z.update(b),wt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xt.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Xt.copy(xt.boundingSphere.center)),Xt.applyMatrix4(b.matrixWorld).applyMatrix4(et)),Array.isArray(wt)){let St=xt.groups;for(let zt=0,Yt=St.length;zt<Yt;zt++){let Ut=St[zt],ae=wt[Ut.materialIndex];ae&&ae.visible&&m.push(b,xt,ae,G,Xt.z,Ut)}}else wt.visible&&m.push(b,xt,wt,G,Xt.z,null)}}let at=b.children;for(let xt=0,wt=at.length;xt<wt;xt++)mh(at[xt],F,G,q)}function df(b,F,G,q){let O=b.opaque,at=b.transmissive,xt=b.transparent;d.setupLightsView(G),Wt===!0&&ht.setGlobalState(M.clippingPlanes,G),q&&At.viewport(I.copy(q)),O.length>0&&Qa(O,F,G),at.length>0&&Qa(at,F,G),xt.length>0&&Qa(xt,F,G),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function pf(b,F,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new ki(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?ro:Pi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let at=d.state.transmissionRenderTarget[q.id],xt=q.viewport||I;at.setSize(xt.z*M.transmissionResolutionScale,xt.w*M.transmissionResolutionScale);let wt=M.getRenderTarget(),St=M.getActiveCubeFace(),zt=M.getActiveMipmapLevel();M.setRenderTarget(at),M.getClearColor(H),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),ce&&It.render(G);let Yt=M.toneMapping;M.toneMapping=rs;let Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Wt===!0&&ht.setGlobalState(M.clippingPlanes,q),Qa(b,G,q),ie.updateMultisampleRenderTarget(at),ie.updateRenderTargetMipmap(at),jt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Se=0,Xe=F.length;Se<Xe;Se++){let Re=F[Se],Ee=Re.object,Ft=Re.geometry,Fe=Re.material,de=Re.group;if(Fe.side===gi&&Ee.layers.test(q.layers)){let Jn=Fe.side;Fe.side=vn,Fe.needsUpdate=!0,mf(Ee,G,q,Ft,Fe,de),Fe.side=Jn,Fe.needsUpdate=!0,ae=!0}}ae===!0&&(ie.updateMultisampleRenderTarget(at),ie.updateRenderTargetMipmap(at))}M.setRenderTarget(wt,St,zt),M.setClearColor(H,Z),Ut!==void 0&&(q.viewport=Ut),M.toneMapping=Yt}function Qa(b,F,G){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=b.length;O<at;O++){let xt=b[O],wt=xt.object,St=xt.geometry,zt=xt.group,Yt=xt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),wt.layers.test(G.layers)&&mf(wt,F,G,St,Yt,zt)}}function mf(b,F,G,q,O,at){b.onBeforeRender(M,F,G,q,O,at),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(M,F,G,q,b,at),O.transparent===!0&&O.side===gi&&O.forceSinglePass===!1?(O.side=vn,O.needsUpdate=!0,M.renderBufferDirect(G,F,q,O,b,at),O.side=ns,O.needsUpdate=!0,M.renderBufferDirect(G,F,q,O,b,at),O.side=gi):M.renderBufferDirect(G,F,q,O,b,at),b.onAfterRender(M,F,G,q,O,at)}function ja(b,F,G){F.isScene!==!0&&(F=Dt);let q=Ct.get(b),O=d.state.lights,at=d.state.shadowsArray,xt=O.state.version,wt=j.getParameters(b,O.state,at,F,G),St=j.getProgramCacheKey(wt),zt=q.programs;q.environment=b.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(b.isMeshStandardMaterial?Ze:un).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,zt===void 0&&(b.addEventListener("dispose",nt),zt=new Map,q.programs=zt);let Yt=zt.get(St);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===xt)return xf(b,wt),Yt}else wt.uniforms=j.getUniforms(b),b.onBeforeCompile(wt,M),Yt=j.acquireProgram(wt,St),zt.set(St,Yt),q.uniforms=wt.uniforms;let Ut=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),xf(b,wt),q.needsLights=jp(b),q.lightsStateVersion=xt,q.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function gf(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=ho.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function xf(b,F){let G=Ct.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Kp(b,F,G,q,O){F.isScene!==!0&&(F=Dt),ie.resetTextureUnits();let at=F.fog,xt=q.isMeshStandardMaterial?F.environment:null,wt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zs,St=(q.isMeshStandardMaterial?Ze:un).get(q.envMap||xt),zt=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,Se=!!G.morphAttributes.color,Xe=rs;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xe=M.toneMapping);let Re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=Re!==void 0?Re.length:0,Ft=Ct.get(q),Fe=d.state.lights;if(Wt===!0&&(Y===!0||b!==v)){let In=b===v&&q.id===S;ht.setState(q,b,In)}let de=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Fe.state.version||Ft.outputColorSpace!==wt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==St||q.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Yt||Ft.morphTargets!==Ut||Ft.morphNormals!==ae||Ft.morphColors!==Se||Ft.toneMapping!==Xe||Ft.morphTargetsCount!==Ee)&&(de=!0):(de=!0,Ft.__version=q.version);let Jn=Ft.currentProgram;de===!0&&(Jn=ja(q,F,O));let Tr=!1,$n=!1,Io=!1,Oe=Jn.getUniforms(),ui=Ft.uniforms;if(At.useProgram(Jn.program)&&(Tr=!0,$n=!0,Io=!0),q.id!==S&&(S=q.id,$n=!0),Tr||v!==b){At.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Oe.setValue(P,"projectionMatrix",b.projectionMatrix),Oe.setValue(P,"viewMatrix",b.matrixWorldInverse);let Vn=Oe.map.cameraPosition;Vn!==void 0&&Vn.setValue(P,vt.setFromMatrixPosition(b.matrixWorld)),qt.logarithmicDepthBuffer&&Oe.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Oe.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,$n=!0,Io=!0)}if(O.isSkinnedMesh){Oe.setOptional(P,O,"bindMatrix"),Oe.setOptional(P,O,"bindMatrixInverse");let In=O.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Oe.setValue(P,"boneTexture",In.boneTexture,ie))}O.isBatchedMesh&&(Oe.setOptional(P,O,"batchingTexture"),Oe.setValue(P,"batchingTexture",O._matricesTexture,ie),Oe.setOptional(P,O,"batchingIdTexture"),Oe.setValue(P,"batchingIdTexture",O._indirectTexture,ie),Oe.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(P,"batchingColorTexture",O._colorsTexture,ie));let fi=G.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&lt.update(O,G,Jn),($n||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,Oe.setValue(P,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ui.envMap.value=St,ui.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(ui.envMapIntensity.value=F.environmentIntensity),$n&&(Oe.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ft.needsLights&&Qp(ui,Io),at&&q.fog===!0&&st.refreshFogUniforms(ui,at),st.refreshMaterialUniforms(ui,q,k,rt,d.state.transmissionRenderTarget[b.id]),ho.upload(P,gf(Ft),ui,ie)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ho.upload(P,gf(Ft),ui,ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Oe.setValue(P,"center",O.center),Oe.setValue(P,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(P,"normalMatrix",O.normalMatrix),Oe.setValue(P,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let In=q.uniformsGroups;for(let Vn=0,gh=In.length;Vn<gh;Vn++){let ks=In[Vn];ee.update(ks,Jn),ee.bind(ks,Jn)}}return Jn}function Qp(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function jp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,F,G){let q=Ct.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ct.get(b.texture).__webglTexture=F,Ct.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:G,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let G=Ct.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let tm=P.createFramebuffer();this.setRenderTarget=function(b,F=0,G=0){R=b,w=F,E=G;let q=!0,O=null,at=!1,xt=!1;if(b){let St=Ct.get(b);if(St.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)ie.setupRenderTarget(b);else if(St.__hasExternalTextures)ie.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ut=b.depthTexture;if(St.__boundDepthTexture!==Ut){if(Ut!==null&&Ct.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(b)}}let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);let Yt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?O=Yt[F][G]:O=Yt[F],at=!0):b.samples>0&&ie.useMultisampledRTT(b)===!1?O=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[G]:O=Yt,I.copy(b.viewport),N.copy(b.scissor),V=b.scissorTest}else I.copy(ft).multiplyScalar(k).floor(),N.copy(Nt).multiplyScalar(k).floor(),V=oe;if(G!==0&&(O=tm),At.bindFramebuffer(P.FRAMEBUFFER,O)&&q&&At.drawBuffers(b,O),At.viewport(I),At.scissor(N),At.setScissorTest(V),at){let St=Ct.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,G)}else if(xt){let St=F;for(let zt=0;zt<b.textures.length;zt++){let Yt=Ct.get(b.textures[zt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,G,St)}}else if(b!==null&&G!==0){let St=Ct.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(b,F,G,q,O,at,xt,wt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){At.bindFramebuffer(P.FRAMEBUFFER,St);try{let zt=b.textures[wt],Yt=zt.format,Ut=zt.type;if(!qt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-q&&G>=0&&G<=b.height-O&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt),P.readPixels(F,G,q,O,Pt.convert(Yt),Pt.convert(Ut),at))}finally{let zt=R!==null?Ct.get(R).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(b,F,G,q,O,at,xt,wt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St)if(F>=0&&F<=b.width-q&&G>=0&&G<=b.height-O){At.bindFramebuffer(P.FRAMEBUFFER,St);let zt=b.textures[wt],Yt=zt.format,Ut=zt.type;if(!qt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.bufferData(P.PIXEL_PACK_BUFFER,at.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt),P.readPixels(F,G,q,O,Pt.convert(Yt),Pt.convert(Ut),0);let Se=R!==null?Ct.get(R).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,Se);let Xe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Rd(P,Xe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,at),P.deleteBuffer(ae),P.deleteSync(Xe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,G=0){let q=Math.pow(2,-G),O=Math.floor(b.image.width*q),at=Math.floor(b.image.height*q),xt=F!==null?F.x:0,wt=F!==null?F.y:0;ie.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,xt,wt,O,at),At.unbindTexture()};let em=P.createFramebuffer(),nm=P.createFramebuffer();this.copyTextureToTexture=function(b,F,G=null,q=null,O=0,at=null){at===null&&(O!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=O,O=0):at=0);let xt,wt,St,zt,Yt,Ut,ae,Se,Xe,Re=b.isCompressedTexture?b.mipmaps[at]:b.image;if(G!==null)xt=G.max.x-G.min.x,wt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,zt=G.min.x,Yt=G.min.y,Ut=G.isBox3?G.min.z:0;else{let fi=Math.pow(2,-O);xt=Math.floor(Re.width*fi),wt=Math.floor(Re.height*fi),b.isDataArrayTexture?St=Re.depth:b.isData3DTexture?St=Math.floor(Re.depth*fi):St=1,zt=0,Yt=0,Ut=0}q!==null?(ae=q.x,Se=q.y,Xe=q.z):(ae=0,Se=0,Xe=0);let Ee=Pt.convert(F.format),Ft=Pt.convert(F.type),Fe;F.isData3DTexture?(ie.setTexture3D(F,0),Fe=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ie.setTexture2DArray(F,0),Fe=P.TEXTURE_2D_ARRAY):(ie.setTexture2D(F,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let de=P.getParameter(P.UNPACK_ROW_LENGTH),Jn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Tr=P.getParameter(P.UNPACK_SKIP_PIXELS),$n=P.getParameter(P.UNPACK_SKIP_ROWS),Io=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut);let Oe=b.isDataArrayTexture||b.isData3DTexture,ui=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let fi=Ct.get(b),In=Ct.get(F),Vn=Ct.get(fi.__renderTarget),gh=Ct.get(In.__renderTarget);At.bindFramebuffer(P.READ_FRAMEBUFFER,Vn.__webglFramebuffer),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let ks=0;ks<St;ks++)Oe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,O,Ut+ks),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,at,Xe+ks)),P.blitFramebuffer(zt,Yt,xt,wt,ae,Se,xt,wt,P.DEPTH_BUFFER_BIT,P.NEAREST);At.bindFramebuffer(P.READ_FRAMEBUFFER,null),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Ct.has(b)){let fi=Ct.get(b),In=Ct.get(F);At.bindFramebuffer(P.READ_FRAMEBUFFER,em),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,nm);for(let Vn=0;Vn<St;Vn++)Oe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fi.__webglTexture,O,Ut+Vn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fi.__webglTexture,O),ui?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,at,Xe+Vn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,at),O!==0?P.blitFramebuffer(zt,Yt,xt,wt,ae,Se,xt,wt,P.COLOR_BUFFER_BIT,P.NEAREST):ui?P.copyTexSubImage3D(Fe,at,ae,Se,Xe+Vn,zt,Yt,xt,wt):P.copyTexSubImage2D(Fe,at,ae,Se,zt,Yt,xt,wt);At.bindFramebuffer(P.READ_FRAMEBUFFER,null),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ui?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Fe,at,ae,Se,Xe,xt,wt,St,Ee,Ft,Re.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,at,ae,Se,Xe,xt,wt,St,Ee,Re.data):P.texSubImage3D(Fe,at,ae,Se,Xe,xt,wt,St,Ee,Ft,Re):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,at,ae,Se,xt,wt,Ee,Ft,Re.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,at,ae,Se,Re.width,Re.height,Ee,Re.data):P.texSubImage2D(P.TEXTURE_2D,at,ae,Se,xt,wt,Ee,Ft,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,de),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tr),P.pixelStorei(P.UNPACK_SKIP_ROWS,$n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Io),at===0&&F.generateMipmaps&&P.generateMipmap(Fe),At.unbindTexture()},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&ie.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ie.setTextureCube(b,0):b.isData3DTexture?ie.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ie.setTexture2DArray(b,0):ie.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,At.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function Pu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Un,c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=lp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][p]);let g=lp(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var L=n=>document.getElementById(n),Ye=Math.PI,Q=(n,t,e)=>Math.min(e,Math.max(t,n)),re=(...n)=>new B(...n),Tt=(n,t,e)=>n+(t-n)*e,Yn=new Zo,my=new _n(43,1,.12,85),Fs=gy();function gy(){let n=L("court"),t;try{if(t=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}),t)return new kc({antialias:!0,context:t,canvas:n})}catch{let s=n.cloneNode(!1);n.replaceWith(s),n=s}let e=n.getContext("2d",{alpha:!1});if(!e)throw L("error").hidden=!1,Error("Canvas unavailable");document.body.classList.add("lite");let i=1;return{lite:!0,shadowMap:{},setPixelRatio(s){i=Math.min(2,s),this.setSize(innerWidth,innerHeight)},setSize(s,r){let o=Math.round(s*i),a=Math.round(r*i);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),e.setTransform(o/s,0,0,a/r,0,0)},render(){xy(e)}}}function xy(n){let t=innerWidth,e=innerHeight,i=pe===Ju,s=(m,d,_)=>Li(re(m,d,_)),r=(m,d=0,_=0,T=0)=>Li(re(d,_,T).applyMatrix4(m.matrixWorld)),o=(m,d,_)=>[Tt(m[0],d[0],_),Tt(m[1],d[1],_)];function a(m,d,_,T){n.beginPath(),n.moveTo(...m),n.lineTo(...d),n.lineWidth=T,n.strokeStyle=_,n.stroke()}function l(m,d,_,T,M=0){n.beginPath(),n.ellipse(...m,d,_,0,0,Ye*2),M?(n.lineWidth=M,n.strokeStyle=T,n.stroke()):(n.fillStyle=T,n.fill())}n.lineCap="round",n.lineJoin="round",n.fillStyle="#09677a",n.fillRect(0,0,t,e);let c=pn.image;if(i&&c?.width){let m=pn.repeat,d=pn.offset;n.drawImage(c,-d.x*t/m.x,(m.y+d.y-1)*e/m.y,t/m.x,e/m.y)}else{c?.width&&n.drawImage(c,0,0,c.width,c.height*.29,0,0,t,e*.23),n.beginPath();for(let[m,d]of[[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9]])n.lineTo(...s(m,0,d));n.closePath(),n.fillStyle="#f29650",n.fill(),n.strokeStyle="white",n.lineWidth=2,n.stroke();for(let m of[-3,0,3])a(s(-4.5,0,m),s(4.5,0,m),"white",2)}let h=kn.filter(m=>m.r.visible).sort((m,d)=>i?m.x-d.x:m.z-d.z);for(let m of h){m.r.updateMatrixWorld(!0);let d=s(m.x,0,m.z),_=Math.max(7,Math.abs(d[1]-s(m.x,1,m.z)[1]));l(d,_*.55,_*.16,"#11132d45")}let f=fe.position;l(s(f.x,0,f.z),6,2.5,"#11132d55");for(let m of[po,Gu,Hu,ei,lr,Ma,Sa,va,Xc]){if(!m.visible)continue;let{x:d,y:_,z:T}=m.position,M=m.geometry.parameters,C=M.outerRadius*m.scale.x,w=s(d,_,T),E=i?s(d,_,T+C):s(d+C,_,T),R=Math.max(2,Math.abs(w[0]-E[0]));l(w,R,R*(i?.36:.45),"#"+m.material.color.getHexString(),Math.max(1,R*(1-M.innerRadius/M.outerRadius)))}function p(){let m=(d,_)=>s(d,_,0);if(!i){for(let d=-20;d<=20;d++)a(m(d*.25,1.45),m(d*.25,2.4),"#03163355",.8);for(let d=1.45;d<2.4;d+=.15)a(m(-5,d),m(5,d),"#03163355",.8)}for(let d of[-5.2,5.2]){a(m(d,0),m(d,2.52),"#142757",8),a(m(d,0),m(d,2.5),"#1860c6",5),a(m(d,2.4),m(d,3.2),"white",2);for(let _=0;_<4;_++)a(m(d,2.4+_*.2),m(d,2.49+_*.2),"#ef2444",2)}a(m(-5.2,2.43),m(5.2,2.43),"#10254266",4),a(m(-5.2,2.43),m(5.2,2.43),"#fff",2)}function u(m){let d=s(m.x,0,m.z),_=Math.max(9,Math.abs(d[1]-s(m.x,1,m.z)[1])*m.height),T="#091536",M=m.s>0?"#164bb3":"#cc2032",C=m.s>0?"#70f1ff":"#ffba70",w="#"+Ku[Xn(m).id].toString(16),E=r(m.r),R=r(m.body,0,.46),S=r(m.body,0,.738,-.031),v=(X,rt,k,it)=>{a(X,rt,T,_*it+1.25),a(X,rt,k,_*it)};for(let{thigh:X,shin:rt,foot:k}of m.legs){let it=r(X),tt=r(rt),ft=r(k),Nt=r(k,0,0,-.16);v(it,tt,w,.14),a(it,o(it,tt,.48),T,_*.22),a(o(it,tt,.44),o(it,tt,.48),C,_*.17),v(tt,ft,w,.102),a(o(tt,ft,.63),ft,"#f5faff",_*.112),a(o(it,tt,.91),o(tt,ft,.08),T,_*.152),v(ft,Nt,"white",.116),a(ft,o(ft,Nt,.39),M,_*.068)}let I=({arm:X,fore:rt,hand:k})=>{let it=r(X),tt=r(rt),ft=r(k);v(it,tt,w,.108),v(tt,ft,w,.09),a(ft,r(k,0,-.093),w,_*.103),a(it,o(it,tt,.4),M,_*.165),a(o(it,tt,.42),o(it,tt,.5),C,_*.133)},N=m.arms[0].arm.matrixWorld.elements[i?12:14]>m.arms[1].arm.matrixWorld.elements[i?12:14]?0:1;I(m.arms[1-N]),a(R,S,w,_*.183),v(E,R,M,.334),a(o(E,R,.16),R,M,_*.386),a(o(E,R,.02),o(E,R,.05),T,_*.36);let V=o(E,R,.62);n.font="bold "+Math.max(7,_*.251)+"px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="white",n.fillText([11,2,7,3,5,1][m.n],...V);let H=m.portrait.material,Z=H.map;Z?.image?(n.save(),n.translate(...S),n.rotate(-H.rotation),Z.repeat.x<0&&n.scale(-1,1),n.drawImage(Z.image,-_*.226,-_*.245,_*.452,_*.49),n.restore()):(l(S,_*.15,_*.18,w),l([S[0],S[1]-_*.12],_*.16,_*.09,T)),I(m.arms[N])}i&&p();for(let m of h)(i||m.z<0)&&u(m);if(!i){p();for(let m of h)m.z>=0&&u(m)}let g=Li(f),x=Math.max(4,e*.014);n.save(),n.translate(...g),n.rotate(fe.rotation.x),l([0,0],x,x,"#ffe04d"),l([0,0],x,x,"#0b1840",1.2);for(let m=0;m<3;m++)n.rotate(2*Ye/3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(x*.3,-x*.6,0,-x*.85),n.lineWidth=x*.31,n.strokeStyle=m===0?"white":"#174dbc",n.stroke();n.restore()}var Ju=new _n(36,1,.15,90),pe=Ju;Yn.background=new Zt(1055280);Yn.fog=new Yo(2437196,.004);var ps=new no(16772569,2.05);ps.position.set(-6,14,4);var Tp=new no(10803967,1.6);Tp.position.set(4,6,-6);Yn.add(ps,Tp,new la(16448255,16768974,1.53));function _i(n=Yn,t=0,e=0,i=0){let s=new ts;return n.add(s),s.position.set(t,e,i),s}function ms(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ko(i);return s.colorSpace=En,s.anisotropy=4,s}var qa=n=>new Es({color:n}),Co=(n,t=!1)=>new Es({map:n,transparent:t,depthWrite:!t,side:gi}),Lu=new Map;function _y(n){return n.isMaterial?n:(Lu.has(n)||Lu.set(n,new Ks({color:n})),Lu.get(n))}var yy=new As,vy=new $s(1,8,6),My=new $s(1,6,4),Sy=new Js(1,1);function Fi(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1){let c=new Hn(t,_y(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var Nn=(n,t,e,i,s,r,o,a)=>Fi(n,yy,t,e,i,s,r,o,a),Pe=(n,t,e,i,s,r,o,a)=>Fi(n,Math.max(r,o,a)<.082?My:vy,t,e,i,s,r,o,a),Ca=(n,t,e,i,s,r,o)=>Fi(n,Sy,t,e,i,s,r,o),Ya=(n,t,e,i,s,r,o)=>{let a=Ca(n,t,e,i,s,r,o);return a.rotation.x=-Ye/2,a};function wp(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;let i=t.get(e.material)||[];e.updateMatrix();let s=e.geometry.clone().applyMatrix4(e.matrix);s.index||(s=s.toNonIndexed()),i.push(s),t.set(e.material,i),n.remove(e)}for(let[e,i]of t)Fi(n,Pu(i),e)}var ku=415,Cn=()=>(ku=Math.imul(1664525,ku)+1013904223>>>0)/4294967296,ni=_i();function ya(n,t="#ffffff",e=null,i="italic 900",s=105,r=1024){return Co(ms(r,152,(o,a,l)=>{e&&(o.fillStyle=e,o.fillRect(0,0,a,l)),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=i+" "+s+"px Arial, sans-serif",o.fillText(n,a/2,l/2+5,a*.94)}),!e)}var by=Fs.lite?null:ms(2048,3072,(n,t,e)=>{n.scale(102.4,102.4),n.translate(10,15),n.fillStyle="#087e8e",n.fillRect(-10,-15,20,30);for(let i=-40;i<40;i++)for(let s=-6;s<6;s++){let r=i*.25,o=s*3+i%3;n.fillStyle="hsl(32,73%,"+(64+Cn()*7)+"%)",n.fillRect(r,o,.25,3),n.fillStyle="#784e3115",n.fillRect(r,o,.008,3),n.fillRect(r,o,.25,.008);for(let a=0;a<18;a++)n.fillStyle=Cn()>.5?"#fff9cf14":"#91501f0b",n.fillRect(r+.249*Cn(),o,.004,Cn()*3)}n.fillStyle="#007f8b";for(let i of[-1,1])n.fillRect(-10,i*9,20,6*i),n.fillRect(4.5*i,-15,6*i,30);n.fillStyle="#005e72";for(let i of[-1,1])n.fillRect(-10,12.3*i,20,3*i),n.fillRect(7.5*i,-15,3*i,30);n.fillStyle="#ff833c38",n.fillRect(-4.5,-3,9,6),n.strokeStyle="#fff",n.lineWidth=.06,n.strokeRect(-4.5,-9,9,18),n.fillStyle="#fff";for(let i of[-3,0,3]){n.fillRect(-4.5,i-.03,9,.06);for(let s of[-1,1])for(let r=0;r<5;r++)n.fillRect((4.7+r*.35)*s,i-.03,.15*s,.06)}for(let i of[-1,1])n.save(),n.translate(i*5.55,0),n.rotate(-i*Ye/2),n.font="italic 900 .58px Arial",n.textAlign="center",n.fillStyle="#a9f4ee",n.fillText("COURT   /   LEGACY",0,.2),n.restore(),n.fillStyle="#ffffff",n.fillRect(4.5*i,-9.36,.055,.18),n.fillRect(4.5*i,9.18,.055,.18);n.font="italic 900 .82px Arial",n.textAlign="center",n.fillStyle="#c2f6f0",n.fillText("C O U R T    L E G A C Y",0,-10.25);for(let i of[-7,-4,-2,2,4,7])for(let s of[-9,-3,4,10]){n.save(),n.translate(i,s),n.scale(.55,3);let r=n.createRadialGradient(0,0,0,0,0,1.5);r.addColorStop(0,"#ffffef4a"),r.addColorStop(1,"#ffffef00"),n.fillStyle=r,n.fillRect(-1.5,-1.5,3,3),n.restore()}});Ya(ni,Co(by),0,0,0,20,30);var pn=new oa().load("/g0.webp");pn.colorSpace=En;pn.wrapS=Wr;pn.wrapT=zi;var $u=ni.children[0];ni.remove($u);Yn.add($u);var Ty=new ia({color:2498626,opacity:.42,transparent:!0,depthWrite:!1}),Ep=Ya(Yn,Ty,0,.008,0,20,30);Ep.receiveShadow=!0;Fs.shadowMap.enabled=!0;Fs.shadowMap.type=ua;ps.castShadow=!0;ps.position.set(-5,18,8);Object.assign(ps.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:42});ps.shadow.mapSize.set(1024,1024);ps.shadow.bias=-4e-4;ps.shadow.normalBias=.012;ps.shadow.radius=1.65;function wy(n){let t=ut||we||!Te&&n>1.1;pe=t?Ju:my,$u.visible=!t,Ep.visible=Fs.shadowMap.enabled=!t&&Mi!=="light";for(let a=0;a<4;a++)Yn.getObjectByName("wall"+a).visible=!t&&a!==3;if(Yn.background=t?pn:new Zt(1385016),!t)return!1;let e=9.55,i=5.35,s=e/9.55;pn.repeat.set(s,1),pn.offset.set((1-s)/2,0),pe.position.set(31,17.2,0),pe.lookAt(0,0,0),pe.updateMatrixWorld();let r=pe.position.length();pe.aspect=n,pe.fov=2*Math.atan(i/r)*180/Ye,pe.updateProjectionMatrix();let o=pe.projectionMatrix.elements;return o[0]=r/e,o[9]=.121,pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),!0}var Ey=[ya("///  COURT LEGACY","#fff","#12284c"),ya("SKYLINE","#142849","#e7ffff"),ya("V  /  LEAGUE","#fff","#075bab"),ya("APEX   SPORT","#fff","#ef4b33")],cp=qa(10091263),Da=qa(16252927),hp=qa(1451065),Ay=ms(2048,768,(n,t,e)=>{n.fillStyle="#14223b",n.fillRect(0,0,t,e);function i(r,o,a,l,c){n.fillStyle=c,n.beginPath(),n.ellipse(r,o,a,l,0,0,2*Ye),n.fill()}for(let r=0;r<10;r++){let o=70+r*76;n.fillStyle="#435679",n.fillRect(0,o-3,t,4);for(let a=0;a<57;a++){let l=a*36+Cn()*7;if(a%14<2||(i(l,o-20,16,26,"#26395c"),Cn()<.11))continue;let c=o-40-Cn()*14,h=["#96bdd2","#4a70b4","#d3e3df","#db8062","#122347","#e2d4af","#284064","#3265aa"][Math.floor(Cn()*8)];i(l,o-20,15,21,h),i(l,c+6,10,12,Cn()<.5?"#b78672":"#eac2a1"),i(l,c,11,7,"#221f29"),Cn()<.23&&(n.fillStyle=h,n.fillRect(l-17,c-8,4,33),n.fillRect(l+12,c-6,4,31))}}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#020b20da"),s.addColorStop(1,"#03112c63"),n.fillStyle=s,n.fillRect(0,0,t,e)}),Cy=Co(Ay),Ry=ya("C O U R T     L E G A C Y","#cbeeff","#132745","italic 900",70);for(let n=0;n<4;n++){let t=_i();t.name="wall"+n,t.rotation.y=n===0?0:n===1?Ye/2:n===2?-Ye/2:Ye;let e=n===0||n===3?-13:-8.6;for(let i=-4;i<=4;i++)Nn(t,1124934,4*i,.47,e,4,.95,.24),Ca(t,Ey[(i+8+n)%4],4*i,.49,e+.13,3.94,.79);Nn(t,hp,0,.75,e-1,38,1.5,.4),Nn(t,cp,0,1.48,e-.78,38,.03,.05);for(let i=-1;i<=1;i++){let s=Ca(t,Cy,i*15,4.42,e-4.48,15,8.9);s.rotation.x=-.86}Nn(t,hp,0,9.3,e-8.1,42,6,.4),Nn(t,cp,0,7.58,e-7.8,39,.08,.08);for(let i=-7;i<=7;i++)Nn(t,4280682,i*2.6,9.5,e-7.78,.14,4,.24),Nn(t,Da,i*2.6,8.8,e-7.6,2.13,.21,.13),i%4===0&&Ca(t,Ry,i*2.6,6.84,e-7.18,9.85,1.04);wp(t)}var Iy=ms(1200,120,(n,t,e)=>{n.fillStyle="#0a173bd0";for(let i=0;i<=1200;i+=12)n.fillRect(i,0,1.2,120);for(let i=0;i<=120;i+=12)n.fillRect(0,i,t,1.3)});Ca(ni,Co(Iy,!0),0,1.93,0,9.95,1);for(let n of[-1,1]){Nn(ni,1132167,n*5.22,1.31,0,.27,2.62,.32),Nn(ni,1200841,5.22*n,.99,0,.35,1.99,.34),Nn(ni,3440636,5.41*n,1,-.116,.032,1.98,.034);for(let t of[.19,1.77])Nn(ni,931990,5.22*n,t,0,.37,.04,.355);Nn(ni,Da,n*4.5,1.96,0,.06,1,.04);for(let t=0;t<9;t++)Nn(ni,t%2?Da:qa(16726056),n*4.53,2.46+t*.1,0,.037,.1,.036)}Nn(ni,Da,0,2.4,0,10.4,.065,.055);Nn(ni,Da,0,1.44,0,10.4,.028,.026);wp(ni);var Ap=Co(ms(128,128,n=>{let t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0e0b25ac"),t.addColorStop(.42,"#0c12385b"),t.addColorStop(1,"#14244700"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),Py=(n,t,e)=>new ta(n,t,e,8);function tn(n,t,e,i,s,r,o,a,l=1){return Fi(n,Py(r,o,a),t,e,i,s,1,1,l)}var ah=new Ks({vertexColors:!0});ah.onBeforeCompile=n=>n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.405+.50*smoothstep(.72,.742,l)+.255*smoothstep(.977,.995,l)+.285*smoothstep(1.24,1.265,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.91)+rim*vec3(.11,.155,.24);
#include <opaque_fragment>`);var Cp=new jn({side:vn,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0062,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){gl_FragColor=vec4(.045,.055,.125,1.);}"});function Du(n){let t=[];for(let i of[...n.children]){if(!i.isMesh||i.material.transparent)continue;i.updateMatrix();let s=i.geometry.clone().applyMatrix4(i.matrix);s.index&&(s=s.toNonIndexed());let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new dn(r,3)),t.push(s),n.remove(i)}if(!t.length)return;let e=Pu(t);Fi(n,e,ah).castShadow=!0,Fi(n,e,Cp)}var Ls=[["\u9ED2\u702C \u8FC5","\u30A8\u30FC\u30B9",186,96,87,68,62,79,81,"\u901F\u3044\u30AF\u30ED\u30B9\u304C\u6B66\u5668\u3002\u5965\u306E\u7A7A\u3044\u305F\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046\u3002"],["\u767D\u7FBD \u6FAA","\u30BB\u30C3\u30BF\u30FC",178,65,79,84,99,65,88,"\u4E71\u308C\u305F\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u3067\u3082\u6253\u3061\u3084\u3059\u3044\u30C8\u30B9\u3092\u4E0A\u3052\u308B\u3002"],["\u706B\u91CE \u525B","\u30D1\u30EF\u30FC\u578B",193,99,90,58,54,90,65,"\u5F37\u6253\u3067\u62BC\u3057\u5207\u308B\u3002\u5B88\u5099\u306E\u5E83\u3044\u4EF2\u9593\u3068\u7D44\u307E\u305B\u3088\u3046\u3002"],["\u7D2B\u85E4 \u5F8B","\u30BB\u30C3\u30BF\u30FC",183,71,89,72,95,84,68,"\u30CD\u30C3\u30C8\u969B\u306E\u653B\u9632\u306B\u5F37\u304F\u3001\u6B21\u306E\u653B\u6483\u3082\u7D44\u307F\u7ACB\u3066\u308B\u3002"],["\u6CE2\u591A\u91CE \u9678","\u4E07\u80FD\u578B",184,87,84,82,78,79,83,"\u653B\u5B88\u3068\u3082\u306B\u5B89\u5B9A\u3002\u3069\u306E\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u3082\u6D3B\u8E8D\u3067\u304D\u308B\u3002"],["\u671D\u6D77 \u7FD4","\u5B88\u5099\u578B",169,64,75,98,86,55,99,"\u5E83\u3044\u5B88\u5099\u7BC4\u56F2\u3067\u77ED\u3044\u30D5\u30A7\u30A4\u30F3\u30C8\u306B\u3082\u8FFD\u3044\u3064\u304F\u3002"],["\u9CF4\u6D77 \u7409\u751F","\u901F\u653B\u578B",180,91,78,76,69,74,97,"\u4E00\u6B69\u76EE\u304C\u901F\u3044\u3002\u30B5\u30A4\u30C9\u3078\u52D5\u3044\u3066\u901F\u653B\u3092\u4ED5\u639B\u3051\u3088\u3046\u3002"],["\u5CA9\u57CE \u5927\u5730","\u30D6\u30ED\u30C3\u30AB\u30FC",199,87,70,64,55,99,66,"\u9AD8\u3044\u58C1\u3067\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002\u76F8\u624B\u306E\u6B63\u9762\u306B\u5165\u308D\u3046\u3002"],["\u91D1\u68EE \u51EA","\u30BB\u30C3\u30BF\u30FC",177,68,93,81,96,60,84,"\u30B5\u30FC\u30D6\u3067\u9685\u3092\u7A81\u304D\u3001\u8FD4\u7403\u3092\u6B63\u78BA\u306A\u30C8\u30B9\u3067\u3064\u306A\u3050\u3002"],["\u9DF9\u91CE \u71CE","\u30B5\u30FC\u30D6\u578B",185,89,99,62,63,79,85,"\u901F\u304F\u3066\u92ED\u3044\u30B5\u30FC\u30D6\u3067\u8A66\u5408\u306E\u4E3B\u5C0E\u6A29\u3092\u63E1\u308B\u3002"],["\u698A \u60A0\u771F","\u4E07\u80FD\u578B",189,82,76,86,78,91,75,"\u30EC\u30B7\u30FC\u30D6\u304B\u3089\u30D6\u30ED\u30C3\u30AF\u307E\u3067\u5BFE\u5FDC\u3059\u308B\u5B88\u5099\u306E\u8EF8\u3002"],["\u4E09\u679D \u6167","\u30BB\u30C3\u30BF\u30FC",181,62,85,91,98,73,75,"\u62FE\u3063\u3066\u3064\u306A\u3050\u5805\u5B9F\u6D3E\u3002\u9577\u3044\u30E9\u30EA\u30FC\u304C\u5F97\u610F\u3002"],["\u6C37\u5BA4 \u900F","\u30B5\u30FC\u30D6\u578B",179,78,98,83,81,68,84,"\u30E9\u30A4\u30F3\u969B\u306E\u30B5\u30FC\u30D6\u304C\u5F97\u610F\u3002\u5B88\u5099\u304B\u3089\u306E\u5207\u308A\u66FF\u3048\u3082\u901F\u3044\u3002"],["\u4E45\u6211 \u30EC\u30AA\u30F3","\u30D6\u30ED\u30C3\u30AB\u30FC",196,94,78,61,59,97,72,"\u9AD8\u3055\u3068\u30D1\u30EF\u30FC\u3092\u751F\u304B\u3057\u3001\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u5F37\u6253\u3078\u3002"],["\u6A58 \u6674","\u4E07\u80FD\u578B",182,85,83,85,84,70,86,"\u4E71\u308C\u305F\u30DC\u30FC\u30EB\u3082\u62FE\u3044\u3001\u30C1\u30E3\u30F3\u30B9\u306B\u5909\u3048\u308B\u3002"],["\u92FC \u84BC\u58EB","\u30D6\u30ED\u30C3\u30AB\u30FC",201,82,82,67,61,99,60,"\u30C1\u30FC\u30E0\u6700\u9577\u8EAB\u3002\u30CD\u30C3\u30C8\u4E2D\u592E\u3067\u76F8\u624B\u306E\u5F37\u6253\u3092\u6B62\u3081\u308B\u3002"],["\u5FA1\u5F71 \u58EE","\u5B88\u5099\u578B",174,68,83,97,89,64,90,"\u5F37\u6253\u3092\u53D7\u3051\u6B62\u3081\u3066\u3001\u6B21\u306E\u4E00\u7403\u3092\u4E01\u5BE7\u306B\u3064\u306A\u3050\u3002"],["\u7DCB\u5C71 \u7114","\u30A8\u30FC\u30B9",188,98,92,66,58,81,80,"\u901F\u3044\u30B5\u30FC\u30D6\u3068\u92ED\u3044\u30B9\u30D1\u30A4\u30AF\u3067\u9023\u7D9A\u5F97\u70B9\u3092\u72D9\u3046\u3002"],["\u98A8\u9593 \u6E4A","\u5B88\u5099\u578B",171,71,71,99,78,59,98,"\u98DB\u3073\u8FBC\u307F\u3067\u969B\u3069\u3044\u7403\u307E\u3067\u62FE\u3046\u3002\u5F8C\u885B\u306E\u5B88\u308A\u306B\u3002"],["\u591C\u51EA \u96F6","\u901F\u653B\u578B",184,92,83,73,72,76,94,"\u79FB\u52D5\u306E\u901F\u3055\u3092\u751F\u304B\u3057\u3066\u30B5\u30A4\u30C9\u304B\u3089\u653B\u3081\u8FBC\u3080\u3002"]].map(([n,t,e,...i],s)=>({id:s,name:n,role:t,cm:e,note:i.pop(),v:i})),zn=[[5,1,0,18,6,9],[17,3,13,16,14,12]],Ly=["\u30B9\u30D1\u30A4\u30AF","\u30B5\u30FC\u30D6","\u30EC\u30B7\u30FC\u30D6","\u30C8\u30B9","\u30D6\u30ED\u30C3\u30AF","\u79FB\u52D5\u901F\u5EA6"],or=["\u5DE6\u7FFC","\u4E2D\u592E","\u53F3\u7FFC","\u5F8C\u5DE6","\u5F8C\u4E2D","\u5F8C\u53F3"],Xn=n=>Ls[zn[n.s===1?0:1][n.n]],Ua=[["\u9AD8\u901F\u30AF\u30ED\u30B9","\u30AF\u30ED\u30B9\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u76F8\u624B\u306E\u53CD\u5FDC\u6642\u9593\u3092\u524A\u308B\u3002"],["\u30CF\u30A4\u30C8\u30B9","\u901A\u5E38\u30C8\u30B9\u304C\u9AD8\u304F\u4E0A\u304C\u308A\u3001\u52A9\u8D70\u306E\u6642\u9593\u304C\u5EF6\u3073\u308B\u3002"],["\u30D6\u30ED\u30C3\u30AF\u7834\u308A","\u82AF\u3067\u6349\u3048\u305F\u5F37\u6253\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u3092\u629C\u3051\u308B\u3002"],["\u901F\u3044\u5E73\u884C","\u901F\u653B\u30C8\u30B9\u306E\u5230\u9054\u304C\u65E9\u304F\u3001\u76F8\u624B\u306E\u58C1\u304C\u9045\u308C\u3084\u3059\u3044\u3002"],["\u30E9\u30A4\u30F3\u72D9\u3044","\u4E21\u30B5\u30A4\u30C9\u3092\u72D9\u3046\u5F37\u6253\u306F\u3001\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u305A\u308C\u3066\u3082\u5916\u306B\u6D41\u308C\u306B\u304F\u3044\u3002"],["\u8FFD\u3044\u8DB3","\u9060\u3044\u30DC\u30FC\u30EB\u3092\u8FFD\u3046\u3068\u304D\u3001\u30EC\u30B7\u30FC\u30D6\u306E\u521D\u901F\u3068\u6700\u9AD8\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u901F\u653B\u4E00\u9583","\u901F\u653B\u30C8\u30B9\u304B\u3089\u5F37\u6253\u3059\u308B\u3068\u3001\u7403\u901F\u304C\u5927\u304D\u304F\u4E0A\u304C\u308B\u3002"],["\u30E9\u30A4\u30F3\u5C01\u9396","\u30B9\u30C8\u30EC\u30FC\u30C8\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u6A2A\u306E\u5B88\u5099\u7BC4\u56F2\u304C\u5E83\u3044\u3002"],["\u30B5\u30A4\u30C9\u7CBE\u5EA6","\u5DE6\u53F3\u3092\u6307\u5B9A\u3057\u305F\u30C8\u30B9\u306F\u3001\u5D29\u308C\u305F\u4F53\u52E2\u3067\u3082\u30CD\u30C3\u30C8\u969B\u306B\u4E0A\u304C\u308B\u3002"],["\u5F3E\u4E38\u30B5\u30FC\u30D6","\u5F37\u3044\u30B5\u30FC\u30D6\u3092\u9EC4\u8272\u3067\u6253\u3064\u3068\u3001\u7403\u901F\u304C\u4E0A\u304C\u308B\u3002"],["\u30EF\u30F3\u30BF\u30C3\u30C1","\u5F37\u6253\u3092\u6307\u5148\u306B\u5F53\u3066\u3066\u3001\u7403\u901F\u3092\u843D\u3068\u3057\u5473\u65B9\u306B\u3064\u306A\u3050\u3002"],["\u7247\u624B\u30C8\u30B9","\u9060\u3044\u30D1\u30B9\u306B\u3082\u624B\u304C\u5C4A\u304D\u3001\u30C8\u30B9\u3092\u3064\u306A\u3052\u3089\u308C\u308B\u3002"],["\u30D5\u30ED\u30FC\u30BF\u30FC","\u5B89\u5168\u30B5\u30FC\u30D6\u304C\u30CD\u30C3\u30C8\u3092\u8D8A\u3048\u3066\u304B\u3089\u6A2A\u306B\u63FA\u308C\u308B\u3002"],["\u30AF\u30ED\u30B9\u5C01\u9396","\u30AF\u30ED\u30B9\u3092\u9078\u3093\u3060\u30D6\u30ED\u30C3\u30AF\u306F\u3001\u659C\u3081\u306E\u5F37\u6253\u3092\u5E83\u304F\u6B62\u3081\u308B\u3002"],["\u30B7\u30E7\u30FC\u30C8\u30D5\u30A7\u30A4\u30F3\u30C8","\u30D5\u30A7\u30A4\u30F3\u30C8\u304C\u30CD\u30C3\u30C8\u306E\u3059\u3050\u88CF\u306B\u843D\u3061\u308B\u3002"],["\u9045\u308C\u8DF3\u3073","\u30D6\u30ED\u30C3\u30AF\u306E\u5165\u529B\u304C\u9045\u308C\u3066\u3082\u9AD8\u3055\u3068\u5E45\u3092\u4FDD\u3066\u308B\u3002"],["\u5F37\u6253\u5438\u53CE","\u30B9\u30D1\u30A4\u30AF\u3092\u62FE\u3046\u3068\u3001\u30BB\u30C3\u30BF\u30FC\u3078\u306E\u8FD4\u7403\u304C\u5B89\u5B9A\u3059\u308B\u3002"],["\u9AD8\u901F\u30B9\u30C8\u30EC\u30FC\u30C8","\u30B9\u30C8\u30EC\u30FC\u30C8\u306E\u5F37\u6253\u304C\u901F\u304F\u306A\u308A\u3001\u5965\u307E\u3067\u4E00\u6C17\u306B\u5C4A\u304F\u3002"],["\u30ED\u30F3\u30B0\u30C0\u30A4\u30D6","\u98DB\u3073\u8FBC\u307F\u30EC\u30B7\u30FC\u30D6\u3067\u3001\u3055\u3089\u306B\u9060\u304F\u306E\u7403\u307E\u3067\u5C4A\u304F\u3002"],["\u6EDE\u7A7A\u6253\u3061","\u9045\u3081\u306B\u30B9\u30D1\u30A4\u30AF\u3092\u6253\u3063\u3066\u3082\u30B3\u30FC\u30B9\u3068\u5A01\u529B\u304C\u843D\u3061\u306B\u304F\u3044\u3002"]],me=(n,t)=>!ut&&n&&Xn(n).id===t;function Mn(n){!ut&&qc(n.s)&&(th=Xn(n).name.split(" ")[0]+"\u3000/\u3000"+Ua[Xn(n).id][0],bo=ge+.87)}function Le(n,t){return ut||!n?0:(Xn(n).v[t]-80)/20}var Ku=[16760205,16764590,15377518,16763298,14259554,16763039,16760202,12351046,16762782,16761748,15972741,16695957,16761493,12417094,16432269,15906439,16762515,16758653,16760982,16759698];function Dy(n){if(n.worn===Xn(n).id)return;n.worn=Xn(n).id;let t=Xn(n),e=1.057+(t.cm-183)*.0033;n.height=e,n.r.scale.set(e*(1.11+.036*Le(n,0)),e,e*1.115);let i=new Zt(Ku[t.id]);for(let[s,r]of n.paint){for(let o of r)s.setXYZ(o,i.r,i.g,i.b);s.needsUpdate=!0}n.col=void 0}function Uy(n,t){let e=[],i=new Zt(t);return n.traverse(s=>{if(s.material!==ah)return;let r=s.geometry.attributes.color,o=[];for(let a=0;a<r.count;a++)Math.abs(r.getX(a)-i.r)+Math.abs(r.getY(a)-i.g)+Math.abs(r.getZ(a)-i.b)<.001&&o.push(a);o.length&&e.push([r,o])}),e}var We=!0,Qe=0,si=0,Qu=1,Za=["\u52A9\u8D70\u88DC\u52A9","\u81EA\u52D5\u52A9\u8D70","\u624B\u52D5\u52A9\u8D70"],Ny=["\u5186\u306E\u65B9\u3078\u52D5\u304F\u3068\u8E0F\u307F\u5207\u308A\u307E\u3067\u88DC\u52A9","\u79FB\u52D5\u3068\u30B8\u30E3\u30F3\u30D7\u306F\u81EA\u52D5\u3002\u6253\u3064\u3053\u3068\u306B\u96C6\u4E2D","\u81EA\u5206\u3067\u5186\u307E\u3067\u8D70\u308B\u3002\u6253\u3066\u308B\u7BC4\u56F2\u306F\u5E83\u3081"],yi=["","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u4E2D\u592E\u5965"],Zc=[],Fy=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),Oy=["/g1.webp","/g2.webp","/g3.webp"],rb=Promise.all(Oy.map(Fy)).then(async n=>{for(let t=0;t<20;t++){t&&t%2===0&&await new Promise(i=>setTimeout(i,0));let e=[];for(let i of n){let r=i.width/5,o=i.height/4,a=ms(144,144,c=>{c.drawImage(i,t%5*r,Math.floor(t/5)*o,r,o,0,0,144,144);let h=c.getImageData(0,0,144,144),f=h.data;for(let p=0;p<f.length;p+=4){let u=f[p+1]-Math.max(f[p],f[p+2]);u>12&&(f[p+3]=Math.max(0,255-(u-12)*4),f[p+1]=Math.max(f[p],f[p+2]))}c.putImageData(h,0,0)});a.minFilter=io;let l=a.clone();l.wrapS=Gr,l.repeat.x=-1,l.offset.x=1,l.needsUpdate=!0,e.push(a,l)}Zc.push(e),sn===t&&We&&qp()}We||Ti()}),Hc=re(),By=re(),fo=re(),up=re();function zy(n){if(Math.abs(n.z)>1.64)return;let t=n.r;up.set(0,.738,-.031).applyQuaternion(n.body.quaternion).multiply(t.scale).applyQuaternion(t.quaternion);let i=.29*n.height+.06-n.s*(up.z+t.position.z);i>0&&(t.position.z+=n.s*i,n.shade.position.z=t.position.z)}function ky(n){if(Zc.length!==20)return;let{r:t,body:e,head:i,portrait:s}=n;i.visible=!1,s.visible=!0;let r=t.rotation.y+e.rotation.y*.39+i.rotation.y*.16;Hc.set(-Math.sin(r),0,-Math.cos(r)),fo.copy(pe.position).sub(By.set(n.x,1,n.z)),fo.y=0,fo.normalize();let o=fo.dot(Hc),a=Hc.x*fo.z-Hc.z*fo.x<0,l=o>.39?0:o>-.33?1:o>-.84?2:3;n.col!==void 0&&Math.abs(o-[.39,-.33,-.84][Math.min(n.col,l)])<.066&&(l=n.col),n.col=l;let c=s.material,h=Xn(n).id;c.map||(c.needsUpdate=!0);let f=l===0?0:l===3?2:1;c.map=Zc[h][f*2+Number(a)];let p=Q((fe.position.y-1.7)/Math.max(2.3,xn(n,fe.position.x,fe.position.z)),-.23,.45),u=e.rotation.x*.42+p+.076;n.run&&(u+=(.17-.27*yt(-.09,.12,n.run.time))*yt(-.45,-.27,n.run.time)*(1-yt(.23,.38,n.run.time))),c.rotation=(a?-1:1)*u*(l===3?.12:l===0?.72:1),s.position.set(0,.738,-.031)}function Vy(n,t,e,i,s){let r=t===4,o=new Zt(i),a=ms(512,512,(u,g,x)=>{u.fillStyle="#"+o.getHexString(),u.fillRect(0,0,g,x);let m=(_,...T)=>{u.beginPath();for(let M=0;M<T.length;M+=2)u.lineTo(T[M],T[M+1]);u.closePath(),u.fillStyle=_,u.fill()},d="#"+new Zt(s).getHexString();for(let _ of[128,384])u.save(),u.translate(_,0),m("#07133e68",-62,65,-26,221,-61,420,-36,483,-8,355,12,229,3,91),m(d,-40,0,-4,110,-13,296,-54,470,-5,398,18,253,21,102,46,0),m(d,22,194,44,99,57,76,26,202,15,320),m("#ffffff8c",-58,11,-45,18,-35,102),m("#16294a80",-64,440,4,375,-16,419,-49,464),u.restore();for(let _ of[0,256,512]){u.save(),u.translate(_,0);for(let T of[1,-1])u.save(),u.scale(T,1),m(d,23,25,97,49,105,66,35,41),m("#08153668",95,91,70,158,50,190,76,172),m("#09154169",95,184,45,256,97,202),m("#05123a80",110,274,50,391,-7,422,74,362),m("#05123a63",99,328,87,393,17,464,100,415),m("#f4faff73",28,430,96,385,87,401),m("#ffffff65",45,116,66,56,73,78),m("#07183859",96,456,-8,491,55,468),u.restore();u.fillStyle=r&&e>0?"#103574":"white",u.textAlign="center",u.font="900 32px Arial",u.fillText(e>0?"AONAGI":"AKATSUKI",0,125,142),u.font="900 184px Arial",u.fillText([11,2,7,3,5,1][t],0,316,125),u.restore()}}),l=[[.17,-.015],[.183,.018],[.17,.042],[.185,.065],[.165,.103],[.16,.165],[.176,.255],[.204,.35],[.218,.432],[.215,.483],[.154,.527],[.087,.556]],c=new ea(l.map(([u,g])=>new kt(u,g)),24),h=c.attributes.position,f=c.attributes.uv;for(let u=0;u<h.count;u++){let g=h.getX(u),x=h.getY(u),m=h.getZ(u);f.setY(u,(x+.015)/.571),m*=.68+.085*Math.sin(22*x+3*g)*Q((.24-x)*7,0,1),h.setXYZ(u,g,x+(x<.1?.016*Math.sin(17*g+8*x):0),m)}c.computeVertexNormals();let p=new Ks({map:a});p.onBeforeCompile=ah.onBeforeCompile,Fi(n,c,p).castShadow=!0,Fi(n,c,Cp)}function Hy(n,t,e,i){let s=_i(),r=_i(s),o=_i(r,0,.694,0),a=[16762259,16367510,16760203,16298370,16762768,16499087][(t+(n<0?2:0))%6],l=[2104099,2170664,10249005,1512995,6305314,2432798][t],c=t===4?n===1?15989503:2700106:n===1?1589936:14229294,h=t===4?2313114:15922943,f=1122622,p=_i(r),u=new $o(new jr({alphaTest:.42,transparent:!1,depthWrite:!0,fog:!1}));u.scale.set(.39,.419,1),u.visible=!1,r.add(u),tn(p,a,0,.591,0,.069,.077,.15),tn(p,h,0,.555,0,.089,.116,.032,.84),Pe(p,f,0,-.035,0,.177,.121,.128),Pe(o,a,0,0,-.01,.111,.138,.111),Pe(o,l,0,.064,.003,.12,.101,.128),Pe(o,l,0,.009,.061,.11,.107,.069);for(let d=0;d<9;d++)Pe(o,l,(Cn()-.5)*.158,.123+Cn()*.035,(Cn()-.5)*.146,.045,.043,.06).rotation.z=Cn()-.5;for(let d=0;d<13;d++){let _=d*2.4+.14*t,T=d%3===0?.138:.102,M=tn(o,d%3===1?l+1052952:l,Math.sin(_)*.082,.1+Cn()*.036,Math.cos(_)*.087,.002,.048,T);M.rotation.z=-Math.sin(_)*.95+.21,M.rotation.x=Math.cos(_)*.95}o.scale.setScalar(1.17),Pe(o,a,0,-.023,-.118,.016,.024,.017);let g=[],x=[];for(let d of[-1,1]){Pe(o,a,d*.108,-.008,0,.02,.036,.024),Pe(o,16777215,d*.043,.001,-.113,.024,.013,.007),Pe(o,1451064,d*.042,0,-.12,.012,.015,.005),Pe(o,l,d*.043,.021,-.119,.025,.006,.007).rotation.z=.21*d;let _=_i(r,d*.196,.46,0),T=_i(_,0,-.305,0);Pe(_,c,0,0,0,.086,.087,.086),tn(_,c,0,-.05,0,.085,.079,.133),tn(_,h,0,-.124,0,.08,.08,.022),tn(_,a,0,-.219,0,.063,.046,.18),Pe(_,a,d*.008,-.199,-.008,.057,.081,.059),tn(_,c,0,-.104,0,.087,.081,.017),Pe(_,a,0,-.302,0,.046,.05,.046),tn(T,t%3===2?f:a,0,-.135,0,.052,.034,.27),tn(T,16251385,0,-.242,0,.039,.038,.04);let M=_i(T,0,-.276,0);Pe(M,a,0,-.049,-.005,.044,.086,.027);for(let R=0;R<4;R++){let S=Pe(M,a,(R-1.5)*.019,-.111,0,.01,.04-Math.abs(R-1.5)*.004,.012);S.rotation.z=(R-1.5)*.105}Pe(M,a,-d*.04,-.06,-.01,.016,.041,.018).rotation.z=-d*.55;let C=_i(s,d*.096,-.016,0),w=_i(C,0,-.436,0);tn(C,f,0,-.09,0,.099,.107,.238,1.17),tn(C,h,0,-.21,0,.108,.108,.016,1.17),tn(C,a,0,-.307,0,.088,.062,.19),Pe(C,f,0,-.427,-.007,.071,.116,.078),tn(w,a,0,-.169,0,.065,.043,.3),tn(w,15134972,0,-.316,0,.055,.045,.17),tn(w,f,0,-.264,0,.055,.055,.02);let E=_i(w,0,-.413,0);Pe(E,16054271,0,.008,-.054,.067,.065,.136),Pe(E,f,0,-.029,-.056,.07,.031,.142),Pe(E,h,0,.014,-.013,.071,.034,.062),Pe(C,a,d*.005,-.286,0,.086,.114,.082),tn(C,f,0,-.112,0,.117,.107,.176,1.19),tn(C,f,0,-.426,0,.073,.07,.146,1.15),tn(C,3029850,0,-.37,0,.074,.074,.014,1.17),Pe(w,a,0,-.147,.012,.058,.095,.064),tn(w,16448250,0,-.305,0,.055,.046,.2),tn(w,c,0,-.23,0,.057,.056,.014),Pe(E,15659767,0,-.028,-.059,.073,.021,.144),Pe(E,f,d*.057,.012,-.055,.015,.017,.076).rotation.x=-.27,Pe(E,c,d*.063,.021,-.01,.01,.015,.044);for(let R of[_,T,M,C,w,E])Du(R);g.push({arm:_,fore:T,hand:M,u:d}),x.push({thigh:C,shin:w,foot:E,u:d})}Du(p),Du(o),Vy(p,t,n,c,h);let m=[1.068,1.08,1.065,1.025,1,1.045][t];return s.scale.set(m*1.115,m,m*1.13),{r:s,body:r,head:o,portrait:u,arms:g,legs:x,paint:Uy(s,a),s:n,n:t,x:e,z:i,hx:e,hz:i,tx:e,tz:i,height:m,shade:Ya(Yn,Ap,e,.014,i,1.48,.92),step:Cn()*6,spd:0,anim:"",age:5,yaw:0,jump:0}}ku=415;var kn=[];for(let n of[1,-1])for(let t=0;t<6;t++)kn.push(Hy(n,t,[-3.03,-.26,2.98,-2.79,.04,2.79][t]*n,[2.64,1.56,2.15,5.48,7.06,5.97][t]*n));var cs,go=!0,Vu;function ju(){if(go)try{if(!cs){cs=new AudioContext,Vu=cs.createBuffer(1,cs.sampleRate,cs.sampleRate);let n=Vu.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}cs.state==="suspended"&&cs.resume()}catch{}}addEventListener("pointerdown",ju,{capture:!0});addEventListener("keydown",ju,{capture:!0});function Os(n){if(!cs||!go||ut)return;let t=cs,e=t.currentTime;function i(a,l,c,h=1,f=0,p=1){let u=t.createBufferSource(),g=t.createBiquadFilter(),x=t.createGain(),m=e+f;u.buffer=Vu,u.loop=!0,g.type="bandpass",g.Q.value=p,g.frequency.setValueAtTime(a,m),g.frequency.exponentialRampToValueAtTime(a*h,m+l),x.gain.setValueAtTime(1e-4,m),x.gain.exponentialRampToValueAtTime(c,m+Math.min(.03,l*.05)),x.gain.exponentialRampToValueAtTime(1e-4,m+l),u.connect(g).connect(x).connect(t.destination),u.start(m),u.stop(m+l)}if(n==="point"){i(990,.92,.24,1.08),i(2140,.29,.19,1.06,.05,65);return}if(n==="floor"){i(390,.21,.34,.38,0,2),i(1600,.075,.3,.3);return}if(n==="shoe"){i(1310,.128,.084,1.75,0,27);return}let s=n==="smash"?1:n==="block"?.81:.44;i(2100,.096,.37*s,.18),i(380,.28,.39*s,.5,.008,3),i(1800,.25,.09*s,.4,.066);let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(184,e),r.frequency.exponentialRampToValueAtTime(62,e+.14),o.gain.setValueAtTime(s*.39,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(o).connect(t.destination),r.start(e),r.stop(e+.19)}var Je=null,Gy=[],Wi=0,Rn=1,Ra=!0,ar=L("effects"),tf=ar.getContext("2d");function ls(n,t){Os(n);let e=n==="smash"||n==="block";Je={pos:fe.position.clone(),c:t>0?"#47edff":"#ff7948",t:ge,big:e},e&&!ut&&(Wi=.037)}function Li(n){let t=n.clone().project(pe);return[(1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5]}function Wy(){let n=tf,t=innerWidth,e=innerHeight,i=Math.min(t/1100,e/600);n.clearRect(0,0,t,e),(D==="serve"||D==="point"||!K)&&(Gy.length=0);let[s,r]=Li(fe.position);if(K&&D!=="point"){let h=[s,r];n.lineCap="round";let f=K,p=re();for(let u=1;u<=13;u++){let g=(f.t-u*.009)/f.d;if(g<0)break;p.lerpVectors(f.from,f.to,g),p.y+=4.905*f.d*f.d*g*(1-g)*f.gravity;let x=Li(p);n.globalAlpha=.48*(1-u/14),n.strokeStyle=D==="dig"?mt<0?"#66faff":"#ffb241":"#fffbea",n.lineWidth=Math.max(1,i*(14-u)),n.beginPath(),n.moveTo(...h),n.lineTo(...x),n.stroke(),h=x}n.globalAlpha=1}if(Mv(),ut&&on===3&&Nv(n),!ut&&!Te&&D==="hit"&&W.jump>.15){let[h,f]=Li(re(W.x,W.jump+1.48,W.z)),p=W.s*i;n.save(),n.globalAlpha=Math.min(.78,W.jump),n.strokeStyle=W.s===1?"#7effff":"#ffa56b",n.shadowColor=n.strokeStyle,n.shadowBlur=8;for(let u=0;u<4;u++)n.lineWidth=i*(1.3+u*.55),n.beginPath(),n.moveTo(h-20*p,f+u*8*i),n.quadraticCurveTo(h-(39+u*6)*p,f+(u*13+6)*i,h-(57+u*8)*p,f+(u*13+49)*i),n.stroke();n.restore()}if(!Je||ut)return;if(Je.ground){let h=(ge-Je.t)/.36;if(h>=1)return;let[f,p]=Li(Je.pos);n.save(),n.globalAlpha=(1-h)**2,n.lineWidth=3.5*i,n.strokeStyle="#ffe878",n.beginPath(),n.ellipse(f,p,(12+h*84)*i,(6+h*36)*i,0,0,2*Ye),n.stroke(),n.restore();return}let o=(ge-Je.t)/(Je.big?.29:.18);if(o>=1)return;let[a,l]=Li(Je.pos);n.save(),n.translate(a,l),n.globalAlpha=(1-o)**1.5,n.strokeStyle=Je.clean?"#fff5ab":Je.c,n.lineWidth=(1-o)*i*6,n.beginPath(),n.arc(0,0,(.3+o)*i*(Je.big?68:32),0,2*Ye),n.stroke();let c=Je.big?16:10;for(let h=0;h<c;h++){n.rotate(2*Ye/c);let f=(Je.big?44:15)*i*(.54+Math.sin(h*21)**2)*(.5+o);n.fillStyle=h%3?Je.c:"#fff",n.beginPath(),n.moveTo(f,-2*i),n.lineTo(f*(1.6+Math.cos(h*7)*.59),0),n.lineTo(f,2*i),n.fill()}if(Je.big&&!ut){n.globalAlpha=.35*(1-o);for(let h=0;h<46;h++){n.rotate(2*Ye/46);let f=(.4+.15*Math.cos(h*43)+o*.13)*t;n.fillStyle="#fff",n.beginPath(),n.moveTo(f,0),n.lineTo(t*1.3,-6),n.lineTo(t*1.3,6),n.fill()}}n.restore()}function yt(n,t,e){let i=Q((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Di(n,t){let e=0;if(n<=t[0][0])return t[0].slice(1);for(;e+1<t.length&&n>t[e+1][0];)e++;if(e+1===t.length)return t[e].slice(1);let i=t[e],s=t[e+1],r=s[0]-i[0],o=(n-i[0])/r,a=o*o,l=a*o;function c(f,p){if(f===0||f===t.length-1)return 0;let u=t[f-1],g=t[f],x=t[f+1],m=(g[p]-u[p])/(g[0]-u[0]),d=(x[p]-g[p])/(x[0]-g[0]);return m*d<=0?0:2*m*d/(m+d)}let h=[];for(let f=1;f<i.length;f++)h.push((2*l-3*a+1)*i[f]+(l-2*a+o)*r*c(e,f)+(-2*l+3*a)*s[f]+(l-a)*r*c(e+1,f));return h}function Xy(n){let t=K.to.x-n.s*.207,e=K.to.z*n.s+.488,i=Q(n.z*n.s-e,1.28,2.4);n.contact=null,n.run={time:-Mt,fromX:n.x,fromZ:n.z,lane:t,depth:e,duration:Mt,automatic:!hi(n)||Qe===1,contact:K.to.clone(),gap:i,velocity:.91,yaw:n.yaw,inX:n.vx,inZ:n.vz},n.run.automatic&&Rp(n,n.run),n.tip=!ne(n.s)&&xr}function Rp(n,t){let e=Math.max(.02,t.duration-.4),i=(t.depth+.364)*n.s-n.z,s=t.lane-n.x,r=Math.min(1,e*5.65/Math.max(.001,Math.hypot(s,i)));t.lane=n.x+s*r,t.depth=(n.z+i*r)*n.s-.364,t.inX=Q(n.vx,-4.8,4.8),t.inZ=Q(n.vz,-5.6,5.6)}function qy(n,t){let e=n.run,i=e.time+=t,s=n.s,r=e.automatic;if(i>.74)return n.run=null,n.vx=n.vz=0,!1;if(r||yv(n,e,i),!e.automatic)return xv(n,e,i,t);let o=n.x,a=n.z;if(e.automatic){let l=e.duration,c=e.lane,h=e.depth,f=e.velocity;if(i<-.4){let u=Math.max(.02,l-.4),g=Q((i+l)/u,0,1),x=g*(1-g)*(1-g)*u,m=g*g*(g-1)*u,d=g*g*(3-2*g),_=.09*Math.sin(Ye*g)**2;n.x=Tt(e.fromX,c,d)+x*e.inX+_*s,n.z=Tt(e.fromZ,s*(h+.364),d)+x*e.inZ-m*f*s}else n.x=c,n.z=s*(h-(i<.374?i*f:.374*f+.102*yt(.374,.573,i))+.148*yt(.562,.741,i));n.vx=(n.x-o)/t,n.vz=(n.z-a)/t;let p=Math.hypot(n.vx,n.vz);n.spd=Tt(n.spd,Q(p/6.9,0,1),t*18),n.step+=t*Math.min(25,p*3.88),n.yaw=Tt(e.yaw,0,yt(-e.duration,-.52,i))+.17*Math.sin(Ye*Q((i+.92)/.6,0,1))}return n.age=i,n.anim="hit",n.jump=Math.max(0,4.905*(i+.4)*(.422-i))*(1+.066*Le(n,0)),i>=.422&&i-t<.422&&Os("shoe"),e.automatic}function Yy(n,t,e,i){let s=n.run;for(let{thigh:r,shin:o,foot:a,u:l}of n.legs){let c=l>0,h=s.gap,f=n.s*n.z-s.depth,p=c?Di(t,[[-1.03,h+.08,0],[-.887,h+.065,0],[-.727,(h+.49)*.5+.104,.206],[-.573,.49,0],[-.47,.49,0],[-.405,.49,.073]]):Di(t,[[-1.03,h-.12,0],[-.86,h-.34,.07],[-.807,h-.46,0],[-.699,h-.46,0],[-.596,(h-.227)*.5,.212],[-.484,.233,0],[-.426,.233,0],[-.4,.24,.063]]),u=(p[0]-f)/n.height,g=.063-e+.016+p[1]/n.height,x=Di(t,c?[[-.4,-.783,.09,-.24],[-.28,-.732,.321,-.71],[-.115,-.553,.526,-1.06],[.036,-.573,.488,-1.02],[.227,-.714,.225,-.75],[.405,-.8,-.042,-.18],[.514,-.66,-.086,.01]]:[[-.4,-.789,-.1,-.22],[-.23,-.776,.074,-.63],[-.046,-.731,.075,-.8],[.106,-.762,-.054,-.61],[.3,-.798,-.18,-.32],[.421,-.775,-.258,-.09],[.52,-.61,-.189,.01]]),m=yt(-.444,-.369,t),d=yt(c?.379:.366,c?.442:.423,t);t>.25&&(u=((c?-.293:-.566)-f)/n.height,g=.063-e+.016+(c?.038:0)*(1-d));let _=m*(1-d),T=Q(Tt(u,x[1],_),-.54,.61),M=Tt(g,x[0],_),C=l*(.127+.052*yt(.16,.45,t)),w=re(C,M,T),E=Q(w.length(),.08,.8489);w.normalize();let R=re(.26*l,0,-1);R.addScaledVector(w,-R.dot(w)).normalize();let S=(E*E+.436**2-.413**2)/(2*E),v=w.clone().multiplyScalar(S).addScaledVector(R,Math.sqrt(Math.max(0,.436**2-S*S))),I=re(0,-1,0),N=new qe().setFromUnitVectors(I,v.clone().normalize()),V=new qe().setFromUnitVectors(I,w.multiplyScalar(E).sub(v).normalize()),H=new qe().setFromEuler(new Dn(x[2]*_-l*.005,-l*.135,0));r.quaternion.slerp(N,i),o.quaternion.slerp(N.clone().invert().multiply(V),i),a.quaternion.slerp(V.invert().multiply(H),i)}}var Zy=[[-1.08,.72,-.33,-.06,0],[-.86,.733,-.49,-.15,.034],[-.754,.702,-.51,.164,.014],[-.617,.652,-.64,.088,0],[-.512,.603,-.752,-.088,-.034],[-.455,.705,-.543,-.174,-.06],[-.4,.865,-.185,-.291,-.075],[-.271,.9,.055,-.582,-.084],[-.158,.889,.232,-.833,-.085],[-.081,.896,.124,-.548,-.035],[0,.912,-.088,.095,.081],[.104,.887,-.399,.737,.134],[.209,.872,-.544,.841,.065],[.333,.86,-.385,.552,.019],[.419,.804,-.29,.337,0],[.466,.671,-.508,.222,-.057],[.512,.578,-.643,.165,-.085],[.583,.622,-.536,.132,-.039],[.68,.726,-.354,.104,.014],[.737,.737,-.326,.096,0]],Jy=[[-1.02,.108,-.45,.179,0],[-.833,.09,-.437,-.289,0],[-.716,.19,-.442,.161,-.09],[-.58,.156,-.301,.474,-.11],[-.504,.185,-.275,.503,-.125],[-.449,.135,-.524,.131,.02],[-.398,.084,-.418,-.36,.094],[-.301,.17,.14,-.427,.18],[-.238,.215,.322,-.165,.22],[-.158,.183,.345,.146,.17],[-.098,.133,.35,.26,.16],[-.054,.05,.531,.119,.096],[0,.012,.522,-.249,-.24],[.049,-.113,.133,-.55,-.54],[.123,-.341,-.258,-.34,-.56],[.214,-.352,-.411,-.091,-.19],[.31,-.139,-.494,.068,.016],[.42,.102,-.447,-.19,.048],[.541,.183,-.329,-.332,.1],[.731,.092,-.489,-.183,0]],$y=[[-1.02,-.142,-.44,-.19,0],[-.819,-.145,-.437,.21,0],[-.688,-.158,-.425,.258,.02],[-.53,-.21,-.271,.483,0],[-.435,-.172,-.52,-.071,.07],[-.354,-.111,-.168,-.52,.05],[-.245,-.091,.362,-.404,.014],[-.154,-.07,.436,-.365,.04],[-.091,-.113,.19,-.473,.056],[0,-.186,-.367,-.305,-.03],[.135,-.236,-.384,-.122,-.16],[.29,-.209,-.46,.17,-.181],[.441,-.169,-.432,-.225,.045],[.53,-.164,-.33,-.36,.072],[.73,-.108,-.433,-.21,0]];function Ky(n,t,e){let i=n.body,s=i.quaternion.clone().invert();for(let{arm:r,fore:o,hand:a,u:l}of n.arms){let c=l>0,[h,f,p,u]=Di(t,c?Jy:$y),g=re(h,f,p);if(c){let S=yt(-.066,-.008,t)*(1-yt(.002,n.tip?.143:.059,t)),v=n.run.contact.clone().sub(n.r.position);if(v.applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale).sub(r.position.clone().applyQuaternion(i.quaternion)),v.y-=.185,v.z+=.088,g.lerp(v,S),n.tip){let I=yt(-.044,.052,t)*(1-yt(.079,.31,t));g.lerp(re(.013,.41,-.354),I*.88),u=Tt(u,-.08,I)}}let x=Q(g.length(),.072,.5808),m=g.normalize(),d=c?yt(-.362,-.16,t)*(1-yt(-.013,.112,t)):0,_=re(l*.5,-.28,1).lerp(re(.83,-.24,.78),d);_.addScaledVector(m,-m.dot(_)).normalize();let T=(.305**2-.276**2+x*x)/(2*x),M=m.clone().multiplyScalar(T).addScaledVector(_,Math.sqrt(Math.max(0,.305**2-T*T))),C=m.multiplyScalar(x).sub(M).normalize(),w=re(0,-1,0),E=new qe().setFromUnitVectors(w,M.normalize().applyQuaternion(s)),R=new qe().setFromUnitVectors(w,C.applyQuaternion(s));r.quaternion.slerp(E,e),o.quaternion.slerp(E.invert().multiply(R),e),a.rotation.set(u*e,0,0)}}function lh(n,t,e,i){n.contact={kind:t,at:ge+e,spot:i.clone(),push:0,wide:!1,started:ge,delay:0,side:Q((i.x-n.x)*n.s/1.3,-1,1)}}function Qy(n){let t=n.contact;if(!t||n.run)return null;let e=ge-t.at,i=t.kind==="dig",s=t.kind==="set",r=t.kind==="block",o=(r&&ne(n.s)?Math.max(1-yt(-.401,-.23,e),t.active?yt(t.command,t.command+.127,ge):0):1)*yt(i?-.405:s?-.545:-.67,i?-.18:s?-.205:-.41,e)*(1-yt(r?.49:i?.27:.24,r?.758:i?.62:.53,e));if(r&&!t.active&&ne(n.s)&&e>-.23||!o)return null;let a=n.dive*yt(-.21,-.013,e)*(1-yt(.13,.46,e)),l=Q(t.side,-1,1),c=i?Di(e,[[-.405,.716,-.45,.32],[-.24,.597,-.607,.385],[-.108,.496,-.85,.415],[-.035,.487,-.79,.419],[.022,.515,-.713,.414],[.126,.609,-.553,.368],[.267,.711,-.369,.3],[.44,.678,-.399,.27]]):s?Di(e,[[-.52,.698,-.247,.288],[-.307,.612,-.09,.248],[-.167,.644,.072,.212],[-.053,.759,.035,.187],[0,.832,-.027,.167],[.08,.865,-.082,.162],[.198,.789,-.125,.194],[.285,.669,-.216,.242],[.47,.719,-.256,.247]]):Di(e,[[-.68,.725,-.164,.243],[-.535,.647,-.269,.242],[-.456,.565,-.409,.219],[-.354,.876,-.031,.151],[-.202,.9,.046,.12],[-.028,.913,-.176,.097],[.117,.9,-.21,.11],[.252,.883,-.068,.14],[.37,.824,-.125,.174],[.476,.572,-.556,.268],[.624,.725,-.243,.215],[.75,.71,-.21,.224]]),[h,f,p]=c,u=0,g=0;return i&&(h-=a*.108,f-=a*.265,g=-l*.16-a*l*.155,u=-l*.245+t.push*.135*yt(.01,.23,e),p+=.064*a),s&&(u=-t.push*.409*yt(-.087,.16,e),g=-t.push*.116*yt(-.02,.105,e)),r&&(g=-.078*l,u=-.082*l),{c:t,t:e,weight:o,height:h,tilt:f,stance:p,turn:u,lean:g,low:a}}function Uu(n,t,e,i,s,r,o){let{arm:a,fore:l,hand:c,u:h}=n,f=t.body.quaternion.clone().invert(),p=a.position.clone().applyQuaternion(t.body.quaternion),u=e.sub(p),g=Q(u.length(),.054,.58098);u.normalize(),i.addScaledVector(u,-i.dot(u)).normalize();let x=(.305*.305-.276*.276+g*g)/(2*g),m=u.clone().multiplyScalar(x).addScaledVector(i,Math.sqrt(Math.max(0,.305*.305-x*x))),d=u.multiplyScalar(g).sub(m),_=re(0,-1,0),T=new qe().setFromUnitVectors(_,m.normalize().applyQuaternion(f)),M=new qe().setFromUnitVectors(_,d.normalize().applyQuaternion(f)),C=new qe().setFromUnitVectors(_,s.normalize().applyQuaternion(f)),w=a.quaternion.clone(),E=w.clone().multiply(l.quaternion);function R(N,V){let H=_.clone().applyQuaternion(N),Z=_.clone().applyQuaternion(V),X=new qe().setFromUnitVectors(H,Z);return new qe().slerp(X,r).multiply(N)}let S=R(w,T),v=R(E,M),I=R(E.clone().multiply(c.quaternion),C);a.quaternion.copy(S),l.quaternion.copy(S).invert().multiply(v),c.quaternion.copy(v).invert().multiply(I),c.scale.set(1+r*o,.99,1)}function jy(n,t){let{t:e,c:i,weight:s,low:r}=t,o=i.spot.clone().sub(n.r.position).applyQuaternion(n.r.quaternion.clone().invert()).divide(n.r.scale);for(let a of n.arms){let l=a.u;if(i.kind==="dig"){let[c,h,f]=Di(e,[[-.39,.284,.081,-.457],[-.251,.176,.029,-.63],[-.115,.049,.013,-.815],[.015,.042,.061,-.855],[.147,.052,.249,-.763],[.31,.139,.135,-.572],[.508,.251,.013,-.382]]),p=Q(o.x,-.29,.29),u=re(l*c+p*.53+r*i.side*.11,h,-.02+f-.13*r),g=re(l*.038+p,o.y-.19,Q(o.z-.174,-1.06,-.63));u.lerp(g,yt(-.145,-.021,e)*(1-yt(.015,.161,e)));let x=re(-l*.055,.036+h*.5,-.234);Uu(a,n,u,re(l*.375,-1,.047),x,s,0)}else if(i.kind==="set"){let[c,h,f]=Di(e,[[-.505,.252,.28,-.289],[-.303,.193,.545,-.317],[-.153,.148,.757,-.244],[-.07,.129,.79,-.21],[-.026,.127,.753,-.207],[.082,.123,.982,-.22],[.167,.171,.947,-.291],[.27,.246,.685,-.224],[.44,.278,.344,-.255]]),p=yt(-.027,.155,e)*(1-yt(.217,.425,e)),u=re(l*c+p*i.push*.289,h,f),g=re(l*.12+Q(o.x,-.123,.123),Q(o.y-.223,.708,.946),Q(o.z+.016,-.34,-.126));u.lerp(g,yt(-.105,-.031,e)*(1-yt(-.008,.085,e))),Uu(a,n,u,re(l*.72,-.92,.37),re(-l*.056+p*i.push*.134,.12,-.035-.051*p),s,.29)}else{let[c,h,f]=Di(e,[[-.69,.24,.417,-.333],[-.49,.198,.343,-.408],[-.408,.2,.539,-.406],[-.29,.205,.879,-.28],[-.184,.221,1.021,-.196],[-.082,.225,1.015,-.256],[.022,.238,.972,-.375],[.118,.236,.961,-.351],[.226,.214,.96,-.264],[.363,.218,.721,-.303],[.49,.233,.278,-.417],[.68,.308,.173,-.32]]),p=yt(-.2,-.012,e)*(1-yt(.13,.3,e)),u=Q(o.x,-.216,.216)*p,g=re(l*(c+(i.wide?.098:-.084)*p)+u,h-.066*p,f-.13*p);Uu(a,n,g,re(l,.087,-.48),re(l*.011,.149,-.028-.135*p),s,.53)}}}function tv(n){let t=n.contact;if(!t)return;let e=ge-t.at;if(e>.78){n.contact=null;return}if(t.kind==="block"){let i=t.active||!ne(n.s),s=e-t.delay,r=i?Math.max(0,4.905*(s+.385)*(.415-s)):0,o=t.active?yt(t.command,t.command+(me(n,15)?.145:.215),ge):1;n.jump=r*(t.active?1.07:1.02)*o*(1+.072*Le(n,4))}else t.kind==="set"&&(n.jump=Math.max(0,4.905*(e+.069)*(.224-e)))}function cr(n,t,e,i){n.role=t,n.tx=Q(e,-4.26,4.26),n.tz=n.s*Q(i,.42,8.87)}function He(n,t,e,i){cr(n,t,e*n.s,i)}function ev(n,t,e,i,s){if(Ni())return fv(n,t,e,i);let r=i*n,o=Math.sign(r||1),a=gn(n).filter(c=>c!==t&&c!==e&&c.n<3);He(e,"cover",r-o*1.64,2.61);for(let c of a)He(c,"cover",r-o*(Math.abs(r)>1.6?3.36:2.76),3.33);let l=gn(n).filter(c=>c.n>=3).sort((c,h)=>Math.abs(c.hx-i)-Math.abs(h.hx-i));He(l[0],"short",r*.9+o*.5,s?4.05:3.64),He(l[1],"deep",r*.36,5.53),He(l[2],"deep",-o*2.42,6.72)}function Ip(n,t){let e=[1,2,0].map(i=>cn(n,i));return e.find(i=>i!==t&&!i.run&&i.jump<.04&&!(i.contact?.kind==="block"&&ge-i.contact.at<.455))||e.find(i=>i!==t&&!i.run)||e.find(i=>i!==t)}function Pp(n,t,e,i,s){let r=e*n,o=Math.abs(i),a=Ip(n,t),l=gn(n).filter(c=>c!==t&&c!==a&&!c.run).sort((c,h)=>xn(c,e,i)-xn(h,e,i))[0];for(let c of gn(n)){if(c===t){c.role=s==="cover"?"pickup":"pass";continue}let h=c.hx*n;c===a?He(c,"setter",r*.12+.48,1.48+Q((o-5)*.1,0,.5)):za()&&c.n===3?He(c,"deep",r*.24,7.3):c===l?He(c,"backup",r+(h>r?1.33:-1.33),Q(o+1.72,2.28,8.63)):c.n<3?He(c,"approach",h*1.15,3.77):He(c,"balance",h*.855+r*.147,Q(5.33+.22*o,4,7.58))}if(Ni())return Dp(-n,-r);for(let c of gn(-n)){let h=c.hx*c.s;c.n<3?He(c,"read",h*.827-.16*r,1.23+.19*Math.abs(h)):He(c,"base",h-.105*r,c.n===4?6.86:5.39)}}function nv(n,t,e,i,s){let r=i*n;for(let o of gn(n)){if(o===e){o.role="setter";continue}let a=o.hx*n;o.n<3?He(o,"approach",a*1.14+(a===0?.12:0),Math.max(3.83,Math.abs(s)+1.39)):o===t?He(o,"balance",a*.77+r*.23,5.44):He(o,"deep",a*.87+r*.17,o.n===4?6.27:5.96)}if(Ni())return Dp(-n,-r);for(let o of gn(-n)){let a=o.hx*o.s;o.n<3?He(o,"read",a*.81-r*.15,.94+.08*Math.abs(a)):He(o,"base",a-r*.117,o.n===4?6.83:5.49)}}function iv(n,t,e){let i=t,s=e;if(!n.run&&n!==W&&n!==Jt&&n!==ve){let r=K?yt(.16,.86,K.t/K.d):0;D==="hit"?n.role==="short"||n.role==="cover"?(i+=Q(K.to.x-n.tx,-1.42,1.42)*.19*r,s-=n.s*.195*r):n.role==="deep"?s-=n.s*r*.41:n.s!==mt&&(i+=Q(Ve-n.tx,-2.17,2.17)*.152*r,s-=n.s*.26*r):(D==="dig"||D==="set")&&(n.role==="read"&&(i+=Q(fe.position.x-n.tx,-2,2)*.16*r),(n.role==="balance"||n.role==="base")&&(i+=Q(fe.position.x-n.tx,-2,2)*.13),n.role==="backup"&&(s-=.34*n.s*r))}return[i,s]}function sv(n,t,e,i,s,r,o){let a=s/Math.max(.06,r),l=Q((t-o.x)/Math.max(.13,r),-1,1),c=Math.sign(t||n),h=a<.24&&i<.78||a<.2&&fs>=3&&i<.93||ne(-n)&&_e?.q>.86&&a<.47,f=Q(t-c*(.76+.06*Math.min(4,fs))+l*.91,-4.14,4.14),p=(h?.96:2.15+.81*a+.31*Math.abs(Math.sin(fs*1.8)))*n,u=h?.234:.475+.118*a+.086*i;qi[-n].soft=0,D="rebound",Sn(t,2.94,0,.128),mt=n,K.blockReturn={s:n,x:f,z:p,dt:u,steep:h,blocker:o,hitter:W},o.contact&&o.contact.spot.set(t,2.94,0)}function rv(n){let{s:t,x:e,z:i,dt:s,steep:r,hitter:o}=n;if(Me&&!ut){D="drop",Sn(e,.14,i,.33);return}let a=gn(t).filter(p=>p!==o&&!p.run&&p.jump<.08).map(p=>{let u=p.role==="cover"||p.role==="short",g=u?.042:.133,x=xn(p,e,i+t*.76),m=(s-g-.076)*5.4+.58-x;return{p,travel:x,slack:m,latency:g}}).sort((p,u)=>u.slack-p.slack);if(!a.length||a[0].slack<-.15||r&&a[0].travel>.62){D="drop",Sn(e,.14,i,s+.095);return}let{p:l,slack:c,travel:h,latency:f}=a[0];uh(),mt=t,W=l,Fn=t===1?l:cn(1,1),Jt=ve=_e=null,D="dig",l.dive=Q(.92-c*.62,.18,1),l.delay=f,l.tx=e,l.tz=i+t*(.84+.102*l.dive),So=.75,Pp(t,l,e,i,"cover"),Sn(e,.84,i,s),K.kind="cover",K.pressure=-c,K.attacker=o,lh(l,"dig",s,K.to),hn("\u30AB\u30D0\u30FC\uFF01",s*.78)}function ov(n,t,e,i,s){let r=n.r.rotation.y,o=Math.cos(r),a=Math.sin(r),l=n.spd,c=Q(l*1.6,0,1),h=n.r,f=(o*n.vx-a*n.vz)/Math.max(1,n.spd*6.9),p=(a*n.vx+o*n.vz)/Math.max(1,n.spd*6.9);for(let{u,thigh:g,shin:x,foot:m}of n.legs){let d=n.step+(u>0?Ye:0),_=(d/(Ye*2)%1+1)%1,T=.41,M=Q((_-T)/(1-T),0,1),C=Math.sin(M*Ye)*c*.195,w=c*(_<T?.5-_/T:M*M*(3-2*M)-.5)*.68,E=u*(s*(1-c*.64))+w*f,R=u*(.136+.05*Math.sin(n.n*8))*(1-c)+w*p,S=.064-t+.016+C,v=Q(e*2.3,0,1),I=n.contact?.kind==="block",N=n.contact?.kind==="dig";E+=u*.065*n.brake,R-=u*.039*n.brake,N&&(R+=u*Q(ge-n.contact.at+.32,0,.32)*.29),E=Tt(E,u*.11,v),S=Tt(S,I?-.807:-.637+u*.052,v),R=Tt(R,I?.085:.29+.17*u,v);let V=Math.hypot(E,S,R),H=Q(V,.05,.848),Z=E/V,X=S/V,rt=R/V,k=Math.sin(.37*u),it=-.94,tt=k*Z+it*rt,ft=k-tt*Z,Nt=-tt*X,oe=it-tt*rt,Vt=(H*H+.436**2-.413**2)/(2*H),Wt=Math.sqrt(Math.max(0,.436**2-Vt*Vt))/Math.hypot(ft,Nt,oe),Y=re(Vt*Z+Wt*ft,Vt*X+Wt*Nt,Vt*rt+Wt*oe),et=re(0,-1,0),vt=new qe().setFromUnitVectors(et,re(Z*H,X*H,rt*H).sub(Y).normalize());g.quaternion.setFromUnitVectors(et,Y.normalize()),x.quaternion.copy(g.quaternion).invert().multiply(vt),m.quaternion.copy(vt).invert().multiply(new qe().setFromEuler(new Dn(-C*2.1-.81*v,-u*.165,0)))}}function av(n){let{s:t,r:e,arms:i,body:s,head:r,height:o,age:a,anim:l}=n,c=Q(n.spd,0,1),h=n.jump,f=tt=>{let ft=Q(tt,0,1);return ft*ft*(3-2*ft)},p=(tt,ft)=>f(1-Math.abs(a)/(a<0?tt:ft)),u=l==="dig"?p(.29,.42):0,g=l==="set"?p(.35,.34):0,x=l==="hit"?p(.4,.41):0,m=l==="block"?f((a+.368)/.246)*(1-f((a-.115)/.34)):0,d=l==="hold"?1:0;n.contact&&(u=0,g=0,m=0);let _=l==="hit"||l==="block"&&!n.contact?f(1-Math.abs(Math.abs(a)-.41)/.18):0,T=u*n.dive,M=n.alert??0,C=D==="point"?f((1.85-ai)*3):0,w=Q(.32+.205*n.brake+n.readiness*.176+M*.15+.07*Math.sin(n.n*3.75)+.35*T+_*.44+.12*c+.35*u+.044*Math.sin(ge*3+n.n*2)-h*.69-.35*d-.2*g-C*.33,0,1),E=.29+.71*w,R=.155+.318*w,S=f((a+.15)/.31);s.rotation.x=-.135-.26*T-w*.72-.32*u+.167*g+.16*m+.14*d+(.46-S*(n.tip?.39:.78))*x+.07*c*Math.sin(n.step*2),s.rotation.y=x*Tt(-.83,.74,S)+.2*Math.sin(n.step)*c+n.s*.115*(1-x),s.rotation.z=Q(-n.vx*.027*t+n.sway,-.285,.285)+x*.1,r.rotation.x=-s.rotation.x*.73+.08+Q((fe.position.y-1.5)*.13,-.1,.31),r.rotation.y=-s.rotation.y*.62+Q(n.turnSpeed*.046,-.27,.27),e.rotation.y=(t===1?0:Ye)+n.yaw;let v=.083+.84*Math.cos(E)*Math.cos(R)-.032*c*Math.cos(2*n.step)-.1*c;v=Tt(v,.908,f(h*1.9));let I=n.run?.time??9,N=n.run?yt(-n.run.duration,-.73,I)*(1-yt(.561,.734,I)):0;if(N){let[tt,ft,Nt,oe]=Di(I,Zy);if(n.tip){let Vt=yt(-.04,.078,I)*(1-yt(.093,.344,I));ft+=.18*Vt,Nt-=.33*Vt}v=Tt(v,tt,N),s.rotation.set(Tt(s.rotation.x,ft,N),Tt(s.rotation.y,Nt,N),Tt(s.rotation.z,oe,N),"ZXY"),r.rotation.x=-s.rotation.x*.83+.11}for(let tt of n.arms)tt.hand.scale.setScalar(1);let V=Qy(n);if(V){let{weight:tt,height:ft,tilt:Nt,turn:oe,lean:Vt,stance:Wt}=V;v=Tt(v,ft,tt),R=Tt(R,Wt,tt),s.rotation.set(Tt(s.rotation.x,Nt,tt),Tt(s.rotation.y,oe,tt),Tt(s.rotation.z,Vt,tt),"ZXY"),r.rotation.x=Tt(r.rotation.x,-s.rotation.x*.84+Q((fe.position.y-1.28)*.18,-.15,.29),tt),r.rotation.y=Tt(r.rotation.y,-s.rotation.y*.44,tt)}let H=n.s===rn,Z=(n.n+Ce[0]+2*Ce[1])%3,X=1.85-ai-.065*((n.n+1)%4),k=C*(1-N)*(1-(V?.weight||0))*(1-yt(0,.16,h))*yt(.09,.37,X)*(1-yt(1.03,1.64,X)),it=k*yt(.24,.46,X)*(1-yt(.55,.84,X));k&&(v+=H?.035*k-.049*it:-.074*k,s.rotation.x+=H?.18*k-.27*it:-.22*k,s.rotation.z+=(n.n%2?1:-1)*(H?.105*it:.065*k),r.rotation.x+=H?.11*k-.19*it:-.33*k,r.rotation.y+=Q(n.x*t*.16,-.45,.45)*k),e.position.set(n.x,o*v+h,n.z),n.shade.position.set(n.x,.018,n.z),ov(n,v,h,E,R),N&&(n.run.automatic||n.run.plant)&&Yy(n,I,v,N);for(let{u:tt,arm:ft,fore:Nt}of i){let oe=c*(1-(V?.weight||0)),Vt=-.11+.14*tt+.42*w+tt*Math.sin(n.step)*oe*.79,Wt=tt*(.22+.28*w),Y=.64+.23*tt+.48*oe;if(u&&(Vt=Tt(Vt,2.32+.32*T,u),Wt=Tt(Wt,-tt*.31,u),Y*=1-u),g||m){let et=Math.max(g,m);Vt=Tt(Vt,2.69+.18*m,et),Y=Tt(Y,.47-.33*m,et),Wt=Tt(Wt,-tt*.145,et)}if(x){let et=f((a+.115)/.227),vt=n.tip?f((a+.095)/.135):0,Xt=Tt(3.88,1.41,et)+vt*.98*f((a+.04)/.17);Vt=Tt(Vt,tt===1?Xt:2.58-et*2.62,Math.min(1,x*1.45)),Y=Tt(Y,tt===1?1.42*(1-f((a+.15)/.14)):.26,x),Wt=Tt(Wt,tt===1?.04:-.94,x)}if(_&&a<0&&(Vt=Tt(Vt,l==="block"?.38:-1.02,_),Y=Tt(Y,l==="block"?1.58:.16,_)),d&&(Vt=tt===-1?1.05:.075,Y=tt===-1?.62:.55,Wt=-tt*.13),k){let et=H&&(Z===0||tt===(Z===1?1:-1));Vt=Tt(Vt,et?2.54:H?.35:-.32,k)-(et?1.36:0)*it,Y=Tt(Y,et?.58:H?1.21:.24,k)+(et?1.31:0)*it,Wt=Tt(Wt,tt*(et?.55:H?.34:.105),k)}ft.rotation.set(Vt,0,Wt,"ZXY"),Nt.rotation.x=Y,Nt.rotation.y=Nt.rotation.z=0,n.arms[tt>0?1:0].hand.rotation.set(0,0,0)}V&&jy(n,V),N&&Ky(n,I,N)}var lv=ms(768,384,(n,t,e)=>{n.fillStyle="#fffafa",n.fillRect(0,0,t,e);for(let i=-2;i<=8;i++)n.beginPath(),n.moveTo(i*128,0),n.bezierCurveTo(i*128+160,122,i*128-85,263,i*128+80,e),n.lineTo(i*128+208,e),n.bezierCurveTo(i*128+43,263,i*128+288,122,i*128+128,0),n.fillStyle=["#ffda14","#10398d","#fffce0"][(i+6)%3],n.fill(),n.strokeStyle="#1b284c",n.lineWidth=3,n.stroke()}),fe=Fi(Yn,new $s(.173,24,18),new sa({map:lv})),cv=Ya(Yn,Ap,0,.025,0,.58,.48);function gs(n,t,e){let i=Fi(Yn,new na(t,e,64),qa(n));return i.rotation.x=-Ye/2,i}var Nu=Ya(Yn,Co(ms(128,128,n=>{let t=n.createRadialGradient(64,64,9,64,64,64);t.addColorStop(0,"#0feeff02"),t.addColorStop(.55,"#3bffff88"),t.addColorStop(.7,"#baffffcc"),t.addColorStop(1,"#00ffff00"),n.fillStyle=t,n.fillRect(0,0,128,128)}),!0),0,.021,0,1.69,1.69),va=gs(16055807,.29,.347),Xc=gs(1109759,.04,.22),Hu=gs(16734538,.53,.6),po=gs(65522,.53,.6),Gu=gs(11796476,.6,.63),Ma=gs(16772685,.41,.48),Sa=gs(16777215,.66,.7),ei=gs(16711676,.44,.5),lr=gs(16772152,.11,.26),ut=!1,Me=!1,Ui=0,ve=null,Ot=null,xr=!1,hr="",qi;function ef(){qi={1:{soft:0,hard:0,x:0},"-1":{soft:0,hard:0,x:0}}}ef();var Bt=null,Gt=1,we=!1,vr=0,Mo=!1,Xi="",ri=null,fr=!1,_o,Jc,Ia=[],qc=n=>we?Gt===n:ne(n),$t=!1,Jt=null,_e=null,ne=n=>n===1||$t||we,ge=0,Ge=!1,Te=innerWidth/innerHeight<=1.1,Na=!1,D,mt,Fn,W,rn=1,Ce=[0,0],Mt=0,ue=0,Fa=null,K=null,ai=0,Oa=0,Qt=null,fs=0,Ve=0,li=!1,ci=0,$c=!1,_r=0,yo={x:0,z:0},Ke={},Gn=1,So=0,Wn=0,ch=0,$e=null,Kc=0,Ba=null;function hh(){Kc=0,ci=0}function Qc(){return $e?.name==="serveLane"||Ba!==null}function hv(){return!Ot||Qc()||Kc<.28}async function uv(){if(!(!navigator.maxTouchPoints||!fp.orientation?.lock))try{!document.fullscreenElement&&document.fullscreenEnabled&&await document.documentElement.requestFullscreen({navigationUI:"hide"}),await fp.orientation.lock("landscape")}catch{}}var fp=window.screen;for(let n of["cpuGame","join","make","kickoff"])L(n).addEventListener("click",uv);var mn=()=>!$t&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches||innerHeight<601&&innerWidth<1110),vo=!1,Zn=!0,Ja=!1,jc=0,Ne=null,th="",bo=-1,To=()=>qn?3:Zn?4:6,za=()=>Zn&&!qn&&!ut,On=()=>Ja&&!ut,qn=!1,vi=1,dr=!1,Ds=()=>dr&&!ut,Ni=()=>(qn||Zn)&&!ut,gn=n=>kn.filter(t=>t.s===n&&(!Ni()||t.n<To())),cn=(n,t)=>kn[(n===1?0:6)+t],xn=(n,t,e)=>Math.hypot(n.x-t,n.z-e),eh=n=>cn(n,Ni()?2:5);function Lp(){for(let n of kn){Dy(n);let t=Ni(),e=n.n;if(n.r.visible=n.shade.visible=!t||e<To(),za()&&e<4){n.hx=[-2.47,.04,2.47,0][e]*n.s,n.hz=[4.88,1.74,4.88,7.35][e]*n.s;continue}n.hx=(t&&e<3?[-2.38,.04,2.38][e]:[-3.03,-.26,2.98,-2.79,.04,2.79][e])*n.s,n.hz=(t&&e<3?[5.57,1.74,5.98][e]:[2.64,1.56,2.15,5.48,7.06,5.97][e])*n.s}}function Dp(n,t){for(let e of gn(n)){let i=e.hx*n;e.n===1?He(e,"read",t*.19,1.27):za()&&e.n===3?He(e,"deep",t*.21,7.45):He(e,"base",i*.91+t*.095,(za()?4.72:5.77)+.27*Math.sign(i*t))}}function fv(n,t,e,i){let s=n*i,r=Math.sign(s||1);He(e,"cover",s*.78-.51*r,2.83);let o=gn(n).find(a=>a!==e&&a!==t);He(o,"deep",-.9*r+.22*s,5.34);for(let a of gn(n))a!==e&&a!==t&&a!==o&&He(a,"deep",s*.38,7.38)}function dv(n){let t=gn(n).filter(e=>e!==Jt).sort((e,i)=>e.x-i.x);if(za()){t.forEach((e,i)=>cr(e,i===1?"deep":"base",[-2.64,.05,2.64][i]+.09*Ve,i===1?7.4:5.19));return}for(let e=0;e<t.length;e++)cr(t[e],"base",(e?2.02:-2.02)+.108*Ve,5.84-.32*Math.sign((e?1:-1)*Ve))}function dp(n,t,e,i=!1,s=null){return gn(n).filter(r=>r!==s&&(!i||r.n<3)).sort((r,o)=>xn(r,t,e)-xn(o,t,e))[0]}function pv(n=1){if(n<0)return{x:+!!Ke.ArrowRight-!!Ke.ArrowLeft,z:+!!Ke.ArrowDown-!!Ke.ArrowUp};let t=yo.x+ +!!(Ke.KeyD||!$t&&Ke.ArrowRight)-+!!(Ke.KeyA||!$t&&Ke.ArrowLeft),e=yo.z+ +!!(Ke.KeyS||!$t&&Ke.ArrowDown)-+!!(Ke.KeyW||!$t&&Ke.ArrowUp);return{x:Q(t,-1,1),z:Q(e,-1,1)}}function Us(n=1){if(we&&Mo)return Bt.axes[n===1?0:1];let t=pv(we?1:n);return Te?t:{x:t.z,z:-t.x}}function hn(n,t=.65){L("flash").textContent=n,Oa=t}function Bn(n,t,e=0){n.anim=t,n.age=e,n.heightJump=t==="hit"&&D==="throw"?.58:.86}function yr(){oi=null,we&&vr++,$e=null,Wn=0,ch=0,Ba=null,hh(),Ne=null,bo=-1,Lp(),ve=Ot=null,hr="",Je=null,Wi=0,_e=Jt=null,mt=rn,W=eh(rn),Fn=rn===1?W:cn(1,Ni()?1:4);for(let n of kn)n.role="base",n.contact=null,n.readiness=0,n.alert=n.s===rn?0:1,n.run=null,n.dive=n.jump=n.vx=n.vz=n.delay=n.takeoff=n.gather=0,n.tip=!1,n.victory=!1,n.brake=n.turnSpeed=n.sway=0,n.x=n.tx=n.hx,n.z=n.tz=n.hz,n.spd=n.yaw=0,Bn(n,"",2);W.z=W.tz=rn*9.42,W.x=W.tx=-2.36,Bn(W,"hold"),D="serve",Mt=ue=1.35,K=Qt=null,fs=0,Gn=1,ci=0,So=0,L("s1").textContent=rn===1?"\u25CF":"",L("s2").textContent=rn===-1?"\u25CF":""}function Wu(){if(On()){rn=-1,yr();let e=eh(-1);e.x=e.tx=e.hx,e.z=e.tz=e.hz,Bn(e,"",2);let i=cn(-1,1);i.x=-.54,i.z=-1.54,W=i;for(let s of[0,2])cn(-1,s).z=-3.64;fe.position.set(-.54,2.11,-1.3),Xu(-1,i,1,Ui%2?.92:-.92,!1),Ui++;return}yr(),rn=mt=1;let n=cn(1,1);n.x=.54,n.z=1.54,W=n;let t=eh(1);t.x=t.hx,t.z=t.hz,Bn(t,"",2);for(let e of[0,2])cn(1,e).z=3.64;if(fe.position.set(.54,2.11,1.3),Xu(1,n,1,ut?.92:Qu*.92,vo&&!ut),Ui++,!K.quick){K.d=ue=Mt=me(n,1)?1.68:1.44,K.gravity=me(n,1)?.67:.7;for(let e of[Jt,ve])e&&(e.contact.at=ge+ue+(e===Jt?.085:.126))}}function as(n,t){for(let e of kn)e.tx=e.x,e.tz=e.z;oi=null,Os("point"),Ce[n===1?0:1]++,L("a").textContent=Ce[0],L("b").textContent=Ce[1],D="point",rn=n,ai=1.85,Qt=null,K=null,hn((n===1?"\u9752\u51EA":"\u6681\u661F")+"\u3000"+t,ai),_r=.18}function Sn(n,t,e,i){oi=null,we&&vr++,K={from:fe.position.clone(),to:re(n,t,e),d:i,t:0,gravity:D==="dig"&&So>.4&&i<1.1?.76:1},ue=Mt=i,Qt=null}function uh(){for(let n of kn)n.role="base",n.tx=n.hx,n.tz=n.hz}function Up(n,t,e,i,s,r="serve"){let o=Jt,a=ve,l=r==="tip",c=W,h=ne(n),f=qi[n],p=l&&f.soft>0||r==="spike"&&Math.abs(f.x-t)<.8&&f.hard>0,u=r==="serve"?.09:l?.498:.163;h||(u+=.045*(1-Rn)-(p?.115:0)),h&&(u*=.39);let g=!h&&!ut&&r==="serve",x=Q((s-.53)*1.85+(1.2-i)*.78,0,1.28);g&&(u+=.115+.145*x);let m=gn(n).map(E=>{let S=(E===o||E===a)&&E.jump>.05?l?.685:.49:0,v=xn(E,t,e+n*.821),I=Math.max(u,S);return{p:E,travel:v,latency:I,cost:v+I*5.7}}).sort((E,R)=>E.cost-R.cost),d=r==="spike"&&Ne?.side===n&&Ne.choice&&ne(n)?Math.abs(Ne.openX-t)<1.72?Ne.coverer:Math.abs(t)<1.25?Ne.deep:null:null,_=d&&m.find(E=>E.p===d&&!E.p.run&&E.p.jump<.05&&E.travel<Math.min((i-E.latency)*6.1+.73,1.48+.32*Le(E.p,2)+.23*Number(me(E.p,16))-.53*yt(.82,1,s))),T=_||m.find(E=>!E.p.run&&E.p.jump<.05)||m[0];D="dig",mt=n,_e=Jt=ve=null,uh();for(let E of kn)E.delay=0;W=T.p,W.dive=0,W.delay=T.latency,W.tx=t,W.tz=e+.827*n,Fn=n===1?W:cn(1,1),So=s;let M=Math.max(0,i-T.latency-.073),C=M*(5.32+Rn*.38)+.61,w=T.travel-C;if(w-=.31*Le(W,2)+.26*Le(W,5),r==="spike"&&me(W,16)&&(w-=.6),r==="spike"&&!h&&!ut){let E=Q((i-.33)*4,0,1),R=Q((s-.63)*3.4,0,1),S=Q(.43+.24*Rn+.26*Le(W,2)+(p?.36:0)+(me(W,16)?.22:0),.29,1.5),v=Math.abs(t)>.64&&Math.abs(t)<1.22,I=S+E*.53+.46*(1-R)-(v&&!p?.22*R:0);w=Math.max(w,T.travel-I+.29*R)}if(!h&&w>-.08&&(W.dive=.85,W.tz+=.128*n),r!=="serve"&&(f.soft=l?Math.min(3,f.soft+1):0,f.hard=l?0:Math.abs(f.x-t)<.8?f.hard+1:1,f.x=t),Pp(n,W,t,e,r),Sn(t,.84,e,i),lh(W,"dig",i,K.to),K.help=!!_,K.kind=r,K.pressure=w,K.prepared=p,K.attacker=c,g){let E=Q((T.travel-.55)/Math.max(.45,i-T.latency),0,3.6);K.load=x*(.46+.2*E-.215*Le(W,2)-.05*(Rn-1))}if(r==="tip"){let E=Math.abs(K.from.z)/(Math.abs(K.from.z)+Math.abs(e));K.gravity=Math.max(1.18,(3.29-Tt(K.from.y,.84,E))/(4.905*i*i*E*(1-E)))}}function mv(n,t,e){Wn=0,D="set",Gn=e,W=gn(n).find(r=>r.role==="setter"&&r!==t&&!r.run)||Ip(n,t),uh();let i=(t.n===1?1.55:.5)*n+(1-e)*t.x*.57,s=n*(1.31+1.65*(1-e));!ne(n)&&!ut&&e<.5&&(i+=Q(t.x,-3,3)*(.5-e),s+=n*3.8*(.5-e)),W.tx=i,W.tz=s+.223*n,Fn=n===1?W:cn(1,1),nv(n,t,W,i,s),t.contact&&(t.contact.push=Q((i-t.x)*t.s/3,-1,1)),Sn(i,2.1,s,1.22+.12*e),lh(W,"set",ue,K.to)}function Xu(n,t,e,i,s){uh(),Gn=(Gn+e)/2,me(t,8)&&Math.abs(i)>.24&&(Gn=Math.max(Gn,.995),Mn(t)),D="hit";let r=i<-.24?n===1?0:2:i>.24?n===1?2:0:1;t.n===r&&(r=t.n===1?t.x>1?0:2:1),W=cn(n,r),W.tip=!1;let o=W.hx+.17*n,a=n*(1.04+.8*(1-Gn));W.tx=o-.21*n,W.tz=a+.35*n,Ve=o*.91,t.contact&&(t.contact.push=Q((o-t.x)*t.s/2.51,-1,1)),ev(n,W,t,o,s),Jt=Ni()?cn(-n,1):dp(-n,Ve,-n*.5,!0),Fn=n===1?W:Jt,_e=null;let l=qi[-n],c=l.soft>=1;Jt.tx=Ve,Jt.tz=-n*.625,!ne(-n)&&l.hard>0&&(Jt.tx=Q(Ve+(l.x-Ve)*.155,-4.1,4.1)),ve=!Ni()&&!s&&!c?dp(-n,Ve,-n*.53,!0,Jt):null,ve&&(ve.tx=Jt.tx-Math.sign(Ve||1)*.9,ve.tz=-n*.65);for(let p of gn(-n))p===Jt||p===ve||(p.n<3?(p.tz=-n*(c?2.2:3.79),p.tx=p.hx*.82+Ve*.17):(p.tz=-n*(c?5.1:6.63+Math.cos(p.n*2.1)*.55),p.tx=p.hx*.99+.11*Ve));Ni()&&dv(-n),si=0,Ot=null,xr=!ne(n)&&Math.random()<(l.soft?.11:.28);let h=s?hi(W)?1.12:.94:hi(W)?1.42:1.215;ut||(h+=.066*Le(t,3)),!s&&me(t,1)&&(h+=.33,Mn(t)),s&&me(t,3)&&(h-=.19,Mn(t)),On()&&(h=1.68);let f=ut?3.08:3.08+(W.height-1.057)*1.5+.062*Le(W,0);Sn(o,f,a,h),K.gravity=.92*Math.pow((!s&&me(t,1)?1.39:1.215)/h,2)*(s?.64:1);for(let p of[Jt,ve])p&&(p.role="block",lh(p,"block",ue+(p===Jt?.085:.126),re(p.tx,2.94,0)));K.quick=s,_v(n)}function hi(n){return!ut&&ne(n.s)&&vi!==2}function nh(n){return n===Jt?{x:Ve,z:n.s*.63}:D==="hit"?{x:K.to.x-.207*n.s,z:K.to.z+.66*n.s}:{x:n.tx,z:n.tz}}function gv(n,t){if(!t&&n===Jt&&D==="hit"&&Ne?.choice)return[n.tx-n.x,n.tz-n.z];let{x:e,z:i}=Us(n.s),s=Math.hypot(e,i);s<.145&&(e=i=0);let r=1/Math.max(s,1);if(t)return[e*r,i*r];let o=nh(n),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l),h=D==="hit"&&n===W,f=h?.42:n===Jt?.27:D==="set"?.09:.035,p=a*e+l*i>0;if(vi===1&&c<=(h&&Qe===2?.73:.62)&&Mt<f+.225){let x=Math.min(1,.3/Math.max(c,.01));return[a*x,l*x]}if(vi===1&&D==="dig"&&p&&c<1.45&&s>.145){let x=(a*e+l*i)/(c*s),m=yt(.35,.86,x)*(1-yt(.5,1.45,c))*.68;e=Tt(e,a*s/c,m),i=Tt(i,l*s/c,m)}if(D==="set"&&Mt<.34&&c<.47)return[0,0];if(vi===1&&c<.125&&p)return[0,0];let g=p&&vi===1?Q((c-.12)*(D==="dig"?1.28:1.8),.04,1):1;return[e*r*g,i*r*g]}function xv(n,t,e,i){let s=n.s;if(e<-.4)return n.jump=0,!1;if(!t.plant){let c=Q(n.vx*.112,-.2,.2),h=Q(n.vz*.115,-.28,.28),f=t.lane-n.x-c,p=t.depth*s-n.z-h,u=Math.hypot(f,p);if(vi===1&&u<(Qe===2?.73:.55)){let g=Math.min(.46/Math.max(.01,u),1);c+=f*g,h+=p*g}t.plant={x:n.x,z:n.z,vx:c,vz:h,yaw:n.yaw},t.depth=(n.z+h)*s}let r=t.plant,o=Q((e+.4)/.8,0,1),a=n.x,l=n.z;return n.x=Q(r.x+r.vx*o*2,-4.78,4.78),n.z=s*Q(s*(r.z+r.vz*o*2),.74,9.53),n.vx=(n.x-a)/i,n.vz=(n.z-l)/i,n.yaw=r.yaw*(1-yt(-.4,-.18,e)),n.spd*=Math.exp(-14*i),n.age=e,n.anim="hit",n.jump=Math.max(0,4.905*(e+.4)*(.422-e))*(1+.066*Le(n,0)),e>=.422&&e-i<.422&&Os("shoe"),!0}function wo(n,t){let e=Math.sign(K.to.x||t);return{x:n===1?e*3.61:n===2?-e*3.44:ne(t)?-.98*e:0,z:-t*(n===1?7.22:n===2?5.72:8.31)}}function nf(n,t){if(!Ne||Ne.side!==t||_e||n<1||n>2||Mt<.09)return;let e=wo(n,mt),i=wo(3-n,mt),s=Math.abs(K.to.z)/(Math.abs(K.to.z)+Math.abs(e.z));if(Jt.tx=Ve=Tt(K.to.x,e.x,s),!ne(t)&&!ut){let f=qi[t],u=(f.hard>0&&Math.abs(f.x-e.x)<1.45?.04:.144)*Q(1.04-.135*Rn-.15*Le(Jt,4),.5,1.32);Jt.tx=Ve+=u*Math.sin(2.71*fs+.73*K.to.x+1.43*(Ce[0]+Ce[1])+n)}Jt.contact&&(Jt.contact.spot.x=Ve),ve&&(ve.tx=Ve-Math.sign(Ve||1)*.91,ve.contact&&(ve.contact.spot.x=ve.tx));let r=gn(t).filter(f=>f!==Jt&&f!==ve),o=(f,p)=>r.sort((u,g)=>xn(u,f,p*t)-xn(g,f,p*t)).shift(),a=o(i.x,Math.abs(i.z)),l=qi[t],c=ne(t)||l.hard&&Math.abs(l.x-i.x)<1;cr(a,"seam",i.x*(c?.84:.61),c?Math.abs(i.z)-.13:6.15);let h=null;r.length>1&&(h=o(0,7.55),cr(h,"deep",-.14*i.x,7.48)),r.length&&cr(o(K.to.x,3.25),"short",K.to.x*.67,3.16),r.length&&cr(r.shift(),"base",-i.x*.79,5.77),Object.assign(Ne,{choice:n,coverer:a,deep:h,openX:i.x})}function _v(n){if(ut)return;let t=On()&&jc<2?jc+1:Math.random()<.5?1:2;if(Ne={side:-n,choice:0,attack:!On()&&!ne(n)&&Math.random()<.2?3:t},On()&&(xr=!1),!ne(-n)&&!Me&&Ni()){let e=qi[-n];nf(e.hard>0&&Math.random()<.7?e.x*K.to.x>0?1:2:Math.random()<.5?1:2,-n)}}function ka(n,t=mt){if(we&&!Mo){if(!Bt||Bt.finished||D!=="hit")return;if(t=Gt,mt!==Gt){n<=2&&!_e&&(Bt.wall=n);return}}if(!ut&&!Ge&&!We&&D==="hit"&&ne(t)&&mt===-t)return nf(n,t);!ut&&!Ge&&!We&&D==="hit"&&ne(t)&&mt===t&&!Qt&&(si=n,Ot=wo(n,t))}function yv(n,t,e){if(ut||!hi(n)||Qe!==0||D!=="hit"||n!==W||e>=-.425)return;let i=Us(n.s),s=t.lane-n.x,r=(t.depth+.364)*n.s-n.z,o=Math.hypot(s,r);if(i.x*s+i.z*r>.24*o||o<.22){let a=Math.max(.01,-.4-e);if(o>a*6.1+.38)return;t.automatic=!0,t.guided=!0,t.fromX=n.x,t.fromZ=n.z,t.duration=-e,t.yaw=n.yaw,t.gap=Math.max(.364,n.z*n.s-t.depth),Rp(n,t)}}function vv(n,t){let e=Me&&!Ds()&&!$t&&!ut&&!On(),i=!ut&&D==="hit"&&mt!==Gt&&!$t;if(L("lessons").hidden=!On(),L("wallLane").hidden=!i,On()&&D==="hit"&&$("mode","\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+Ui+"\u7403\u76EE"),ut&&(L("skillRead").hidden=!0),On()&&(mr("lessons",jc),D==="feed"&&($("title","\u5B88\u308B\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("sub",mn()?"\u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u3000\u30AF\u30ED\u30B9":"1 \u30B9\u30C8\u30EC\u30FC\u30C8\u3000/\u30002 \u30AF\u30ED\u30B9")),D==="point"&&($("title","\u76F8\u624B\u306E\u5F37\u6253\u3000/\u3000"+yi[Ne?.attack||0]),$("sub","\u6B21\u306E\u30C8\u30B9\u3092\u5F85\u3068\u3046"))),i){let o=Ne?.choice||0;mr("wallLane",o-1);let a=o?Xn(Ne.coverer).name.split(" ")[0]+"\u304C"+yi[3-o]+"\u3092\u30AB\u30D0\u30FC":"1\u30FB2 \u3067\u30B3\u30FC\u30B9\u9078\u629E\u3000/\u3000\u9EC4\u8272\u3067\u8DF3\u3076";$("title",_e?"\u30D6\u30ED\u30C3\u30AF\u3000/\u3000"+(yi[o]||"\u6B63\u9762"):Mt<=.35?"\u4ECA\u3060\uFF01\u3000\u30D6\u30ED\u30C3\u30AF":o?yi[o]+"\u3092\u585E\u3050":"\u3069\u3061\u3089\u3092\u585E\u3050\uFF1F"),$("sub",o&&!_e&&Mt<.55?innerWidth<900?"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF":"\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF\u3000/\u3000Space":a),L("sweet").style.right=6/ue+"%",L("sweet").style.width=19/ue+"%"}if(D==="dig"&&K.help&&!$t&&mt===Gt&&($("title",Xn(W).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC\u4E2D"),$("sub",On()?"\u7740\u5730\u70B9\u3092\u78BA\u8A8D":"\u6B21\u306F\u30C8\u30B9")),L("variants").hidden=!e,L("aimLane").hidden=!t||ut||!!Qt,L("playerName").hidden=ut,ut)return;let s=Fn,r=Xn(s);if($("playerName",r.name+"\u3000/\u3000"+Ua[r.id][0]),L("playerName").title=Ua[r.id][1],L("skillRead").hidden=ge>=bo,ge<bo&&$("skillRead",th),e&&Array.from(L("variants").children).forEach((o,a)=>o.setAttribute("aria-pressed",a===4?vo:a===Qe)),t){let o=W.run?.automatic;if(Array.from(L("aimLane").children).forEach((a,l)=>a.setAttribute("aria-pressed",!!Ot&&si===l+1)),Qt)$("title",(Qt.soft?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF")+"\u3000"+(yi[si]||"\u5165\u529B\u6E08\u307F")),$("sub",Qt.q>.89?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK");else{let a=hi(W)&&!o&&Mt>.404&&xn(W,K.to.x-.207*mt,K.to.z+.66*mt)>.55;a?$("title",Qe===0?"\u5186\u306B\u5411\u304B\u3063\u3066\u52D5\u3053\u3046":"\u5186\u307E\u3067\u52A9\u8D70"):Mt>.45?$("title",(o?"\u81EA\u52D5\u3067\u8E0F\u307F\u5207\u308A":"\u8E0F\u307F\u5207\u308A\u6E96\u5099")+(si?"\u3000/\u3000"+yi[si]:"")):$("title",Mt>.06?"\u4ECA\u3060\uFF01\u3000\u30B9\u30D1\u30A4\u30AF":"\u6253\u3068\u3046\uFF01"),Ot&&Ha(Ot.x,Ot.z)>.001?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(Ha(Ot.x,Ot.z)*100)+" cm"):Ot&&Math.abs(Ot.z)<3.54&&$("title","\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"),$("sub",a?Te?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":"\u30CD\u30C3\u30C8\u306E\u65B9\u5411\u3078\u79FB\u52D5":Ot?(yi[si]||"\u30B3\u30FC\u30B9\u56FA\u5B9A")+"\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064":innerWidth<760?"\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u6253\u3064":"1\u30FB2\u30FB3 \u3067\u30B3\u30FC\u30B9\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u6253\u3064")}L("sweet").style.right=100*ds.close/ue+"%",L("sweet").style.width=100*(ds.open-ds.close)/ue+"%",L("good").style.width=Math.min(100,58/ue)+"%"}}function Va(n=!1,t=mt){if(Ot&&(D==="hit"||we||t===1&&!$t))return{x:Ot.x,z:n?-t*Q(Math.abs(Ot.z),1.25,4.55):Ot.z};let e=D!=="hit"||!hi(W)||Mt<=.409;if(D==="hit"&&W.run?.guided&&Mt<.413&&Math.abs(Us(t).x)<.16&&Us(t).z*t<-.4&&!n)return wo(2,t);let{x:i,z:s}=e?Us(t):{x:0,z:0};if(D==="hit"&&Math.abs(i)+Math.abs(s)<.09){let o=Math.sign(W.hx||t);return n?{x:o*1.42,z:-t*2.35}:{x:-o*1.45,z:-t*6.34}}let r=s*t;return{x:n&&Math.abs(i)<.09?W.x*.73:(n?3.72:4.31)*i,z:n?-t*2.55+1.11*s:-t*(6.12-r*(r>0?3.95:2.69))}}function Mv(){let n=D==="dig"&&K.kind!=="cover"&&!K.help;if(ut||!K||!["dig","set","hit"].includes(D)||D==="dig"&&!n)return;let t=tf,e=Q(innerWidth/1100,.7,1.35),i=$t?[W,...D==="hit"?[Jt]:[]]:[mt===Gt?W:D==="hit"?Jt:null];for(let s of i){if(!s||!hi(s)||s.run&&(s.run.plant||s.run.automatic))continue;let r=nh(s),o=xn(s,r.x,r.z),[a,l]=Li(re(s.x,.045,s.z)),[c,h]=Li(re(r.x,.045,r.z)),f=Math.hypot(c-a,h-l);t.save(),f>35*e&&(t.translate(a,l),t.rotate(Math.atan2(h-l,c-a)),t.strokeStyle="#001e41b0",t.lineWidth=5*e,t.beginPath(),t.moveTo(0,0),t.lineTo(f,0),t.stroke(),t.strokeStyle=s.s===1?"#83fff4":"#ff9f91",t.setLineDash([6*e,6*e]),t.lineWidth=2.8*e,t.stroke(),t.setLineDash([]),t.translate(f*.62,0),t.scale(e,e),t.fillStyle=s.s===1?"#83fff4":"#ff998e",t.beginPath(),t.moveTo(9,0),t.lineTo(-3,-6),t.lineTo(-3,6),t.fill()),t.restore(),t.save(),t.translate(c,h),t.lineWidth=2.8*e,t.strokeStyle=o<.56?"#74ff9d":"#ffe565",t.fillStyle=o<.56?"#69ff9138":"#ffda3a36",t.beginPath(),t.ellipse(0,0,24*e,11*e,0,0,Ye*2),t.fill(),t.stroke(),t.restore()}}function Np(){D="throw";let n=W;Bn(n,"hit",-.51),Sn(n.x+.21*mt,2.85,n.z-.28*mt,.51)}var Gc=2.43,us=.14,Ha=(n,t)=>Math.max(Math.abs(n)-4.5,Math.abs(t)-9);function Sv(n,t,e,i){let s=Q((.739-i)/.739,0,1),r=Q((i-.905)/.095,0,1),o=e?0:(s*.81+r*.64)*(1-.32*Le(W,1)),a=t.x+Math.sign(t.x||n)*o*(.31+.16*Math.abs(t.x)),l=Q(-t.z*n+(e?0:.95*r-1.94*s),.42,11.1),c=-n*l,h=e?9.4:6.16-s*1.57+r*.12+.32*Le(W,1);return Fp(n,a,c,h,"serve",e?.48:Gn)}function Fp(n,t,e,i,s,r){let o=fe.position,a=o.y,l=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e)),c=Tt(o.x,t,l),f=((d,_)=>Tt(a,us,d)+_*d*(1-d))(l,i),p=f<Gc+.036,u=Math.abs(c)>4.5,g=!p&&f<Gc+us;if(g&&!u){let d=Q((Gc+us-f)/.104,0,1);e*=1-.29*d;let _=Math.abs(o.z)/(Math.abs(o.z)+Math.abs(e));i=(Gc+us+.008-Tt(a,us,_))/(_*(1-_))}let x=i+us-a,m=Q((x+Math.sqrt(x*x+4*i*(a-.84)))/(2*i),.03,1);return{x:t,z:e,bx:c,netY:f,arc:i,kind:s,power:r,netFault:p,antenna:u,clipTape:g,f:l,u:m,margin:Ha(t,e),s:n}}function bv(n,t,e,i,s,r){let o=Q((s-.071)/.323,0,1),a=Q((-s-.052)/.111,0,1),l=(o*.72+a)*(e?.59:1),c=i.x+Math.sign(i.x||n)*l*(.44+.21*Math.abs(i.x)),h=-n*Q(Math.abs(i.z)+(2.02*a-2.34*o)*(e?.44:1),.36,11.4),f=1.04+.24*(1-r)-.6*o;if(e){let p=Math.abs(fe.position.z)/(Math.abs(fe.position.z)+Math.abs(h));f=Math.max(3.9,(2.98-Tt(fe.position.y,us,p))/(p*(1-p)))-o*1.51}return Fp(n,c,h,f,e?"tip":"spike",r)}function qu(n,t){let{s:e,x:i,z:s,arc:r,bx:o,f:a,u:l,netY:c,antenna:h,netFault:f,margin:p,clipTape:u,kind:g,power:x}=n,m=fe.position;if(f||h||p>1e-5){mt=e,h||f?(D="net",Sn(o,c,0,Math.max(.075,t*a/l)),K.gravity=r*a*a/(4.905*ue*ue),K.path=n):(D="out",Sn(i,us,s,t/l),K.gravity=r/(4.905*ue*ue),K.path=n,ne(-e)&&hn("\u898B\u9001\u308B",Math.min(.5,t*.48)));return}if(Ds()&&g==="serve"){D="serveTest",mt=e,Sn(i,us,s,t/l),K.gravity=r/(4.905*ue*ue),K.path=n,u&&(K.tapeAt=a*ue);return}let d=Tt(m.x,i,l),_=Tt(m.z,s,l);Up(-e,d,_,t+(u?.14:0),x,g),K.gravity=r*l*l/(4.905*ue*ue),K.path=n,u&&(K.tapeAt=Math.abs(K.from.z/(K.from.z-_))*ue)}function pp(n){let t=n.kind==="serve"?"\u30B5\u30FC\u30D6":n.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30B9\u30D1\u30A4\u30AF";return n.antenna?t+"\u30FB\u30A2\u30F3\u30C6\u30CA\u5916":n.netFault?t+"\u30FB\u30CD\u30C3\u30C8":t+"\u30FB\u30A2\u30A6\u30C8\u3000"+Math.max(1,Math.round(n.margin*100))+" cm"}function Tv(){let n=mt,t=ne(n),e=t?Fa:{x:Math.random()*8.64-4.32,z:-n*(4.77+Math.random()*4.08)},i=t?Fa.meter:.57+.405*Math.random();t||(Gn=.64+.22*Math.random());let s=t?$c:me(W,12),r=me(W,9)&&!s&&i>=.79&&i<=.9,o=me(W,12)&&s,a=(t&&!s?1.36-.2*Gn:1.46)*(1-.1*Le(W,1));(r||o)&&Mn(W),qu(Sv(n,e,s,i),a*(r?.74:1)),_r=.09,o&&(D==="dig"||D==="serveTest")&&(K.bend=-Math.sign(K.to.x||n)*.92,K.start=Math.abs(K.from.z/(K.from.z-K.to.z)),D==="dig"&&!ne(mt)&&(K.load=Q(.79-.19*Le(W,2)-.09*(Rn-1)+.045*xn(W,W.tx,W.tz),.46,1.14)))}function Fu(n,t,e,i,s=0){ls(e?"pass":"smash",n),fs++;let r=!ne(n),o=Q(t*.68+Gn*.32+.087*Le(W,0),0,1);if(me(W,4)&&!e&&Math.abs(i.x)>3.28&&(s*=.28,Mn(W)),e&&me(W,14)&&(i={...i,z:-n*Math.min(1.42,Math.abs(i.z))},Mn(W)),!r&&!e&&!ut&&t>.79&&Math.abs(i.x)>3){let v=i.x*fe.position.x>0,I=wo(v?1:2,n);if(Math.hypot(i.x-I.x,i.z-I.z)<.02){let N=yt(.79,1,t);i={x:i.x+Math.sign(i.x)*(.08+.29*N),z:i.z+n*(v?-.52:.81)*N}}}let a=bv(n,t,e,i,s,o),{x:l,z:c,bx:h}=a,f=e?.77+(1-o)*.26+Math.abs(c)*.016:ne(-n)?1.033-.186*o+($t?0:(1-Rn)*.13):.91-.432*o;e||(f*=1-.125*Le(W,0),!r&&!ut&&(f*=1-.11*yt(.75,.99,o)));let p=Math.abs(l)<1.2?3:l*fe.position.x>=0?1:2;if(e||((me(W,0)&&p===2||me(W,17)&&p===1)&&(f*=.745,Mn(W)),me(W,6)&&K.quick&&(f*=.7,Mn(W))),($t||we)&&(f+=.069),a.netFault||a.antenna){qu(a,f);return}let u=Jt,g=Math.abs(Jt.x-h);ve&&Math.abs(ve.x-h)<g&&(u=ve,g=Math.abs(ve.x-h));let x=ne(-n),m=x?_e?.q||0:Q(.73+Rn*.105+.07*Math.sin(fs),0,1),d=u.jump;x&&_e&&u.contact&&(d=Math.max(d,.801*yt(.02,.25,ge-u.contact.command+.122)));let _=x?(_e?.soft?.96:.69)*m:(.37+Rn*.07)*m;_*=1+.19*Le(u,4),d*=Q((1.32-Math.abs(u.z))/.56,0,1);let T=Ne?.choice||0,M=T&&p!==3&&p!==T;!e&&me(u,15)&&x&&_e&&Mt<=.01&&ge-u.contact.command<.115&&(d=Math.max(d,Math.abs(u.z)<.91?.82:0),_*=1.58,m=Math.max(m,.9),Mn(u));let C=T===p&&(p===1&&me(u,7)||p===2&&me(u,13));if(!e&&C&&(_=_*1.58+.245*m,m&&Mn(u)),!e&&me(W,2)&&o>.84&&(_*=.42,Mn(W)),x&&_e&&!ut){let v=ge-u.contact.command;!me(u,15)&&v<.058&&(d*=yt(.006,.058,v)),v>.29&&(d*=1-yt(.29,C?.61:.47,v)),C&&v>.04&&v<.34&&(d*=1.18)}if(M&&(_=0),!e&&!ut&&!r&&o>.8){let v=yt(.8,.98,o),I=T===p&&p!==3;_*=1-v*(I?.21:.51),!x&&I&&!C&&(d*=1-v*.23)}!e&&x&&T===p&&!C&&o>.8&&(_*=1-.32*yt(.8,1,o)*(1-.62*yt(.83,.99,m)));let w=d>.48&&g<_&&m>.27&&(o<.8||g<_*(x?.41:.34)),E=!e&&d>.5&&m>.25&&o>.83&&g>_*.47&&g<_*.83;!e&&me(u,10)&&d>.42&&m>.3&&_>0&&g<_+.33&&(!w||E)&&(w=!1,f*=1.65,E=!1,Mn(u));let R=e?"\u30D5\u30A7\u30A4\u30F3\u30C8":yi[p],S=s>.24?"\u65E9\u3044":s<-.106?"\u9045\u3044":t>.84?"PERFECT":"GOOD";if(r||hn(S+"\u3000"+R,.53),!e&&!w&&o>.82&&Je&&!ut&&(Je.clean=!0,!we&&!$t&&!r&&(Wi=.054)),E&&Math.abs(l)>2.94){qi[-n].soft=0,D="wipe",mt=n,Sn(h,2.98,0,.11);return}if(!e&&w){sv(n,h,c,o,g,_,u);return}qu(a,f),_r=e?.055:.15}function wv(){let n=mt,t=W,e=ne(n),i=fe.position,s=xn(t,i.x,i.z);if(D==="serveTest"){let u=K.path,g=Math.max(0,Math.round(-u.margin*100));as(n,(u.clipTape?"\u30CD\u30C3\u30C8\u30A4\u30F3":"\u30A4\u30F3")+"\u3000"+(g===0?"\u30E9\u30A4\u30F3\u4E0A":"\u5185\u5074 "+g+" cm"));return}if(D==="wipe"){ls("block",-n),D="wipeout",Sn(4.75*Math.sign(i.x||1),.15,-n*2.68,.48);return}if(D==="wipeout"){as(n,"\u30D6\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8");return}if(D==="out"){as(-n,pp(K.path));return}if(D==="throw"){ls("smash",n),Tv();return}if(D==="net"){let u=K.path;ls("block",-n),D="netDrop",Sn(i.x*.98,.14,n*.57,.36),K.gravity=.47,K.path=u;return}if(D==="netDrop"){as(-n,pp(K.path));return}if(D==="rebound"){ls("block",-n),rv(K.blockReturn);return}if(D==="shank"){as(-n,"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9");return}if(D==="drop"){as(-n,"\u30D6\u30ED\u30C3\u30AF\uFF01");return}if(D==="fall"){hr==="\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A"&&!ut&&(Os("floor"),Je={pos:i.clone(),t:ge,c:"#ffe479",big:!1,ground:!0}),as(-n,hr||"\u30DD\u30A4\u30F3\u30C8\uFF01");return}if(D==="hit"&&!e&&s<=1.1){let u=xr;if(!u&&Ne?.attack){let g=wo(Ne.attack,-1);On()||(g.x=Q(g.x+Math.random()*1.78-.89,-4.45,4.45),g.z=Q(g.z+Math.random()*3.38-1.87,3.85,8.95)),Fu(-1,.54+Rn*.105+Math.random()*.32,!1,g);return}Fu(-1,.51+Rn*.1+Math.random()*.29,u,{x:Q(i.x*(Math.random()<.56?-.95:.85)+Math.random()*2.6-1.3,-4,4),z:u?2.7:5+Math.random()*3.44});return}let r=D==="dig"&&(K.kind==="cover"||K.help),o=r?{q:Q(.745-.21*K.pressure,.48,.91),soft:!1}:e?Qt:{q:.68+.29*Math.random(),soft:!1,x:Math.random()*2-1,z:0},a=o?.q??0,l=D==="dig"?o?.soft||t.dive?1.62:1.19:1.1,c=D==="dig"&&!e&&K.kind!=="serve"&&K.pressure>.28,h=hi(t)&&!r,f=h?D==="hit"?xn(t,i.x-.207*n,i.z+n*.488):xn(t,t.tx,t.tz):0;h&&(s=f,l=D==="dig"?o?.soft?1.28:.79:D==="hit"?Qe===2?1.12:.95:.86),D==="dig"&&(l+=.168*Le(t,2),a=Q(a+.075*Le(t,2),.08,1)),D==="set"&&(l+=.116*Le(t,3),a=Q(a+.079*Le(t,3),.08,1)),o&&D==="dig"&&K.kind==="spike"&&me(t,16)&&(l+=.34,a=Math.max(.96,a),s<=l&&Mn(t)),o&&D==="dig"&&(o.soft||t.dive)&&me(t,18)&&(l+=.72,s<=l&&Mn(t)),o&&D==="set"&&me(t,11)&&(l+=.76,s>.72&&s<=l&&Mn(t));let p=!o||s>l||c;if(hr=D==="dig"?K.kind==="tip"?"\u30D5\u30A7\u30A4\u30F3\u30C8\u6210\u529F":K.kind==="spike"?"\u30B9\u30D1\u30A4\u30AF\u6C7A\u5B9A":"\u30B5\u30FC\u30D3\u30B9\u30A8\u30FC\u30B9":D==="set"?"\u30C8\u30B9\u30DF\u30B9":"\u653B\u6483\u30DF\u30B9",!p&&On()&&D==="dig"){ls("pass",n),as(1,r?Xn(W).name.split(" ")[0]+"\u304C\u30AB\u30D0\u30FC":"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&Me&&D==="dig"&&!r){ls("pass",n),as(-1,"\u30EC\u30B7\u30FC\u30D6\u6210\u529F");return}if(!p&&D==="dig"&&!e){let u=K.load||0,g=Q(u-.425,0,.574)+.41*Q(K.pressure+.5,0,1);if(u&&(a+=.24*(a-.825-.075*Le(t,2))),a=Q(a-g,.04,1),u&&a<.2){ls("pass",n),Bn(t,"dig"),D="shank",Sn(Math.sign(i.x||n)*5.18,.14,n*Q(Math.abs(i.z)+2.35,3,9.75),.53);return}o.q=a}if(r&&!K.help&&(hr="\u30D6\u30ED\u30C3\u30AF\uFF01"),p){if(e&&!r&&hn(o?"\u30DC\u30FC\u30EB\u306B\u5C4A\u304B\u306A\u3044":"\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u9045\u3044",.42),D==="dig"&&K.path){let{x,z:m,arc:d,u:_}=K.path,T=ue*(1-_)/_;D="fall",Sn(x,.14,m,T),K.gravity=d*(1-_)**2/(4.905*T*T);return}let u=Q((i.z-K.from.z)/ue,-3,3),g=D==="dig"?.16:.54;D="fall",Sn(i.x,.14,i.z+u*g,g);return}r&&!p&&hn("\u30AB\u30D0\u30FC\u6210\u529F",.44),e&&!r&&(a=Q(a-Math.max(0,s-(h?.27:D==="dig"?.85:.77))*.52,0,1),hn(a>.83?"PERFECT":a>.45?"GOOD":"EARLY",.51)),D==="dig"&&me(t,16)&&K.kind==="spike"&&(a=Math.max(.96,a)),D!=="hit"&&ls("pass",n),Bn(t,D),D==="dig"?mv(n,t,o.soft?a*.73:a):D==="set"?Xu(n,t,a,o.x,o.soft||!e&&!ut&&(me(t,3)||me(cn(n,o.x<-.24?2:o.x>.24?0:1),6))&&Math.random()<.42):D==="hit"&&Fu(n,a,o.soft,o.aim,o.timing)}var fh={open:.33,close:.071,commit:.215,normal:"\u30EC\u30B7\u30FC\u30D6",soft:"\u30C0\u30A4\u30D6"},ds={open:.34,close:.075,commit:.2,normal:"\u30B9\u30D1\u30A4\u30AF",soft:"\u30D5\u30A7\u30A4\u30F3\u30C8"},dh={open:.3,close:.09,commit:.19,normal:"\u30C8\u30B9",soft:"\u901F\u653B"},ii={open:.27,close:.075,commit:.19,normal:"\u30D6\u30ED\u30C3\u30AF",soft:"\u30EF\u30A4\u30C9"},mp=new Map([ds,dh,ii,fh].map(n=>[n,{...n,open:n.open+.05,close:n.close+.05}]));function ur(n){return we&&mp.has(n)?mp.get(n):n}function Mr(n){return D==="dig"&&mt===n&&!K.help&&K.kind!=="cover"?fh:D==="set"&&mt===n?dh:D==="hit"?mt===n?ds:ii:null}function Op(){return ut?1:!we&&!mn()?D==="hit"&&ne(mt)&&Mt<.54?.71:1:D==="dig"&&ne(mt)&&Mr(mt)?Tt(.68,1,yt(.33,.54,Mt)):D==="hit"?Tt(.54,1,yt(.35,.65,Mt)):D==="set"&&(we||mt===Gt)?Tt(.66,1,yt(.31,.53,Mt)):1}var oi=null;function Bp(){return oi&&oi.ball===K&&oi.phase===D&&oi.side===Gt?oi:null}function sf(n,t=Mt){let e=n===ii?_e:Qt,{open:i,close:s}=ur(n);return!!e?.reserved&&t>=s&&t<=i}function rf(n){return n===ii?!!_e:!!Qt}function zp(n){if(We||ut||Ge||li)return;let t=mn()&&Mr(Gt);if(t){if(rf(t)&&!sf(t)||we&&(Bt?.action||Bt?.tick<60||!L("curtain").hidden))return;if(Mt>ur(t).open){oi={soft:n,phase:D,ball:K,side:Gt};return}oi=null}Eo(n)}function kp(){if(!oi||Ge||ut||We)return;let n=Mr(Gt),t=Bp();if(!t||!n||rf(n)){oi=null;return}Mt>n.commit||(oi=null,Eo(t.soft,Gt,!0))}function Ev(n){let t=rf(n),e=Bp(),{close:i,open:s}=ur(n),r=Mt<=s&&Mt>=i&&(!t||sf(n));if(L("sweet").style.right=100*i/ue+"%",L("sweet").style.width=100*(s-i)/ue+"%",L("action").classList.toggle("now",r),L("alt").classList.toggle("now",r),L("action").classList.toggle("booked",!!e&&!e.soft),L("alt").classList.toggle("booked",!!e?.soft),t&&r){$("title",((n===ii?_e:Qt).soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub","\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01");return}if(n===fh){let o=xn(W,W.tx,W.tz),a=hi(W)&&o>.64?"\u5DE6\u624B\u3067\u5186\u3078\u3000\u3042\u3068 "+o.toFixed(1)+" m":"\u5C0F\u30DC\u30BF\u30F3\u3067\u30C0\u30A4\u30D6";if(t||e){let l=Qt||e;$("title",(l.soft?n.soft:n.normal)+(t?l.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":"\u3000\u5165\u529B OK":"\u3000\u4E88\u7D04\u4E2D")),$("sub",!t&&r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":a)}else $("title",r?"\u4ECA\u3060\uFF01\u3000\u30EC\u30B7\u30FC\u30D6":"\u30BF\u30C3\u30D7\u3067\u30EC\u30B7\u30FC\u30D6\u4E88\u7D04"),$("sub",a);return}if(t){let o=n===ii?_e:Qt;$("title",(o.soft?n.soft:n.normal)+(o.reserved?"\u3000\u4E88\u7D04\u3067\u5B9F\u884C":o.q>=.94?"\u3000\u30B8\u30E3\u30B9\u30C8\uFF01":"\u3000\u5165\u529B OK")),$("sub",n===ii?yi[Ne?.choice]||"\u6B63\u9762":n===ds&&yi[si]||"");return}if(e){$("title",(e.soft?n.soft:n.normal)+"\u3000\u4E88\u7D04\u4E2D"),$("sub",r?"\u4ECA\u62BC\u3059\u3068\u30B8\u30E3\u30B9\u30C8\uFF01":"\u30B3\u30FC\u30B9\u5909\u66F4 OK\u3000/\u3000\u9EC4\u8272\u3067\u518D\u30BF\u30C3\u30D7");return}r?($("title","\u4ECA\u3060\uFF01\u3000"+n.normal),$("sub",n===ii?yi[Ne?.choice]||"\u6B63\u9762":n===ds?yi[si]||"\u5C0F\u30DC\u30BF\u30F3\u3067\u30D5\u30A7\u30A4\u30F3\u30C8":"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B")):Mt>s&&((n===ii?Ne?.choice:n===ds?Ot:Wn)?$("sub","\u30BF\u30C3\u30D7\u3067\u4E88\u7D04\u3000/\u3000\u9EC4\u8272\u3067\u30B8\u30E3\u30B9\u30C8"):n===dh?$("sub","\u30C8\u30B9\u5148\u3092\u9078\u3093\u3067\u4E88\u7D04"):n===ii?$("sub","\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u4E88\u7D04"):(W.run?.automatic||!hi(W))&&$("sub","\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u4E88\u7D04"))}function Eo(n,t=1,e=!1,i=Mt){if(!Mo&&!n&&D==="serve"&&mt===Gt&&mn()&&!We&&!Ge&&!ut){if(!Ot){Yc("serveLane",2);return}if(hv())return}if(we&&!Mo)return Hv(n,e);if(We&&!ut||Ge||D==="point"||!ne(t)||D==="dig"&&(K.kind==="cover"||K.help))return;let s=Mr(t),r=s&&!e&&!ut&&sf(s,i);if(mt!==t){if(r&&s===ii){_e={soft:n,reserved:!1,q:1};for(let a of[Jt,ve])a?.contact&&(a.contact.wide=n);return}if(D==="hit"&&!_e&&Mt<=.63){_e={soft:n,reserved:e,q:e?.83:i>=ur(ii).close&&i<=ur(ii).open?1:Q(1-Math.abs(i-.155)*1.45,0,1)},Bn(Jt,"block",-Mt);for(let a of[Jt,ve])a&&a.contact&&(a.contact.active=!0,a.contact.wide=n,a.contact.command=ge)}else D==="hit"&&Mt>.63&&!$t&&hn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}if(Qt&&!r)return;if(D==="serve"){Fa={...Va(),meter:ci},$c=n,Gn=n?.53:Q(1-Math.abs(ci-.85)*1.23,.21,1),Np();return}if(!["dig","set","hit"].includes(D))return;if(Mt>(D==="hit"?.58:.66)){hn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.33);return}let o=i-.163;if(D==="hit"&&!ut){let{open:a,close:l}=ur(ds);o=i>a?.044+(i-a)*.62:i<l?-.044-(l-i)*1.4:(i-(a+l)/2)*(.088/(a-l))}else if(!ut&&(D==="set"||D==="dig")){let{open:a,close:l}=ur(D==="dig"?fh:dh);o=(i-(a+l)/2)*(.088/(a-l))}else ut||(o*=.82);D==="hit"&&!n&&me(W,19)&&o<-.044&&(o*=.12,Mn(W)),Qt={soft:n,reserved:e,...Us(t),aim:Va(n,t),timing:o,q:e?.84:Q(1-Math.max(0,Math.abs(o)-.044)*(o<0?4.85:2.68),0,1)},D==="set"&&Wn&&(we||t===1&&mn())&&(Qt.x=Wn===1?-1:1),D==="hit"&&(W.tip=n),W.dive=n&&D==="dig"?1:0,r||Bn(W,D,-Mt)}function Ro(n){ge+=n,Oa-=n,_r=Math.max(0,_r-n),Oa<=0&&L("flash").textContent&&(L("flash").textContent="");let t=fe.position;for(let e of kn){if(!e.r.visible)continue;let i=D==="hit"&&(e.role==="short"||e.role==="cover"||e.s!==mt)||D==="dig"&&e.role==="backup"?1:0;if(e.alert+=n*8*((D!=="point"&&e.s!==mt?1:0)-e.alert),e.readiness+=n*9*(i-e.readiness),D==="hit"&&W===e&&!e.run&&Xy(e),e.run&&qy(e,n)){e.turnSpeed=e.brake=e.sway=0;continue}let s=e.s!==mt&&ne(e.s)&&e===(we?cn(e.s,1):e.s===1?Fn:cn(-1,1))&&["serve","set","dig"].includes(D),r=hi(e)&&(e===W&&["dig","set","hit"].includes(D)&&K.kind!=="cover"&&!K.help||e===Jt&&D==="hit"),[o,a]=iv(e,e.tx-e.x,e.tz-e.z);if(!r&&e===W&&D==="dig"&&K.bend&&(o+=K.bend*.81*yt(K.start,.88,K.t/ue)*(1-yt(.87,.997,K.t/ue))),r||s&&hi(e))[o,a]=gv(e,s);else if(ne(e.s)&&e===Jt&&D==="hit"&&!Ne?.choice){let R=Us(e.s);o+=R.x*.52,a+=R.z*.33}if(!s&&!r&&e===W&&D==="dig"&&Qt?.soft&&(a+=.12*e.s),!s&&e!==W&&e!==Jt&&e!==ve&&D!=="point"&&D!=="serve")for(let R of kn){if(!R.r.visible||e===R||R.s!==e.s)continue;let S=e.x-R.x,v=e.z-R.z,I=Math.hypot(S,v);if(I>0&&I<1.12){let N=(1.12-I)/I;o+=S*N,a+=v*N}}let l=Math.hypot(o,a),c=ne(e.s)?6.8:5.32+Rn*.38;e===W&&D==="dig"&&Qt?.soft&&(c=8.2),c*=1+.126*Le(e,5);let h=e.contact?ge-e.contact.at:5;if(e!==W&&e!==Jt&&e!==ve&&!s&&(c*=e.role==="short"||e.role==="cover"?.95:.81),e.contact&&h>=0&&h<.46){let R=e.contact,S=R.kind==="block"?.418:R.kind==="set"?.201:.132;c*=yt(S,S+.18,h)}let f=D==="dig"&&e===W&&me(e,5)&&xn(e,e.tx,e.tz)>1.45&&l>.18;f&&(c=Math.min(9.25,c*1.41),K.sprinted||(Mn(e),K.sprinted=!0));let p=Math.min(c,l*(r?18:9.6));e.delay>0&&(e.delay-=n,p=0),e.contact?.kind==="block"&&(e.contact.active||!ne(e.s))&&h>-.308&&h<.399&&(p*=.02);let u=p*o/(l||1),g=p*a/(l||1);e.jump>.025&&e.contact?.kind!=="block"&&e.contact?.kind!=="set"&&(u=e.vx*.93,g=e.vz*.95,e===W&&!e.run&&D==="hit"&&e.age<0&&(u=Q(o*5,-1.3,1.3),g=Q(a*6,-1.62,1.62)));let x=e.vx,m=e.vz,d=r?32:e.contact?.kind==="block"&&h>=-.375&&h<=.4?28:e.jump>.025?10:l<.42?20:13,_=(r?92:42)*n*(f?1.59:1);e.vx+=Q((u-e.vx)*d*n,-_,_),e.vz+=Q((g-e.vz)*d*n,-_,_),e.x=Q(e.x+e.vx*n,-4.75,4.75),e.z=e.s*Q((e.z+e.vz*n)*e.s,.585,9.54);let T=Math.hypot(e.vx,e.vz);e.spd=Tt(e.spd,T/6.9,n*19),e.step+=Math.min(25,T*3.88)*n;let M=Q((e.x-t.x)*e.s*.125-e.vx*e.s*.13,-1.17,1.17);if((e===W&&D==="hit"||e===Jt&&D==="hit")&&(M*=.24),e.contact&&h>-.31&&h<.24){let R=e.contact,S=R.kind==="dig"?Q((e.x-R.spot.x)*e.s*.82,-.49,.49):R.kind==="set"?-R.push*.24:0;M=Tt(M,S,yt(-.31,-.043,h)*(1-yt(.08,.24,h)))}let C=e.vx-x,w=e.vz-m,E=Q(-(C*x+w*m)/Math.max(n*232,.001),0,1);if(e.brake=Tt(e.brake,E,1-Math.exp(-n*(E>e.brake?27:9))),e.sway=Tt(e.sway,Q(-C*e.s*.003/Math.max(.001,n),-.18,.18),1-Math.exp(-n*13)),D==="point"&&!e.run){let R=Q(e.x*e.s*.34,-1.07,1.07);M=Tt(M,R,yt(.23,.72,1.85-ai))}e.turnSpeed+=n*(242*(M-e.yaw)-30*e.turnSpeed),e.yaw+=Q(e.turnSpeed,-8,8)*n,e.age<.355&&e.age+n>=.355&&e.jump>0&&Os("shoe"),e.age+=n,e===W&&!e.run&&ne(mt)&&D==="hit"&&!Qt&&Mt<.54&&Bn(e,"hit",-Mt),(e===Jt||e===ve)&&D==="hit"&&Mt<.52&&(!ne(e.s)||_e)&&Bn(e,"block",-Mt),e===W&&D==="hit"&&!ne(e.s)&&(e.tip=xr,Mt<.52&&Bn(e,"hit",-Mt)),e===W&&ne(mt)&&["dig","set"].includes(D)&&!Qt&&Mt<.32&&Bn(e,D,-Mt),e===W&&!ne(mt)&&["dig","set","hit"].includes(D)&&Mt<.38&&Bn(e,D,-Mt),e.jump=e.run?0:e.anim==="hit"||e.anim==="block"?Math.max(0,1-(e.age/.38)**2)*e.heightJump:0,tv(e)}if(D==="feed"){(ai-=n)<=0&&Wu();return}if(D==="point"){if(ai-=n,t.y=Math.max(.15,t.y-n*5),ai<=0)if(Ds()){let e=Ot;rn=1,yr(),Ot=e}else if(Me)rn=1,Wu();else if(Math.max(...Ce)>=5){if(we)return Vv();li=!0,Bs(!0)}else yr();return}if(D==="serve"){t.set(W.x-.14*mt,1.27,W.z-.62*mt),mn()&&mt===Gt&&!ut?!Ot||Qc()?hh():Bt?.action||(Kc+=n,ci=(1-Math.cos(Math.max(0,Kc-.28)*1.94))*.5):ci=(1-Math.cos(ge*3.55))*.5,!ne(mt)&&(Mt-=n)<=0&&Np();return}if(K){let e=K;e.t+=n;let i=Q(e.t/e.d,0,1);if(Mt=Math.max(0,e.d-e.t),t.lerpVectors(e.from,e.to,i),e.bend&&i>e.start){let s=(i-e.start)/(1-e.start);t.x+=e.bend*Math.sin(Math.PI*s)**2}t.y+=4.905*e.d*e.d*i*(1-i)*e.gravity,fe.rotation.z+=n*9,fe.rotation.x+=n*7*mt,e.tapeAt&&e.t>=e.tapeAt&&(e.tapeAt=0,hn("\u30CD\u30C3\u30C8\u30A4\u30F3",.34),Os("pass")),i>=1&&wv()}}function Bs(n){we&&n||(Ge=n,$e=null,$("approach","\u64CD\u4F5C\u3000"+Za[Qe]),L("servePractice").hidden=$t,$("servePractice",Ds()?"\u8A66\u5408\u306B\u623B\u308B":"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3092\u958B\u59CB"),L("swap").textContent=(qn?"4":Zn?"6":"3")+"\u4EBA\u5236\u3067\u6700\u521D\u304B\u3089",L("modal").hidden=!n,L("resume").hidden=li,L("heading").textContent=li?(Ce[0]>Ce[1]?"\u52DD\u5229\u3000":"\u6557\u5317\u3000")+Ce.join("  \u2013  "):"\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",Ke={},bi())}L("servePractice").onclick=()=>{Ja=!1,dr=!dr,Me=dr,Ui=0,$("practice",Me?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),L("duo").hidden=Me,L("reset").click()};L("practice").onclick=()=>{Ja=!1,dr=!1,Me=!Me,Ui=0,$("practice",Me?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),L("duo").hidden=Me,$("mode",Me?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000\u6C7A\u5B9A\u30FB\u5931\u6557":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),L("reset").click()};L("duo").onclick=()=>{$t=!$t,document.body.classList.toggle("touchUI",mn()),L("form").hidden=$t,L("practice").hidden=$t,document.body.classList.toggle("duo",$t),$("mode",$t?"1P vs 2P\u3000/\u30005\u70B9\u5148\u53D6":"CPU MATCH\u3000/\u30005\u70B9\u5148\u53D6"),$("duo",$t?"CPU\u6226\u306B\u623B\u308B":"2\u4EBA\u5BFE\u6226"),$("guide",$t?"1P \u9752\u51EA\u306F WASD\u30FBSpace\u30FB\u5DE6Shift\u30012P \u6681\u661F\u306F\u77E2\u5370\u30FBEnter\u30FB\u53F3Shift\u3002\u653B\u6483\u5074\u306E\u30B9\u30D1\u30A4\u30AF\u306B\u5408\u308F\u305B\u3066\u5B88\u5099\u5074\u3082\u540C\u6642\u306B\u30D6\u30ED\u30C3\u30AF\u3067\u304D\u307E\u3059\u3002":"\u76F8\u624B\u306E\u30C8\u30B9\u4E2D\u306B 1 \u3067\u30B9\u30C8\u30EC\u30FC\u30C8\u30012 \u3067\u30AF\u30ED\u30B9\u3092\u585E\u304E\u3001\u9EC4\u8272\u3067 Space\u3002\u7A7A\u3044\u305F\u5074\u306F\u5473\u65B9\u304C\u5B88\u308A\u307E\u3059\u3002"),L("reset").click()};L("difficulty").onclick=()=>{Rn=(Rn+1)%3,$("difficulty","CPU\u3000"+["\u3084\u3055\u3057\u3044","\u6A19\u6E96","\u5F37\u3044"][Rn])};L("speed").onclick=()=>{Ra=!Ra,$("speed","\u8A66\u5408\u901F\u5EA6\u3000"+(Ra?"\u3086\u3063\u304F\u308A":"\u6A19\u6E96"))};L("sound").onclick=()=>{go=!go,$("sound","\u52B9\u679C\u97F3\u3000"+(go?"ON":"OFF")),go&&(ju(),Os("pass"))};L("resume").onclick=()=>Bs(!1);L("pause").onclick=()=>Bs(!0);L("assist").onclick=()=>{vi=(vi+1)%3,Na=vi===2,W?.run&&W.run.time<-.4&&ne(W.s)&&(W.run=null),$("assist","\u79FB\u52D5\u88DC\u52A9\u3000"+["\u306A\u3057","\u5F31","\u81EA\u52D5"][vi])};function Vp(){[qn,Zn]=[!qn&&!Zn,qn],L("reset").click(),Ti()}L("size").onclick=()=>{D==="serve"&&Ce[0]+Ce[1]===0||Me?Vp():Bs(!0)};L("swap").onclick=Vp;L("reset").onclick=()=>{ef(),Ce=[0,0],L("a").textContent=L("b").textContent="0",rn=1,li=!1,hn(""),yr(),Me&&!Ds()&&(D="feed",Ui=0,ai=1.32,hn(On()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2":"\u653B\u6483\u7DF4\u7FD2",1.15)),Bs(!1)};L("camera").onclick=()=>{if(innerWidth/innerHeight<=1.1){hn("\u6A2A\u5411\u304D\u3067\u8996\u70B9\u5207\u66FF",1.1);return}Te=!Te,$a(),hn(Te?"\u80CC\u5F8C\u8996\u70B9\u30003D":"\u6A2A\u8996\u70B9\u30002.5D",.8)};function Hp(n){if(ut||Ge||$t||mt!==Gt||Qt||!["serve","hit"].includes(D))return;let t=new ha;t.setFromCamera(new kt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),pe);let e=t.ray.intersectPlane(new pi(re(0,1,0),0),re());e&&e.z*Gt<0&&e.z*Gt>=-11.4&&Math.abs(e.x)<6.1&&(D==="serve"&&mn()&&(Ba=n.pointerId,hh()),ch=0,si=0,Ot={x:Q(e.x,-5.48,5.48),z:Gt*Q(e.z*Gt,-10.8,-.63)})}L("court").onpointerdown=n=>{L("court").setPointerCapture(n.pointerId),Hp(n)};L("court").onpointerup=L("court").onpointercancel=L("court").onlostpointercapture=n=>{n.pointerId===Ba&&(Ba=null)};L("court").onpointermove=n=>{L("court").hasPointerCapture(n.pointerId)&&Hp(n)};var xo=null,of=null;function bi(){xo=null,yo={x:0,z:0},of=null;let n=L("stick");n.classList.remove("active"),n.style.removeProperty("left"),n.style.removeProperty("top"),n.style.removeProperty("bottom"),L("knob").style.transform=""}function gp(n){if(xo!==n.pointerId)return;D==="serve"&&!mn()&&(Ot=null);let t=of,e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.hypot(e,i),r=mn()?Math.min(7,t.width*.067):0,o=mn()?Math.min(35,t.width*.29):t.width*.31,a=s<=r?0:Math.min(1,(s-r)/(o-r))/s;yo={x:e*a,z:i*a},L("knob").style.transform="translate("+yo.x*61+"%,"+yo.z*61+"%)"}for(let n of[L("stick"),L("padZone")])n.onpointerdown=t=>{if(xo!==null||Ge||We||ut)return;t.preventDefault(),xo=t.pointerId,n.setPointerCapture(xo);let e=L("stick"),i=e.getBoundingClientRect();if(n===L("padZone")){let s=Q(t.clientX,i.width*.54,innerWidth*.27),r=Q(t.clientY,innerHeight*.58,innerHeight-i.height*.55);e.style.left=s-i.width/2+"px",e.style.top=r-i.height/2+"px",e.style.bottom="auto"}e.classList.add("active"),of=e.getBoundingClientRect(),gp(t)},n.onpointermove=gp,n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{t.pointerId===xo&&bi()};for(let n of["action","alt"])L(n).onpointerdown=t=>{t.preventDefault(),zp(n==="alt")};function Av(){let n=W.n===1?[0,2]:W.n===0?[1,2]:[0,1];return Gt<0&&n.reverse(),n.map(t=>Xn(cn(Gt,t)).name.split(" ")[0])}function Yc(n,t){Ge||ut||We||!mn()||L(n).hidden||(n==="serveLane"&&D==="serve"&&mt===Gt?(hh(),ch=t,Ot={x:(t-2)*3.06,z:-7.13*Gt}):n==="passLane"&&D==="set"&&mt===Gt&&!Qt?Wn=t:D==="hit"&&ka(t,1))}for(let n of["aimLane","wallLane","serveLane","passLane"]){let t=L(n);Array.from(t.children).forEach((e,i)=>{e.dataset.label=e.textContent,e.onpointerdown=s=>{!mn()||Ge||We||ut||$e||(s.preventDefault(),Yc(n,i+1),$e={id:s.pointerId,phase:D,owner:mt,flight:K,name:n,index:i+1},e.setPointerCapture(s.pointerId))},e.onpointermove=s=>{if(!$e||$e.id!==s.pointerId)return;if($e.phase!==D||$e.owner!==mt||$e.flight!==K||Ge||ut||We){$e=null;return}let r=document.elementFromPoint(s.clientX,s.clientY)?.closest("button");if(r&&r.parentElement===t){let o=Array.from(t.children).indexOf(r)+1;$e.index!==o&&(Yc(n,o),$e.index=o)}if(r===L("action")||r===L("alt")){if(n==="serveLane"&&r===L("action"))return;$e=null,zp(r===L("alt"))}},e.onpointerup=e.onpointercancel=e.onlostpointercapture=s=>{$e?.id===s.pointerId&&($e=null)},e.addEventListener("click",s=>{mn()&&(s.stopImmediatePropagation(),s.detail===0&&Yc(n,i+1))},!0)})}var xp=null;function Cv(n,t,e,i){let s=mn(),r=s&&!ut&&!We;if(xp!==s){xp=s;for(let a of["aimLane","wallLane"])for(let l of L(a).children)l.textContent=s?l.dataset.label.replace(/^\d　/,"").replace("\u3092\u585E\u3050",""):l.dataset.label}if(L("padZone").hidden=!r||!ih,L("serveLane").hidden=!r||!n,L("passLane").hidden=!r||!t||D!=="set"||!!Qt,!r)return;if(n){mr("serveLane",ch-1);let a=Te?["\u5DE6","\u4E2D\u592E","\u53F3"]:["\u5965\u5074","\u4E2D\u592E","\u624B\u524D\u5074"];Array.from(L("serveLane").children).forEach((l,c)=>{l.textContent!==a[c]&&(l.textContent=a[c])}),Ot||$("title","\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u9078\u307C\u3046"),$("actT",Ot?"\u30B5\u30FC\u30D6":"\u4E2D\u592E\u3067\u6E96\u5099"),$("sub",Ot?Qc()?"\u6307\u3092\u96E2\u3059\u3068\u30B2\u30FC\u30B8\u958B\u59CB":"\u9EC4\u8272\u3067\u30B5\u30FC\u30D6\uFF01":"\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u72D9\u3048\u308B"),Qc()&&$("title","\u30B3\u30FC\u30B9\u3092\u9078\u629E\u4E2D")}else if(t&&D==="set"&&!Qt){let a=Av();Array.from(L("passLane").children).forEach((l,c)=>{l.textContent!==a[c]&&(l.textContent=a[c])}),mr("passLane",Wn-1),Wn&&$("title",a[Wn-1]+"\u306B\u30C8\u30B9"),$("sub",Mt<.29?"\u4ECA\u3060\uFF01\u3000\u30C8\u30B9":Wn?"\u5C0F\u30DC\u30BF\u30F3\u3067\u901F\u653B":"\u53F3\u624B\u3067\u6253\u3061\u624B\u3092\u9078\u629E")}else i?Ne?.choice?!_e&&Mt<.55&&$("sub","\u9EC4\u8272\u3067\u30D6\u30ED\u30C3\u30AF"):$("sub",_e?"\u6B63\u9762\u3092\u30D6\u30ED\u30C3\u30AF":"\u53F3\u624B\u3067\u585E\u3050\u5074\u3092\u9078\u629E"):e&&!Qt?Ot||$("sub",W.run?.automatic||!hi(W)?"\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u3092\u9078\u629E":Te?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3078":Gt===1?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u53F3\u3078":"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5DE6\u3078"):t&&D==="dig"&&!Qt&&$("sub",Mt<=.32?"\u4ECA\u3060\uFF01":"\u5DE6\u624B\u3067\u5186\u3078\u3000\u53F3\u624B\u3067\u30EC\u30B7\u30FC\u30D6");L("action").classList.toggle("now",!!(n?ci>.79&&ci<.9:t&&!Qt&&!_e&&Mt<=.29&&Mt>.053));let o=Mr(Gt);o?Ev(o):(L("action").classList.remove("booked"),L("alt").classList.remove("booked","now")),D==="feed"&&$("sub",On()?"\u585E\u3050\u5074\u3092\u9078\u3093\u3067\u9EC4\u8272\u3067\u8DF3\u3076":"\u5DE6\u624B\u3067\u52A9\u8D70\u3000\u53F3\u624B\u3067\u30B3\u30FC\u30B9\u9078\u629E")}onkeydown=n=>{if(!We){if(we&&["KeyC","Escape"].includes(n.code)){n.code==="Escape"&&L("quit").click();return}if(!ut&&!Ge&&D==="hit"&&!n.repeat){let t=["Digit1","Digit2","Digit3"].indexOf(n.code),e=Math.max(["Numpad1","Numpad2","Numpad3"].indexOf(n.code),$t?["KeyJ","KeyK","KeyL"].indexOf(n.code):-1);if(t>=0){ka(t+1,1);return}if(e>=0){ka(e+1,$t?-1:1);return}n.code==="KeyR"&&(si=0)}if(ut){n.preventDefault(),n.code==="Escape"&&lf(!1),n.code==="Space"&&!n.repeat&&L("run").click(),n.code==="ArrowLeft"&&rh(-1),n.code==="ArrowRight"&&rh(1);return}if(!n.repeat){if((n.code==="KeyR"||D==="serve"&&(["KeyA","KeyS","KeyW","KeyD"].includes(n.code)||n.code.startsWith("Arrow")))&&(Ot=null),n.code==="Enter"&&$t&&!Ge&&n.preventDefault(),Ke[n.code]=!0,n.code==="Escape"&&!li&&Bs(!Ge),n.code==="KeyC"&&L("camera").click(),$t&&["Enter","NumpadEnter","Slash","ShiftRight"].includes(n.code)){n.preventDefault(),Eo(!n.code.includes("Enter"),-1);return}(n.code==="Space"||n.code.startsWith("Shift"))&&(n.preventDefault(),Eo(n.code!=="Space"))}}};onkeyup=n=>Ke[n.code]=!1;onblur=()=>{if($e=null,bi(),!We){if(ut){Ka(!0);return}(D!=="serve"||mt<0)&&Bs(!0),Ke={},bi()}};oncontextmenu=n=>n.preventDefault();var Mi="auto",hs=1,ba=0,Ta=0,Yu=0,wa=0,Rv=["high","auto","light"];try{let n=localStorage.getItem("court.picture");Rv.includes(n)&&(Mi=n)}catch{}function Gp(){return Math.min(Mi==="light"?1.1:Mi==="high"?2.2:1.65,devicePixelRatio,Math.sqrt((Mi==="high"?215e4:Mi==="light"?84e4:15e5)/(innerWidth*innerHeight)))}function ph(){ba=Ta=wa=0,Yu=performance.now(),hs=1;for(let n of L("picture").querySelectorAll("button"))n.setAttribute("aria-pressed",n.dataset.grade===Mi);$a()}for(let n of L("picture").querySelectorAll("button"))n.onclick=()=>{Mi=n.dataset.grade;try{localStorage.setItem("court.picture",Mi)}catch{}ph()};function Iv(n,t){if(!mn()||document.hidden||We||ut||Ge||Bt?.until||n<=0||t-Yu<1400||(ba+=Math.min(100,n),Ta++,Ta<22||ba<1e3))return;let e=ba/Ta,i=Gp(),s=Math.min(1,(Mi==="light"?1:Mi==="high"?1.45:1.22)/i),r=hs;wa=e<21?wa+1:0,e>28?hs=Math.max(s,hs-.14):wa>=2&&(hs=Math.min(1,hs+.14),wa=0),Math.abs(r-hs)>1e-4&&(Fs.setPixelRatio(i*hs),Yu=t),Ta=ba=0}function $a(){document.body.classList.toggle("touchUI",mn());let n=innerWidth,t=innerHeight,e=n/t;Fs.setPixelRatio(Gp()*hs),Fs.setSize(n,t,!1);let i=Math.min(devicePixelRatio,Mi==="light"?1:1.6,Math.sqrt(125e4/(n*t)));ar.width=Math.round(n*i),ar.height=Math.round(t*i),ar.style.width=n+"px",ar.style.height=t+"px",tf.setTransform(ar.width/n,0,0,ar.height/t,0,0),!wy(e)&&(pe.aspect=e,pe.position.set(0,Te?13.8:8.7,Te?17.8:16.9),pe.lookAt(0,.8,Te?2.95:3.65),pe.fov=Math.max(Te?44:46,Math.atan((Te?.392:.461)/e)*360/Ye),pe.updateProjectionMatrix(),pe.updateMatrixWorld())}var ih=innerWidth/innerHeight>1.1;onresize=()=>{let n=innerWidth/innerHeight>1.1;n!==ih&&($e=null,bi(),ih=n,Te=ut||we?!1:!n,Zu=!n),$a(),Ge&&Ti()};ph();var $=(n,t)=>{L(n).textContent!==t&&(L(n).textContent=t)};function Ti(){if(!ut&&!we){let u=To()+" vs "+To();$("size",u),$("mode",Ds()?"\u30B5\u30FC\u30D6\u7DF4\u7FD2\u3000/\u3000"+u:On()?"\u30D6\u30ED\u30C3\u30AF\u7DF4\u7FD2\u3000/\u3000"+u:Me?"\u653B\u6483\u7DF4\u7FD2\u3000/\u3000"+u:($t?"1P vs 2P":"CPU\u6226")+"\u3000/\u30005\u70B9\u5148\u53D6")}for(let u of kn)u.r.visible&&(av(u),ky(u),zy(u));let n=fe.position;if(cv.position.set(n.x,.024,n.z),!ut&&!Te&&n.y>3.3){let u=Q((n.y-3.3)*.022,0,.044);pe.projectionMatrix.elements[9]=.121+u*2,pn.offset.y=u}else Te||(pe.projectionMatrix.elements[9]=.121,pn.offset.y=0);if(!Te){let u=pe.projectionMatrix.elements,g=pe.position.length(),x=innerWidth/innerHeight,m=yt(.54,1.155,en),d=ut&&on<4?Uv(x):null,_=d?d.zoom:ut?x<1.1?Tt(1.37,1.54,m):Tt(1.48,1.82,m):1,T=d?d.sx:ut?_*Q(1.785/x,.84,3.78):1;if(u[0]=g/9.55*T,u[5]=g/5.35*_,ut){let M=yt(.37,1.22,en),C=x>1.1?-.169:Tt(-.342,-.141,M),w=x>1.1?Tt(-.052,-.144,m):Tt(-.065,-.111,m);d&&(C=d.mid,w=d.shift),u[8]=T*C,u[9]=_*(.121+w),pn.repeat.set(1/T,1/_),pn.offset.set((1-1/T+C)/2,(1-1/_+w)/2)}else u[8]=0,pn.repeat.set(1,1),pn.offset.x=0}if(!Te&&!ut&&mn()&&ih){let u=pe.projectionMatrix.elements,g=Q(.9+(innerHeight-390)*43e-5,.86,1);u[5]*=g,u[9]=(1+u[9])*g-1,pn.repeat.y=1/g,pn.offset.y=1-(1-pn.offset.y)/g}Te||pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),we&&(Fn=mt===Gt?W:D==="hit"?Jt:cn(Gt,1),$("mode",Gt===1?"\u81EA\u5206\u3000\u9752\u51EA / \u5DE6":"\u81EA\u5206\u3000\u6681\u661F / \u53F3"));let t=re(Fn.x,2.05+Fn.jump-(D==="hit"?.35:0),Fn.z+(D==="hit"?.22:0)).project(pe);D==="hit"&&!Te&&(t.x-=.012),t.x=Q(t.x,-.934,.94),L("marker").style.left=(t.x+1)*50+"%",L("marker").style.top=(1-t.y)*50+"%",po.position.set(Fn.x,.03,Fn.z),Gu.position.copy(po.position),Nu.position.copy(po.position),Nu.position.y=.035;let e=D==="dig"&&(K.kind==="cover"||K.help),i=qc(mt)&&D==="serve",s=!e&&(qc(mt)&&["dig","set","hit"].includes(D)||D==="hit"),r=qc(mt)&&D==="hit",o=D==="hit"&&mt!==Gt&&!$t,a=mt<0?W:D==="hit"?Jt:cn(-1,1),l=re(a.x,2.16+a.jump,a.z).project(pe);L("opp").hidden=!$t,L("opp").style.left=(l.x+1)*50+"%",L("opp").style.top=(1-l.y)*50+"%",Hu.visible=$t,Hu.position.set(a.x,.03,a.z),$t&&D==="hit"?$("p2hint",mt===1?"1P \u653B\u6483 1\u30FB2\u30FB3\u3000/\u30002P \u58C1 J\u30FBK \uFF0B Enter":"1P \u58C1 1\u30FB2 \uFF0B Space\u3000/\u30002P \u653B\u6483 J\u30FBK\u30FBL"):$("p2hint","1P\u3000WASD \uFF0B Space / \u5DE6Shift\u3000\u3000 2P\u3000\u77E2\u5370 \uFF0B Enter / \u53F3Shift"),ei.visible=i||r;let c=Qt?.aim??Va();if(ei.position.set(c.x,.032,c.z),lr.visible=ei.visible,lr.position.copy(ei.position),lr.scale.setScalar(1+Math.sin(ge*8)*.22),Ma.visible=Sa.visible=s,s){let u=nh(o?Jt:W);Ma.position.set(u.x,.032,u.z),Sa.position.copy(Ma.position),Sa.scale.setScalar(.75+Mt*1.53)}let h=r&&Qt?.soft;va.visible=Xc.visible=r&&!Qt&&(!Ot||Math.abs(Ot.z)>4.55);let f=Va(!0);va.position.set(f.x,.052,f.z),Xc.position.copy(va.position),r&&Ot&&!Qt?ei.material.color.setHex(Math.abs(Ot.z)<=4.55?5505021:16772442):ei.material.color.setHex(16776430);let p=i?["\u30B5\u30FC\u30D6","\u5B89\u5168\u306B",Ot?"\u72D9\u3063\u305F\u5834\u6240\u3078\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u72D9\u3046"]:o?["\u30D6\u30ED\u30C3\u30AF","\u30EF\u30A4\u30C9","\u76F8\u624B\u306E\u30B9\u30D1\u30A4\u30AF\u3092\u6B62\u3081\u3088\u3046"]:s&&D==="dig"?["\u30EC\u30B7\u30FC\u30D6","\u30C0\u30A4\u30D6","\u843D\u4E0B\u70B9\u3067\u30EC\u30B7\u30FC\u30D6"]:s&&D==="set"?["\u30C8\u30B9","\u901F\u653B",Te?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u629E":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u629E"]:r?["\u30B9\u30D1\u30A4\u30AF","\u30D5\u30A7\u30A4\u30F3\u30C8","\u5F37\u6253\u304B\u30D5\u30A7\u30A4\u30F3\u30C8\u3092\u9078\u629E"]:["\u5F85\u6A5F","\u2014",D==="point"?Ce.join("\u3000\u2013\u3000"):D==="throw"?"\u30B5\u30FC\u30D6":mt<0?"\u76F8\u624B\u306E\u653B\u6483\u306B\u5099\u3048\u3088\u3046":"\u30E9\u30EA\u30FC\u4E2D"];if(lr.material.color.setHex(r&&(Ot&&Math.abs(Ot.z)<=4.55||Qt?.soft)?1306623:16769844),po.material.color.setHex(s&&Mt<=.44?7339909:65522),$("title",($t&&(i||s)?mt===1?"1P\u3000":"2P\u3000":"")+(Qt||!$t&&_e&&o?h?"\u30D5\u30A7\u30A4\u30F3\u30C8":Qt?.q>.84?"\u30B8\u30E3\u30B9\u30C8\uFF01":"\u5165\u529B OK":p[2])),D==="feed"&&$("title",Za[Qe]+"\u3092\u8A66\u3059"),Ds()&&D==="point")$("title",Ot?"\u540C\u3058\u7167\u6E96\u3067\u3082\u3046\u4E00\u7403":"\u6B21\u306E\u30B5\u30FC\u30D6"),$("sub","");else if(Me&&D==="point"){let u=L("flash").textContent;$("title",rn===1?u.includes("\u30D5\u30A7\u30A4\u30F3\u30C8")?"\u6B21\u306F\u5965\u3078\u5F37\u6253":"\u6B21\u306F\u30CD\u30C3\u30C8\u969B\u3092\u72D9\u304A\u3046":u.includes("\u30D6\u30ED\u30C3\u30AF")?"\u6B21\u306F\u30D6\u30ED\u30C3\u30AF\u306E\u88CF\u3078\u843D\u3068\u305D\u3046":u.includes("\u653B\u6483\u30DF\u30B9")?"\u9EC4\u8272\u306E\u4F4D\u7F6E\u3067\u30DC\u30BF\u30F3\u3092\u62BC\u305D\u3046":"\u6B21\u306F\u5B88\u5099\u306E\u9593\u3092\u72D9\u304A\u3046")}if(Me&&r&&!Qt&&!Ot&&$("title","\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u6253\u3061\u5206\u3051"),r&&Ot&&!Qt&&Math.abs(Ot.z)<=4.55&&$("title","\u624B\u524D\u3092\u72D9\u3046\u306A\u3089\u30D5\u30A7\u30A4\u30F3\u30C8"),$("actT",p[0]),$("altT",p[1]),$("sub",i?$t?mt===1?"\u7DD1\u3067 SPACE":"\u7DD1\u3067 ENTER":innerWidth<900?"\u7DD1\u3067\u30BF\u30C3\u30D7":"\u7DD1\u3067 SPACE\u3000 /\u3000\u77E2\u5370\u3067\u30B3\u30FC\u30B9\u6307\u5B9A":s?Qt||!$t&&_e?"":Mt<=.44?"\u4ECA\u3060\uFF01":r?"\u9EC4  \u5F37\u6253\u3000 /\u3000\u6C34\u8272  \u30D5\u30A7\u30A4\u30F3\u30C8":"\u7DD1\u3067\u62BC\u305D\u3046":""),!ut&&D==="point"&&["\u30A2\u30A6\u30C8","\u3000\u30A4\u30F3\u3000","\u30CD\u30C3\u30C8\u30A4\u30F3"].some(u=>L("flash").textContent.includes(u))&&(ei.visible=!0,ei.position.set(fe.position.x,.032,fe.position.z),ei.material.color.setHex(L("flash").textContent.includes("\u30A2\u30A6\u30C8")?16731983:4915130)),(i||r)&&!ut){let u=Ha(c.x,c.z),g=u>1e-5,x=Math.abs(c.z)<(i?5.38:3.59),m=g?16726856:x?16750638:u>-.36?16768597:8454134;ei.material.color.setHex(m),lr.material.color.setHex(m),ei.scale.setScalar(g?1.19:1),Qt||(g?$("title","\u30E9\u30A4\u30F3\u306E\u5916\u3000\uFF0B"+Math.round(100*u)+" cm"):x?$("title",i?"\u77ED\u3059\u304E\u308B\u3068\u30CD\u30C3\u30C8\u306B\u6CE8\u610F":"\u30CD\u30C3\u30C8\u969B\u306F\u30D5\u30A7\u30A4\u30F3\u30C8"):u>-.36?$("title","\u30E9\u30A4\u30F3\u307E\u3067 "+Math.max(0,Math.round(-100*u))+" cm"):i&&$("title",Ot?"\u7167\u6E96\u3092\u56FA\u5B9A\u4E2D":"\u30B5\u30FC\u30D6\u306E\u30B3\u30FC\u30B9\u3092\u72D9\u304A\u3046"),i&&$("sub",$t?mt===1?"1P\u3000WASD \uFF0B Space":"2P\u3000\u77E2\u5370 \uFF0B Enter":innerWidth<760?"\u30BF\u30C3\u30D7\u3067\u72D9\u3046\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6":"\u76F8\u624B\u30B3\u30FC\u30C8\u3092\u30BF\u30C3\u30D7 / \u65B9\u5411\u30AD\u30FC\u3000\u9EC4\u8272\u3067 Space"))}if(s&&!e&&!ut&&vi!==2){let u=o?Jt:W,g=nh(u),x=xn(u,g.x,g.z),m=r&&Mt<=.41;!Qt&&!(o&&_e)&&(m?(!Ot&&Ha(c.x,c.z)<-.36&&Math.abs(c.z)>3.59&&$("title","\u7A7A\u4E2D\u3067\u30B3\u30FC\u30B9\u3092\u72D9\u3046"),$("sub",Mt<.24?"\u4ECA\u3060\uFF01":"\u65B9\u5411\u5165\u529B\u3067\u72D9\u3046")):x>.55?($("title",($t?mt===1?"1P\u3000":"2P\u3000":"")+(r?"\u52A9\u8D70":o?"\u30D6\u30ED\u30C3\u30AF":D==="set"?"\u30C8\u30B9":"\u30EC\u30B7\u30FC\u30D6")+"\u3000\u5186\u307E\u3067 "+x.toFixed(1)+" m"),$("sub",Mt<.33?"\u4ECA\u3060\uFF01":innerWidth<760?"\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u5186\u3078\u79FB\u52D5":"WASD / \u77E2\u5370\u3067\u5186\u3078\u79FB\u52D5")):($("title",r?"\u8E0F\u307F\u5207\u308A\u6E96\u5099":o?"\u30D6\u30ED\u30C3\u30AF\u6E96\u5099":D==="set"?"\u30C8\u30B9\u306E\u65B9\u5411\u3092\u9078\u629E":"\u30EC\u30B7\u30FC\u30D6\u6E96\u5099"),$("sub",Mt<.33?"\u4ECA\u3060\uFF01":r?"\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B\u65B9\u5411\u5165\u529B":D==="set"?Te?"\u5DE6\u53F3\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u4E0A\u4E0B\u3067\u6253\u3061\u624B\u3092\u9078\u3076":"\u9EC4\u8272\u3067\u62BC\u305D\u3046")))}Ds()&&D==="serve"&&$("sub",Ot?"\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u5909\u66F4":"\u30BF\u30C3\u30D7\u3067\u7167\u6E96\u56FA\u5B9A\u3000/\u3000\u9EC4\u8272\u3067\u30B5\u30FC\u30D6"),D==="serveTest"&&$("title","\u7740\u5730\u70B9\u3092\u78BA\u8A8D"),e&&($("title",mt===Gt?"\u5473\u65B9\u304C\u30AB\u30D0\u30FC\u4E2D":"\u76F8\u624B\u304C\u30AB\u30D0\u30FC\u4E2D"),$("actT","\u30AB\u30D0\u30FC"),$("sub",mt===Gt?"\u6B21\u306F\u30C8\u30B9":"\u5B88\u5099\u306B\u5099\u3048\u3088\u3046"),$("altT","\u2014")),L("sweet").style.right=(i?10:11.9/ue)+"%",L("sweet").style.width=(i?11:8.8/ue)+"%",L("bar").hidden=!(i||s),L("tick").style.left=100*(i?ci:1-Mt/ue)+"%",L("good").style.width=i?"32%":Math.min(100,44/ue)+"%",L("action").style.opacity=L("alt").style.opacity=i||s?"1":".45",L("action").style.background=s&&Mt<.44?"#087c56":"";for(let u of[po,Nu,Gu])u.visible=!ut;if(ut)for(let u of[ei,lr,Ma,Sa,va,Xc])u.visible=!1;vv(i,r),Cv(i,s,r,o),Fs.render(Yn,pe),Wy()}var Ou;function Pv(){let n=kn.map(r=>({...r})),t=fe.position.clone(),e=fe.rotation.clone(),i={wall:Ne,highlight:th,until:bo,course:si,clock:ge,training:Me,feed:Ui,assist:Na,phase:D,owner:mt,selected:Fn,actor:W,server:rn,scores:Ce,rem:Mt,dur:ue,move:Fa,flight:K,wait:ai,flashTime:Oa,queue:Qt,combo:fs,blockX:Ve,stop:li,serveMeter:ci,tip:$c,impact:_r,quality:Gn,teamHit:So,second:ve,aimed:Ot,cpuSoft:xr,reason:hr,memory:qi,guard:Jt,defense:_e,burst:Je,freeze:Wi},s=L("flash").textContent;return()=>{({wall:Ne,highlight:th,until:bo,course:si,clock:ge,training:Me,feed:Ui,assist:Na,phase:D,owner:mt,selected:Fn,actor:W,server:rn,scores:Ce,rem:Mt,dur:ue,move:Fa,flight:K,wait:ai,flashTime:Oa,queue:Qt,combo:fs,blockX:Ve,stop:li,serveMeter:ci,tip:$c,impact:_r,quality:Gn,teamHit:So,second:ve,aimed:Ot,cpuSoft:xr,reason:hr,memory:qi,guard:Jt,defense:_e,burst:Je,freeze:Wi}=i),kn.forEach((r,o)=>Object.assign(r,n[o])),fe.position.copy(t),fe.rotation.copy(e),L("a").textContent=Ce[0],L("b").textContent=Ce[1],L("s1").textContent=rn===1?"\u25CF":"",L("s2").textContent=rn===-1?"\u25CF":"",L("flash").textContent=s,Ke={},bi()}}var en=0,mo=.42,Ga=!0,sh=!1,Zu=!1,pr=1.91,on=0;var Lv=[.14,1.59,2.88,1.24,.3,.3],Dv=[1.55,1.39,1.57,4.87,1.91,1.91];function af(){if(ge=0,kn.forEach((n,t)=>{n.step=t*.81,n.col=void 0}),ef(),rn=mt=1,Ui=0,Me=on>=4,li=Ge=!1,Ce=[0,0],Ke={},bi(),hn(""),sh=on===5,en=-Lv[on],pr=Dv[on],L("seek").max=Math.round(pr*1e3),document.querySelectorAll("[data-reel]").forEach((n,t)=>n.setAttribute("aria-pressed",t===on)),on>=4)Wu(),Ot=sh?{x:1.1,z:-2.27}:{x:-3.56,z:-7.87};else{yr();let n=eh(1);n.x=n.tx=n.hx,n.z=n.tz=n.hz,Bn(n,"",2),W=cn(-1,0),fe.position.set(-2.6,3.08,-1.29),Up(1,2,5.3,1.02,.71,"spike")}Wi=0}function Ns(n){for(n<en-1e-5&&af();en<n-1e-6;){!Qt&&Mt<.17&&mt===1&&(D==="hit"&&on<4&&(Ot={x:Ve+(Ve-K.to.x)*6.2/Math.abs(K.to.z),z:-6.2}),["hit","dig","set"].includes(D)&&Eo(sh));let i=Math.min(.006,n-en);Ro(i),en+=i}Wi=0,L("seek").value=Math.round(en*1e3);let t=ge,e=on===0?t<.64?"\u843D\u4E0B\u70B9\u3078\u79FB\u52D5":t<.91?"\u8170\u3092\u843D\u3068\u3059":t<1.105?"\u4E21\u8155\u3067\u53D7\u3051\u308B":t<1.36?"\u811A\u3067\u62BC\u3057\u4E0A\u3052\u308B":"\u30AB\u30D0\u30FC\u3078\u79FB\u52D5":on===1?t<1.92?"\u30DC\u30FC\u30EB\u306E\u4E0B\u3078":t<2.28?"\u819D\u3092\u66F2\u3052\u3066\u5F85\u3064":t<2.49?"\u6307\u5148\u3067\u9001\u308A\u51FA\u3059":"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3078":on===2?t<3.13?"\u6A2A\u79FB\u52D5":t<3.34?"\u8E0F\u307F\u5207\u308A":t<3.59?"\u4E21\u8155\u3092\u4F38\u3070\u3059":t<3.89?"\u30CD\u30C3\u30C8\u306E\u5148\u3078\u624B\u3092\u51FA\u3059":t<4.18?"\u7740\u5730":"\u5B88\u5099\u3078\u623B\u308B":on===3?t<2.38?"\u4E21\u30B5\u30A4\u30C9\u304C\u52A9\u8D70\u306E\u6E96\u5099":t<3.6?"\u6253\u3061\u624B\u306E\u5F8C\u308D\u3092\u30AB\u30D0\u30FC":t<3.74?"\u30D6\u30ED\u30C3\u30AF":D==="dig"?"\u8DF3\u306D\u8FD4\u308A\u306B\u53CD\u5FDC":D==="hit"?"\u518D\u3073\u52A9\u8D70\u3078":"\u62FE\u3044\u76F4\u3057\u3066\u518D\u653B\u6483\u3078":en<.49?"\u52A9\u8D70":en<.741?"\u8E0F\u307F\u5207\u308A":en<1.064?"\u7A7A\u4E2D\u59FF\u52E2":en<1.212?sh?"\u30D5\u30A7\u30A4\u30F3\u30C8":"\u30A4\u30F3\u30D1\u30AF\u30C8":en<1.53?"\u632F\u308A\u629C\u304D":en<1.746?"\u7740\u5730":"\u69CB\u3048\u76F4\u3057";$("motionName",e),$("elapsed",en.toFixed(2)+"s")}function Wp(n){on=n,af(),Ns(0),Ka(!1),Ti()}function Uv(n){let t=n<=1.1,e=(t?[1.72,1.6,1.38,1.05]:[2.5,2.08,1.82,1.076])[on],i=e*Q(1.785/n,on===3?.98:.86,3.8),s=[-.64,-.174,.025,-.105][on],r=[-.143,.062,-.092,-.036][on];return on===3&&t&&(s=Tt(-.346,-.223,yt(1.91,3.41,ge))),{zoom:e,sx:i,mid:Q(s,1/i-1,1-1/i),shift:r}}function Nv(n){let t=Q(innerWidth/1070,.64,1.3);n.save();for(let e of gn(1)){let i=D==="set"&&e.role==="approach"?"\u52A9\u8D70\u6E96\u5099":D==="hit"&&e.role==="cover"&&e.n===1?"\u30AB\u30D0\u30FC":D==="hit"&&e.role==="short"?"\u5F8C\u65B9\u30AB\u30D0\u30FC":D==="dig"&&e===W?"\u30AB\u30D0\u30FC":null;if(!i)continue;let[s,r]=Li(re(e.x,.02,e.z));s<20||s>innerWidth-20||r>innerHeight*.81||(n.save(),n.translate(s,r),n.scale(t,t),n.strokeStyle="#75fff4",n.lineWidth=2,n.fillStyle="#2dffe833",n.beginPath(),n.ellipse(0,0,34,10,0,0,Math.PI*2),n.fill(),n.stroke(),D==="dig"&&n.translate(-52,15),n.fillStyle="#032243ed",n.beginPath(),n.roundRect(-36,13,72,23,6),n.fill(),n.fillStyle="#9ffff2",n.textAlign="center",n.font="bold 13px sans-serif",n.fillText(i,0,29),n.restore())}n.restore()}function lf(n){n!==ut&&($e=null,bi(),n?(Ou=Pv(),Zu=Te,Te=!1,Na=!0,$("closeFilm",Me?"\u7DF4\u7FD2\u3078\u623B\u308B":"\u8A66\u5408\u3078\u623B\u308B")):Te=innerWidth/innerHeight<=1.1||Zu,ut=n,document.body.classList.toggle("film",ut),L("filmBar").hidden=!ut,L("filmTop").hidden=!ut,n?(Ga=!0,L("run").textContent="\u505C\u6B62",af(),Ns(0)):(Ou(),Ou=null,Lp()),$a(),Ti())}function Ka(n){Ga=!n,L("run").textContent=n?"\u518D\u751F":"\u505C\u6B62"}L("form").onclick=()=>lf(!0);L("closeFilm").onclick=()=>lf(!1);L("run").onclick=()=>{Ka(Ga),Ga&&en>=pr-1e-4&&Ns(0)};L("seek").oninput=()=>{Ka(!0),Ns(Number(L("seek").value)*.001),Ti()};L("rate").onclick=()=>{mo=mo===.42?1:mo===1?.2:.42,$("rate",mo===.42?"\u30B9\u30ED\u30FC":mo===1?"\u7B49\u901F":"\u4F4E\u901F")};function rh(n){Ka(!0),Ns(Q(en+n/60,0,pr)),Ti()}L("backFrame").onclick=()=>rh(-1);L("nextFrame").onclick=()=>rh(1);L("shot").onclick=()=>Wp((on+1)%6);document.querySelectorAll("[data-reel]").forEach((n,t)=>n.onclick=()=>Wp(t));function Fv(n){if(!Ga)return;let t=en+n*mo;t>=pr?(Ns(pr),en=t,en>pr+.2&&Ns(0)):Ns(t),Ti()}var Si=0,nn=2,sn=0,Xp=null;function _p(n){return'<div class="portraitArt" style="--spot:'+n%5*25+"% "+Math.floor(n/5)*100/3+'%"></div>'}function mr(n,t){let e=L(n);e.getAttribute("data-option")!==String(t)&&(e.setAttribute("data-option",t),Array.from(e.children).forEach((i,s)=>i.setAttribute("aria-pressed",s===t)))}var Ov=[[122,208],[120,206],[113,209],[113,205],[110,203],[118,203],[122,203],[112,201],[111,202],[114,203],[121,198],[116,198],[113,198],[110,198],[110,198],[116,196],[120,196],[113,196],[110,196],[112,196]];function qp(){let n=L("bust"),t=n.getContext("2d"),e=Zc[sn]?.[0].image;if(!e){n.hidden=!0;return}let i=Si===1;t.clearRect(0,0,320,320);let s=(g,x,m)=>{let d=new Path2D(g);t.fillStyle=x,t.fill(d),m&&(t.lineWidth=2,t.strokeStyle=m,t.stroke(d))},r="#"+Ku[sn].toString(16),o="#10172b",a=i?"#70142c":"#0b2768",l=i?"#dd293c":"#164fb3",c=i?"#ffab44":"#66edff";s("M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",r,o),s("M122 168L198 168L198 190L160 216L130 204L119 197Z","#66242a77"),s("M122 186L145 234L114 215Z","#81332c50"),s("M199 191L176 236L198 214L209 209Z","#79352c42"),s("M143 223L159 227L175 223L161 231Z","#75362c72"),s("M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",l,o);for(let g of[0,1])t.save(),g&&(t.translate(320,0),t.scale(-1,1)),s("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z",a),s("M0 320L11 262L23 250L6 320Z",c),s("M25 240L94 210L107 220L42 242L57 262Z","#ffffff"),s("M27 248L85 228L34 252Z",c),s("M94 208L107 199L115 217L160 240V266L105 229Z",o),s("M95 217L113 233L160 259V265L106 234Z","#ffffff"),s("M78 247L90 282L87 260L128 274Z","#ffffff20"),s("M57 320L71 294L95 320Z",a),t.restore();s("M228 267L248 265L246 288L237 294L226 289Z","#fff"),s("M229 270H245L237 288Z",c),s("M89 284L103 270L107 273L110 269L119 282L108 276Z","#fff"),t.fillStyle="white",t.font="italic 900 26px Arial",t.textAlign="center",t.fillText(i?"AKATSUKI":"AONAGI",160,309,135);let[h,f]=Ov[sn],p=191/f,u=(f+3)/220;t.drawImage(e,0,0,e.width,e.height*u,160-h*p,5,220*p,220*p*u),n.hidden=!1}var yp="",Bu=-1,vp=-1,Wc=-1;function Sr(){or[3]=Zn?"\u5F8C\u885B":"\u5F8C\u5DE6";let n=To(),t=zn[Si],e=Ls[sn],i=t.indexOf(sn);mr("format",qn?0:Zn?1:2),mr("myTeam",Si),mr("moveTypes",Qe),Xi?$p():$("explain",Ny[Qe]);let s=$t?"\u6681\u661F\u30002P":"\u6681\u661F\u3000CPU";L("myTeam").lastElementChild.textContent!==s&&(L("myTeam").lastElementChild.textContent=s);let r=L("cards"),o=L("positions");r.childElementCount||(r.innerHTML=Ls.map((l,c)=>'<button class="card4" data-id="'+c+'" aria-pressed="false" aria-label="'+l.name+" "+l.role+'">'+_p(c)+"<i></i><b>"+l.name+"</b></button>").join(""),L("meter").innerHTML=Ly.map(l=>"<span>"+l+"<b></b><i></i></span>").join(""));let a=t.slice(0,n).join(",");if(a!==yp){yp=a;for(let l=0;l<Ls.length;l++){let c=t.indexOf(l),h=c>=0&&c<n,f=r.children[l].children[1],p=h?or[c]:Ls[l].role;f.textContent!==p&&(f.textContent=p),f.classList.toggle("pick",h)}o.childElementCount!==n&&(o.innerHTML=t.slice(0,n).map((l,c)=>'<button data-slot="'+c+'" aria-pressed="false">'+_p(0)+"<span><small></small><b></b></span></button>").join(""),Wc=-1);for(let l=0;l<n;l++){let c=o.children[l],h=t[l];c.dataset.player!==String(h)&&(c.dataset.player=h,c.firstElementChild.style.setProperty("--spot",h%5*25+"% "+Math.floor(h/5)*100/3+"%"),c.querySelector("small").textContent=or[l],c.querySelector("b").textContent=Ls[h].name.split(" ")[0])}}Wc!==nn&&(o.children[Wc]?.setAttribute("aria-pressed","false"),o.children[nn].setAttribute("aria-pressed","true"),Wc=nn),(Bu!==sn||vp!==Si)&&(r.children[Bu]?.setAttribute("aria-pressed","false"),r.children[sn].setAttribute("aria-pressed","true"),Bu=sn,vp=Si,L("hero").firstElementChild.style.setProperty("--spot",sn%5*25+"% "+Math.floor(sn/5)*100/3+"%"),qp(),L("heroInk").firstElementChild.textContent=e.role+"\u3000/\u3000"+e.cm+" cm",L("heroInk").lastElementChild.textContent=e.name,e.v.forEach((l,c)=>{let h=L("meter").children[c];h.style.setProperty("--rank",l+"%"),h.style.setProperty("--hue",l>=90?"#ffdd67":"#66e8ff"),h.firstElementChild.textContent=l}),L("note").innerHTML="<b>"+Ua[sn][0]+"</b>\u3000"+Ua[sn][1]),L("sign").disabled=nn===i,$("sign",nn===i?or[nn]+"\u3067\u51FA\u5834\u4E2D":i>=0&&i<n?or[i]+" \u3068 "+or[nn]+" \u3092\u5165\u308C\u66FF\u3048":or[nn]+"\u306E"+Ls[t[nn]].name.split(" ")[0]+"\u3068\u4EA4\u4EE3")}function cf(n){Xp=JSON.stringify([zn,qn,Qe,Zn]),We=!0,Ke={},bi(),Si=Xi&&Gt===-1?1:0,nn=2,sn=zn[Si][nn],L("draft").hidden=!1,L("exitDraft").hidden=!n,L("home").hidden=n,Sr()}L("exitDraft").onclick=()=>{let[n,t,e,i]=JSON.parse(Xp);zn[0]=n[0],zn[1]=n[1],qn=t,Zn=i,Qe=e,We=!1,L("draft").hidden=!0,li||Bs(!1)};L("cards").onclick=n=>{let t=n.target.closest("[data-id]");t&&(sn=Number(t.dataset.id),Sr())};L("positions").onclick=n=>{let t=n.target.closest("[data-slot]");t&&(nn=Number(t.dataset.slot),sn=zn[Si][nn],Sr())};L("sign").onclick=()=>{let n=zn[Si],t=n.indexOf(sn);t>=0&&(n[t]=n[nn]),n[nn]=sn,Sr()};var br=(n,t)=>Array.from(L(n).children).forEach((e,i)=>e.onclick=()=>t(i));br("format",n=>{qn=n===0,Zn=n===1,nn>=To()&&(nn=2,sn=zn[Si][nn]),Sr()});br("myTeam",n=>{Si=n,sn=zn[n][nn],Sr()});br("moveTypes",n=>{Qe=n,Sr()});br("aimLane",n=>ka(n+1));br("variants",n=>{n===3?Qu*=-1:n===4?vo=!vo:Qe=n,L("reset").click(),ai=.46,hn(n===3?"\u5DE6\u53F3\u4EA4\u4EE3":n===4?vo?"\u901F\u653B\u30C8\u30B9":"\u901A\u5E38\u30C8\u30B9":Za[n],.55)});function hf(n){We=!1,L("draft").hidden=!0,Me=!!n,Ja=n==="block",vo=!1,dr=!1,Qu=Si===0&&nn===0?-1:1,Ui=0,n&&$t&&($t=!1,document.body.classList.remove("duo"),L("form").hidden=!1,L("practice").hidden=!1,$("duo","2\u4EBA\u5BFE\u6226")),L("duo").hidden=Me,$("practice",Me?"\u8A66\u5408\u306B\u623B\u308B":"\u653B\u6483\u7DF4\u7FD2"),$("approach","\u64CD\u4F5C\u3000"+Za[Qe]),L("reset").click(),ph(),Ro(0),Ti()}L("editTeam").onclick=()=>cf(!0);L("approach").onclick=()=>{Qe=(Qe+1)%3,$("approach","\u64CD\u4F5C\u3000"+Za[Qe]),W?.run&&W.run.time<-.42&&ne(W.s)&&(W.run=null)};L("kickoff").onclick=()=>zv();L("trial").onclick=()=>hf(!0);L("blockTrial").onclick=()=>hf("block");br("lessons",n=>{jc=n,L("reset").click(),ai=.48,hn(["\u30B9\u30C8\u30EC\u30FC\u30C8","\u30AF\u30ED\u30B9","\u30E9\u30F3\u30C0\u30E0"][n],.45)});br("wallLane",n=>ka(n+1,1));var Pa={timeout:"\u5FA9\u5E30\u3067\u304D\u308B\u6642\u9593\u3092\u904E\u304E\u307E\u3057\u305F\u3002\u65B0\u3057\u3044\u30EB\u30FC\u30E0\u3067\u5BFE\u6226\u3057\u3066\u304F\u3060\u3055\u3044\u3002",revision:"\u5BFE\u6226\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u9055\u3044\u307E\u3059\u30022\u4EBA\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",full:"\u3053\u306E\u30EB\u30FC\u30E0\u306F\u6E80\u54E1\u304B\u3001\u5BFE\u6226\u4E2D\u3067\u3059\u3002",missing:"\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u756A\u53F7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",expired:"\u30EB\u30FC\u30E0\u306E\u6709\u52B9\u6642\u9593\u304C\u904E\u304E\u307E\u3057\u305F\u3002",left:"\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F\u3002",lost:"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u30EB\u30FC\u30E0\u3092\u4F5C\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",sync:"\u8A66\u5408\u306E\u540C\u671F\u304C\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u5165\u5BA4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Mp=zn.map(n=>n.slice()),Wa=n=>{ri?.readyState===1&&ri.send(JSON.stringify(n))};function Yp(n,t=!1){$("notice",n),L("notice").classList.toggle("warn",t)}function gr(n=""){Te=innerWidth/innerHeight<=1.1;let t=ri;ri=null,t&&(t.readyState===1&&Bt&&!Bt.ended&&t.send(JSON.stringify({type:"leave"})),t.close(4e3,"Leave")),clearTimeout(oh),clearTimeout(Xa),La="",clearTimeout(_o),clearInterval(Jc),Bt=null,we=!1,Xi="",Gt=1,vr=0,fr=!1,We=!0,Ge=li=$t=Me=dr=Ja=ut=!1,Ke={},bi(),$e=null,L("draft").classList.remove("locked"),document.body.classList.remove("net","film","duo"),L("modal").hidden=L("draft").hidden=L("curtain").hidden=L("roomNum").hidden=L("status").hidden=L("quit").hidden=!0,L("lobby").hidden=!1,L("home").hidden=!1;for(let e of["cpuGame","make","join","practice","form"])L(e).disabled=!1;L("practice").hidden=L("form").hidden=!1,L("duo").hidden=!0,$a(),$("practice","\u653B\u6483\u7DF4\u7FD2"),$("kickoff","\u8A66\u5408\u958B\u59CB\u3000\u25B6"),$("marker","1P"),zn[0]=Mp[0].slice(),zn[1]=Mp[1].slice(),document.querySelectorAll("#score span").forEach(e=>e.classList.remove("mine")),Yp(n||"\u53CB\u3060\u3061\u3068\u904A\u3076\u3068\u304D\u306F\u3001\u540C\u3058\u756A\u53F7\u3067\u5165\u5BA4",!!n)}var La="",oh,Xa;function Zp(n=2e4,t=!1){let e=Bt;if(!e||e.ended)return;let i=Date.now();e.until=Math.min(e.until||1/0,i+n),clearTimeout(Xa),Xa=setTimeout(()=>{Bt===e&&e.until&&gr(Pa.timeout)},Math.max(0,e.until-i)),bi(),Ke={},$e=null,Ao(t?"\u76F8\u624B\u306E\u901A\u4FE1\u3092\u5F85\u3063\u3066\u3044\u307E\u3059":"\u901A\u4FE1\u304C\u5207\u308C\u307E\u3057\u305F","\u81EA\u52D5\u3067\u518D\u63A5\u7D9A\u4E2D\u2026")}function Ea(n){if(ri!==n)return;if(!La||!Bt||Bt.ended)return gr(Pa.lost);let t=Bt;ri=null,clearTimeout(_o),n&&n.readyState<2&&n.close(4011,"Retry"),Zp(),clearTimeout(oh),oh=setTimeout(()=>{Bt===t&&t.until&&!ri&&uf(Xi,!0)},Math.min(2100,450*(1+t.attempts++)))}function Bv(){let n=Bt;if(!(!n||n.ended)){clearTimeout(Xa),clearTimeout(_o),clearTimeout(oh),n.until=0,n.attempts=0,n.next=n.nextPart=n.last=performance.now();for(let t of n.local.values())Wa(t);n.finished?(Ao((Ce[0]>Ce[1]?1:-1)===Gt?"\u52DD\u5229":"\u6557\u5317",Ce.join("\u3000\u2212\u3000")),Wa({type:"end"})):n.tick<60?Ao("\u901A\u4FE1\u304C\u623B\u308A\u307E\u3057\u305F",String(Math.ceil((60-n.tick)/20)),!0):(L("curtain").hidden=!0,hn("\u5BFE\u6226\u518D\u958B",.8))}}function uf(n,t=!1){if(ri)return;let e;try{let i=(location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/live/"+n+"?v=6";e=t?new WebSocket(i,["court-v5","seat."+La]):new WebSocket(i)}catch{return t?Ea(null):gr("\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}ri=e,Yp("\u63A5\u7D9A\u4E2D\u2026");for(let i of["cpuGame","make","join"])L(i).disabled=!0;_o=setTimeout(()=>{ri===e&&(t?Ea(e):gr(Pa.lost))},t?3800:12e3),e.onclose=()=>Ea(e),e.onerror=()=>{e===ri&&Ea(e)},e.onmessage=i=>{if(e!==ri)return;let s=JSON.parse(i.data);if(Array.isArray(s)){if(!Bt||Bt.finished)return;let r=s[0];if(r<Bt.tick||r>Bt.tick+15)return;Bt.remote.set(r,s),Bt.last=performance.now();return}if(s.type==="error")return gr(Pa[s.why]||Pa.lost);s.type==="hello"&&(clearTimeout(_o),Gt=s.slot?-1:1,Xi=s.num,document.body.classList.add("net"),L("lobby").hidden=!0,L("roomNum").hidden=L("status").hidden=!1,$("roomNum","ROOM\u3000"+Xi),$("home","\u9000\u51FA"),$("kickoff","\u6E96\u5099\u5B8C\u4E86"),Jp()),s.type==="lobby"&&(Ia=s.ready,We&&$p()),s.type==="start"&&(La=s.key,kv(s.teams)),s.type==="hold"&&(clearTimeout(_o),Zp(s.ms,!0)),s.type==="resumed"&&Bv(),s.type==="finished"&&(clearTimeout(Xa),La="",Ia=[!1,!1],Bt&&(Bt.ended=!0,L("again").hidden=!1))}}function Jp(){we=!1,Bt=null,li=Ge=!1,fr=!1,Me=!1,L("curtain").hidden=L("quit").hidden=!0,Qe=0,qn=!1,Zn=!0,cf(!1)}function $p(){let n=Gt===1?0:1;fr=!!Ia[n],L("draft").classList.toggle("locked",fr),$("kickoff",fr?"\u6E96\u5099\u3092\u53D6\u308A\u6D88\u3059":"\u6E96\u5099\u5B8C\u4E86\u3000\u25B6"),$("status",Ia.length<2?"\u76F8\u624B\u306E\u5165\u5BA4\u5F85\u3061":Ia[1-n]?"\u76F8\u624B\u306F\u6E96\u5099\u5B8C\u4E86":"\u76F8\u624B\u306F\u7DE8\u6210\u4E2D"),$("explain",Gt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8\u3000\u25B6":"\u25C0\u3000\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8")}function zv(){if(!Xi)return hf(!1);let n=zn[Gt===1?0:1].slice(0,4);new Set(n).size===4&&Wa({type:"ready",team:fr?null:n})}function Ao(n,t,e=!1,i=!1){L("curtain").hidden=!1,L("curtain").classList.toggle("count",e),$("flag",n),$("countdown",t),L("again").hidden=!Bt?.ended,L("cancelQuit").hidden=!i}function kv(n){We=!1,we=!0,fr=!1,L("draft").hidden=!0,L("draft").classList.remove("locked"),L("quit").hidden=!1;for(let t=0;t<2;t++)zn[t]=[...n[t],...Ls.map(e=>e.id).filter(e=>!n[t].includes(e))].slice(0,6);document.querySelectorAll("#score span").forEach((t,e)=>t.classList.toggle("mine",e===(Gt===1?0:1))),$("marker","\u81EA\u5206"),vr=0,ge=0,Rn=1,vi=1,Qe=0,Na=!1,Ra=!0,Me=$t=!1,Zn=!0,qn=!1,Te=!1,Bt={attempts:0,until:0,remaining:0,nextPart:0,local:new Map,remote:new Map,tick:0,sent:0,last:performance.now(),next:performance.now(),axes:[{x:0,z:0},{x:0,z:0}],action:null,wall:0,finished:!1},L("reset").click(),ph(),Ro(0),Ti(),Ao(Gt===1?"\u9752\u51EA\u3000/\u3000\u5DE6\u30B3\u30FC\u30C8":"\u6681\u661F\u3000/\u3000\u53F3\u30B3\u30FC\u30C8","3",!0),clearInterval(Jc),Jc=setInterval(bp,10),bp()}function Vv(){if(!Bt||Bt.finished)return;Bt.finished=!0,Ge=li=!0,clearInterval(Jc),bi();let n=Ce[0]>Ce[1]?1:-1;Ao(n===Gt?"\u52DD\u5229":"\u6557\u5317",Ce.join("\u3000\u2212\u3000")),Wa({type:"end"})}function Hv(n,t=!1){if(!Bt||Bt.finished||Bt.tick<60||Bt.action||!L("curtain").hidden||mt!==Gt&&D!=="hit"||!["serve","hit","set","dig"].includes(D))return;if(D!=="serve"&&Mt>.71){hn("\u3082\u3046\u5C11\u3057\u5F85\u3068\u3046",.35);return}let e=mt===Gt?Va(D==="hit"&&n,Gt):null;Bt.action={a:n?2:1,stage:vr,reserved:t,meter:D==="serve"?1+Math.round(ci*1e3):Mr(Gt)?1+Math.round(Mt*1e3):0,x:Math.round((e?.x||0)*100),z:Math.round((e?.z||0)*100),pick:Wn}}function Gv(){kp();let n=Bt.action;Bt.action=null;let t=Us(Gt),e=Bt.wall;return Bt.wall=0,[Bt.sent++,Math.round(t.x*100),Math.round(t.z*100),n?.a||0,e,n?.x||0,n?.z||0,n?.pick||0,n?.stage??vr,n?.reserved?1:0,n?.meter??0]}function Sp(n,t){let e=[n,t];for(let i=0;i<2;i++){let s=e[i],r=i?-1:1;if(Bt.axes[i]={x:s[1]/100,z:s[2]/100},s[8]===vr&&(s[4]&&D==="hit"&&mt!==r&&nf(s[4],r),s[3])){let o=Ot,a=Wn;Ot=s[6]?{x:s[5]/100,z:s[6]/100}:null,Wn=s[7],r===mt&&D==="serve"&&s[10]>=1&&s[10]<=1001&&(ci=(s[10]-1)/1e3);let l=Mr(r),c=l&&s[10]>0?Q((s[10]-1)/1e3,Mt,Mt+.2):Mt;Eo(s[3]===2,r,!!l&&s[9]===1,c),Ot=o,Wn=a}}Bt.remaining=5}function bp(){let n=Bt;if(!n||n.finished||n.until)return;let t=performance.now();if(t-n.last>5500)return Ea(ri);if(t-n.last>1900&&n.tick>=60&&L("curtain").hidden&&$("flash","\u901A\u4FE1\u5F85\u3061\u2026"),t>=n.next&&n.sent<n.tick+4){let e=Gv();n.local.set(e[0],e),Wa(e),n.next=Math.max(t-40,n.next+50)}n.nextPart||(n.nextPart=t),Mo=!0;try{for(let e=0;e<28&&!n.finished&&t>=n.nextPart;e++){if(!n.remaining){if(!n.remote.has(n.tick)||!n.local.has(n.tick)){n.nextPart=Math.max(n.nextPart,t-16);break}let i=n.tick++,s=n.local.get(i),r=n.remote.get(i);if(n.local.delete(i-12),n.remote.delete(i),n.tick<60){$("countdown",String(Math.ceil((60-n.tick)/20))),n.nextPart+=50;continue}n.tick===60&&(L("curtain").hidden=!0,$("flash","")),Gt===1?Sp(s,r):Sp(r,s)}Ro(.0076*Op()),n.remaining--,n.nextPart+=10}}finally{Mo=!1}}L("cpuGame").onclick=()=>{L("lobby").hidden=!0,qn=!1,Zn=!0,$("home","\u2039 \u30BF\u30A4\u30C8\u30EB"),cf(!1)};L("make").onclick=()=>uf("create");L("pin").oninput=n=>{n.target.value=n.target.value.replace(/[^0-9]/g,"").slice(0,6)};L("joinForm").onsubmit=n=>{n.preventDefault();let t=L("pin").value;/^[1-9]\d{5}$/.test(t)&&uf(t)};L("home").onclick=L("homeCpu").onclick=L("leaveNow").onclick=()=>gr();L("quit").onclick=()=>{!Bt?.finished&&!Bt?.until&&Bt.tick>=60&&Ao("\u8A66\u5408\u306F\u9032\u884C\u4E2D\u3067\u3059","\u9000\u51FA\u3057\u307E\u3059\u304B\uFF1F",!1,!0)};L("cancelQuit").onclick=()=>L("curtain").hidden=!0;L("again").onclick=()=>{Bt?.ended&&Jp()};L("roomNum").onclick=async()=>{try{await navigator.clipboard.writeText(Xi),$("roomNum","\u30B3\u30D4\u30FC\u6E08\u307F"),setTimeout(()=>$("roomNum","ROOM\u3000"+Xi),1050)}catch{$("roomNum",Xi)}};gr();yr();Ro(0);pe.updateMatrixWorld();var zu=performance.now();function Aa(n){Iv(n-zu,n);let t=Math.max(0,Math.min(.09,(n-zu)*.001));if(zu=n,we){Bt.finished||Ti(),requestAnimationFrame(Aa);return}if(We){requestAnimationFrame(Aa);return}if(ut){Fv(t),requestAnimationFrame(Aa);return}if(!Ge){if(Wi>0){let e=Math.min(Wi,t);t-=e,Wi-=e}for(t*=(Ra?.76:1)*(Me?.85:1);t>0&&!Ge;){kp();let e=Math.min(.01,t);Ro(e*Op()),t-=e}Ti()}requestAnimationFrame(Aa)}requestAnimationFrame(Aa);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
